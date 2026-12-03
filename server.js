import http from 'node:http';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createStorage, EXT_TO_MIME, postsToCsv } from './lib/storage.js';
import { createMongoStorage } from './lib/mongo-storage.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MAX_JSON_BYTES = 50 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 150 * 1024 * 1024;

export function loadDotEnv(envPath = path.join(__dirname, '.env')) {
  try {
    const content = fsSync.readFileSync(envPath, 'utf8');
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eqIdx = line.indexOf('=');
      if (eqIdx === -1) continue;
      const key = line.slice(0, eqIdx).trim();
      let val = line.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (key && !(key in process.env)) {
        process.env[key] = val;
      }
    }
  } catch {
    // .env is optional
  }
}

function sendJson(res, statusCode, data) {
  const payload = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

function sendError(res, statusCode, message) {
  sendJson(res, statusCode, { error: message });
}

async function readBodyBuffer(req, maxBytes) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) {
      const err = new Error('ไฟล์หรือข้อมูลมีขนาดใหญ่เกินกำหนด');
      err.statusCode = 413;
      throw err;
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function readJsonBody(req) {
  const buffer = await readBodyBuffer(req, MAX_JSON_BYTES);
  if (!buffer.length) return {};
  try {
    return JSON.parse(buffer.toString('utf8'));
  } catch {
    const err = new Error('รูปแบบ JSON ไม่ถูกต้อง');
    err.statusCode = 400;
    throw err;
  }
}

function parseRangeHeader(rangeHeader, totalSize) {
  if (!rangeHeader || !rangeHeader.startsWith('bytes=')) return null;
  const [startStr, endStr] = rangeHeader.replace('bytes=', '').split('-');
  const start = startStr ? Number.parseInt(startStr, 10) : 0;
  const end = endStr ? Number.parseInt(endStr, 10) : totalSize - 1;

  if (
    Number.isNaN(start) ||
    Number.isNaN(end) ||
    start < 0 ||
    end >= totalSize ||
    start > end
  ) {
    return { invalid: true };
  }
  return { invalid: false, start, end };
}

async function serveStreamResource(res, resource, options = {}) {
  const { cacheControl = 'no-cache', downloadName = '', rangeHeader = '' } = options;
  const totalSize = resource.length;

  const headers = {
    'Content-Type': resource.contentType || 'application/octet-stream',
    'Accept-Ranges': 'bytes',
    'Cache-Control': cacheControl,
  };

  if (downloadName) {
    const safeName = path.basename(downloadName);
    headers['Content-Disposition'] = `attachment; filename*=UTF-8''${encodeURIComponent(safeName)}`;
  }

  const parsedRange = !downloadName ? parseRangeHeader(rangeHeader, totalSize) : null;
  if (parsedRange?.invalid) {
    res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
    res.end();
    return;
  }

  if (parsedRange) {
    const { start, end } = parsedRange;
    const chunkSize = end - start + 1;
    res.writeHead(206, {
      ...headers,
      'Content-Range': `bytes ${start}-${end}/${totalSize}`,
      'Content-Length': chunkSize,
    });
    const stream = resource.openStream(start, end);
    stream.on('error', () => res.destroy());
    stream.pipe(res);
    return;
  }

  res.writeHead(200, {
    ...headers,
    'Content-Length': totalSize,
  });
  const stream = resource.openStream();
  stream.on('error', () => res.destroy());
  stream.pipe(res);
}

async function serveFile(res, filePath, options = {}) {
  const {
    cacheControl = 'no-cache',
    downloadName = '',
    rangeHeader = '',
  } = options;

  try {
    const stat = await fs.stat(filePath);
    if (!stat.isFile()) {
      sendError(res, 404, 'Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const mime = EXT_TO_MIME[ext] || 'application/octet-stream';
    const totalSize = stat.size;

    const headers = {
      'Content-Type': mime,
      'Accept-Ranges': 'bytes',
      'Cache-Control': cacheControl,
    };

    if (downloadName) {
      const safeName = path.basename(downloadName);
      headers['Content-Disposition'] = `attachment; filename*=UTF-8''${encodeURIComponent(safeName)}`;
    }

    const parsedRange = !downloadName ? parseRangeHeader(rangeHeader, totalSize) : null;
    if (parsedRange?.invalid) {
      res.writeHead(416, { 'Content-Range': `bytes */${totalSize}` });
      res.end();
      return;
    }

    if (parsedRange) {
      const { start, end } = parsedRange;
      const chunkSize = end - start + 1;
      const handle = await fs.open(filePath, 'r');
      try {
        const buf = Buffer.allocUnsafe(chunkSize);
        await handle.read(buf, 0, chunkSize, start);
        res.writeHead(206, {
          ...headers,
          'Content-Range': `bytes ${start}-${end}/${totalSize}`,
          'Content-Length': chunkSize,
        });
        res.end(buf);
      } finally {
        await handle.close();
      }
      return;
    }

    const content = await fs.readFile(filePath);
    res.writeHead(200, {
      ...headers,
      'Content-Length': content.length,
    });
    res.end(content);
  } catch (err) {
    if (err.code === 'ENOENT') {
      sendError(res, 404, 'Not found');
    } else {
      sendError(res, 500, 'Failed to read file');
    }
  }
}

function createResilientStorage(mongoOpts, baseDir) {
  const mongo = createMongoStorage(mongoOpts);
  const local = createStorage(baseDir);
  let fallbackActive = false;
  let lastMongoError = '';

  const isConnError = (err) =>
    !err?.statusCode &&
    /Mongo|SSL|TLS|ECONN|ETIMEDOUT|ENOTFOUND|Server selection/i.test(
      `${err?.name || ''} ${err?.message || ''}`
    );

  async function withFallback(fnMongo, fnLocal) {
    if (fallbackActive) return fnLocal();
    try {
      return await fnMongo();
    } catch (err) {
      if (!isConnError(err)) throw err;
      fallbackActive = true;
      lastMongoError = err.message;
      console.warn(`MongoDB unavailable (${err.message}). Falling back to local storage.`);
      return fnLocal();
    }
  }

  return {
    get kind() {
      return fallbackActive ? 'local-fallback' : 'mongodb';
    },
    get dbName() {
      return fallbackActive ? null : mongo.dbName;
    },
    get mongoError() {
      return lastMongoError || null;
    },
    ensureReady: () => withFallback(() => mongo.ensureReady(), async () => {}),
    listPosts: () => withFallback(() => mongo.listPosts(), () => local.listPosts()),
    createPost: (p) => withFallback(() => mongo.createPost(p), () => local.createPost(p)),
    updatePost: (id, p) => withFallback(() => mongo.updatePost(id, p), () => local.updatePost(id, p)),
    deletePost: (id) => withFallback(() => mongo.deletePost(id), () => local.deletePost(id)),
    saveUploadBuffer: (buf, name, mime) =>
      withFallback(
        () => mongo.saveUploadBuffer(buf, name, mime),
        () => local.saveUploadBuffer(buf, name, mime)
      ),
    deleteUploadFile: (name) =>
      withFallback(() => mongo.deleteUploadFile(name), () => local.deleteUploadFile(name)),
    importPosts: (items) =>
      withFallback(() => mongo.importPosts(items), () => local.importPosts(items)),
    getUploadResource: async (filename) => {
      if (!fallbackActive) {
        try {
          return await mongo.getUploadResource(filename);
        } catch (err) {
          if (!isConnError(err)) throw err;
          fallbackActive = true;
          lastMongoError = err.message;
        }
      }
      return null;
    },
    resolveUploadPath: (filename) => local.resolveUploadPath(filename),
  };
}

export function createAppServer({
  baseDir = process.env.VERCEL ? path.join(os.tmpdir(), 'content-calendar') : __dirname,
  publicDir = path.join(__dirname, 'public'),
  mongoUri = '',
  dbName = 'content_calendar',
  storage: injectedStorage = null,
} = {}) {
  const storage =
    injectedStorage ||
    (mongoUri
      ? createResilientStorage(
          {
            uri: mongoUri,
            dbName,
            legacyDataDir: process.env.VERCEL ? '' : path.join(baseDir, 'data'),
            legacyUploadsDir: process.env.VERCEL ? '' : path.join(baseDir, 'uploads'),
          },
          baseDir
        )
      : createStorage(baseDir));

  const handler = async (req, res) => {
    try {
      const url = new URL(req.url || '/', 'http://localhost');
      const pathname = decodeURIComponent(url.pathname);
      const method = (req.method || 'GET').toUpperCase();

      if (method === 'GET' && pathname === '/api/health') {
        if (typeof storage.ensureReady === 'function') {
          await storage.ensureReady();
        }
        sendJson(res, 200, {
          ok: true,
          storage: storage.kind || 'local',
          dbName: storage.dbName || null,
        });
        return;
      }

      if (pathname === '/api/posts') {
        if (method === 'GET') {
          const posts = await storage.listPosts();
          sendJson(res, 200, { posts });
          return;
        }
        if (method === 'POST') {
          const body = await readJsonBody(req);
          const created = await storage.createPost(body);
          sendJson(res, 201, { post: created });
          return;
        }
      }

      if (pathname.startsWith('/api/posts/')) {
        const id = pathname.slice('/api/posts/'.length);
        if (!id || id.includes('/')) {
          sendError(res, 400, 'Invalid post ID');
          return;
        }
        if (method === 'PUT' || method === 'PATCH') {
          const body = await readJsonBody(req);
          const updated = await storage.updatePost(id, body);
          if (!updated) {
            sendError(res, 404, 'ไม่พบคอนเทนต์ที่ต้องการแก้ไข');
            return;
          }
          sendJson(res, 200, { post: updated });
          return;
        }
        if (method === 'DELETE') {
          const deleted = await storage.deletePost(id);
          if (!deleted) {
            sendError(res, 404, 'ไม่พบคอนเทนต์ที่ต้องการลบ');
            return;
          }
          sendJson(res, 200, { ok: true });
          return;
        }
      }

      if (pathname === '/api/upload' && method === 'POST') {
        const contentType = String(req.headers['content-type'] || '').toLowerCase();
        if (contentType.includes('application/json')) {
          const body = await readJsonBody(req);
          if (!body.dataBase64 || typeof body.dataBase64 !== 'string') {
            sendError(res, 400, 'ไม่พบข้อมูลไฟล์');
            return;
          }
          const rawBase64 = body.dataBase64.replace(/^data:[^;]+;base64,/, '');
          const buffer = Buffer.from(rawBase64, 'base64');
          if (!buffer.length || buffer.length > MAX_UPLOAD_BYTES) {
            sendError(res, 400, 'ขนาดไฟล์ไม่ถูกต้องหรือใหญ่เกิน 150MB');
            return;
          }
          const saved = await storage.saveUploadBuffer(
            buffer,
            body.filename || 'media.png',
            body.mimeType || ''
          );
          sendJson(res, 201, { image: saved, media: saved });
          return;
        }

        const buffer = await readBodyBuffer(req, MAX_UPLOAD_BYTES);
        if (!buffer.length) {
          sendError(res, 400, 'ไฟล์ว่างเปล่า');
          return;
        }
        const rawHeaderName = req.headers['x-filename'];
        const originalName = rawHeaderName
          ? decodeURIComponent(String(rawHeaderName))
          : 'media.png';
        const saved = await storage.saveUploadBuffer(buffer, originalName, contentType);
        sendJson(res, 201, { image: saved, media: saved });
        return;
      }

      if (pathname.startsWith('/api/upload/') && method === 'DELETE') {
        const filename = pathname.slice('/api/upload/'.length);
        const removed = await storage.deleteUploadFile(filename);
        sendJson(res, 200, { ok: removed });
        return;
      }

      if (pathname === '/api/import' && method === 'POST') {
        const body = await readJsonBody(req);
        const list = Array.isArray(body) ? body : body.posts;
        const posts = await storage.importPosts(list);
        sendJson(res, 200, { posts });
        return;
      }

      if (pathname === '/api/export/csv' && method === 'GET') {
        const posts = await storage.listPosts();
        const csv = postsToCsv(posts);
        res.writeHead(200, {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': 'attachment; filename="content-calendar.csv"',
        });
        res.end(csv);
        return;
      }

      if (pathname === '/api/export/json' && method === 'GET') {
        const posts = await storage.listPosts();
        res.writeHead(200, {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Disposition': 'attachment; filename="content-calendar-backup.json"',
        });
        res.end(JSON.stringify({ exportedAt: new Date().toISOString(), posts }, null, 2));
        return;
      }

      if (pathname.startsWith('/uploads/') && method === 'GET') {
        const filename = pathname.slice('/uploads/'.length);
        const isDownload = url.searchParams.get('download') === '1';

        if (typeof storage.getUploadResource === 'function') {
          const resource = await storage.getUploadResource(filename);
          if (resource) {
            const requestedName = url.searchParams.get('name') || resource.filename;
            await serveStreamResource(res, resource, {
              cacheControl: isDownload ? 'no-store' : 'public, max-age=31536000, immutable',
              downloadName: isDownload ? requestedName : '',
              rangeHeader: String(req.headers.range || ''),
            });
            return;
          }
          if (typeof storage.resolveUploadPath !== 'function') {
            sendError(res, 404, 'Not found');
            return;
          }
        }

        const resolved = storage.resolveUploadPath(filename);
        if (!resolved) {
          sendError(res, 403, 'Forbidden');
          return;
        }
        const requestedName = url.searchParams.get('name') || resolved.cleanName;
        await serveFile(res, resolved.targetPath, {
          cacheControl: isDownload ? 'no-store' : 'public, max-age=31536000, immutable',
          downloadName: isDownload ? requestedName : '',
          rangeHeader: String(req.headers.range || ''),
        });
        return;
      }

      if (method === 'GET') {
        const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
        const resolvedPublic = path.resolve(publicDir);
        const candidate = path.resolve(resolvedPublic, relPath);
        if (!candidate.startsWith(resolvedPublic + path.sep) && candidate !== resolvedPublic) {
          sendError(res, 403, 'Forbidden');
          return;
        }
        const isDownload = url.searchParams.get('download') === '1';
        const requestedName = url.searchParams.get('name') || path.basename(candidate);
        await serveFile(res, candidate, {
          downloadName: isDownload ? requestedName : '',
        });
        return;
      }

      sendError(res, 404, 'Not found');
    } catch (err) {
      const status = err.statusCode || 500;
      sendError(res, status, err.message || 'Internal Server Error');
    }
  };

  const server = http.createServer(handler);

  return { server, storage, handler };
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectRun) {
  loadDotEnv();
  const port = Number(process.env.PORT || 3456);
  const mongoUri = process.env.MONGODB_URI || '';
  const dbName = process.env.MONGODB_DB || 'content_calendar';

  const { server, storage } = createAppServer({ mongoUri, dbName });

  (async () => {
    if (typeof storage.ensureReady === 'function') {
      await storage.ensureReady();
      if (storage.kind === 'mongodb') {
        console.log(`Connected to MongoDB Atlas database: ${dbName}`);
      }
    }
    server.listen(port, '127.0.0.1', () => {
      const addr = server.address();
      const activePort = typeof addr === 'object' && addr ? addr.port : port;
      console.log(`\nContent Calendar App is running at: http://localhost:${activePort}`);
      console.log(`Storage mode: ${storage.kind || 'local'}\n`);
    });
  })().catch((err) => {
    console.error('Failed to initialize storage:', err.message);
    process.exit(1);
  });
}

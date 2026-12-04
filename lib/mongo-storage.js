import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { GridFSBucket, MongoClient } from 'mongodb';
import {
  ALLOWED_EXTENSIONS,
  EXT_TO_MIME,
  MIME_TO_EXT,
  inferMediaType,
  normalizePost,
} from './storage.js';

/**
 * Strip MongoDB's internal _id field from returned post documents.
 * @param {Record<string, any> | null} doc
 */
function stripMongoId(doc) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return normalizePost(rest, rest);
}

/**
 * Create a MongoDB + GridFS-backed content storage manager.
 * @param {{ uri: string, dbName?: string, legacyDataDir?: string, legacyUploadsDir?: string, client?: any }} options
 */
export function createMongoStorage({
  uri,
  dbName = 'content_calendar',
  legacyDataDir = '',
  legacyUploadsDir = '',
  client: injectedClient = null,
}) {
  if (!uri) {
    throw new Error('MONGODB_URI is required');
  }

  const client =
    injectedClient ||
    new MongoClient(uri, {
      serverSelectionTimeoutMS: 8000,
    });

  let readyPromise = null;
  let db = null;
  let postsCol = null;
  let bucket = null;

  async function ensureReady() {
    if (!readyPromise) {
      readyPromise = (async () => {
        if (!injectedClient) {
          await client.connect();
        }
        db = client.db(dbName);
        postsCol = db.collection('posts');
        bucket = new GridFSBucket(db, { bucketName: 'media' });

        await postsCol.createIndex({ id: 1 }, { unique: true });
        await postsCol.createIndex({ date: 1, time: 1 });
        await seedInitialDataIfEmpty();
      })().catch((err) => {
        readyPromise = null;
        throw err;
      });
    }
    await readyPromise;
    return { db, postsCol, bucket };
  }

  async function seedInitialDataIfEmpty() {
    const metaCol = db.collection('meta');
    const alreadyInit = await metaCol.findOne({ _id: 'init' });
    if (alreadyInit) return;

    const existingCount = await postsCol.countDocuments({}, { limit: 1 });
    if (existingCount > 0) {
      await metaCol.updateOne(
        { _id: 'init' },
        { $set: { initialized: true, initializedAt: new Date().toISOString() } },
        { upsert: true }
      );
      return;
    }

    let initialPosts = null;
    if (legacyDataDir) {
      const legacyFile = path.join(legacyDataDir, 'contents.json');
      try {
        const raw = await fs.readFile(legacyFile, 'utf8');
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          initialPosts = [];
          for (const item of parsed) {
            const normalized = normalizePost(item, item);
            if (legacyUploadsDir && Array.isArray(normalized.images)) {
              for (const media of normalized.images) {
                if (media.isLocal && media.filename) {
                  const localFilePath = path.join(legacyUploadsDir, path.basename(media.filename));
                  try {
                    const buf = await fs.readFile(localFilePath);
                    const ext = path.extname(media.filename).toLowerCase();
                    const contentType = EXT_TO_MIME[ext] || 'application/octet-stream';
                    await writeToGridFs(buf, media.filename, contentType);
                  } catch {
                    // Ignore missing local file during migration
                  }
                }
              }
            }
            initialPosts.push(normalized);
          }
        }
      } catch {
        // No legacy JSON to migrate
      }
    }

    if (initialPosts && initialPosts.length > 0) {
      await postsCol.insertMany(initialPosts.map((p) => ({ ...p })));
    }

    await metaCol.updateOne(
      { _id: 'init' },
      { $set: { initialized: true, initializedAt: new Date().toISOString() } },
      { upsert: true }
    );
  }

  async function writeToGridFs(buffer, filename, contentType) {
    await new Promise((resolve, reject) => {
      const uploadStream = bucket.openUploadStream(filename, {
        contentType,
      });
      uploadStream.on('error', reject);
      uploadStream.on('finish', resolve);
      Readable.from(buffer).pipe(uploadStream);
    });
  }

  async function listPosts() {
    await ensureReady();
    const docs = await postsCol.find({}).sort({ date: 1, time: 1 }).toArray();
    return docs.map(stripMongoId);
  }

  async function createPost(payload) {
    await ensureReady();
    const post = normalizePost(payload, null);
    await postsCol.insertOne({ ...post });
    return post;
  }

  async function updatePost(id, payload) {
    await ensureReady();
    const existingDoc = await postsCol.findOne({ id });
    if (!existingDoc) return null;

    const previous = stripMongoId(existingDoc);
    const updated = normalizePost({ ...payload, id }, previous);
    await postsCol.replaceOne({ id }, { ...updated });

    const keptFilenames = new Set(
      updated.images.filter((i) => i.isLocal && i.filename).map((i) => i.filename)
    );
    const removedFilenames = previous.images
      .filter((i) => i.isLocal && i.filename && !keptFilenames.has(i.filename))
      .map((i) => i.filename);

    await cleanupUnusedFiles(removedFilenames);
    return updated;
  }

  async function deletePost(id) {
    await ensureReady();
    const existingDoc = await postsCol.findOne({ id });
    if (!existingDoc) return false;

    const target = stripMongoId(existingDoc);
    await postsCol.deleteOne({ id });

    const candidateFiles = target.images
      .filter((img) => img.isLocal && img.filename)
      .map((img) => img.filename);
    await cleanupUnusedFiles(candidateFiles);
    return true;
  }

  async function cleanupUnusedFiles(filenames) {
    if (!filenames.length) return;
    const allPosts = await postsCol.find({}, { projection: { images: 1 } }).toArray();
    const stillUsed = new Set();
    for (const doc of allPosts) {
      for (const img of doc.images || []) {
        if (img.isLocal && img.filename) {
          stillUsed.add(img.filename);
        }
      }
    }
    for (const filename of filenames) {
      if (!stillUsed.has(filename)) {
        await deleteUploadFile(filename).catch(() => {});
      }
    }
  }

  async function saveUploadBuffer(buffer, originalName = 'media.png', mimeType = '') {
    await ensureReady();
    const rawExt = path.extname(String(originalName)).toLowerCase();
    const mimeExt = MIME_TO_EXT[String(mimeType).toLowerCase()] || '';
    const ext = ALLOWED_EXTENSIONS.has(rawExt) ? rawExt : mimeExt;

    if (!ext || !ALLOWED_EXTENSIONS.has(ext)) {
      const error = new Error('รองรับเฉพาะไฟล์รูปภาพ (PNG, JPG, WEBP, GIF, SVG, AVIF) และวิดีโอ (MP4, MOV, WEBM, M4V)');
      error.statusCode = 400;
      throw error;
    }

    const baseName = path
      .basename(String(originalName), rawExt)
      .replace(/[^a-zA-Z0-9ก-๙_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'media';

    const uniqueId = crypto.randomBytes(5).toString('hex');
    const filename = `${Date.now()}-${uniqueId}-${baseName}${ext}`;
    const contentType = EXT_TO_MIME[ext] || mimeType || 'application/octet-stream';

    await writeToGridFs(buffer, filename, contentType);

    return {
      id: crypto.randomUUID(),
      filename,
      name: String(originalName || filename),
      url: `/uploads/${encodeURIComponent(filename)}`,
      mediaType: inferMediaType(filename),
      isLocal: true,
    };
  }

  async function getUploadResource(filename) {
    await ensureReady();
    const cleanName = path.basename(String(filename || ''));
    if (!cleanName || cleanName !== filename) return null;

    const fileDoc = await db.collection('media.files').findOne({ filename: cleanName });
    if (!fileDoc) return null;

    const ext = path.extname(cleanName).toLowerCase();
    return {
      filename: cleanName,
      length: fileDoc.length,
      contentType: fileDoc.contentType || EXT_TO_MIME[ext] || 'application/octet-stream',
      openStream: (start, endInclusive) => {
        if (typeof start === 'number' && typeof endInclusive === 'number') {
          return bucket.openDownloadStream(fileDoc._id, { start, end: endInclusive + 1 });
        }
        return bucket.openDownloadStream(fileDoc._id);
      },
    };
  }

  async function deleteUploadFile(filename) {
    await ensureReady();
    const cleanName = path.basename(String(filename || ''));
    if (!cleanName || cleanName !== filename) return false;

    const files = await db.collection('media.files').find({ filename: cleanName }).toArray();
    if (!files.length) return false;
    for (const file of files) {
      await bucket.delete(file._id);
    }
    return true;
  }

  async function importPosts(incomingPosts) {
    if (!Array.isArray(incomingPosts)) {
      const err = new Error('รูปแบบข้อมูล JSON ไม่ถูกต้อง');
      err.statusCode = 400;
      throw err;
    }
    await ensureReady();
    const existing = await listPosts();
    const byId = new Map(existing.map((p) => [p.id, p]));
    for (const item of incomingPosts) {
      const normalized = normalizePost(item, item?.id ? byId.get(item.id) ?? null : null);
      byId.set(normalized.id, normalized);
      await postsCol.replaceOne({ id: normalized.id }, { ...normalized }, { upsert: true });
    }
    return listPosts();
  }

  async function close() {
    if (!injectedClient) {
      await client.close();
    }
  }

  return {
    kind: 'mongodb',
    dbName,
    ensureReady,
    listPosts,
    createPost,
    updatePost,
    deletePost,
    saveUploadBuffer,
    getUploadResource,
    deleteUploadFile,
    importPosts,
    close,
  };
}

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { createAppServer } from '../server.js';

function createMockRequest(method, url, headers = {}, body = null) {
  const buf = body === null
    ? Buffer.alloc(0)
    : Buffer.isBuffer(body)
      ? body
      : Buffer.from(typeof body === 'string' ? body : JSON.stringify(body), 'utf8');

  const stream = Readable.from(buf.length ? [buf] : []);
  stream.method = method;
  stream.url = url;
  stream.headers = Object.fromEntries(
    Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])
  );
  return stream;
}

function createMockResponse() {
  const chunks = [];
  const res = new EventEmitter();
  res.statusCode = 200;
  res.headers = {};
  res.writeHead = (statusCode, headers = {}) => {
    res.statusCode = statusCode;
    for (const [k, v] of Object.entries(headers)) {
      res.headers[k.toLowerCase()] = v;
    }
  };
  res.write = (chunk) => {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    return true;
  };
  res.end = (chunk) => {
    if (chunk !== undefined) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    res.body = Buffer.concat(chunks);
    res.emit('finish');
  };
  return res;
}

async function createTestApp() {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'content-cal-test-'));
  const { server, storage } = createAppServer({ baseDir: tmpDir });
  const handler = server.listeners('request')[0];

  async function request(method, url, headers = {}, body = null) {
    const req = createMockRequest(method, url, headers, body);
    const res = createMockResponse();
    await new Promise((resolve) => {
      res.on('finish', resolve);
      handler(req, res);
    });
    return {
      status: res.statusCode,
      headers: res.headers,
      buffer: res.body,
      text: () => res.body.toString('utf8'),
      json: () => JSON.parse(res.body.toString('utf8')),
    };
  }

  return {
    tmpDir,
    storage,
    request,
    cleanup: () => fs.rm(tmpDir, { recursive: true, force: true }),
  };
}

test('serves frontend HTML, static assets, and starter posts', async () => {
  const app = await createTestApp();
  try {
    const htmlRes = await app.request('GET', '/');
    assert.equal(htmlRes.status, 200);
    assert.match(htmlRes.text(), /Content Studio/);

    const cssRes = await app.request('GET', '/styles.css');
    assert.equal(cssRes.status, 200);
    assert.match(cssRes.headers['content-type'], /text\/css/);

    const favRes = await app.request('GET', '/favicon.svg');
    assert.equal(favRes.status, 200);
    assert.match(favRes.headers['content-type'], /image\/svg\+xml/);

    const postsRes = await app.request('GET', '/api/posts');
    assert.equal(postsRes.status, 200);
    const data = postsRes.json();
    assert.ok(Array.isArray(data.posts));
    assert.equal(data.posts.length, 3);
  } finally {
    await app.cleanup();
  }
});

test('uploads image, attaches to post, serves image, reschedules, exports CSV, and cleans up orphaned file on delete', async () => {
  const app = await createTestApp();
  try {
    const pngBytes = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
      'base64'
    );

    // 1. Upload binary image
    const uploadRes = await app.request(
      'POST',
      '/api/upload',
      {
        'Content-Type': 'image/png',
        'X-Filename': encodeURIComponent('โปรโมชั่น-1.png'),
      },
      pngBytes
    );
    assert.equal(uploadRes.status, 201);
    const uploadData = uploadRes.json();
    assert.ok(uploadData.image.filename.endsWith('.png'));
    assert.equal(uploadData.image.isLocal, true);

    // 2. Fetch uploaded image back
    const imgRes = await app.request('GET', uploadData.image.url);
    assert.equal(imgRes.status, 200);
    assert.equal(imgRes.headers['content-type'], 'image/png');
    assert.deepEqual(imgRes.buffer, pngBytes);

    // 3. Create post with attached image
    const createRes = await app.request(
      'POST',
      '/api/posts',
      { 'Content-Type': 'application/json' },
      {
        title: 'โพสต์ทดสอบภาพแนบ',
        date: '2026-12-15',
        time: '19:00',
        platform: 'instagram',
        format: 'carousel',
        status: 'scheduled',
        caption: 'ทดสอบแคปชัน',
        hashtags: '#test',
        images: [uploadData.image],
        coverIndex: 0,
      }
    );
    assert.equal(createRes.status, 201);
    const { post } = createRes.json();
    assert.equal(post.images.length, 1);
    assert.equal(post.date, '2026-12-15');

    // 4. Reschedule post via PUT
    const updateRes = await app.request(
      'PUT',
      `/api/posts/${post.id}`,
      { 'Content-Type': 'application/json' },
      { ...post, date: '2026-12-20', status: 'published' }
    );
    assert.equal(updateRes.status, 200);
    const updated = updateRes.json().post;
    assert.equal(updated.date, '2026-12-20');
    assert.equal(updated.status, 'published');

    // 5. Export CSV includes post with UTF-8 BOM
    const csvRes = await app.request('GET', '/api/export/csv');
    assert.equal(csvRes.status, 200);
    const csvText = csvRes.text();
    assert.ok(csvText.startsWith('\uFEFF'));
    assert.match(csvText, /โพสต์ทดสอบภาพแนบ/);

    // 6. Delete post and verify orphan image file is cleaned up
    const delRes = await app.request('DELETE', `/api/posts/${post.id}`);
    assert.equal(delRes.status, 200);

    const imgAfterDelete = await app.request('GET', uploadData.image.url);
    assert.equal(imgAfterDelete.status, 404);
  } finally {
    await app.cleanup();
  }
});

test('supports JSON base64 upload and rejects disallowed file types and path traversal', async () => {
  const app = await createTestApp();
  try {
    const pngBase64 =
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';

    const jsonUpload = await app.request(
      'POST',
      '/api/upload',
      { 'Content-Type': 'application/json' },
      { filename: 'clipboard.png', mimeType: 'image/png', dataBase64: pngBase64 }
    );
    assert.equal(jsonUpload.status, 201);
    assert.equal(jsonUpload.json().image.isLocal, true);

    const badUpload = await app.request(
      'POST',
      '/api/upload',
      { 'Content-Type': 'application/javascript', 'X-Filename': 'evil.js' },
      Buffer.from('console.log(1)')
    );
    assert.equal(badUpload.status, 400);

    const traversal = await app.request('GET', '/uploads/..%2Fpackage.json');
    assert.ok([403, 404].includes(traversal.status));
  } finally {
    await app.cleanup();
  }
});

test('uploads video, supports range requests and attachment download header', async () => {
  const app = await createTestApp();
  try {
    const fakeMp4 = Buffer.from('00000018667479706d703432000000006d70343269736f6d', 'hex');

    const uploadRes = await app.request(
      'POST',
      '/api/upload',
      {
        'Content-Type': 'video/mp4',
        'X-Filename': encodeURIComponent('clip-reel.mp4'),
      },
      fakeMp4
    );
    assert.equal(uploadRes.status, 201);
    const { media } = uploadRes.json();
    assert.equal(media.mediaType, 'video');
    assert.ok(media.filename.endsWith('.mp4'));

    // Range request
    const rangeRes = await app.request('GET', media.url, { Range: 'bytes=0-7' });
    assert.equal(rangeRes.status, 206);
    assert.equal(rangeRes.headers['content-range'], `bytes 0-7/${fakeMp4.length}`);
    assert.deepEqual(rangeRes.buffer, fakeMp4.subarray(0, 8));

    // Download attachment header
    const dlRes = await app.request('GET', `${media.url}?download=1&name=${encodeURIComponent('clip-reel.mp4')}`);
    assert.equal(dlRes.status, 200);
    assert.match(dlRes.headers['content-disposition'], /^attachment;/);
    assert.deepEqual(dlRes.buffer, fakeMp4);
  } finally {
    await app.cleanup();
  }
});

test('attaches valid http/https links, strips unsafe schemes, and exports links in CSV', async () => {
  const app = await createTestApp();
  try {
    const createRes = await app.request(
      'POST',
      '/api/posts',
      { 'Content-Type': 'application/json' },
      {
        title: 'โพสต์พร้อมลิงก์ Canva',
        date: '2026-12-18',
        links: [
          { title: 'Canva Design', url: 'https://www.canva.com/design/abc' },
          { title: 'Bad Link', url: 'javascript:alert(1)' },
        ],
      }
    );
    assert.equal(createRes.status, 201);
    const { post } = createRes.json();
    assert.equal(post.links.length, 1);
    assert.equal(post.links[0].title, 'Canva Design');
    assert.equal(post.links[0].url, 'https://www.canva.com/design/abc');

    const csvRes = await app.request('GET', '/api/export/csv');
    const csvText = csvRes.text();
    assert.match(csvText, /Canva Design: https:\/\/www\.canva\.com\/design\/abc/);
  } finally {
    await app.cleanup();
  }
});

test('streams media from GridFS-compatible storage with range and download headers', async () => {
  const sampleBytes = Buffer.from('0123456789abcdef', 'utf8');
  const mockStorage = {
    kind: 'mongodb',
    dbName: 'content_calendar',
    ensureReady: async () => {},
    listPosts: async () => [],
    getUploadResource: async (filename) => {
      if (filename !== 'demo.mp4') return null;
      return {
        filename: 'demo.mp4',
        length: sampleBytes.length,
        contentType: 'video/mp4',
        openStream: (start, endInclusive) => {
          if (typeof start === 'number' && typeof endInclusive === 'number') {
            return Readable.from([sampleBytes.subarray(start, endInclusive + 1)]);
          }
          return Readable.from([sampleBytes]);
        },
      };
    },
  };

  const { server } = createAppServer({ storage: mockStorage });
  const handler = server.listeners('request')[0];

  async function request(method, url, headers = {}) {
    const req = createMockRequest(method, url, headers, null);
    const res = createMockResponse();
    await new Promise((resolve) => {
      res.on('finish', resolve);
      handler(req, res);
    });
    return {
      status: res.statusCode,
      headers: res.headers,
      buffer: res.body,
      json: () => JSON.parse(res.body.toString('utf8')),
    };
  }

  const health = await request('GET', '/api/health');
  assert.equal(health.status, 200);
  assert.deepEqual(health.json(), { ok: true, storage: 'mongodb', dbName: 'content_calendar' });

  const rangeRes = await request('GET', '/uploads/demo.mp4', { Range: 'bytes=2-5' });
  assert.equal(rangeRes.status, 206);
  assert.equal(rangeRes.headers['content-range'], 'bytes 2-5/16');
  assert.equal(rangeRes.buffer.toString('utf8'), '2345');

  const dlRes = await request('GET', '/uploads/demo.mp4?download=1&name=my-reel.mp4');
  assert.equal(dlRes.status, 200);
  assert.match(dlRes.headers['content-disposition'], /^attachment;/);
  assert.equal(dlRes.buffer.toString('utf8'), '0123456789abcdef');
});

test('Vercel serverless handler serves /api/health and /api/posts using /tmp fallback', async () => {
  const prevVercel = process.env.VERCEL;
  const prevMongo = process.env.MONGODB_URI;
  process.env.VERCEL = '1';
  process.env.MONGODB_URI = '';
  try {
    const mod = await import('../api/app.js?t=' + Date.now());
    const vercelHandler = mod.default;

    const call = async (method, url) => {
      const req = createMockRequest(method, url, {}, null);
      const res = createMockResponse();
      await new Promise((resolve) => {
        res.on('finish', resolve);
        vercelHandler(req, res);
      });
      return { status: res.statusCode, json: () => JSON.parse(res.body.toString('utf8')) };
    };

    const health = await call('GET', '/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.json().ok, true);

    const posts = await call('GET', '/api/posts');
    assert.equal(posts.status, 200);
    assert.ok(Array.isArray(posts.json().posts));
    assert.ok(posts.json().posts.length >= 1);
  } finally {
    if (prevVercel === undefined) delete process.env.VERCEL;
    else process.env.VERCEL = prevVercel;
    if (prevMongo === undefined) delete process.env.MONGODB_URI;
    else process.env.MONGODB_URI = prevMongo;
  }
});

test('supports selecting multiple platforms and exporting them in CSV', async () => {
  const app = await createTestApp();
  try {
    const createRes = await app.request(
      'POST',
      '/api/posts',
      { 'Content-Type': 'application/json' },
      {
        title: 'โพสต์หลายแพลตฟอร์ม',
        date: '2026-12-22',
        platforms: ['instagram', 'tiktok', 'instagram', 'invalid-platform', 'facebook'],
      }
    );
    assert.equal(createRes.status, 201);
    const { post } = createRes.json();
    assert.deepEqual(post.platforms, ['instagram', 'tiktok', 'facebook']);
    assert.equal(post.platform, 'instagram');

    const csvRes = await app.request('GET', '/api/export/csv');
    assert.match(csvRes.text(), /instagram, tiktok, facebook/);
  } finally {
    await app.cleanup();
  }
});

test('uploads multiple file types (PDF, MP3, PNG) and attaches multiple links to one post', async () => {
  const app = await createTestApp();
  try {
    const pdfRes = await app.request(
      'POST',
      '/api/upload',
      { 'Content-Type': 'application/pdf', 'X-Filename': 'content-brief.pdf' },
      Buffer.from('%PDF-1.4 sample')
    );
    assert.equal(pdfRes.status, 201);
    const pdfFile = pdfRes.json().media;
    assert.equal(pdfFile.mediaType, 'file');
    assert.ok(pdfFile.size > 0);

    const mp3Res = await app.request(
      'POST',
      '/api/upload',
      { 'Content-Type': 'audio/mpeg', 'X-Filename': 'bgm.mp3' },
      Buffer.from('ID3sampleaudio')
    );
    assert.equal(mp3Res.status, 201);
    const mp3File = mp3Res.json().media;
    assert.equal(mp3File.mediaType, 'audio');

    const postRes = await app.request(
      'POST',
      '/api/posts',
      { 'Content-Type': 'application/json' },
      {
        title: 'โพสต์หลายไฟล์และหลายลิงก์',
        date: '2026-12-25',
        images: [pdfFile, mp3File],
        links: [
          { title: 'Canva', url: 'https://www.canva.com/design/1' },
          { title: 'Drive', url: 'https://drive.google.com/folder/2' },
          { title: 'Brief', url: 'https://notion.so/brief-3' },
        ],
      }
    );
    assert.equal(postRes.status, 201);
    const { post } = postRes.json();
    assert.equal(post.images.length, 2);
    assert.equal(post.links.length, 3);
  } finally {
    await app.cleanup();
  }
});

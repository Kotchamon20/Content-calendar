import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export const IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.svg',
  '.avif',
]);

export const VIDEO_EXTENSIONS = new Set([
  '.mp4',
  '.mov',
  '.webm',
  '.m4v',
]);

export const ALLOWED_EXTENSIONS = new Set([
  ...IMAGE_EXTENSIONS,
  ...VIDEO_EXTENSIONS,
]);

export const MIME_TO_EXT = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
  'image/avif': '.avif',
  'video/mp4': '.mp4',
  'video/quicktime': '.mov',
  'video/webm': '.webm',
  'video/x-m4v': '.m4v',
};

export const EXT_TO_MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.webm': 'video/webm',
  '.m4v': 'video/x-m4v',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
};

export const VALID_PLATFORMS = new Set([
  'instagram',
  'tiktok',
  'facebook',
  'youtube',
  'x',
  'line',
  'lemon8',
  'blog',
]);

export const VALID_FORMATS = new Set([
  'single',
  'carousel',
  'video',
  'story',
  'article',
  'live',
]);

export const VALID_STATUSES = new Set([
  'idea',
  'drafting',
  'review',
  'scheduled',
  'published',
]);

export function inferMediaType(filenameOrUrl = '', explicitType = '') {
  if (explicitType === 'video' || explicitType === 'image') {
    return explicitType;
  }
  const clean = String(filenameOrUrl).split('?')[0].split('#')[0];
  const ext = path.extname(clean).toLowerCase();
  if (VIDEO_EXTENSIONS.has(ext)) return 'video';
  return 'image';
}

/**
 * Normalize a content post payload to a consistent schema.
 * @param {Record<string, any>} raw
 * @param {Record<string, any> | null} existing
 */
export function normalizePost(raw = {}, existing = null) {
  const now = new Date().toISOString();
  const images = Array.isArray(raw.images)
    ? raw.images
        .filter((img) => img && typeof img.url === 'string' && img.url.trim() !== '')
        .map((img) => ({
          id: typeof img.id === 'string' && img.id ? img.id : crypto.randomUUID(),
          url: img.url.trim(),
          filename: typeof img.filename === 'string' ? img.filename : '',
          name: typeof img.name === 'string' ? img.name : 'media',
          mediaType: inferMediaType(img.filename || img.url, img.mediaType),
          isLocal: Boolean(img.isLocal),
        }))
    : existing?.images ?? [];

  let coverIndex = Number.isInteger(raw.coverIndex)
    ? raw.coverIndex
    : existing?.coverIndex ?? 0;
  if (images.length === 0) {
    coverIndex = 0;
  } else if (coverIndex < 0 || coverIndex >= images.length) {
    coverIndex = 0;
  }

  const links = Array.isArray(raw.links)
    ? raw.links
        .map((item) => {
          if (!item || typeof item.url !== 'string') return null;
          const trimmed = item.url.trim();
          if (!trimmed) return null;
          try {
            const parsed = new URL(trimmed);
            if (!['http:', 'https:'].includes(parsed.protocol)) return null;
            const fallbackTitle = parsed.hostname.replace(/^www\./, '') || trimmed;
            return {
              id: typeof item.id === 'string' && item.id ? item.id : crypto.randomUUID(),
              url: parsed.toString(),
              title: String(item.title ?? '').trim() || fallbackTitle,
            };
          } catch {
            return null;
          }
        })
        .filter(Boolean)
    : existing?.links ?? [];

  const rawPlatforms = Array.isArray(raw.platforms)
    ? raw.platforms.filter((p) => VALID_PLATFORMS.has(p))
    : typeof raw.platform === 'string' && VALID_PLATFORMS.has(raw.platform)
      ? [raw.platform]
      : Array.isArray(existing?.platforms) && existing.platforms.length > 0
        ? existing.platforms.filter((p) => VALID_PLATFORMS.has(p))
        : VALID_PLATFORMS.has(existing?.platform)
          ? [existing.platform]
          : ['instagram'];

  const platforms = Array.from(new Set(rawPlatforms));
  if (platforms.length === 0) {
    platforms.push(VALID_PLATFORMS.has(raw.platform) ? raw.platform : 'instagram');
  }
  const platform = platforms[0];
  const format = VALID_FORMATS.has(raw.format)
    ? raw.format
    : existing?.format ?? 'single';
  const status = VALID_STATUSES.has(raw.status)
    ? raw.status
    : existing?.status ?? 'idea';

  const dateStr =
    typeof raw.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.date)
      ? raw.date
      : existing?.date ?? new Date().toISOString().slice(0, 10);

  const timeStr =
    typeof raw.time === 'string' && /^\d{2}:\d{2}$/.test(raw.time)
      ? raw.time
      : existing?.time ?? '10:00';

  return {
    id: existing?.id || (typeof raw.id === 'string' && raw.id ? raw.id : crypto.randomUUID()),
    title: String(raw.title ?? existing?.title ?? '').trim() || 'คอนเทนต์ไม่มีชื่อ',
    date: dateStr,
    time: timeStr,
    platform,
    platforms,
    format,
    status,
    caption: String(raw.caption ?? existing?.caption ?? ''),
    hashtags: String(raw.hashtags ?? existing?.hashtags ?? ''),
    notes: String(raw.notes ?? existing?.notes ?? ''),
    images,
    coverIndex,
    links,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
}

/**
 * Create default starter posts for first-time launch so users see how the calendar works.
 */
export function buildStarterPosts() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const clampDay = (d) => `${yyyy}-${mm}-${String(Math.min(28, Math.max(1, d))).padStart(2, '0')}`;
  const day1 = clampDay(today.getDate());
  const day2 = clampDay(today.getDate() + 2 > 28 ? 2 : today.getDate() + 2);
  const day3 = clampDay(today.getDate() + 4 > 28 ? 5 : today.getDate() + 4);

  return [
    normalizePost({
      title: 'เปิดตัวคอลเลกชันใหม่ + เซตภาพ Moodboard',
      date: day1,
      time: '18:00',
      platform: 'instagram',
      format: 'carousel',
      status: 'scheduled',
      caption: 'พร้อมแล้วหรือยัง? เตรียมพบกับคอลเลกชันใหม่ล่าสุดที่ออกแบบมาเพื่อวันสบายๆ ของคุณ\n\nเลื่อนดูภาพตัวอย่างได้เลย',
      hashtags: '#NewCollection #ContentPlan #Lifestyle',
      notes: 'แนบภาพ Carousel 4-5 รูป ลากภาพเข้ามาวางในหน้านี้ได้เลย',
      images: [
        {
          id: 'sample-1',
          url: '/samples/sample-fashion.svg',
          filename: '',
          name: 'sample-fashion.svg',
          mediaType: 'image',
          isLocal: false,
        },
      ],
      coverIndex: 0,
    }),
    normalizePost({
      title: 'เบื้องหลังการถ่ายทำ 1 วัน (Behind the Scenes)',
      date: day2,
      time: '12:30',
      platform: 'tiktok',
      format: 'video',
      status: 'drafting',
      caption: 'พาไปดูเบื้องหลังกองถ่ายวันนี้ บอกเลยว่าสนุกและวุ่นวายมาก',
      hashtags: '#BTS #เบื้องหลัง #TikTokTH',
      notes: 'ใส่ไฟล์วิดีโอหรือภาพปกคลิป พร้อมกดดาวน์โหลดไปโพสต์ได้ทันที',
      images: [
        {
          id: 'sample-2',
          url: '/samples/sample-bts.svg',
          filename: '',
          name: 'sample-bts.svg',
          mediaType: 'image',
          isLocal: false,
        },
      ],
      coverIndex: 0,
    }),
    normalizePost({
      title: 'สรุป 5 ทริคจัดโต๊ะทำงานให้น่าถ่ายรูป',
      date: day3,
      time: '20:00',
      platform: 'lemon8',
      format: 'carousel',
      status: 'idea',
      caption: 'รวมไอเดียจัดมุมโต๊ะทำงานเล็กๆ ให้ดูคลีน ถ่ายรูปสวยทุกมุม',
      hashtags: '#จัดโต๊ะทำงาน #DeskSetup #Lemon8TH',
      notes: 'รอถ่ายภาพ Before / After เพิ่มเติม',
      images: [],
      coverIndex: 0,
      links: [
        {
          id: 'sample-link-1',
          url: 'https://www.canva.com/',
          title: 'Canva Template',
        },
      ],
    }),
  ];
}

/**
 * Convert posts array to UTF-8 BOM CSV string.
 * @param {Array<Record<string, any>>} posts
 */
export function postsToCsv(posts) {
  const escapeCell = (val) => {
    const str = String(val ?? '');
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const headers = [
    'ID',
    'วันที่โพสต์',
    'เวลา',
    'หัวข้อคอนเทนต์',
    'แพลตฟอร์ม',
    'รูปแบบ',
    'สถานะ',
    'จำนวนไฟล์แนบ',
    'ไฟล์แนบ',
    'ลิงก์แนบ',
    'แคปชัน',
    'แฮชแท็ก',
    'หมายเหตุ',
  ];

  const rows = posts.map((post) => [
    post.id,
    post.date,
    post.time,
    post.title,
    (Array.isArray(post.platforms) && post.platforms.length ? post.platforms : [post.platform]).join(', '),
    post.format,
    post.status,
    post.images.length,
    post.images.map((img) => img.name || img.url).join(' | '),
    (post.links || []).map((l) => `${l.title}: ${l.url}`).join(' | '),
    post.caption,
    post.hashtags,
    post.notes,
  ]);

  const lines = [headers, ...rows].map((row) => row.map(escapeCell).join(','));
  return '\uFEFF' + lines.join('\r\n');
}

/**
 * Create a filesystem-backed content storage manager.
 * @param {string} baseDir
 */
export function createStorage(baseDir) {
  const dataDir = path.join(baseDir, 'data');
  const uploadsDir = path.join(baseDir, 'uploads');
  const dataFile = path.join(dataDir, 'contents.json');

  async function ensureDirs() {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.mkdir(uploadsDir, { recursive: true });
  }

  async function readPosts() {
    await ensureDirs();
    try {
      const raw = await fs.readFile(dataFile, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => normalizePost(item, item));
      }
      return [];
    } catch (err) {
      if (err.code === 'ENOENT') {
        const starter = buildStarterPosts();
        await writePosts(starter);
        return starter;
      }
      throw err;
    }
  }

  async function writePosts(posts) {
    await ensureDirs();
    const tmpFile = `${dataFile}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(posts, null, 2), 'utf8');
    await fs.rename(tmpFile, dataFile);
  }

  async function listPosts() {
    const posts = await readPosts();
    return posts.sort((a, b) => {
      const cmp = a.date.localeCompare(b.date);
      if (cmp !== 0) return cmp;
      return a.time.localeCompare(b.time);
    });
  }

  async function createPost(payload) {
    const posts = await readPosts();
    const post = normalizePost(payload, null);
    posts.push(post);
    await writePosts(posts);
    return post;
  }

  async function updatePost(id, payload) {
    const posts = await readPosts();
    const index = posts.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const previous = posts[index];
    const updated = normalizePost({ ...payload, id }, previous);
    posts[index] = updated;
    await writePosts(posts);

    const keptFilenames = new Set(
      updated.images.filter((i) => i.isLocal && i.filename).map((i) => i.filename)
    );
    const removedFilenames = previous.images
      .filter((i) => i.isLocal && i.filename && !keptFilenames.has(i.filename))
      .map((i) => i.filename);

    await cleanupUnusedFiles(removedFilenames, posts);
    return updated;
  }

  async function deletePost(id) {
    const posts = await readPosts();
    const target = posts.find((item) => item.id === id);
    if (!target) return false;

    const remaining = posts.filter((item) => item.id !== id);
    await writePosts(remaining);

    const candidateFiles = target.images
      .filter((img) => img.isLocal && img.filename)
      .map((img) => img.filename);
    await cleanupUnusedFiles(candidateFiles, remaining);
    return true;
  }

  async function cleanupUnusedFiles(filenames, posts) {
    if (!filenames.length) return;
    const stillUsed = new Set();
    for (const post of posts) {
      for (const img of post.images) {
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

  function resolveUploadPath(filename) {
    const cleanName = path.basename(String(filename || ''));
    if (!cleanName || cleanName !== filename) return null;
    const targetPath = path.resolve(uploadsDir, cleanName);
    if (!targetPath.startsWith(path.resolve(uploadsDir) + path.sep)) {
      return null;
    }
    return { cleanName, targetPath };
  }

  async function saveUploadBuffer(buffer, originalName = 'media.png', mimeType = '') {
    await ensureDirs();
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
    const targetPath = path.join(uploadsDir, filename);
    await fs.writeFile(targetPath, buffer);

    return {
      id: crypto.randomUUID(),
      filename,
      name: String(originalName || filename),
      url: `/uploads/${encodeURIComponent(filename)}`,
      mediaType: inferMediaType(filename),
      isLocal: true,
    };
  }

  async function deleteUploadFile(filename) {
    const resolved = resolveUploadPath(filename);
    if (!resolved) return false;
    try {
      await fs.unlink(resolved.targetPath);
      return true;
    } catch (err) {
      if (err.code === 'ENOENT') return false;
      throw err;
    }
  }

  async function importPosts(incomingPosts) {
    if (!Array.isArray(incomingPosts)) {
      const err = new Error('รูปแบบข้อมูล JSON ไม่ถูกต้อง');
      err.statusCode = 400;
      throw err;
    }
    const existing = await readPosts();
    const byId = new Map(existing.map((p) => [p.id, p]));
    for (const item of incomingPosts) {
      const normalized = normalizePost(item, item?.id ? byId.get(item.id) ?? null : null);
      byId.set(normalized.id, normalized);
    }
    const merged = Array.from(byId.values());
    await writePosts(merged);
    return merged;
  }

  return {
    dataDir,
    uploadsDir,
    listPosts,
    createPost,
    updatePost,
    deletePost,
    saveUploadBuffer,
    deleteUploadFile,
    resolveUploadPath,
    importPosts,
  };
}

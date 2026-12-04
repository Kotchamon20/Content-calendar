const THAI_MONTHS = [
  'มกราคม',
  'กุมภาพันธ์',
  'มีนาคม',
  'เมษายน',
  'พฤษภาคม',
  'มิถุนายน',
  'กรกฎาคม',
  'สิงหาคม',
  'กันยายน',
  'ตุลาคม',
  'พฤศจิกายน',
  'ธันวาคม',
];

const THAI_MONTHS_SHORT = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.',
];

const WEEKDAYS_TH = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

const ICONS = {
  idea: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  drafting: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  review: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  scheduled: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  published: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  video: '<polygon points="6 3 20 12 6 21 6 3"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  plus: '<line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/>',
  calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  externalLink: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
  audio: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
};

function iconSvg(name, size = 14, filled = false) {
  const pathData = ICONS[name] || ICONS.image;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pathData}</svg>`;
}

const PLATFORMS = {
  instagram: { label: 'Instagram', short: 'IG' },
  tiktok: { label: 'TikTok', short: 'TikTok' },
  facebook: { label: 'Facebook', short: 'FB' },
  lemon8: { label: 'Lemon8', short: 'Lemon8' },
  youtube: { label: 'YouTube', short: 'YT' },
  line: { label: 'Line OA', short: 'LINE' },
  x: { label: 'X', short: 'X' },
  blog: { label: 'Blog', short: 'Blog' },
};

const FORMATS = {
  single: 'ภาพเดี่ยว',
  carousel: 'Carousel',
  video: 'คลิปสั้น / Reels',
  story: 'Story',
  article: 'บทความ',
  live: 'Live สด',
};

const STATUSES = {
  idea: { label: 'ไอเดีย', icon: 'idea', order: 0 },
  drafting: { label: 'กำลังทำ', icon: 'drafting', order: 1 },
  review: { label: 'รอตรวจ', icon: 'review', order: 2 },
  scheduled: { label: 'ตั้งเวลาแล้ว', icon: 'scheduled', order: 3 },
  published: { label: 'โพสต์แล้ว', icon: 'published', order: 4 },
};

const state = {
  posts: [],
  view: 'calendar',
  cursorYear: new Date().getFullYear(),
  cursorMonth: new Date().getMonth(),
  filters: {
    search: '',
    platform: 'all',
    status: 'all',
    onlyWithImages: false,
  },
  editingId: null,
  draftImages: [],
  draftCoverIndex: 0,
  draftLinks: [],
  draftPlatforms: ['instagram'],
  lightbox: {
    images: [],
    index: 0,
  },
  draggedPostId: null,
};

const els = {
  monthNav: document.getElementById('monthNav'),
  prevMonthBtn: document.getElementById('prevMonthBtn'),
  nextMonthBtn: document.getElementById('nextMonthBtn'),
  todayBtn: document.getElementById('todayBtn'),
  currentMonthLabel: document.getElementById('currentMonthLabel'),
  viewTabs: document.querySelectorAll('.view-tab'),
  searchInput: document.getElementById('searchInput'),
  platformFilters: document.getElementById('platformFilters'),
  statusFilter: document.getElementById('statusFilter'),
  onlyWithImagesCheckbox: document.getElementById('onlyWithImagesCheckbox'),
  statsChip: document.getElementById('statsChip'),
  mascotBtn: document.getElementById('mascotBtn'),
  mascotBubble: document.getElementById('mascotBubble'),
  mainContent: document.getElementById('mainContent'),
  newPostBtn: document.getElementById('newPostBtn'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  dataMenuBtn: document.getElementById('dataMenuBtn'),
  dataMenu: document.getElementById('dataMenu'),
  importJsonInput: document.getElementById('importJsonInput'),

  // Modal
  modalBackdrop: document.getElementById('postModalBackdrop'),
  modalTitle: document.getElementById('modalTitle'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  cancelModalBtn: document.getElementById('cancelModalBtn'),
  postForm: document.getElementById('postForm'),
  deletePostBtn: document.getElementById('deletePostBtn'),
  duplicatePostBtn: document.getElementById('duplicatePostBtn'),
  savePostBtn: document.getElementById('savePostBtn'),

  // Form fields
  postTitle: document.getElementById('postTitle'),
  postDate: document.getElementById('postDate'),
  postTime: document.getElementById('postTime'),
  postPlatformsPicker: document.getElementById('postPlatformsPicker'),
  platformSelectedCount: document.getElementById('platformSelectedCount'),
  postFormat: document.getElementById('postFormat'),
  postStatus: document.getElementById('postStatus'),
  postCaption: document.getElementById('postCaption'),
  postHashtags: document.getElementById('postHashtags'),
  postNotes: document.getElementById('postNotes'),
  captionCharCount: document.getElementById('captionCharCount'),
  copyCaptionBtn: document.getElementById('copyCaptionBtn'),

  // Media inside modal
  modalDropzone: document.getElementById('modalDropzone'),
  browseImagesBtn: document.getElementById('browseImagesBtn'),
  imageFileInput: document.getElementById('imageFileInput'),
  imageUrlInput: document.getElementById('imageUrlInput'),
  addImageUrlBtn: document.getElementById('addImageUrlBtn'),
  uploadProgress: document.getElementById('uploadProgress'),
  uploadProgressText: document.getElementById('uploadProgressText'),
  modalImageGallery: document.getElementById('modalImageGallery'),
  imageCountLabel: document.getElementById('imageCountLabel'),
  downloadAllMediaBtn: document.getElementById('downloadAllMediaBtn'),
  linkTitleInput: document.getElementById('linkTitleInput'),
  linkUrlInput: document.getElementById('linkUrlInput'),
  addLinkBtn: document.getElementById('addLinkBtn'),
  modalLinksList: document.getElementById('modalLinksList'),
  linkCountLabel: document.getElementById('linkCountLabel'),

  // Lightbox
  lightbox: document.getElementById('lightbox'),
  lightboxImg: document.getElementById('lightboxImg'),
  lightboxVideo: document.getElementById('lightboxVideo'),
  lightboxAudio: document.getElementById('lightboxAudio'),
  lightboxFileCard: document.getElementById('lightboxFileCard'),
  lightboxCaption: document.getElementById('lightboxCaption'),
  lightboxDownloadBtn: document.getElementById('lightboxDownloadBtn'),
  lightboxCloseBtn: document.getElementById('lightboxCloseBtn'),
  lightboxPrevBtn: document.getElementById('lightboxPrevBtn'),
  lightboxNextBtn: document.getElementById('lightboxNextBtn'),

  toastContainer: document.getElementById('toastContainer'),
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function toIsoDate(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function todayIso() {
  const now = new Date();
  return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

function formatThaiShortDate(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return `${d} ${THAI_MONTHS_SHORT[m - 1] || ''} ${y}`;
}

function showToast(message, isError = false) {
  const el = document.createElement('div');
  el.className = `toast${isError ? ' error' : ''}`;
  el.textContent = message;
  els.toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function getMediaKind(media) {
  if (!media) return 'image';
  if (['video', 'audio', 'file', 'image'].includes(media.mediaType)) {
    return media.mediaType;
  }
  const target = String(media.filename || media.url || '').split('?')[0].toLowerCase();
  if (/\.(mp4|mov|webm|m4v)$/.test(target)) return 'video';
  if (/\.(mp3|wav|m4a|aac|ogg)$/.test(target)) return 'audio';
  if (/\.(pdf|doc|docx|xls|xlsx|ppt|pptx|txt|md|csv|zip|psd|ai|fig)$/.test(target)) return 'file';
  return 'image';
}

function isVideoMedia(media) {
  return getMediaKind(media) === 'video';
}

function getFileExtLabel(media) {
  const target = String(media?.name || media?.filename || media?.url || '').split('?')[0];
  const idx = target.lastIndexOf('.');
  if (idx === -1) return 'FILE';
  return target.slice(idx + 1, idx + 7).toUpperCase() || 'FILE';
}

function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getCoverMedia(post) {
  if (!post.images || post.images.length === 0) return null;
  const idx = post.coverIndex >= 0 && post.coverIndex < post.images.length ? post.coverIndex : 0;
  return post.images[idx];
}

function renderMediaElement(media, className, altText) {
  const safeUrl = escapeHtml(media.url);
  const kind = getMediaKind(media);
  if (kind === 'video') {
    return `<video class="${escapeHtml(className)}" src="${safeUrl}#t=0.1" muted playsinline preload="metadata"></video>`;
  }
  if (kind === 'audio' || kind === 'file') {
    const ext = escapeHtml(getFileExtLabel(media));
    const sizeText = formatFileSize(media.size);
    const iconName = kind === 'audio' ? 'audio' : 'file';
    return `
      <div class="file-thumb-card ${kind === 'audio' ? 'is-audio' : 'is-file'} ${escapeHtml(className)}">
        ${iconSvg(iconName, 22)}
        <span class="file-ext-pill">${ext}</span>
        <span class="file-thumb-name">${escapeHtml(media.name || ext)}</span>
        ${sizeText ? `<span class="file-thumb-size">${escapeHtml(sizeText)}</span>` : ''}
      </div>
    `;
  }
  return `<img class="${escapeHtml(className)}" src="${safeUrl}" alt="${escapeHtml(altText)}" loading="lazy" />`;
}

function renderStatusBadge(statusKey) {
  const sInfo = STATUSES[statusKey] || { label: statusKey, icon: 'idea' };
  return `<span class="status-badge status-${escapeHtml(statusKey)}">${iconSvg(sInfo.icon, 11)}<span>${escapeHtml(sInfo.label)}</span></span>`;
}

function renderCardLinkPill(post, maxVisible = 6) {
  const links = post.links || [];
  if (links.length === 0) return '';
  const visible = links.slice(0, maxVisible);
  const pillsHtml = visible
    .map(
      (item) =>
        `<a class="card-link-pill" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" data-external-link="1" title="${escapeHtml(item.url)}">${iconSvg('link', 11)}<span>${escapeHtml(item.title)}</span></a>`
    )
    .join('');
  const extraCount = links.length - visible.length;
  const extraBadge =
    extraCount > 0 ? `<span class="card-link-pill">+${extraCount} ลิงก์</span>` : '';
  return `<div class="card-links-list">${pillsHtml}${extraBadge}</div>`;
}

function getPostPlatforms(post) {
  if (Array.isArray(post?.platforms) && post.platforms.length > 0) {
    return post.platforms;
  }
  return [post?.platform || 'instagram'];
}

function renderPlatformBadges(post, useShort = true) {
  const list = getPostPlatforms(post);
  const badges = list
    .map((key) => {
      const pInfo = PLATFORMS[key] || { label: key, short: key };
      const text = useShort ? pInfo.short : pInfo.label;
      return `<span class="platform-badge platform-${escapeHtml(key)}">${escapeHtml(text)}</span>`;
    })
    .join('');
  return `<div class="platform-badges-group">${badges}</div>`;
}

function getFilteredPosts() {
  const q = state.filters.search.trim().toLowerCase();
  return state.posts.filter((post) => {
    const postPlatforms = getPostPlatforms(post);
    if (state.filters.platform !== 'all' && !postPlatforms.includes(state.filters.platform)) {
      return false;
    }
    if (state.filters.status !== 'all' && post.status !== state.filters.status) {
      return false;
    }
    if (state.filters.onlyWithImages && (!post.images || post.images.length === 0) && (!post.links || post.links.length === 0)) {
      return false;
    }
    if (q) {
      const linksText = (post.links || []).map((l) => `${l.title} ${l.url}`).join(' ');
      const platformsText = postPlatforms.map((p) => PLATFORMS[p]?.label || p).join(' ');
      const haystack = `${post.title} ${post.caption} ${post.hashtags} ${post.notes} ${linksText} ${platformsText}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

// Download helpers
function getMediaDownloadHref(media) {
  const url = String(media?.url || '');
  const preferredName = media?.name || media?.filename || 'content-media';
  if (url.startsWith('/uploads/') || url.startsWith('/samples/')) {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}download=1&name=${encodeURIComponent(preferredName)}`;
  }
  return url;
}

async function downloadMediaItem(media) {
  if (!media?.url) return;
  const filename = media.name || media.filename || 'content-media';
  const href = getMediaDownloadHref(media);

  if (href.startsWith('/')) {
    const a = document.createElement('a');
    a.href = href;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return;
  }

  // External URL download attempt
  try {
    const res = await fetch(href);
    if (!res.ok) throw new Error('fetch failed');
    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = objectUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  } catch {
    window.open(href, '_blank', 'noopener');
  }
}

async function downloadMediaList(mediaList) {
  if (!mediaList || mediaList.length === 0) {
    showToast('ไม่มีไฟล์แนบสำหรับดาวน์โหลด', true);
    return;
  }
  for (let i = 0; i < mediaList.length; i++) {
    await downloadMediaItem(mediaList[i]);
    if (i < mediaList.length - 1) {
      await new Promise((r) => setTimeout(r, 180));
    }
  }
  showToast(`เริ่มดาวน์โหลด ${mediaList.length} ไฟล์แล้ว`);
}

// API Helpers
async function fetchPosts() {
  const res = await fetch('/api/posts');
  if (!res.ok) throw new Error('โหลดข้อมูลไม่สำเร็จ');
  const data = await res.json();
  state.posts = data.posts || [];
  render();
}

async function uploadMediaFiles(fileList) {
  const allowedPattern = /\.(png|jpe?g|webp|gif|svg|avif|mp4|mov|webm|m4v|mp3|wav|m4a|aac|ogg|pdf|docx?|xlsx?|pptx?|txt|md|csv|zip|psd|ai|fig)$/i;
  const files = Array.from(fileList).filter(
    (f) =>
      f.type.startsWith('image/') ||
      f.type.startsWith('video/') ||
      f.type.startsWith('audio/') ||
      allowedPattern.test(f.name)
  );
  if (files.length === 0) {
    showToast('ไม่รองรับนามสกุลไฟล์ที่เลือก (รองรับรูปภาพ, วิดีโอ, เสียง, PDF, เอกสาร, ZIP, PSD, AI, FIG)', true);
    return [];
  }

  els.uploadProgress.classList.remove('hidden');
  const uploaded = [];
  try {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (els.uploadProgressText) {
        els.uploadProgressText.textContent = `กำลังอัปโหลดไฟล์ ${i + 1}/${files.length}: ${file.name}`;
      }
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Content-Type': file.type || 'application/octet-stream',
          'X-Filename': encodeURIComponent(file.name || 'file'),
        },
        body: file,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `อัปโหลด ${file.name} ไม่สำเร็จ`);
      }
      uploaded.push(data.media || data.image);
    }
    return uploaded;
  } finally {
    els.uploadProgress.classList.add('hidden');
    if (els.uploadProgressText) {
      els.uploadProgressText.textContent = 'กำลังอัปโหลดไฟล์...';
    }
  }
}

async function savePostToServer(payload, id = null) {
  const endpoint = id ? `/api/posts/${encodeURIComponent(id)}` : '/api/posts';
  const method = id ? 'PUT' : 'POST';
  const res = await fetch(endpoint, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'บันทึกไม่สำเร็จ');
  return data.post;
}

async function deletePostFromServer(id) {
  const res = await fetch(`/api/posts/${encodeURIComponent(id)}`, { method: 'DELETE' });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'ลบไม่สำเร็จ');
  }
}

// Rendering
function render() {
  els.currentMonthLabel.textContent = `${THAI_MONTHS[state.cursorMonth]} ${state.cursorYear}`;
  els.monthNav.style.display = state.view === 'calendar' ? 'flex' : 'none';

  const filtered = getFilteredPosts();
  const withMediaCount = filtered.filter((p) => p.images && p.images.length > 0).length;
  const scheduledCount = filtered.filter((p) => p.status === 'scheduled').length;
  els.statsChip.textContent = `${filtered.length} คอนเทนต์ · ${withMediaCount} มีไฟล์แนบ · ${scheduledCount} ตั้งเวลาแล้ว`;

  if (state.view === 'calendar') {
    renderCalendarView(filtered);
  } else if (state.view === 'feed') {
    renderFeedView(filtered);
  } else if (state.view === 'table') {
    renderTableView(filtered);
  } else if (state.view === 'board') {
    renderBoardView(filtered);
  }
}

function renderCalendarView(filtered) {
  const year = state.cursorYear;
  const month = state.cursorMonth;
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  const postsByDate = new Map();
  for (const post of filtered) {
    if (!postsByDate.has(post.date)) postsByDate.set(post.date, []);
    postsByDate.get(post.date).push(post);
  }

  const today = todayIso();
  const cells = [];

  for (let i = 0; i < totalCells; i++) {
    let cellYear = year;
    let cellMonth = month;
    let cellDay;
    let isOtherMonth = false;

    if (i < startOffset) {
      cellDay = prevMonthDays - startOffset + i + 1;
      cellMonth = month - 1;
      if (cellMonth < 0) {
        cellMonth = 11;
        cellYear -= 1;
      }
      isOtherMonth = true;
    } else if (i >= startOffset + daysInMonth) {
      cellDay = i - (startOffset + daysInMonth) + 1;
      cellMonth = month + 1;
      if (cellMonth > 11) {
        cellMonth = 0;
        cellYear += 1;
      }
      isOtherMonth = true;
    } else {
      cellDay = i - startOffset + 1;
    }

    const iso = toIsoDate(cellYear, cellMonth, cellDay);
    const dayPosts = postsByDate.get(iso) || [];
    const isToday = iso === today;

    const cardsHtml = dayPosts
      .map((post) => {
        const cover = getCoverMedia(post);
        const primaryPlatform = getPostPlatforms(post)[0];
        const thumbHtml = cover
          ? `<div class="cal-card-thumb-wrap">
               ${renderMediaElement(cover, 'cal-card-thumb', post.title)}
               ${isVideoMedia(cover) ? `<span class="media-type-badge">${iconSvg('video', 10, true)} วิดีโอ</span>` : ''}
               ${post.images.length > 1 ? `<span class="cal-card-img-count">+${post.images.length - 1}</span>` : ''}
             </div>`
          : '';

        const dlBtn = post.images.length > 0
          ? `<button type="button" class="card-download-btn" data-download-post="${escapeHtml(post.id)}" title="ดาวน์โหลดไฟล์สำหรับโพสต์">${iconSvg('download', 11)}</button>`
          : '';
        const editBtn = `<button type="button" class="card-action-btn edit" data-edit-post="${escapeHtml(post.id)}" title="แก้ไขคอนเทนต์">${iconSvg('drafting', 11)}</button>`;
        const deleteBtn = `<button type="button" class="card-action-btn delete" data-delete-post="${escapeHtml(post.id)}" title="ลบคอนเทนต์">${iconSvg('trash', 11)}</button>`;
        const linkPill = renderCardLinkPill(post);

        return `
          <article class="cal-card" draggable="true" data-post-id="${escapeHtml(post.id)}" data-platform="${escapeHtml(primaryPlatform)}">
            ${thumbHtml}
            <div class="cal-card-meta">
              ${renderPlatformBadges(post, true)}
              <span class="cal-card-time">${escapeHtml(post.time || '')}</span>
            </div>
            <div class="cal-card-title">${escapeHtml(post.title)}</div>
            <div class="cal-card-footer">
              ${renderStatusBadge(post.status)}
              <div class="card-actions-inline">
                ${linkPill}
                ${dlBtn}
                ${editBtn}
                ${deleteBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    cells.push(`
      <div class="calendar-day${isOtherMonth ? ' other-month' : ''}${isToday ? ' today' : ''}" data-date="${iso}">
        <div class="day-header">
          <span class="day-number">${cellDay}</span>
          <button type="button" class="day-add-btn" data-add-date="${iso}" title="เพิ่มคอนเทนต์วันที่ ${iso}">${iconSvg('plus', 14)}</button>
        </div>
        <div class="day-cards">${cardsHtml}</div>
      </div>
    `);
  }

  const weekdayHtml = WEEKDAYS_TH.map(
    (name, idx) => `<div class="calendar-weekday${idx === 0 || idx === 6 ? ' weekend' : ''}">${name}</div>`
  ).join('');

  els.mainContent.innerHTML = `
    <div class="calendar-wrapper">
      <div class="calendar-weekdays">${weekdayHtml}</div>
      <div class="calendar-grid">${cells.join('')}</div>
    </div>
  `;

  bindCalendarEvents();
  bindCardDownloadButtons();
}

function renderFeedView(filtered) {
  if (filtered.length === 0) {
    renderEmptyState();
    return;
  }

  const cardsHtml = filtered
    .map((post) => {
      const cover = getCoverMedia(post);
      const primaryPlatform = getPostPlatforms(post)[0];
      const mediaHtml = cover
        ? `${renderMediaElement(cover, '', post.title)}
           ${isVideoMedia(cover) ? `<span class="media-type-badge" style="top:auto;bottom:10px;left:10px;right:auto;">${iconSvg('video', 11, true)} วิดีโอ</span>` : ''}
           ${post.images.length > 1 ? `<span class="cal-card-img-count">${post.images.length} ไฟล์</span>` : ''}`
        : `<div class="feed-empty-media">
             <div style="margin-bottom:6px;">${iconSvg('image', 28)}</div>
             <div>ยังไม่มีไฟล์แนบ</div>
             <small>คลิกเพื่อเพิ่มรูปภาพหรือวิดีโอ</small>
           </div>`;

      const dlBtn = post.images.length > 0
        ? `<button type="button" class="card-download-btn" data-download-post="${escapeHtml(post.id)}" title="ดาวน์โหลดไฟล์สำหรับโพสต์">
             ${iconSvg('download', 12)}
             <span>โหลดสื่อ (${post.images.length})</span>
           </button>`
        : '';
      const editBtn = `<button type="button" class="card-action-btn edit" data-edit-post="${escapeHtml(post.id)}" title="แก้ไขคอนเทนต์">${iconSvg('drafting', 12)}</button>`;
      const deleteBtn = `<button type="button" class="card-action-btn delete" data-delete-post="${escapeHtml(post.id)}" title="ลบคอนเทนต์">${iconSvg('trash', 12)}</button>`;
      const linkPill = renderCardLinkPill(post);
      const rightMeta = `<div class="card-actions-inline">${linkPill}${dlBtn}${editBtn}${deleteBtn}</div>`;

      return `
        <article class="feed-card" data-post-id="${escapeHtml(post.id)}" data-platform="${escapeHtml(primaryPlatform)}">
          <div class="feed-card-media">
            ${mediaHtml}
            <div class="feed-card-overlay-top">
              <span class="feed-date-pill">${escapeHtml(formatThaiShortDate(post.date))} · ${escapeHtml(post.time)}</span>
              ${renderPlatformBadges(post, true)}
            </div>
          </div>
          <div class="feed-card-body">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              ${renderStatusBadge(post.status)}
              ${rightMeta}
            </div>
            <h3 class="feed-card-title">${escapeHtml(post.title)}</h3>
            <p class="feed-card-caption">${escapeHtml(post.caption || post.notes || 'ไม่มีแคปชัน')}</p>
          </div>
        </article>
      `;
    })
    .join('');

  els.mainContent.innerHTML = `
    <div class="feed-header-bar">
      <div style="font-weight:600;color:var(--text-muted);">มุมมองฟีดสื่อ (เรียงตามวันที่โพสต์ พร้อมปุ่มดาวน์โหลดรูปและวิดีโอไปโพสต์)</div>
    </div>
    <div class="feed-grid">${cardsHtml}</div>
  `;

  els.mainContent.querySelectorAll('[data-post-id]').forEach((el) => {
    el.addEventListener('click', () => openEditModal(el.dataset.postId));
  });
  bindCardDownloadButtons();
}

function renderTableView(filtered) {
  if (filtered.length === 0) {
    renderEmptyState();
    return;
  }

  const rowsHtml = filtered
    .map((post) => {
      const cover = getCoverMedia(post);
      const thumb = cover
        ? renderMediaElement(cover, 'table-thumb', post.title)
        : `<div class="table-thumb-placeholder">${iconSvg('image', 18)}</div>`;

      const downloadCol = post.images.length > 0
        ? `<button type="button" class="btn btn-outline btn-xs" data-download-post="${escapeHtml(post.id)}">
             ${iconSvg('download', 13)}
             <span>โหลด (${post.images.length})</span>
           </button>`
        : `<span style="color:var(--text-subtle);font-size:12px;">ไม่มีไฟล์</span>`;

      const linkPill = renderCardLinkPill(post);
      const actionCol = `<div class="card-actions-inline">${linkPill}${downloadCol}</div>`;
      const manageCol = `
        <div class="table-manage-actions">
          <button type="button" class="card-action-btn edit with-label" data-edit-post="${escapeHtml(post.id)}" title="แก้ไขคอนเทนต์">
            ${iconSvg('drafting', 13)}
            <span>แก้ไข</span>
          </button>
          <button type="button" class="card-action-btn delete with-label" data-delete-post="${escapeHtml(post.id)}" title="ลบคอนเทนต์">
            ${iconSvg('trash', 13)}
            <span>ลบ</span>
          </button>
        </div>
      `;

      return `
        <tr data-post-id="${escapeHtml(post.id)}">
          <td>${thumb}</td>
          <td style="white-space:nowrap;">
            <strong>${escapeHtml(formatThaiShortDate(post.date))}</strong><br/>
            <small style="color:var(--text-muted);">${escapeHtml(post.time)} น.</small>
          </td>
          <td>
            <strong>${escapeHtml(post.title)}</strong>
            ${post.caption ? `<div style="font-size:12px;color:var(--text-muted);max-width:340px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(post.caption)}</div>` : ''}
          </td>
          <td>${renderPlatformBadges(post, false)}</td>
          <td>${escapeHtml(FORMATS[post.format] || post.format)}</td>
          <td>${renderStatusBadge(post.status)}</td>
          <td>${actionCol}</td>
          <td>${manageCol}</td>
        </tr>
      `;
    })
    .join('');

  els.mainContent.innerHTML = `
    <div class="table-wrap">
      <table class="content-table">
        <thead>
          <tr>
            <th>สื่อปก</th>
            <th>วัน / เวลา</th>
            <th>หัวข้อ &amp; แคปชัน</th>
            <th>แพลตฟอร์ม</th>
            <th>รูปแบบ</th>
            <th>สถานะ</th>
            <th>สื่อ / ลิงก์</th>
            <th>จัดการ</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;

  els.mainContent.querySelectorAll('tr[data-post-id]').forEach((row) => {
    row.addEventListener('click', () => openEditModal(row.dataset.postId));
  });
  bindCardDownloadButtons();
}

function renderBoardView(filtered) {
  const columnsHtml = Object.entries(STATUSES)
    .map(([statusKey, statusMeta]) => {
      const colPosts = filtered.filter((p) => p.status === statusKey);
      const cardsHtml = colPosts
        .map((post) => {
          const cover = getCoverMedia(post);
          const primaryPlatform = getPostPlatforms(post)[0];
          const mediaBlock = cover
            ? `<div style="position:relative;aspect-ratio:16/10;overflow:hidden;border-radius:7px;background:var(--surface-muted);">
                 ${renderMediaElement(cover, 'board-card-img', post.title)}
                 ${isVideoMedia(cover) ? `<span class="media-type-badge">${iconSvg('video', 10, true)} วิดีโอ</span>` : ''}
               </div>`
            : '';

          const linkPill = renderCardLinkPill(post);
          const footerRow = `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
              <span style="display:inline-flex;align-items:center;gap:4px;font-size:11.5px;color:var(--text-muted);min-width:0;max-width:100%;">
                ${post.images.length > 0 ? `${iconSvg(isVideoMedia(post.images[0]) ? 'video' : 'image', 12)} ${post.images.length}` : ''}
                ${linkPill}
              </span>
              <div class="card-actions-inline">
                ${post.images.length > 0 ? `<button type="button" class="card-download-btn" data-download-post="${escapeHtml(post.id)}" title="ดาวน์โหลดไฟล์สำหรับโพสต์">${iconSvg('download', 11)}<span>โหลด</span></button>` : ''}
                <button type="button" class="card-action-btn edit" data-edit-post="${escapeHtml(post.id)}" title="แก้ไขคอนเทนต์">${iconSvg('drafting', 11)}</button>
                <button type="button" class="card-action-btn delete" data-delete-post="${escapeHtml(post.id)}" title="ลบคอนเทนต์">${iconSvg('trash', 11)}</button>
              </div>
            </div>
          `;

          return `
            <article class="board-card" draggable="true" data-post-id="${escapeHtml(post.id)}" data-platform="${escapeHtml(primaryPlatform)}">
              ${mediaBlock}
              <div class="cal-card-meta">
                ${renderPlatformBadges(post, true)}
                <span class="cal-card-time">${escapeHtml(formatThaiShortDate(post.date))}</span>
              </div>
              <div style="font-weight:700;font-size:13px;">${escapeHtml(post.title)}</div>
              ${footerRow}
            </article>
          `;
        })
        .join('');

      return `
        <section class="board-column" data-status="${statusKey}">
          <div class="board-col-header">
            <span class="status-badge status-${statusKey}" style="font-size:12px;padding:4px 10px;">
              ${iconSvg(statusMeta.icon, 12)}
              <span>${escapeHtml(statusMeta.label)}</span>
            </span>
            <span class="board-col-count">${colPosts.length}</span>
          </div>
          <div class="board-col-cards">${cardsHtml}</div>
        </section>
      `;
    })
    .join('');

  els.mainContent.innerHTML = `<div class="board-grid">${columnsHtml}</div>`;

  els.mainContent.querySelectorAll('.board-card').forEach((card) => {
    card.addEventListener('click', () => openEditModal(card.dataset.postId));
    card.addEventListener('dragstart', (e) => {
      state.draggedPostId = card.dataset.postId;
      e.dataTransfer.setData('text/plain', card.dataset.postId);
    });
  });

  els.mainContent.querySelectorAll('.board-column').forEach((col) => {
    col.addEventListener('dragover', (e) => {
      e.preventDefault();
      col.classList.add('drag-over');
    });
    col.addEventListener('dragleave', () => col.classList.remove('drag-over'));
    col.addEventListener('drop', async (e) => {
      e.preventDefault();
      col.classList.remove('drag-over');
      const postId = state.draggedPostId || e.dataTransfer.getData('text/plain');
      const newStatus = col.dataset.status;
      if (!postId || !newStatus) return;
      const post = state.posts.find((p) => p.id === postId);
      if (!post || post.status === newStatus) return;
      try {
        const updated = await savePostToServer({ ...post, status: newStatus }, post.id);
        replacePostInState(updated);
        render();
        showToast(`ย้ายสถานะเป็น "${STATUSES[newStatus].label}" แล้ว`);
      } catch (err) {
        showToast(err.message, true);
      }
    });
  });

  bindCardDownloadButtons();
}

async function confirmAndDeletePost(postId) {
  const post = state.posts.find((p) => p.id === postId);
  if (!post) return;
  if (!confirm(`ต้องการลบคอนเทนต์ "${post.title}" และไฟล์แนบใช่หรือไม่?`)) return;
  try {
    await deletePostFromServer(postId);
    state.posts = state.posts.filter((p) => p.id !== postId);
    if (state.editingId === postId) {
      closeModal();
    }
    render();
    showToast('ลบคอนเทนต์เรียบร้อยแล้ว');
  } catch (err) {
    showToast(err.message, true);
  }
}

function bindCardDownloadButtons() {
  els.mainContent.querySelectorAll('[data-download-post]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const post = state.posts.find((p) => p.id === btn.dataset.downloadPost);
      if (post) downloadMediaList(post.images);
    });
  });

  els.mainContent.querySelectorAll('[data-edit-post]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditModal(btn.dataset.editPost);
    });
  });

  els.mainContent.querySelectorAll('[data-delete-post]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      confirmAndDeletePost(btn.dataset.deletePost);
    });
  });

  els.mainContent.querySelectorAll('[data-external-link]').forEach((linkEl) => {
    linkEl.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });
}

const MASCOT_QUOTES = [
  'วันนี้ลงอะไรดี?!',
  'แนบรูปยังพี่?!',
  'อัปคลิปเลยอย่าดอง!',
  'ใส่ลิงก์ Canva ด้วยนะ!',
  'โพสต์นี้ปังแน่นอน!',
  'ลากรูปมาวางบนปฏิทินได้เลย!',
];
let mascotQuoteIdx = 0;

function renderEmptyState() {
  els.mainContent.innerHTML = `
    <div class="empty-state">
      <svg class="empty-mascot" width="96" height="96" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M36 14L31 5L42 9L44 2" stroke="#231942" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="45" cy="4" r="3.5" fill="#FFB7D1" stroke="#231942" stroke-width="2.4"/>
        <path d="M14 34C14 19 25 13 41 13C58 13 67 22 67 38C67 55 61 69 41 69C22 69 14 57 14 34Z" fill="#9FE8CB" stroke="#231942" stroke-width="3.5"/>
        <circle cx="29" cy="34" r="10" fill="#FFE29A" stroke="#231942" stroke-width="3"/>
        <circle cx="31" cy="34" r="4.2" fill="#231942"/>
        <circle cx="51" cy="31" r="8" fill="#FFFFFF" stroke="#231942" stroke-width="3"/>
        <circle cx="49" cy="32" r="3.2" fill="#231942"/>
        <path d="M26 52C32 47 47 47 54 53" stroke="#231942" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M41 50C41 58 49 58 50 51" fill="#FFB7D1" stroke="#231942" stroke-width="2.5"/>
      </svg>
      <h3>ยังไม่มีคอนเทนต์ที่ตรงกับตัวกรอง</h3>
      <p>ลองล้างคำค้นหา หรือกดปุ่มเพิ่มคอนเทนต์เพื่อเริ่มวางแผนและแนบรูปภาพ วิดีโอ หรือลิงก์ได้เลย</p>
      <button type="button" class="btn btn-primary" id="emptyAddBtn">
        ${iconSvg('plus', 16)}
        <span>เพิ่มคอนเทนต์แรก</span>
      </button>
    </div>
  `;
  document.getElementById('emptyAddBtn')?.addEventListener('click', () => openCreateModal(todayIso()));
}

function replacePostInState(updated) {
  const idx = state.posts.findIndex((p) => p.id === updated.id);
  if (idx >= 0) {
    state.posts[idx] = updated;
  } else {
    state.posts.push(updated);
  }
  state.posts.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
}

function bindCalendarEvents() {
  els.mainContent.querySelectorAll('[data-add-date]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCreateModal(btn.dataset.addDate);
    });
  });

  els.mainContent.querySelectorAll('.cal-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditModal(card.dataset.postId);
    });
    card.addEventListener('dragstart', (e) => {
      state.draggedPostId = card.dataset.postId;
      card.classList.add('dragging');
      e.dataTransfer.setData('text/plain', card.dataset.postId);
    });
    card.addEventListener('dragend', () => {
      state.draggedPostId = null;
      card.classList.remove('dragging');
    });
  });

  els.mainContent.querySelectorAll('.calendar-day').forEach((dayEl) => {
    dayEl.addEventListener('dblclick', () => {
      openCreateModal(dayEl.dataset.date);
    });

    dayEl.addEventListener('dragover', (e) => {
      e.preventDefault();
      dayEl.classList.add('drag-over');
    });

    dayEl.addEventListener('dragleave', () => {
      dayEl.classList.remove('drag-over');
    });

    dayEl.addEventListener('drop', async (e) => {
      e.preventDefault();
      dayEl.classList.remove('drag-over');
      const targetDate = dayEl.dataset.date;

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        try {
          const uploaded = await uploadMediaFiles(e.dataTransfer.files);
          if (uploaded.length > 0) {
            openCreateModal(targetDate, uploaded);
            showToast(`แนบไฟล์ ${uploaded.length} รายการในวันที่ ${formatThaiShortDate(targetDate)} แล้ว`);
          }
        } catch (err) {
          showToast(err.message, true);
        }
        return;
      }

      const postId = state.draggedPostId || e.dataTransfer.getData('text/plain');
      if (!postId) return;
      const post = state.posts.find((p) => p.id === postId);
      if (!post || post.date === targetDate) return;

      try {
        const updated = await savePostToServer({ ...post, date: targetDate }, post.id);
        replacePostInState(updated);
        render();
        showToast(`เลื่อนวันโพสต์เป็น ${formatThaiShortDate(targetDate)} แล้ว`);
      } catch (err) {
        showToast(err.message, true);
      }
    });
  });
}

// Modal Logic
function renderPlatformPicker() {
  const selected = new Set(state.draftPlatforms);
  if (els.platformSelectedCount) {
    els.platformSelectedCount.textContent = `${selected.size} ช่องทาง`;
  }
  els.postPlatformsPicker?.querySelectorAll('[data-platform-choice]').forEach((btn) => {
    const key = btn.dataset.platformChoice;
    const isActive = selected.has(key);
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
    const label = PLATFORMS[key]?.label || key;
    btn.innerHTML = isActive
      ? `${iconSvg('check', 12)}<span>${escapeHtml(label)}</span>`
      : `<span>${escapeHtml(label)}</span>`;
  });
}

function openCreateModal(date = todayIso(), preAttachedMedia = []) {
  state.editingId = null;
  state.draftImages = [...preAttachedMedia];
  state.draftCoverIndex = 0;
  state.draftLinks = [];
  state.draftPlatforms = [state.filters.platform !== 'all' ? state.filters.platform : 'instagram'];

  const hasVideo = state.draftImages.some((m) => isVideoMedia(m));
  els.modalTitle.textContent = 'เพิ่มคอนเทนต์ใหม่';
  els.postTitle.value = '';
  els.postDate.value = date;
  els.postTime.value = '10:00';
  els.postFormat.value = hasVideo ? 'video' : state.draftImages.length > 1 ? 'carousel' : 'single';
  els.postStatus.value = state.filters.status !== 'all' ? state.filters.status : 'idea';
  els.postCaption.value = '';
  els.postHashtags.value = '';
  els.postNotes.value = '';
  els.imageUrlInput.value = '';
  els.linkTitleInput.value = '';
  els.linkUrlInput.value = '';

  els.deletePostBtn.classList.add('hidden');
  els.duplicatePostBtn.classList.add('hidden');

  updateCaptionCount();
  renderPlatformPicker();
  renderModalGallery();
  renderModalLinks();
  els.modalBackdrop.classList.remove('hidden');
  setTimeout(() => els.postTitle.focus(), 40);
}

function openEditModal(postId) {
  const post = state.posts.find((p) => p.id === postId);
  if (!post) return;

  state.editingId = post.id;
  state.draftImages = post.images ? post.images.map((img) => ({ ...img })) : [];
  state.draftCoverIndex = post.coverIndex || 0;
  state.draftLinks = post.links ? post.links.map((l) => ({ ...l })) : [];
  state.draftPlatforms = [...getPostPlatforms(post)];

  els.modalTitle.textContent = 'แก้ไขคอนเทนต์ & สื่อแนบ';
  els.postTitle.value = post.title || '';
  els.postDate.value = post.date || todayIso();
  els.postTime.value = post.time || '10:00';
  els.postFormat.value = post.format || 'single';
  els.postStatus.value = post.status || 'idea';
  els.postCaption.value = post.caption || '';
  els.postHashtags.value = post.hashtags || '';
  els.postNotes.value = post.notes || '';
  els.imageUrlInput.value = '';
  els.linkTitleInput.value = '';
  els.linkUrlInput.value = '';

  els.deletePostBtn.classList.remove('hidden');
  els.duplicatePostBtn.classList.remove('hidden');

  updateCaptionCount();
  renderPlatformPicker();
  renderModalGallery();
  renderModalLinks();
  els.modalBackdrop.classList.remove('hidden');
}

function closeModal() {
  els.modalBackdrop.classList.add('hidden');
  state.editingId = null;
  state.draftImages = [];
  state.draftCoverIndex = 0;
  state.draftLinks = [];
  state.draftPlatforms = ['instagram'];
}

function renderModalLinks() {
  const links = state.draftLinks;
  els.linkCountLabel.textContent = String(links.length);

  if (links.length === 0) {
    els.modalLinksList.innerHTML = '';
    return;
  }

  els.modalLinksList.innerHTML = links
    .map(
      (item, idx) => `
        <div class="link-item">
          <div class="link-item-main">
            <span class="link-item-icon">${iconSvg('link', 14)}</span>
            <div class="link-item-text">
              <a class="link-item-title" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)}</a>
              <span class="link-item-url">${escapeHtml(item.url)}</span>
            </div>
          </div>
          <div class="link-item-actions">
            <a class="mini-btn" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" title="เปิดลิงก์">${iconSvg('externalLink', 12)}</a>
            <button type="button" class="mini-btn" data-copy-link="${idx}" title="คัดลอกลิงก์">${iconSvg('copy', 12)}</button>
            <button type="button" class="mini-btn danger" data-remove-link="${idx}" title="ลบลิงก์">${iconSvg('close', 12)}</button>
          </div>
        </div>
      `
    )
    .join('');

  els.modalLinksList.querySelectorAll('[data-copy-link]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const item = state.draftLinks[Number(btn.dataset.copyLink)];
      if (!item) return;
      try {
        await navigator.clipboard.writeText(item.url);
        showToast('คัดลอกลิงก์แล้ว');
      } catch {
        showToast('ไม่สามารถคัดลอกลิงก์ได้', true);
      }
    });
  });

  els.modalLinksList.querySelectorAll('[data-remove-link]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.draftLinks.splice(Number(btn.dataset.removeLink), 1);
      renderModalLinks();
    });
  });
}

function addLinkFromInputs() {
  const rawInput = els.linkUrlInput.value.trim();
  if (!rawInput) {
    showToast('กรุณากรอก URL ลิงก์ที่ต้องการแนบ', true);
    els.linkUrlInput.focus();
    return;
  }

  const tokens = rawInput
    .split(/[\r\n\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const customTitle = els.linkTitleInput.value.trim();
  const added = [];
  const invalid = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const normalizedInput = /^https?:\/\//i.test(token) ? token : `https://${token}`;
    try {
      const parsed = new URL(normalizedInput);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        invalid.push(token);
        continue;
      }
      const defaultTitle = parsed.hostname.replace(/^www\./, '') || parsed.toString();
      const title =
        customTitle && tokens.length === 1
          ? customTitle
          : customTitle
            ? `${customTitle} (${i + 1})`
            : defaultTitle;
      added.push({
        id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${i}`,
        url: parsed.toString(),
        title,
      });
    } catch {
      invalid.push(token);
    }
  }

  if (added.length === 0) {
    showToast('รูปแบบลิงก์ไม่ถูกต้อง (ตัวอย่าง: https://www.canva.com/...)', true);
    return;
  }

  state.draftLinks.push(...added);
  els.linkTitleInput.value = '';
  els.linkUrlInput.value = '';
  renderModalLinks();

  if (invalid.length > 0) {
    showToast(`เพิ่มแล้ว ${added.length} ลิงก์ (ข้ามลิงก์ที่ไม่ถูกต้อง ${invalid.length} รายการ)`);
  } else {
    showToast(added.length > 1 ? `เพิ่มลิงก์แนบ ${added.length} รายการแล้ว` : 'เพิ่มลิงก์แนบแล้ว');
  }
}

function updateCaptionCount() {
  els.captionCharCount.textContent = `${els.postCaption.value.length} ตัวอักษร`;
}

function renderModalGallery() {
  const items = state.draftImages;
  els.imageCountLabel.textContent = String(items.length);
  els.downloadAllMediaBtn.classList.toggle('hidden', items.length === 0);

  if (state.draftCoverIndex >= items.length) {
    state.draftCoverIndex = 0;
  }

  if (items.length === 0) {
    els.modalImageGallery.innerHTML = '';
    return;
  }

  els.modalImageGallery.innerHTML = items
    .map((media, idx) => {
      const isCover = idx === state.draftCoverIndex;
      const isVid = isVideoMedia(media);
      return `
        <div class="gallery-item${isCover ? ' is-cover' : ''}" data-img-index="${idx}">
          <div class="gallery-thumb-box" data-preview-index="${idx}" title="คลิกเพื่อดูขนาดเต็ม">
            ${renderMediaElement(media, '', media.name || 'สื่อแนบ')}
            ${isCover ? '<span class="cover-tag">ปก</span>' : ''}
            ${isVid ? `<span class="media-type-badge">${iconSvg('video', 10, true)} วิดีโอ</span>` : ''}
            <span class="order-tag">#${idx + 1}</span>
          </div>
          <div class="gallery-actions">
            <button type="button" class="mini-btn inline-icon-btn${isCover ? ' active' : ''}" data-set-cover="${idx}" title="ตั้งเป็นปก">
              ${iconSvg('star', 11, isCover)}
              <span>ปก</span>
            </button>
            <div style="display:flex;align-items:center;gap:1px;">
              <button type="button" class="mini-btn" data-download-img="${idx}" title="ดาวน์โหลดไฟล์นี้">${iconSvg('download', 12)}</button>
              <button type="button" class="mini-btn" data-move-left="${idx}" ${idx === 0 ? 'disabled' : ''} title="เลื่อนซ้าย">${iconSvg('chevronLeft', 12)}</button>
              <button type="button" class="mini-btn" data-move-right="${idx}" ${idx === items.length - 1 ? 'disabled' : ''} title="เลื่อนขวา">${iconSvg('chevronRight', 12)}</button>
              <button type="button" class="mini-btn danger" data-remove-img="${idx}" title="ลบไฟล์">${iconSvg('close', 12)}</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  els.modalImageGallery.querySelectorAll('[data-preview-index]').forEach((box) => {
    box.addEventListener('click', () => {
      openLightbox(state.draftImages, Number(box.dataset.previewIndex));
    });
  });

  els.modalImageGallery.querySelectorAll('[data-set-cover]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.draftCoverIndex = Number(btn.dataset.setCover);
      renderModalGallery();
    });
  });

  els.modalImageGallery.querySelectorAll('[data-download-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const media = state.draftImages[Number(btn.dataset.downloadImg)];
      if (media) downloadMediaItem(media);
    });
  });

  els.modalImageGallery.querySelectorAll('[data-move-left]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.moveLeft);
      if (idx <= 0) return;
      [state.draftImages[idx - 1], state.draftImages[idx]] = [state.draftImages[idx], state.draftImages[idx - 1]];
      if (state.draftCoverIndex === idx) state.draftCoverIndex = idx - 1;
      else if (state.draftCoverIndex === idx - 1) state.draftCoverIndex = idx;
      renderModalGallery();
    });
  });

  els.modalImageGallery.querySelectorAll('[data-move-right]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.moveRight);
      if (idx >= state.draftImages.length - 1) return;
      [state.draftImages[idx + 1], state.draftImages[idx]] = [state.draftImages[idx], state.draftImages[idx + 1]];
      if (state.draftCoverIndex === idx) state.draftCoverIndex = idx + 1;
      else if (state.draftCoverIndex === idx + 1) state.draftCoverIndex = idx;
      renderModalGallery();
    });
  });

  els.modalImageGallery.querySelectorAll('[data-remove-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.removeImg);
      state.draftImages.splice(idx, 1);
      if (state.draftCoverIndex >= state.draftImages.length) {
        state.draftCoverIndex = Math.max(0, state.draftImages.length - 1);
      }
      renderModalGallery();
    });
  });
}

async function handleModalMediaUpload(fileList) {
  try {
    const uploaded = await uploadMediaFiles(fileList);
    if (uploaded.length > 0) {
      state.draftImages.push(...uploaded);
      const hasVideo = uploaded.some((m) => isVideoMedia(m));
      if (hasVideo && els.postFormat.value === 'single') {
        els.postFormat.value = 'video';
      } else if (state.draftImages.length > 1 && els.postFormat.value === 'single') {
        els.postFormat.value = 'carousel';
      }
      renderModalGallery();
      showToast(`อัปโหลดไฟล์แล้ว ${uploaded.length} รายการ`);
    }
  } catch (err) {
    showToast(err.message, true);
  }
}

// Lightbox
function openLightbox(images, startIndex = 0) {
  if (!images || images.length === 0) return;
  state.lightbox.images = images;
  state.lightbox.index = startIndex;
  updateLightboxView();
  els.lightbox.classList.remove('hidden');
}

function updateLightboxView() {
  const { images, index } = state.lightbox;
  const current = images[index];
  if (!current) return;

  const kind = getMediaKind(current);
  els.lightboxImg.classList.add('hidden');
  els.lightboxImg.src = '';
  els.lightboxVideo.pause();
  els.lightboxVideo.classList.add('hidden');
  els.lightboxVideo.src = '';
  els.lightboxAudio.pause();
  els.lightboxAudio.classList.add('hidden');
  els.lightboxAudio.src = '';
  els.lightboxFileCard.classList.add('hidden');
  els.lightboxFileCard.innerHTML = '';

  if (kind === 'video') {
    els.lightboxVideo.classList.remove('hidden');
    els.lightboxVideo.src = current.url;
  } else if (kind === 'audio') {
    els.lightboxAudio.classList.remove('hidden');
    els.lightboxAudio.src = current.url;
  } else if (kind === 'file') {
    const ext = escapeHtml(getFileExtLabel(current));
    const sizeText = formatFileSize(current.size);
    els.lightboxFileCard.classList.remove('hidden');
    els.lightboxFileCard.innerHTML = `
      ${iconSvg('file', 42)}
      <span class="file-ext-pill">${ext}</span>
      <strong>${escapeHtml(current.name || 'ไฟล์แนบ')}</strong>
      ${sizeText ? `<span style="font-size:12.5px;color:var(--text-muted);">${escapeHtml(sizeText)}</span>` : ''}
      <a class="btn btn-primary btn-sm" href="${escapeHtml(getMediaDownloadHref(current))}" download="${escapeHtml(current.name || 'file')}">
        ${iconSvg('download', 14)}
        <span>ดาวน์โหลดไฟล์นี้</span>
      </a>
    `;
  } else {
    els.lightboxImg.classList.remove('hidden');
    els.lightboxImg.src = current.url;
  }

  els.lightboxCaption.textContent = `${current.name || 'ไฟล์แนบ'} (${index + 1}/${images.length})`;
  els.lightboxPrevBtn.style.display = images.length > 1 ? 'flex' : 'none';
  els.lightboxNextBtn.style.display = images.length > 1 ? 'flex' : 'none';
}

function closeLightbox() {
  els.lightbox.classList.add('hidden');
  els.lightboxImg.src = '';
  els.lightboxVideo.pause();
  els.lightboxVideo.src = '';
  els.lightboxAudio.pause();
  els.lightboxAudio.src = '';
  els.lightboxFileCard.innerHTML = '';
}

function updateThemeIcon(theme) {
  els.themeToggleBtn.innerHTML = iconSvg(theme === 'dark' ? 'sun' : 'moon', 16);
}

// Event Listeners
function setupEventListeners() {
  els.prevMonthBtn.addEventListener('click', () => {
    state.cursorMonth -= 1;
    if (state.cursorMonth < 0) {
      state.cursorMonth = 11;
      state.cursorYear -= 1;
    }
    render();
  });

  els.nextMonthBtn.addEventListener('click', () => {
    state.cursorMonth += 1;
    if (state.cursorMonth > 11) {
      state.cursorMonth = 0;
      state.cursorYear += 1;
    }
    render();
  });

  els.todayBtn.addEventListener('click', () => {
    const now = new Date();
    state.cursorYear = now.getFullYear();
    state.cursorMonth = now.getMonth();
    render();
  });

  els.viewTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      els.viewTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.view = tab.dataset.view;
      render();
    });
  });

  els.searchInput.addEventListener('input', () => {
    state.filters.search = els.searchInput.value;
    render();
  });

  els.platformFilters.querySelectorAll('.pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      els.platformFilters.querySelectorAll('.pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.filters.platform = pill.dataset.platform;
      render();
    });
  });

  els.statusFilter.addEventListener('change', () => {
    state.filters.status = els.statusFilter.value;
    render();
  });

  els.onlyWithImagesCheckbox.addEventListener('change', () => {
    state.filters.onlyWithImages = els.onlyWithImagesCheckbox.checked;
    render();
  });

  els.dataMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    els.dataMenu.classList.toggle('hidden');
  });

  document.addEventListener('click', () => {
    els.dataMenu.classList.add('hidden');
  });

  els.importJsonInput.addEventListener('change', async () => {
    const file = els.importJsonInput.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const res = await fetch('/api/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'นำเข้าไม่สำเร็จ');
      state.posts = data.posts || [];
      render();
      showToast('นำเข้าข้อมูลเรียบร้อยแล้ว');
    } catch (err) {
      showToast(err.message || 'ไฟล์ JSON ไม่ถูกต้อง', true);
    } finally {
      els.importJsonInput.value = '';
    }
  });

  const savedTheme = localStorage.getItem('content-studio-theme') === 'dark' ? 'dark' : 'light';
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  updateThemeIcon(savedTheme);

  els.themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('content-studio-theme', next);
    updateThemeIcon(next);
  });

  els.newPostBtn.addEventListener('click', () => openCreateModal(todayIso()));
  if (els.mascotBtn && els.mascotBubble) {
    els.mascotBtn.addEventListener('click', () => {
      mascotQuoteIdx = (mascotQuoteIdx + 1) % MASCOT_QUOTES.length;
      els.mascotBubble.textContent = MASCOT_QUOTES[mascotQuoteIdx];
      els.mascotBtn.classList.remove('pop');
      void els.mascotBtn.offsetWidth;
      els.mascotBtn.classList.add('pop');
    });
  }
  els.closeModalBtn.addEventListener('click', closeModal);
  els.cancelModalBtn.addEventListener('click', closeModal);
  els.modalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.modalBackdrop) closeModal();
  });

  els.browseImagesBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    els.imageFileInput.click();
  });
  els.modalDropzone.addEventListener('click', () => els.imageFileInput.click());
  els.imageFileInput.addEventListener('change', () => {
    if (els.imageFileInput.files?.length) {
      handleModalMediaUpload(els.imageFileInput.files);
      els.imageFileInput.value = '';
    }
  });

  els.modalDropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    els.modalDropzone.classList.add('drag-over');
  });
  els.modalDropzone.addEventListener('dragleave', () => {
    els.modalDropzone.classList.remove('drag-over');
  });
  els.modalDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    els.modalDropzone.classList.remove('drag-over');
    if (e.dataTransfer.files?.length) {
      handleModalMediaUpload(e.dataTransfer.files);
    }
  });

  els.downloadAllMediaBtn.addEventListener('click', () => {
    downloadMediaList(state.draftImages);
  });

  els.addImageUrlBtn.addEventListener('click', () => {
    const rawUrl = els.imageUrlInput.value.trim();
    if (!rawUrl) return;
    const url = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    try {
      const parsed = new URL(url);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        throw new Error('URL ต้องขึ้นต้นด้วย http:// หรือ https://');
      }
      const cleanPath = parsed.pathname.toLowerCase();
      const mediaType = /\.(mp4|mov|webm|m4v)$/.test(cleanPath) ? 'video' : 'image';
      state.draftImages.push({
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        url: parsed.toString(),
        filename: '',
        name: parsed.pathname.split('/').pop() || 'media-link',
        mediaType,
        isLocal: false,
      });
      els.imageUrlInput.value = '';
      renderModalGallery();
    } catch (err) {
      showToast(err.message || 'ลิงก์ไฟล์ไม่ถูกต้อง', true);
    }
  });

  els.imageUrlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      els.addImageUrlBtn.click();
    }
  });

  els.addLinkBtn.addEventListener('click', addLinkFromInputs);
  els.linkTitleInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addLinkFromInputs();
    }
  });
  els.linkUrlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      addLinkFromInputs();
    }
  });

  document.addEventListener('paste', (e) => {
    if (els.modalBackdrop.classList.contains('hidden')) return;
    const items = Array.from(e.clipboardData?.items || []);
    const mediaFiles = items
      .filter((item) => item.kind === 'file')
      .map((item) => item.getAsFile())
      .filter(Boolean);
    if (mediaFiles.length > 0) {
      e.preventDefault();
      handleModalMediaUpload(mediaFiles);
    }
  });

  els.postCaption.addEventListener('input', updateCaptionCount);
  els.copyCaptionBtn.addEventListener('click', async () => {
    const text = [els.postCaption.value.trim(), els.postHashtags.value.trim()].filter(Boolean).join('\n\n');
    if (!text) {
      showToast('ยังไม่มีแคปชันให้คัดลอก', true);
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast('คัดลอกแคปชันและแฮชแท็กแล้ว');
    } catch {
      showToast('ไม่สามารถเข้าถึงคลิปบอร์ดได้', true);
    }
  });

  els.postPlatformsPicker?.querySelectorAll('[data-platform-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.platformChoice;
      const idx = state.draftPlatforms.indexOf(key);
      if (idx >= 0) {
        if (state.draftPlatforms.length === 1) {
          showToast('ต้องเลือกอย่างน้อย 1 แพลตฟอร์ม', true);
          return;
        }
        state.draftPlatforms.splice(idx, 1);
      } else {
        state.draftPlatforms.push(key);
      }
      renderPlatformPicker();
    });
  });

  els.postForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (state.draftPlatforms.length === 0) {
      showToast('กรุณาเลือกอย่างน้อย 1 แพลตฟอร์ม', true);
      return;
    }
    const payload = {
      title: els.postTitle.value.trim(),
      date: els.postDate.value,
      time: els.postTime.value || '10:00',
      platform: state.draftPlatforms[0],
      platforms: [...state.draftPlatforms],
      format: els.postFormat.value,
      status: els.postStatus.value,
      caption: els.postCaption.value,
      hashtags: els.postHashtags.value,
      notes: els.postNotes.value,
      images: state.draftImages,
      coverIndex: state.draftCoverIndex,
      links: state.draftLinks,
    };

    try {
      els.savePostBtn.disabled = true;
      const saved = await savePostToServer(payload, state.editingId);
      replacePostInState(saved);
      closeModal();
      render();
      showToast(state.editingId ? 'อัปเดตคอนเทนต์แล้ว' : 'เพิ่มคอนเทนต์ใหม่แล้ว');
    } catch (err) {
      showToast(err.message, true);
    } finally {
      els.savePostBtn.disabled = false;
    }
  });

  els.deletePostBtn.addEventListener('click', () => {
    if (state.editingId) {
      confirmAndDeletePost(state.editingId);
    }
  });

  els.duplicatePostBtn.addEventListener('click', async () => {
    const platforms = state.draftPlatforms.length > 0 ? [...state.draftPlatforms] : ['instagram'];
    const payload = {
      title: `${els.postTitle.value.trim() || 'คอนเทนต์'} (สำเนา)`,
      date: els.postDate.value || todayIso(),
      time: els.postTime.value || '10:00',
      platform: platforms[0],
      platforms,
      format: els.postFormat.value,
      status: 'idea',
      caption: els.postCaption.value,
      hashtags: els.postHashtags.value,
      notes: els.postNotes.value,
      images: state.draftImages,
      coverIndex: state.draftCoverIndex,
      links: state.draftLinks,
    };
    try {
      const created = await savePostToServer(payload, null);
      replacePostInState(created);
      closeModal();
      render();
      showToast('สร้างสำเนาคอนเทนต์แล้ว');
    } catch (err) {
      showToast(err.message, true);
    }
  });

  els.lightboxDownloadBtn.addEventListener('click', () => {
    const current = state.lightbox.images[state.lightbox.index];
    if (current) downloadMediaItem(current);
  });
  els.lightboxCloseBtn.addEventListener('click', closeLightbox);
  els.lightbox.addEventListener('click', (e) => {
    if (e.target === els.lightbox) closeLightbox();
  });
  els.lightboxPrevBtn.addEventListener('click', () => {
    const len = state.lightbox.images.length;
    if (len <= 1) return;
    state.lightbox.index = (state.lightbox.index - 1 + len) % len;
    updateLightboxView();
  });
  els.lightboxNextBtn.addEventListener('click', () => {
    const len = state.lightbox.images.length;
    if (len <= 1) return;
    state.lightbox.index = (state.lightbox.index + 1) % len;
    updateLightboxView();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.lightbox.classList.contains('hidden')) {
        closeLightbox();
      } else if (!els.modalBackdrop.classList.contains('hidden')) {
        closeModal();
      }
    } else if (!els.lightbox.classList.contains('hidden')) {
      if (e.key === 'ArrowLeft') els.lightboxPrevBtn.click();
      if (e.key === 'ArrowRight') els.lightboxNextBtn.click();
    }
  });
}

setupEventListeners();
fetchPosts().catch((err) => {
  showToast(err.message || 'ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้', true);
});

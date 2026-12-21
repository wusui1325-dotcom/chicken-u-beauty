// icons.js — Procedural Windows-style desktop icons, wallpaper & photo tile slicer

const DEFAULT_ICON_DEFS = [
  { name: '回收站', type: 'trash', c1: '#cbd5e1', c2: '#64748b' },
  { name: 'Photoshop', type: 'badge', text: 'Ps', c1: '#001e36', c2: '#31a8ff', border: '#31a8ff' },
  { name: 'Edge', type: 'orb', c1: '#0ea5e9', c2: '#10b981', text: 'e' },
  { name: '剪映', type: 'badge', text: '✂', c1: '#18181b', c2: '#f8fafc', border: '#52525b' },
  { name: '微信', type: 'wechat', c1: '#22c55e', c2: '#16a34a' },
  { name: '成品', type: 'folder', c1: '#fbbf24', c2: '#f59e0b' },
  { name: '新建資料夾', type: 'folder', c1: '#fcd34d', c2: '#f59e0b' },
  { name: '雞你太美', type: 'folder', c1: '#fbbf24', c2: '#d97706' },
  { name: 'DesktopDance', type: 'badge', text: 'DD', c1: '#4f46e5', c2: '#e0e7ff', border: '#818cf8' },
  { name: 'VS Code', type: 'badge', text: '</>', c1: '#0284c7', c2: '#ffffff', border: '#38bdf8' },
  { name: 'Chrome', type: 'chrome', c1: '#ef4444', c2: '#3b82f6' },
  { name: 'Bilibili', type: 'badge', text: 'tv', c1: '#fb7299', c2: '#ffffff', border: '#fda4af' },
  { name: '練習兩年半', type: 'doc', c1: '#f8fafc', c2: '#3b82f6' },
  { name: '唱跳Rap.mp4', type: 'video', c1: '#7c3aed', c2: '#c4b5fd' },
  { name: '籃球教學', type: 'folder', c1: '#fbbf24', c2: '#f59e0b' },
  { name: 'DeepSeek', type: 'orb', c1: '#2563eb', c2: '#60a5fa', text: 'D' },
  { name: 'Steam', type: 'orb', c1: '#1e293b', c2: '#334155', text: 'S' },
  { name: '音樂播放', type: 'music', c1: '#ec4899', c2: '#f43f5e' },
  { name: '終端機', type: 'badge', text: '>_', c1: '#0f172a', c2: '#4ade80', border: '#334155' },
  { name: '系統設定', type: 'gear', c1: '#64748b', c2: '#94a3b8' },
  { name: '網盤', type: 'cloud', c1: '#38bdf8', c2: '#0284c7' },
  { name: '壓縮包.zip', type: 'zip', c1: '#f59e0b', c2: '#b45309' },
  { name: '工作文檔', type: 'doc', c1: '#f8fafc', c2: '#2563eb' },
  { name: 'christmas-tree', type: 'folder', c1: '#fbbf24', c2: '#f59e0b' },
  { name: '筆記.txt', type: 'doc', c1: '#fefce8', c2: '#64748b' },
  { name: '相簿', type: 'photo', c1: '#14b8a6', c2: '#0ea5e9' },
  { name: 'GitHub', type: 'orb', c1: '#18181b', c2: '#3f3f46', text: 'GH' },
  { name: 'Discord', type: 'badge', text: 'DC', c1: '#5865f2', c2: '#ffffff', border: '#818cf8' },
  { name: '鐵山靠.gif', type: 'video', c1: '#f97316', c2: '#fed7aa' },
  { name: '備份資料', type: 'folder', c1: '#fcd34d', c2: '#d97706' },
  { name: 'PDF閱讀器', type: 'badge', text: 'PDF', c1: '#dc2626', c2: '#ffffff', border: '#f87171' },
  { name: '計算機', type: 'badge', text: '+=', c1: '#334155', c2: '#f8fafc', border: '#64748b' },
];

const FUNNY_PHOTO_LABELS = [
  '雞你太美.exe', '唱跳Rap.mp4', '練習兩年半', '鐵山靠.gif', '只因你太美',
  '籃球魂.app', '背帶褲.png', '中分頭.jpg', '小黑子.txt', '食不食油餅',
  '香精煎魚', '荔枝.zip', 'DesktopDance', '厲害了.mp3', '真愛粉', '打籃球'
];

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function createIconCanvas(def, size = 96) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const pad = size * 0.1;
  const w = size - pad * 2;
  const h = size - pad * 2;

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.28)';
  ctx.shadowBlur = size * 0.08;
  ctx.shadowOffsetY = size * 0.04;

  if (def.type === 'folder') {
    // Back tab
    ctx.fillStyle = def.c2;
    drawRoundedRect(ctx, pad, pad + h * 0.08, w * 0.44, h * 0.25, size * 0.06);
    ctx.fill();
    // Main folder body
    const grad = ctx.createLinearGradient(0, pad + h * 0.2, 0, pad + h);
    grad.addColorStop(0, def.c1);
    grad.addColorStop(1, def.c2);
    ctx.fillStyle = grad;
    drawRoundedRect(ctx, pad, pad + h * 0.2, w, h * 0.74, size * 0.08);
    ctx.fill();
    // Top glossy highlight
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(pad + 4, pad + h * 0.24, w - 8, h * 0.08);
  } else if (def.type === 'wechat') {
    const grad = ctx.createLinearGradient(pad, pad, pad + w, pad + h);
    grad.addColorStop(0, '#4ade80');
    grad.addColorStop(1, '#16a34a');
    ctx.fillStyle = grad;
    drawRoundedRect(ctx, pad, pad, w, h, size * 0.22);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    // Two chat bubbles
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(size * 0.42, size * 0.44, size * 0.2, size * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#dcfce7';
    ctx.beginPath();
    ctx.ellipse(size * 0.62, size * 0.58, size * 0.16, size * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();
    // Eyes
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.arc(size * 0.36, size * 0.42, size * 0.03, 0, Math.PI * 2);
    ctx.arc(size * 0.48, size * 0.42, size * 0.03, 0, Math.PI * 2);
    ctx.fill();
  } else if (def.type === 'badge') {
    ctx.fillStyle = def.c1;
    drawRoundedRect(ctx, pad, pad, w, h, size * 0.2);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = size * 0.04;
    ctx.strokeStyle = def.border || 'rgba(255,255,255,0.3)';
    ctx.stroke();
    ctx.fillStyle = def.c2;
    ctx.font = `800 ${Math.round(size * (def.text.length > 2 ? 0.26 : 0.36))}px "Segoe UI", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(def.text, size / 2, size / 2 + 2);
  } else if (def.type === 'orb') {
    const grad = ctx.createLinearGradient(pad, pad, pad + w, pad + h);
    grad.addColorStop(0, def.c1);
    grad.addColorStop(1, def.c2);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, w / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(size * 0.36)}px "Segoe UI", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(def.text || 'O', size / 2, size / 2 + 2);
  } else if (def.type === 'chrome') {
    const cx = size / 2, cy = size / 2, r = w / 2;
    const colors = ['#ef4444', '#facc15', '#22c55e'];
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, (i * 2 * Math.PI) / 3 - Math.PI / 2, ((i + 1) * 2 * Math.PI) / 3 - Math.PI / 2);
      ctx.closePath();
      ctx.fillStyle = colors[i];
      ctx.fill();
    }
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.44, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.33, 0, Math.PI * 2);
    ctx.fill();
  } else if (def.type === 'doc') {
    ctx.fillStyle = def.c1;
    drawRoundedRect(ctx, pad + w * 0.1, pad, w * 0.8, h, size * 0.1);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = def.c2;
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(pad + w * 0.22, pad + h * (0.24 + i * 0.16), w * (i === 3 ? 0.35 : 0.56), h * 0.07);
    }
  } else if (def.type === 'video' || def.type === 'music') {
    const grad = ctx.createLinearGradient(pad, pad, pad + w, pad + h);
    grad.addColorStop(0, def.c1);
    grad.addColorStop(1, def.c2);
    ctx.fillStyle = grad;
    drawRoundedRect(ctx, pad, pad, w, h, size * 0.2);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#ffffff';
    if (def.type === 'video') {
      ctx.beginPath();
      ctx.moveTo(size * 0.4, size * 0.32);
      ctx.lineTo(size * 0.68, size * 0.5);
      ctx.lineTo(size * 0.4, size * 0.68);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.font = `700 ${Math.round(size * 0.44)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('♪', size / 2, size / 2 + 2);
    }
  } else if (def.type === 'trash') {
    ctx.fillStyle = '#e2e8f0';
    drawRoundedRect(ctx, pad + w * 0.16, pad + h * 0.18, w * 0.68, h * 0.78, size * 0.1);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#94a3b8';
    drawRoundedRect(ctx, pad + w * 0.1, pad + h * 0.1, w * 0.8, h * 0.12, size * 0.05);
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = size * 0.04;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(size / 2 + i * size * 0.12, pad + h * 0.34);
      ctx.lineTo(size / 2 + i * size * 0.1, pad + h * 0.84);
      ctx.stroke();
    }
  } else {
    const grad = ctx.createLinearGradient(pad, pad, pad + w, pad + h);
    grad.addColorStop(0, def.c1);
    grad.addColorStop(1, def.c2);
    ctx.fillStyle = grad;
    drawRoundedRect(ctx, pad, pad, w, h, size * 0.2);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(size * 0.38)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const sym = def.type === 'cloud' ? '☁' : def.type === 'zip' ? '📦' : def.type === 'gear' ? '⚙' : '🖼';
    ctx.fillText(sym, size / 2, size / 2 + 2);
  }
  ctx.restore();
  return c;
}


function createRealLogoCanvas(logo, size = 96) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const pad = size * 0.08;
  const w = size - pad * 2;
  const h = size - pad * 2;

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.32)';
  ctx.shadowBlur = size * 0.09;
  ctx.shadowOffsetY = size * 0.04;

  // Rounded squircle app icon background in real brand color
  ctx.fillStyle = logo.bg || '#1e293b';
  drawRoundedRect(ctx, pad, pad, w, h, size * 0.22);
  ctx.fill();

  // Subtle top sheen
  ctx.shadowColor = 'transparent';
  const sheen = ctx.createLinearGradient(0, pad, 0, pad + h);
  sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0.03)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.16)');
  ctx.fillStyle = sheen;
  drawRoundedRect(ctx, pad, pad, w, h, size * 0.22);
  ctx.fill();

  // Crisp real official SVG path centered (Simple Icons use 24x24 viewBox)
  if (logo.d && typeof Path2D !== 'undefined') {
    const iconScale = (w * 0.58) / 24;
    const offset = pad + w * 0.21;
    ctx.save();
    ctx.translate(offset, offset);
    ctx.scale(iconScale, iconScale);
    ctx.fillStyle = logo.fg || '#FFFFFF';
    ctx.fill(new Path2D(logo.d));
    ctx.restore();
  }
  ctx.restore();
  return c;
}

function createBasketballCanvas(style = 'basketball', size = 112) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2, cy = size / 2, r = size * 0.42;

  if (style === 'wechat') {
    const wx = (window.REAL_APP_LOGOS || []).find((l) => l.slug === 'wechat');
    if (wx) return createRealLogoCanvas(wx, size);
    return createIconCanvas({ type: 'wechat', c1: '#22c55e', c2: '#16a34a' }, size);
  }

  if (style === 'chicken') {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.32)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.font = `${Math.round(size * 0.56)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🐔', cx, cy + 4);
    ctx.restore();
    return c;
  }

  // Standard basketball
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  const grad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
  grad.addColorStop(0, '#fb923c');
  grad.addColorStop(0.65, '#ea580c');
  grad.addColorStop(1, '#9a3412');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#291509';
  ctx.lineWidth = size * 0.04;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx - r * 0.85, cy, r * 0.72, -Math.PI * 0.4, Math.PI * 0.4);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + r * 0.85, cy, r * 0.72, Math.PI * 0.6, Math.PI * 1.4);
  ctx.stroke();
  ctx.restore();
  return c;
}

// Create a rounded square icon sprite from an uploaded Image
function createPhotoIconSprite(img, size = 96, circular = false) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const pad = size * 0.06;
  const s = size - pad * 2;

  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.32)';
  ctx.shadowBlur = size * 0.08;
  ctx.shadowOffsetY = size * 0.04;
  if (circular) {
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, s / 2, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.clip();
  } else {
    drawRoundedRect(ctx, pad, pad, s, s, size * 0.18);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.clip();
  }
  ctx.shadowColor = 'transparent';

  // Center-crop cover
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const scale = Math.max(s / iw, s / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
  ctx.restore();

  // Subtle white border for pop
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = size * 0.03;
  if (circular) {
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, s / 2 - 1, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    drawRoundedRect(ctx, pad + 1, pad + 1, s - 2, s - 2, size * 0.17);
    ctx.stroke();
  }
  ctx.restore();
  return c;
}

// Slice an uploaded Image into `count` grid tiles for Mosaic mode
function createPhotoMosaicTiles(img, count, tileSize = 96) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const aspect = iw / ih;

  let cols = Math.max(4, Math.round(Math.sqrt(count * aspect)));
  let rows = Math.max(3, Math.ceil(count / cols));
  while (cols * rows < count) cols++;

  const tiles = [];
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const sx = (col / cols) * iw;
    const sy = (row / rows) * ih;
    const sw = iw / cols;
    const sh = ih / rows;

    const c = document.createElement('canvas');
    c.width = tileSize;
    c.height = tileSize;
    const ctx = c.getContext('2d');
    const pad = tileSize * 0.04;
    const s = tileSize - pad * 2;

    ctx.save();
    drawRoundedRect(ctx, pad, pad, s, s, tileSize * 0.12);
    ctx.clip();
    ctx.drawImage(img, sx, sy, sw, sh, pad, pad, s, s);
    ctx.restore();

    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, pad, pad, s, s, tileSize * 0.12);
    ctx.stroke();

    tiles.push({ canvas: c, col, row, cols, rows });
  }
  return { tiles, cols, rows, aspect };
}

// Draw scenic mountain + pine forest + calm lake wallpaper (inspired by the video)

let win11WallpaperImg = null;
let win11WallpaperReady = false;
function loadWin11Wallpaper(onLoad) {
  if (win11WallpaperImg) {
    if (win11WallpaperReady && onLoad) onLoad();
    return;
  }
  win11WallpaperImg = new Image();
  win11WallpaperImg.crossOrigin = 'anonymous';
  win11WallpaperImg.onload = () => {
    win11WallpaperReady = true;
    if (onLoad) onLoad();
  };
  win11WallpaperImg.src = 'win11_bg.jpg?v=20261221v9';
}

function drawDefaultWallpaper(ctx, width, height) {
  if (win11WallpaperReady && win11WallpaperImg) {
    const iw = win11WallpaperImg.naturalWidth || win11WallpaperImg.width;
    const ih = win11WallpaperImg.naturalHeight || win11WallpaperImg.height;
    const sc = Math.max(width / iw, height / ih);
    const dw = iw * sc;
    const dh = ih * sc;
    ctx.drawImage(win11WallpaperImg, (width - dw) / 2, (height - dh) / 2, dw, dh);
    return;
  }
  const sky = ctx.createRadialGradient(width * 0.5, height * 0.45, width * 0.05, width * 0.5, height * 0.5, Math.max(width, height) * 0.72);
  sky.addColorStop(0, '#dbeafe');
  sky.addColorStop(0.55, '#c7dffc');
  sky.addColorStop(1, '#bdd6f5');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);
  return;
}

function _oldScenicWallpaperUnused(ctx, width, height) {
  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, height * 0.62);
  sky.addColorStop(0, '#c8dce8');
  sky.addColorStop(0.55, '#dce8ee');
  sky.addColorStop(1, '#e8eef0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  // Distant snowy mountains
  ctx.fillStyle = '#c9c4be';
  ctx.beginPath();
  ctx.moveTo(0, height * 0.56);
  ctx.lineTo(width * 0.16, height * 0.34);
  ctx.lineTo(width * 0.34, height * 0.48);
  ctx.lineTo(width * 0.54, height * 0.28);
  ctx.lineTo(width * 0.74, height * 0.44);
  ctx.lineTo(width * 0.92, height * 0.25);
  ctx.lineTo(width, height * 0.38);
  ctx.lineTo(width, height * 0.6);
  ctx.lineTo(0, height * 0.6);
  ctx.closePath();
  ctx.fill();

  // Mountain sunlit snow highlight
  ctx.fillStyle = 'rgba(255,252,248,0.55)';
  ctx.beginPath();
  ctx.moveTo(width * 0.54, height * 0.28);
  ctx.lineTo(width * 0.62, height * 0.39);
  ctx.lineTo(width * 0.48, height * 0.42);
  ctx.closePath();
  ctx.fill();

  // Pine treeline silhouette
  ctx.fillStyle = '#2d4739';
  ctx.beginPath();
  ctx.moveTo(0, height * 0.64);
  const steps = Math.max(36, Math.floor(width / 26));
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * width;
    const hVar = Math.sin(i * 1.7) * 14 + Math.cos(i * 3.1) * 9;
    const y = height * 0.54 + hVar;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(width, height * 0.65);
  ctx.closePath();
  ctx.fill();

  // Shoreline mist
  ctx.fillStyle = '#436052';
  ctx.fillRect(0, height * 0.61, width, height * 0.04);

  // Calm turquoise alpine lake
  const lake = ctx.createLinearGradient(0, height * 0.63, 0, height);
  lake.addColorStop(0, '#1e5b68');
  lake.addColorStop(0.35, '#2b7a85');
  lake.addColorStop(0.75, '#4ba0a8');
  lake.addColorStop(1, '#78bfc4');
  ctx.fillStyle = lake;
  ctx.fillRect(0, height * 0.63, width, height * 0.37);

  // Subtle lake shimmer
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  for (let i = 0; i < 6; i++) {
    const y = height * (0.67 + i * 0.055);
    ctx.fillRect(width * (0.1 + i * 0.05), y, width * (0.5 - i * 0.04), 2);
  }
}

window.IconEngine = {
  DEFAULT_ICON_DEFS,
  FUNNY_PHOTO_LABELS,
  createIconCanvas,
  createRealLogoCanvas,
  createBasketballCanvas,
  createPhotoIconSprite,
  createPhotoMosaicTiles,
  drawDefaultWallpaper,
  loadWin11Wallpaper,
};

// app.js — Main Chicken U Beauty (DesktopDance Web) Application

(function () {
  const I18N = {
    'zh-Hant': {
      dropTitle: '鬆開滑鼠導入照片',
      dropSub: '支援 JPG / PNG / WebP / GIF，也支援 Ctrl+V 貼上',
      showPanel: '顯示面板',
      startDance: '開始蹦迪',
      pause: '暫停',
      resume: '繼續',
      restore: '恢復桌面',
      importPhoto: '導入照片',
      photoHint: '支援拖曳或 Ctrl+V 貼上',
      photoLoaded: '已導入照片',
      roleAllIcons: '全體圖標',
      roleMosaic: '照片切片',
      roleHeadBall: '頭像+籃球',
      roleBallOnly: '僅當籃球',
      roleWallpaper: '當桌面壁紙',
      modeLabel: '模式',
      modeBasketball: '打籃球 (雞你太美)',
      modeTieShanKao: '鐵山靠',
      modeKemusan: '科目三',
      modeYareYare: '晚安大小姐',
      modeFriday16: '星期五晚上 (16蹲)',
      modePengyou: '朋友的酒DJ (四人連招)',
      modeDechi: '得吃舞 (三角洲行動)',
      modeDisco: '自由蹦迪',
      autoSwitch: '自動切換',
      ballLabel: '籃球',
      ballWechat: '微信 (經典)',
      ballBasketball: '標準籃球 🏀',
      ballPhoto: '導入的照片 📸',
      ballChicken: '小黑子 🐔',
      musicSync: '跟著音樂節奏跳',
      importAudio: '換音樂',
      micSync: '麥克風',
      speedLabel: '速度',
      ampLabel: '幅度',
      countLabel: '數量',
      iconLabels: '圖標名稱',
      recordVideo: '錄製視頻',
      stopRecord: '停止並下載',
      export169: '匯出 16:9',
      stopExport169: '停止匯出',
      langLabel: '語言',
      hotkeyTip: 'Esc: 立即恢復桌面 · Space: 開始/暫停 · H: 隱藏面板',
      statusReady: '就緒',
      statusDancing: '蹦迪中',
      statusPaused: '已暫停',
    },
    'zh-Hans': {
      dropTitle: '松开鼠标导入照片',
      dropSub: '支持 JPG / PNG / WebP / GIF，也支持 Ctrl+V 粘贴',
      showPanel: '显示面板',
      startDance: '开始蹦迪',
      pause: '暂停',
      resume: '继续',
      restore: '恢复桌面',
      importPhoto: '导入照片',
      photoHint: '支持拖拽或 Ctrl+V 粘贴',
      photoLoaded: '已导入照片',
      roleAllIcons: '全体图标',
      roleMosaic: '照片切片',
      roleHeadBall: '头像+篮球',
      roleBallOnly: '仅当篮球',
      roleWallpaper: '当桌面壁纸',
      modeLabel: '模式',
      modeBasketball: '打篮球 (鸡你太美)',
      modeTieShanKao: '铁山靠',
      modeKemusan: '科目三',
      modeYareYare: '晚安大小姐',
      modeFriday16: '星期五晚上 (16蹲)',
      modePengyou: '朋友的酒DJ (四人连招)',
      modeDechi: '得吃舞 (三角洲行动)',
      modeDisco: '自由蹦迪',
      autoSwitch: '自动切换',
      ballLabel: '篮球',
      ballWechat: '微信 (经典)',
      ballBasketball: '标准篮球 🏀',
      ballPhoto: '导入的照片 📸',
      ballChicken: '小黑子 🐔',
      musicSync: '跟着音乐节奏跳',
      importAudio: '换音乐',
      micSync: '麦克风',
      speedLabel: '速度',
      ampLabel: '幅度',
      countLabel: '数量',
      iconLabels: '图标名称',
      recordVideo: '录制视频',
      stopRecord: '停止并下载',
      export169: '导出 16:9',
      stopExport169: '停止导出',
      langLabel: '语言',
      hotkeyTip: 'Esc: 立即恢复桌面 · Space: 开始/暂停 · H: 隐藏面板',
      statusReady: '就绪',
      statusDancing: '蹦迪中',
      statusPaused: '已暂停',
    },
    en: {
      dropTitle: 'Drop photo to import',
      dropSub: 'Supports JPG / PNG / WebP / GIF or Ctrl+V paste',
      showPanel: 'Panel',
      startDance: 'Start Dance',
      pause: 'Pause',
      resume: 'Resume',
      restore: 'Restore',
      importPhoto: 'Import Photo',
      photoHint: 'Drag & drop or Ctrl+V',
      photoLoaded: 'Photo ready',
      roleAllIcons: 'All Icons',
      roleMosaic: 'Photo Tiles',
      roleHeadBall: 'Head + Ball',
      roleBallOnly: 'Ball Only',
      roleWallpaper: 'Wallpaper',
      modeLabel: 'Mode',
      modeBasketball: 'Basketball (CXK)',
      modeTieShanKao: 'Tie Shan Kao',
      modeKemusan: 'Kemusan',
      modeYareYare: 'Good Night Ojosama',
      modeFriday16: 'Friday Night (16 Squats)',
      modePengyou: "Friends' Wine DJ (4 Dancers)",
      modeDechi: 'Dechi Dance (Delta Force)',
      modeDisco: 'Disco Bounce',
      autoSwitch: 'Auto Switch',
      ballLabel: 'Ball',
      ballWechat: 'WeChat (Classic)',
      ballBasketball: 'Basketball 🏀',
      ballPhoto: 'Imported Photo 📸',
      ballChicken: 'Chicken 🐔',
      musicSync: 'Sync to Music Beat',
      importAudio: 'Audio',
      micSync: 'Mic',
      speedLabel: 'Speed',
      ampLabel: 'Amp',
      countLabel: 'Icons',
      iconLabels: 'Labels',
      recordVideo: 'Record Video',
      stopRecord: 'Stop & Save',
      export169: 'Export 16:9',
      stopExport169: 'Stop Export',
      langLabel: 'Lang',
      hotkeyTip: 'Esc: Restore · Space: Play/Pause · H: Toggle Panel',
      statusReady: 'Ready',
      statusDancing: 'Dancing',
      statusPaused: 'Paused',
    },
  };

  const MODES = ['basketball', 'tieshankao', 'kemusan', 'yareyare', 'friday16', 'pengyou', 'dechi', 'disco'];

  // DOM refs
  const canvas = document.getElementById('stage');
  const ctx = canvas.getContext('2d');
  const panel = document.getElementById('panel');
  const panelHeader = document.getElementById('panel-header');
  const miniBar = document.getElementById('mini-bar');
  const dropOverlay = document.getElementById('drop-overlay');

  const btnStart = document.getElementById('btn-start');
  const btnPause = document.getElementById('btn-pause');
  const btnRestore = document.getElementById('btn-restore');
  const btnCollapse = document.getElementById('btn-collapse');
  const btnHide = document.getElementById('btn-hide');
  const miniShowBtn = document.getElementById('mini-show-btn');
  const miniToggleBtn = document.getElementById('mini-toggle-btn');
  const miniRestoreBtn = document.getElementById('mini-restore-btn');
  const tbAppBtn = document.getElementById('tb-app-btn');

  const photoInput = document.getElementById('photo-input');
  const photoPreviewWrap = document.getElementById('photo-preview-wrap');
  const photoThumb = document.getElementById('photo-thumb');
  const photoHint = document.getElementById('photo-hint');
  const btnClearPhoto = document.getElementById('btn-clear-photo');
  const roleButtons = Array.from(document.querySelectorAll('[data-photo-role]'));

  const selectMode = document.getElementById('select-mode');
  const chkAutoSwitch = document.getElementById('chk-auto-switch');
  const selectBall = document.getElementById('select-ball');
  const chkMusic = document.getElementById('chk-music');
  const audioInput = document.getElementById('audio-input');
  const btnMic = document.getElementById('btn-mic');

  const sliderSpeed = document.getElementById('slider-speed');
  const sliderAmp = document.getElementById('slider-amp');
  const sliderCount = document.getElementById('slider-count');
  const valSpeed = document.getElementById('val-speed');
  const valAmp = document.getElementById('val-amp');
  const valCount = document.getElementById('val-count');
  const chkLabels = document.getElementById('chk-labels');

  const btnRecord = document.getElementById('btn-record');
  const btnExport169 = document.getElementById('btn-export-169');
  const selectLang = document.getElementById('select-lang');
  const statusLine = document.getElementById('status-line');
  const tbClock = document.getElementById('tb-clock');

  // App state
  const state = {
    lang: 'zh-Hant',
    running: false,
    paused: false,
    mode: 'basketball',
    autoSwitch: false,
    ballStyle: 'wechat',
    speed: 1.0,
    amp: 1.0,
    count: 48,
    showLabels: true,
    photoImg: null,
    photoRole: 'all-icons', // 'all-icons' | 'mosaic' | 'head-ball' | 'ball-only' | 'wallpaper'
    photoSquareSprite: null,
    photoCircleSprite: null,
    photoMosaic: null,
    beat: 0,
    mocapTime: 0,
    lastAutoSwitchBeat: 0,
    fps: 60,
  };

  // Pre-rendered shuffled real well-known app logos & ball sprites
  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }
  const defaultSprites = (window.REAL_APP_LOGOS && window.REAL_APP_LOGOS.length > 0 && IconEngine.createRealLogoCanvas)
    ? shuffleArray(window.REAL_APP_LOGOS).map((logo) => ({
        name: logo.name,
        canvas: IconEngine.createRealLogoCanvas(logo, 96),
      }))
    : IconEngine.DEFAULT_ICON_DEFS.map((d) => ({
        name: d.name,
        canvas: IconEngine.createIconCanvas(d, 96),
      }));
  const ballSprites = {
    wechat: IconEngine.createBasketballCanvas('wechat', 112),
    basketball: IconEngine.createBasketballCanvas('basketball', 112),
    chicken: IconEngine.createBasketballCanvas('chicken', 112),
  };

  // Offscreen cached wallpaper
  let wallpaperCanvas = document.createElement('canvas');
  let W = window.innerWidth;
  let H = window.innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 2);

  // Icon physics particles
  let items = [];
  let ballPhys = { x: W * 0.5, y: H * 0.5, vx: 0, vy: 0, rot: 0, squash: 1, z: 0, s: 1, vis: 1 };

  // Beat engine
  const beatEngine = new BeatEngine();

  // Video recorder
  let recorder = null;
  let recordedChunks = [];

  function rebuildWallpaper() {
    wallpaperCanvas.width = Math.max(1, Math.floor(W));
    wallpaperCanvas.height = Math.max(1, Math.floor(H));
    const wctx = wallpaperCanvas.getContext('2d');
    if (state.photoImg && state.photoRole === 'wallpaper') {
      const iw = state.photoImg.naturalWidth || state.photoImg.width;
      const ih = state.photoImg.naturalHeight || state.photoImg.height;
      const scale = Math.max(W / iw, H / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      wctx.drawImage(state.photoImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
      // Slight dim so dancing icons stay crisp
      wctx.fillStyle = 'rgba(0,0,0,0.14)';
      wctx.fillRect(0, 0, W, H);
    } else {
      IconEngine.drawDefaultWallpaper(wctx, W, H);
    }
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    rebuildWallpaper();
    computeHomePositions();
  }

  function computeHomePositions() {
    const count = state.count;
    const isMosaic = Boolean(state.photoImg && state.photoRole === 'mosaic' && state.photoMosaic);

    if (isMosaic) {
      const { cols, rows, aspect } = state.photoMosaic;
      const availW = W * 0.62;
      const availH = (H - 70) * 0.68;
      let boardW = availW;
      let boardH = boardW / aspect;
      if (boardH > availH) {
        boardH = availH;
        boardW = boardH * aspect;
      }
      const cellW = boardW / cols;
      const cellH = boardH / rows;
      const startX = (W - boardW) / 2 + cellW / 2;
      const startY = (H - 44 - boardH) / 2 + cellH / 2;

      for (let i = 0; i < items.length; i++) {
        const tile = state.photoMosaic.tiles[i % state.photoMosaic.tiles.length];
        items[i].homeX = startX + tile.col * cellW;
        items[i].homeY = startY + tile.row * cellH;
        items[i].mosaicSize = Math.min(cellW, cellH);
      }
    } else {
      // Classic Windows desktop grid (columns from top-left, like 00:00 in video)
      const taskbarH = 52;
      const marginX = 48;
      const marginY = 46;
      const cellW = W < 640 ? 74 : 92;
      const cellH = W < 640 ? 78 : 92;
      const maxRows = Math.max(3, Math.floor((H - taskbarH - marginY) / cellH));

      for (let i = 0; i < items.length; i++) {
        const col = Math.floor(i / maxRows);
        const row = i % maxRows;
        items[i].homeX = marginX + col * cellW;
        items[i].homeY = marginY + row * cellH;
      }
    }
  }

  function getEffectiveItemCount() {
    return state.mode === 'pengyou' ? state.count * 4 : state.count;
  }

  function rebuildItems() {
    const prev = items;
    items = [];
    if (state.photoImg && state.photoRole === 'mosaic') {
      state.photoMosaic = IconEngine.createPhotoMosaicTiles(state.photoImg, state.count, 96);
    }

    const totalItems = getEffectiveItemCount();
    for (let i = 0; i < totalItems; i++) {
      const def = defaultSprites[i % defaultSprites.length];
      const existing = prev[i];
      items.push({
        id: i,
        name: def.name,
        funnyName: IconEngine.FUNNY_PHOTO_LABELS[i % IconEngine.FUNNY_PHOTO_LABELS.length],
        defaultCanvas: def.canvas,
        x: existing ? existing.x : W * 0.5,
        y: existing ? existing.y : H * 0.5,
        vx: existing ? existing.vx : 0,
        vy: existing ? existing.vy : 0,
        tx: W * 0.5,
        ty: H * 0.5,
        z: 0,
        s: 1,
        part: 'torso',
        homeX: 0,
        homeY: 0,
        mosaicSize: 52,
      });
    }

    computeHomePositions();
    if (!state.running && prev.length === 0) {
      for (const it of items) {
        it.x = it.homeX;
        it.y = it.homeY;
      }
      ballPhys.x = items[4] ? items[4].homeX : W * 0.5;
      ballPhys.y = items[4] ? items[4].homeY : H * 0.5;
    }
  }

  function applyPhoto(img) {
    state.photoImg = img;
    state.photoSquareSprite = IconEngine.createPhotoIconSprite(img, 96, false);
    state.photoCircleSprite = IconEngine.createPhotoIconSprite(img, 112, true);
    state.photoMosaic = IconEngine.createPhotoMosaicTiles(img, state.count, 96);

    photoThumb.src = img.src;
    photoPreviewWrap.classList.remove('hidden');
    photoHint.textContent = I18N[state.lang].photoLoaded;

    // Auto-select photo as ball if user is in ball-only or head-ball mode
    if (state.photoRole === 'ball-only' || state.photoRole === 'head-ball') {
      state.ballStyle = 'photo';
      selectBall.value = 'photo';
    }

    rebuildWallpaper();
    rebuildItems();

    // Auto-start dancing when user imports a photo so they immediately see the magic!
    if (!state.running) {
      startDance();
    }
  }

  function clearPhoto() {
    state.photoImg = null;
    state.photoSquareSprite = null;
    state.photoCircleSprite = null;
    state.photoMosaic = null;
    photoPreviewWrap.classList.add('hidden');
    photoHint.textContent = I18N[state.lang].photoHint;
    if (state.ballStyle === 'photo') {
      state.ballStyle = 'wechat';
      selectBall.value = 'wechat';
    }
    rebuildWallpaper();
    rebuildItems();
  }

  function handleImageFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => applyPhoto(img);
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  function startDance() {
    state.running = true;
    state.paused = false;
    btnPause.disabled = false;
    btnPause.textContent = I18N[state.lang].pause;
    beatEngine.setTrackForMode(state.mode);
    beatEngine.start();
    updateMiniBar();
  }

  function togglePause() {
    if (!state.running) return;
    state.paused = !state.paused;
    btnPause.textContent = state.paused ? I18N[state.lang].resume : I18N[state.lang].pause;
    if (state.paused) {
      beatEngine.pause();
    } else {
      beatEngine.start();
    }
    updateMiniBar();
  }

  function restoreDesktop() {
    state.running = false;
    state.paused = false;
    state.mocapTime = 0;
    beatEngine.resetDefaultTrack();
    btnPause.disabled = true;
    btnPause.textContent = I18N[state.lang].pause;
    beatEngine.pause();
    updateMiniBar();
  }

  function updateMiniBar() {
    miniToggleBtn.innerHTML = state.running && !state.paused
      ? `⏸ <span>${I18N[state.lang].pause}</span>`
      : `▶ <span>${I18N[state.lang].startDance}</span>`;
  }

  function applyI18n() {
    const dict = I18N[state.lang] || I18N['zh-Hant'];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    if (state.photoImg) photoHint.textContent = dict.photoLoaded;
    if (state.running && state.paused) btnPause.textContent = dict.resume;
    if (recorder && recorder.state === 'recording') {
      btnRecord.innerHTML = `⏹ <span>${dict.stopRecord}</span>`;
    }
    updateMiniBar();
  }

  // Main Animation Loop
  let lastTime = performance.now();
  let fpsFrames = 0;
  let fpsTimer = 0;

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    fpsFrames++;
    fpsTimer += dt;
    if (fpsTimer >= 0.5) {
      state.fps = Math.round(fpsFrames / fpsTimer);
      fpsFrames = 0;
      fpsTimer = 0;
      const dict = I18N[state.lang];
      const st = state.running ? (state.paused ? dict.statusPaused : dict.statusDancing) : dict.statusReady;
      const bpmDisp = Math.round(107 * state.speed);
      const tagMap = {
        basketball: '原版動捕',
        kemusan: '科目三動捕',
        yareyare: '晚安大小姐動捕',
        friday16: '16蹲動捕',
        pengyou: '四人連招動捕',
        dechi: '得吃舞動捕',
      };
      const tag = tagMap[state.mode] || `${bpmDisp} BPM`;
      const cntLabel = state.mode === 'pengyou' ? `4×${state.count} (${state.count * 4})` : `${state.count}`;
      statusLine.textContent = `${st} · ${cntLabel} 圖標 · ${tag} · ${state.fps} fps`;
    }

    const pulse = beatEngine.samplePulse(dt);
    if (state.running && !state.paused) {
      // Advance beat at 107 BPM * speed (original 只因你太美 tempo)
      const bps = (107 / 60) * state.speed;
      state.beat += dt * bps;
      // Lock motion capture directly to the default audio track for zero drift
      const audioTime = beatEngine.mode === 'default-track' ? beatEngine.getPlaybackTime() : null;
      if (audioTime !== null && (state.mode === 'basketball' || state.mode === 'kemusan' || state.mode === 'yareyare' || state.mode === 'friday16' || state.mode === 'pengyou' || state.mode === 'dechi')) {
        state.mocapTime = audioTime;
      } else {
        state.mocapTime += dt * state.speed;
      }

      // Auto-switch dance mode every 16 beats
      if (state.autoSwitch && state.beat - state.lastAutoSwitchBeat >= 16) {
        state.lastAutoSwitchBeat = state.beat;
        const idx = (MODES.indexOf(state.mode) + 1) % MODES.length;
        state.mode = MODES[idx];
        selectMode.value = state.mode;
        state.mocapTime = 0;
        rebuildItems();
        beatEngine.setTrackForMode(state.mode);
      }
    }

    // Draw background wallpaper
    ctx.drawImage(wallpaperCanvas, 0, 0, W, H);

    // Subtle beat vignette glow when dancing
    if (state.running && !state.paused && pulse > 0.05) {
      ctx.fillStyle = `rgba(255, 255, 255, ${pulse * 0.05})`;
      ctx.fillRect(0, 0, W, H);
    }

    // Compute target positions
    const usableH = H - 56;
    const dancerScale = Math.min(W * 0.35, usableH * 0.35);
    const centerX = W * 0.5;
    const centerY = usableH * 0.56;

    let headInfo = null;
    if (state.running) {
      const pose = Choreography.sampleSkeletonPoints(
        state.mode,
        state.beat,
        state.amp,
        pulse,
        items.length,
        centerX,
        centerY,
        dancerScale,
        state.mocapTime
      );
      headInfo = pose.head;

      for (let i = 0; i < items.length; i++) {
        const pt = pose.points[i];
        items[i].tx = pt.x;
        items[i].ty = pt.y;
        items[i].z = pt.z;
        items[i].s = pt.s;
        items[i].part = pt.part;
      }

      // Smooth spring for basketball
      const stiffness = 26;
      ballPhys.x += (pose.ball.x - ballPhys.x) * Math.min(1, dt * stiffness);
      ballPhys.y += (pose.ball.y - ballPhys.y) * Math.min(1, dt * stiffness);
      ballPhys.z = pose.ball.z;
      ballPhys.s = pose.ball.s;
      ballPhys.rot = pose.ball.spin;
      ballPhys.squash = pose.ball.squash;
      ballPhys.vis = pose.ball.vis !== undefined ? pose.ball.vis : 1;
    } else {
      for (let i = 0; i < items.length; i++) {
        items[i].tx = items[i].homeX;
        items[i].ty = items[i].homeY;
        items[i].z = 0;
        items[i].s = 1;
      }
      const homeBall = items[4] || items[0];
      if (homeBall) {
        ballPhys.x += (homeBall.homeX - ballPhys.x) * Math.min(1, dt * 10);
        ballPhys.y += (homeBall.homeY - ballPhys.y) * Math.min(1, dt * 10);
        ballPhys.rot *= 0.9;
        ballPhys.squash = 1;
      }
    }

    // Spring physics update for icons
    const springK = state.running ? 260 : 95;
    const damping = state.running ? 21 : 13;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const ax = (it.tx - it.x) * springK;
      const ay = (it.ty - it.y) * springK;
      it.vx = (it.vx + ax * dt) * Math.exp(-damping * dt);
      it.vy = (it.vy + ay * dt) * Math.exp(-damping * dt);
      it.x += it.vx * dt;
      it.y += it.vy * dt;
    }

    // Draw floor shadow under dancer when running
    if (state.running) {
      const floorY = centerY + dancerScale * 1.08;
      ctx.save();
      const grad = ctx.createRadialGradient(centerX, floorY, 8, centerX, floorY, dancerScale * 0.72);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.34)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(centerX, floorY, dancerScale * 0.7, dancerScale * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Depth-sort icons back-to-front (higher z is further away)
    const drawList = items.slice().sort((a, b) => b.z - a.z);
    const baseIconSize = Math.max(30, Math.min(54, dancerScale * 0.21));

    for (let i = 0; i < drawList.length; i++) {
      const it = drawList[i];
      const useMosaic = state.photoImg && state.photoRole === 'mosaic' && state.photoMosaic;
      const useAllPhoto = state.photoImg && state.photoRole === 'all-icons';

      let sprite = it.defaultCanvas;
      if (useMosaic) {
        sprite = state.photoMosaic.tiles[it.id % state.photoMosaic.tiles.length].canvas;
      } else if (useAllPhoto) {
        sprite = state.photoSquareSprite;
      }

      const drawSize = useMosaic && !state.running
        ? it.mosaicSize * 1.02
        : baseIconSize * it.s * (1 + pulse * 0.06);

      ctx.drawImage(sprite, it.x - drawSize / 2, it.y - drawSize / 2, drawSize, drawSize);

      // Optional Windows-style filename label
      if (state.showLabels && !(useMosaic && !state.running)) {
        const label = useAllPhoto ? it.funnyName : it.name;
        ctx.save();
        ctx.font = `600 ${Math.max(10, Math.round(drawSize * 0.23))}px "Segoe UI", "Microsoft JhengHei", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 1;
        ctx.fillStyle = '#ffffff';
        ctx.fillText(label, it.x, it.y + drawSize * 0.52);
        ctx.restore();
      }
    }

    // Head Photo Overlay when photoRole === 'head-ball'
    if (state.running && state.photoImg && state.photoRole === 'head-ball' && headInfo) {
      const headSize = dancerScale * 0.46 * headInfo.s * (1 + pulse * 0.08);
      ctx.drawImage(
        state.photoCircleSprite,
        headInfo.x - headSize / 2,
        headInfo.y - headSize / 2,
        headSize,
        headSize
      );
    }

    // Draw Basketball Icon when running & visible
    if (state.running && ballPhys.vis > 0.04) {
      let bSprite = ballSprites[state.ballStyle] || ballSprites.wechat;
      if (
        (state.ballStyle === 'photo' || state.photoRole === 'ball-only' || state.photoRole === 'head-ball') &&
        state.photoCircleSprite
      ) {
        bSprite = state.photoCircleSprite;
      }

      const bSize = baseIconSize * 1.28 * ballPhys.s * (1 + pulse * 0.1);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, ballPhys.vis));
      ctx.translate(ballPhys.x, ballPhys.y);
      ctx.scale(ballPhys.squash, 1 / ballPhys.squash);
      ctx.rotate(ballPhys.rot);
      ctx.drawImage(bSprite, -bSize / 2, -bSize / 2, bSize, bSize);
      ctx.restore();
    }

    requestAnimationFrame(tick);
  }

  // Event bindings
  btnStart.addEventListener('click', startDance);
  btnPause.addEventListener('click', togglePause);
  btnRestore.addEventListener('click', restoreDesktop);

  btnCollapse.addEventListener('click', () => {
    panel.classList.toggle('collapsed');
  });

  function setPanelVisible(visible) {
    panel.classList.toggle('hidden', !visible);
    miniBar.classList.toggle('hidden', visible);
  }

  btnHide.addEventListener('click', () => setPanelVisible(false));
  miniShowBtn.addEventListener('click', () => setPanelVisible(true));
  tbAppBtn.addEventListener('click', () => setPanelVisible(panel.classList.contains('hidden')));

  miniToggleBtn.addEventListener('click', () => {
    if (!state.running) startDance();
    else togglePause();
  });
  miniRestoreBtn.addEventListener('click', restoreDesktop);

  // Photo import
  photoInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) handleImageFile(e.target.files[0]);
    photoInput.value = '';
  });
  btnClearPhoto.addEventListener('click', clearPhoto);

  roleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      roleButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.photoRole = btn.getAttribute('data-photo-role');
      if (state.photoImg) {
        if (state.photoRole === 'ball-only' || state.photoRole === 'head-ball') {
          state.ballStyle = 'photo';
          selectBall.value = 'photo';
        }
        rebuildWallpaper();
        rebuildItems();
      }
    });
  });

  // Drag & drop photo anywhere
  let dragDepth = 0;
  window.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragDepth++;
    dropOverlay.classList.remove('hidden');
  });
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) dropOverlay.classList.add('hidden');
  });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDepth = 0;
    dropOverlay.classList.add('hidden');
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) {
      if (file.type.startsWith('image/')) handleImageFile(file);
      else if (file.type.startsWith('audio/')) beatEngine.loadAudioFile(file);
    }
  });

  // Paste photo via Ctrl+V
  window.addEventListener('paste', (e) => {
    const itemsList = e.clipboardData && e.clipboardData.items;
    if (!itemsList) return;
    for (const item of itemsList) {
      if (item.type.startsWith('image/')) {
        handleImageFile(item.getAsFile());
        break;
      }
    }
  });

  // Controls
  selectMode.addEventListener('change', () => {
    state.mode = selectMode.value;
    state.lastAutoSwitchBeat = state.beat;
    state.mocapTime = 0;
    rebuildItems();
    beatEngine.setTrackForMode(state.mode);
  });
  chkAutoSwitch.addEventListener('change', () => {
    state.autoSwitch = chkAutoSwitch.checked;
    state.lastAutoSwitchBeat = state.beat;
  });
  selectBall.addEventListener('change', () => {
    state.ballStyle = selectBall.value;
  });
  chkMusic.addEventListener('change', () => {
    beatEngine.setEnabled(chkMusic.checked);
  });
  audioInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      beatEngine.loadAudioFile(e.target.files[0]);
      chkMusic.checked = true;
      beatEngine.setEnabled(true);
    }
    audioInput.value = '';
  });
  btnMic.addEventListener('click', async () => {
    try {
      const on = await beatEngine.toggleMic();
      btnMic.classList.toggle('active', on);
    } catch {
      alert('無法存取麥克風，請檢查瀏覽器權限。');
    }
  });

  sliderSpeed.addEventListener('input', () => {
    state.speed = parseFloat(sliderSpeed.value);
    valSpeed.textContent = `${state.speed.toFixed(1)}x`;
    beatEngine.setSpeed(state.speed);
  });
  sliderAmp.addEventListener('input', () => {
    state.amp = parseFloat(sliderAmp.value);
    valAmp.textContent = `${Math.round(state.amp * 100)}%`;
  });
  sliderCount.addEventListener('input', () => {
    state.count = parseInt(sliderCount.value, 10);
    valCount.textContent = String(state.count);
    rebuildItems();
  });
  chkLabels.addEventListener('change', () => {
    state.showLabels = chkLabels.checked;
  });
  selectLang.addEventListener('change', () => {
    state.lang = selectLang.value;
    applyI18n();
  });

  // Video Recording (WebM)
  btnRecord.addEventListener('click', () => {
    const dict = I18N[state.lang];
    if (recorder && recorder.state === 'recording') {
      recorder.stop();
      return;
    }
    if (!canvas.captureStream) {
      alert('目前瀏覽器不支援畫布錄影功能。');
      return;
    }
    if (!state.running) startDance();

    recordedChunks = [];
    const stream = canvas.captureStream(60);
    const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
      ? 'video/webm;codecs=vp9'
      : 'video/webm';
    recorder = new MediaRecorder(stream, { mimeType: mime });
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) recordedChunks.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `chicken-u-beauty-${Date.now()}.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      btnRecord.classList.remove('recording');
      btnRecord.innerHTML = `⏺ <span>${dict.recordVideo}</span>`;
    };
    recorder.start();
    btnRecord.classList.add('recording');
    btnRecord.innerHTML = `⏹ <span>${dict.stopRecord}</span>`;
  });


  // One-click Fullscreen No-Panel 16:9 (1280x720) Video Export following current panel params
  let exportRecorder = null;
  let exportChunks = [];
  let exportRaf = null;
  let exportTimer = null;
  let exportActive = false;

  function getCurrentExportDurationSec() {
    const map = {
      basketball: window.CXK_REAL_MOCAP && window.CXK_REAL_MOCAP.duration,
      tieshankao: 13.0,
      kemusan: window.KM3_REAL_MOCAP && window.KM3_REAL_MOCAP.duration,
      yareyare: window.YARE_REAL_MOCAP && window.YARE_REAL_MOCAP.duration,
      friday16: window.FRI_REAL_MOCAP && window.FRI_REAL_MOCAP.duration,
      pengyou: window.PENGYOU_REAL_MOCAP && window.PENGYOU_REAL_MOCAP.duration,
      dechi: window.DECHI_REAL_MOCAP && window.DECHI_REAL_MOCAP.duration,
      disco: 16.0,
    };
    const raw = map[state.mode] || 20.0;
    return Math.max(4, raw / Math.max(0.4, state.speed));
  }

  function stopExport169() {
    if (exportRecorder && exportRecorder.state === 'recording') {
      exportRecorder.stop();
    }
  }

  if (btnExport169) {
    btnExport169.addEventListener('click', () => {
      const dict = I18N[state.lang];
      if (exportActive) {
        stopExport169();
        return;
      }

      const EW = 1280;
      const EH = 720;
      const expCanvas = document.createElement('canvas');
      expCanvas.width = EW;
      expCanvas.height = EH;
      const ectx = expCanvas.getContext('2d');

      if (!expCanvas.captureStream) {
        alert('目前瀏覽器不支援畫布匯出功能。');
        return;
      }

      // Build clean 16:9 wallpaper matching current photoRole
      const expBg = document.createElement('canvas');
      expBg.width = EW;
      expBg.height = EH;
      const bctx = expBg.getContext('2d');
      if (state.photoImg && state.photoRole === 'wallpaper') {
        const iw = state.photoImg.naturalWidth || state.photoImg.width;
        const ih = state.photoImg.naturalHeight || state.photoImg.height;
        const sc = Math.max(EW / iw, EH / ih);
        const dw = iw * sc;
        const dh = ih * sc;
        bctx.drawImage(state.photoImg, (EW - dw) / 2, (EH - dh) / 2, dw, dh);
        bctx.fillStyle = 'rgba(0,0,0,0.14)';
        bctx.fillRect(0, 0, EW, EH);
      } else {
        IconEngine.drawDefaultWallpaper(bctx, EW, EH);
      }

      // Restart current dance from 0 for a clean full-length 16:9 video
      state.mocapTime = 0;
      state.beat = 0;
      beatEngine.setTrackForMode(state.mode);
      beatEngine.resetDefaultTrack();
      if (!state.running) startDance();
      else if (state.paused) togglePause();

      // Snapshot spring state in 1280x720 coords
      const expItems = items.map((it) => ({
        id: it.id,
        name: it.name,
        funnyName: it.funnyName,
        defaultCanvas: it.defaultCanvas,
        x: EW * 0.5,
        y: EH * 0.5,
        vx: 0,
        vy: 0,
        tx: EW * 0.5,
        ty: EH * 0.5,
        z: 0,
        s: 1,
        part: it.part,
      }));
      const expBall = { x: EW * 0.5, y: EH * 0.5, rot: 0, squash: 1, s: 1, vis: 1 };

      // Combine 16:9 video stream + live synced audio track
      const vStream = expCanvas.captureStream(30);
      const tracks = [...vStream.getVideoTracks()];
      const aTrack = beatEngine.getAudioStreamTrack ? beatEngine.getAudioStreamTrack() : null;
      if (aTrack) tracks.push(aTrack);
      const combined = new MediaStream(tracks);

      const mimeCandidates = [
        'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
        'video/mp4',
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm',
      ];
      const mime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || 'video/webm';
      const ext = mime.startsWith('video/mp4') ? 'mp4' : 'webm';

      exportChunks = [];
      exportActive = true;
      const targetDur = getCurrentExportDurationSec();
      const startWall = performance.now();
      let lastWall = startWall;

      exportRecorder = new MediaRecorder(combined, {
        mimeType: mime,
        videoBitsPerSecond: 4_000_000,
      });
      exportRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) exportChunks.push(e.data);
      };
      exportRecorder.onstop = () => {
        exportActive = false;
        if (exportRaf) cancelAnimationFrame(exportRaf);
        if (exportTimer) clearInterval(exportTimer);
        exportRaf = null;
        exportTimer = null;
        const blob = new Blob(exportChunks, { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chicken-u-beauty-${state.mode}-16x9-${Date.now()}.${ext}`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        btnExport169.classList.remove('recording');
        btnExport169.innerHTML = `🎬 <span>${dict.export169}</span>`;
      };

      const renderExportFrame = (now) => {
        if (!exportActive) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastWall) / 1000));
        lastWall = now;
        const elapsed = (now - startWall) / 1000;

        // Draw clean fullscreen 16:9 background (no panel, no mini-bar, no taskbar!)
        ectx.drawImage(expBg, 0, 0, EW, EH);
        const pulse = beatEngine.pulse || 0;
        if (pulse > 0.05) {
          ectx.fillStyle = `rgba(255, 255, 255, ${pulse * 0.05})`;
          ectx.fillRect(0, 0, EW, EH);
        }

        const dancerScale = Math.min(EW * 0.25, EH * 0.38);
        const cx = EW * 0.5;
        const cy = EH * 0.54;
        const pose = Choreography.sampleSkeletonPoints(
          state.mode,
          state.beat,
          state.amp,
          pulse,
          expItems.length,
          cx,
          cy,
          dancerScale,
          state.mocapTime
        );

        const springK = 260;
        const damping = 21;
        for (let i = 0; i < expItems.length; i++) {
          const it = expItems[i];
          const pt = pose.points[i];
          it.tx = pt.x;
          it.ty = pt.y;
          it.z = pt.z;
          it.s = pt.s;
          const ax = (it.tx - it.x) * springK;
          const ay = (it.ty - it.y) * springK;
          it.vx = (it.vx + ax * dt) * Math.exp(-damping * dt);
          it.vy = (it.vy + ay * dt) * Math.exp(-damping * dt);
          it.x += it.vx * dt;
          it.y += it.vy * dt;
        }

        // Floor shadow
        const floorY = cy + dancerScale * 1.08;
        const grad = ectx.createRadialGradient(cx, floorY, 8, cx, floorY, dancerScale * 0.72);
        grad.addColorStop(0, 'rgba(15, 23, 42, 0.34)');
        grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ectx.fillStyle = grad;
        ectx.beginPath();
        ectx.ellipse(cx, floorY, dancerScale * 0.7, dancerScale * 0.12, 0, 0, Math.PI * 2);
        ectx.fill();

        const drawList = expItems.slice().sort((a, b) => b.z - a.z);
        const baseIconSize = Math.max(34, Math.min(58, dancerScale * 0.22));
        const useMosaic = state.photoImg && state.photoRole === 'mosaic' && state.photoMosaic;
        const useAllPhoto = state.photoImg && state.photoRole === 'all-icons';

        for (let i = 0; i < drawList.length; i++) {
          const it = drawList[i];
          let sprite = it.defaultCanvas;
          if (useMosaic) sprite = state.photoMosaic.tiles[it.id % state.photoMosaic.tiles.length].canvas;
          else if (useAllPhoto) sprite = state.photoSquareSprite;
          const ds = baseIconSize * it.s * (1 + pulse * 0.06);
          ectx.drawImage(sprite, it.x - ds / 2, it.y - ds / 2, ds, ds);

          if (state.showLabels) {
            const label = useAllPhoto ? it.funnyName : it.name;
            ectx.save();
            ectx.font = `600 ${Math.max(11, Math.round(ds * 0.23))}px "Segoe UI", "Microsoft JhengHei", sans-serif`;
            ectx.textAlign = 'center';
            ectx.textBaseline = 'top';
            ectx.shadowColor = 'rgba(0, 0, 0, 0.85)';
            ectx.shadowBlur = 4;
            ectx.shadowOffsetY = 1;
            ectx.fillStyle = '#ffffff';
            ectx.fillText(label, it.x, it.y + ds * 0.52);
            ectx.restore();
          }
        }

        if (state.photoImg && state.photoRole === 'head-ball' && pose.head) {
          const hs = dancerScale * 0.46 * pose.head.s * (1 + pulse * 0.08);
          ectx.drawImage(state.photoCircleSprite, pose.head.x - hs / 2, pose.head.y - hs / 2, hs, hs);
        }

        expBall.x += (pose.ball.x - expBall.x) * Math.min(1, dt * 26);
        expBall.y += (pose.ball.y - expBall.y) * Math.min(1, dt * 26);
        expBall.rot = pose.ball.spin;
        expBall.squash = pose.ball.squash;
        expBall.s = pose.ball.s;
        expBall.vis = pose.ball.vis !== undefined ? pose.ball.vis : 1;

        if (expBall.vis > 0.04) {
          let bSprite = ballSprites[state.ballStyle] || ballSprites.wechat;
          if ((state.ballStyle === 'photo' || state.photoRole === 'ball-only' || state.photoRole === 'head-ball') && state.photoCircleSprite) {
            bSprite = state.photoCircleSprite;
          }
          const bs = baseIconSize * 1.28 * expBall.s * (1 + pulse * 0.1);
          ectx.save();
          ectx.globalAlpha = Math.max(0, Math.min(1, expBall.vis));
          ectx.translate(expBall.x, expBall.y);
          ectx.scale(expBall.squash, 1 / expBall.squash);
          ectx.rotate(expBall.rot);
          ectx.drawImage(bSprite, -bs / 2, -bs / 2, bs, bs);
          ectx.restore();
        }

        if (elapsed >= targetDur) {
          stopExport169();
          return;
        }
        exportRaf = requestAnimationFrame(renderExportFrame);
      };

      exportRecorder.start();
      btnExport169.classList.add('recording');
      btnExport169.innerHTML = `⏹ <span>${dict.stopExport169} (0s)</span>`;
      exportTimer = setInterval(() => {
        const s = Math.floor((performance.now() - startWall) / 1000);
        btnExport169.innerHTML = `⏹ <span>${dict.stopExport169} (${s}/${Math.round(targetDur)}s)</span>`;
      }, 500);
      exportRaf = requestAnimationFrame(renderExportFrame);
    });
  }

  // Draggable DesktopDance Panel
  let dragging = false;
  let dragOffX = 0;
  let dragOffY = 0;

  panelHeader.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true;
    const rect = panel.getBoundingClientRect();
    dragOffX = e.clientX - rect.left;
    dragOffY = e.clientY - rect.top;
    panelHeader.setPointerCapture(e.pointerId);
  });

  panelHeader.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const x = Math.max(8, Math.min(window.innerWidth - panel.offsetWidth - 8, e.clientX - dragOffX));
    const y = Math.max(8, Math.min(window.innerHeight - 90, e.clientY - dragOffY));
    panel.style.left = `${x}px`;
    panel.style.top = `${y}px`;
    panel.style.bottom = 'auto';
    panel.style.right = 'auto';
  });

  panelHeader.addEventListener('pointerup', () => {
    dragging = false;
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      restoreDesktop();
    } else if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'SELECT') {
      e.preventDefault();
      if (!state.running) startDance();
      else togglePause();
    } else if (e.key.toLowerCase() === 'h' && e.target.tagName !== 'INPUT') {
      setPanelVisible(panel.classList.contains('hidden'));
    }
  });

  // Taskbar live clock
  function updateClock() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    tbClock.textContent = `${hh}:${mm}`;
  }
  updateClock();
  setInterval(updateClock, 15000);

  // Boot
  window.addEventListener('resize', resize);
  rebuildItems();
  resize();
  if (IconEngine.loadWin11Wallpaper) {
    IconEngine.loadWin11Wallpaper(() => rebuildWallpaper());
  }
  applyI18n();
  requestAnimationFrame(tick);
})();

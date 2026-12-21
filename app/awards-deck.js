/* 🏅 시상식 PPT 자동 생성기 (판 X989 · 브라우저) — 쓰는 곳 awards.html · 점검 scripts/check-awards.js
   ★ 디자인(테마 다섯 · 바탕 · 이름판 · 영상 장면)은 이 파일 하나에만 있습니다 — 갈 때 여기만 고치면 됩니다 (5번).
   - 사람만 넣으면 표지 · 목차 · 공지 · 3W · 클럽(등급별) · 사업단 리뷰 · MVP(소개 영상 → 발표) · 마무리 까지 한 벌로 만든다.
   - 기본은 ★ APEX (판 X983 · 사장님 디자인 2026-12-16 「디자인도 비슷하게 전체 재구성해줘」) — 사장님이 보내신 PPT 의 바탕·로고를
     awards-art/ 에 두고 장마다 무대를 고른다: 표지 금빛 반짝임 · 가장 높은 등급 금빛 실크(은빛 글) · 가운데 등급 검은 커튼+금빛 종이가루(금빛 글)
     · 낮은 등급 남색 실크+위 조명(은빛 글) · MVP 남색 실크 + 사람 · 위 가운데 APEX · 왼쪽 아래 AAA.
   - 그 밖의 테마 다섯 벌도 그대로 고를 수 있다.
   - 이름·소속은 명조 금속으로 새긴 그림 (판 X993) — 이름은 대체 글 · 발표자 메모에 그대로 남는다.
   - 사진·명단은 이 기기 안에서만 쓴다 (서버로 안 감).
   - 클릭 애니메이션 없음 — 효과는 모두 <b>장이 열리면 저절로</b> 돈다 (판 X1042: 오프닝 · 등급 입장 · 마무리 불꽃 영상,
     제목이 다가오고 이름이 하나씩 떠오르기, 프레스티지 · 커튼 · 번쩍 장 넘김). 발표자는 누르기만 하면 된다. */
(function (G) {
  'use strict';
  var PW = 1920, PH = 1080;          // 그림 바탕 크기 (16:9)
  var SW = 13.333, SH = 7.5;          // 슬라이드 크기 (인치)
  var PX = SW / PW;                   // 1px → 인치
  var KFONT = '맑은 고딕';            // 고칠 수 있는 글 (윈도 기본 · 맥은 비슷한 고딕으로 대신)
  var GRAD_NAME = 'C0FFE1', GRAD_SOFT = 'C0FFE2';   // 금빛 그라데이션으로 바꿀 표식 색

  /* ───────────── 테마 다섯 벌 ───────────── */
  var APEX_SILVER = [['#ffffff', 0], ['#f4f4f4', 0.28], ['#a3a3a3', 0.5], ['#dedede', 0.62], ['#ffffff', 0.8], ['#8e8e8e', 1]];
  var APEX_GOLD = [['#fff6d2', 0], ['#f7d77e', 0.32], ['#d9a640', 0.58], ['#f3cb6c', 0.8], ['#a9741f', 1]];
  var THEMES = {
    apex: {
      key: 'apex', apex: true, label: 'APEX', desc: '금빛 실크 · 검은 커튼 · 남색 무대 — 사장님 디자인',
      dark: true, base: ['#04060c', '#0a1020', '#151b30'],
      metal: APEX_SILVER, coverMetal: APEX_GOLD,
      nameGrad: ['FFFFFF', 'E6E8EC', 'A8AEB8', 'F5F6F8'], softGrad: ['E9ECF1', 'C6CCD6', 'A2AAB6', 'DDE1E8'],
      sub: 'C9CED8', ink: 'EEF1F6', accent: '#dfe3ea', glow: 'rgba(255,232,190,', beam: 'rgba(232,238,255,',
      plate: { fill: 'rgba(6,8,16,0.62)', edge: 'silver', inner: 'rgba(220,226,236,0.22)' },
      tableHead: '1B2238', tableRow: '0D1222', tableLine: '4A5675'
    },
    noir: {
      key: 'noir', label: '블랙 골드', desc: '검은 무대 · 아르데코 금빛 · 영화제 레드카펫',
      dark: true, base: ['#000000', '#0c0a07', '#17120a'],
      metal: [['#fff7dc', 0], ['#f1d68c', 0.22], ['#c99a3e', 0.48], ['#7d5718', 0.52], ['#d9b45e', 0.78], ['#fff1c2', 1]],
      nameGrad: ['FFF4CF', 'E6C376', 'A97C2D', 'F3DB92'], softGrad: ['E9D7A6', 'C7AA6A', 'A88B4E', 'DCC48A'],
      sub: 'CBB68A', ink: 'F3E6C2', accent: '#d4af5a', glow: 'rgba(255,214,130,', beam: 'rgba(255,226,160,',
      plate: { fill: 'rgba(14,11,6,0.9)', edge: 'gold', inner: 'rgba(212,175,90,0.35)' },
      tableHead: '2A2113', tableRow: '15110B', tableLine: '6E5A30'
    },
    sapphire: {
      key: 'sapphire', label: '사파이어 플래티넘', desc: '깊은 남색 · 별빛 · 백금빛 무대 조명',
      dark: true, base: ['#020716', '#06143a', '#0d2a6b'],
      metal: [['#ffffff', 0], ['#e6ebf2', 0.22], ['#a9b3c2', 0.48], ['#5f6978', 0.52], ['#c8d0dc', 0.78], ['#ffffff', 1]],
      nameGrad: ['FFFFFF', 'DCE3EE', '9AA7BA', 'F1F5FA'], softGrad: ['D6E4F7', 'A9C1E2', '8AA3C8', 'C6D7EE'],
      sub: 'A8C2E8', ink: 'EEF4FF', accent: '#9fcbff', glow: 'rgba(150,200,255,', beam: 'rgba(190,220,255,',
      plate: { fill: 'rgba(255,255,255,0.07)', edge: 'silver', inner: 'rgba(170,200,240,0.35)' },
      tableHead: '17306A', tableRow: '0A1A40', tableLine: '4C6BA8'
    },
    burgundy: {
      key: 'burgundy', label: '와인 벨벳', desc: '붉은 벨벳 커튼 · 샴페인 골드 · 극장 무대',
      dark: true, base: ['#140205', '#33060d', '#5a0f1b'],
      metal: [['#fff3dc', 0], ['#f3d7a1', 0.22], ['#c79a55', 0.48], ['#7a5424', 0.52], ['#e0bd7c', 0.78], ['#fff0d0', 1]],
      nameGrad: ['FFF1D6', 'EBCB8E', 'B88A45', 'F6DDA9'], softGrad: ['EBD3B0', 'CBA77A', 'AD8656', 'DFC197'],
      sub: 'E3C29C', ink: 'FBEBD3', accent: '#e8c07a', glow: 'rgba(255,200,150,', beam: 'rgba(255,225,180,',
      plate: { fill: 'rgba(40,4,10,0.88)', edge: 'gold', inner: 'rgba(232,192,122,0.35)' },
      tableHead: '4A0D16', tableRow: '24050A', tableLine: '8A5A3A'
    },
    ivory: {
      key: 'ivory', label: '아이보리 펄', desc: '밝은 진주빛 · 금박 · 낮의 갈라',
      dark: false, base: ['#ffffff', '#fbf8f2', '#f1e9d8'],
      metal: [['#f6e3a8', 0], ['#d9b45e', 0.25], ['#a87a26', 0.48], ['#6e4c12', 0.53], ['#b9902f', 0.78], ['#e9cf86', 1]],
      nameGrad: ['B98C2F', '8A6119', '5E400B', 'A47A26'], softGrad: ['8C7556', '6E5A40', '5A4934', '7E6A4E'],
      sub: '7C6A4E', ink: '3B2E1C', accent: '#b8892f', glow: 'rgba(230,190,110,', beam: 'rgba(255,240,205,',
      plate: { fill: 'rgba(255,255,255,0.96)', edge: 'gold', inner: 'rgba(184,137,47,0.30)' },
      tableHead: 'EFE3C8', tableRow: 'FFFFFF', tableLine: 'C9AE72'
    },
    emerald: {
      key: 'emerald', label: '에메랄드 크라운', desc: '짙은 에메랄드 · 월계관 · 왕관 문양',
      dark: true, base: ['#010d08', '#032a1d', '#07513a'],
      metal: [['#fff8dc', 0], ['#f0d98e', 0.22], ['#c8a046', 0.48], ['#7b5a1b', 0.52], ['#dcbc67', 0.78], ['#fff2c4', 1]],
      nameGrad: ['FFF5D3', 'E8CB80', 'AD8433', 'F4DE98'], softGrad: ['D9E8D6', 'B5CDB2', '95B092', 'C9DCC5'],
      sub: 'BFD8C6', ink: 'F1F5E8', accent: '#d8b85e', glow: 'rgba(240,215,140,', beam: 'rgba(230,240,200,',
      plate: { fill: 'rgba(2,30,21,0.9)', edge: 'gold', inner: 'rgba(216,184,94,0.35)' },
      tableHead: '0B3D2C', tableRow: '04241A', tableLine: '5E7F52'
    }
  };
  var THEME_KEYS = ['apex', 'noir', 'sapphire', 'burgundy', 'ivory', 'emerald'];

  /* ───────────── APEX 무대 그림 (사장님 PPT 에서 꺼낸 바탕 · 로고) ───────────── */
  var ART = {}, ART_FILES = { gold: 'gold.jpg', curtain: 'curtain.jpg', sparkle: 'sparkle.jpg', black: 'black.jpg', navy: 'navy.jpg', navySoft: 'navy-soft.jpg', spot: 'spot.png', aaa: 'aaa-logo.png', ontop: 'ontop-logo.png' }   /* ONTOP 로고 — 위 가운데 (판 X1029 · 사장님 「이게 온탑로고야. 프로그램에도 자동으로 넣어줘」) */   /* APEX 로고는 뺐다 (판 X995 · 사장님 「에이팩스 로고 빼줘」) */, artP = null;
  function loadArt(base) {   // 페이지를 열 때 한 번 — 만드는 동안에는 새로 안 부른다
    if (artP) return artP;
    base = base || 'awards-art/';
    artP = Promise.all(Object.keys(ART_FILES).map(function (k) { return loadImg(base + ART_FILES[k]).then(function (im) { if (im) ART[k] = im; }); }))
      .then(function () { return Object.keys(ART_FILES).filter(function (k) { return !ART[k]; }); });
    return artP;
  }
  /* 등급 차례(낮은 것 0 → 높은 것) → 무대 — 사장님 그림 그대로: 맨 위 ROYAL 금빛 실크 · 맨 아래 NOBLESSE 남색 · 그 사이 PRIMEAR 검은 커튼 */
  function tierScene(ti, n) { return ti === n - 1 ? 'gold' : ti === 0 ? 'navySpot' : 'curtain'; }
  function sceneMetal(T, scene) { return T.apex && /^(curtain|sparkle|black)$/.test(scene || '') ? APEX_GOLD : T.metal; }
  function tierWord(t) { var w = s(t).replace(/\s*(CLUB|클럽)\s*$/i, ''); return w || s(t); }

  /* ───────────── 캔버스 도구 ───────────── */
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function rnd(seed) { var s = seed || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function metalGrad(ctx, x0, y0, x1, y1, stops) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(function (s) { g.addColorStop(s[1], s[0]); });
    return g;
  }
  function edgeStops(T, kind) {
    if (kind === 'silver') return THEMES.sapphire.metal;
    return T.metal;
  }
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function trim(c, pad) {
    var ctx = c.getContext('2d'), d = ctx.getImageData(0, 0, c.width, c.height).data, x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
    for (var y = 0; y < c.height; y += 2) for (var x = 0; x < c.width; x += 2) {
      if (d[(y * c.width + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    if (x1 < x0) return c;
    pad = pad || 6; x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(c.width, x1 + pad); y1 = Math.min(c.height, y1 + pad);
    var o = cv(x1 - x0, y1 - y0); o.getContext('2d').drawImage(c, x0, y0, x1 - x0, y1 - y0, 0, 0, x1 - x0, y1 - y0); return o;
  }

  /* 금속 글씨 — 그림자 · 금박 · 윗빛 · 가는 테두리 */
  function metalText(text, o) {
    o = o || {};
    var size = o.size || 160, font = (o.weight || 900) + ' ' + size + 'px ' + (o.font || '"Cinzel", "Noto Serif KR", serif');
    var track = o.track || 0;
    var m = cv(10, 10).getContext('2d'); m.font = font;
    var chars = Array.from(text), widths = chars.map(function (ch) { return m.measureText(ch).width; });
    var tw = widths.reduce(function (a, b) { return a + b; }, 0) + track * size * (chars.length - 1);
    var c = cv(Math.ceil(tw + size * 0.8), Math.ceil(size * 1.9)), ctx = c.getContext('2d');
    ctx.font = font; ctx.textBaseline = 'alphabetic';
    var bx = size * 0.4, by = size * 1.3;
    function draw(fill, dx, dy) {
      var x = bx + (dx || 0);
      chars.forEach(function (ch, i) { ctx.fillStyle = fill; ctx.fillText(ch, x, by + (dy || 0)); x += widths[i] + track * size; });
    }
    function stroke(st, lw) {
      var x = bx; ctx.lineWidth = lw; ctx.strokeStyle = st; ctx.lineJoin = 'round';
      chars.forEach(function (ch, i) { ctx.strokeText(ch, x, by); x += widths[i] + track * size; });
    }
    var T = o.theme;
    if (o.shadow !== false) {
      ctx.save(); ctx.shadowColor = T && !T.dark ? 'rgba(90,60,10,0.35)' : 'rgba(0,0,0,0.85)'; ctx.shadowBlur = size * 0.12; ctx.shadowOffsetY = size * 0.05;
      draw('rgba(0,0,0,0.9)'); ctx.restore();
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.save(); ctx.shadowColor = T && !T.dark ? 'rgba(90,60,10,0.35)' : 'rgba(0,0,0,0.85)'; ctx.shadowBlur = size * 0.12; ctx.shadowOffsetY = size * 0.05;
      draw('#000'); ctx.restore();
    }
    draw(metalGrad(ctx, 0, by - size * 0.95, 0, by + size * 0.12, o.stops || (T ? T.metal : THEMES.noir.metal)), 0, 0);
    // 두께: 아래쪽 어두운 금 한 겹
    ctx.globalCompositeOperation = 'destination-over'; draw(o.depth || (T && !T.dark ? '#5a3d0c' : '#3a2708'), 0, size * 0.035);
    ctx.globalCompositeOperation = 'source-over';
    stroke(o.edge || 'rgba(255,248,220,0.55)', Math.max(1, size * 0.008));
    // 윗빛
    ctx.save(); ctx.globalCompositeOperation = 'source-atop';
    var hg = ctx.createLinearGradient(0, by - size * 0.95, 0, by - size * 0.35); hg.addColorStop(0, 'rgba(255,255,255,0.55)'); hg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = hg; ctx.fillRect(0, 0, c.width, by - size * 0.35);
    if (o.sheen !== false) { // 비스듬한 광택 한 줄기
      var sx = c.width * (o.sheenAt || 0.32), sg = ctx.createLinearGradient(sx - size * 0.6, 0, sx + size * 0.6, c.height);
      sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,0.5)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sg; ctx.fillRect(0, 0, c.width, c.height);
    }
    ctx.restore();
    return trim(c, Math.ceil(size * 0.15));
  }
  function plainText(text, o) {
    var size = o.size || 40, font = (o.weight || 500) + ' ' + size + 'px ' + (o.font || '"Cinzel", serif');
    var m = cv(10, 10).getContext('2d'); m.font = font;
    var chars = Array.from(text), widths = chars.map(function (ch) { return m.measureText(ch).width; }), track = (o.track || 0) * size;
    var tw = widths.reduce(function (a, b) { return a + b; }, 0) + track * (chars.length - 1);
    var c = cv(Math.ceil(tw + size), Math.ceil(size * 1.6)), ctx = c.getContext('2d'); ctx.font = font; ctx.fillStyle = o.color || '#fff';
    var x = size * 0.5; chars.forEach(function (ch, i) { ctx.fillText(ch, x, size * 1.15); x += widths[i] + track; });
    return trim(c, 4);
  }

  /* ───── 무늬 ───── */
  function vignette(ctx, w, h, a) {
    var g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.25, w / 2, h / 2, Math.max(w, h) * 0.75);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,' + a + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }
  function glow(ctx, x, y, r, col, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col + a + ')'); g.addColorStop(1, col + '0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function beams(ctx, w, h, T, n, a, fromY, spread) {
    ctx.save(); ctx.globalCompositeOperation = T.dark ? 'lighter' : 'source-over';
    for (var i = 0; i < n; i++) {
      var t = n === 1 ? 0.5 : i / (n - 1), ox = w * (0.1 + 0.8 * t), tx = w / 2 + (t - 0.5) * w * (spread || 0.35);
      var g = ctx.createLinearGradient(ox, fromY, tx, h * 0.75); g.addColorStop(0, T.beam + a + ')'); g.addColorStop(1, T.beam + '0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ox - 8, fromY); ctx.lineTo(ox + 8, fromY); ctx.lineTo(tx + 150, h * 0.8); ctx.lineTo(tx - 150, h * 0.8); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  function dust(ctx, w, h, T, n, seed, maxR) {
    var r = rnd(seed); ctx.save(); ctx.globalCompositeOperation = T.dark ? 'lighter' : 'source-over';
    for (var i = 0; i < n; i++) {
      var x = r() * w, y = r() * h, s = 0.6 + r() * (maxR || 2.4), a = 0.15 + r() * 0.6;
      glow(ctx, x, y, s * 4, T.glow, a * 0.35);
      ctx.fillStyle = T.glow + a + ')'; ctx.beginPath(); ctx.arc(x, y, s * 0.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function bokeh(ctx, w, h, T, n, seed) {
    var r = rnd(seed); ctx.save();
    for (var i = 0; i < n; i++) { var x = r() * w, y = r() * h * 0.7, s = 20 + r() * 70; glow(ctx, x, y, s, T.glow, 0.10 + r() * 0.12); }
    ctx.restore();
  }
  function starfield(ctx, w, h, seed) {
    var r = rnd(seed); for (var i = 0; i < 420; i++) {
      var x = r() * w, y = r() * h, s = r() * 1.6, a = 0.2 + r() * 0.8; ctx.fillStyle = 'rgba(220,235,255,' + a + ')'; ctx.fillRect(x, y, s, s);
    }
  }
  function decoFan(ctx, w, h, T, cy, a) {   // 아르데코 부채살
    ctx.save(); ctx.strokeStyle = metalGrad(ctx, 0, cy - h, 0, cy, T.metal); ctx.globalAlpha = a; ctx.lineWidth = 1.4;
    for (var i = 0; i <= 36; i++) { var ang = Math.PI + (i / 36) * Math.PI; ctx.beginPath(); ctx.moveTo(w / 2, cy); ctx.lineTo(w / 2 + Math.cos(ang) * w, cy + Math.sin(ang) * w); ctx.stroke(); }
    for (var k = 1; k <= 4; k++) { ctx.beginPath(); ctx.arc(w / 2, cy, 120 * k + 60, Math.PI, 0); ctx.stroke(); }
    ctx.restore();
  }
  function frame(ctx, w, h, T, inset, corner) {  // 두 겹 테두리 + 모서리 장식
    ctx.save(); var g = metalGrad(ctx, 0, 0, w, h, T.metal); ctx.strokeStyle = g;
    ctx.lineWidth = 3; ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);
    ctx.lineWidth = 1; ctx.strokeRect(inset + 12, inset + 12, w - inset * 2 - 24, h - inset * 2 - 24);
    if (corner) {
      [[inset, inset, 1, 1], [w - inset, inset, -1, 1], [inset, h - inset, 1, -1], [w - inset, h - inset, -1, -1]].forEach(function (p) {
        ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(p[2], p[3]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, 70); ctx.lineTo(0, 0); ctx.lineTo(70, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(24, 24); ctx.lineTo(46, 24); ctx.lineTo(24, 46); ctx.closePath(); ctx.fillStyle = g; ctx.fill();
        ctx.restore();
      });
    }
    ctx.restore();
  }
  function curtains(ctx, w, h, open) {        // 붉은 벨벳 커튼
    function side(x0, x1, flip) {
      var folds = 9, fw = (x1 - x0) / folds;
      for (var i = 0; i < folds; i++) {
        var x = x0 + i * fw, g = ctx.createLinearGradient(x, 0, x + fw, 0);
        g.addColorStop(0, '#2a0206'); g.addColorStop(0.35, '#8e1224'); g.addColorStop(0.55, '#c22a3c'); g.addColorStop(0.75, '#6d0b19'); g.addColorStop(1, '#2a0206');
        ctx.fillStyle = g; ctx.beginPath();
        var sway = flip ? -1 : 1, bot = 40 * Math.sin(i * 1.3);
        ctx.moveTo(x, 0); ctx.lineTo(x + fw, 0);
        ctx.quadraticCurveTo(x + fw + sway * 10, h * 0.5, x + fw + sway * (i / folds) * 60, h + bot);
        ctx.lineTo(x + sway * (i / folds) * 60, h + bot); ctx.quadraticCurveTo(x - sway * 10, h * 0.5, x, 0); ctx.fill();
      }
    }
    var cwid = w * (open || 0.16);
    side(-20, cwid, false); ctx.save(); ctx.translate(w, 0); ctx.scale(-1, 1); side(-20, cwid, false); ctx.restore();
    // 위 장막(밸런스)
    var vg = ctx.createLinearGradient(0, 0, 0, 120); vg.addColorStop(0, '#3d0510'); vg.addColorStop(0.7, '#9b1527'); vg.addColorStop(1, '#4a0610');
    ctx.fillStyle = vg; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(w, 90);
    for (var i = 12; i >= 0; i--) { var x = (i / 12) * w; ctx.quadraticCurveTo(x + w / 24, 140, x, 90); }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(232,192,122,0.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 96); ctx.lineTo(w, 96); ctx.stroke();
  }
  function diamonds(ctx, w, h, col, a) {
    ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = a; ctx.lineWidth = 1;
    for (var x = -h; x < w + h; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + h, 0); ctx.lineTo(x, h); ctx.stroke(); }
    ctx.restore();
  }
  function laurel(ctx, cx, cy, R, T, a) {      // 월계관 — 가지 따라 잎이 바깥·안쪽으로
    ctx.save(); ctx.globalAlpha = a == null ? 1 : a;
    var t0 = Math.PI * 0.6, t1 = Math.PI * 1.36, N = 12;
    [1, -1].forEach(function (sx) {
      ctx.save(); ctx.translate(cx, cy); ctx.scale(sx, 1);
      var g = metalGrad(ctx, 0, -R, 0, R, T.metal);
      ctx.strokeStyle = g; ctx.lineWidth = Math.max(2, R * 0.022); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, R, t0, t1, false); ctx.stroke();
      for (var i = 0; i < N; i++) {
        var t = t0 + (i + 0.5) * (t1 - t0) / N, x = -Math.cos(Math.PI - t) * R, y = Math.sin(t) * R;
        x = Math.cos(t) * R; y = Math.sin(t) * R;
        var tx = -Math.sin(t), ty = Math.cos(t), dir = Math.atan2(ty, tx);     // 각도가 커지는 쪽 = 위로
        var L = R * (0.24 - 0.07 * i / N);
        [-0.62, 0.62].forEach(function (off) {
          ctx.save(); ctx.translate(x, y); ctx.rotate(dir + off);
          var lg = ctx.createLinearGradient(0, -L * 0.2, 0, L * 0.2);
          lg.addColorStop(0, T.metal[1][0]); lg.addColorStop(0.5, T.metal[2][0]); lg.addColorStop(1, T.metal[3][0]);
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(L * 0.5, -L * 0.24, L, 0); ctx.quadraticCurveTo(L * 0.5, L * 0.24, 0, 0); ctx.closePath();
          ctx.fillStyle = lg; ctx.fill();
          ctx.strokeStyle = T.metal[0][0]; ctx.globalAlpha *= 0.6; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L * 0.08, 0); ctx.lineTo(L * 0.85, 0); ctx.stroke();
          ctx.restore();
        });
      }
      // 맨 위 잎 하나
      var te = t1, ex = Math.cos(te) * R, ey = Math.sin(te) * R, d2 = Math.atan2(Math.cos(te), -Math.sin(te)), L2 = R * 0.16;
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(d2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(L2 * 0.5, -L2 * 0.26, L2, 0); ctx.quadraticCurveTo(L2 * 0.5, L2 * 0.26, 0, 0); ctx.fillStyle = T.metal[2][0]; ctx.fill(); ctx.restore();
      ctx.restore();
    });
    // 아래 리본 매듭
    ctx.fillStyle = metalGrad(ctx, cx - 30, cy + R - 20, cx + 30, cy + R + 20, T.metal);
    ctx.beginPath(); ctx.ellipse(cx, cy + R * 0.97, R * 0.045, R * 0.035, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  function medal(ctx, cx, cy, r, T) {           // 별 메달 (사진 없을 때)
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    ctx.fillStyle = metalGrad(ctx, cx - r, cy - r, cx + r, cy + r, T.metal); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = T.dark ? T.base[1] : '#fffaf0'; ctx.beginPath(); ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = metalGrad(ctx, cx - r, cy - r, cx + r, cy + r, T.metal); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = metalGrad(ctx, cx, cy - r * 0.55, cx, cy + r * 0.55, T.metal); ctx.beginPath();
    for (var i = 0; i < 10; i++) { var rr2 = i % 2 ? r * 0.24 : r * 0.56, ang = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(cx + Math.cos(ang) * rr2, cy + Math.sin(ang) * rr2); }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function crown(ctx, cx, cy, s, T) {
    ctx.save(); ctx.translate(cx, cy); var g = metalGrad(ctx, 0, -s, 0, s * 0.4, T.metal); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-s, s * 0.3); ctx.lineTo(-s * 1.05, -s * 0.55); ctx.lineTo(-s * 0.5, -s * 0.05); ctx.lineTo(0, -s * 0.8);
    ctx.lineTo(s * 0.5, -s * 0.05); ctx.lineTo(s * 1.05, -s * 0.55); ctx.lineTo(s, s * 0.3); ctx.closePath(); ctx.fill();
    ctx.fillRect(-s, s * 0.38, s * 2, s * 0.18);
    [[-1.05, -0.55], [0, -0.8], [1.05, -0.55]].forEach(function (p) { ctx.beginPath(); ctx.arc(p[0] * s, p[1] * s - s * 0.1, s * 0.12, 0, Math.PI * 2); ctx.fill(); });
    ctx.restore();
  }
  function star4(ctx, x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0); ctx.quadraticCurveTo(0, 0, 0, s); ctx.quadraticCurveTo(0, 0, -s, 0); ctx.quadraticCurveTo(0, 0, 0, -s); ctx.fill(); ctx.restore();
  }
  function divider(ctx, cx, y, half, T) {   // 가운데 다이아 + 양쪽 금선
    ctx.save(); var g = ctx.createLinearGradient(cx - half, 0, cx + half, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, T.accent); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - half, y); ctx.lineTo(cx + half, y); ctx.stroke();
    star4(ctx, cx, y, 14, T.accent); ctx.restore();
  }
  function stage(ctx, w, h, T, y) {            // 무대 바닥의 빛 웅덩이
    ctx.save(); ctx.translate(w / 2, y); ctx.scale(1, 0.16);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.32); g.addColorStop(0, T.glow + (T.dark ? 0.55 : 0.4) + ')'); g.addColorStop(1, T.glow + '0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, w * 0.32, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }

  /* 테마 바탕 — kind: cover · divider · roster · spot · mvp · table · plain · video */
  function background(T, kind, seed, scene) {
    if (T.apex) return apexScene(T, scene || APEX_KIND[kind] || 'black', kind, seed);
    var c = cv(PW, PH), ctx = c.getContext('2d'), w = PW, h = PH;
    var g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, T.base[0]); g.addColorStop(0.55, T.base[1]); g.addColorStop(1, T.base[2]);
    if (T.key === 'ivory') { g = ctx.createRadialGradient(w / 2, h * 0.35, 50, w / 2, h / 2, w * 0.75); g.addColorStop(0, '#ffffff'); g.addColorStop(0.6, T.base[1]); g.addColorStop(1, T.base[2]); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    var big = kind === 'cover' || kind === 'divider' || kind === 'mvp' || kind === 'spot';
    if (T.key === 'noir') {
      decoFan(ctx, w, h, T, h + 40, big ? 0.22 : 0.09);
      if (big) beams(ctx, w, h, T, 4, 0.16, -20, 0.5);
      glow(ctx, w / 2, h * 0.42, w * 0.38, T.glow, big ? 0.16 : 0.07);
      dust(ctx, w, h, T, big ? 160 : 60, seed || 3);
      frame(ctx, w, h, T, 36, true);
      vignette(ctx, w, h, 0.75);
    } else if (T.key === 'sapphire') {
      starfield(ctx, w, h, seed || 5);
      glow(ctx, w / 2, -h * 0.1, w * 0.6, T.glow, big ? 0.28 : 0.14);
      if (big) beams(ctx, w, h, T, 5, 0.12, -30, 0.7);
      ctx.save(); ctx.strokeStyle = 'rgba(170,205,255,0.18)'; ctx.lineWidth = 1.5;   // 궤도 고리
      for (var k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(w / 2, h * 1.05, w * (0.42 + k * 0.12), h * (0.26 + k * 0.07), 0, Math.PI, 0); ctx.stroke(); }
      ctx.restore();
      if (big) stage(ctx, w, h, T, h * 0.9);
      vignette(ctx, w, h, 0.55);
    } else if (T.key === 'burgundy') {
      glow(ctx, w / 2, h * 0.5, w * 0.45, T.glow, big ? 0.2 : 0.1);
      if (big) { beams(ctx, w, h, T, 2, 0.2, -10, 0.1); stage(ctx, w, h, T, h * 0.92); }
      dust(ctx, w, h, T, big ? 90 : 40, seed || 9, 1.8);
      curtains(ctx, w, h, big ? 0.17 : 0.09);
      vignette(ctx, w, h, 0.6);
    } else if (T.key === 'ivory') {
      bokeh(ctx, w, h, T, big ? 26 : 12, seed || 11);
      ctx.save(); ctx.globalAlpha = 0.5; frame(ctx, w, h, T, 48, false); ctx.restore();
      // 금박 붓자국 두 줄 (모서리)
      [[0, h], [w, 0]].forEach(function (p, i) {
        ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(i ? Math.PI * 0.82 : -Math.PI * 0.18);
        var gg = metalGrad(ctx, 0, -40, 0, 40, T.metal); ctx.fillStyle = gg; ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.ellipse(0, 0, big ? 520 : 360, big ? 26 : 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      });
      dust(ctx, w, h, T, big ? 80 : 30, seed || 13, 1.6);
    } else if (T.key === 'emerald') {
      diamonds(ctx, w, h, 'rgba(216,184,94,1)', 0.06);
      glow(ctx, w / 2, h * 0.45, w * 0.45, T.glow, big ? 0.14 : 0.06);
      if (big) laurel(ctx, w / 2, h * 0.5, h * 0.46, T, 0.22);
      dust(ctx, w, h, T, big ? 90 : 30, seed || 17, 1.8);
      frame(ctx, w, h, T, 40, false);
      vignette(ctx, w, h, 0.6);
    }
    return c;
  }

  var APEX_KIND = { cover: 'sparkle', divider: 'sparkle', roster: 'navySpot', spot: 'person', mvp: 'person', table: 'black', plain: 'black', video: 'navySoft' };
  function coverImg(ctx, im, w, h) { var sc = Math.max(w / im.width, h / im.height), iw = im.width * sc, ih = im.height * sc; ctx.drawImage(im, (w - iw) / 2, (h - ih) / 2, iw, ih); }
  function confetti(ctx, w, h, n, seed, a) {   // 금빛 종이가루 — 위쪽 · 조명 안에 더 많이
    var r = rnd(seed); ctx.save();
    for (var i = 0; i < n; i++) {
      var y = Math.pow(r(), 1.7) * h, x = w / 2 + (r() - 0.5) * w * (0.35 + 0.75 * y / h + r() * 0.4), sz = 3 + r() * 9, rot = r() * Math.PI;
      var g = ctx.createLinearGradient(-sz, 0, sz, 0); g.addColorStop(0, '#fff1b8'); g.addColorStop(0.5, '#e2b04e'); g.addColorStop(1, '#9a6a1c');
      ctx.globalAlpha = (a || 1) * (0.35 + r() * 0.65) * (1 - 0.55 * y / h);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, 0.35 + r() * 0.65); ctx.fillStyle = g; ctx.fillRect(-sz / 2, -sz / 3, sz, sz * 0.66); ctx.restore();
    }
    ctx.restore();
  }
  function topBeam(ctx, w, h, col, a, spread) {   // 위 가운데에서 내려오는 조명 기둥
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    var g = ctx.createLinearGradient(0, 0, 0, h * 0.95); g.addColorStop(0, col + a + ')'); g.addColorStop(0.55, col + (a * 0.35) + ')'); g.addColorStop(1, col + '0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(w / 2 - 70, -10); ctx.lineTo(w / 2 + 70, -10); ctx.lineTo(w / 2 + w * (spread || 0.2), h); ctx.lineTo(w / 2 - w * (spread || 0.2), h); ctx.closePath(); ctx.fill();
    glow(ctx, w / 2, 0, 360, col, a * 0.9);
    ctx.restore();
  }
  function ontopLogo(w) {   // 금빛 ONTOP 로고 — 너비 w 에 맞춘 캔버스 (금빛 실크 위에서도 묻히지 않게 그림자를 깐다)
    if (!ART.ontop) return null;
    var lh = Math.round(ART.ontop.height * w / ART.ontop.width), pad = 24, c = cv(w + pad * 2, lh + pad * 2), x = c.getContext('2d');
    x.shadowColor = 'rgba(0,0,0,0.55)'; x.shadowBlur = 14; x.shadowOffsetY = 3;
    x.drawImage(ART.ontop, pad, pad, w, lh);
    return c;
  }
  function apexLogos(ctx, w, h, scene, busy) {
    var on = ontopLogo(busy ? 150 : 220);   // 명단 장은 제목이 위로 붙어 서므로 작게
    if (on) {
      if (scene === 'gold') {   // 금빛 실크 위 — 로고 뒤에 어두운 빛을 깔아 금이 금에 묻히지 않게 (테두리 선도 그 자리만 가라앉는다)
        var g = ctx.createRadialGradient(w / 2, 100, 10, w / 2, 100, 230); g.addColorStop(0, 'rgba(30,18,4,0.55)'); g.addColorStop(1, 'rgba(30,18,4,0)');
        ctx.save(); ctx.fillStyle = g; ctx.fillRect(w / 2 - 260, 0, 520, 260); ctx.restore();
      }
      ctx.drawImage(on, w / 2 - on.width / 2, busy ? 4 : 14);
    }
    if (ART.aaa) { var aw = 150, ah = ART.aaa.height * aw / ART.aaa.width; ctx.drawImage(ART.aaa, 135, h - 50 - ah, aw, ah); }
  }
  function apexScene(T, scene, kind, seed) {
    var c = cv(PW, PH), ctx = c.getContext('2d'), w = PW, h = PH, busy = kind === 'roster' || kind === 'table' || kind === 'plain';
    var base = scene === 'navySpot' || scene === 'navySoft' ? 'navySoft' : scene === 'person' ? 'navy' : scene;
    if (ART[base]) coverImg(ctx, ART[base], w, h);
    else { var g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, T.base[0]); g.addColorStop(0.55, T.base[1]); g.addColorStop(1, T.base[2]); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); }
    if (scene === 'gold') {
      ctx.save(); ctx.fillStyle = 'rgba(255,248,230,0.06)'; ctx.fillRect(75, 75, w - 150, h - 150);
      ctx.strokeStyle = 'rgba(255,250,235,0.22)'; ctx.lineWidth = 3; ctx.strokeRect(75, 75, w - 150, h - 150); ctx.restore();
      vignette(ctx, w, h, 0.32);
    } else if (scene === 'curtain') {
      topBeam(ctx, w, h, 'rgba(255,250,240,', busy ? 0.16 : 0.26, 0.17);
      confetti(ctx, w, h, busy ? 120 : 260, seed || 7, busy ? 0.6 : 1);
      vignette(ctx, w, h, 0.45);
    } else if (scene === 'navySpot') {
      topBeam(ctx, w, h, 'rgba(235,240,255,', busy ? 0.14 : 0.3, 0.12);
      vignette(ctx, w, h, 0.5);
    } else if (scene === 'navySoft') {
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(w / 2, h * 1.02); ctx.scale(1, 0.5);
      var bg = ctx.createRadialGradient(0, 0, 0, 0, 0, 420); bg.addColorStop(0, 'rgba(255,220,160,0.28)'); bg.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(0, 0, 420, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      vignette(ctx, w, h, 0.5);
    } else if (scene === 'person') {
      ctx.fillStyle = 'rgba(3,5,12,0.32)'; ctx.fillRect(0, 0, w, h);
      if (ART.spot) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.85; ctx.drawImage(ART.spot, w / 2 - 520, -40, 1040, 1040); ctx.restore(); }
      else topBeam(ctx, w, h, 'rgba(255,236,200,', 0.3, 0.18);
      vignette(ctx, w, h, 0.55);
    } else if (scene === 'black') {
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, w, h);
      if (!busy) topBeam(ctx, w, h, 'rgba(255,236,200,', 0.18, 0.15);
      vignette(ctx, w, h, 0.55);
    } else if (scene === 'sparkle') {
      vignette(ctx, w, h, 0.35);
    }
    if (busy && scene !== 'black') { ctx.fillStyle = scene === 'gold' ? 'rgba(20,12,2,0.10)' : 'rgba(0,0,0,0.22)'; ctx.fillRect(0, 0, w, h); }
    if (kind !== 'video') apexLogos(ctx, w, h, scene, busy);   // 영상은 위아래 영화 띠가 덮고 · 영상 위에는 ONTOP 로고가 따로 뜬다
    return c;
  }
  /* 사진 — 배경을 지운 PNG 면 무대에 선 모습, 아니면 가장자리를 녹인 사진 */
  function hasAlpha(im) {
    var c = cv(40, 40), x = c.getContext('2d'); x.drawImage(im, 0, 0, 40, 40);
    var d = x.getImageData(0, 0, 40, 40).data, n = 0; for (var i = 3; i < d.length; i += 4) if (d[i] < 20) n++;
    return n > 40 * 40 * 0.08;
  }
  function cutout(im) {   // 비어 있는 둘레를 잘라 낸 사람
    var c = cv(im.width, im.height), x = c.getContext('2d'); x.drawImage(im, 0, 0);
    return trim(c, 2);
  }
  function feather(im) {   // 4:5 로 잘라 가장자리를 무대에 녹인다
    var r = 4 / 5, sw = im.width, sh = im.height, cw = sw, ch = sw / r; if (ch > sh) { ch = sh; cw = sh * r; }
    var c = cv(800, 1000), x = c.getContext('2d'); x.drawImage(im, (sw - cw) / 2, 0, cw, ch, 0, 0, 800, 1000);
    x.globalCompositeOperation = 'destination-in';
    var g = x.createRadialGradient(400, 430, 190, 400, 450, 430); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(0.6, 'rgba(0,0,0,0.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 800, 1000);
    var b = x.createLinearGradient(0, 0, 0, 1000); b.addColorStop(0.68, 'rgba(0,0,0,1)'); b.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = b; x.fillRect(0, 0, 800, 1000);   // 판 전체에 — 일부만 칠하면 나머지가 지워진다
    return c;
  }
  function plate(ctx, x, y, w, h, T, big) {     // 이름판
    var r = Math.min(26, h * 0.22);
    ctx.save();
    ctx.shadowColor = T.dark ? 'rgba(0,0,0,0.7)' : 'rgba(120,90,30,0.22)'; ctx.shadowBlur = 28; ctx.shadowOffsetY = 10;
    rr(ctx, x, y, w, h, r); ctx.fillStyle = T.plate.fill; ctx.fill(); ctx.restore();
    ctx.save(); rr(ctx, x, y, w, h, r); ctx.lineWidth = big ? 4 : 3; ctx.strokeStyle = metalGrad(ctx, x, y, x + w, y + h, edgeStops(T, T.plate.edge)); ctx.stroke();
    rr(ctx, x + 9, y + 9, w - 18, h - 18, Math.max(4, r - 8)); ctx.lineWidth = 1; ctx.strokeStyle = T.plate.inner; ctx.stroke();
    // 위 가운데 작은 장식
    if (T.apex) { /* APEX — 장식 없이 은빛 실선만 */ }
    else if (T.key === 'emerald') crown(ctx, x + w / 2, y - 2, 14, T);
    else { ctx.fillStyle = metalGrad(ctx, x, y - 12, x, y + 12, T.metal); ctx.save(); ctx.translate(x + w / 2, y); ctx.rotate(Math.PI / 4); ctx.fillRect(-8, -8, 16, 16); ctx.restore(); }
    if (T.key === 'sapphire') { var hl = ctx.createLinearGradient(x, y, x, y + h * 0.5); hl.addColorStop(0, 'rgba(255,255,255,0.14)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); rr(ctx, x + 3, y + 3, w - 6, h * 0.5, r); ctx.fillStyle = hl; ctx.fill(); }
    ctx.restore();
  }
  function portrait(ctx, img, cx, cy, r, T) {   // 둥근 사진 + 금테
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.closePath(); ctx.clip();
    var s = Math.max((r * 2) / img.width, (r * 2) / img.height), iw = img.width * s, ih = img.height * s;
    ctx.drawImage(img, cx - iw / 2, cy - r - (ih - r * 2) * 0.12, iw, ih); ctx.restore();
    ctx.save(); ctx.lineWidth = Math.max(3, r * 0.06); ctx.strokeStyle = metalGrad(ctx, cx - r, cy - r, cx + r, cy + r, T.metal); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }
  function jpg(c, q) { return c.toDataURL('image/jpeg', q || 0.9); }
  function png(c) { return c.toDataURL('image/png'); }

  /* ───────────── 자료 다듬기 ───────────── */
  function s(v) { return v == null ? '' : String(v).trim(); }
  function kick(D) { return [D.year].concat([].slice.call(arguments, 1)).map(s).filter(Boolean).join('  '); }   // 2026  DECEMBER  ONTOP
  function evName(D) { return [s(D.brand), 'AWARDS'].filter(Boolean).join(' '); }        // ONTOP AWARDS (영문 이름이 없으면 AWARDS 만)
  function orgLine(p) { return [s(p.unit), s(p.branch)].filter(Boolean).join(' '); }
  function nameLine(p) { return [s(p.name), s(p.title)].filter(Boolean).join(' '); }
  function chunk(list, n) {
    if (list.length <= n) return [list];
    var pages = Math.ceil(list.length / n), per = Math.ceil(list.length / pages), out = [];
    for (var i = 0; i < list.length; i += per) out.push(list.slice(i, i + per));
    return out;
  }
  function gridFor(n) {
    if (n <= 1) return [1, 1]; if (n <= 2) return [2, 1]; if (n <= 3) return [3, 1]; if (n <= 4) return [2, 2];
    if (n <= 6) return [3, 2]; if (n <= 8) return [4, 2]; if (n <= 9) return [3, 3]; if (n <= 12) return [4, 3]; return [4, 4];
  }
  var MVP_SUB = { '최우수 지점': '올해, 가장 빛난 지점', 'CASE': '가장 빛난 한 건', '': '가장 빛난 한 사람' };
  function mvpSub(cat) {
    cat = s(cat); if (/지점/.test(cat)) return MVP_SUB['최우수 지점']; if (/CASE|케이스/i.test(cat)) return MVP_SUB.CASE; return MVP_SUB[''];
  }

  /* ───────────── 영화식 소개 영상 (캔버스 → MP4) ───────────── */
  var VW = 1280, VH = 720, VDUR = 12.5;
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }
  function seg(t, a, b) { return ease((t - a) / (b - a)); }
  function introFrame(ctx, t, T, o, cache) {
    var w = VW, h = VH;
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    ctx.fillStyle = T.dark ? '#000' : '#0a0806'; ctx.fillRect(0, 0, w, h);
    // 1) 바탕 천천히 밝아짐
    var bgA = seg(t, 1.0, 3.0) * (1 - 0.55 * seg(t, 9.0, 10.5));
    if (bgA > 0) { ctx.globalAlpha = bgA; ctx.drawImage(cache.bg, 0, 0, w, h); ctx.globalAlpha = 1; }
    // 2) 가로 빛줄기 (렌즈 플레어)
    flare(ctx, w, h, T, seg(t, 0.1, 0.9) * (1 - seg(t, 1.1, 1.7)));
    // 3) 서치라이트 — 양쪽에서 휘젓다가 가운데로 모임
    var bA = seg(t, 1.2, 2.4) * (1 - 0.3 * seg(t, 11.0, 12.5));
    if (bA > 0) sweepBeams(ctx, w, h, T, t, bA, seg(t, 8.8, 10.6));
    // 4) 떠오르는 금가루
    fallParts(ctx, t, T, cache.parts, seg(t, 0.8, 2.2));
    // 5) 작은 글 — 행사 이름
    var evA = seg(t, 1.6, 2.6) * (1 - seg(t, 3.6, 4.0));
    if (evA > 0) {
      ctx.globalAlpha = evA; var e1 = cache.ev, sc = 0.55 + 0.05 * seg(t, 1.6, 4.0);
      ctx.drawImage(e1, w / 2 - e1.width * sc / 2, h / 2 - e1.height * sc / 2, e1.width * sc, e1.height * sc); ctx.globalAlpha = 1;
    }
    // 6) 번쩍 + 부문 제목
    var flash = 0.7 * Math.max(0, 1 - Math.abs(t - 4.0) / 0.22);
    var tiA = seg(t, 3.95, 4.3) * (1 - seg(t, 9.2, 9.8));
    if (tiA > 0) {
      var tc = cache.title, z = 1.14 - 0.14 * seg(t, 4.0, 5.6) - 0.18 * seg(t, 6.4, 7.4), ty2 = h * 0.46 - h * 0.1 * seg(t, 6.4, 7.4);
      var tw = Math.min(w * 0.82, tc.width) * z, th = tc.height * (tw / tc.width);
      ctx.globalAlpha = tiA;
      var cr = seg(t, 4.6, 5.6); if (cr > 0) { var cw = cache.crown; ctx.globalAlpha = tiA * cr; ctx.drawImage(cw, w / 2 - cw.width / 2, ty2 - th / 2 - cw.height - 14 + 10 * (1 - cr)); ctx.globalAlpha = tiA; }
      var src = glint(cache, tc, seg(t, 4.5, 5.6));
      ctx.drawImage(src, w / 2 - tw / 2, ty2 - th / 2, tw, th);
      ctx.globalAlpha = 1;
    }
    // 7) 부제 — "가장 빛난 한 사람"
    var sbA = seg(t, 6.9, 7.7) * (1 - seg(t, 9.2, 9.8));
    if (sbA > 0) { var sb = cache.sub; ctx.globalAlpha = sbA; ctx.drawImage(sb, w / 2 - sb.width / 2, h * 0.62, sb.width, sb.height); ctx.globalAlpha = 1; }
    // 8) AND THE MVP GOES TO …
    var gA = seg(t, 9.9, 10.8);
    if (gA > 0) {
      var gt = cache.goes; ctx.globalAlpha = gA; var gw = Math.min(w * 0.78, gt.width), gh = gt.height * gw / gt.width;
      ctx.drawImage(gt, w / 2 - gw / 2, h * 0.44 - gh / 2, gw, gh);
      var dots = Math.min(3, Math.floor((t - 10.6) / 0.45) + 1);
      for (var d = 0; d < dots && t > 10.6; d++) { ctx.fillStyle = T.accent; ctx.beginPath(); ctx.arc(w / 2 - 30 + d * 30, h * 0.44 + gh / 2 + 34, 6, 0, Math.PI * 2); ctx.fill(); }
      stageGlow(ctx, w, h, T, gA);
      ctx.globalAlpha = 1;
    }
    if (flash > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,250,235,' + (flash * 0.85) + ')'; ctx.fillRect(0, 0, w, h); ctx.restore(); }
    // 끝 — 위아래 영화 띠
    var bar = h * 0.075 * seg(t, 0.0, 0.6); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, bar); ctx.fillRect(0, h - bar, w, bar);
  }
  function sweepBeams(ctx, w, h, T, t, bA, conv, n) {   // 서치라이트 — 양쪽에서 휘젓다가 conv(0→1) 만큼 가운데로 모인다 · n 줄 (없으면 넷)
    var list = [[0.08, 1], [0.3, -1], [0.7, 1], [0.92, -1]];
    if (n && n !== 4) { list = []; for (var k = 0; k < n; k++) list.push([0.05 + 0.9 * k / (n - 1), k % 2 ? -1 : 1]); }
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    list.forEach(function (b, i) {
      var ox = w * b[0], sweep = Math.sin(t * 0.9 + i * 1.7) * 0.32 * (1 - conv);
      var ang = -Math.PI / 2 + sweep + (w / 2 - ox) / w * 1.1 * conv * 0.9 + (b[1] * 0.12 * (1 - conv));
      var len = h * 1.5, tx = ox + Math.cos(ang) * len, ty = h + Math.sin(ang) * len, spread = 90 + 40 * (1 - conv);
      var g = ctx.createLinearGradient(ox, h, tx, ty); g.addColorStop(0, T.beam + (0.32 * bA) + ')'); g.addColorStop(1, T.beam + '0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(ox - 10, h + 10); ctx.lineTo(ox + 10, h + 10);
      ctx.lineTo(tx + Math.cos(ang + Math.PI / 2) * spread, ty + Math.sin(ang + Math.PI / 2) * spread);
      ctx.lineTo(tx - Math.cos(ang + Math.PI / 2) * spread, ty - Math.sin(ang + Math.PI / 2) * spread); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  }
  function glint(cache, src, f) {   // 광택 줄기 — 글자(그림) 안에서만 왼쪽→오른쪽으로 (f 0→1)
    if (!(f > 0 && f < 1)) return src;
    var tmp = cache.tmp; tmp.width = src.width; tmp.height = src.height; var tx = tmp.getContext('2d'); tx.drawImage(src, 0, 0);
    tx.globalCompositeOperation = 'source-atop'; var sx = src.width * f, bw = src.height * 0.6;
    var sg = tx.createLinearGradient(sx - bw, 0, sx + bw, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,0.75)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
    tx.fillStyle = sg; tx.fillRect(0, 0, src.width, src.height); return tmp;
  }
  function flare(ctx, w, h, T, fl) {   // 가로 빛줄기 (렌즈 플레어)
    if (!(fl > 0)) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; var lw = w * 0.5 * fl;
    var lg = ctx.createLinearGradient(w / 2 - lw, 0, w / 2 + lw, 0); lg.addColorStop(0, T.beam + '0)'); lg.addColorStop(0.5, T.beam + (0.9 * fl) + ')'); lg.addColorStop(1, T.beam + '0)');
    ctx.fillStyle = lg; ctx.fillRect(0, h / 2 - 2, w, 4); glow(ctx, w / 2, h / 2, 140 * fl, T.glow, 0.6 * fl); ctx.restore();
  }
  /* 금가루 — period 를 주면 그 초마다 꼭 같은 자리로 돌아온다 (되풀이 영상이 이음매 없이 돈다) */
  function goldParts(n, seed, period) {
    var r = rnd(seed), out = [], P = period || 0, TAU = Math.PI * 2;
    for (var i = 0; i < n; i++) out.push({ x: r() * VW, v: P ? (1 + Math.floor(r() * 2)) / P : 0.05 + r() * 0.1, o: r(), f: P ? TAU * (1 + Math.floor(r() * 3)) / P : 0.5 + r(), a: 0.25 + r() * 0.6, r: 0.8 + r() * 2.2, rot: r() * 6.3, sp: P ? TAU * (Math.floor(r() * 5) - 2) / P : (r() - 0.5) * 4 });
    return out;
  }
  function fallParts(ctx, t, T, parts, a0) {
    if (!(a0 > 0)) return;
    var w = VW, h = VH;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    if (T.apex) parts.forEach(function (p) {   // APEX — 금빛 종이가루가 내려온다
      var life = (t * p.v + p.o) % 1, y = -30 + life * (h + 60), x = p.x + Math.sin(t * p.f + p.o * 9) * 24, a = p.a * a0;
      if (a <= 0.01) return; ctx.save(); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(p.rot + t * p.sp); ctx.scale(1, Math.abs(Math.sin(t * p.f * 2 + p.o * 7)) * 0.8 + 0.2);
      ctx.fillStyle = p.r > 2 ? '#f3cf74' : '#c9963a'; ctx.fillRect(-p.r * 2, -p.r, p.r * 4, p.r * 2); ctx.restore();
    });
    else parts.forEach(function (p) {
      var life = (t * p.v + p.o) % 1, y = h - life * (h + 80), x = p.x + Math.sin(t * p.f + p.o * 9) * 18, a = Math.sin(life * Math.PI) * p.a * a0;
      if (a <= 0.01) return; glow(ctx, x, y, p.r * 5, T.glow, a * 0.4); ctx.fillStyle = T.glow + a + ')'; ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }
  function fitDraw(ctx, c, cx, cy, maxW, maxH, z, a) {   // 가운데 기준 · 칸에 맞춰 · z 배
    if (!(a > 0) || !c) return;
    var sc = Math.min(maxW / c.width, maxH / c.height) * (z || 1), w = c.width * sc, h = c.height * sc;
    ctx.globalAlpha = Math.min(1, a); ctx.drawImage(c, cx - w / 2, cy - h / 2, w, h); ctx.globalAlpha = 1;
  }
  function whiteFlash(ctx, w, h, f) { if (f > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,250,235,' + Math.min(1, f) + ')'; ctx.fillRect(0, 0, w, h); ctx.restore(); } }
  function filmBars(ctx, w, h, f) { if (f > 0) { var bar = h * 0.075 * f; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, bar); ctx.fillRect(0, h - bar, w, bar); } }
  function fadeBlack(ctx, w, h, f) { if (f > 0) { ctx.fillStyle = 'rgba(0,0,0,' + Math.min(1, f) + ')'; ctx.fillRect(0, 0, w, h); } }
  function burstParts(n, seed) { var r = rnd(seed), a = []; for (var i = 0; i < n; i++) a.push({ ang: r() * Math.PI * 2, sp: 0.35 + r() * 0.65, r: 1.2 + r() * 2.6, c: r() }); return a; }
  function drawBurst(ctx, cx, cy, parts, age, R, life) {   // 불꽃 한 송이 — 퍼지며 처지고 사라진다
    if (age < 0 || age > life) return;
    var k = age / life, e = 1 - Math.pow(1 - k, 3), e0 = 1 - Math.pow(1 - Math.max(0, k - 0.06), 3), fall = R * 0.45 * k * k, al = Math.pow(1 - k, 1.4);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
    if (k < 0.15) glow(ctx, cx, cy, R * 0.5, 'rgba(255,236,190,', 0.6 * (1 - k / 0.15));
    parts.forEach(function (p) {
      var col = p.c < 0.55 ? '255,206,110' : p.c < 0.85 ? '255,238,196' : '255,255,255';
      var d = R * p.sp * e, d0 = R * p.sp * e0, x = cx + Math.cos(p.ang) * d, y = cy + Math.sin(p.ang) * d + fall, x0 = cx + Math.cos(p.ang) * d0, y0 = cy + Math.sin(p.ang) * d0 + fall * 0.9;
      ctx.strokeStyle = 'rgba(' + col + ',' + (al * 0.85) + ')'; ctx.lineWidth = p.r * 1.25; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
      if (k > 0.5 && (p.c * 97 + age * 23) % 1 < 0.35) return;   // 끝물에 반짝반짝 꺼진다
      ctx.fillStyle = 'rgba(' + col + ',' + al + ')'; ctx.beginPath(); ctx.arc(x, y, p.r * 0.9, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }
  function godRays(ctx, w, h, cx, cy, T, a, t, n) {   // 가운데에서 천천히 도는 빛살
    if (!(a > 0)) return;
    var R = Math.sqrt(w * w + h * h);
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(cx, cy); ctx.rotate(t * 0.12);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, T.glow + (0.32 * a) + ')'); g.addColorStop(0.5, T.glow + (0.08 * a) + ')'); g.addColorStop(1, T.glow + '0)');
    ctx.fillStyle = g;
    for (var i = 0; i < n; i++) { var ang = i * Math.PI * 2 / n, sp = Math.PI / n * 0.42; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, ang - sp, ang + sp); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  function shockRing(ctx, cx, cy, age, R, life, a) {   // 「쿵」 할 때 퍼지는 빛 고리
    if (age < 0 || age > life) return;
    var k = age / life, r = R * (1 - Math.pow(1 - k, 2.5));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,236,190,' + (a * (1 - k)) + ')'; ctx.lineWidth = 2 + 18 * (1 - k);
    ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.55, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }
  function starsOf(n, seed, period) {   // 반짝이는 별 — period 를 주면 그 초마다 꼭 같은 자리로
    var r = rnd(seed), a = [], TAU = Math.PI * 2;
    for (var i = 0; i < n; i++) a.push({ x: r() * VW, y: r() * VH * 0.82, r: 6 + r() * 12, f: period ? TAU * (2 + Math.floor(r() * 4)) / period : 1.5 + r() * 2.5, o: r() * TAU });
    return a;
  }
  function twinkles(ctx, stars, t, a) {
    if (!(a > 0)) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    stars.forEach(function (st) { var v = Math.pow(Math.max(0, Math.sin(t * st.f + st.o)), 8) * a; if (v < 0.02) return; glow(ctx, st.x, st.y, st.r * 1.6, 'rgba(255,236,190,', v * 0.5); star4(ctx, st.x, st.y, st.r * (0.6 + v), 'rgba(255,248,225,' + v + ')'); });
    ctx.restore();
  }
  function mid(f) { return f > 0 && f < 1 ? f : 0; }   // 한창 지나가는 중일 때만 (끝나면 0 — 다음 광택이 이어 받는다)
  function shakeAt(t, hit, amp) { var k = t - hit; if (k < 0 || k > 0.5) return [0, 0]; var d = amp * (1 - k / 0.5); return [Math.sin(k * 90) * d, Math.cos(k * 73) * d * 0.6]; }   // 「쿵」 — 화면이 살짝 흔들린다
  function shellsOf(n, seed, t0, gap, area) {   // 뒤따라 터지는 불꽃들
    var r = rnd(seed), a = [];
    for (var i = 0; i < n; i++) a.push({ at: t0 + i * gap, x: VW * (area[0] + r() * (area[1] - area[0])), y: VH * (0.14 + r() * 0.3), R: VW * (0.12 + r() * 0.08), parts: burstParts(90, seed + i * 7) });
    return a;
  }
  function stageGlow(ctx, w, h, T, a) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(w / 2, h * 0.86); ctx.scale(1, 0.18);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.22); g.addColorStop(0, T.glow + (0.6 * a) + ')'); g.addColorStop(1, T.glow + '0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, w * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  function introCache(T, o) {
    var bgFull = background(T.dark ? T : THEMES.noir, 'video', 21, T.apex ? 'navySoft' : undefined)   /* 밝은 테마도 영상은 어두운 극장 */, bg = cv(VW, VH); bg.getContext('2d').drawImage(bgFull, 0, 0, VW, VH);
    var parts = goldParts(T.apex ? 140 : 90, 99);
    var isLatin = /^[\x00-\x7F]+$/.test(o.category || 'MVP');
    var title = metalText(o.category || 'MVP', { theme: T, size: isLatin ? 190 : 150, track: isLatin ? 0.06 : 0.02, font: isLatin ? '"Cinzel", serif' : '"Noto Serif KR", serif' });
    var ev = plainText([o.year, o.eventEn || 'AWARDS'].filter(Boolean).join(' '), { size: 52, track: 0.32, color: T.dark ? '#f3e6c2' : '#f3e6c2', font: '"Cinzel", serif', weight: 700 });
    var sub = plainText(mvpSub(o.category), { size: 40, track: 0.12, color: '#f3e6c2', font: '"Noto Serif KR", serif', weight: 500 });
    var goes = metalText('AND THE MVP GOES TO', { theme: T, size: 96, track: 0.1, font: '"Cinzel", serif', sheen: false });
    var crownC = cv(110, 90); crown(crownC.getContext('2d'), 55, 52, 34, T);
    if (T.apex && ART.ontop) crownC = ontopLogo(200);   // 영상에는 왕관 대신 ONTOP 로고
    return { bg: bg, parts: parts, title: title, ev: ev, sub: sub, goes: goes, crown: crownC, tmp: cv(10, 10) };
  }
  /* 소리 — 영상마다 같은 연장을 쓴다 (5번) */
  function envG(g, t0, pts) { g.gain.setValueAtTime(0, t0); pts.forEach(function (p) { g.gain.linearRampToValueAtTime(p[1], t0 + p[0]); }); }
  function tone(ac, out, type, f, t0, pts, end) { var o = ac.createOscillator(); o.type = type; o.frequency.value = f; var g = ac.createGain(); envG(g, t0, pts); o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + end); }
  function noiseSrc(ac, dur) { var b = ac.createBuffer(1, Math.round(ac.sampleRate * dur), ac.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; var n = ac.createBufferSource(); n.buffer = b; return n; }
  function boom(ac, out, t, k) {   // 쿵 — 낮게 꺼지는 북 + 쨍한 금속 잔향
    var o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(38, t + 1.2);
    var g = ac.createGain(); g.gain.setValueAtTime(0, t - 0.02); g.gain.linearRampToValueAtTime(0.9 * k, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 2.0);
    o.connect(g); g.connect(out); o.start(t - 0.05); o.stop(t + 2.2);
    var n = noiseSrc(ac, 3), hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 4500; var ng = ac.createGain();
    ng.gain.setValueAtTime(0, t - 0.02); ng.gain.linearRampToValueAtTime(0.28 * k, t + 0.03); ng.gain.exponentialRampToValueAtTime(0.001, t + 2.6);
    n.connect(hp); hp.connect(ng); ng.connect(out); n.start(t - 0.05);
  }
  function ping(ac, out, f, t, amp, dec) {   // 반짝 — 짧게 울리고 사라지는 높은 음
    var o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f; var g = ac.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dec);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dec + 0.05);
  }
  function whoosh(ac, out, t, len, f0, f1, amp) {   // 휙 — 소리가 차오르다 뚝
    var n = noiseSrc(ac, len + 0.2), bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + len);
    var g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + len * 0.92); g.gain.linearRampToValueAtTime(0, t + len);
    n.connect(bp); bp.connect(g); g.connect(out); n.start(t); n.stop(t + len + 0.2);
  }
  /* ── 웅장한 소리 (판 X1094 · 사장님 말씀 2026-12-21 「노래도 좀 웅장하게」) — 큰 홀 울림 위에 현 · 금관 · 합창 · 팀파니 · 심벌.
     악보는 직접 지은 짧은 화음 진행(C · F · G 따위)뿐 — 남의 곡을 옮기지 않는다 (9번). */
  function hall(ac, dest, sec, wet) {   // 큰 홀 울림 + 소리가 깨지지 않게 누르는 압축
    var comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = 0.005; comp.release.value = 0.25;
    var lim = ac.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.12;   // 맨 끝 막이 — 꼭대기가 1.0 을 넘어 찢어지지 않게
    var trim = ac.createGain(); trim.gain.value = 0.8; comp.connect(trim); trim.connect(lim); lim.connect(dest);
    var bus = ac.createGain(); bus.connect(comp);
    var len = Math.round(ac.sampleRate * sec), ir = ac.createBuffer(2, len, ac.sampleRate);
    for (var c = 0; c < 2; c++) { var d = ir.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    var cvl = ac.createConvolver(); cvl.buffer = ir; var wg = ac.createGain(); wg.gain.value = wet; bus.connect(cvl); cvl.connect(wg); wg.connect(comp);
    return bus;
  }
  function noteHz(semi) { return 130.81 * Math.pow(2, semi / 12); }   // 0 = 도(C3)
  function chordHz(root, minor) { return (minor ? [0, 3, 7, 12] : [0, 4, 7, 12]).map(function (i) { return noteHz(root + i); }); }
  function padEnv(g, t, dur, amp, att, rel) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + att); g.gain.setValueAtTime(amp, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + rel); }
  function strings(ac, out, fs, t, dur, amp, att, rel) {   // 현악 — 톱니 셋을 조금씩 어긋나게
    rel = rel == null ? 1.2 : rel;
    var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400; var g = ac.createGain(); lp.connect(g); g.connect(out); padEnv(g, t, dur, amp, att, rel);
    fs.forEach(function (f) { [-7, 0, 7].forEach(function (dt) { var o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; o.connect(lp); o.start(t); o.stop(t + dur + rel + 0.05); }); });
  }
  function brass(ac, out, fs, t, dur, amp) {   // 금관 — 「빠밤」 하고 밝아졌다 가라앉는다
    var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.5; lp.frequency.setValueAtTime(300, t); lp.frequency.exponentialRampToValueAtTime(3200, t + 0.09); lp.frequency.exponentialRampToValueAtTime(1400, t + 0.6);
    var g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + 0.04); g.gain.linearRampToValueAtTime(amp * 0.7, t + 0.5); g.gain.setValueAtTime(amp * 0.7, t + Math.max(0.5, dur)); g.gain.linearRampToValueAtTime(0, t + Math.max(0.5, dur) + 0.5);
    lp.connect(g); g.connect(out);
    fs.forEach(function (f) { ['sawtooth', 'square'].forEach(function (ty, i) { var o = ac.createOscillator(); o.type = ty; o.frequency.value = f; o.detune.value = i ? 5 : -5; o.connect(lp); o.start(t); o.stop(t + Math.max(0.5, dur) + 0.6); }); });
  }
  function choir(ac, out, fs, t, dur, amp, att, rel) {   // 합창 — 「아―」 (떨림 있는 높은 소리)
    rel = rel == null ? 1.4 : rel;
    var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1600; var g = ac.createGain(); lp.connect(g); g.connect(out); padEnv(g, t, dur, amp, att, rel);
    var lfo = ac.createOscillator(); lfo.frequency.value = 5.2; var lg = ac.createGain(); lg.gain.value = 7; lfo.connect(lg); lfo.start(t); lfo.stop(t + dur + rel + 0.05);
    fs.forEach(function (f) { [-9, 9].forEach(function (dt) { var o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f * 2; o.detune.value = dt; lg.connect(o.detune); o.connect(lp); o.start(t); o.stop(t + dur + rel + 0.05); }); });
  }
  function timp(ac, out, f, t, amp) {   // 팀파니 — 둥
    var o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f * 1.6, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.08);
    var g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 1.8); o.connect(g); g.connect(out); o.start(t); o.stop(t + 1.9);
    var n = noiseSrc(ac, 0.35), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500; var ng = ac.createGain();
    ng.gain.setValueAtTime(0, t); ng.gain.linearRampToValueAtTime(amp * 0.5, t + 0.005); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.3); n.connect(lp); lp.connect(ng); ng.connect(out); n.start(t); n.stop(t + 0.35);
  }
  function timpRoll(ac, out, f, t0, t1, a0, a1) { for (var t = t0; t < t1; t += 0.075) timp(ac, out, f, t, a0 + (a1 - a0) * (t - t0) / (t1 - t0)); }   // 두두두두 — 점점 세게
  function cymbal(ac, out, t, amp, swell) {   // 심벌 — swell 초만큼 차오르다 「촤―」
    var sw = swell || 0, n = noiseSrc(ac, sw + 3.2), hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 5000; var g = ac.createGain();
    if (sw) { g.gain.setValueAtTime(0, t - sw); g.gain.linearRampToValueAtTime(amp * 0.6, t); } else g.gain.setValueAtTime(0, t - 0.01);
    g.gain.linearRampToValueAtTime(amp, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 3);
    n.connect(hp); hp.connect(g); g.connect(out); n.start(Math.max(0, t - sw - 0.01)); n.stop(t + 3.1);
  }
  function outFade(ac, bus, t0, a, b) { var m = ac.createGain(); m.gain.setValueAtTime(0.9, t0); m.gain.setValueAtTime(0.9, t0 + a); m.gain.linearRampToValueAtTime(0, t0 + b); m.connect(bus); return m; }
  function introAudio(ac, dest, t0) {   // 깔리는 저음 · 쿵 · 북 굴림 + (판 X1094) 홀 울림 · 금관 · 현 · 합창
    var master = ac.createGain(); master.gain.value = 0.9; master.connect(hall(ac, dest, 2.6, 0.32));
    strings(ac, master, chordHz(-3, true).slice(0, 3), t0 + 0.6, 3.2, 0.010, 1.8, 0.4);   // 가라앉은 단조로 연다
    cymbal(ac, master, t0 + 4.0, 0.2, 1.4); timp(ac, master, 65.4, t0 + 4.0, 0.85);
    brass(ac, master, chordHz(0), t0 + 4.0, 1.5, 0.045); strings(ac, master, chordHz(0), t0 + 4.0, 2.4, 0.013, 0.3);
    timp(ac, master, 87.3, t0 + 5.2, 0.5); brass(ac, master, chordHz(5), t0 + 5.2, 0.9, 0.04);
    strings(ac, master, chordHz(-3, true), t0 + 6.5, 5.25, 0.014, 2.5, 0.08);   // 긴장 — 북 굴림과 함께 차오르다 뚝
    choir(ac, master, chordHz(-3, true), t0 + 8.0, 3.75, 0.022, 3.0, 0.08);
    [55, 82.4, 110].forEach(function (f, i) { tone(ac, master, 'sine', f, t0, [[0.2, 0], [2.5, 0.10 / (i + 1)], [9.5, 0.16 / (i + 1)], [11.8, 0.2 / (i + 1)], [12.4, 0]], VDUR); });   // 저음
    [1568, 2093, 2637].forEach(function (f, i) { tone(ac, master, 'triangle', f, t0, [[1.0 + i * 0.15, 0], [1.6 + i * 0.15, 0.025], [3.8, 0.0]], 4); });   // 반짝임
    boom(ac, master, t0 + 4.0, 1);   // 쿵 (제목 나올 때)
    // 북 굴림 — 점점 세게, 끝에 뚝
    var roll = noiseSrc(ac, 6), bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 190; bp.Q.value = 1.2;
    var rg = ac.createGain(), am = ac.createGain(), lfo = ac.createOscillator(); lfo.frequency.value = 22; var lg = ac.createGain(); lg.gain.value = 0.5;
    lfo.connect(lg); lg.connect(am.gain); am.gain.value = 0.5;
    rg.gain.setValueAtTime(0, t0); rg.gain.setValueAtTime(0, t0 + 6.6); rg.gain.linearRampToValueAtTime(0.25, t0 + 8.5); rg.gain.linearRampToValueAtTime(1.1, t0 + 11.7); rg.gain.linearRampToValueAtTime(0, t0 + 11.85);
    roll.connect(bp); bp.connect(am); am.connect(rg); rg.connect(master); roll.start(t0 + 6.5); lfo.start(t0 + 6.5); roll.stop(t0 + 12); lfo.stop(t0 + 12);
  }
  /* ───────────── 시상식 효과 영상 (판 X1042 · 사장님 말씀 2026-12-18 「중간에 애니메이션등 효과등을 넣어서 시상식 어워즈가 더욱 빛날수 있도록 여러가지를 만들어줘」) ─────────────
     · 오프닝 9초 — 빛줄기 → 로고가 떠올라 반짝 → 「쿵」 AWARDS + 금가루 폭발 → 행사 이름 → 검게
     · 등급 입장 5초 — 서치라이트 → 번쩍 · 쿵 → 등급 이름이 다가와 반짝 → 다음 장(등급 표지)과 같은 모습으로 멈춘다
     · 마무리 불꽃 10초 — 소리 없이, 이음매 없이 되풀이되는 불꽃놀이 (마지막 장 바탕에서 계속 돈다)
     모두 사람 이름 · 금액을 넣지 않는다 — 만든 장면에 지어낸 값이 없다 (1번). */
  var OPEN_DUR = 9, TIER_DUR = 5, CLOSE_DUR = 10;
  function videoBg(c) { var b = cv(VW, VH); b.getContext('2d').drawImage(c, 0, 0, VW, VH); return b; }
  function openClip(T, D) {
    var bg = videoBg(background(T.dark ? T : THEMES.noir, 'video', 23, T.apex ? 'navySoft' : undefined)), HIT = 4.5;
    var logo = T.apex && ART.ontop ? ontopLogo(300) : (function () { var c = cv(140, 116); crown(c.getContext('2d'), 70, 66, 44, T); return c; })();
    var c = { bg: bg, parts: goldParts(T.apex ? 200 : 130, 41), burst: burstParts(240, 43), tmp: cv(10, 10), logo: logo, stars: starsOf(60, 47),
      shells: shellsOf(3, 53, 5.5, 0.8, [0.1, 0.9]),   // 금관 화음(F · G · C)마다 하나씩
      kick: plainText(kick(D, D.monthEn), { size: 46, track: 0.5, color: '#efdca6', font: '"Cinzel", serif', weight: 700 }),
      title: metalText('AWARDS', { theme: T, stops: T.apex ? APEX_GOLD : undefined, size: 230, track: 0.3, sheen: !T.apex, depth: '#2a1c08', edge: 'rgba(70,45,15,0.5)' }),
      org: engrave(T, [s(D.org), D.month ? D.month + '월' : '', '어워즈'].filter(Boolean).join(' '), 96, 700, 0.22, T.apex ? APEX_SILVER : T.metal) };
    return { dur: OPEN_DUR, hit: HIT, posterT: 6.4, kbps: 4500, audio: openAudio, frame: function (ctx, t) {
      var w = VW, h = VH, out = seg(t, 8.1, 8.95), sh = shakeAt(t, HIT, 14);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.translate(sh[0], sh[1]);
      var bgA = seg(t, 0.8, 2.6); if (bgA > 0) { ctx.globalAlpha = bgA; ctx.drawImage(c.bg, -16, -10, w + 32, h + 20); ctx.globalAlpha = 1; }
      flare(ctx, w, h, T, seg(t, 0.1, 0.9) * (1 - seg(t, 1.1, 1.7)));
      godRays(ctx, w, h, w / 2, h * 0.5, T, seg(t, HIT, HIT + 0.8) * (1 - out), t, 16);
      var bA = seg(t, 1.0, 2.2) * (1 - 0.5 * seg(t, 6.5, 8.0)); if (bA > 0) sweepBeams(ctx, w, h, T, t, bA, seg(t, 3.6, 5.0), 6);
      fallParts(ctx, t, T, c.parts, seg(t, 0.8, 2.2));
      twinkles(ctx, c.stars, t, seg(t, 1.2, 2.4));
      var up = seg(t, 3.5, 4.4), la = seg(t, 1.4, 2.4);   // 로고 — 떠올라 반짝 → 위로 비켜 선다
      fitDraw(ctx, glint(c, c.logo, seg(t, 2.4, 3.4)), w / 2, h * (0.45 - 0.29 * up) + 18 * (1 - la), w * 0.34, h * 0.3, 1 - 0.38 * up, la);
      fitDraw(ctx, c.kick, w / 2, h * 0.68, w * 0.62, 34, 1, seg(t, 2.4, 3.0) * (1 - seg(t, 3.6, 4.0)));
      var aa = seg(t, HIT - 0.05, HIT + 0.2);
      fitDraw(ctx, glint(c, c.title, mid(seg(t, 5.7, 6.7)) || seg(t, 7.1, 7.9)), w / 2, h * 0.5, w * 0.8, h * 0.26, 1.3 - 0.3 * seg(t, HIT, 6.0), aa);
      fitDraw(ctx, c.org, w / 2, h * 0.7, w * 0.66, 56, 1, seg(t, 6.0, 6.8));
      drawBurst(ctx, w / 2, h * 0.5, c.burst, t - HIT, w * 0.62, 2.8);
      shockRing(ctx, w / 2, h * 0.5, t - HIT, w * 0.75, 1.1, 1); shockRing(ctx, w / 2, h * 0.5, t - HIT - 0.18, w * 0.95, 1.3, 0.6);
      c.shells.forEach(function (sl) { drawBurst(ctx, sl.x, sl.y, sl.parts, t - sl.at, sl.R, 2.4); });
      stageGlow(ctx, w, h, T, aa);
      ctx.restore();
      whiteFlash(ctx, w, h, 0.9 * Math.max(0, 1 - Math.abs(t - HIT) / 0.26));
      fadeBlack(ctx, w, h, out);
      filmBars(ctx, w, h, seg(t, 0.0, 0.6));
    } };
  }
  function openAudio(ac, dest, t0) {   // 가라앉은 현 → 팀파니 굴림 · 심벌이 차올라 「쿵」 → 금관 팡파르 C · F · G · C + 합창
    var m = outFade(ac, hall(ac, dest, 2.8, 0.38), t0, 8.2, 8.95);
    [55, 82.4].forEach(function (f, i) { tone(ac, m, 'sine', f, t0, [[0.2, 0], [3.0, 0.07 / (i + 1)], [4.45, 0.15 / (i + 1)], [4.55, 0.06 / (i + 1)], [8.95, 0]], OPEN_DUR); });
    strings(ac, m, chordHz(-3, true).slice(0, 3), t0 + 0.3, 2.0, 0.011, 1.5, 0.6);
    strings(ac, m, chordHz(-7), t0 + 2.3, 2.15, 0.015, 0.5, 0.1);
    [1568, 2093, 2637, 3136].forEach(function (f, i) { ping(ac, m, f, t0 + 1.5 + i * 0.28, 0.028, 1.3); });
    whoosh(ac, m, t0 + 3.0, 1.5, 300, 6000, 0.24);
    timpRoll(ac, m, 65.4, t0 + 2.7, t0 + 4.45, 0.05, 0.5); cymbal(ac, m, t0 + 4.5, 0.26, 1.8);
    boom(ac, m, t0 + 4.5, 1); timp(ac, m, 65.4, t0 + 4.5, 0.95);
    brass(ac, m, chordHz(0), t0 + 4.5, 0.85, 0.05);
    brass(ac, m, chordHz(5), t0 + 5.5, 0.65, 0.05); timp(ac, m, 87.3, t0 + 5.5, 0.6);
    brass(ac, m, chordHz(7), t0 + 6.3, 0.65, 0.055); timp(ac, m, 98, t0 + 6.3, 0.65);
    brass(ac, m, chordHz(12), t0 + 7.1, 1.5, 0.06); timp(ac, m, 65.4, t0 + 7.1, 0.9); cymbal(ac, m, t0 + 7.1, 0.18);
    strings(ac, m, chordHz(12), t0 + 4.5, 4.0, 0.015, 0.3, 0.4); choir(ac, m, chordHz(0), t0 + 5.0, 3.6, 0.022, 0.9, 0.3);
    [2093, 2637, 3136, 4186, 3136].forEach(function (f, i) { ping(ac, m, f, t0 + 4.8 + i * 0.32, 0.02, 1.6); });
  }
  /* 등급 입장 — L = 0(맨 아래 등급) … 1(맨 위 등급). 올라갈수록 길고 · 빛이 많고 · 소리가 두껍다
     (사장님 말씀 2026-12-21 「등급별로 점점 더 효과적으로 올라 갈수 있도록」) — 키도 한 음씩 오른다 */
  function tierLook(L) {
    L = Math.max(0, Math.min(1, +L || 0));
    return { L: L, dur: TIER_DUR + 2 * L, hit: 1.25 + 0.5 * L, beams: 4 + 2 * Math.round(2 * L), rays: L > 0.2 ? 10 + Math.round(8 * L) : 0,
      sparks: 110 + Math.round(200 * L), shells: Math.round(4 * L), rings: L > 0.6 ? 2 : 1, stars: Math.round(70 * L), key: Math.round(4 * L), shake: 6 + 12 * L };
  }
  function tierClip(T, D, tier, scene, count, level) {
    var k = tierLook(level), bg = videoBg(background(T, 'divider', 3 + tier.length, scene)), latin = /^[\x00-\x7F ]+$/.test(tier), hit = k.hit, dur = k.dur;
    var c = { bg: bg, parts: goldParts(90 + Math.round(140 * k.L), 61 + tier.length), burst: burstParts(k.sparks, 67), tmp: cv(10, 10), stars: starsOf(k.stars, 71),
      shells: shellsOf(k.shells, 73, hit + 0.45, 0.42, [0.08, 0.92]),
      title: T.apex ? apexTitle(T, tierWord(tier), scene) : metalText(tier, { theme: T, size: latin ? 190 : 150, track: latin ? 0.06 : 0.02, font: latin ? '"Cinzel", serif' : '"Noto Serif KR", serif' }),
      ev: plainText(evName(D), { size: 44, track: 0.45, color: '#efdca6', font: '"Cinzel", serif', weight: 700 }),
      cnt: count ? plainText(count + '분', { size: 52, track: 0.3, color: scene === 'gold' ? '#3a2a12' : '#e6e3da', font: SERIF, weight: 500 }) : null };
    var tw = T.apex ? 1760 / PW : 1500 / PW, th = T.apex ? 260 / PH : 240 / PH;   // 다음 장(등급 표지)과 같은 크기로 멈춘다
    return { dur: dur, hit: hit, level: k.L, posterT: hit + 2, kbps: 3500 + Math.round(1000 * k.L), audio: function (ac, dest, t0) { tierAudio(ac, dest, t0, k); }, frame: function (ctx, t) {
      var w = VW, h = VH, sh = shakeAt(t, hit, k.shake), end = seg(t, dur - 1.2, dur);
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
      ctx.save(); ctx.translate(sh[0], sh[1]);
      var bgA = 0.4 * seg(t, 0.1, 0.9) + 0.6 * seg(t, hit - 0.05, hit + 0.4); ctx.globalAlpha = bgA; ctx.drawImage(c.bg, -16, -10, w + 32, h + 20); ctx.globalAlpha = 1;
      if (k.rays) godRays(ctx, w, h, w / 2, h / 2, T, k.L * seg(t, hit, hit + 0.6) * (1 - 0.7 * end), t, k.rays);
      var bA = seg(t, 0.05, 0.5) * (1 - 0.7 * seg(t, hit, hit + 2)); if (bA > 0) sweepBeams(ctx, w, h, T, t + 3, bA, seg(t, 0.3, hit), k.beams);
      fallParts(ctx, t + 4, T, c.parts, seg(t, hit, hit + 0.8) * (1 - end));
      twinkles(ctx, c.stars, t, seg(t, hit, hit + 1) * (1 - end));
      fitDraw(ctx, c.ev, w / 2, h / 2, w * 0.6, 34, 1, seg(t, 0.25, 0.7) * (1 - seg(t, hit - 0.25, hit)));
      var gl = mid(seg(t, hit + 1.0, hit + 1.9)); if (!gl && k.L > 0.6) gl = seg(t, hit + 2.4, hit + 3.2);
      fitDraw(ctx, glint(c, c.title, gl), w / 2, h * 0.5, w * tw, h * th, 1.35 - 0.35 * seg(t, hit, hit + 1.05), seg(t, hit - 0.05, hit + 0.15));
      if (c.cnt) fitDraw(ctx, c.cnt, w / 2, h * (790 / PH), w * 0.5, h * (60 / PH), 1, seg(t, hit + 1.05, hit + 1.75));
      drawBurst(ctx, w / 2, h * 0.5, c.burst, t - hit, w * (0.5 + 0.2 * k.L), 2.3 + 0.5 * k.L);
      for (var r = 0; r < k.rings; r++) shockRing(ctx, w / 2, h * 0.5, t - hit - r * 0.18, w * (0.6 + 0.3 * k.L + 0.2 * r), 1.1 + 0.2 * r, 0.9 - 0.3 * r);
      c.shells.forEach(function (sl) { drawBurst(ctx, sl.x, sl.y, sl.parts, t - sl.at, sl.R, 2.3); });
      ctx.restore();
      whiteFlash(ctx, w, h, (0.8 + 0.15 * k.L) * Math.max(0, 1 - Math.abs(t - hit) / 0.22));
      filmBars(ctx, w, h, seg(t, 0, 0.35) * (1 - seg(t, dur - 1.1, dur - 0.2)));
    } };
  }
  function tierAudio(ac, dest, t0, k) {
    var L = k.L, hit = t0 + k.hit, end = k.dur - k.hit, key = k.key, m = outFade(ac, hall(ac, dest, 1.8 + 1.4 * L, 0.22 + 0.3 * L), t0, k.dur - 0.5, k.dur);
    whoosh(ac, m, t0 + 0.2, k.hit - 0.2, 250, 3000 + 3000 * L, 0.3);
    if (L >= 0.3) timpRoll(ac, m, noteHz(key - 12), hit - 0.9 - 0.4 * L, hit - 0.05, 0.05, 0.45);
    if (L >= 0.5) cymbal(ac, m, hit, 0.2 + 0.06 * L, 0.9 + 0.6 * L); else cymbal(ac, m, hit, 0.12);
    boom(ac, m, hit, 0.8 + 0.3 * L); timp(ac, m, noteHz(key - 12), hit, 0.85);
    chordHz(key + 24).forEach(function (f, i) { ping(ac, m, f, hit + 0.05 + i * 0.07, 0.03, 2.4); });
    strings(ac, m, chordHz(key), hit, end - 0.8, 0.006 + 0.016 * L, 0.25, 0.5);
    [noteHz(key - 24), noteHz(key - 17)].forEach(function (f, i) { tone(ac, m, 'sine', f, t0, [[k.hit, 0], [k.hit + 0.15, 0.1 / (i + 1)], [k.dur - 0.6, 0.04 / (i + 1)], [k.dur - 0.05, 0]], k.dur); });
    if (L >= 0.3) brass(ac, m, chordHz(key), hit, 0.9 + 0.6 * L, 0.04 + 0.02 * L);
    if (L >= 0.4 && L < 0.6) { brass(ac, m, chordHz(key + 7), hit + 1.15, end - 1.9, 0.05); timp(ac, m, noteHz(key - 5), hit + 1.15, 0.6); cymbal(ac, m, hit + 1.15, 0.12); }   // 가운데 등급 — 한 번 솟는다 (V)
    if (L >= 0.6) {   // 맨 위 등급 — 한 번 더 솟는다 (IV → I) · 합창
      brass(ac, m, chordHz(key + 5), hit + 1.1, 0.45, 0.05); timp(ac, m, noteHz(key - 7), hit + 1.1, 0.6);
      brass(ac, m, chordHz(key + 12), hit + 1.7, end - 2.4, 0.06); timp(ac, m, noteHz(key - 12), hit + 1.7, 0.9); cymbal(ac, m, hit + 1.7, 0.2);
      choir(ac, m, chordHz(key), hit + 0.3, end - 1.1, 0.024, 0.8, 0.5);
    }
  }
  function closeClip(T, D) {
    var bg = videoBg(closingBg(T)), r = rnd(83), shells = [];
    for (var i = 0; i < 16; i++) shells.push({ t0: i * CLOSE_DUR / 16 + r() * 0.25, x: VW * (0.08 + r() * 0.84), y: VH * (0.1 + r() * 0.26), R: VW * (0.13 + r() * 0.09), parts: burstParts(96, 90 + i) });
    var parts = goldParts(T.apex ? 130 : 90, 87, CLOSE_DUR), stars = starsOf(50, 89, CLOSE_DUR);
    return { dur: CLOSE_DUR, posterT: 0, kbps: 3500, audio: null, frame: function (ctx, t) {
      var w = VW, h = VH; ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.drawImage(bg, 0, 0, w, h);
      twinkles(ctx, stars, t, 1);
      shells.forEach(function (sh) {
        var age = ((t - sh.t0) % CLOSE_DUR + CLOSE_DUR) % CLOSE_DUR;
        if (age < 0.7) {   // 솟아오르는 불씨
          var k = ease(age / 0.7), y = h - (h - sh.y) * k;
          ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,220,150,0.5)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sh.x, y + 46); ctx.lineTo(sh.x, y); ctx.stroke();
          glow(ctx, sh.x, y, 10, 'rgba(255,236,190,', 0.9); ctx.restore();
        } else drawBurst(ctx, sh.x, sh.y, sh.parts, age - 0.7, sh.R, 2.8);
      });
      fallParts(ctx, t, T, parts, 1);
    } };
  }
  function pickMime() {
    var list = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'];
    for (var i = 0; i < list.length; i++) if (G.MediaRecorder && MediaRecorder.isTypeSupported(list[i])) return list[i];
    return '';
  }
  /* 영상 한 편 = clip { dur, frame(ctx, t), audio(ac, dest, t0) 또는 null(소리 없음), posterT, kbps }
     — 소개 영상 · 오프닝 · 등급 입장 · 마무리 불꽃이 모두 이 한 길로 굽힌다 (5번: 굽는 곳은 하나) */
  function introClip(T, o) {
    var cache = introCache(T, o);
    return { dur: VDUR, posterT: 5.4, kbps: 4000, frame: function (ctx, t) { introFrame(ctx, t, T, o, cache); }, audio: introAudio };
  }
  function clipPoster(clip) { var p = cv(VW, VH); clip.frame(p.getContext('2d'), clip.posterT || 0); return p.toDataURL('image/jpeg', 0.85); }
  /* 느린 길 — 실제 시간만큼 녹화 */
  function makeClipRec(clip, onTick) {
    return new Promise(function (resolve, reject) {
      var mime = pickMime(); if (!mime) return reject(new Error('이 브라우저는 영상 만들기를 못 합니다 (MediaRecorder 없음)'));
      var c = cv(VW, VH), ctx = c.getContext('2d'), D = clip.dur;
      var stream = c.captureStream(30), ac = null;
      /* 🍎 키노트용인데 이 녹화기가 AAC 를 못 넣으면(크롬은 MP4 에도 Opus 를 넣습니다) 소리 없이 녹화한다 (판 X1098) */
      var mute = AAC_ONLY && !/mp4a/.test(mime);
      if (clip.audio && !mute) try {
        var AC = G.AudioContext || G.webkitAudioContext; ac = new AC(); var dest = ac.createMediaStreamDestination();
        clip.audio(ac, dest, ac.currentTime + 0.05); dest.stream.getAudioTracks().forEach(function (tr) { stream.addTrack(tr); });
      } catch (e) { ac = null; }
      var rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: (clip.kbps || 4000) * 1500 }), parts = [];
      rec.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
      rec.onstop = function () {
        if (ac) try { ac.close(); } catch (e) {}
        resolve({ mimeFull: mime, blob: new Blob(parts, { type: mime.split(';')[0] }), mime: mime.split(';')[0], ext: /mp4/.test(mime) ? 'mp4' : 'webm', poster: clipPoster(clip), dur: D, how: 'recorder',
          audio: !clip.audio || mute ? '' : /mp4a/.test(mime) ? 'aac' : 'opus', silent: !clip.audio });
      };
      var t0 = performance.now(); rec.start(250);
      (function loop() {
        var t = (performance.now() - t0) / 1000;
        clip.frame(ctx, Math.min(t, D)); if (onTick) onTick(Math.min(1, t / D));
        if (t < D + 0.25) G.setTimeout(loop, 1000 / 30); else rec.stop();
      })();
    });
  }
  function makeIntro(T, o, onTick) { return makeClipRec(introClip(T, o), onTick); }

  /* 소개 영상 — 빠른 길 (WebCodecs): 한 장면씩 그려 바로 MP4 로 굽는다.
     · 실제 시간을 기다리지 않는다 (12.5초 영상이 몇 초).
     · 그냥 MP4 (조각 아님 · moov 앞) + H.264 + 소리 AAC — PowerPoint 가 읽는 꼴.
     · AAC 를 못 만드는 브라우저면 Opus 로 굽고 그렇다고 알린다 (지어내지 않는다 · 1번). */
  var FPS = 30, ASR = 48000;
  function wcSupport() {
    if (typeof G.VideoEncoder === 'undefined' || typeof G.VideoFrame === 'undefined' || !G.Mp4Muxer) return Promise.resolve(null);
    var vids = ['avc1.640028', 'avc1.4D401F', 'avc1.42E01F'];
    function firstV(i) {
      if (i >= vids.length) return Promise.resolve(null);
      return VideoEncoder.isConfigSupported({ codec: vids[i], width: VW, height: VH, bitrate: 4000000, framerate: FPS }).then(function (r) { return r.supported ? vids[i] : firstV(i + 1); }, function () { return firstV(i + 1); });
    }
    function aud(codec) {
      if (typeof G.AudioEncoder === 'undefined' || typeof G.AudioData === 'undefined' || typeof G.OfflineAudioContext === 'undefined') return Promise.resolve(false);
      return AudioEncoder.isConfigSupported({ codec: codec, sampleRate: ASR, numberOfChannels: 2, bitrate: 192000 }).then(function (r) { return !!r.supported; }, function () { return false; });
    }
    return Promise.all([firstV(0), aud('mp4a.40.2'), aud('opus')]).then(function (r) {
      if (!r[0]) return null;
      return { video: r[0], audio: r[1] ? 'aac' : r[2] ? 'opus' : '' };
    });
  }
  function nap() { return new Promise(function (r) { G.setTimeout(r, 0); }); }
  /* 빠른 길 — 한 장면씩 그려 바로 MP4 로 */
  function makeClipWC(clip, sup, onTick) {
    var D = clip.dur, withAudio = !!(clip.audio && sup.audio), kb = (clip.kbps || 4000) * 1000;
    var muxer = new G.Mp4Muxer.Muxer({
      target: new G.Mp4Muxer.ArrayBufferTarget(), fastStart: 'in-memory', firstTimestampBehavior: 'offset',
      video: { codec: 'avc', width: VW, height: VH, frameRate: FPS },
      audio: withAudio ? { codec: sup.audio, numberOfChannels: 2, sampleRate: ASR } : undefined
    });
    var err = null;
    var venc = new VideoEncoder({ output: function (c, m) { muxer.addVideoChunk(c, m); }, error: function (e) { err = e; } });
    venc.configure({ codec: sup.video, width: VW, height: VH, bitrate: kb, framerate: FPS, avc: { format: 'avc' } });
    var c = cv(VW, VH), ctx = c.getContext('2d'), N = Math.round(D * FPS), i = 0;
    function audio() {
      if (!withAudio) return Promise.resolve();
      var oac = new OfflineAudioContext(2, Math.round(ASR * D), ASR); clip.audio(oac, oac.destination, 0);
      return oac.startRendering().then(function (buf) {
        var aenc = new AudioEncoder({ output: function (ch, m) { muxer.addAudioChunk(ch, m); }, error: function (e) { err = e; } });
        aenc.configure({ codec: sup.audio === 'aac' ? 'mp4a.40.2' : 'opus', sampleRate: ASR, numberOfChannels: 2, bitrate: 192000 });
        var L = buf.getChannelData(0), R = buf.getChannelData(1), step = 4800;
        for (var at = 0; at < L.length; at += step) {
          var n = Math.min(step, L.length - at), pl = new Float32Array(n * 2); pl.set(L.subarray(at, at + n), 0); pl.set(R.subarray(at, at + n), n);
          var ad = new AudioData({ format: 'f32-planar', sampleRate: ASR, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(at * 1e6 / ASR), data: pl });
          aenc.encode(ad); ad.close();
        }
        return aenc.flush().then(function () { aenc.close(); });
      });
    }
    function frames() {
      if (err) return Promise.reject(err);
      if (i >= N) return venc.flush();
      var until = Math.min(N, i + 6);
      for (; i < until; i++) {
        clip.frame(ctx, i / FPS);
        var vf = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
        venc.encode(vf, { keyFrame: i % (FPS * 2) === 0 }); vf.close();
      }
      if (onTick) onTick(i / N);
      return (venc.encodeQueueSize > 12 ? new Promise(function (r) { G.setTimeout(r, 15); }) : nap()).then(frames);
    }
    return frames().then(function () { venc.close(); return audio(); }).then(function () {
      if (err) throw err;
      muxer.finalize();
      return { blob: new Blob([muxer.target.buffer], { type: 'video/mp4' }), mime: 'video/mp4', ext: 'mp4', poster: clipPoster(clip), dur: D, how: 'webcodecs', audio: withAudio ? sup.audio : '', silent: !clip.audio };
    });
  }
  /* 둘 중 고르기 — 빠른 길이 있으면 그것, 없으면 실제 시간 녹화 */
  var wcSup = null, AAC_ONLY = false;
  function makeClipBest(clip, onTick) {
    if (!wcSup) wcSup = wcSupport();
    return wcSup.then(function (sup) {
      /* 🍎 키노트는 Opus 소리가 든 영상을 못 틉니다 — AAC 가 아니면 소리 없이 굽는다 (판 X1098) */
      if (sup && AAC_ONLY && sup.audio !== 'aac') sup = { video: sup.video, audio: '' };
      return sup ? makeClipWC(clip, sup, onTick) : makeClipRec(clip, onTick);
    });
  }
  function makeIntroBest(T, o, onTick) { return makeClipBest(introClip(T, o), onTick); }

  /* ───────────── 슬라이드 만들기 ───────────── */
  /* anim = 이름표 — title(다가오며) · photo · band(사진과 함께) · name(떠오르며 하나씩) · line(스며들듯). postProcess 가 이 이름으로 효과를 단다 */
  var OBJ_SEQ = 0;
  function img(slide, dataUrl, x, y, w, h, alt, anim) {
    var o = { data: dataUrl, x: x, y: y, w: w, h: h, altText: alt || '' }; if (anim) o.objectName = 'awd-' + anim + '-' + (++OBJ_SEQ);
    slide.addImage(o);
  }
  function bgImg(slide, c, q) { slide.background = { data: jpg(c, q || 0.88) }; }
  function placeCanvas(slide, c, cx, cy, maxW, maxH, alt, anim) {   // 가운데 기준으로 그림 놓기 (px 좌표)
    var sc = Math.min(maxW / c.width, maxH / c.height, 1.6), w = c.width * sc, h = c.height * sc;
    img(slide, png(c), (cx - w / 2) * PX, (cy - h / 2) * PX, w * PX, h * PX, alt, anim || 'title'); return { w: w, h: h };
  }
  function txt(slide, text, o) {
    var opt = { x: o.x, y: o.y, w: o.w, h: o.h, fontFace: o.font || KFONT, fontSize: o.size, bold: o.bold !== false, color: o.color,
      align: o.align || 'center', valign: o.valign || 'middle', margin: 0, isTextBox: true, fit: 'shrink', charSpacing: o.cs || 0 };
    if (o.glow) opt.glow = { size: o.glow, opacity: 0.35, color: o.glowColor || '000000' };
    slide.addText(text, opt);
  }

  /* ── 새긴 이름 (판 X993 · 사장님 말씀 2026-12-16 「이토록 고급스러움에 이름이 자연스럽게 박힐수 있도록 · 글씨 크기와 폰트」) ──
     이름이 맑은 고딕 흰 글자로 떠 있어 무대와 따로 놀았습니다. 제목(R O Y A L)과 <b>같은 명조 · 같은 금속</b>으로 새깁니다.
     · 성함은 굵게 크게, 직함은 반 크기로 옆에, 소속은 더 작게 띄어 아래 — 크기 차례가 한 곳(NAME_K)에 있습니다 (5번)
     · PowerPoint 는 글꼴을 싣지 못해 고객 PC 에 명조가 없으면 고딕으로 바뀝니다 — 그래서 그림으로 새기고,
       이름은 대체 글(alt)과 발표자 메모에 그대로 남깁니다. 고칠 땐 앱에서 고쳐 다시 만들면 됩니다(몇 초).
     · 2배로 그려 반으로 놓습니다 — 큰 화면에서도 글자 끝이 안 뭉개집니다. */
  var NAME_K = { title: 0.5, org: 0.38, gap: 0.1, line: 0.32 };
  var SERIF = '"Noto Serif KR", "Nanum Myeongjo", serif';
  function nameStops(T, scene) { return T.apex ? sceneMetal(T, scene === 'person' ? 'navy' : scene) : T.metal; }
  function engrave(T, text, size, weight, track, stops) {
    return metalText(text, { theme: T, stops: stops, size: size, weight: weight, track: track, font: SERIF, sheen: false,
      depth: T.dark ? '#120e08' : '#6b4a12', edge: T.dark ? 'rgba(255,250,235,0.32)' : 'rgba(90,60,10,0.3)' });
  }
  function nameArt(T, p, o) {   // → {c, k} · o.size = 성함 글자 높이(px, 1920 바탕 기준)
    var k = 2, size = o.size * k, stops = o.stops || T.metal;
    var nm = engrave(T, s(p.name), size, 900, 0.05, stops);
    var tt = s(p.title) && o.title !== false ? engrave(T, s(p.title), size * NAME_K.title, 700, 0.12, stops) : null;
    var og = o.org && orgLine(p) ? plainText(orgLine(p), { size: size * NAME_K.org, weight: 500, track: 0.2, font: SERIF, color: o.orgColor || (T.dark ? '#d8ccb0' : '#6e5a3c') }) : null;
    var gap = size * NAME_K.gap, rowW = nm.width + (tt ? gap + tt.width : 0), rowH = nm.height;
    var lineGap = size * NAME_K.line * 0.5, W = Math.max(rowW, og ? og.width : 0), H = rowH + (og ? lineGap + og.height : 0);
    var c = cv(Math.ceil(W), Math.ceil(H)), x = c.getContext('2d'), left = o.align === 'left';
    var rx = left ? 0 : (W - rowW) / 2;
    x.drawImage(nm, rx, 0);
    if (tt) x.drawImage(tt, rx + nm.width + gap, rowH - tt.height - size * 0.06);   // 직함은 성함 아랫줄에 맞춰
    if (og) x.drawImage(og, left ? size * 0.12 : (W - og.width) / 2, rowH + lineGap);
    return { c: c, k: k };
  }
  function placeName(slide, art, box, align, alt, anim) {   // box = {x, y, w, h} px — 넘치면 줄이고, 가운데(세로) 맞춤
    var sc = Math.min(1 / art.k, box.w / art.c.width, box.h / art.c.height), w = art.c.width * sc, h = art.c.height * sc;
    var x = align === 'left' ? box.x : box.x + (box.w - w) / 2, y = box.y + (box.h - h) / 2;
    img(slide, png(art.c), x * PX, y * PX, w * PX, h * PX, alt, anim || 'name'); return { w: w, h: h };
  }
  function serifLine(slide, text, box, o) {   // 작은 명조 한 줄 (소속 · 부제 · 꼬리글)
    if (!s(text)) return;
    var c = plainText(s(text), { size: (o.size || 30) * 2, weight: o.weight || 500, track: o.track == null ? 0.18 : o.track, font: SERIF, color: o.color || '#d8ccb0' });
    placeName(slide, { c: c, k: 2 }, box, o.align, s(text), o.anim || 'line');
  }
  function serifReady() {   // 명조가 정말 왔나 — 글꼴 규칙이 아예 없으면 fonts.check 가 「있다」 고 답하므로 폭으로 잰다
    var m = cv(10, 10).getContext('2d'), t = '홍길동 지점장 어워즈';
    m.font = '900 40px monospace'; var a = m.measureText(t).width;
    m.font = '900 40px "Noto Serif KR", monospace'; return Math.abs(m.measureText(t).width - a) > 0.5;
  }
  function nameAlt(p) { return [nameLine(p), orgLine(p)].filter(Boolean).join(' · '); }

  /* ── APEX — 사람 한 분이 무대에 서는 장 (3W · 맨 위 등급 · MVP) ── */
  function apexPerson(pres, T, D, o) {
    var sl = pres.addSlide(), c = background(T, o.kind, o.seed, 'person'), im = o.photo, cut = !!(im && hasAlpha(im));
    bgImg(sl, c);
    placeCanvas(sl, o.title, PW / 2, im ? 255 : 430, 1720, im ? 165 : 240, o.alt);   // 사진이 있으면 머리 위로 — 주수·부문 글이 얼굴에 안 가린다
    if (im) {
      var pc = cut ? cutout(im) : feather(im), hh = cut ? 720 : 640, ww = pc.width * hh / pc.height;
      if (ww > 960) { ww = 960; hh = pc.height * ww / pc.width; }
      var top = cut ? PH - hh : 355;
      img(sl, png(pc), (PW / 2 - ww / 2) * PX, top * PX, ww * PX, hh * PX, nameLine(o.p), 'photo');
      var band = cv(PW, 300), bx = band.getContext('2d'), bg = bx.createLinearGradient(0, 0, 0, 300);   // 이름 밑 어둠 — 사진 위에서도 읽히게
      bg.addColorStop(0, 'rgba(2,4,10,0)'); bg.addColorStop(0.55, 'rgba(2,4,10,0.6)'); bg.addColorStop(1, 'rgba(2,4,10,0.82)'); bx.fillStyle = bg; bx.fillRect(0, 0, PW, 300);
      img(sl, png(band), 0, (PH - 300) * PX, SW, 300 * PX, '', 'band');
      placeName(sl, nameArt(T, o.p, { size: 84, stops: nameStops(T, 'person'), org: true }), { x: 160, y: 850, w: PW - 320, h: 165 }, 'center', nameAlt(o.p));
    } else {
      placeName(sl, nameArt(T, o.p, { size: 120, stops: nameStops(T, 'person'), org: true }), { x: 120, y: 600, w: PW - 240, h: 250 }, 'center', nameAlt(o.p));
    }
    if (o.line3) serifLine(sl, o.line3, { x: 200, y: im ? 1020 : 880, w: PW - 400, h: 40 }, { size: 22, color: '#c9c2b2' });
    sl.addNotes(o.notes);
    return sl;
  }
  function apexTitle(T, text, scene, size) {   // 띄어 쓴 은빛(·금빛) 큰 글 — R O Y A L
    var latin = /^[\x00-\x7F ]+$/.test(text);
    return metalText(text, { theme: T, stops: sceneMetal(T, scene), size: size || (latin ? 170 : 140), track: latin ? 0.34 : 0.08, font: latin ? '"Cinzel", serif' : '"Noto Serif KR", serif', depth: '#2a2218', edge: 'rgba(70,45,25,0.55)', sheen: false });
  }

  function addCover(pres, T, D) {
    if (T.apex) {
      var sa = pres.addSlide(); bgImg(sa, background(T, 'cover', 1, 'sparkle'));
      placeCanvas(sa, plainText(kick(D, D.monthEn), { size: 44, track: 0.5, color: '#efdca6', font: '"Cinzel", serif', weight: 700 }), PW / 2, 330, 1100, 56, 'event', 'line');
      placeCanvas(sa, metalText('AWARDS', { theme: T, stops: APEX_GOLD, size: 230, track: 0.3, sheen: false, depth: '#2a1c08', edge: 'rgba(70,45,15,0.5)' }), PW / 2, 500, 1600, 280, 'AWARDS');
      placeName(sa, { c: engrave(T, (D.org || '') + ' ' + (D.month ? D.month + '월 ' : '') + '어워즈', 112, 700, 0.22, APEX_SILVER), k: 2 }, { x: 200, y: 720, w: PW - 400, h: 110 }, 'center', (D.org || '') + ' 어워즈');
      serifLine(sa, D.company, { x: 200, y: 850, w: PW - 400, h: 44 }, { size: 22, track: 0.3, color: '#d9cba6' });
      sa.addNotes('표지 — ' + (D.org || '') + ' ' + (D.month || '') + '월 어워즈');
      return sa;
    }
    var sl = pres.addSlide(), c = background(T, 'cover', 1), ctx = c.getContext('2d');
    if (T.key === 'emerald') crown(ctx, PW / 2, 220, 46, T);
    divider(ctx, PW / 2, 880, 330, T);
    bgImg(sl, c);
    var ev = plainText(kick(D, D.monthEn, D.brand), { size: 46, track: 0.4, color: T.dark ? '#e9dcb8' : '#7c6a4e', font: '"Cinzel", serif', weight: 700 });
    placeCanvas(sl, ev, PW / 2, 300, 1100, 60, 'event', 'line');
    var aw = metalText('AWARDS', { theme: T, size: 250, track: 0.08 });
    placeCanvas(sl, aw, PW / 2, 470, 1500, 300, 'AWARDS');
    txt(sl, (D.org || '') + ' ' + (D.month ? D.month + '월 ' : '') + '어워즈', { x: 1.5, y: 5.05, w: SW - 3, h: 0.7, size: 30, color: GRAD_NAME, cs: 4 });
    txt(sl, D.company || '', { x: 1.5, y: 6.25, w: SW - 3, h: 0.4, size: 14, bold: false, color: T.sub, cs: 3 });
    sl.addNotes('표지 — ' + (D.org || '') + ' ' + (D.month || '') + '월 어워즈');
    return sl;
  }
  function addIndex(pres, T, D, chapters) {
    var sl = pres.addSlide(), c = background(T, 'plain', 2); bgImg(sl, c);
    placeCanvas(sl, metalText('INDEX', { theme: T, size: 120, track: 0.18 }), 420, 300, 600, 160, 'INDEX');
    txt(sl, (D.year || '') + ' ' + (D.monthEn || ''), { x: 1.2, y: 3.0, w: 4, h: 0.5, size: 16, bold: false, color: T.sub, cs: 6 });
    var y0 = 1.55, gap = Math.min(1.05, 4.6 / Math.max(1, chapters.length));
    chapters.forEach(function (ch, i) {
      var y = y0 + i * gap;
      txt(sl, ('0' + (i + 1)).slice(-2), { x: 6.3, y: y, w: 1.0, h: 0.7, size: 34, color: GRAD_NAME, font: 'Cambria', align: 'left' });
      serifLine(sl, ch, { x: 7.4 / PX, y: y / PX, w: 5.0 / PX, h: 0.7 / PX }, { size: 32, align: 'left', track: 0.08, weight: 700, color: T.dark ? '#ebe5d6' : '#3b2e1c', anim: 'name' });
      sl.addShape('line', { x: 6.3, y: y + 0.78, w: 5.6, h: 0, line: { color: T.tableLine, width: 0.75 } });
    });
    sl.addNotes('목차');
  }
  function addDivider(pres, T, D, big, small, kicker, scene) {
    if (T.apex) {
      var sa = pres.addSlide(), word = tierWord(big); bgImg(sa, background(T, 'divider', 3 + big.length, scene));
      placeCanvas(sa, apexTitle(T, word, scene), PW / 2, 540, 1760, 260, big);
      if (small) serifLine(sa, small, { x: 200, y: 760, w: PW - 400, h: 60 }, { size: 34, track: 0.3, color: scene === 'gold' ? '#3a2a12' : '#e6e3da' });
      sa.addNotes(big + (small ? ' — ' + small : ''));
      return sa;
    }
    var sl = pres.addSlide(), c = background(T, 'divider', 3 + big.length), ctx = c.getContext('2d');
    if (T.key === 'emerald') crown(ctx, PW / 2, 300, 40, T);
    divider(ctx, PW / 2, 760, 260, T);
    bgImg(sl, c);
    placeCanvas(sl, plainText(kicker || kick(D, D.monthEn, D.brand), { size: 40, track: 0.4, color: T.dark ? '#e9dcb8' : '#7c6a4e', font: '"Cinzel", serif', weight: 700 }), PW / 2, 400, 1000, 50, 'kicker', 'line');
    var isLatin = /^[\x00-\x7F ]+$/.test(big);
    placeCanvas(sl, metalText(big, { theme: T, size: isLatin ? 190 : 150, track: isLatin ? 0.06 : 0.02, font: isLatin ? '"Cinzel", serif' : '"Noto Serif KR", serif' }), PW / 2, 560, 1500, 240, big);
    if (small) txt(sl, small, { x: 1.5, y: 5.55, w: SW - 3, h: 0.6, size: 22, color: T.ink, bold: false, cs: 2 });
    sl.addNotes(big + (small ? ' — ' + small : ''));
    return sl;
  }
  function addNotice(pres, T, D, lines) {
    var sl = pres.addSlide(), c = background(T, 'plain', 4); bgImg(sl, c);
    placeCanvas(sl, metalText('NOTICE', { theme: T, size: 96, track: 0.2 }), PW / 2, 190, 700, 130, 'NOTICE');
    txt(sl, '이달의 공지사항', { x: 1.5, y: 1.85, w: SW - 3, h: 0.5, size: 22, color: GRAD_NAME });
    var items = lines.map(function (l, i) { return { text: l, options: { bullet: { code: '25C6' }, breakLine: i < lines.length - 1, paraSpaceAfter: 10 } }; });
    sl.addText(items, { x: 2.0, y: 2.65, w: SW - 4, h: 4.2, fontFace: KFONT, fontSize: 20, color: T.ink, valign: 'top', isTextBox: true, fit: 'shrink', margin: 0 });
    sl.addNotes('공지사항');
  }
  function w3Title(T, p, gold) {
    var o = { theme: T, stops: gold ? APEX_GOLD : undefined, sheen: !T.apex };
    var head = metalText('3W', Object.assign({ size: 260, track: 0.02 }, o)), wk = metalText(String(p.weeks || '') + '주', Object.assign({ size: 200, font: '"Noto Serif KR", serif' }, o));
    var row = cv(head.width + wk.width + 60, Math.max(head.height, wk.height)), rc = row.getContext('2d');
    rc.drawImage(head, 0, row.height - head.height); rc.drawImage(wk, head.width + 60, row.height - wk.height - head.height * 0.04);
    return row;
  }
  function add3W(pres, T, D, p, photoImg) {
    if (T.apex) return apexPerson(pres, T, D, { kind: 'spot', seed: 30 + (p.weeks || 0), photo: photoImg, p: p, title: w3Title(T, p, true), alt: '3W ' + (p.weeks || '') + '주',
      line2: orgLine(p), line3: s(p.prize) ? '시상품 · ' + s(p.prize) : '', notes: '3W ' + (p.weeks || '') + '주 — ' + orgLine(p) + ' ' + nameLine(p) });
    var sl = pres.addSlide(), c = background(T, 'spot', 30 + (p.weeks || 0)), ctx = c.getContext('2d');
    var hasPhoto = !!photoImg, cx = hasPhoto ? 1240 : PW / 2;
    if (hasPhoto) { glow(ctx, 560, 560, 420, T.glow, 0.25); portrait(ctx, photoImg, 560, 560, 300, T); }
    divider(ctx, cx, 700, 300, T);
    bgImg(sl, c);
    placeCanvas(sl, plainText('3W AWARD', { size: 36, track: 0.45, color: T.dark ? '#e9dcb8' : '#7c6a4e', font: '"Cinzel", serif', weight: 700 }), cx, 210, 800, 50, '3W AWARD');
    placeCanvas(sl, w3Title(T, p), cx, 440, hasPhoto ? 1050 : 1300, 300, '3W ' + (p.weeks || '') + '주');
    var xIn = (cx * PX) - 4.5;
    placeName(sl, nameArt(T, p, { size: 96, org: true }), { x: cx - 640, y: 720, w: 1280, h: 200 }, 'center', nameAlt(p));
    if (s(p.prize)) serifLine(sl, '시상품 · ' + s(p.prize), { x: cx - 640, y: 935, w: 1280, h: 40 }, { size: 22, color: T.dark ? '#cfc4ab' : '#6e5a3c' });
    sl.addNotes('3W ' + (p.weeks || '') + '주 — ' + orgLine(p) + ' ' + nameLine(p));
    return sl;
  }
  function addRoster(pres, T, D, tier, people, photos, pageNo, pages, scene) {
    var sl = pres.addSlide(), c = background(T, 'roster', 50 + pageNo, scene), ctx = c.getContext('2d');
    var g = gridFor(people.length), cols = g[0], rows = g[1];
    var top = 330, bottom = T.apex ? 925 : 990, left = 150,   /* APEX — 왼쪽 아래 AAA 로고 자리를 비운다 */ right = PW - 150, gapX = 40, gapY = rows >= 3 ? 34 : 46;
    var pw = (right - left - gapX * (cols - 1)) / cols, ph = Math.min(220, (bottom - top - gapY * (rows - 1)) / rows);
    var gridH = rows * ph + (rows - 1) * gapY, oy = top + (bottom - top - gridH) / 2;
    var cells = [];
    people.forEach(function (p, i) {
      var r = Math.floor(i / cols), inRow = Math.min(cols, people.length - r * cols), rowW = inRow * pw + (inRow - 1) * gapX;
      var x = (PW - rowW) / 2 + (i % cols) * (pw + gapX), y = oy + r * (ph + gapY);
      plate(ctx, x, y, pw, ph, T, rows === 1);
      var ph0 = photos[i]; if (ph0) portrait(ctx, ph0, x + ph * 0.55, y + ph / 2, ph * 0.36, T);
      cells.push({ x: x, y: y, w: pw, h: ph, photo: !!ph0 });
    });
    bgImg(sl, c);
    var isLatin = /^[\x00-\x7F ]+$/.test(tier);
    if (T.apex) placeCanvas(sl, apexTitle(T, tierWord(tier), scene, isLatin ? 96 : 84), PW / 2, 228, 1400, 120, tier);
    else placeCanvas(sl, plainText(evName(D), { size: 30, track: 0.45, color: T.dark ? '#e9dcb8' : '#7c6a4e', font: '"Cinzel", serif', weight: 700 }), PW / 2, 140, 900, 40, evName(D), 'line');
    if (!T.apex) placeCanvas(sl, metalText(tier, { theme: T, size: isLatin ? 110 : 96, track: isLatin ? 0.08 : 0.02, font: isLatin ? '"Cinzel", serif' : '"Noto Serif KR", serif' }), PW / 2, 235, 1200, 130, tier);
    if (pages > 1) txt(sl, pageNo + ' / ' + pages, { x: SW - 1.6, y: SH - 0.62, w: 1.0, h: 0.3, size: 11, bold: false, color: T.sub, align: 'right' });
    var nameSize = rows === 1 ? 80 : rows === 2 ? 66 : rows === 3 ? 54 : 46;   // 성함 글자 높이(px) — 줄이 많을수록 작게
    people.forEach(function (p, i) {
      var b = cells[i], tx = b.photo ? b.x + b.h * 1.0 : b.x + 30, tw = b.photo ? b.w - b.h * 1.0 - 24 : b.w - 60;
      var align = b.photo ? 'left' : 'center';
      placeName(sl, nameArt(T, p, { size: nameSize, stops: nameStops(T, scene), org: true, align: align }), { x: tx, y: b.y + b.h * 0.12, w: tw, h: b.h * 0.76 }, align, nameAlt(p));
    });
    sl.addNotes(tier + (pages > 1 ? ' (' + pageNo + '/' + pages + ')' : '') + ' — ' + people.map(nameLine).join(', '));
  }
  function addSpot(pres, T, D, tier, p, photoImg, k) {   // 최상위 등급은 한 사람씩 무대에
    if (T.apex) return apexPerson(pres, T, D, { kind: 'spot', seed: 70 + k, photo: photoImg, p: p, title: apexTitle(T, tierWord(tier), 'person', 150), alt: tier, line2: orgLine(p), notes: tier + ' — ' + orgLine(p) + ' ' + nameLine(p) });
    var sl = pres.addSlide(), c = background(T, 'spot', 70 + k), ctx = c.getContext('2d');
    if (photoImg) { glow(ctx, PW / 2, 430, 360, T.glow, 0.3); portrait(ctx, photoImg, PW / 2, 430, 210, T); }
    else { laurel(ctx, PW / 2, 470, 250, T, 1); medal(ctx, PW / 2, 460, 130, T); }
    divider(ctx, PW / 2, 770, 280, T);
    bgImg(sl, c);
    placeCanvas(sl, plainText(tier, { size: 34, track: 0.45, color: T.dark ? '#e9dcb8' : '#7c6a4e', font: '"Cinzel", serif', weight: 700 }), PW / 2, 150, 1000, 50, tier);
    placeName(sl, nameArt(T, p, { size: 100, org: true }), { x: 200, y: 790, w: PW - 400, h: 210 }, 'center', nameAlt(p));
    sl.addNotes(tier + ' — ' + orgLine(p) + ' ' + nameLine(p));
    return sl;
  }
  function addReview(pres, T, D, r) {
    var sl = pres.addSlide(), c = background(T, 'table', 80); bgImg(sl, c);
    txt(sl, [s(r.unit), s(r.leader)].filter(Boolean).join('  '), { x: 0.9, y: 0.45, w: SW - 1.8, h: 0.6, size: 26, color: GRAD_NAME, align: 'left' });
    txt(sl, '지난달 돌아보기 · 이번 달 목표', { x: 0.9, y: 1.0, w: 6, h: 0.35, size: 13, bold: false, color: T.sub, align: 'left' });
    var hd = { fill: { color: T.tableHead }, color: T.dark ? 'F3E6C2' : '3B2E1C', bold: true, fontSize: 13, fontFace: KFONT, valign: 'middle', align: 'center' };
    var cell = { fill: { color: T.tableRow }, color: T.dark ? 'EDE3CF' : '3B2E1C', fontSize: 12, fontFace: KFONT, valign: 'top' };
    function nums(o) { return ['환산 ' + (s(o && o.amount) || '—'), '건수 ' + (s(o && o.count) || '—'), '도입 ' + (s(o && o.recruit) || '—')].join('   ·   '); }
    function block(x, label, o, a1, t1, a2, t2) {
      var rows = [
        [{ text: label, options: Object.assign({}, hd, { colspan: 2 }) }],
        [{ text: nums(o), options: Object.assign({}, cell, { colspan: 2, align: 'center', bold: true, color: T.dark ? 'F3E6C2' : '5E400B' }) }],
        [{ text: a1, options: Object.assign({}, hd, { fontSize: 12 }) }, { text: s(t1) || '—', options: cell }],
        [{ text: a2, options: Object.assign({}, hd, { fontSize: 12 }) }, { text: s(t2) || '—', options: cell }]
      ];
      sl.addTable(rows, { x: x, y: 1.55, w: 5.75, colW: [1.15, 4.6], rowH: [0.42, 0.42, 2.35, 2.35], border: { type: 'solid', color: T.tableLine, pt: 0.75 }, margin: 0.08 });
    }
    block(0.9, s(r.lastLabel) || '지난달 리뷰', r.last, '잘한 점', r.good, '아쉬운 점', r.bad);
    block(SW - 0.9 - 5.75, s(r.nextLabel) || '이번 달 목표', r.next, '영업 전략', r.plan, '도입 전략', r.recruitPlan);
    sl.addNotes('사업단 리뷰 — ' + [s(r.unit), s(r.leader)].join(' '));
  }
  function addMovie(sl, v, kind) { sl.addMedia({ type: 'video', data: v.dataUri, extn: v.ext, cover: v.poster, x: 0, y: 0, w: SW, h: SH, objectName: 'awd-vid-' + kind + '-' + (++OBJ_SEQ) }); }
  var VIDEO_NOTE = { mvp: 'MVP 소개 영상', open: '오프닝 영상', tier: '입장 영상' }, VIDEO_NEXT = { mvp: '발표 장으로', open: '표지로', tier: '등급 표지로' };
  function addVideo(pres, T, D, v, kind, label) {
    var sl = pres.addSlide(); sl.background = { color: '000000' }; kind = kind || 'mvp';
    addMovie(sl, v, kind);
    sl.addNotes((label ? label + ' ' : '') + VIDEO_NOTE[kind] + ' — 장이 열리면 저절로 재생됩니다 (' + Math.round(v.dur || VDUR) + '초). 끝나면 눌러서 ' + VIDEO_NEXT[kind] + '.');
    sl._awdVideo = true; return sl;
  }
  function addMvp(pres, T, D, m, photoImg, k) {
    if (T.apex) {
      var ca = s(m.category) || 'MVP', sa = apexPerson(pres, T, D, { kind: 'mvp', seed: 90 + k, photo: photoImg, p: m, title: apexTitle(T, ca, 'person', 150), alt: ca, line2: orgLine(m), line3: s(m.note),
        notes: ca + ' — ' + orgLine(m) + ' ' + nameLine(m) + (s(m.note) ? ' · ' + s(m.note) : '') });
      sa._awdReveal = true; return sa;
    }
    var sl = pres.addSlide(), c = background(T, 'mvp', 90 + k), ctx = c.getContext('2d');
    beams(ctx, PW, PH, T, 3, 0.18, -10, 0.12);
    laurel(ctx, PW / 2, 530, 235, T, 1);
    if (photoImg) portrait(ctx, photoImg, PW / 2, 520, 165, T); else { medal(ctx, PW / 2, 540, 120, T); crown(ctx, PW / 2, 372, 40, T); }
    bgImg(sl, c);
    var cat = s(m.category) || 'MVP', isLatin = /^[\x00-\x7F ]+$/.test(cat);
    placeCanvas(sl, metalText(cat, { theme: T, size: 120, track: isLatin ? 0.08 : 0.03, font: isLatin ? '"Cinzel", serif' : '"Noto Serif KR", serif' }), PW / 2, 175, 1300, 150, cat);
    placeName(sl, nameArt(T, m, { size: 110, org: true }), { x: 160, y: 775, w: PW - 320, h: 210 }, 'center', nameAlt(m));
    if (s(m.note)) serifLine(sl, s(m.note), { x: 200, y: 990, w: PW - 400, h: 40 }, { size: 22, color: T.dark ? '#cfc4ab' : '#6e5a3c' });
    sl.addNotes(cat + ' — ' + orgLine(m) + ' ' + nameLine(m) + (s(m.note) ? ' · ' + s(m.note) : ''));
    sl._awdReveal = true; return sl;
  }
  function closingBg(T) { var c = background(T, 'cover', 99, 'sparkle'); if (!T.apex) divider(c.getContext('2d'), PW / 2, 700, 300, T); return c; }
  function addClosing(pres, T, D, v) {   // v = 마무리 불꽃 영상 (있으면 바탕 위에서 되풀이)
    var sl = pres.addSlide(); bgImg(sl, closingBg(T));
    if (v) addMovie(sl, v, 'close');
    placeCanvas(sl, metalText('CONGRATULATIONS', { theme: T, stops: T.coverMetal, size: 150, track: T.apex ? 0.14 : 0.06, sheen: !T.apex }), PW / 2, 470, 1700, 200, 'CONGRATULATIONS');
    placeName(sl, { c: engrave(T, '수상하신 모든 분께 축하를 드립니다', 84, 700, 0.12, T.apex ? APEX_SILVER : T.metal), k: 2 }, { x: 200, y: 720, w: PW - 400, h: 90 }, 'center', '수상하신 모든 분께 축하를 드립니다');
    serifLine(sl, [D.org, D.year, D.month ? D.month + '월' : ''].map(s).filter(Boolean).join('  ·  '), { x: 200, y: 830, w: PW - 400, h: 44 }, { size: 22, track: 0.3, color: T.dark ? '#d9cba6' : '#6e5a3c' });
    sl.addNotes('마무리' + (v ? ' — 뒤에서 불꽃이 저절로 계속 터집니다 (소리 없음)' : ''));
  }

  /* ───────────── 다 만든 뒤 손질 (장 넘김 · 영상 자동 재생 · 금빛 글) ───────────── */
  function gradXml(stops) {
    var pos = [0, 42000, 58000, 100000];
    return '<a:gradFill flip="none" rotWithShape="1"><a:gsLst>' + stops.map(function (c, i) { return '<a:gs pos="' + pos[i] + '"><a:srgbClr val="' + c + '"/></a:gs>'; }).join('') +
      '</a:gsLst><a:lin ang="5400000" scaled="1"/></a:gradFill>';
  }
  /* 자동 효과 — 장이 열리면 저절로 (클릭 애니메이션 없음 · 발표자는 누르지 않아도 된다).
     media = {spid, ms, loop} 이면 영상도 같이 저절로 튼다. */
  var FX = { title: { e: 'zoom', ms: 900, step: 350 }, photo: { e: 'fade', ms: 1000, step: 300 }, band: { e: 'fade', ms: 1000, step: 0 }, name: { e: 'float', ms: 800, step: 180 }, line: { e: 'fade', ms: 700, step: 150 } };
  function fxPar(id, spid, e, ms, delay, node) {
    var n = id, tg = '<p:tgtEl><p:spTgt spid="' + spid + '"/></p:tgtEl>';
    var pre = e === 'zoom' ? 'presetID="53" presetClass="entr" presetSubtype="16"' : e === 'float' ? 'presetID="42" presetClass="entr" presetSubtype="0"' : 'presetID="10" presetClass="entr" presetSubtype="0"';
    function anim(attr, from, to) {
      return '<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="' + (n++) + '" dur="' + ms + '" fill="hold"/>' + tg + '<p:attrNameLst><p:attrName>' + attr + '</p:attrName></p:attrNameLst></p:cBhvr>' +
        '<p:tavLst><p:tav tm="0"><p:val><p:strVal val="' + from + '"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="' + to + '"/></p:val></p:tav></p:tavLst></p:anim>';
    }
    var x = '<p:par><p:cTn id="' + (n++) + '" ' + pre + ' fill="hold" nodeType="' + node + '"><p:stCondLst><p:cond delay="' + delay + '"/></p:stCondLst><p:childTnLst>' +
      '<p:set><p:cBhvr><p:cTn id="' + (n++) + '" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>' + tg + '<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>';
    if (e === 'zoom') x += anim('ppt_w', '#ppt_w*0.6', '#ppt_w') + anim('ppt_h', '#ppt_h*0.6', '#ppt_h');
    if (e === 'float') x += anim('ppt_x', '#ppt_x', '#ppt_x') + anim('ppt_y', '#ppt_y+.06', '#ppt_y');
    x += '<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="' + (n++) + '" dur="' + ms + '"/>' + tg + '</p:cBhvr></p:animEffect></p:childTnLst></p:cTn></p:par>';
    return { x: x, n: n };
  }
  function timingFx(items, media, reveal) {
    var id = 5, kids = '', d = 300, first = true, named = false;
    if (media) {
      kids += '<p:par><p:cTn id="' + (id++) + '" presetID="1" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="afterEffect"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>' +
        '<p:cmd type="call" cmd="playFrom(0.0)"><p:cBhvr><p:cTn id="' + (id++) + '" dur="' + media.ms + '" fill="hold"/><p:tgtEl><p:spTgt spid="' + media.spid + '"/></p:tgtEl></p:cBhvr></p:cmd></p:childTnLst></p:cTn></p:par>';
      first = false;
    }
    items.forEach(function (it) {
      var f = FX[it.kind]; if (!f) return;
      if (it.kind === 'name' && !named) { named = true; if (reveal) d += 500; }   // 발표 장 — 이름은 한 박자 뒤에
      var r = fxPar(id, it.spid, f.e, f.ms, d, first ? 'afterEffect' : 'withEffect'); kids += r.x; id = r.n; first = false; d += f.step;
    });
    if (!kids) return '';
    var x = '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>' +
      '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>' +
      '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>' +
      '<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>' + kids + '</p:childTnLst></p:cTn></p:par>' +
      '</p:childTnLst></p:cTn></p:par>' +
      '</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>' +
      '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>';
    if (media) x += '<p:video><p:cMediaNode vol="80000"><p:cTn id="' + (id++) + '"' + (media.loop ? ' repeatCount="indefinite"' : '') + ' fill="hold" display="0"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst></p:cTn>' +
      '<p:tgtEl><p:spTgt spid="' + media.spid + '"/></p:tgtEl></p:cMediaNode></p:video>';
    return x + '</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>';
  }
  /* 장 넘김 — 화려한 것은 PowerPoint 2010 뒤의 것이라, 못 읽는 프로그램은 mc:Fallback 의 페이드로 넘어간다 */
  var TRANS = { prestige: ['p15', '<p15:prstTrans prst="prestige"/>', 2000], curtains: ['p15', '<p15:prstTrans prst="curtains"/>', 2200], glitter: ['p14', '<p14:glitter pattern="hexagon"/>', 1800], flash: ['p14', '<p14:flash/>', 900] };
  function transXml(kind, on) {
    var fb = kind === 'black' || (!on && kind === 'flash') ? '<p:transition spd="slow"><p:fade thruBlk="1"/></p:transition>' : '<p:transition spd="slow"><p:fade/></p:transition>', t = TRANS[kind];
    if (!on || !t) return fb;
    return '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" xmlns:p15="http://schemas.microsoft.com/office/powerpoint/2012/main" Requires="' + t[0] + '">' +
      '<p:transition spd="slow" p14:dur="' + t[2] + '">' + t[1] + '</p:transition></mc:Choice><mc:Fallback>' + fb + '</mc:Fallback></mc:AlternateContent>';
  }
  function postProcess(buf, T, meta, fx) {
    fx = fx || {};
    return G.JSZip.loadAsync(buf).then(function (zip) {
      Object.keys(zip.files).forEach(function (n) { if (zip.files[n].dir) delete zip.files[n]; });   // 폴더 항목 — 클라우드 드라이브가 못 여는 일이 있다
      var names = Object.keys(zip.files).filter(function (n) { return /^ppt\/slides\/slide\d+\.xml$/.test(n); });
      return Promise.all(names.map(function (n) {
        var idx = +n.match(/slide(\d+)\.xml/)[1], m = meta[idx - 1] || {};
        return zip.file(n).async('string').then(function (x) {
          x = x.split('<a:solidFill><a:srgbClr val="' + GRAD_NAME + '"/></a:solidFill>').join(gradXml(T.nameGrad));
          x = x.split('<a:solidFill><a:srgbClr val="' + GRAD_SOFT + '"/></a:solidFill>').join(gradXml(T.softGrad));
          x = x.split('val="' + GRAD_NAME + '"').join('val="' + T.nameGrad[1] + '"').split('val="' + GRAD_SOFT + '"').join('val="' + T.softGrad[1] + '"');
          var tr = transXml(m.tr || (m.reveal || m.video ? 'black' : ''), fx.trans !== false);
          var items = [], media = null, re = /<p:cNvPr id="(\d+)" name="awd-(title|photo|band|name|line|vid)-(?:([a-z]+)-)?\d+"/g, mm;
          while ((mm = re.exec(x))) { if (mm[2] === 'vid') media = { spid: mm[1], ms: Math.round((m.ms || VDUR * 1000)), loop: mm[3] === 'close' }; else items.push({ spid: mm[1], kind: mm[2] }); }
          var tm = timingFx(fx.anim === false ? [] : items, m.video ? media : null, m.reveal);
          x = x.replace(/<p:timing>[\s\S]*?<\/p:timing>/, '').replace(/<p:transition[\s\S]*?(<\/p:transition>|\/>)/, '');
          x = x.replace('</p:clrMapOvr>', '</p:clrMapOvr>' + tr + tm);
          if (x.indexOf(tr) < 0) x = x.replace('</p:sld>', tr + tm + '</p:sld>');
          zip.file(n, x, { createFolders: false });
        });
      })).then(function () {
        /* 🍎 키노트용이면 바탕 글꼴 표(한글 → 맑은 고딕)도 맥 기본 고딕으로 (판 X1098) */
        if (!fx.mac || !zip.file('ppt/theme/theme1.xml')) return;
        return zip.file('ppt/theme/theme1.xml').async('string').then(function (t) { zip.file('ppt/theme/theme1.xml', t.split('typeface="맑은 고딕"').join('typeface="Apple SD Gothic Neo"'), { createFolders: false }); });
      }).then(function () { return zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', compression: 'DEFLATE' }); });
    });
  }

  /* ───────────── 한 벌 만들기 ───────────── */
  function loadImg(src) {
    return new Promise(function (res) { if (!src) return res(null); var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = src; });
  }
  function blobToDataUri(b) { return new Promise(function (res) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.readAsDataURL(b); }); }
  var MONTH_EN = ['', 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];

  /* D = { org, company, year, month, notices:[문장], w3:[{name,title,unit,branch,weeks,prize,photo}],
           tiers:[등급 이름 순서 — 낮은 것부터], clubs:[{tier,name,title,unit,branch,photo}],
           reviews:[{unit,leader,last:{amount,count,recruit},good,bad,next:{…},plan,recruitPlan}],
           mvps:[{category,name,title,unit,branch,note,photo}] }
     photo 는 dataURL. opts = { theme, video:true, onStep(msg, frac),
       fx:{ open 오프닝 영상 · tier 등급 입장 영상 · close 마무리 불꽃 · anim 자동 등장 효과 · trans 화려한 장 넘김 } } */
  function build(D, opts) {
    opts = opts || {}; var T = THEMES[opts.theme] || THEMES.noir, step = opts.onStep || function () {}, warns = [];
    var fx = Object.assign({ open: false, tier: false, close: false, anim: true, trans: true }, opts.fx || {}); OBJ_SEQ = 0;
    /* 🍎 맥 키노트용 (판 X1098 · 「맥북에서 안된다 — PPT가 키노트에서 깨짐」) — 키노트가 못 읽는 세 가지를 뺀다:
       PowerPoint 2010 뒤의 화려한 장 넘김(프레스티지·커튼·번쩍) → 페이드 · 자동 등장 효과 → 없음 ·
       글꼴 「맑은 고딕」(맥에 없음) → 맥 기본 「Apple SD Gothic Neo」. 영상은 그대로(MP4 · H.264 · AAC — 키노트가 읽는 꼴). */
    KFONT = opts.mac ? 'Apple SD Gothic Neo' : '맑은 고딕'; AAC_ONLY = !!opts.mac;
    if (opts.mac) { fx.trans = false; fx.anim = false; fx.mac = true; }
    function warn(m) { if (warns.indexOf(m) < 0) warns.push(m); }
    D = Object.assign({}, D); D.monthEn = D.monthEn || MONTH_EN[+D.month || 0] || '';
    var artReady = T.apex ? loadArt().then(function (miss) { if (miss.length) warn('APEX 바탕 그림 ' + miss.length + '개를 못 불러와 그 자리는 어두운 바탕으로 대신했습니다 (' + miss.join(', ') + ') — 인터넷이 이어진 상태에서 화면을 다시 열어 주세요'); }) : Promise.resolve();
    var all = [].concat(D.w3 || [], D.clubs || [], D.mvps || []);
    /* 명조는 글자 묶음마다 따로 내려오므로 <b>실제로 쓸 글자</b>로 부른다 — 안 그러면 처음 보는 성씨만 고딕으로 빠진다 */
    var used = 'AWARDS 가나다 주 수상하신 모든 분께 축하를 드립니다 어워즈 월 ' + [D.org, D.company].concat(all.map(function (p) { return [p.name, p.title, p.unit, p.branch, p.tier, p.category, p.note, p.prize].join(' '); })).join(' ');
    var fontsReady = (document.fonts && document.fonts.load) ? Promise.all(['900 40px "Cinzel"', '700 40px "Cinzel"', '900 40px "Noto Serif KR"', '700 40px "Noto Serif KR"', '500 40px "Noto Serif KR"'].map(function (f) { return document.fonts.load(f, used); })).then(function () {
      if (!serifReady()) warn('명조 글꼴(Noto Serif KR)을 못 받아 이름이 기본 글꼴로 새겨졌습니다 — 인터넷이 이어진 상태에서 다시 만들어 주세요');
    }).catch(function () {}) : Promise.resolve();
    return Promise.all([artReady, fontsReady]).then(function () { return Promise.all(all.map(function (p) { return loadImg(p.photo); })); }).then(function (imgs) {
      var photoOf = new Map(); all.forEach(function (p, i) { photoOf.set(p, imgs[i]); });
      var videos = [], vOpen = null, vClose = null, vTier = {};
      var mvps = (D.mvps || []).filter(function (m) { return s(m.name); });
      var clubs = (D.clubs || []).filter(function (p) { return s(p.name) && s(p.tier); });
      var order = (D.tiers && D.tiers.length ? D.tiers.slice() : []);
      clubs.forEach(function (p) { if (order.indexOf(s(p.tier)) < 0) order.push(s(p.tier)); });
      function inTier(tier) { return clubs.filter(function (p) { return s(p.tier) === tier; }); }
      /* 굽을 영상 — 차례대로 하나씩 (한꺼번에 굽으면 폰이 버거워한다) */
      var jobs = [];
      if (fx.open) jobs.push({ label: '오프닝 영상', clip: function () { return openClip(T, D); }, put: function (v) { vOpen = v; } });
      var filled = order.filter(function (t) { return inTier(t).length; });   // 사람이 있는 등급 — 낮은 것부터 · 올라갈수록 입장 영상이 커진다
      if (fx.tier && clubs.length) order.forEach(function (tier, ti) {
        var n = inTier(tier).length; if (!n) return;
        var lv = filled.length > 1 ? filled.indexOf(tier) / (filled.length - 1) : 1;
        jobs.push({ label: tierWord(tier) + ' 입장 영상', clip: function () { return tierClip(T, D, tier, tierScene(ti, order.length), n, lv); }, put: function (v) { vTier[tier] = v; } });
      });
      if (opts.video !== false) mvps.forEach(function (m, i) {
        jobs.push({ label: 'MVP 소개 영상 · ' + (s(m.category) || 'MVP'), clip: function () { return introClip(T, { category: s(m.category) || 'MVP', year: D.year, eventEn: evName(D) }); }, put: function (v) { videos[i] = v; } });
      });
      if (fx.close) jobs.push({ label: '마무리 불꽃 영상', clip: function () { return closeClip(T, D); }, put: function (v) { vClose = v; } });
      var chain = Promise.resolve();
      jobs.forEach(function (j, i) {
        chain = chain.then(function () {
          step(j.label + ' 만드는 중 (' + (i + 1) + '/' + jobs.length + ')', 0.1 + 0.6 * i / jobs.length);
          return makeClipBest(j.clip(), function (f) { step(null, 0.1 + 0.6 * (i + f) / jobs.length); })
            .then(function (v) {
              if (v.ext !== 'mp4') { warn('이 브라우저는 MP4 영상을 못 만들어 영상을 넣지 않았습니다 (PowerPoint 는 webm 을 못 틉니다) — 크롬·엣지 최신에서 다시 만들어 주세요'); return; }
              return blobToDataUri(v.blob).then(function (u) { v.dataUri = u.replace(/^data:/, ''); j.put(v); });
            }, function (e) { warn('「' + j.label + '」 을 못 만들었습니다 (' + (e && e.message || e) + ') — 그 영상 없이 넣었습니다'); });
        });
      });
      return chain.then(function () {
        var vs = [vOpen, vClose].concat(videos, Object.keys(vTier).map(function (k) { return vTier[k]; })).filter(Boolean), loud = vs.filter(function (v) { return !v.silent; });
        if (opts.mac && loud.some(function (v) { return v.audio !== 'aac'; })) warn('이 브라우저는 소리를 AAC 로 못 만들어, 키노트가 틀 수 있게 영상을 소리 없이 넣었습니다 — 맥의 사파리·크롬에서 만들면 소리까지 들어갑니다');
        else if (loud.some(function (v) { return v.audio !== 'aac'; })) warn('이 브라우저는 소리를 AAC 로 못 만들어 ' + (loud.some(function (v) { return v.audio === 'opus'; }) ? 'Opus 로' : '소리 없이') + ' 넣었습니다 — 윈도 PowerPoint 에서 소리가 안 날 수 있습니다. 크롬·엣지(윈도·맥)에서 만들면 AAC 로 들어갑니다');
        if (vs.some(function (v) { return v.how === 'recorder'; })) warn('이 브라우저는 영상을 빨리 굽지 못해 실제 시간만큼 녹화했습니다 — 조각 MP4 라 PowerPoint 에 따라 안 열릴 수 있습니다. 크롬·엣지 최신을 권합니다');
        step('슬라이드 그리는 중', 0.75);
        var pres = new G.PptxGenJS(); pres.layout = 'LAYOUT_WIDE'; pres.title = (D.org || '') + ' ' + (D.month || '') + '월 어워즈';
        pres.theme = { headFontFace: KFONT, bodyFontFace: KFONT };
        var meta = [];
        function mark(o) { meta.push(o || {}); }
        function vidMark(v) { return { video: true, ms: Math.round(v.dur * 1000), tr: 'black' }; }
        var chapters = [];
        var notices = (D.notices || []).map(s).filter(Boolean), w3 = (D.w3 || []).filter(function (p) { return s(p.name); });
        var reviews = (D.reviews || []).filter(function (r) { return s(r.unit) || s(r.leader); });
        if (notices.length) chapters.push('공지사항'); if (w3.length) chapters.push('3W 시상'); if (clubs.length) chapters.push(kick(D, evName(D)));
        if (reviews.length) chapters.push('사업단 리뷰'); if (mvps.length) chapters.push('MVP');
        if (vOpen) { addVideo(pres, T, D, vOpen, 'open'); mark(vidMark(vOpen)); }
        addCover(pres, T, D); mark({ tr: 'prestige' });
        if (chapters.length > 1) { addIndex(pres, T, D, chapters); mark(); }
        if (notices.length) { addNotice(pres, T, D, notices); mark(); }
        if (w3.length) {
          addDivider(pres, T, D, '3W', '3W 시상', kick(D, D.monthEn, D.brand), 'black'); mark({ tr: 'curtains' });
          w3.slice().sort(function (a, b) { return (+a.weeks || 0) - (+b.weeks || 0); }).forEach(function (p) { add3W(pres, T, D, p, photoOf.get(p)); mark(); });
        }
        if (clubs.length) {
          addDivider(pres, T, D, 'AWARDS', null, kick(D, D.monthEn, D.brand), 'sparkle'); mark({ tr: 'glitter' });
          order.forEach(function (tier, ti) {
            var ppl = inTier(tier); if (!ppl.length) return;
            var top = ti === order.length - 1 && ppl.length <= 6;
            var sc = tierScene(ti, order.length);
            if (vTier[tier]) { addVideo(pres, T, D, vTier[tier], 'tier', tier); mark(vidMark(vTier[tier])); }
            addDivider(pres, T, D, tier, ppl.length + '분', evName(D), sc); mark({ tr: vTier[tier] ? '' : 'curtains' });   // 입장 영상이 이 모습으로 멈추므로 그 뒤엔 조용히 이어 붙인다
            var pages = chunk(ppl, 12);
            pages.forEach(function (pg, k) { addRoster(pres, T, D, tier, pg, pg.map(function (p) { return photoOf.get(p); }), k + 1, pages.length, sc); mark(); });
            if (top) ppl.forEach(function (p, k) { addSpot(pres, T, D, tier, p, photoOf.get(p), k); mark({ reveal: true, tr: 'flash' }); });
          });
        }
        if (reviews.length) { addDivider(pres, T, D, '사업단 리뷰', null, 'BUSINESS REVIEW', 'black'); mark({ tr: 'curtains' }); reviews.forEach(function (r) { addReview(pres, T, D, r); mark(); }); }
        if (mvps.length) {
          addDivider(pres, T, D, 'THE MVP', '올해를 빛낸 주인공', kick(D, evName(D)), 'navySoft'); mark({ tr: 'curtains' });
          mvps.forEach(function (m, i) {
            if (videos[i]) { addVideo(pres, T, D, videos[i], 'mvp'); mark(vidMark(videos[i])); }
            addMvp(pres, T, D, m, photoOf.get(m), i); mark({ reveal: true, tr: 'flash' });
          });
        }
        addClosing(pres, T, D, vClose); var cm = { tr: 'prestige' }; if (vClose) { cm = vidMark(vClose); cm.tr = 'prestige'; } mark(cm);
        step('파일로 묶는 중', 0.9);
        return pres.write({ outputType: 'arraybuffer' }).then(function (buf) { return postProcess(buf, T, meta, fx); })
          .then(function (blob) { step('완성', 1); return { blob: blob, slides: meta.length, videos: videos.filter(Boolean).length, clips: vs.length, videoAudio: (videos.filter(Boolean)[0] || {}).audio || '', videoHow: (videos.filter(Boolean)[0] || {}).how || '', warns: warns }; });
      });
    });
  }

  G.AWD = { serifReady: serifReady, loadArt: loadArt, tierScene: tierScene, ART: ART, makeIntroBest: makeIntroBest, wcSupport: wcSupport, THEMES: THEMES, THEME_KEYS: THEME_KEYS, build: build, makeIntro: makeIntro, background: background, metalText: metalText, mvpSub: mvpSub, _introFrame: introFrame, _introCache: introCache, VDUR: VDUR,
    _clips: { open: openClip, tier: tierClip, close: closeClip }, tierLook: tierLook, makeClipBest: makeClipBest, OPEN_DUR: OPEN_DUR, TIER_DUR: TIER_DUR, CLOSE_DUR: CLOSE_DUR };
})(window);

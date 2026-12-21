/* 3W 배너 — 사진 배경 걷기 한 벌 (판 X1095 · 2026-12-21)
   🏆 금박 세로 배너(banner.html)와 📱 인스타 스토리 배너(시상카드/index.html)가 <b>같은 것</b>을 씁니다 (CLAUDE.md 5번).
   원래 banner.html 안에 있던 그대로 옮겼습니다 — 고치면 두 화면이 같이 바뀝니다.
   ★ 얼굴 안쪽 픽셀은 원본 그대로 (판 X681 「얼굴의 원본은 절대 건드리지 말고」) · 사진은 서버로 안 갑니다. */
'use strict';
function bnClamp(v, a, b){ return v < a ? a : (v > b ? b : v); }

/* 가우스 흐림: 상자 흐림 세 번 (가장자리는 끝값을 늘려 씀) */
function bnBoxes(sigma){
  var n = 3, wI = Math.sqrt(12*sigma*sigma/n + 1), wl = Math.floor(wI); if (wl % 2 === 0) wl--;
  var wu = wl + 2, m = Math.round((12*sigma*sigma - n*wl*wl - 4*n*wl - 3*n)/(-4*wl - 4)), r = [];
  for (var i = 0; i < n; i++) r.push(((i < m ? wl : wu) - 1) / 2);
  return r;
}
function bnBlurH(s, d, w, h, r){
  var inv = 1/(2*r+1);
  for (var y = 0; y < h; y++){
    var o = y*w, acc = 0, x;
    for (x = -r-1; x < r; x++) acc += s[o + bnClamp(x, 0, w-1)];
    for (x = 0; x < w; x++){ acc += s[o + Math.min(x+r, w-1)] - s[o + Math.max(x-r-1, 0)]; d[o+x] = acc*inv; }
  }
}
function bnBlurV(s, d, w, h, r){
  var inv = 1/(2*r+1);
  for (var x = 0; x < w; x++){
    var acc = 0, y;
    for (y = -r-1; y < r; y++) acc += s[bnClamp(y, 0, h-1)*w + x];
    for (y = 0; y < h; y++){ acc += s[Math.min(y+r, h-1)*w + x] - s[Math.max(y-r-1, 0)*w + x]; d[y*w+x] = acc*inv; }
  }
}
function bnGauss(src, w, h, sigma){
  var out = new Float32Array(src);
  if (sigma < 0.4) return out;
  var tmp = new Float32Array(src.length), bx = bnBoxes(sigma);
  for (var i = 0; i < 3; i++){
    var r = Math.max(1, Math.round(bx[i]));
    bnBlurH(out, tmp, w, h, r); bnBlurV(tmp, out, w, h, r);
  }
  return out;
}
/* 최소·최대 거르개 (가로·세로 따로) */
function bnMinMax(src, w, h, r, isMax){
  var tmp = new Float32Array(src.length), out = new Float32Array(src.length), x, y, k, v, b;
  for (y = 0; y < h; y++) for (x = 0; x < w; x++){
    b = src[y*w+x];
    for (k = -r; k <= r; k++){ v = src[y*w + bnClamp(x+k, 0, w-1)]; if (isMax ? v > b : v < b) b = v; }
    tmp[y*w+x] = b;
  }
  for (y = 0; y < h; y++) for (x = 0; x < w; x++){
    b = tmp[y*w+x];
    for (k = -r; k <= r; k++){ v = tmp[bnClamp(y+k, 0, h-1)*w + x]; if (isMax ? v > b : v < b) b = v; }
    out[y*w+x] = b;
  }
  return out;
}

/* ---------------- ① 배경 걷기 (사진 한 장에 한 번) ---------------- */
function bnCutout(img, t0){
  var maxSide = 1400, sc = Math.min(1, maxSide/Math.max(img.naturalWidth, img.naturalHeight));
  var w = Math.round(img.naturalWidth*sc), h = Math.round(img.naturalHeight*sc);
  var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  var cx = cv.getContext('2d'); cx.drawImage(img, 0, 0, w, h);
  var d = cx.getImageData(0, 0, w, h).data, n = w*h, i, x, y;
  var R = new Float32Array(n), G = new Float32Array(n), B = new Float32Array(n), na = new Float32Array(n);
  var transp = 0;
  for (i = 0; i < n; i++){ R[i] = d[i*4]; G[i] = d[i*4+1]; B[i] = d[i*4+2]; na[i] = d[i*4+3]/255; if (d[i*4+3] < 250) transp++; }
  var out = {w:w, h:h, R:R, G:G, B:B, a:na};
  if (transp > n*0.02) return out;            /* 이미 배경을 지운 PNG */

  /* 바탕색 기준: 위쪽 띠 + 위쪽 절반의 양옆 띠 */
  var samp = [], bw = Math.max(4, Math.round(w*0.04)), bh = Math.max(4, Math.round(h*0.04));
  for (y = 0; y < h*0.55; y += 2) for (x = 0; x < w; x += 2){
    if (y < bh || x < bw || x >= w-bw){ i = y*w+x; samp.push([R[i], G[i], B[i]]); }
  }
  function med(c){ var a = samp.map(function(p){ return p[c]; }).sort(function(p, q){ return p-q; }); return a[a.length>>1]; }
  var ref = [med(0), med(1), med(2)];
  /* 바탕으로 보이는 점만 모아 성긴 판에서 흐림 → 자리마다 바탕색 */
  var CS = 8, gw = Math.ceil(w/CS), gh = Math.ceil(h/CS), gn = gw*gh;
  var sR = new Float32Array(gn), sG = new Float32Array(gn), sB = new Float32Array(gn), sC = new Float32Array(gn), cnt = new Float32Array(gn);
  var gm = [0,0,0], gc = 0;
  for (y = 0; y < h; y++) for (x = 0; x < w; x++){
    i = y*w+x;
    var dr = R[i]-ref[0], dg = G[i]-ref[1], db = B[i]-ref[2];
    var isbg = (dr*dr+dg*dg+db*db) < 38*38;
    var c = ((y/CS)|0)*gw + ((x/CS)|0); cnt[c]++;
    if (isbg){ sR[c] += R[i]; sG[c] += G[i]; sB[c] += B[i]; sC[c]++; gm[0] += R[i]; gm[1] += G[i]; gm[2] += B[i]; gc++; }
  }
  gc = Math.max(gc, 1); gm = [gm[0]/gc, gm[1]/gc, gm[2]/gc];
  for (i = 0; i < gn; i++){ var cc = Math.max(cnt[i], 1); sR[i] /= cc; sG[i] /= cc; sB[i] /= cc; sC[i] /= cc; }
  sR = bnGauss(sR, gw, gh, 5); sG = bnGauss(sG, gw, gh, 5); sB = bnGauss(sB, gw, gh, 5); sC = bnGauss(sC, gw, gh, 5);
  var bR = new Float32Array(gn), bG = new Float32Array(gn), bB = new Float32Array(gn);
  for (i = 0; i < gn; i++){
    var den = sC[i], wg = bnClamp(den/0.05, 0, 1), dd = den + 1e-4;
    bR[i] = (sR[i]/dd)*wg + gm[0]*(1-wg); bG[i] = (sG[i]/dd)*wg + gm[1]*(1-wg); bB[i] = (sB[i]/dd)*wg + gm[2]*(1-wg);
  }
  var bgR = new Float32Array(n), bgG = new Float32Array(n), bgB = new Float32Array(n);
  for (y = 0; y < h; y++){
    var fy = bnClamp(y/CS - 0.5, 0, gh-1), y0 = Math.floor(fy), y1 = Math.min(y0+1, gh-1), ty = fy - y0;
    for (x = 0; x < w; x++){
      var fx = bnClamp(x/CS - 0.5, 0, gw-1), x0 = Math.floor(fx), x1 = Math.min(x0+1, gw-1), tx = fx - x0;
      var a00 = y0*gw+x0, a01 = y0*gw+x1, a10 = y1*gw+x0, a11 = y1*gw+x1;
      i = y*w+x;
      bgR[i] = (bR[a00]*(1-tx)+bR[a01]*tx)*(1-ty) + (bR[a10]*(1-tx)+bR[a11]*tx)*ty;
      bgG[i] = (bG[a00]*(1-tx)+bG[a01]*tx)*(1-ty) + (bG[a10]*(1-tx)+bG[a11]*tx)*ty;
      bgB[i] = (bB[a00]*(1-tx)+bB[a01]*tx)*(1-ty) + (bB[a10]*(1-tx)+bB[a11]*tx)*ty;
    }
  }
  /* 바탕과 얼마나 다른가 → 부드러운 알파 */
  var core = new Uint8Array(n);
  for (i = 0; i < n; i++){
    var e1 = R[i]-bgR[i], e2 = G[i]-bgG[i], e3 = B[i]-bgB[i];
    na[i] = bnClamp((Math.sqrt(e1*e1+e2*e2+e3*e3) - t0)/34, 0, 1);
    core[i] = na[i] > 0.5 ? 1 : 0;
  }
  /* 가장 큰 덩어리만 · 속 구멍 메우기 */
  var lab = new Int32Array(n), q = new Int32Array(n), best = 0, bestSz = 0, L = 0, qh, qt, p, sizes = [0];
  for (i = 0; i < n; i++){
    if (!core[i] || lab[i]) continue;
    L++; qh = 0; qt = 0; q[qt++] = i; lab[i] = L; var sz = 0;
    while (qh < qt){
      p = q[qh++]; sz++; x = p % w; y = (p/w)|0;
      if (x > 0 && core[p-1] && !lab[p-1]){ lab[p-1] = L; q[qt++] = p-1; }
      if (x < w-1 && core[p+1] && !lab[p+1]){ lab[p+1] = L; q[qt++] = p+1; }
      if (y > 0 && core[p-w] && !lab[p-w]){ lab[p-w] = L; q[qt++] = p-w; }
      if (y < h-1 && core[p+w] && !lab[p+w]){ lab[p+w] = L; q[qt++] = p+w; }
    }
    sizes[L] = sz;
    if (sz > bestSz){ bestSz = sz; best = L; }
  }
  /* 큰 덩어리는 다 남긴다 — 흰 배경에 흰 셔츠면 목이 끊겨 머리와 몸이 두 덩어리가 되는데,
     가장 큰 것 하나만 남기면 머리가 통째로 지워졌다 (판 X897). 작은 티끌(10% 아래)만 버린다 */
  for (i = 0; i < n; i++) core[i] = (lab[i] && sizes[lab[i]] >= bestSz*0.1) ? 1 : 0;
  var seen = new Uint8Array(n); qh = 0; qt = 0;
  for (x = 0; x < w; x++){ [x, (h-1)*w+x].forEach(function(s){ if (!core[s] && !seen[s]){ seen[s] = 1; q[qt++] = s; } }); }
  for (y = 0; y < h; y++){ [y*w, y*w+w-1].forEach(function(s){ if (!core[s] && !seen[s]){ seen[s] = 1; q[qt++] = s; } }); }
  while (qh < qt){
    p = q[qh++]; x = p % w; y = (p/w)|0;
    if (x > 0 && !core[p-1] && !seen[p-1]){ seen[p-1] = 1; q[qt++] = p-1; }
    if (x < w-1 && !core[p+1] && !seen[p+1]){ seen[p+1] = 1; q[qt++] = p+1; }
    if (y > 0 && !core[p-w] && !seen[p-w]){ seen[p-w] = 1; q[qt++] = p-w; }
    if (y < h-1 && !core[p+w] && !seen[p+w]){ seen[p+w] = 1; q[qt++] = p+w; }
  }
  var cf = new Float32Array(n);
  for (i = 0; i < n; i++){ if (!core[i] && !seen[i]) core[i] = 1; cf[i] = core[i]; }
  var solid = bnMinMax(cf, w, h, 3, false), dil = bnMinMax(cf, w, h, 3, true);
  for (i = 0; i < n; i++) na[i] = Math.max(na[i]*dil[i], solid[i]);
  na = bnGauss(na, w, h, 0.7);
  /* 가장자리 바탕색 씻기 — 안쪽(얼굴 포함)은 원본 그대로 */
  for (i = 0; i < n; i++){
    if (na[i] > 0.97) continue;
    var aa = Math.max(na[i], 1e-3);
    R[i] = bnClamp((R[i] - (1-aa)*bgR[i])/aa, 0, 255);
    G[i] = bnClamp((G[i] - (1-aa)*bgG[i])/aa, 0, 255);
    B[i] = bnClamp((B[i] - (1-aa)*bgB[i])/aa, 0, 255);
  }
  out.a = na;
  return out;
}


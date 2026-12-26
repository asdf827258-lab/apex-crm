/* 📷 팔짱 배너 — 빌린 몸이 사진마다 그 사진에 맞춰지나 (판 X1199)

   사장님 말씀 2026-12-25 「지금 안되는 거 없는지 3w 팔짱끼는 사진 안 깨지는지 잘 만들어
   사진마다 전부 다른데 합성 이미지는 매번 똑같은 곳에서 되는거라」.

   한 사람 사진을 어깨 좁게 · 넓게 · 목 길게 · 기울여 · 가슴까지 · 멀리 · 치우치게 열두 꼴로 바꿔 넣어 보니
   셋이 깨졌습니다 —
     · 밝은 볼 · 이마가 밝은 회색 바탕과 밝기가 같아 바탕으로 빠짐 → 얼굴에 검은 구멍
     · 흰 셔츠 V · 목이 사진 아래 끝에 닿으면 바탕으로 빠짐 → 목에 검은 얼룩
     · 빌린 몸(팔짱)이 늘 같은 자리 · 같은 폭 → 이음 줄에서 셔츠 V 가 두 개 · 어깨 옆에 흐린 혹
   이 자는 「무엇을 지키는가」 를 잽니다 (8번). 사진은 이 자가 그려 넣습니다(실제 얼굴 없음).
     [1] ★★ 밝은 얼굴이 밝은 회색 바탕에서도 구멍 없이 오려진다
     [2] ★★ 사진 아래 끝에 닿은 흰 셔츠 V 가 바탕으로 빠지지 않는다
     [3] ★★ 셔츠 V 가 한가운데가 아닌 사진 — 이음 줄 바로 아래에 흰 V 가 <b>둘</b> 서지 않는다 · 빌린 몸이 맞춰졌다(fit)
     [4] ★★ 어깨가 좁은 사진 — 이음 줄 위, 사진이 바탕이라 한 어깨 바깥에 빌린 어깨가 비치지 않는다
     [5] 보통 사진은 그대로 만들어진다 · 오류 0
     [6] ★★ (판 X1214 · 「다른 사진으로 팔짱도 해봐」) 밝은 빨강 → 어두운 빨강 바탕에 빛줄기가 가로지르는 사진 —
         「꽉 찬 사진」 으로 거절하지 않고 · 머리 폭을 바르게 재고 · 어두운 바탕과 빛줄기를 사람으로 남기지 않는다
   ⚠ 되돌려 본 것: 빛깔 두 배를 빼면 [1] · 아래 끝에서도 바탕 찾기를 시작하면 [2] ·
     맞춤(ctrl)을 비우면 [3] · 어깨 바깥 지우기를 빼면 [4] 가 빨간불입니다.
     짙은 바탕의 빛깔 비율 셈을 빼면 [6] 셋 · 몸 · 머리만 남기기를 빼면 [6] 빛줄기가 빨간불입니다.
   [7] ★★ (판 X1220 · 「여러 이미지로 팔짱 끼는 사진을 시뮬레이션해봐」) 어둡게 찍혀 흰 셔츠가 밝기 150 인 사진 — V 쪽을 읽고 빌린 V 를 댄다
   ⚠ 되돌려 본 것: 셔츠 문턱을 그 사진 안에서 재지 않고 170 으로 두면 [7] 둘이 빨간불입니다.
     기울인 사진에서 V 재는 줄을 이음 줄로 맞춘 것은 그린 견본으로 그 끊김이 재현되지 않아 실제 사진 육안으로만 확인했습니다.  */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), PORT = 9293;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const sec = (t) => console.log('\n' + t);
const MT = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8',
             '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp', '.woff2':'font/woff2' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});

(async () => {
  await new Promise(r => srv.listen(PORT, r));
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1100, height: 1400 } });
  const errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.route('**://**', (rt) => rt.request().url().startsWith('http://127.0.0.1:' + PORT) ? rt.continue() : rt.abort());
  await pg.goto('http://127.0.0.1:' + PORT + '/app/banner.html');
  await pg.waitForFunction(() => typeof bnCutout === 'function' && typeof bnPerson === 'function', null, { timeout: 20000 });
  await pg.evaluate(() => bnLoadAssets());

  const R = await pg.evaluate(async () => {
    /* 견본 사진 600×900 — 밝은 회색 바탕 · 머리 · 밝은 얼굴 · 정장 · 흰 셔츠 V(아래 끝까지)
       o.vx: V 가운데 · o.sh: 어깨 반폭 · o.bg: 바탕 */
    function draw(x, o){
      x.fillStyle = o.bg; x.fillRect(0, 0, 600, 900);
      /* 바탕에 사진처럼 자글자글한 결 — 한 색 테두리는 「덧붙인 여백」 으로 걷혀(bnTrimPad) 자리가 어긋납니다 */
      const im = x.getImageData(0, 0, 600, 900), q = im.data; let r = 11;
      for (let i = 0; i < q.length; i += 4){ r = (r*1103515245 + 12345) & 0x7fffffff; const v = (r % 13) - 6; q[i] += v; q[i+1] += v; q[i+2] += v; }
      x.putImageData(im, 0, 0);
      x.fillStyle = '#5a3424'; x.beginPath(); x.ellipse(300, 330, 170, 215, 0, 0, 7); x.fill();
      x.fillStyle = 'rgb(244,224,214)'; x.beginPath(); x.ellipse(300, 370, 118, 155, 0, 0, 7); x.fill();
      x.fillStyle = 'rgb(240,218,206)'; x.fillRect(262, 500, 76, 140);
      x.fillStyle = '#1f1d26'; x.beginPath(); x.moveTo(300 - o.sh, 900); x.lineTo(300 - o.sh, 700); x.quadraticCurveTo(300 - o.sh*0.6, 610, 240, 600);
      x.lineTo(360, 600); x.quadraticCurveTo(300 + o.sh*0.6, 610, 300 + o.sh, 700); x.lineTo(300 + o.sh, 900); x.fill();
      x.fillStyle = o.shirt || 'rgb(247,247,247)'; x.beginPath(); x.moveTo(o.vx - 34, 610); x.lineTo(o.vx + 34, 610); x.lineTo(o.vx + 12, 900); x.lineTo(o.vx - 12, 900); x.fill();
    }
    async function img(o){ const c = document.createElement('canvas'); c.width = 600; c.height = 900; draw(c.getContext('2d'), o);
      const im = new Image(); await new Promise(r => { im.onload = r; im.src = c.toDataURL('image/png'); }); return im; }
    const out = {};
    /* [1] [2] 오린 모양 */
    const c0 = bnCutout(await img({ bg: '#dedee2', vx: 300, sh: 300 }), 14);
    out.size = c0.w + 'x' + c0.h; const at = (x, y) => c0.a[Math.round(y*c0.h/900)*c0.w + Math.round(x*c0.w/600)];
    let fs = 0, fn = 0; for (let y = 260; y < 490; y += 6) for (let x = 210; x < 390; x += 6){ const dx = (x-300)/110, dy = (y-370)/145; if (dx*dx + dy*dy < 1){ fs += at(x, y); fn++; } }
    out.face = fs/fn;
    /* 흰 셔츠와 거의 같은 밝은 바탕 — 셔츠가 바탕과 밝기 차이로는 안 갈립니다 */
    const c1 = bnCutout(await img({ bg: '#efeff1', vx: 300, sh: 300 }), 14), at1 = (x, y) => c1.a[Math.round(y*c1.h/900)*c1.w + Math.round(x*c1.w/600)];
    out.size1 = c1.w + 'x' + c1.h;
    let vs = 0, vn = 0; for (let y = 780; y < 896; y += 4) for (let x = 292; x <= 308; x += 4){ vs += at1(x, y); vn++; }
    out.vee = vs/vn;
    /* [3] [4] 이음 줄 — 사진 한 장을 0.5배로 사람만 그려 셔츠 V 토막을 센다 */
    async function person(o){
      const c = bnCutout(await img(o), 14); c.auto = bnAuto(c);
      const flip = !!(c.auto && c.auto.vSide === 'left');   /* 화면과 같이 — V 가 왼쪽이면 빌린 몸을 뒤집습니다 */
      const P = bnPerson({ mode: 'body', flip: flip, size: 100, dx: 0, dy: 0 }, 0.5, c);
      const w = P.w, h = P.h;
      /* 사진 틀 아래 끝(배너 좌표) — bnPerson 과 같은 셈 */
      const S = BN_ANCHOR.headW/c.auto.headW, TY = BN_ANCHOR.top - S*c.auto.top, TX = BN_ANCHOR.x - S*c.auto.cx;
      const yb = Math.round((TY + c.h*S)*0.5 - P.R0), x0 = Math.round(TX*0.5), x1 = Math.round((TX + c.w*S)*0.5);
      let maxRuns = 0, worstY = -1;
      for (let y = yb - 4; y < Math.min(h, yb + 60); y++){
        let runs = 0, on = false, gapN = 99;
        for (let x = Math.round(150); x < Math.round(480); x++){
          const i = y*w + x, lu = (P.R[i] + P.G[i] + P.B[i])/3, white = P.A[i] > 0.6 && lu > 170;
          if (white){ if (!on && gapN > 6) runs++; on = true; gapN = 0; } else { on = false; gapN++; }
        }
        if (runs > maxRuns){ maxRuns = runs; worstY = y; }
      }
      /* 이음 줄 위 어깨 바깥(사진은 바탕) — 빌린 몸이 비친 양 */
      const pxL = Math.round((TX + (300 - o.sh)*c.w/600*S)*0.5);
      let ghost = 0, gn = 0;
      for (let y = yb - 80; y < yb - 30; y++) for (let x = Math.max(x0 + 4, pxL - 40); x < pxL - 8; x++){ const i = y*w + x; ghost += P.A[i]; gn++; }
      /* 이음 줄 아래 빌린 몸의 흰 V 가운데가 사진 V 가운데에서 얼마나 비켜 섰나 — 사진 V 는 이음 줄 조금 위 그림에서 직접 찾습니다 */
      let pvs = 0, pvn = 0;
      for (let y = yb - 40; y < yb - 24; y++) for (let x = 0; x < w; x++){ const i = y*w + x; const lu = (P.R[i] + P.G[i] + P.B[i])/3, sa = Math.max(P.R[i], P.G[i], P.B[i]) - Math.min(P.R[i], P.G[i], P.B[i]); if (P.A[i] > 0.9 && lu > 110 && sa < 30){ pvs += x; pvn++; } }
      const pvc = pvn ? Math.round(pvs/pvn) : -999;
      let sx = 0, sn = 0;
      for (let y = yb + 15; y < Math.min(h, yb + 45); y++) for (let x = Math.max(0, pvc - 110); x < Math.min(w, pvc + 110); x++){ const i = y*w + x; if (P.A[i] > 0.6 && (P.R[i] + P.G[i] + P.B[i])/3 > 170){ sx += x; sn++; } }
      return { fit: P.fit || 0, maxRuns, worstY: worstY - yb, ghost: gn ? ghost/gn : 0, real: pxL - x0, side: c.auto && c.auto.vSide, flip, vOff: sn > 20 ? Math.round(Math.abs(sx/sn - pvc)) : -1 };
    }
    /* [6] 빛깔 짙은 바탕 — 왼쪽 밝은 빨강 → 오른쪽 어두운 빨강 · 바탕을 가로지르는 가는 빛줄기 둘 (배너에서 오린 얼굴 같은 사진) */
    {
      const cv = document.createElement('canvas'); cv.width = 600; cv.height = 900; const x = cv.getContext('2d');
      const g = x.createLinearGradient(0, 0, 600, 0); g.addColorStop(0, 'rgb(205,24,44)'); g.addColorStop(1, 'rgb(92,6,22)');
      x.fillStyle = g; x.fillRect(0, 0, 600, 900);
      x.strokeStyle = 'rgb(255,205,150)'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(0, 160); x.quadraticCurveTo(300, 60, 600, 200); x.stroke();
      x.beginPath(); x.moveTo(0, 90); x.lineTo(600, 470); x.stroke();
      /* 사람: 머리 · 얼굴 · 목 · 정장 · 셔츠 (draw 와 같은 모양 — 바탕만 다름) */
      x.fillStyle = '#5a3424'; x.beginPath(); x.ellipse(300, 330, 170, 215, 0, 0, 7); x.fill();
      x.fillStyle = 'rgb(244,224,214)'; x.beginPath(); x.ellipse(300, 370, 118, 155, 0, 0, 7); x.fill();
      x.fillStyle = 'rgb(240,218,206)'; x.fillRect(262, 500, 76, 140);
      x.fillStyle = '#1f1d26'; x.beginPath(); x.moveTo(0, 900); x.lineTo(0, 700); x.quadraticCurveTo(120, 610, 240, 600);
      x.lineTo(360, 600); x.quadraticCurveTo(480, 610, 600, 700); x.lineTo(600, 900); x.fill();
      x.fillStyle = 'rgb(247,247,247)'; x.beginPath(); x.moveTo(266, 610); x.lineTo(334, 610); x.lineTo(312, 900); x.lineTo(288, 900); x.fill();
      const im = new Image(); await new Promise(r => { im.onload = r; im.src = cv.toDataURL('image/png'); });
      const c = bnCutout(im, 14), au = bnAuto(c), A = (xx, yy) => c.a[Math.round(yy*c.h/900)*c.w + Math.round(xx*c.w/600)];
      let dark = 0, dn = 0; for (let yy = 120; yy < 420; yy += 5) for (let xx = 520; xx < 596; xx += 4){ dark += A(xx, yy); dn++; }
      let st = 0, sn = 0; for (let xx = 8; xx < 110; xx += 3){ st += A(xx, 90 + 380*xx/600); sn++; }
      out.colored = { size: c.w + 'x' + c.h, tight: !!(au && au.tight), why: bnCutWhy(au), hw: au ? au.headW/c.w : 0, dark: dark/dn, streak: st/sn };
    }
    out.shift = await person({ bg: '#dedee2', vx: 360, sh: 300 });
    out.narrow = await person({ bg: '#dedee2', vx: 300, sh: 200 });
    out.normal = await person({ bg: '#dedee2', vx: 300, sh: 300 });
    /* [7] 어둡게 찍힌 사진 — 흰 셔츠가 밝기 150 쯤으로 찍힘 · V 는 왼쪽 */
    out.dim = await person({ bg: '#d8d8dc', vx: 240, sh: 300, shirt: 'rgb(150,150,153)' });
    return out;
  });

  sec('[1] ★★ 밝은 얼굴 · 밝은 회색 바탕');
  is(R.size === '600x900', '견본이 덧붙인 여백으로 걷히지 않았다(자리 그대로) — ' + R.size);
  is(R.face > 0.97, '얼굴 속이 구멍 없이 오려진다 — 평균 알파 ' + R.face.toFixed(3));
  sec('[2] ★★ 아래 끝에 닿은 흰 셔츠 V');
  is(R.size1 === '600x900', '견본 자리 그대로 — ' + R.size1);
  is(R.vee > 0.95, '셔츠 V 가 바탕으로 빠지지 않는다 — 평균 알파 ' + R.vee.toFixed(3));
  sec('[3] ★★ V 가 한가운데가 아닌 사진');
  is(R.shift.fit > 0, '빌린 몸이 이 사진에 맞춰졌다 — 맞춘 점 ' + R.shift.fit);
  is(R.shift.maxRuns <= 1, '이음 줄 바로 아래에 흰 V 가 둘 서지 않는다 — 한 줄에 흰 토막 최대 ' + R.shift.maxRuns + (R.shift.maxRuns > 1 ? ' (이음 줄 +' + R.shift.worstY + 'px)' : ''));
  sec('[4] ★★ 어깨가 좁은 사진');
  is(R.narrow.real > 20, '견본이 정말 틀 안쪽에 어깨 끝이 있는 사진이다 — 틀에서 ' + R.narrow.real + 'px');
  is(R.narrow.ghost < 0.15, '이음 줄 위 어깨 바깥에 빌린 어깨가 비치지 않는다 — 평균 알파 ' + R.narrow.ghost.toFixed(3));
  sec('[6] ★★ 빛깔 짙은 바탕(밝은 빨강 → 어두운 빨강) · 바탕을 가로지르는 빛줄기');
  is(R.colored.size === '600x900', '견본 자리 그대로 — ' + R.colored.size);
  is(!R.colored.tight && R.colored.why === '', '「꽉 찬 사진」 으로 거절하지 않는다 — ' + (R.colored.why || '만들 수 있음'));
  is(R.colored.hw > 0.5 && R.colored.hw < 0.65, '머리 폭을 바탕 무늬까지 넣어 재지 않는다 — 사진 폭의 ' + R.colored.hw.toFixed(2) + ' (진짜 0.57)');
  is(R.colored.dark < 0.1, '어두운 쪽 바탕이 사람으로 남지 않는다 — 평균 알파 ' + R.colored.dark.toFixed(3));
  is(R.colored.streak < 0.1, '빛줄기가 사람으로 남지 않는다 — 평균 알파 ' + R.colored.streak.toFixed(3));
  sec('[7] ★★ (판 X1220) 어둡게 찍힌 사진 — 흰 셔츠가 어둡게 찍혀도 V 쪽을 읽고 빌린 몸 V 를 사진 V 에 댄다');
  is(R.dim.side === 'left' && R.dim.flip, 'V 가 왼쪽이라 빌린 몸을 뒤집는다 — 읽은 쪽 ' + R.dim.side);
  is(R.dim.vOff >= 0 && R.dim.vOff <= 22, '이음 줄 아래 빌린 V 가 사진 V 에서 비켜 서지 않는다 — ' + R.dim.vOff + 'px (22 아래)');
  sec('[5] 보통 사진');
  is(R.normal.maxRuns <= 1, '보통 사진도 V 하나 — ' + R.normal.maxRuns);
  is(errs.length === 0, '화면 오류 0 — ' + errs.join(' | '));
  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 틀림' : '\n✓ 팔짱 배너 맞춤 — 모두 맞음');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

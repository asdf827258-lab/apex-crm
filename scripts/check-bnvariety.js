/* 📷 팔짱 배너 — 사진이 여러 꼴로 와도 안 깨지나 (판 X1096)

   사장님 말씀 2026-12-21 「팔짱 끼는 사진 여러가지 이미로 안꺠지는지 봐봐」.
   한 사람 사진을 열일곱 꼴(저화질 · 작게 · 크게 · 가로 · 어둡게 · 흑백 · 폰 회전 · webp ·
   흰 배경 · 투명 PNG …)로 바꿔 넣어 보니 열넷은 멀쩡하고 셋이 깨졌습니다 —
     · 한쪽에 단색 여백을 덧붙인 사진 → 여백이 회색 네모로 남고 어깨가 잘렸다
     · 아래에 바탕을 길게 붙인 사진   → 「이미 상반신」 으로 잘못 알아 팔 없는 흉상이 떴다
     · 얼굴이 사진 양옆에 닿게 꽉 찬 사진 → 얼굴에 검은 얼룩(구멍 메우기가 못 닫힘)
   셋째는 고칠 수가 없습니다 — 얼굴 옆 바탕이 없으면 어디까지가 얼굴인지 알 길이 없고,
   얼굴을 지어 채우면 「얼굴의 원본은 절대 건드리지 말고」 를 어깁니다. 그래서 **안 만들고 다른
   사진을 달라고 말합니다** (1번 — 지어내지 않는다).

   사진은 견본으로 그려서 넣습니다(실제 얼굴 없음).
     [1] 보통 사진은 그대로다 — 여백 걷기가 손대지 않고 · 「안 됨」 까닭이 없다
     [2] ★★ 옆에 덧붙인 단색 여백을 걷어 낸다 — 오린 크기가 원본과 같다
     [3] ★★ 아래에 붙인 바탕 때문에 「이미 상반신」 이 되지 않는다
     [4] ★★ 얼굴이 꽉 찬 사진은 안 만들고 까닭을 말한다 — 한 명 화면에서도 · 여러 명에서도 같은 말
   ⚠ 되돌려 본 것: bnTrimPad 를 null 만 내게 하면 [2] · half 를 다시 사진 맨 끝 줄로 재면 [3] ·
     tight 를 늘 false 로 두면 [4] 가 빨간불입니다.  */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.cwd(), PORT = 9287;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const sec = (t) => console.log('\n' + t);
const MT = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8',
             '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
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
  await pg.waitForFunction(() => typeof bnCutout === 'function' && typeof bnAuto === 'function', null, { timeout: 20000 });

  const R = await pg.evaluate(async () => {
    /* 견본: 회색 바탕 · 머리 · 얼굴 · 정장(아래까지) — 600×900 얼굴 위주 사진 */
    function base(x){ x.fillStyle = '#c4c4cc'; x.fillRect(0, 0, 600, 900);
      x.fillStyle = '#23212a'; x.beginPath(); x.moveTo(0, 900); x.lineTo(0, 760); x.quadraticCurveTo(300, 640, 600, 760); x.lineTo(600, 900); x.fill();
      x.fillStyle = '#5a3424'; x.beginPath(); x.ellipse(300, 380, 200, 250, 0, 0, 7); x.fill();
      x.fillStyle = 'rgb(236,206,190)'; x.beginPath(); x.ellipse(300, 430, 140, 180, 0, 0, 7); x.fill(); }
    async function mk(w, h, draw){ const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'));
      const im = new Image(); await new Promise(r => { im.onload = r; im.src = c.toDataURL('image/png'); }); return im; }
    const one = await mk(600, 900, base);
    const b0 = document.createElement('canvas'); b0.width = 600; b0.height = 900; base(b0.getContext('2d'));
    function sum(im){ const c = bnCutout(im, 14), a = bnAuto(c); return { w: c.w, h: c.h, half: !!(a && a.half), tight: !!(a && a.tight), why: bnCutWhy(a) }; }
    const out = {};
    out.normal = sum(one);
    out.normalTrim = bnTrimPad(b0.getContext('2d').getImageData(0, 0, 600, 900).data, 600, 900);
    /* 왼쪽에 푸르스름한 단색 여백 400 을 덧붙임 */
    out.side = sum(await mk(1000, 900, x => { x.fillStyle = '#9aa6b4'; x.fillRect(0, 0, 400, 900); x.drawImage(b0, 400, 0); }));
    /* 아래에 바탕색 여백 700 을 덧붙임 */
    out.bottom = sum(await mk(600, 1600, x => { x.fillStyle = '#c4c4cc'; x.fillRect(0, 0, 600, 1600); x.drawImage(b0, 0, 0); }));
    /* 아래 여백이 바탕색이되 JPEG 처럼 자글자글 — 줄마다 한 색이 아니라 여백 걷기가 못 걷으니, 몸이 끝나는 줄로 재야 한다 */
    out.bottomNoise = sum(await mk(600, 1600, x => { x.fillStyle = '#c4c4cc'; x.fillRect(0, 0, 600, 1600);
      const im = x.getImageData(0, 900, 600, 700), q = im.data; let r = 7;
      for (let i = 0; i < q.length; i += 4){ r = (r*1103515245 + 12345) & 0x7fffffff; const v = (r % 25) - 12; q[i] += v; q[i+1] += v; q[i+2] += v; }
      x.putImageData(im, 0, 900); x.drawImage(b0, 0, 0); }));
    /* 얼굴이 양옆에 닿게 잘라 냄 (가운데 360 폭) */
    out.tightSum = sum(await mk(360, 640, x => x.drawImage(b0, 120, 180, 360, 640, 0, 0, 360, 640)));
    return out;
  });

  sec('[1] 보통 사진은 그대로');
  is(R.normalTrim === null, '여백 걷기가 보통 사진엔 손대지 않는다 — ' + JSON.stringify(R.normalTrim));
  is(R.normal.why === '' && !R.normal.half && !R.normal.tight, '얼굴 위주 사진 → 만들 수 있음 · 몸을 붙인다 — ' + JSON.stringify(R.normal));

  sec('[2] ★★ 옆에 덧붙인 단색 여백');
  is(Math.abs(R.side.w - R.normal.w) <= 4 && Math.abs(R.side.h - R.normal.h) <= 4, '여백을 걷어 원본 크기로 — ' + R.side.w + '×' + R.side.h + ' (원본 ' + R.normal.w + '×' + R.normal.h + ')');
  is(R.side.why === '' && !R.side.half, '그리고 보통 사진처럼 만든다 — ' + JSON.stringify(R.side));

  sec('[3] ★★ 아래에 붙인 바탕');
  is(!R.bottom.half, '「이미 상반신」 으로 잘못 알지 않는다 (팔 없는 흉상 방지) — ' + JSON.stringify(R.bottom));
  is(R.bottom.why === '', '만들 수 있다');
  is(!R.bottomNoise.half && R.bottomNoise.why === '', '여백이 자글자글해 못 걷어도 — 사람 몸이 끝나는 줄로 잰다 — ' + JSON.stringify(R.bottomNoise));

  sec('[4] ★★ 얼굴이 꽉 찬 사진');
  is(R.tightSum.tight && /꽉 찬/.test(R.tightSum.why), '안 만들고 까닭을 말한다 — ' + R.tightSum.why.slice(0, 40));
  const tb = Buffer.from(await pg.evaluate(() => { const c = document.createElement('canvas'); c.width = 600; c.height = 900;
    const x = c.getContext('2d'); x.fillStyle = '#c4c4cc'; x.fillRect(0, 0, 600, 900);
    x.fillStyle = '#23212a'; x.beginPath(); x.moveTo(0, 900); x.lineTo(0, 760); x.quadraticCurveTo(300, 640, 600, 760); x.lineTo(600, 900); x.fill();
    x.fillStyle = '#5a3424'; x.beginPath(); x.ellipse(300, 380, 200, 250, 0, 0, 7); x.fill();
    x.fillStyle = 'rgb(236,206,190)'; x.beginPath(); x.ellipse(300, 430, 140, 180, 0, 0, 7); x.fill();
    const d = document.createElement('canvas'); d.width = 360; d.height = 640; d.getContext('2d').drawImage(c, 120, 180, 360, 640, 0, 0, 360, 640);
    return d.toDataURL('image/png').split(',')[1]; }), 'base64');
  await pg.setInputFiles('#file', { name: 'tight.png', mimeType: 'image/png', buffer: tb });
  await pg.fill('#weeks', '100').catch(() => {}); await pg.fill('#name', '홍길동').catch(() => {});
  await pg.waitForTimeout(500);
  await pg.evaluate(() => typeof bnEnsureCut === 'function' && bnEnsureCut());
  await pg.waitForTimeout(300);
  const one = await pg.evaluate(() => ({ msg: document.getElementById('msg').textContent, cut: !!bnState.cut }));
  is(/꽉 찬/.test(one.msg) && !one.cut, '한 명 화면 — 그 까닭이 뜨고 오린 그림이 없다 — ' + one.msg.slice(0, 40));
  const bsrc = fs.readFileSync(path.join(ROOT, 'app/banner-batch.js'), 'utf8');
  is(/why\s*=\s*bnCutWhy\(au\)[\s\S]{0,40}throw new Error\(why\)/.test(bsrc), '여러 명 — 같은 bnCutWhy 로 까닭을 적는다 (말이 두 벌이 아니다)');

  is(errs.length === 0, '화면 오류 0 — ' + errs.join(' | '));
  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 틀림' : '\n✓ 모두 맞음');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

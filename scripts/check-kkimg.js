/* 🖼 카톡 한 장 그림 — 💬 카카오톡용 요약에서도 · 📋 이미지 복사로 바로 (판 X1097)
 * 사장님 말씀 (2026-12-21) 「3번에서 이미지로 만드는 부분 있잖아 지금 너무 잘되어있는데, 이거 카카오톡으로도 바로 보낼수
 *   있도록 오른쪽에 카카오톡 요약에서도 같이 넣어서 만들어줘. 그리고 이미지 복사해서도 바로 보낼수 있도록 만들어주고」
 *   · 같은 말씀 「제안서 요약에서 기존보험 넣지 않고 제안서만 넣었을때 어떻게 나오는지」
 *
 * 눈에 보이는 결과로 잽니다 —
 *  ★★ [1] 💬 카카오톡용 요약(바깥 창)에 그림 한 장이 <b>선다</b> · 📋 이미지 복사를 누르면 클립보드에 <b>그림(image/png)</b>이 들어간다
 *  ★★ [2] 그 그림은 전·후 만들기의 「📱 카톡 한 장 그림」 과 <b>같은 그림</b>이다(크기가 같다 — 따로 그리지 않는다 · 5번)
 *  ★  [3] 카톡 정리 · 카톡 한 장 그림 창에도 📋 이미지 복사가 서고, 누르면 그림이 들어간다
 *  ★  [4] 복사를 못 받는 브라우저면 「복사했습니다」 라고 하지 않고 저장으로 넘긴다 (1번 — 거짓말 안 함)
 *  ★  [5] 클립보드에 그림을 쓰는 자리는 ba-talk.js 의 btkImgCopy <b>한 곳</b>뿐이다 (5번)
 *  ★★ [6] 지금 보험 없이 제안서만 넣으면 — 바꾸면 보험료가 「—」 로 지워지지 않고 월 얼마로 선다 · 「더/덜」 견주기를 지어내지 않는다
 *  ⚠ 되돌림: kakaoPage 에서 kimHtml() 을 빼거나 · btkImgCopy 의 clipboard.write 를 지우거나 · premCalc 의 noneB 를 지우면 운다.
 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.webmanifest': 'application/json' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (p.indexOf(ROOT) !== 0) { s.writeHead(403); s.end(''); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; } s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
let bad = 0;
const is = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) bad++; };
const head = (t) => console.log('\n' + t);

(async () => {
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const BASE = 'http://127.0.0.1:' + srv.address().port;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const ctx = await br.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
  /* 바깥은 끊습니다 — 그림 굽는 html2canvas 만 cdnjs 에서 받습니다(check-brp 와 같음) */
  await ctx.route('**://**', r => { const u = r.request().url(); return (u.indexOf(BASE) === 0 || /cdnjs\.cloudflare\.com\/ajax\/libs\/html2canvas\//.test(u)) ? r.continue() : r.abort(); });
  const errs = [];
  const ip = await ctx.newPage();
  ip.on('pageerror', e => errs.push('index: ' + String(e).slice(0, 160)));
  ip.on('dialog', d => d.accept());
  await ip.goto(BASE + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await ip.waitForFunction(() => typeof openBa === 'function' && typeof baSubOpen === 'function', null, { timeout: 90000 });
  /* 로그인 막(#osLoginGate)은 걷습니다 — 시험은 로그인 없이 돕니다. 사람 손으로 누르게 하려면 막이 가리면 안 됩니다 */
  await ip.addStyleTag({ content: '#osLoginGate{display:none!important}' });
  await ip.evaluate(() => openBa());
  let fr = null;
  for (let i = 0; i < 60 && !fr; i++) { await ip.waitForTimeout(250); fr = ip.frames().find(f => /\/ba\.html/.test(f.url())); }
  await fr.waitForFunction(() => typeof doSample === 'function' && typeof premCalc === 'function', null, { timeout: 60000 });
  fr.page().on('pageerror', () => {});
  await fr.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); save(); });

  head('[1] 💬 카카오톡용 요약에 그림 한 장 · 📋 이미지 복사');
  await ip.evaluate(() => navigator.clipboard.writeText('비움'));
  await ip.evaluate(() => baSubOpen('bapd:kakao'));
  let got = true;
  try { await ip.waitForFunction(() => document.querySelector('#baSub #bapdKimIm img'), null, { timeout: 30000 }); } catch (e) { got = false; }
  is(got, '★ 💬 카카오톡용 요약 칸에 「🖼 한 장 그림」 이 선다');
  const b1 = await ip.evaluate(() => {
    const img = document.querySelector('#bapdKimIm img'), L = [].map.call(document.querySelectorAll('#bapdKim button'), b => b.textContent);
    return { btn: L.some(t => /이미지 복사/.test(t)), sh: L.some(t => /카톡으로 보내기/.test(t)), w: img ? img.naturalWidth : 0, h: img ? img.naturalHeight : 0 };
  });
  if (b1.btn) { await ip.locator('#bapdKim button', { hasText: '이미지 복사' }).click(); await ip.waitForTimeout(800); }
  b1.clip = await ip.evaluate(async () => { try { const it = await navigator.clipboard.read(); return it.length ? it[0].types : []; } catch (e) { return ['ERR ' + e.name]; } });
  is(b1.btn && b1.sh, '📤 카톡으로 보내기 · 📋 이미지 복사 단추가 있다');
  is(b1.w >= 900 && b1.h > b1.w, '세로 그림이다 — ' + b1.w + '×' + b1.h);
  is(b1.clip.indexOf('image/png') >= 0, '★★ 📋 이미지 복사를 누르면 클립보드에 그림(image/png)이 들어간다 — ' + JSON.stringify(b1.clip));

  await ip.evaluate(() => baSubClose());   /* 💬 칸을 닫고 전·후 만들기로 — 사람이 하듯 */
  head('[2] 같은 그림 — 전·후 만들기의 「📱 카톡 한 장 그림」');
  const b2 = await fr.evaluate(() => { brpOpen(); brpTab('kk'); return new Promise(r => { let n = 0; (function w() { const i = document.querySelector('#brpIm img'); if (i && i.naturalWidth) r({ w: i.naturalWidth, h: i.naturalHeight }); else if (++n > 120) r({ w: 0, h: 0 }); else setTimeout(w, 250); })(); }); });
  is(b2.w > 0 && b2.w === b1.w && b2.h === b1.h, '★ 크기가 같다 (' + b2.w + '×' + b2.h + ') — 그림은 한 벌, 안쪽이 굽고 바깥은 받는다');

  head('[3] 카톡 한 장 그림 · 카톡 정리 창에도 📋 이미지 복사');
  /* 안쪽 창에서 누르는 것이라 안쪽 창이 초점을 가져야 브라우저가 클립보드를 열어 줍니다 — 사람이 누를 때와 같습니다 */
  const FCLIP = async () => { await ip.evaluate(() => navigator.clipboard.writeText('비움')); };
  const FREAD = () => fr.evaluate(async () => { try { const it = await navigator.clipboard.read(); return it.length ? it[0].types : []; } catch (e) { return ['ERR ' + e.name]; } });
  await FCLIP();
  const has3 = await fr.evaluate(() => !![].find.call(document.querySelectorAll('#brp .brp-bt button'), b => /이미지 복사/.test(b.textContent)));
  await fr.locator('#brp .brp-bt button', { hasText: '이미지 복사' }).click();
  await ip.waitForTimeout(800);
  const t3 = await FREAD();
  await fr.evaluate(() => { brpClose(); btkOpen(); });
  await fr.waitForFunction(() => BTK.img && BTK.img.blob, null, { timeout: 30000 }).catch(() => {});
  await FCLIP();
  const has3b = await fr.evaluate(() => !![].find.call(document.querySelectorAll('#btkBox .tk-bt button'), b => /이미지 복사/.test(b.textContent)));
  await fr.locator('#btkBox .tk-bt button', { hasText: '이미지 복사' }).click();
  await ip.waitForTimeout(800);
  const t3b = await FREAD();
  await fr.evaluate(() => btkClose());
  is(has3 && t3.indexOf('image/png') >= 0, '📱 카톡 한 장 그림 창의 📋 이미지 복사 → 그림이 들어간다 — ' + JSON.stringify(t3));
  is(has3b && t3b.indexOf('image/png') >= 0, '💬 카톡 정리 창의 📋 이미지 복사 → 그림이 들어간다 — ' + JSON.stringify(t3b));

  head('[4] 복사를 못 받는 브라우저 — 거짓말 안 함');
  const b4 = await fr.evaluate(async () => {
    const said = [], oldT = window.toast; window.toast = (m) => said.push(m);
    const fake = { navigator: { clipboard: null }, ClipboardItem: undefined, document: document, URL: URL, toast: window.toast };
    const r = await btkImgCopy(new Blob(['x'], { type: 'image/png' }), '시험.png', fake);
    window.toast = oldT; return { r, said };
  });
  is(b4.r === false && b4.said.length && !/복사했습니다/.test(b4.said.join(' ')) && /저장/.test(b4.said.join(' ')), '「복사했습니다」 라고 하지 않고 저장으로 넘긴다 — ' + b4.said.join(' / '));

  head('[5] 클립보드에 그림을 쓰는 자리는 한 곳');
  const n5 = ['ba-talk.js', 'ba-rep.js', 'ba-pd.js', 'ba-send.js', 'ba-work.js', 'ba-sig.js'].map(f => (fs.readFileSync(path.join(ROOT, 'app', f), 'utf8').match(/clipboard\.write\(/g) || []).length);
  is(n5[0] === 1 && n5.slice(1).every(n => n === 0), 'clipboard.write( 는 ba-talk.js 한 곳뿐 — ' + n5.join(','));

  head('[6] 지금 보험 없이 제안서만');
  await fr.evaluate(() => { S.before = []; save(); go('edit'); render(); });
  await fr.waitForTimeout(500);
  const b6 = await fr.evaluate(() => { const P = premCalc(); return { a: P.monA, f: fee(P.monA), b: P.monB, none: P.noneB, txt: btkText(), an: S.after.length }; });
  is(b6.an > 0 && b6.a > 0, '★★ 바꾸면 보험료가 「—」 로 지워지지 않고 월 ' + b6.f + ' 으로 선다');
  is(b6.none === true && b6.b === 0, '지금은 「넣은 보험 없음」 — 0원 (모름이 아니라 0건)');
  is(/지금 넣은 보험 없음/.test(b6.txt) && !/매달 [\d,]+원 (더|덜)/.test(b6.txt), '카톡 글은 「지금 넣은 보험 없음 → 새로 드는 보험료」 — 「매달 … 더/덜」 견주기를 지어내지 않는다');

  is(!errs.length, '바깥 창 에러 없음' + (errs.length ? ' — ' + errs.join(' | ') : ''));
  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '가지 어긋남' : '\n✓ 카톡 한 장 그림이 카톡 요약에서도 서고, 📋 이미지 복사로 바로 보냅니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

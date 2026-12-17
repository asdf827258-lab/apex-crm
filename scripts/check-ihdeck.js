/* ══ 🏛 상속 발표덱 — 계산기 숫자를 그대로, 세금 숫자를 지어 적지 않고 (판 X890) ══════

   사장님 말씀 (2026-12-14) 「상속 덱도 만들어줘」 — 계산기 「상속·증여」 화면의 문이 여는 덱.

   이 자가 지키는 것
     [1] 덱 차례(DECK.h)에 적힌 장이 다 있고, 트랙 표(apex-track.js)와 덱의 갈래 받기 목록에 h 가 있다
         (안 넣으면 계산기가 track=h 를 보내도 덱이 조용히 연금을 엽니다)
     [2] 상속 트랙 화면 글에 세율 · 한도 · 개월 수 같은 숫자가 없다 (CLAUDE.md 2번) ·
         「세무 전문가」 와 「심사 결과에 따릅니다」 가 있다
     [3] 덱은 세금을 셈하지 않는다 — 세율표 · 누진 공제를 덱이 또 들지 않는다 (셈은 계산기 finInherit 한 곳 · 5번) ·
         계산기는 finInherit 에서 ih_* 를 실어 보낸다
     [4] (브라우저) 계산기 숫자를 실어 열면 그 수가 계산 장에 그대로 서고, 모자란 몫이 맞게 나온다
     [5] (브라우저) 숫자 없이 열면 「아무 숫자도 만들지 않습니다」 를 말하고 금액을 하나도 안 적는다 (1번)
     [6] (브라우저) 계산기 상속 화면에서 문을 누르면 그 수가 실려 덱이 열린다
   ★ 되돌려 보았습니다 (8번) — 판 X890 바로 전 파일들을 넣으면 [1] · [3] · [4] · [6] 이 웁니다.
   ⚠ 바깥을 한 번도 안 부릅니다. */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
const DK = fs.readFileSync(path.join(ROOT, 'app', '상담자료', '통합상담_APEX.html'), 'utf8');
const FIN = fs.readFileSync(path.join(ROOT, 'app', 'finance.html'), 'utf8');
const TRK = fs.readFileSync(path.join(ROOT, 'apex-track.js'), 'utf8');
let bad = 0;
const is = (ok, m) => { console.log('  ' + (ok ? '✓' : '✗') + '   ' + m); if (!ok) bad++; };

console.log('\n[1] 차례 · 트랙 표 · 받기 목록');
const dm = /\n\s*h:\[([^\]]*)\]/.exec(DK.slice(DK.indexOf('const DECK = {'), DK.indexOf('function presList')));
const ids = dm ? (dm[1].match(/'(\w+)'/g) || []).map(x => x.slice(1, -1)) : [];
const miss = ids.filter(id => DK.indexOf('id="' + id + '"') < 0);
is(ids.length >= 8 && miss.length === 0, '상속 차례 ' + ids.length + '장이 다 있다' + (miss.length ? ' — 없음: ' + miss.join(',') : ''));
is(/h\s*:\s*'[^']*상속/.test(TRK) && /order:\[[^\]]*'h'/.test(TRK), 'apex-track.js 에 상속 트랙(이름 · 차례)');
is(/\[[^\]]*'h'[^\]]*\]\.includes\(trk\)/.test(DK), '덱이 track=h 를 받는다');
is(/APEX_TRACK_OF\s*=\s*\{[^}]*inherit\s*:\s*'h'/.test(FIN), '계산기 상속·증여 화면 → 상속 트랙 (APEX_TRACK_OF)');

console.log('\n[2] 세금 숫자를 적지 않는다');
/* 판 X959 — 상속 칸에 그림 틀 이름(pic)이 붙어 class 가 늘었습니다. 꼴 대신 id 로 칸 머리를 찾습니다 (8번) */
const a = DK.search(/<div class="track[^"]*" id="trackH">/), b = DK.indexOf('<section id="faq"', a);
const H = a > 0 && b > a ? DK.slice(a, b).replace(/<!--[\s\S]*?-->/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ') : '';
const nums = (H.match(/\d[\d,.]*\s*(%|퍼센트|개월|년|억|만원|세\b)/g) || []);
is(H.length > 1000 && nums.length === 0, '상속 트랙 글에 세율 · 한도 · 기한 숫자 0개' + (nums.length ? ' — ' + nums.slice(0, 5).join(' | ') : ''));
is(/세무 전문가/.test(H) && /심사 결과에 따릅니다/.test(H), '「세무 전문가」 · 「심사 결과에 따릅니다」 가 있다');

console.log('\n[3] 덱은 세금을 셈하지 않는다');
const r0 = DK.indexOf('상속 트랙 그리기'), r1 = DK.indexOf('/* ═══ 트랙 전환 ═══ */', r0);
const R = r0 > 0 && r1 > r0 ? DK.slice(r0, r1) : '';
is(R.length > 500 && !/0\.[1-5]\b|\*\s*0\.\d|10000\s*\*|50000|300000/.test(R.replace(/\/\*[\s\S]*?\*\//g, '').replace(/v\/10000|v%10000/g, '')),
   '상속 그리기에 세율 · 공제 금액이 없다 (받은 수만 그린다)');
is(/finInherit\(\)[\s\S]{0,300}ih_total[\s\S]{0,300}ih_tax/.test(FIN), '계산기가 finInherit 에서 ih_* 를 실어 보낸다');

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };
const srv = http.createServer((rq, rs) => {
  const f = path.join(ROOT, decodeURIComponent(url.parse(rq.url).pathname));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); return rs.end(); }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); rs.end(fs.readFileSync(f));
});
(async () => {
  await new Promise(r => srv.listen(0, r));
  const P = srv.address().port, base = 'http://127.0.0.1:' + P;
  const br = await chromium.launch();
  const ctx = await br.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + P) >= 0 ? r.continue() : r.abort());
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 120)));
  const DECKU = base + '/app/' + encodeURI('상담자료/통합상담_APEX.html');

  console.log('\n[4] 계산기 숫자를 실어 열면 그대로 선다');
  await p.goto(DECKU + '?track=h&ih_total=150000&ih_ded=100000&ih_taxable=50000&ih_tax=9000&ih_life=3000', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(1500);
  const s4 = await p.evaluate(() => ({ cur: window.__curTrack && window.__curTrack(),
    flow: (document.getElementById('ihFlow') || {}).innerText || '', cash: (document.getElementById('ihCash') || {}).innerText || '' }));
  is(s4.cur === 'h', 'track=h 로 열면 상속 트랙이 열린다 (' + s4.cur + ')');
  is(/15억원/.test(s4.flow) && /10억원/.test(s4.flow) && /5억원/.test(s4.flow) && /9,000만원/.test(s4.flow), '계산 장 ①~④ 가 받은 수 그대로 (15억 · 10억 · 5억 · 9,000만원)');
  is(/6,000만원이 모자랍니다/.test(s4.cash), '모자란 몫 = 상속세 − 사망보험금 = 6,000만원');

  console.log('\n[5] 숫자 없이 열면 지어 적지 않는다');
  await p.goto(DECKU + '?track=h', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1200);
  const s5 = await p.evaluate(() => ((document.getElementById('ihFlow') || {}).innerText || '') + ((document.getElementById('ihCash') || {}).innerText || ''));
  is(/아무 숫자도 만들지 않습니다/.test(s5) && !/\d\s*(억|만원)/.test(s5), '「아무 숫자도 만들지 않습니다」 · 금액 0개');

  console.log('\n[6] 계산기 상속 화면 → 문 → 숫자가 실린 덱');
  await p.goto(base + '/app/finance.html', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(3500);
  await p.evaluate(() => { const s = (id, v) => { const e = document.getElementById(id); if (e) { e.value = v; } };
    s('inh_total', '200000'); s('inh_life', '5000'); switchTab('inherit', [...document.querySelectorAll('.report-tab')].find(x => (x.getAttribute('onclick') || '').indexOf("'inherit'") >= 0)); });
  await p.waitForTimeout(600);
  const btn = await p.evaluate(() => { const b = [...document.querySelectorAll('button')].find(x => /발표덱 열기/.test(x.innerText || '') && x.offsetWidth); if (b) b.click(); return b ? b.innerText : ''; });
  await p.waitForTimeout(500);
  const src = await p.evaluate(() => { const f = document.getElementById('apexDeckFrame'); return f ? f.getAttribute('src') : ''; });
  is(/상속/.test(btn), '상속·증여 화면에 「' + btn.trim() + '」');
  is(/track=h/.test(src) && /ih_total=200000/.test(src) && /ih_tax=\d+/.test(src) && /ih_life=5000/.test(src), '덱 주소에 track=h · 계산기 수(ih_total · ih_tax · ih_life)가 실린다');
  is(errs.length === 0, '페이지 에러 없음' + (errs.length ? ' — ' + errs.slice(0, 3).join(' | ') : ''));
  await br.close(); srv.close();
  console.log('\n' + '─'.repeat(30));
  if (bad) { console.log('✗ ' + bad + '가지 빨간불 — 상속 발표덱이 계산기 숫자를 그대로 못 그리거나 지어 적습니다'); process.exit(1); }
  console.log('✓ 상속 발표덱은 계산기 숫자를 그대로 그리고, 없으면 지어 적지 않습니다');
})().catch(e => { console.error(e); process.exit(1); });

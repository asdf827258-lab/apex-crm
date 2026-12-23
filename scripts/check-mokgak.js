/* ══════════════════════════════════════════════════════════════════
   check-mokgak.js — <b>목각을 자로 삼습니다.</b>

   2026-09-27. 사장님이 다른 세션에서 만드신 기준을 저장소에 넣어
   주셨습니다 — docs/APEX_목각.html (PC) · docs/APEX_목각_폰.html.

   ⚠ 그 전까지 저는 <b>docs/토스판_사본.html (9월 24일)</b> 을 자로 쓰고
     있었습니다. 사장님이 「목각」 이라 하신 것은 <b>이 새 파일</b>이고
     다른 것입니다. 자가 틀리면 어긋난 것을 계속 <b>맞다고 보고</b>합니다.

   ★ 색<b>값</b>은 둘이 같습니다(이름만 --ink / --t-ink). 다른 것은
     <b>어디에 어떻게 쓰느냐</b> 입니다. 그래서 값이 아니라 <b>화면에
     실제로 칠해진 색</b>을 견줍니다.

   ── 보는 것 ───────────────────────────────────────────────────────
     [1] 목각에서 <b>자를 읽는다</b> — 판 · 카드 · 쓰는 색 전부
     [2] 앱의 <b>판과 카드</b>가 목각과 같다
     [3] ★ 앱이 <b>목각에 없는 색</b>을 쓰는 가짓수가 늘지 않았다
     [4] 조용히 터지지 않았나
   ══════════════════════════════════════════════════════════════════ */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.cwd(), PORT = 9027;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const MT = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
             '.css':'text/css; charset=utf-8', '.json':'application/json; charset=utf-8' };
const srv = http.createServer((q, s) => {
  let p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  try { if (fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); } catch (e) {}
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
const 목각 = '/docs/' + encodeURIComponent('APEX_목각.html');

/* ── 기준선 ────────────────────────────────────────────────────────
   ★ 2026-09-27 에 재서 적었습니다. <b>줄이면 같이 내리고, 늘면 빨간불</b>
     입니다 (0-1번).
   ⚠ 지금 앱이 목각에 없이 쓰는 색 여섯 가운데 <b>다섯은 서랍 갈래색</b>
     입니다(#8231EB · #1D64BB · #197355 · #337221 · #6D6728 — navRamp 가
     계산해 냅니다). 목각 서랍에는 갈래색이 <b>아예 없습니다.</b> 지울지는
     사장님이 정하실 일이라(X01 에서 사장님이 고르신 옷입니다) 여기서는
     <b>늘지만 않게</b> 잡아 둡니다. 지어서 지우지 않습니다 (1번).      */
/* ── 앱이 목각 밖에서 쓰는 색 — <b>이름으로</b> 적어 둡니다 ──────────
   ★ <b>수로 세지 않습니다.</b> 처음에 수로 셌더니 제 컨테이너 30 · CI 31 로
     갈렸습니다 — CI 에서만 뜨는 오류 상태의 붉은색(#991B1B) 하나 때문입니다.
     <b>화면에 무엇이 떠 있느냐</b>에 따라 움직이는 자라, 고친 것이 없는데도
     빨간불이 켜집니다. check-onepal 에서 이미 겪은 그 자리입니다 (8번).
   ★ 이름으로 적으면 새 색이 생겼을 때 <b>그 색이 화면에 찍힙니다.</b>
     늘었는지뿐 아니라 <b>무엇이 늘었는지</b>가 바로 보입니다.
   ⚠ 이것이 사장님 말씀 「색상 … 전부 다 다르다」 의 <b>목록</b>입니다.
     줄이면 이 줄들을 지웁니다.                                         */
const 목각밖의색 = [
  /* ⚠ 2026-09-27 — <b>서랍 갈래색 아홉을 여기서 지웠습니다.</b>
     사장님 말씀 「목각처럼 색 싹 빼」 로 navRamp 이 무채색만 돌려주게
     됐습니다. 빠진 것 — 서랍 묶음 다섯(#8231EB · #1D64BB · #197355 ·
     #337221 · #6D6728)과 위 즐겨찾기 띠가 쓰던 같은 줄기 넷(#167172 ·
     #1D7338 · #275AE0 · #417022). 목각 밖의 색 31 → <b>22</b>. */
  /* 우리 색표엔 있으나 목각엔 없는 둘 */
  '#123A96',   /* --t-point-d — 목각에는 진한 파랑이 없습니다 */
  '#F1F3F5',   /* --t-line-2  — 목각에는 카드 안쪽 줄 색이 없습니다 */
  /* 🎨 2026-11-02 (판 X286 · 사장님 말씀 「디자인과 색상을 재배치하여 각자 역할이 다르다는것을」).
     <b>--t-teal-d</b> 입니다 — 하루 다섯 걸음의 ④ 기록(청록) <b>글자색</b>. 청록 본색(--t-teal #0891B2)은
     흰 위 3.68 이라 14px 글이 안 읽혀(4.5 바닥) 판 X169 에서 만든 짙은 짝을 씁니다. 새로 지은 색이
     아니라 우리 색표에 이미 있던 토큰이고, 목각에는 청록 걸음이 없어 여기 적습니다. */
  '#0E7490',   /* --t-teal-d — ④ 기록 걸음 글자 · 지금 걸음 바탕 (흰 글 5.36:1) */
  /* ★★ 2026-10-30 (판 X262 · 사장님 말씀 「반만 11개중에 지금 고칠수 있는거 다
     고쳐줘」 — 대장 X08). <b>--t-bg-b</b> 입니다. 전부터 111군데에서 쓰던 우리
     토큰인데, 이 자가 도는 화면 아홉에는 그 색이 안 떠서 여기 안 적혀 있었습니다.
     이번에 손으로 박아 둔 연한 파랑 바탕 셋(#F0F9FF · #F4F8FF · #F6F9FF · 차이
     5·2·1)을 이 이름으로 보내자 그 화면들에 서면서 <b>이 자가 잡았습니다</b>.
     ⚠ <b>이 자가 맞았습니다</b> — 저는 check-onepal·check-indigo 만 돌리고 이 자를
       안 돌려서 CI 에서 빨간불을 봤습니다. X08 의 재는 법에 <b>둘 다</b> 적혀
       있는데 하나만 돌린 제 잘못입니다 (0번 「고치는 중에 계속 돌리십시오」).
     ★ 색이 바뀐 것이 아니라 <b>이름으로 바뀐 것</b>입니다 — 눈에는 차이 5 이하라
       한 톨도 안 달라집니다(앞판과 화면을 겹쳐 재어 확인했습니다). */
  '#F5F9FF',   /* --t-bg-b    — 목각에는 연한 파랑 바탕이 없습니다 */
  /* 옛 Tailwind 계열 — 화면마다 재면서 줄여야 합니다.
     한 번에 바꾸면 무엇이 깨졌는지 알 길이 없습니다. */
  '#000000', '#0369A1', '#075985', '#0F172A', '#0F766E',
  '#34D399', '#42506A', '#475569',
  '#5B21B6', '#64748B', '#7C2D12', '#92400E', '#9CA3AF', '#B45309',
  '#E8F2FF', '#F0F9FF', '#F6F8FB', '#FAFBFC', '#FFFBEB',
  /* ⚠ 이 하나는 <b>제 컨테이너에서는 안 뜹니다</b> — CI 에서만 뜨는 오류
     상태의 붉은색입니다. 못 본다고 없는 것이 아닙니다 (1번).          */
  '#991B1B',
  /* ★★ 2026-10-23 (판 X169) · <b>읽히라고 목각에서 한 칸 내린 둘</b>.
     사장님 말씀 「다 가독성이 떨어져 보기 쉽게 정리해야되 <b>전부</b>」
     (대장 X146) 가 먼저 말씀(「목각과 토시 하나 색상 하나 안 틀리게」)을
     <b>대신합니다</b> — 판 X151 에서 --t-sub2 가 같은 길을 갔습니다.
     ⚠ <b>지우지 마십시오.</b> 되돌리면 흐린 글씨가 519곳 되살아납니다.    */
  '#636C78',   /* --t-sub  — 목각 #6B7684 은 흰 바탕 4.62 지만 <b>회색 카드</b>
                  (#F1F3F5~#F7F9FA) 위에서 4.15~4.49 였습니다. 이 앱은 글을
                  회색 카드 위에 올립니다. check-read 가 이 자리를 지킵니다 */
  '#B91C1C'    /* --t-neg-d — 빨강을 <b>글씨</b>로 쓸 때. --t-neg(#DC2626)은
                  제 연한 바탕(#FEF2F2) 위에서 4.41 입니다. 이름은 2026-10-05
                  에 사장님이 허락하신 것이고, 이번에 쓰는 자리를 넓혔습니다 */,

  /* 🎨 2026-12-23 (판 X1143 · 사장님 말씀 「칸의 색상과 디자인을 다시 짜봐 이쁠거 같아」).
     🧰 도구의 묶음 여섯에 저마다 색을 주었습니다. 목각은 묶음 카드를 회색 한 벌로
     그렸으니 <b>이 열일곱은 목각에 없는 것이 맞습니다</b> — 사장님이 바꾸라 하셔서 바꾼
     자리라 여기 적습니다 (이 자가 적어 둔 길 그대로).
     ★ 값은 <b>app/ui.css 색표 일곱 줄</b>에만 있습니다 — 여기 목록은 「허락한 색」 이지
       색을 고르는 자리가 아닙니다 (5번). 색을 바꾸시려면 ui.css 를 고치고 여기도 같이 고칩니다.
     ★ 묶음마다 셋 — bg(카드 바탕) · tint(동그라미·딱지 테두리) · deep(이름 옆 개수·▼).
       deep:bg 대비는 모두 4.5:1 위이고 check-tlpcols [13] 이 브라우저에서 잽니다.
     ⚠ --t-seal / --t-sealk(광고심의 색)는 쓰지 않았습니다. */
  '#FFFBF3', '#FFEFD6', '#A85B06',   /* 🌅 오늘 — 노랑 */
  '#F7FAFF', '#E3EDFF',              /* 🤝 고객 만나기 — 파랑 (deep 은 --t-point #1A56DB 그대로) */
  '#F5FBF7', '#DDF2E5', '#0B6B3A',   /* 📮 계약하고 나서 — 초록 */
  '#FFF8F9', '#FFE4E9', '#B52D48',   /* 📣 고객 늘리기 — 분홍 */
  '#FAF8FF', '#EBE5FD', '#5433CC',   /* 📚 찾아보고 배우기 — 보라 */
  '#F8FAFC', '#E7ECF3', '#3F4E63'    /* ⚙️ 팀 · 설정 — 회색 */
];

const SEED = () => {
  try { localStorage.setItem('apex_login_ok','1'); } catch(e){}
  ['osLoadProfile','osProfileApply','osShowLoginGate','arLoad','osLoadClients','osCliInfoLoad',
   'osRepListLoad','osLoadAnalysis','toast','nlLoad'].forEach(k => { window[k] = function(){}; });
  window.cmLoadAll = function(cb){ CM.loaded = true; if (cb) cb(); };
  window.osTabAllowed = function(){ return true; };
  window.setupDone = function(){ return true; }; window.setupCanRun = function(){ return true; };
  window.osClient = function(){ return null; };
  OS.profile = {id:'me',user_id:'me',name:'홍길동',role:'fp',team:'A',active:true};
  OS.session = {user:{id:'me'}};
  OSC.loaded = true; OSC.busy = false; OSC.err = ''; OSC.reps = []; OSC.list = [];
  AR.loaded = true; AR.busy = ''; AR.cliRows = []; AR.db = [];
  CM.loaded = true; CM.meta = {};
  try{ osHideLoginGate(); }catch(e){}
  try{ renderNav(); }catch(e){}
  go('home');
};

/* 화면에 <b>실제로 칠해진</b> 색만 모읍니다 — 안 보이는 규칙은 안 셉니다 */
const PAINT = () => {
  const hex = s => { const n = (s||'').match(/[\d.]+/g);
    return n ? ('#' + n.slice(0,3).map(x => (+x).toString(16).padStart(2,'0')).join('').toUpperCase()) : s; };
  const solid = c => { const n = (c||'').match(/[\d.]+/g); return !!(n && (n.length<4 || +n[3]>.5)); };
  const bgOf = el => { let e = el; while (e) { const cs = getComputedStyle(e);
    if ((cs.backgroundImage||'none') !== 'none') return null;
    if (solid(cs.backgroundColor)) return hex(cs.backgroundColor); e = e.parentElement; } return '#FFFFFF'; };
  const used = {};
  document.querySelectorAll('*').forEach(e => {
    const cs = getComputedStyle(e);
    if (!e.offsetParent && cs.position !== 'fixed') return;
    const r = e.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    [cs.color, cs.backgroundColor].forEach(v => { if (solid(v)) { const h = hex(v); used[h] = (used[h]||0)+1; } });
  });
  /* 흰 카드 하나와 그 뒤 판 */
  const cards = [].slice.call(document.querySelectorAll('div')).filter(e => {
    const cs = getComputedStyle(e), r = e.getBoundingClientRect();
    return solid(cs.backgroundColor) && hex(cs.backgroundColor) === '#FFFFFF' &&
           r.width > 300 && r.height > 100 && parseFloat(cs.borderRadius) >= 8;
  });
  const c = cards[0];
  return { used: used,
           카드둥글기: c ? getComputedStyle(c).borderRadius.split(' ')[0] : '',
           카드수: cards.length,
           판: c ? bgOf(c.parentElement) : '' };
};

(async () => {
  await new Promise(r => srv.listen(PORT, r));
  const b = await chromium.launch();

  console.log('\n[1] 목각에서 <b>자를 읽는다</b>');
  const m = await b.newPage({ viewport: { width: 1280, height: 1000 } });
  const merr = []; m.on('pageerror', e => merr.push('' + (e && e.message)));
  await m.goto('http://127.0.0.1:' + PORT + 목각, { waitUntil: 'domcontentloaded' });
  await m.waitForTimeout(1800);
  const MG = await m.evaluate(PAINT);
  /* ★ <b>칠한 색만 보면 좁습니다.</b> 목각 색표에 있는데 그 화면에 안 뜬
     색(예 #DC2626 · #E5E8EB · #123A96)까지 「목각에 없는 색」 이라고
     잡으면 <b>헛것을 잡습니다</b> (8번). 색표도 같이 읽습니다. */
  const 목각표 = await m.evaluate(() => {
    const out = [];
    for (const sh of document.styleSheets) {
      let rules = []; try { rules = sh.cssRules || []; } catch (e) {}
      for (const r of rules) {
        if (!r.style || !/:root/.test(r.selectorText || '')) continue;
        for (const n of r.style) {
          const v = r.style.getPropertyValue(n).trim();
          if (/^#[0-9a-f]{3,8}$/i.test(v)) {
            let h = v.replace('#','');
            if (h.length === 3) h = h.split('').map(c => c + c).join('');
            out.push('#' + h.toUpperCase());
          }
        }
      }
    }
    return [...new Set(out)];
  });
  const 목각색 = [...new Set(Object.keys(MG.used).concat(목각표))];
  is(Object.keys(MG.used).length >= 15,
     '  목각이 <b>실제로 칠한 색</b>을 읽었다 — ' + Object.keys(MG.used).length + '가지');
  is(목각표.length >= 10,
     '  목각의 <b>색표</b>도 읽었다 — ' + 목각표.length + '가지 (그 화면에 안 떠도 목각의 색입니다)');
  is(!!MG.판 && MG.카드수 >= 3,
     '  목각의 판과 카드를 잡았다 — 판 <b>' + MG.판 + '</b> · 흰 카드 ' + MG.카드수 +
     '개 · 둥글기 ' + MG.카드둥글기);
  is(merr.length === 0, '  목각이 조용히 터지지 않았다' +
     (merr.length ? (' ← ' + merr.slice(0,2).join(' | ')) : ''));
  await m.close();

  console.log('\n[2] 앱의 <b>판과 카드</b>가 목각과 같다');
  const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
  const errs = []; p.on('pageerror', e => errs.push('' + (e && e.message)));
  await p.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(2400);
  await p.evaluate(SEED);
  await p.waitForTimeout(1600);
  const AP = await p.evaluate(PAINT);
  is(AP.판 === MG.판, '  판이 목각과 같다 — 앱 ' + AP.판 + ' / 목각 ' + MG.판);
  is(AP.카드둥글기 === MG.카드둥글기,
     '  카드 둥글기가 목각과 같다 — 앱 ' + AP.카드둥글기 + ' / 목각 ' + MG.카드둥글기);

  console.log('\n[3] ★ 앱이 <b>목각에 없는 색</b>을 쓰는 가짓수');
  /* ★ <b>홈만 보면 안 됩니다.</b> 처음에 홈만 재고 되돌림 시험을 했더니,
     다른 화면에 이상한 색을 넣어도 <b>안 울었습니다</b> — 그 화면을 안 열어
     색이 칠해지지도 않았기 때문입니다. 안 우는 알람입니다 (8번).
     그래서 아래 띠 화면을 <b>다 돌면서</b> 모읍니다.                   */
  const tabs = await p.evaluate(() =>
    [...new Set(TB.map(x => x.id).concat(['tools','me','settings','report','news_live']))]);
  const 모은색 = Object.assign({}, AP.used);
  for (const t of tabs) {
    await p.evaluate(x => { try{ go(x); }catch(e){} }, t);
    await p.waitForTimeout(650);
    const r = await p.evaluate(PAINT);
    Object.keys(r.used).forEach(h => { 모은색[h] = (모은색[h]||0) + r.used[h]; });
  }
  console.log('      · 돌아본 화면 ' + tabs.length + '개 — ' + tabs.join(' · '));
  const 없는색 = Object.keys(모은색).filter(h => 목각색.indexOf(h) < 0).sort();
  const 새것 = 없는색.filter(h => 목각밖의색.indexOf(h) < 0);
  is(새것.length === 0,
     '  ★ <b>목각 밖의 새 색</b>이 없다 — 지금 ' + 없는색.length + '가지 (적어 둔 것 ' +
     목각밖의색.length + '가지)' +
     (새것.length ? ('\n      ✗ ' + 새것.join(' · ') +
       '\n      → 목각에 있는 색으로 바꾸거나, 뜻이 있으면 위 목각밖의색 에 <b>까닭과 함께</b> 적으십시오') : ''));
  const 사라진것 = 목각밖의색.filter(h => 없는색.indexOf(h) < 0);
  /* ⚠ <b>지우라고 적지 않습니다</b> (2026-10-30 · 판 X262). 여태 「목록에서 지워
     주십시오」 라고 찍었는데, 바로 위 목록의 <b>#991B1B 옆에 제 손으로</b>
     「이 하나는 제 컨테이너에서는 안 뜹니다 — CI 에서만 뜨는 오류 상태의
     붉은색입니다. <b>못 본다고 없는 것이 아닙니다</b>(1번)」 라고 적어 두었습니다.
     <b>한 자가 같은 물음에 두 답</b>을 하고 있었고, 찍히는 쪽을 읽은 세션이 지우면
     그 색이 뜨는 날 <b>까닭 없이 빨개집니다</b> (5번 · 0-1번).
     ★ 이 자는 <b>새 색에만</b> 빨간불을 켜므로 남겨 두어도 해가 없습니다.
       정말 안 쓰는 색이라고 <b>재서 확인했을 때만</b> 사람이 지우십시오.
     ★ check-onepal 의 「봐주는색짝」 도 같은 글로 맞춰 두었습니다.           */
  if (사라진것.length)
    console.log('      · 오늘은 안 나온 색 ' + 사라진것.length + '가지 — <b>지우지 마십시오</b>' +
                '(다른 날·다른 기계에서 다시 섭니다 · 위 #991B1B 쪽지): ' + 사라진것.join(' · '));

  console.log('\n[4] 조용히 터지지 않았나');
  is(errs.length === 0, '  터진 곳이 없다' + (errs.length ? (' ← ' + errs.slice(0,2).join(' | ')) : ''));

  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(bad ? ('✗ ' + bad + '가지 빨간불')
    : '✓ 앱이 목각과 같은 판·카드를 쓰고, 목각 밖의 색이 안 늘었습니다.');
  process.exit(bad ? 1 : 0);
})();

/* ═══════════════════════════════════════════════════════════════
   check-cusv2.js — 🪪 <b>새 고객 화면(시안 9차 「고객 한 분」)이 예전 고객 창을 안 깨나</b> (판 X512)

   사장님 말씀 (2026-11-20) — 「그 다음거 해」(③ 고객 화면) ·
   「가장 중요한건 목각 그대로 따라가서, 목각 디자인에서, 맞는 기능들을 채우는게 먼저」 ·
   「새화면을 먼저 기준으로 하고, 구화면을 누르면 전 버전으로」.

   ⚠ 이 자는 <b>안전망</b>입니다 — 「시안과 같은가」 는 시안 사진과 새 화면 사진을 나란히 놓고 봅니다(PR 쪽지).

   ── 보는 것 (브라우저 없이) ──────────────────────────────────────
     [1] ★★ 고객 창은 하나(판 X761) — 예전에 「↩ 예전 화면」 고른 기기(old)도 새 화면 · 단추 없음 · 자동 점검(webdriver)만 예전 화면
     [2] ★★ 모두에게 끄는 한 줄(ALLOWED=false)
     [3] ★★ index.html 은 세 자리만 — 싣기 · 요약 자리(cv2Box) · cuwPaint 안 다시 그리기, 모두 typeof/try 안
     [4] ★★ 칸 차례가 시안 openCust 그대로 (이름 → 단추 넷 → 단계 → 지금 상황 → 권할 것 → 아는 것 → 보험 → 기록 → 더 보기)
     [5] ★★ 칸을 채우고 누르면 부르는 라이브 함수가 <b>정말 있다</b>
     [6] ★★ 「＋ 적기」 가 데려가는 칸(cmCare · cmWorry …)이 <b>정말 있다</b> — 없으면 눌러도 아무 데도 못 감
     [7] ★  서버를 안 부르고 저장은 이 기기 고르기 한 칸뿐
     [8] ★  옷은 .cv2 아래 · #cusWin.cv2-on(요약 · 고치기 화면 아닐 때)으로만
     [9] ★  가짜 데이터로 그려 본다 — 단계 칸 · 권할 것 · 배정 줄 없는 분 · 예전 화면 · 한 칸이 터져도
     [12] ★ 판 X513 — 지금 상황 · 걱정 · 기록 시트: 있던 cmSave({care}·{worry}) · cmTouchAdd 만 부르고, 고른 뒤 두 화면을 다시 그린다
     [14] ★  판 X526 — 이름 줄 금액 칸 · 청약 단계 「✓ 계약됐어요」 → 오늘 화면의 그 시트(HOME_V2.amt · won) · 시트가 없는 판이면 예전 글자
     [13] ★★ 판 X515 — 고객 탭 목록(시안 rCust · rList): 담당자 · 찾기는 예전 그대로 거친 줄 · 단계 칩 · 한 줄 칸 · 넣기 · 예전 화면 길
     [15] ★★ 판 X585 — ✏️ 실명 한 번에 적기: 가린 이름만 있는 분만 띠 · 시트 · 저장은 있던 cmRealSet 만(배정 DB · 실명 있는 분 · 빈 칸은 안 건드림)
     [16] ★★ 판 X585 — 👤 배정 DB 의 실명을 자동으로: cmName = 실명표 → 이어진 줄(client_id) → 같은 담당자 · 같은 모양 딱 한 분. 둘이 다르면 안 씀 · 서버 더 안 부름
     [17] ★★ 판 X982 — 지금 상황 「개업 · 사업」 + 🏢 법인 모듈 꺼짐 → 켜기 한 줄(MOD_LIST · modSet 만) · 켜짐 · 모름 · 다른 상황엔 안 섬
     [10] ★ 이분 여정 — 「지금」 칸을 단계 · 약속 날로 세고, 보낸 날은 지어 붙이지 않는다 · 보낼 말 · 자세히 시트
   ═══════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, 'app/cus-v2.js'), 'utf8');
const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const rd = p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return ''; } };
const OTHER = ['app/hm-door.js', 'app/apex-cusone.js', 'apex-cusone.js', 'ta-open.js', 'apex-stage.js'].map(rd).join('\n');
const 걷기 = s => s.replace(/\/\*[\s\S]*?\*\//g, '');
const sc = 걷기(SRC);

/* ── 가짜 창 ── */
function box(store, opt) {
  opt = opt || {};
  const ls = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
  const els = {}, Q = [];
  const win = { classList: { s: new Set(), toggle(c, v) { v ? this.s.add(c) : this.s.delete(c); }, remove(c) { this.s.delete(c); }, contains(c) { return this.s.has(c); } } };
  const doc = {
    head: { appendChild: e => { els[e.id] = e; } }, documentElement: {},
    body: { appendChild: e => { els[e.id] = e; } },
    createElement: t => { const cl = new Set(); return { tagName: t, id: '', textContent: '', innerHTML: '', className: '', attrs: {}, setAttribute(k, v) { this.attrs[k] = v; },
      classList: { add: c => cl.add(c), remove: c => cl.delete(c), contains: c => cl.has(c) } }; },
    getElementById: id => {
      if (id === 'cusWin') return win;
      if (id === 'cv2') { const b = els.cv2Box; if (!b || b.innerHTML.indexOf('id="cv2"') < 0) return null; return { classList: { contains: c => c === 'off' && b.innerHTML.indexOf('class="cv2 off"') >= 0 } }; }
      return els[id] || null;
    }
  };
  els.cv2Box = { innerHTML: '' };
  const stage = opt.stage === undefined ? 'AP' : opt.stage;
  const meta = opt.meta || { care: '부모님 일', worry: '엄마 간병이 걱정이에요', fam: '남편', touch: [{ at: '2026-11-18', how: '전화', note: '다음 주에 다시' }] };
  const said = [];
  const g = {
    said, copyText: t => said.push(['copy', t]), cmTouchAdd: (id, note, how, at, cb) => { said.push(['touch', id, note, how, at]); if (cb && cb.ok) cb.ok(at); },
    CM_CARE: ['', '결혼 준비', '부모님 일', '은퇴 준비'], cmSave: (id, p, then) => { said.push(['save', id, JSON.stringify(p)]); if (then) then(); }, cmDetailPaint: id => said.push(['dp', id]),
    MSG_V2: opt.noMsg ? undefined : { open: o => { (g.__msgLog = g.__msgLog || []).push(o); } },
    ccMsgText: () => '[ccMsg] 고객님 안녕하세요',
    HM_TAMSG: { list: x => (x && x.k === 'touch' ? ['m1'] : []), text: (k, x, ch) => '안부 ' + k + '·' + ch, area: () => '' },
    MST_TOUCH: [{ ic: '🧾', t: '청구', why: '받을 돈', say: '영수증' }, { ic: '💳', t: '보험료 잘 빠지는지', why: '미납', say: '이번 달도' }], OS: { profile: { name: '홍판서' } },
    TA_MSG: { MSG: [{ k: 'ok', t: '만남 승낙' }, { k: 'eve', t: '전날 확인' }, { k: 'go', t: '당일 출발' }, { k: 'thanks', t: '만난 직후 감사' }, { k: 'report', t: '분석표 전달' }, { k: 'later', t: '결정 보류 1주 후' }, { k: 'signed', t: '계약 감사' }],
      textFor: (k, f, ch) => '[' + k + '] ' + f.c + '님 · ' + (f.me || '') + ' · ' + ch },
    localStorage: ls, navigator: { webdriver: !!opt.robot }, document: doc, setTimeout: f => { Q.push(f); return 0; }, toast: () => {},
    osEsc: s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
    OSC: { current: { id: 'c1', name_masked: '홍*동' } },
    cmOf: opt.cmThrow ? () => { throw new Error('boom'); } : () => meta,
    CM_BASE: { c1: opt.base || { by: 1981, gd: 'F', inc: 300 } },
    CUS: { db: opt.noDb ? null : { id: 'd1', stage, region: '순천', dong: '연향동', expect_premium: 150000, source: '보장분석', contract_premium: null }, calls: [] },
    /* 판 X748 — 첫 화면 「기록 한 칸」 이 읽는 결과 표(진짜는 app/index.html 의 CSH_RES 한 곳) */
    CSH_RES: [['call', '통화됐어요', 3, '상담', '', ''], ['miss', '부재', 1, '부재', '부재', '']],
    oscAge: by => (by ? 2026 - by : null), cmName: c => c.name_masked, cmWhoName: () => '홍판서',
    cuwToday: () => '2026-11-20', cuwAppt: () => opt.appt || '', cuwApptDay: a => String(a).slice(0, 10), cuwApptTxt: a => a, cmNextAll: () => opt.next || [],
    ccTelOf: () => '010-0000-0000', cmFfCount: () => 4, cmFfTotal: () => 25, cusTabN: k => (k === 'doc' ? 2 : null),
    cusLog: (calls, t) => t.map(x => ({ src: 'touch', kind: x.how, note: x.note, at: x.at })), CC_HOWE: { '전화': '📞' },
    OSCP: { rows: [{}, {}], busy: false },
    osTabAllowed: () => true, navItemOf: id => ({ id, icon: '🔧', title: '도구 ' + id }),
    MK_TALK: { CATS: { care: { label: '간병·노후', hook: '요즘 간병비가 하루 십몇만 원이래요', dambo: ['간병인', '치매'] }, cancer3: { label: '암·뇌·심장', dambo: ['암', '뇌'] }, hospital: { label: '병원비', dambo: ['실손'] }, women: { label: '여성', dambo: ['유방'] }, child: { label: '자녀', dambo: ['어린이'] }, life: { label: '생활·배상', dambo: ['일배책'] }, accident: { label: '상해', dambo: ['골절'] } } },
    APEX_STAGE: { aimText: s => s + ' 목표', objFill: (t, who, src) => String(t).split('OOO').join(who), taAge: [{ k: '4050', t: '40·50대', pt: '가족과 함께 보는 자리', tip: '<b>함께</b> 봅니다', add: '같이 보실까요', no: '혼자 결정 재촉' }], objList: () => [{ key: 'family', title: '가족과 상의할게요', one: 'OOO님 그럼요', follow: '같이 뵙죠', avoid: '재촉' }, { key: 'money', title: '돈 여유 없어요' }, { key: 'think', title: '생각해 볼게요' }, { key: 'many', title: '보험 이미 있어요' }],
      of: s => ({ know: [{ tab: 'wallets', g: '펴 놓을 것', w: '빈 통장' }, { tab: 'treatpay' }] }) },
    HM_DOOR: { THEME_CAT: { silson: 'hospital' }, prods: k => [{ co: '홍손보', nm: '간병 플랜' }] }, TA_OPENER: { db: () => ({ theme: 'silson' }) }, TA5: { THEMES: { silson: { name: '실손 점검' } } }
  };
  g.window = g;
  vm.createContext(g);
  let src = SRC;
  if (opt.allowed === false) src = src.replace('var ALLOWED = true;', 'var ALLOWED = false;');
  vm.runInContext(src, g);
  return { g, els, win, store, flush: () => { while (Q.length) Q.shift()(); } };
}
/* 창에 넣은 뒤에 한 박자(setTimeout) — 브라우저와 같은 차례 */
const paint = B => { B.els.cv2Box.innerHTML = B.g.cusV2Html(B.g.OSC.current); B.flush(); return B.els.cv2Box.innerHTML; };

console.log('\n[1] 고객 창은 하나 — 「↩ 예전 화면」 없음 (판 X761 · 사장님 말씀 2026-12-06 「하나로 … 분산되서 안하기로 했잖아」)');
let B = box({});
is(B.g.CUS_V2.on() === true, '고른 적 없는 기기 = 새 화면');
is(box({ apex_cus_v2: 'old' }).g.CUS_V2.on() === true, '★ 예전에 「↩ 예전 화면」 을 눌렀던 기기(old)도 이제 새 화면 하나');
is(box({}, { robot: true }).g.CUS_V2.on() === false, '자동 점검 브라우저(webdriver) = 예전 화면 — 옛 고객 창 점검이 그대로 돈다');
B = box({ apex_cus_v2: 'old' }); let h = paint(B);
is(/class="who"/.test(h) && !/예전 화면/.test(h) && !/cusV2Use\(false\)/.test(h), '★ 창 어디에도 「↩ 예전 화면」 단추가 없다');
B.g.cusV2Use(true);
is(B.store.apex_cus_v2 === '1' && /class="who"/.test(B.els.cv2Box.innerHTML), 'cusV2Use(true) → 이 기기에 1 · 바로 다시 그림');

console.log('\n[2] 모두에게 끄기');
B = box({ apex_cus_v2: '1' }, { allowed: false }); h = paint(B);
is(/var ALLOWED = true;/.test(SRC) && B.g.CUS_V2.on() === false && !/vchip/.test(h), 'ALLOWED=false 한 줄이면 새 화면도 단추도 안 선다');

console.log('\n[3] index.html 은 세 자리만');
is((IX.match(/<script src="cus-v2\.js"><\/script>/g) || []).length === 1 && IX.indexOf('<script src="cus-v2.js">') > IX.indexOf('<script src="home-v2.js">'), 'cus-v2.js 를 한 번, home-v2.js 뒤에 싣는다');
const hostLine = `'<div class="cv2-box" id="cv2Box">'+((typeof cusV2Html==='function')?cusV2Html(c):'')+'</div>'+`;
is(IX.split(hostLine).length === 2 && IX.indexOf(hostLine) < IX.indexOf(`cusSec('sum','<div id="cuwNow">'`) && IX.indexOf(hostLine) > IX.indexOf('function osClientDetailHtml(c){'),
  '요약 자리(cv2Box) 한 줄이 osClientDetailHtml 안, 예전 요약(cuwNow) 바로 앞 — 파일이 없어도 빈 칸');
const cp = IX.slice(IX.indexOf('function cuwPaint(c){'), IX.indexOf('function osClientDetailHtml(c){'));
is(/try\{ if\(typeof cusV2Paint==='function'\)cusV2Paint\(c\); \}catch\(eV2\)\{\}/.test(cp), 'cuwPaint 안에서 다시 그리기 — typeof · try 안');
/* ★ 판 X1117 — 「몇 번 적혔나」 가 아니라 「index.html 이 제 손으로 다시 짓지 않고 <b>부르기만</b> 하나」 를 잽니다 (8번).
   부르는 자리는 늘어도 됩니다(판 X1117 에 중심 세 가지가 cusV2SendAny 를 하나 더 부릅니다).
   늘면 안 되는 것은 <b>index.html 안의 선언</b>과 <b>맨몸 부름</b>입니다 — 파일이 없을 때 터집니다. */
{ const defs = IX.match(/function\s+cusV2\w*\s*\(|(?:window\.|g\.)?cusV2\w*\s*=\s*function/g) || [];
  const uses = IX.match(/cusV2\w*/g) || [];
  const names = [...new Set(uses)], naked = [];
  names.forEach(nm => { const re = new RegExp(nm + '\\s*\\(', 'g'); let m;
    while ((m = re.exec(IX))) { const back = IX.slice(Math.max(0, m.index - 200), m.index);
      if (back.indexOf('typeof ' + nm + "==='function'") < 0 && back.indexOf('typeof ' + nm + " === 'function'") < 0) naked.push(nm); } });
  is(defs.length === 0 && naked.length === 0 && uses.length >= 14,
    'index.html 은 고객 창을 제 손으로 안 짓고 부르기만 한다 — 선언 ' + defs.length + '개 · 맨몸 부름 ' + JSON.stringify([...new Set(naked)]) + ' · 부르는 자리 ' + uses.length + '곳(열네 곳 이상)'); }
{ const dbw = IX.slice(IX.indexOf('function cusDbHtml('), IX.indexOf('function cusSec('));
  is(/try\{ if\(typeof cusV2DbSendHtml==='function'\)h\+=cusV2DbSendHtml\(r\); \}catch\(eS\)\{\}/.test(dbw) && dbw.indexOf('cusV2DbSendHtml') > dbw.indexOf('어떻게 됐나요?') && dbw.indexOf('cusV2DbSendHtml') < dbw.indexOf('cshStageHtml'),
    '배정 DB 창(cusDbHtml) — 결과 바로 밑 📅 약속 잡혔어요 · 💬 보낼 말 한 줄 · typeof · try 안(판 X1058)'); }
is(/if\(OSC\.view==='detail'&&OSC\.current\)\{ var cwh=osClientDetailHtml\(OSC\.current\); try\{ if\(typeof cusV2Split==='function'\)\{ var cws=cusV2Split\(cwh\); if\(cws\)return cws; \} \}catch\(eSp\)\{\} return cwh; \}/.test(IX),
  'PC 나란히(판 X608) — 고객 창을 그릴 때 한 줄 · typeof · try 안 · 빈 글이면 예전 그대로');

console.log('\n[4] 칸 차례 = 시안 openCust');
B = box({}); h = paint(B);
/* 🪪 판 X748 — 첫 화면 한 장(계획 X744 의 A 판 · 사장님 「추천으로 해」): 이름 → 단추 → 다음 할 일 → 기록 한 칸 → 최근 기록 → 🔎 이분 자세히(단계 · 지금 상황 ·
   권할 것 · 아는 것 · 보험) → 📂 더 보기. 시안 openCust 의 칸은 <b>하나도 안 빠지고</b> 접힌 칸 안에 같은 차례로 섭니다. 첫 화면 길이 · 누를 것은 check-onepage 가 실제로 잽니다 */
const ORD = ['class="who"', 'class="qa4', 'class="nxb', 'class="rec1"', '<b>기록</b>', 'data-fd="deep"', 'class="steps"', 'class="sit"', 'class="recc"', '<b>아는 것</b>', '<b>보험</b>', 'data-fd="more"', '<b>더 보기</b>'];
const at = ORD.map(k => h.indexOf(k));
is(at.every(x => x >= 0) && at.every((x, i) => !i || x > at[i - 1]), '이름 → 단추 → 다음 할 일 → 기록 한 칸 → 기록 → 🔎 자세히(단계 → 지금 상황 → 권할 것 → 아는 것 → 보험) → 📂 더 보기' + (at.some(x => x < 0) ? ' — 없음: ' + ORD.filter((k, i) => at[i] < 0).join(', ') : ''));

console.log('\n[5] 칸을 채우고 누르는 라이브 함수가 있다');
const has = n => new RegExp('function ' + n + '\\(|var ' + n + '\\s*=|g\\.' + n + '\\s*=|window\\.' + n + '\\s*=').test(IX + '\n' + OTHER);
const NEED = ['cmOf', 'oscAge', 'cmName', 'cmWhoName', 'cuwToday', 'cuwAppt', 'cuwApptDay', 'cuwApptTxt', 'cmNextAll', 'ccSms', 'cuwWrite', 'cuwNxOpen',
  'cusTab', 'cuwSheet', 'cusReveal', 'oscTopEdit', 'cqaWal', 'cmFfCount', 'cmFfTotal', 'cusTabN', 'ccTelOf', 'osTabAllowed', 'navItemOf', 'go', 'hmDoorGo', 'CM_BASE', 'CUS', 'CC_HOWE', 'copyText', 'cmTouchAdd', 'cregSrcName'];
const miss = NEED.filter(n => !has(n));
is(!miss.length, '부르는 함수 ' + NEED.length + '개가 앱에 있다' + (miss.length ? ' — 없음: ' + miss.join(', ') : ''));
is(/cusLog/.test(IX + OTHER), 'cusLog(통화 + 접촉 한 줄기)가 앱에 있다');
const sheets = (IX.match(/var CUW_SHEETS=\[[^\n]*/) || [''])[0];
is(/\['base'/.test(sheets) && /\['stage'/.test(sheets), '부르는 고치기 화면 base · stage 가 CUW_SHEETS 에 있다');
const tabs = (IX.match(/var CUS_TABS=\[[^\n]*/) || [''])[0];
is(['cov', 'doc', 'info'].every(k => tabs.indexOf("'" + k + "'") >= 0) && IX.indexOf("var CUS_TAB_OLD={glance:'sum',pol:'cov',clm:'cov',talk:'sum'}") >= 0,
  '더 보기의 탭 넷(talk · cov · doc · info)이 열린다 — talk 는 판 X720 부터 요약 탭 안(CUS_TAB_OLD.talk → sum)');

console.log('\n[6] 「＋ 적기」 가 데려가는 칸이 있다');
const F = (sc.match(/cusV2Jump\(\\'([A-Za-z]+)\\'\)/g) || []).map(s => s.match(/\\'([A-Za-z]+)\\'/)[1]);
const Fu = [...new Set(F.concat(['cmCare', 'cmWorry']))];   /* 상황 · 걱정은 판 X513 부터 시트 — 그 함수가 없는 판에서만 이 칸으로(jump) */
const nof = Fu.filter(id => !new RegExp('id=\\\\?"' + id + '\\\\?"|id=\\\\?\'' + id + '\\\\?\'').test(IX));
is(Fu.length >= 8 && !nof.length, '칸 ' + Fu.length + '개(' + Fu.join(' · ') + ')가 고객 창에 있다' + (nof.length ? ' — 없음: ' + nof.join(', ') : ''));
const ap = IX.slice(IX.indexOf('var CM_FIELDS=['), IX.indexOf('var CM_FIELDS=[') + 12000);
is(['fam', 'care', 'due', 'worry', 'bd', 'cd', 'ref'].every(k => ap.indexOf("['" + k) >= 0), '읽는 고객 칸 이름(fam · care · due · worry · bd · cd · ref)이 CM_FIELDS 에 있다');

console.log('\n[7] 서버 · 저장');
is(!/\.from\(|fetch\(|supabase|XMLHttpRequest|osClient\(/.test(sc), '서버를 부르지 않는다');
const sets = sc.match(/setItem\([^)]*\)/g) || [];
is(sets.length === 1 && /setItem\(KEY,/.test(sets[0]), '저장은 이 기기 고르기(apex_cus_v2) 한 칸뿐');
{
  /* ⚠ 이 줄은 전에 cmTouchAdd 를 <b>정확히 세 번</b> 부르나 로 재었다.
     그러자 판 X1106 에서 배정 DB 창의 기록(dbTouch)을 <b>제대로 보태을 뿐인데</b> 빨간불이 됐다.
     이 자가 지키려는 것은 <b>「새 저장 코드를 지지 않는다」</b> 이지 「몇 곳에서 부르나」 가 아니다 (8번).
     그래서 수를 못 박지 않고, 「있던 함수를 부른다 · 새 저장 길은 없다」 를 재다 —
     새 저장 길은 바로 위 두 줄(서버 부르기 · setItem 한 칸)이 여전히 막는다. */
  const sv = sc.match(/cmSave\([^)]*\)/g) || [];
  is(!/cshMark|hdbTo|cmNextSave/.test(sc) && sv.length === 2 && /cmSave\(id, \{ care: v \}/.test(sc) && /cmSave\(id, \{ worry: v \}/.test(sc) &&
     (sc.match(/cmTouchAdd\(/g) || []).length >= 3 && /function cmTouchAdd\(/.test(IX) && /function cmSave\(/.test(IX),
    '고객 칸 저장은 있던 함수뿐 — 상황 · 걱정 = cmSave({care}) · cmSave({worry}) 두 곳, 기록 · 「보냈어요」 = cmTouchAdd (새 저장 코드 없음 · 지금 ' + (sc.match(/cmTouchAdd\(/g) || []).length + '곳)');
}

console.log('\n[8] 옷은 .cv2 아래 · 요약 탭에서만 감춘다');
const cssBody = (SRC.match(/var C = \[([\s\S]*?)\];/) || ['', ''])[1];
const rules = [];
(cssBody.match(/'([^']*)'/g) || []).map(s => s.slice(1, -1)).join('').replace(/@media[^{]*\{((?:[^{}]*\{[^}]*\})*)\}/g, (m0, inner) => { inner.replace(/([^{}]+)\{/g, (m, sel) => { rules.push(sel.trim()); }); return ''; })
  .replace(/([^{}]+)\{[^}]*\}/g, (m, sel) => { rules.push(sel.trim()); return ''; });
const badSel = rules.filter(r => r.split(',').some(s => !/^\s*(\.cv2\b|\.cv2split\b|#cv2Sheet\b|#cv2Dim\b|#cusWin(\.cv2-on)?\[data-tab="sum"\]\[data-sheet=""\](>|:not\(\.cv2-talk\) )|#cusWin>\.cv2-box)/.test(s)));   /* .cv2split = PC 나란히 틀(판 X608 · 1100px 이상에서만) */
/* ★ 판 X512 CI — 새 화면 상자에 예전 칸 표시(data-cus-tab)를 붙였더니 check-cuswin 이 「요약 맨 위」 와 「인쇄 칸 수」 에 그 상자를 세어 빨간불 */
is(!/data-cus-tab/.test(IX.slice(IX.indexOf('id="cv2Box"') - 40, IX.indexOf('id="cv2Box"') + 40)) && /#cusWin>\.cv2-box\{display:none\}/.test(SRC) && /#cusWin\[data-tab="sum"\]\[data-sheet=""\]>\.cv2-box\{display:block\}/.test(SRC),
  '새 화면 상자는 예전 칸 표시(data-cus-tab)를 안 씀 — 요약 · 고치기 아님일 때만 자기 옷으로 보임(예전 창 점검의 맨 위 · 인쇄 칸 수에 안 섞임)');
is(rules.length > 30 && !badSel.length, '옷 ' + rules.length + '줄 모두 .cv2 · #cv2Sheet/#cv2Dim · #cusWin.cv2-on(요약·고치기 아닐 때) 아래' + (badSel.length ? ' — 밖: ' + badSel.slice(0, 3).join(' | ') : ''));
is(/#cusWin\.cv2-on\[data-tab="sum"\]\[data-sheet=""\]>\.cus-head\{display:none!important\}/.test(SRC) && /#cusWin\.cv2-on\[data-tab="sum"\]\[data-sheet=""\]>\[data-cus-tab="sum"\]:not\(\.cv2-box\)\{display:none!important\}/.test(SRC),
  '예전 머리 · 요약은 「요약 탭 + 고치기 화면 아님 + 새 화면」 일 때만 감춘다 — 연락 · 보장 · 서류 · 정보 · 고치기는 예전 그대로');
is(/@media print\{#cusWin>\.cv2-box\{display:none!important\}\}/.test(SRC), '인쇄에는 안 나온다(예전 칸이 다 나옴)');

console.log('\n[9] 가짜 데이터로 그려 본다');
B = box({}); h = paint(B);
is(/<button type="button" class="past"[^>]*>첫 전화/.test(h) && /<button type="button" class="cur"[^>]*>첫 만남/.test(h) && /<button type="button" class=""[^>]*>보장분석</.test(h),
  '단계 여섯 칸(시안 그대로) — AP 면 첫 전화 지남 · 첫 만남 지금 · 보장분석은 아직');
B = box({}, { stage: 'PC' }); let hp = paint(B);
/* 판 X858 · 사장님 말씀 (2026-12-12) 「pc가 청약」 — AP 가 만남 · 보장분석 · 제안을 다 품어, PC(청약)면 그 셋이 「지남」 · 청약이 「지금」 */
is(/class="past"[^>]*>보장분석/.test(hp) && /class="past"[^>]*>제안/.test(hp) && /class="cur"[^>]*>청약<small>PC/.test(hp), '청약(PC)이면 보장분석 · 제안 칸은 「지남」 — 라이브에 따로 된 단계가 없어 「지금」 으로는 안 켜짐');
{ const ho = paint(box({}, { stage: 'CS' })), hd = paint(box({}, { stage: '증권전달' }));
  is(/class="cur"[^>]*>청약<small>PC/.test(ho) && /class="cur"[^>]*>관리<small>CS/.test(hd), '옛 뜻 「CS」(청약 중)는 청약(PC) 칸 · 증권전달은 관리(CS) 칸이 「지금」'); }
B = box({}); h = paint(B);
is(B.win.classList.contains('cv2-on'), '창에 새 화면 표(cv2-on)가 붙는다');
is(/간병·노후 — 간병인 · 치매/.test(h) && B.g.CUS_V2.catPick(B.g.OSC.current).why === '걱정 한마디' && !/\(걱정 한마디\)/.test(h) && /cusV2Rec\(\)">자세히</.test(h),
  '권할 것 — 걱정 한마디(간병)가 지금 상황보다 먼저 · 시안처럼 괄호 설명 없이 · 단추는 「자세히」');
is(/가족과 함께 보는 자리/.test(h) && /「가족과 상의할게요」 「돈 여유 없어요」/.test(h), '어떻게(나이대 45세 → 4050) · 막히면(AP 단계 거절 둘)');
is(/<b>목표 15만원<\/b>|목표 15만원/.test(h) && /순천 연향동/.test(h) && /href="tel:010-0000-0000"/.test(h), '배정 줄의 목표 계약금액(판 X591) · 동네, 번호가 있으면 📞 전화');
is(/엄마 간병이 걱정이에요/.test(h) && /다음 주에 다시/.test(h) && /증권 2건/.test(h) && /4 \/ 25칸/.test(h), '걱정 · 기록 · 보험 건수 · 팩트파인딩 칸 수가 라이브 값 그대로');
B = box({}, { noDb: true, meta: {}, base: {} }); h = paint(B);
is(/<span>사는 곳<\/span><b>＋ 적기<\/b>/.test(h) && !/class="steps"[\s\S]*?class="cur"/.test(h.slice(h.indexOf('class="steps"'), h.indexOf('class="sit"'))) && /아직 아는 게 적어요/.test(h) && !/담당/.test(h.slice(0, h.indexOf('class="qa4'))) && /＋ 적기/.test(h),
  '배정 줄 없는 분 — 사는 곳은 빈칸 · 단계 칸 안 켬 · 여정 안 세움 · 빈 칸은 「＋ 적기」(지어내지 않음)');
is(/지금 상황이나 나이를 적으면 나와요/.test(h) && !/이분 여정/.test(h), '아무것도 모르면 권할 것은 지어내지 않고 「적으면 나와요」 · 단계 모르면 여정 칸 없음');
B = box({}, { stage: '거절' }); h = paint(B);
is(/class="chip w">거절/.test(h), '거절 단계는 이름 줄에 「거절」 딱지');
/* 판 X608 — 고객 한 경로 ② 고객 창 머리 */
{
  let B8 = box({}, { appt: '2026-11-20 14:00' }), h8 = paint(B8);
  is(/님<span class="chip b">첫 만남<\/span><\/div>/.test(h8) && !/님<span class="chip[^"]*">거절/.test(paint(box({}, { stage: '거절' }))),
    '② 이름 옆 단계 칩(AP → 첫 만남) · 거절은 이름 옆에 안 붙임(오른쪽 딱지 따로)');
  is(/<div class="nxb"><span class="e">🤝<\/span><span class="t"><small>다음 할 일<\/small><b>오늘 [^<]*약속<\/b><\/span><button type="button" onclick="[^"]+">💬 확인 카톡<\/button><\/div>/.test(h8),
    '② 다음 할 일 띠 — 오늘 약속이면 「💬 확인 카톡」 (요약 「지금 할 일」 과 같은 자)');
  let h9 = paint(box({}, { next: [{ what: '증권 전달', due: '2026-11-19' }] }));
  /* 판 X748 — 첫 화면 한 장에서는 띠의 「✍️ 기록」 · 「📅 일정 잡기」 를 안 세웁니다(바로 밑 기록 한 칸 · 바로 위 📅 와 같은 일). 그 둘은 「고치기」 화면 띠에 그대로 */
  is(/<b>기한 지남 · 증권 전달<\/b><\/span><\/div>/.test(h9) && /class="rec1"[\s\S]*?data-res=/.test(h9), '② 할 일이면 띠는 글만 · 적는 것은 바로 밑 「기록 한 칸」');
  let h10 = paint(box({}, {}));
  /* 판 X1058 — 잡기는 위 📅 가 아니라 결과 칸의 「📅 약속 잡혔어요」(J) 하나 — 위 줄에 또 세우지 않음 (5번) */
  { const B10 = box({}, {}); B10.g.HOME_V2 = { sched: () => {}, amt: () => {}, won: () => {} }; const hj = paint(B10), top = hj.slice(0, hj.indexOf('class="rec1"'));
    is(/class="nxb none[^"]*"[\s\S]*?아직 잡힌 게 없어요/.test(h10) && !/📅 일정 잡기|📅<span>일정<\/span>/.test(top) && /class="ap" onclick="cusV2Appt\(\)">📅 약속 잡혔어요/.test(hj),
      '② 할 일 · 약속이 없으면 「아직 잡힌 게 없어요」(지어내지 않음) · 잡기는 결과 칸의 「📅 약속 잡혔어요」 하나'); }
  is(!/class="tb2"/.test(h8) && /data-fd="deep"/.test(h8) && /data-fd="more"/.test(h8) && /class="steps"/.test(h8),
    '② 첫 화면은 탭 대신 접힌 줄 둘(🔎 이분 자세히 · 📂 더 보기) — 단계 칸은 그 안에 그대로');
  B8.g.cusV2Tab('edit'); B8.flush();
  is(/<div class="tb2">/.test(B8.els.cv2Box.innerHTML) && /📅 일정 잡기|✍️ 기록|💬 확인 카톡/.test(B8.els.cv2Box.innerHTML), '② 「고치기」 화면(cusV2Tab edit)은 예전 띠 · 탭 그대로');
  B8.g.cusV2Tab('look'); B8.flush();
  B8.g.cusV2Tab('edit'); B8.flush(); let he = B8.els.cv2Box.innerHTML;
  is(/class="on" onclick="cusV2Tab\('edit'\)">고치기/.test(he) && /cuwSheet\('base'\)/.test(he) && /cuwSheet\('fam'\)/.test(he) && /cuwSheet\('stage'\)/.test(he) && /cuwSheet\('cns'\)/.test(he) && !/class="steps"/.test(he) && /cusTab\('info'\)/.test(he),
    '② 「고치기」 — 있던 고치기 칸으로 가는 길만(사람 · 가족 · 이야기 · 팩트 · 단계 · 동의) · 요약 칸은 숨김 · 「더 보기」 는 그대로');
  B8.g.cusV2Tab('look');
  const S8 = SRC.slice(SRC.indexOf('  function editHtml(c) {'), SRC.indexOf('  function inner(c) {'));
  is(S8.length > 300 && !/\.rpc\(|\.from\(|setItem|fetch\(/.test(S8), '② 고치기 칸은 길만 — 새 저장 · 서버 없음');
  const SP = B8.g.cusV2Split;
  B8.g.innerWidth = 1440; const sp = SP('<div id="cusWin">창</div>'); B8.g.innerWidth = 390; const sp2 = SP('<div id="cusWin">창</div>');
  is(/class="cv2split"><div class="cv2sl"><div class="cv2 cl2" id="cl2">[\s\S]*id="oscList"[\s\S]*<div class="cv2sr"><div id="cusWin">창<\/div>/.test(sp) && sp2 === '' && box({}, { robot: true }).g.cusV2Split('<div>창</div>') === '',
    '② PC(1100px+) 왼쪽 명단 · 오른쪽 고객 창 · 폰 · 자동 점검 브라우저는 빈 글(예전 그대로)');
  /* 판 X610 — ④ 문 둘: 👥 고객(여기) · 🗂 팀·DB 관리(go crm) — 명단 화면 · PC 나란히 둘 다 */
  const DR = /<div class="door2"><button type="button" class="on">👥 고객<\/button><button type="button" onclick="go\('crm'\)">🗂 팀·DB 관리<\/button><\/div>/;
  is(DR.test(sp) && DR.test(B8.g.cusV2ListPage()), '④ 문 둘 — 👥 고객 · 🗂 팀·DB 관리(DB 통합 CRM) · 명단 화면과 PC 나란히 둘 다');
}
B = box({}, { cmThrow: true }); h = paint(B);
is(/class="who"/.test(h) && /class="qa4/.test(h) && /<b>더 보기<\/b>/.test(h), '고객 칸(cmOf)이 터져도 그 칸만 빠지고 나머지는 선다');
B = box({}, { next: [{ what: '보장분석 결과 전화', due: '2026-11-19' }] }); h = paint(B);
is(/기한 지남 · 보장분석 결과 전화/.test(h), '다음 할 일 — 요약 「지금 할 일」 과 같은 차례(기한 지난 할 일)');

console.log('\n[10] 이분 여정 · 보낼 말 · 자세히');
const J = (st, appt) => { const b = box({}, { stage: st, appt }); return b.g.CUS_V2.jNow(b.g.OSC.current); };
is(J('미접촉') === 'call' && J('TA', '2026-11-25T05:00:00Z') === 'ok' && J('AP', '2026-11-21T05:00:00Z') === 'eve' && J('AP', '2026-11-20T05:00:00Z') === 'go' &&
   J('AP', '2026-11-18T05:00:00Z') === 'thanks' && J('AP') === 'meet' && J('PC') === 'signed' && J('CS') === 'signed' && J('계약완료') === 'pdel' && J('증권전달') === 'done' && J('거절') === null,
  '「지금」 칸 — 첫 전화 · 약속 멀면 예약 확인 · 내일 전날 확인 · 오늘 당일 출발 · 지났으면 감사 · 청약(PC · 옛 뜻 CS) 계약 감사 · 계약완료 증권 전달 · 거절은 없음 (판 X858)');
B = box({}, { stage: 'AP', appt: '2026-11-21T05:00:00Z' }); h = paint(B);
const jr = h.slice(h.indexOf('<b>이분 여정</b>'), h.indexOf('<b>아는 것</b>'));
is(h.indexOf('class="recc"') < h.indexOf('<b>이분 여정</b>') && h.indexOf('<b>이분 여정</b>') < h.indexOf('<b>아는 것</b>') && (jr.match(/class="jr-r /g) || []).length === 10,
  '여정 열 칸이 권할 것과 아는 것 사이(시안 차례)');
is((jr.match(/jr-r dn/g) || []).length === 2 && /jr-r now"><i><\/i><span class="jr-t">💬 전날 확인/.test(jr) && /cusV2Msg\('eve'\)">보낼 말/.test(jr) && !/\d{1,2}\/\d{1,2}/.test(jr),
  '내일 약속 → 첫 전화 · 예약 확인 지남, 「전날 확인」 지금 + 보낼 말 · 보낸 날은 지어 붙이지 않음');
B.g.cusV2Msg('eve');
const op = B.g.__msgLog[0] || { items: [] };
is(op.items[0] && op.items[0].k === 'eve' && op.items[0].text('kakao') === '[eve] 홍*동님 · 홍판서 · kakao' && op.items[0].text('sms') === '[eve] 홍*동님 · 홍판서 · sms' && op.tel === '010-0000-0000',
  '보낼 말 → 보내기 화면(MSG_V2) · 맨 앞이 그 TA 글(TA_MSG.textFor · 이분 이름 · 내 이름) · 카톡/문자 따로 · 번호');
is(op.items.some(x => /이분께 맞춘 글/.test(x.lb)) && op.items.some(x => x.lb === '💳 보험료 잘 빠지는지' && x.note === '미납'),
  '같은 화면에 이분께 맞춘 글(ccMsgText) · 계약 고객 안부(MST_TOUCH) 도 고를 수 있다');
op.onSent(op.items[0], 'sms');
is(B.g.said.some(x => x[0] === 'touch' && x[1] === 'c1' && x[2] === 'TA 카톡 · 전날 확인' && x[3] === '문자'),
  '「보냈어요」 → 있던 접촉 기록(cmTouchAdd)에 「TA 카톡 · 전날 확인」 · 문자로 보냈으면 「문자」');
h = paint(B);
is(/<b>💬 보낼 말<\/b>/.test(h) && /onclick="cusV2Send\(\)"/.test(h) && /class="bub"><span>\[ccMsg\]/.test(h) && h.indexOf('<b>💬 보낼 말</b>') < h.indexOf('<b>아는 것</b>') &&
   (h.match(/class="bub"><span>\[ccMsg\]/g) || []).length === 1,
  '고객 화면 「💬 보낼 말」 칸(판 X1058 · 옛 「안부 카톡 · 문자」) — 이분께 맞춘 글을 카톡 말풍선으로 미리 · 누르면 보내기 화면 · 아는 것 앞 · 같은 글이 두 번 안 섬');
{ const n0 = B.g.__msgLog.length; B.g.cusV2Send(); const o2 = B.g.__msgLog[n0];
  is(o2 && o2.items[0] && /ccMsg/.test(o2.items[0].text('kakao')), '「💬 카톡으로 보내기」 → 보내기 화면(MSG_V2) · 맨 앞이 미리 보인 그 글'); }
/* 판 X1058 — 첫 화면 한 장에서는 위 💬 를 또 안 세움: 「💬 보낼 말」 의 단추 하나가 보내기 화면(고쳐 쓰기 · 다른 글 · 복사)으로 (5번) */
is(!/<span>카톡·문자<\/span>/.test(h) && (h.match(/onclick="cusV2Send\(\)"/g) || []).length === 1 && !/📋 복사|다른 글 고르기/.test(h.slice(h.indexOf('id="cv2Send"'))),
  '💬 보내기 단추는 하나 — 보내기 화면(MSG_V2)이 고쳐 쓰기 · 다른 글 · 복사를 다 함 · 위 줄 💬 · 복사 · 다른 글 고르기를 따로 안 둠');
B = box({}, { stage: '미접촉' }); h = paint(B);
is(/jr-r now"><i><\/i><span class="jr-t">📞 첫 전화[\s\S]*?go\('ta_script'\)">TA 대본/.test(h), '첫 전화가 지금이면 「TA 대본」(TA 스크립트로)');
B = box({}); paint(B); B.g.cusV2Rec();
const rs = B.els.cv2Sheet.innerHTML;
is(/① 무엇을/.test(rs) && /홍\*동님, /.test(rs) && /이번 달 · 홍손보 · 간병 플랜/.test(rs) && /② 어떻게/.test(rs) && /가족과 함께 보는 자리/.test(rs) &&
   /③ 들고 갈 화면/.test(rs) && /펴 놓을 것/.test(rs) && /④ 이 말이 나오면/.test(rs) && /홍\*동님 그럼요/.test(rs) && /이 권유로 연락 일정 잡기/.test(rs),
  '자세히 시트 — 시안 openRec 그대로 ①②③④ · 이번 달 상품 · 거절 말에 이분 이름');
is(!/<b>함께<\/b>/.test(rs) && !/undefined/.test(rs) && /홍\*동님, 요즘 간병비/.test(rs), '라이브 글의 꼬리표는 걷고 글자만 · 빈 글은 안 세움(undefined 없음) · 던지는 한마디에 이분 이름');

console.log('\n[11] 💬 보내기 화면(msg-v2.js) — 「보내는 화면을 카톡처럼」');
{
  const MS = fs.readFileSync(path.join(ROOT, 'app/msg-v2.js'), 'utf8'), ms = 걷기(MS);
  is((IX.match(/<script src="msg-v2\.js"><\/script>/g) || []).length === 1, 'index.html 이 msg-v2.js 를 한 번 싣는다');
  is(!/\.from\(|fetch\(|supabase|XMLHttpRequest|setItem\(|cmSave|cmTouchAdd|hmQfin/.test(ms), '서버 · 저장 · 기록을 안 함 — 「보냈어요」 는 부르는 쪽 onSent 만');
  const mc = (MS.match(/var C = \[([\s\S]*?)\];/) || ['', ''])[1], ms2 = [];
  (mc.match(/'([^']*)'/g) || []).map(x => x.slice(1, -1)).join('').replace(/([^{}]+)\{[^}]*\}/g, (m, sel) => { ms2.push(sel.trim()); return ''; });
  is(ms2.length > 30 && ms2.every(r => r.split(',').every(x => /^\s*#mv2(Sheet|Dim)\b/.test(x))), '옷 ' + ms2.length + '줄 모두 #mv2Sheet · #mv2Dim 아래');
  const els = {}, loc = { href: '' };
  const mk = () => { const cl = new Set(); return { id: '', innerHTML: '', scrollTop: 0, setAttribute() {}, classList: { add: c => cl.add(c), remove: c => cl.delete(c), contains: c => cl.has(c) } }; };
  const copied = [];
  const W = { document: { head: { appendChild: e => { els[e.id] = e; } }, body: { appendChild: e => { els[e.id] = e; } }, createElement: () => mk(), getElementById: id => els[id] || null },
    setTimeout: f => f(), location: loc, copyText: t => copied.push(t), toast: () => {} };
  W.window = W; vm.createContext(W); vm.runInContext(MS, W);
  let got = null;
  W.MSG_V2.open({ who: '홍길동', tel: '010-1234-5678', items: [{ lb: '🙋 이분께 맞춘 글', note: '이분 사정', text: ch => '안녕하세요 ' + ch }, { lb: '💳 보험료', text: () => '이번 달도' }],
    onSent: (it, ch, t) => { got = [it.lb, ch, t]; } });
  let hs = els.mv2Sheet.innerHTML;
  is(/class="ph kk"/.test(hs) && /class="bub">안녕하세요 kakao</.test(hs) && /<b>1<\/b>/.test(hs) && /MSG_V2\.pick\(1\)/.test(hs) && /이분 사정/.test(hs) && /복사하고 카톡에 붙여 넣기/.test(hs),
    '카톡 — 노란 말풍선 · 안 읽음 1 · 시각, 글 고르는 칩 · 왜 이 글인지 · 「복사하고 카톡에 붙여 넣기」');
  W.MSG_V2.ch('sms'); hs = els.mv2Sheet.innerHTML;
  is(/class="ph sm"/.test(hs) && /안녕하세요 sms/.test(hs) && /010-1234-5678/.test(hs) && /문자 앱으로 보내기/.test(hs), '문자 — 파란 말풍선 · 받는 번호 · 문자 글 · 「문자 앱으로 보내기」');
  W.MSG_V2.edit(true); W.MSG_V2.typed('고쳐 쓴 글'); W.MSG_V2.edit(false); W.MSG_V2.go();
  is(loc.href === 'sms:01012345678?&body=' + encodeURIComponent('고쳐 쓴 글'), '✏️ 고쳐 쓴 글이 문자 앱으로 간다(번호 · 본문)');
  W.MSG_V2.ch('kakao'); W.MSG_V2.go();
  is(copied[0] === '안녕하세요 kakao', '카톡은 그 채널 글을 복사(고쳐 쓴 것은 채널마다 따로)');
  W.MSG_V2.ch('sms'); W.MSG_V2.sent();
  is(got && got[0] === '🙋 이분께 맞춘 글' && got[1] === 'sms' && got[2] === '고쳐 쓴 글' && !els.mv2Sheet.classList.contains('on'), '「보냈어요」 → onSent(고른 글 · 채널 · 보낸 글) 후 닫힘');
}

console.log('\n[12] ✍️ 지금 상황 · 걱정 · 기록 시트 (판 X513 · 시안 editCare · editField · openLog)');
{
  let B2 = box({}); let h2 = paint(B2);
  const fdm = h2.slice(h2.indexOf('data-fd="more"'));
  is(/onclick="cusV2Care\(\)">바꾸기/.test(h2) && /class="li" onclick="cusV2Log\(\)"><div class="tile">✍️/.test(fdm) && /class="rec1"[\s\S]*data-res=/.test(h2) && !/cuwWrite\(\)/.test(h2) && !/cusV2Jump\(\\?'cmCare/.test(h2),
    '상황 「바꾸기」 · ✍️ 기록 → 새 시트 (예전 고치기 화면 · 연락 입력칸으로 안 넘어감) — 판 X748 부터 첫 화면은 「기록 한 칸」, 결과 없는 기록 시트는 📂 더 보기 맨 위');
  B2.g.cusV2Tab('edit'); B2.flush(); const h2e = B2.els.cv2Box.innerHTML; B2.g.cusV2Tab('look'); B2.flush();
  is(/onclick="cusV2Log\(\)">✍️/.test(h2e), '「고치기」 화면에는 ✍️ 기록 단추가 예전처럼');
  B2.g.cusV2Care(); B2.flush(); let ss = B2.els.cv2Sheet.innerHTML;
  is(/홍\*동님 지금 상황/.test(ss) && /class="on" onclick="cusV2CarePut\(1\)">부모님 일/.test(ss) && /cusV2CarePut\(0\)">결혼 준비/.test(ss) && /cusV2CarePut\(-1\)">없음 · 모름/.test(ss) && B2.els.cv2Sheet.classList.contains('on'),
    '상황 시트 — CM_CARE 칩(지금 것은 진하게) · 「없음 · 모름」');
  B2.g.said.length = 0; B2.g.cusV2CarePut(2);
  const sv = B2.g.said;
  is(sv[0] && sv[0][0] === 'save' && sv[0][1] === 'c1' && sv[0][2] === '{"care":"은퇴 준비"}' && sv.some(x => x[0] === 'dp') && !B2.els.cv2Sheet.classList.contains('on'),
    '칩 한 번 → 있던 cmSave(id, {care}) · 예전 칸(cmDetailPaint)도 다시 그림 · 시트 닫힘');
  B2.g.said.length = 0; B2.g.cusV2CarePut(1);
  is(!B2.g.said.length, '지금과 같은 상황을 다시 누르면 저장 안 함');
  B2.g.cusV2Worry(); ss = B2.els.cv2Sheet.innerHTML;
  is(/걱정 한마디/.test(ss) && /id="cv2WorryIn"[^>]*value="엄마 간병이 걱정이에요"/.test(ss), '걱정 시트 — 적어 둔 한마디가 칸에 들어 있음');
  B2.els.cv2WorryIn = { value: '  애들 병원비  ' }; B2.g.said.length = 0; B2.g.cusV2WorryPut();
  is(B2.g.said[0] && B2.g.said[0][2] === '{"worry":"애들 병원비"}', '걱정 저장 → 있던 cmSave(id, {worry}) · 앞뒤 빈칸 걷음');
  B2.g.cusV2Log(); ss = B2.els.cv2Sheet.innerHTML;
  is(/홍\*동님 기록/.test(ss) && /class="on" onclick="cusV2LogK\(0\)">📞 전화/.test(ss) && /cusV2LogK\(2\)">🤝 만남/.test(ss) && /id="cv2LogIn"/.test(ss) && /cusTab\('talk'\)/.test(ss),
    '기록 시트 — 전화 · 카톡 · 만남 · 문자 칩 · 한 줄 · 「연락 기록 전체」(예전 탭)');
  B2.els.cv2LogIn = { value: '' }; B2.g.said.length = 0; B2.g.cusV2LogPut();
  is(!B2.g.said.length, '빈 줄이면 안 남김');
  B2.els.cv2LogK = { children: [0, 1, 2, 3].map(() => { const c = new Set(); return { classList: { toggle: (k, v) => v ? c.add(k) : c.delete(k), has: k => c.has(k) } }; }) };
  B2.g.cusV2LogK(2); B2.els.cv2LogIn = { value: '다음 주 화요일 다시' }; B2.g.cusV2LogPut();
  const t = B2.g.said.filter(x => x[0] === 'touch')[0];
  is(t && t[1] === 'c1' && t[2] === '다음 주 화요일 다시' && t[3] === '만남' && t[4] === '2026-11-20' && B2.g.said.some(x => x[0] === 'dp'),
    '남기기 → 있던 cmTouchAdd(id, 한 줄, 고른 갈래 「만남」, 오늘) · 두 화면 다시 그림');
  const B3 = box({}); delete B3.g.cmSave; B3.g.cusV2Care();
  is(!B3.els.cv2Sheet, 'cmSave 가 없는 판이면 시트 대신 예전 칸으로(jump)');
}

console.log('\n[13] 👥 고객 탭 목록 (판 X515 · 시안 rCust · rList)');
{
  const RP = IX.slice(IX.indexOf('function renderClientsPage(){'), IX.indexOf('function osClientsAfterRender(){'));
  is(RP.indexOf("cusV2ListPage") > RP.indexOf("OSC.view==='detail'") && RP.indexOf("cusV2ListPage") < RP.indexOf('<div class="t-h1"') &&
     /try\{ if\(typeof cusV2ListPage==='function'\)\{ var v2l=cusV2ListPage\(\); if\(v2l\)return v2l; \} \}catch\(eV2l\)\{\}/.test(RP) &&
     /\(\(typeof cusV2ListBack==='function'\)\?cusV2ListBack\(\):''\)/.test(RP),
    'renderClientsPage — 고객 한 분 창 다음 · 예전 제목 앞에서 새 목록(빈 글이면 예전 고객 365일) · 예전 화면엔 「✨ 새 고객 목록」 자리 — typeof · try 안');
  const RL = IX.slice(IX.indexOf('function osRenderList(){'), IX.indexOf('function osSetList(html){'));
  is(RL.indexOf('cusV2ListPaint') > RL.indexOf('if(cmHit(all[i],q))rows.push(all[i]);') && RL.indexOf('cusV2ListPaint') < RL.indexOf('var chips=cliFHtml(rows);') &&
     /try\{ if\(typeof cusV2ListPaint==='function'&&cusV2ListPaint\(rows,q\)\)return; \}catch\(eV2p\)\{\}/.test(RL),
    'osRenderList — 담당자 · 찾기(olRows · CM.pick · cmHit)를 다 거른 뒤, 예전 거르개 칩 앞에서 한 줄 — 명단 · 찾기를 새로 안 짬');
  const N2 = ['crmDbsOf', 'cmMetaOf', 'cmTemp', 'cqaTally', 'cmSortRows', 'holdSayOr', 'cmWhoChipsHtml', 'cliWhoPaint', 'osRenderList', 'osClientsFilter', 'osOpenClient', 'hmRtPerson', 'cregOpen'];
  const m2 = N2.filter(n => !has(n));
  is(!m2.length, '목록이 부르는 라이브 함수 ' + N2.length + '개가 앱에 있다' + (m2.length ? ' — 없음: ' + m2.join(', ') : ''));
  is(/function cliFStage\(c\)\{ return \(c&&\(c\.stage\|\|c\.tk\)\)\|\|''; \}/.test(IX) && /stage:r\.stage\|\|''/.test(IX) && /L\[i\]\.stage!=='거절'/.test(IX),
    '단계 값 — 배정 줄(olRows 의 stage) · 거절은 배정 줄 stage 「거절」(rjnTally 와 같은 자)');

  const mkL = (store, opt) => {
    opt = opt || {};
    const B = box(store, opt);
    const g = B.g, said = g.said;
    B.els.cl2 = {}; B.els.oscList = { innerHTML: '' }; B.els.cliWho = { innerHTML: '' };
    const DB = { c1: [{ id: 'd1', stage: 'AP', region: '순천' }], c2: [{ id: 'd2', stage: '계약완료', region: '여수' }], c3: [{ id: 'd3', stage: '거절', region: '' }] };
    Object.assign(g, {
      OSC: { q: opt.q || '', list: [], current: null },
      crmDbsOf: id => DB[id] || [],
      cmMetaOf: id => ({ c1: { care: '부모님 일' }, c2: {} }[id] || null),
      cmTemp: id => (id === 'c1' ? { e: '🔥', t: '3일 전', d: 3 } : { e: '❄️', t: '기록 없음', d: -1 }),
      cqaTally: id => (id === 'c1' ? { got: 4, all: 11 } : null),
      cmSortRows: L => { said.push(['sort', L.length]); },
      CM_BASE: { c1: { by: 1981 }, c2: {}, c3: {} },
      cmName: c => c.name_masked, holdSayOr: () => '<i>wait</i>', cmWhoChipsHtml: () => '<b>who</b>',
      cliWhoPaint: () => said.push(['who']), osRenderList: () => said.push(['re']), go: t => said.push(['go', t])
    });
    return B;
  };
  const ROWS = [{ id: 'c1', name_masked: '홍길동' }, { id: 'c2', name_masked: '성춘향' }, { id: 'c3', name_masked: '변학도' },
    { id: 'db:d9', _db: true, _dbid: 'd9', name_masked: '이*룡', stage: 'TA', region: '광양', src: '보장분석' }];
  let L = mkL({});
  const pg = L.g.cusV2ListPage();
  is(/<h1>고객<\/h1>/.test(pg) && !/예전 화면/.test(pg) && /<div id="cliWho"><b>who<\/b><\/div>/.test(pg) && /id="oscSearch" placeholder="이름 · 전화번호"[^>]*oninput="osClientsFilter\(this\.value\)"/.test(pg) &&
     /<div id="oscList"><i>wait<\/i><\/div>/.test(pg) && /onclick="cregOpen\(\)">＋ 고객 넣기/.test(pg) && pg.indexOf('id="oscSearch"') < pg.indexOf('id="oscList"') && pg.indexOf('id="oscList"') < pg.indexOf('＋ 고객 넣기') &&
     pg.indexOf('id="cliWho"') < pg.indexOf('class="cv2 cl2" id="cl2"'),
    '틀 — 시안 차례(고객 → 찾기 → 목록 → ＋ 고객 넣기) · 찾기 · 목록 칸 id 는 예전 그대로(oscSearch · oscList — 기다림 · 못 받음 그림이 그대로 섬) · 담당자 줄은 .cv2 밖');
  is(!/예전 목록/.test(pg) && !/cusV2ListUse\(false\)/.test(pg), '★ 명단에 「↩ 예전 화면」 · 「고객 365일 · 예전 목록」 줄이 없다 — 고객 명단은 하나 (판 X761)');
  is(L.g.cusV2ListPaint(ROWS, '') === true, '새 틀이 서 있으면 목록을 그리고 true(osRenderList 는 거기서 멈춤)');
  let lh = L.els.oscList.innerHTML;
  /* 📅 판 X750 — 칩 넷(판 X607 오늘 · 영업 · 관리 · 전체)과 단계 칩을 걷고 <b>다음 연락일 차례 한 줄</b>. 묶음은 머리글이라 누를 것 없음 */
  is(!/fchip|cusV2ListF|class="chips/.test(lh) && typeof L.g.cusV2ListF === 'undefined' && /<div class="gh none" data-grp="none"><b>날짜 없음<\/b><small>4명<\/small><\/div>/.test(lh) &&
     /「📅 다음엔 언제\?」 로 날짜를 잡으면 위로 올라가요/.test(lh) && !/data-grp="late"/.test(lh),
    '칩이 없다(판 X750) — 날짜를 모르는 분은 지어 넣지 않고 「날짜 없음 4명」 + 잡는 길 한 줄 · 빈 묶음은 안 세움');
  /* 판 X607 — 다음 할 일 한 줄 · 언제 · 「오늘」 칩 (있던 칸만 읽음) */
  {
    const g0 = { t: L.g.cuwToday, d: L.g.cuwApptDay, x: L.g.cuwApptTxt, n: L.g.cmNextAll };
    Object.assign(L.g, { cuwToday: () => '2026-11-29', cuwApptDay: a => String(a).slice(0, 10), cuwApptTxt: a => '11/29 ' + String(a).slice(11, 16),
      cmNextAll: id => (id === 'n2' ? [{ what: '증권 전달', due: '2026-11-27' }] : []) });
    const NX = L.g.cusV2ListNext;
    const a = NX({ id: 'db:x', _db: true, _dbid: 'x', appt: '2026-11-29T14:00:00', stage: 'AP' }), b = NX({ id: 'n1', next_appt: '2026-12-01T10:00:00' }),
      c = NX({ id: 'n2' }), d = NX({ id: 'db:y', _db: true, _dbid: 'y', stage: '미접촉' }), e = NX({ id: 'n3' });
    is(a && a.t === '오늘 14:00 약속' && a.w === '오늘' && a.now && b && b.w === 'D-2' && !b.now && c && c.t === '증권 전달' && c.w === '2일 지남' && c.now &&
       d && d.t === '첫 전화 전' && !d.now && e === null,
      '다음 할 일 — 오늘 약속 · D-2 약속 · 기한 지난 할 일(지남) · 배정 줄 첫 전화 전 · 없으면 안 지어냄 ' + JSON.stringify([a, b, c, d, e].map(x => x && x.w)));
    const R2 = [{ id: 'db:x', _db: true, _dbid: 'x', name_masked: '홍*동', appt: '2026-11-29T14:00:00', stage: 'AP', src: '배정' }, { id: 'n2', name_masked: '홍*순' }, { id: 'n3', name_masked: '홍*서' },
      { id: 'n4', name_masked: '홍*일', next_appt: '2026-12-01T10:00:00' }, { id: 'n5', name_masked: '홍*이' }, { id: 'n6', name_masked: '홍*삼' }, { id: 'n7', name_masked: '홍*사' }];
    const nA = L.g.cmNextAll;
    L.g.cmNextAll = id => (id === 'n5' ? [{ what: '만기 안내', due: '2026-12-20' }] : id === 'n7' ? [{ what: '자료 전달', due: '2026-11-20' }] : nA(id));
    L.g.cliFToday = () => ({ n6: 1 });
    L.g.cusV2ListPaint(R2, ''); const lt = L.els.oscList.innerHTML;
    const gi = k => lt.indexOf('data-grp="' + k + '"'), seg = (k, nx) => lt.slice(gi(k), nx ? gi(nx) : undefined);
    is(gi('late') >= 0 && gi('late') < gi('today') && gi('today') < gi('week') && gi('week') < gi('later') && gi('later') < gi('none'),
      '묶음 차례 — ⏰ 밀림 → 📌 오늘 연락할 분 → 🗓 이번 주 → 나중 → 날짜 없음 (위에서부터 연락)');
    is(/data-ask="명단밀린분">2명/.test(lt) && seg('late', 'today').indexOf('홍*사') >= 0 && seg('late', 'today').indexOf('홍*순') > seg('late', 'today').indexOf('홍*사') && /9일 지남/.test(seg('late', 'today')),
      '밀림 = 다음 연락일이 지난 분 · 오래 밀린 분부터(11/20 → 11/27) · 이름표 명단밀린분');
    is(/data-ask="명단오늘분">2명/.test(lt) && /cusGo\(\{db:'x'\}\)/.test(seg('today', 'week')) && /🤝 오늘 14:00 약속/.test(seg('today', 'week')) && /class="when now">오늘/.test(seg('today', 'week')) && seg('today', 'week').indexOf('홍*삼') >= 0,
      '오늘 = 오늘 약속 · 오늘 날짜 + <b>홈 오늘 목록(cliFToday)에 든 분</b>(날짜가 없어도) — 홈과 명단이 다른 말을 안 함');
    is(seg('week', 'later').indexOf('홍*일') >= 0 && /D-2/.test(seg('week', 'later')) && seg('later', 'none').indexOf('홍*이') >= 0 && /📌 만기 안내/.test(seg('later', 'none')) && seg('none').indexOf('홍*서') >= 0,
      '이번 주(6일 안) · 나중 · 날짜 없음 — 줄 오른쪽 D-n 도 같은 날(nxOf 한 곳)');
    is(!/<button[^>]*class="gh|class="gh[^"]*"[^>]*onclick/.test(lt), '묶음 머리글은 누를 것이 아님 — 거르개가 아니다');
    L.g.cmNextAll = nA; delete L.g.cliFToday;
    Object.assign(L.g, { cuwToday: g0.t, cuwApptDay: g0.d, cuwApptTxt: g0.x, cmNextAll: g0.n });
  }
  L.g.cusV2ListPaint(ROWS, '');
  is(/osOpenClient\('c1'\)"><div class="av s">홍<\/div>/.test(lh) && /홍길동님 <small>45세<\/small>/.test(lh) && /<span class="chip b">부모님 일<\/span>3일 전 연락/.test(lh) && /아는 것 4\/11 · 순천/.test(lh) && /45세<\/small><span class="chip b">첫 만남<\/span><\/div>/.test(lh),
    '한 줄 — 이름 · 나이 · 단계 칩(판 X607 이름 옆) / 지금 상황 칩 · 마지막 연락 / 아는 것 n/m · 동네 (라이브 값 그대로)');
  is(/<span class="chip g">관리<\/span>/.test(lh) && /<span class="chip w">거절<\/span>/.test(lh) && /연락 기록 없음/.test(lh) && !/아는 것 null/.test(lh),
    '관리는 초록 · 거절은 주황 딱지 · 기록 없으면 「연락 기록 없음」 · 모르는 아는 것은 안 적음(0/11 로 지어내지 않음)');
  is(/cusGo\(\{db:'d9'\}\)">/.test(lh) && !/hmRtPerson\('d9'\)/.test(lh) && /이\*룡님/.test(lh) && /배정 DB · 보장분석/.test(lh) && /광양/.test(lh) && /<span class="chip b">첫 전화/.test(lh),
    '배정 DB 줄(아직 내 고객 아님) — 앱의 같은 고객 창(cusGo · db · 판 X743 — 판 X607 은 빠른 창 cshOpen, 그 전엔 hmRtPerson) · 가린 이름 · 어디서 왔나 · 동네');
  is(L.g.said.some(x => x[0] === 'sort' && x[1] === 4) && L.g.said.some(x => x[0] === 'who'), '차례는 예전 cmSortRows · 담당자 줄도 같이 다시 그림');
  L.g.cusV2ListPaint([], '김'); lh = L.els.oscList.innerHTML;
  is(/「김」 로 찾는 분이 없어요/.test(lh), '찾아서 없으면 그렇다고');
  const many = Array.from({ length: 75 }, (_, i) => ({ id: 'x' + i, name_masked: '홍갑돌' + i }));
  L.g.cusV2ListPaint(many, ''); lh = L.els.oscList.innerHTML;
  is((lh.match(/class="li"/g) || []).length === 60 && /cusV2ListMore\(\)">15명 더 보기/.test(lh), '한 번에 60명 · 나머지는 「n명 더 보기」');
  is(mkL({ apex_cus_v2: 'old' }).g.cusV2ListPage() !== '' && mkL({ apex_cus_v2: 'old' }).g.cusV2ListBack() === '', '★ 예전에 old 를 고른 기기도 새 명단 하나 · 「✨ 새 고객 목록」 되돌이 단추도 없음 (판 X761)');
  delete L.els.cl2;
  is(L.g.cusV2ListPaint(ROWS, '') === false, '새 틀이 안 서 있으면 false — 예전 목록이 그림');
  is(mkL({}, { robot: true }).g.cusV2ListPage() === '' && mkL({}, { robot: true }).g.cusV2ListBack() === '' && mkL({ apex_cus_v2: '1' }, { allowed: false }).g.cusV2ListPage() === '',
    '자동 점검 브라우저 · 모두 끄기(ALLOWED=false)면 예전 화면 그대로 — 단추도 안 섬(예전 화면 점검이 그대로 돈다)');
}

console.log('\n[14] 💰 금액 칸 · ✓ 계약됐어요 (판 X526)');
{
  let B = box({}); let h = paint(B);
  is(/<span class="amt">목표 15만원<\/span>/.test(h), '오늘 화면 시트가 없는 판이면 예전처럼 글자만(지어낸 단추 없음)');
  B = box({}); B.g.HOME_V2 = { amt: () => {}, won: () => {} }; h = paint(B);
  is(/<button type="button" class="amt" onclick="HOME_V2\.amt\('d1'\)">목표 15만원<\/button>/.test(h) && !/✓ 계약됐어요/.test(h), '이름 줄 금액 칸 → HOME_V2.amt(배정 줄) · 청약 아니면 「계약됐어요」 없음');
  B = box({}, { stage: 'CS' }); B.g.HOME_V2 = { amt: () => {}, won: () => {} }; B.g.CUS.db.expect_premium = null; h = paint(B);
  is(/class="amt miss" onclick="HOME_V2\.amt\('d1'\)">목표 계약금액 \?/.test(h) && /class="btn ok" onclick="HOME_V2\.won\('d1'\)">✓ 계약됐어요/.test(h) && h.indexOf('✓ 계약됐어요') > h.indexOf('class="steps"') && h.indexOf('✓ 계약됐어요') < h.indexOf('class="sit"'),
    '청약(CS) — 금액이 없으면 「목표 계약금액 ?」(판 X591) · 단계 칸 바로 밑 「✓ 계약됐어요」');
  is(!/\.rpc\(|pipeline_save/.test(sc), '고객 화면은 서버를 안 부름 — 저장은 오늘 화면의 한 곳');
}

console.log('\n[15] ✏️ 실명 한 번에 적기 (판 X585)');
{
  const mk = n => n.charAt(0) + '*' + n.slice(2);
  const mkR = real => {
    const B = box({});
    const g = B.g, put = [];
    B.els.cl2 = {}; B.els.oscList = { innerHTML: '' }; B.els.cliWho = { innerHTML: '' };
    Object.assign(g, {
      OSC: { q: '', list: [], current: null }, crmDbsOf: () => [], cmMetaOf: () => null, cmTemp: () => ({ t: '3일 전', d: 3 }), cqaTally: () => null,
      cmSortRows: () => {}, CM_BASE: {}, cmName: c => real[c.id] || c.name_masked, cliWhoPaint: () => {}, osRenderList: () => g.said.push(['re']),
      cmRealOf: id => real[id] || '', cmRealSet: (id, v) => { put.push([id, v]); real[id] = v; }, osMaskName: mk, MCAL_REAL: { src: 'x' }
    });
    return { B, g, put };
  };
  const RW = [{ id: 'c1', name_masked: '홍*동' }, { id: 'c2', name_masked: '성*향' }, { id: 'c3', name_masked: '변*도' },
    { id: 'db:d9', _db: true, _dbid: 'd9', name_masked: '이*룡', stage: 'TA' }, { id: 'c4', name_masked: '' }];
  let R = mkR({ c3: '변학도' });
  R.g.cusV2ListPaint(RW, '');
  let lh = R.B.els.oscList.innerHTML;
  is(/class="nmb" onclick="cusV2Real\(\)">.*가린 이름만 있는 분 2명/.test(lh) && lh.indexOf('class="nmb"') < lh.indexOf('class="gh'),
    '목록 맨 위 띠 — 가린 이름만 있는 분 수(실명 있는 분 · 배정 DB · 이름 빈 줄은 안 셈)');
  R.g.cusV2Real();
  const sh = R.B.els.cv2Sheet ? R.B.els.cv2Sheet.innerHTML : '';
  is(/실명 한 번에 적기/.test(sh) && /data-id="c1" data-mk="홍\*동"/.test(sh) && /data-id="c2"/.test(sh) && !/data-id="c3"/.test(sh) && !/data-id="db:d9"/.test(sh) && /oninput="cusV2RealChk\(this\)"/.test(sh) && /onclick="cusV2RealPut\(\)"/.test(sh),
    '시트 — 그 두 분만 칸 하나씩(가린 이름 · 단계 · 마지막 연락) · 저장 · 닫기');
  /* 칸 두 개를 가짜로 — 하나는 맞는 모양, 하나는 비움 */
  const mkIn = (id, m, v) => { const k = { className: '', textContent: '' }; return { value: v, getAttribute: a => (a === 'data-id' ? id : m), parentNode: { querySelector: () => k }, k }; };
  const I = [mkIn('c1', '홍*동', '홍길동'), mkIn('c2', '성*향', '')];
  const btn = { textContent: '' }; R.B.els.cv2RealGo = btn;
  R.g.document.querySelectorAll = () => I;
  R.g.cusV2RealChk(I[0]);
  is(I[0].k.className === 'rk ok' && /맞아요/.test(I[0].k.textContent) && btn.textContent === '1명 저장', '적으면 바로 — 가린 이름과 모양이 맞나 · 저장 단추에 몇 명');
  I[0].value = '임꺽정'; R.g.cusV2RealChk(I[0]);
  is(I[0].k.className === 'rk w' && /달라요/.test(I[0].k.textContent), '모양이 다르면 주황으로 알림(저장은 막지 않음)');
  I[0].value = ' 홍길동 ';
  R.g.cusV2RealPut();
  is(R.put.length === 1 && R.put[0][0] === 'c1' && R.put[0][1] === '홍길동' && R.g.said.some(x => x[0] === 're') && R.g.MCAL_REAL.src === null,
    '저장 = 적은 칸만 있던 cmRealSet(id, 이름) · 빈 칸은 안 건드림 · 목록 다시 그림 · 달력 이름표 새로');
  R = mkR({ c1: '홍길동', c2: '성춘향', c3: '변학도' }); R.g.cusV2ListPaint(RW, '');
  is(!/class="nmb"/.test(R.B.els.oscList.innerHTML), '다 실명이면 띠 없음');
  R = mkR({}); delete R.g.cmRealSet; R.g.cusV2ListPaint(RW, '');
  is(!/class="nmb"/.test(R.B.els.oscList.innerHTML), '실명 적기 함수가 없는 판이면 띠도 없음(지어낸 단추 없음)');
  const rs = sc.slice(sc.indexOf('function realMiss('), sc.indexOf('function listRe()'));
  is(rs.length > 200 && !/localStorage|cmLSSet|\.from\(|\.rpc\(|fetch\(|prefPut/.test(rs), '이 묶음은 저장을 직접 안 함 — cmRealSet 한 길(그 함수가 이 기기 + 내 설정에 담음)');
}

console.log('\n[16] 👤 배정 DB 의 실명을 자동으로 (판 X585)');
{
  const cut = (a, b2) => { const i = IX.indexOf(a), j = IX.indexOf(b2, i + 1); return (i >= 0 && j > i) ? IX.slice(i, j) : ''; };
  const code = cut('var MCAL_REAL={src:null,map:null};', '/* 화면에 쓰는 이름') + '\n' + cut('function cmName(c){', '\n}') + '\n}';
  is(code.indexOf('function cmDbRealOf(c)') > 0 && code.indexOf('function cmName(c)') > 0, '  index.html 에서 이름 함수 조각을 찾았다');
  const run = (D, real) => {
    const ctx = { AR: { db: D }, cmRealOf: id => (real || {})[id] || '', osMaskName: n => n.charAt(0) + '*' + n.slice(2) };
    vm.createContext(ctx); vm.runInContext(code, ctx); return ctx;
  };
  const D = [
    { id: 'd1', who: 'u1', name: '홍길동', client_id: 'c1' },
    { id: 'd2', who: 'u1', name: '홍길순' },
    { id: 'd3', who: 'u1', name: '홍갑돌' }, { id: 'd4', who: 'u1', name: '홍말돌' },
    { id: 'd5', who: 'u2', name: '성춘향', client_id: 'c5' }, { id: 'd6', who: 'u2', name: '성미향', client_id: 'c5' },
    { id: 'd7', who: 'u1', name: '(이름 없음)', client_id: 'c7' }, { id: 'd8', who: 'u1', name: '이*룡', client_id: 'c8' }
  ];
  let C = run(D);
  is(C.cmName({ id: 'c1', advisor_id: 'u9', name_masked: '홍*동' }) === '홍길동', '이어진 줄(client_id)의 실명 — 담당자가 달라도 번호로 확실히');
  is(C.cmName({ id: 'c2', advisor_id: 'u1', name_masked: '홍*순' }) === '홍길순', '이어진 줄이 없으면 같은 담당자 · 같은 가린 모양이 딱 한 분일 때');
  is(C.cmName({ id: 'c3', advisor_id: 'u1', name_masked: '홍*돌' }) === '홍*돌', '같은 모양이 둘(홍갑돌 · 홍말돌)이면 안 붙임 — 가린 이름 그대로');
  is(C.cmName({ id: 'c4', advisor_id: 'u2', name_masked: '홍*순' }) === '홍*순', '다른 담당자의 DB 줄 이름은 안 붙임');
  is(C.cmName({ id: 'c5', advisor_id: 'u2', name_masked: '성*향' }) === '성*향', '한 고객에 이어진 줄들 이름이 서로 다르면 안 붙임');
  is(C.cmName({ id: 'c7', advisor_id: 'u1', name_masked: '홍*철' }) === '홍*철' && C.cmName({ id: 'c8', advisor_id: 'u1', name_masked: '이*룡' }) === '이*룡', '「(이름 없음)」 · 가린 이름(*)은 실명으로 안 씀');
  C = run(D, { c2: '홍길녀' });
  is(C.cmName({ id: 'c2', advisor_id: 'u1', name_masked: '홍*순' }) === '홍길녀', '사장님이 적은 실명(cmRealOf)이 늘 먼저');
  C = run(null);
  is(C.cmName({ id: 'c1', advisor_id: 'u1', name_masked: '홍*동' }) === '홍*동', 'DB 를 아직 못 읽었으면 가린 이름 그대로(지어내지 않음)');
  is(!/\.from\(|\.rpc\(|fetch\(|localStorage|cmLSSet/.test(code.replace(/\/\*[\s\S]*?\*\//g, '')), '이름 함수는 서버를 안 부르고 아무것도 안 저장 — 이미 읽은 AR.db 만');
  /* 실명 시트에서는 DB 실명이 있는 분을 뺀다 */
  const B = box({}); const g = B.g;
  B.els.cl2 = {}; B.els.oscList = { innerHTML: '' }; B.els.cliWho = { innerHTML: '' };
  Object.assign(g, { OSC: { q: '', list: [] }, crmDbsOf: () => [], cmMetaOf: () => null, cmTemp: () => null, cqaTally: () => null, cmSortRows: () => {}, CM_BASE: {},
    cliWhoPaint: () => {}, osRenderList: () => {}, cmRealOf: () => '', cmRealSet: () => {}, cmDbRealOf: c => (c.id === 'c1' ? '홍길동' : ''), AR: { loaded: true } });
  g.cusV2ListPaint([{ id: 'c1', name_masked: '홍*동' }, { id: 'c2', name_masked: '홍*순' }], '');
  is(/가린 이름만 있는 분 1명/.test(B.els.oscList.innerHTML), '실명 한 번에 적기 띠는 DB 에서도 못 찾은 분만 셈');
}

console.log('\n[X720] 🗂 카드 열기 — 8통장 진단 뺌 · 📝 보장분석 자료만들기 → 💬 이어서 연락 (사장님 말씀 2026-12-03)');
{
  const B = box({}, { stage: 'AP' }); const h = paint(B);
  is(!/8통장/.test(h) && /<b>아는 것<\/b><small>\d+ \/ 9칸/.test(h), '「아는 것」 에서 「8통장 진단」 칸이 빠짐(아홉 칸) — 붙여 둔 값은 안 지움');
  const t = B.g.CUS_V2.baTouch();
  is(/💬 이 자료로 이어서 연락/.test(t) && /cusV2Msg\('report'\)">📑 분석표 전달 카톡/.test(t) && /cusV2Msg\('later'\)">⏳ 1주 뒤 여쭤보기/.test(t) && /📅 다음 연락 잡기/.test(t),
    '보장분석 자료 칸 밑 — 📑 분석표 전달 · ⏳ 1주 뒤 · 📅 다음 연락');
  B.g.__msgLog = []; B.g.cusV2Msg('report'); const o = B.g.__msgLog[0] || { items: [] };
  is(o.items[0] && o.items[0].k === 'report' && o.items[0].text('kakao') === '[report] 홍*동님 · 홍판서 · kakao' && o.items.length > 1,
    '「📑 분석표 전달」 → 보내기 화면 맨 앞이 TA 스크립트 「분석표 전달」 글(여정 오늘 칸이 아니어도) · 나머지 글도 그대로');
  const N = box({}, { stage: 'AP', noMsg: 1 }); paint(N);
  const tn = N.g.CUS_V2.baTouch();
  is(!/cusV2Msg/.test(tn) && /📅 다음 연락 잡기/.test(tn), '보내기 화면(msg-v2.js)이 없는 판이면 다음 연락만');
  const ba = IX.slice(IX.indexOf('function oscBaHtml(){'), IX.indexOf('function oscBaPaint(){'));
  is((ba.match(/📝 보장분석 자료만들기/g) || []).length === 2 && !/보장분석 전&후 만들기<\/button>/.test(ba) && /CUS_V2\.baTouch\(\)/.test(ba),
    '고객 창 보장 탭 단추 이름 「보장분석 전&후 만들기」 → 「📝 보장분석 자료만들기」 · 이어서 연락 줄은 cus-v2 한 곳');
  const bs = SRC.slice(SRC.indexOf('function baTouch'), SRC.indexOf('/* 고객 화면 칸 — 오늘 보낼 만한 글'));
  is(bs.length > 50 && !/localStorage|\.from\(|\.rpc\(/.test(bs), '저장 없음 · 서버 안 부름');
}

console.log('\n[17] 🏢 판 X982 — 지금 상황 「개업 · 사업」 인데 법인 모듈이 꺼져 있으면 켜기 한 줄 (사장님 고른 안 2026-12-16 「사업자 고객 → 법인 모듈」)');
{
  const MODS = [{ k: 'biz', e: '🏢', t: '법인', g: ['법인 컨설팅'], d: '사업자 진단 · 정책자금 · 법인 세금 · 퇴직금' }];
  const biz = { care: '개업 · 사업', worry: '', fam: '', touch: [] };
  const mk = (meta, on) => { const X = box({}, { meta }); X.g.MOD_LIST = MODS; X.g.__set = [];
    if (on !== undefined) { X.g.modOn = k => (k === 'biz' ? on : true); X.g.modSet = (k, v) => { X.g.__set.push([k, v]); on = v; }; }
    return X; };
  let X = mk(biz, false), hh = paint(X);
  is(/data-mod-hint="biz"/.test(hh) && /🏢 <b>법인<\/b> 일이 꺼져 있어요/.test(hh) && /사업자 진단 · 정책자금/.test(hh) && /cusV2ModOn\('biz'\)/.test(hh),
    '★ 개업 · 사업 + 법인 꺼짐 → 「🏢 법인 일이 꺼져 있어요 … 켜기」 한 줄 (이름 · 설명은 MOD_LIST 에서)');
  X.g.cusV2ModOn('biz'); X.flush();
  is(X.g.__set.length === 1 && X.g.__set[0][0] === 'biz' && X.g.__set[0][1] === true && !/data-mod-hint/.test(X.els.cv2Box.innerHTML),
    '★ 켜기 → 있던 modSet(biz, true) 하나만 부르고, 다시 그리면 그 줄이 사라진다');
  is(!/data-mod-hint/.test(paint(mk(biz, true))), '법인이 이미 켜져 있으면 안 섭니다');
  is(!/data-mod-hint/.test(paint(mk(biz))), '켜졌는지 모르면(modOn 없음) 안 섭니다 — 모름을 꺼짐으로 단정해 조르지 않음 (1번)');
  is(!/data-mod-hint/.test(paint(mk({ care: '결혼 준비', worry: '', fam: '', touch: [] }, false))), '다른 상황이면 법인이 꺼져 있어도 안 섭니다');
  is(/\.cv2 \.sit-mod button\{[^}]*min-height:44px/.test(SRC), '켜기 단추는 44px');
}

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 새 고객 화면은 예전 고객 창을 안 깨고 시안 차례로 섭니다');
process.exit(bad ? 1 : 0);

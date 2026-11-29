/* check-tlpmy.js — ✏️ 도구 메뉴를 내 마음대로 — 묶음 옮기기 · 내 묶음 · 🙈 빼기 (판 X625 · app/tlp-my.js)

   사장님 말씀 (2026-11-29) 「머지하고, 내가 분류 또는 삭제 / 안보이게 할수 있도록 만들어」

   재는 것 (tlp-my.js 를 가짜 창에서 돌림 — 서버 안 부름)
     [1] 싣는 줄 한 줄 — 도구 함수(tlpGroupsBy · tlpBodyHtml) 뒤에
     [2] 안 고친 사람은 예전 그대로(묶음 · 줄 · 수가 같음) — 위 「✏️ 메뉴 정리」 한 줄만
     [3] 묶음 옮기기 · 내 묶음 만들기(맨 앞) · 이름 바꾸기 · 지우면 메뉴는 원래 묶음으로
     [4] 🙈 빼기 — 도구 목록에서만 빠지고, 찾을 때는 「뺀 메뉴」 로 섬 · 다시 보이기
     [5] 담는 곳 — 이 기기(apex_tlp_my_<나>) + 내 계정 한 줄(HOME_V2.prefPut 'tlp_my') · 다른 기기에서 더 새로 고친 것이 이김
     [6] 처음대로는 두 번 눌러야 · 묶음 표(NAV_WHEN_G · NAV_WHEN)는 안 건드림 · 서버 직접 호출 없음              */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const R = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);
const IX = R('app/index.html'), JS = R('app/tlp-my.js');

head('[1] 싣는 줄');
const tags = IX.match(/<script src="tlp-my\.js[^"]*"><\/script>/g) || [];
const iTag = IX.indexOf('<script src="tlp-my.js'), iFn = IX.indexOf('function tlpBodyHtml(');
is(tags.length === 1 && iTag > iFn && iFn > 0 && iTag < IX.lastIndexOf('</body>'), '한 번만 · 도구 함수 뒤 · </body> 앞');

/* 가짜 창 */
function mk(acc) {
  const store = {}, put = [];
  const G = [{ k: 'today', e: '🌅', t: '오늘', s: '' }, { k: 'know', e: '📚', t: '찾아보고 배우기', s: '' }];
  const ITEMS = { home: 'today', crm: 'today', manual: 'know', lib: 'know' };
  const w = {
    NAV_WHEN_G: G, TLP_Q: '', painted: 0, toasts: [],
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    navWho: () => 'me', osEsc: s => String(s), toast: m => w.toasts.push(m),
    tlpPaint: () => { w.painted++; },
    HOME_V2: { prefGet: k => (k === 'tlp_my' ? acc : undefined), prefPut: (k, v) => put.push([k, JSON.parse(JSON.stringify(v))]) },
    document: { getElementById: () => null, createElement: () => ({}), head: { appendChild: () => 0 } },
    Date
  };
  w.tlpGroupsBy = function (q) {
    return G.map(g => ({ g, rows: Object.keys(ITEMS).filter(id => ITEMS[id] === g.k && (!q || id.indexOf(q) >= 0)).map(id => ({ id, title: id, icon: '•' })) })).filter(o => o.rows.length);
  };
  w.tlpBodyHtml = () => '<ORIG>';
  w.window = w;
  vm.createContext(w);
  vm.runInContext(JS, w);
  return { w, store, put };
}
const shape = L => L.map(o => o.g.k + ':' + o.rows.map(r => r.id).join(','));

head('[2] 안 고친 사람 — 예전 그대로');
let A = mk();
is(!!A.w.TLP_MY && JSON.stringify(shape(A.w.tlpGroupsBy('', false))) === JSON.stringify(['today:home,crm', 'know:manual,lib']), '묶음 · 줄 · 차례가 원래와 같다');
is(/^<div class="tm-bar">[\s\S]*tlpMyEdit\(\)[\s\S]*<ORIG>$/.test(A.w.tlpBodyHtml()), '위에 「✏️ 메뉴 정리」 한 줄 + 원래 줄 그리기(☆ · 열기) 그대로');
A.w.TLP_Q = 'ho'; is(A.w.tlpBodyHtml() === '<ORIG>', '찾는 중에는 「메뉴 정리」 줄도 안 섬'); A.w.TLP_Q = '';

head('[3] 묶음 옮기기 · 내 묶음');
A.w.tlpMyMove('lib', 'today');
is(JSON.stringify(shape(A.w.tlpGroupsBy('', false))) === JSON.stringify(['today:home,crm,lib', 'know:manual']), '「lib」 을 오늘 묶음으로 옮김');
A.w.document.getElementById = id => id === 'tmNew' ? { value: ' 매일 쓰는 것 ' } : null;
A.w.tlpMyNew();
const k1 = A.w.TLP_MY.my().grp[0].k;
A.w.tlpMyMove('crm', k1);
let L = A.w.tlpGroupsBy('', false);
is(L[0].g.k === k1 && L[0].g.t === '매일 쓰는 것' && L[0].rows.map(r => r.id).join() === 'crm', '내 묶음 「매일 쓰는 것」 이 맨 앞 · crm 이 그리로');
A.w.tlpMyRen(k1, '자주');
is(A.w.tlpGroupsBy('', false)[0].g.t === '자주', '이름 바꾸기');
A.w.tlpMyDel(k1);
is(JSON.stringify(shape(A.w.tlpGroupsBy('', false))) === JSON.stringify(['today:home,crm,lib', 'know:manual']) && !A.w.TLP_MY.my().mv.crm, '묶음을 지우면 crm 은 원래 묶음(오늘)으로 — 안 사라짐');

head('[4] 🙈 빼기');
A.w.tlpMyHide('manual');
is(JSON.stringify(shape(A.w.tlpGroupsBy('', false))) === JSON.stringify(['today:home,crm,lib']) && A.w.toasts.length === 1, '도구 목록에서 빠짐(빈 묶음은 안 섬) · 어디서 꺼내는지 알려 줌');
L = A.w.tlpGroupsBy('man', false);
is(L.length === 1 && L[0].g.k === '_hid' && L[0].rows[0].id === 'manual', '찾을 때는 「🙈 뺀 메뉴」 로 섬(찾기는 언제나 전부)');
A.w.tlpMyEdit();
const ed = A.w.tlpBodyHtml();
is(/class="tm-ed"/.test(ed) && /tlpMyShow\('manual'\)/.test(ed) && (ed.match(/<select/g) || []).length === 3 && /tlpMyNew\(\)/.test(ed), '고치는 화면 — 줄마다 묶음 고르기 · 뺀 메뉴 「다시 보이기」 · 새 묶음');
A.w.tlpMyShow('manual'); A.w.tlpMyDone();
is(JSON.stringify(shape(A.w.tlpGroupsBy('', false))) === JSON.stringify(['today:home,crm,lib', 'know:manual']), '다시 보이기 → 원래 묶음으로 돌아옴');

head('[5] 담는 곳');
const saved = JSON.parse(A.store['apex_tlp_my_me'] || '{}');
const last = A.put[A.put.length - 1] || [];
is(saved.mv && saved.mv.lib === 'today' && last[0] === 'tlp_my' && last[1].mv.lib === 'today', '이 기기(apex_tlp_my_me) + 내 계정 한 줄(prefPut tlp_my) 둘 다');
const B = mk({ mv: { home: 'know' }, hide: [], grp: [], at: Date.now() + 1000 });
B.store['apex_tlp_my_me'] = JSON.stringify({ mv: {}, hide: ['lib'], grp: [], at: 1 });
is(JSON.stringify(shape(B.w.tlpGroupsBy('', false))) === JSON.stringify(['today:crm', 'know:home,manual,lib']), '다른 기기에서 더 새로 고친 계정 것이 이김(그리고 이 기기에도 둠)');
is(JSON.parse(B.store['apex_tlp_my_me']).mv.home === 'know', '받은 것을 이 기기에도');

head('[6] 처음대로 · 안 건드리는 것');
A.w.tlpMyReset();
is(A.w.TLP_MY.my().mv.lib === 'today' && A.w.TLP_MY.ed.reset === true, '처음대로 — 한 번 누르면 묻기만');
A.w.tlpMyReset();
is(!Object.keys(A.w.TLP_MY.my().mv).length && JSON.stringify(shape(A.w.tlpGroupsBy('', false))) === JSON.stringify(['today:home,crm', 'know:manual,lib']), '두 번 누르면 처음대로');
const code = JS.replace(/\/\*[\s\S]*?\*\//g, '');
is(!/NAV_WHEN\s*=|NAV_WHEN_G\s*=|NAV_WHEN\[[^\]]+\]\s*=/.test(code) && !/\bsb\.|\.from\(|\.rpc\(|fetch\(/.test(code), '묶음 표는 안 고침 · 서버 직접 호출 없음(계정 한 줄은 HOME_V2.prefPut)');

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 도구 메뉴는 내 화면에서만 · 빼도 화면은 그대로 · 폰 · PC 같은 메뉴');
process.exit(bad ? 1 : 0);

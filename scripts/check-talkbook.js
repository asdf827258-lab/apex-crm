/* 📖 화법 한 권 — 판 X643 (app/talkbook.html)
   사장님 말씀 2026-12-01 「모든 화법, 세일즈에 관련된 자료를 하나로 정리 … 니즈환기와 질문 포인트 …」 ·
   「화법 공부를 진짜 제대로 만들고 싶어. 상세히 심화과정까지 빠져들도록」

   ── 보는 것 (브라우저 안 띄움 — 쪽의 스크립트를 가짜 창에서 돌려 장마다 그려 봄) ──
     [1] 앱에 달림 — 메뉴 표 · 언제 쓰는가(고객 만나기) · 옷 · 길 · 틀(iframe talkbook.html) · 아래 「💬 화법」 칸 맨 위
     [2] 글은 원래 자리에서 — apex-stage · ta-open · ta-trend · ta-best · mikki-talk-data 를 싣고, 표를 쪽에 또 적지 않음
     [3] 여섯 장 × 여덟 마디 — 목표 · 대본 · 니즈환기 · 질문 · 거절 · 카톡 · 더 깊게 · 연습 (+ 첫 장 「하면 안 되는 말」)
     [4] 거절 28 · 전화 다섯 마디 · 화제 대본 · 증권 전달 차례 · 카톡 묶음이 실제로 섬
     [5] 더 깊게 — 책 장 열쇠(실전화법서 c* · 미끼책 c*)가 그 책에 실제로 있는 장 · 앱 화면은 메뉴 표에 있는 것
     [6] 이 쪽이 새로 쓴 글(SPIN · 묻는 말 · 여는 말)에 숫자 없음 · 저장은 읽음 표시 한 줄 · 서버 안 부름           */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return ''; } };
const PG = rd('app/talkbook.html'), IX = rd('app/index.html'), HV = rd('app/home-v2.js');

console.log('📖 화법 한 권 (판 X643)');
console.log('\n[1] 앱에 달림');
is(/\{id:'talkbook',tk:'고객',icon:'📖',title:'화법 한 권'/.test(IX), '메뉴 표(TABS)에 「📖 화법 한 권」');
is(/talkbook:'meet'/.test(IX) && /talkbook:1,ta_script:1/.test(IX), '언제 쓰는가 = 고객 만나기 · 옷(T_SKIN)');
is(/else if\(tab==='talkbook'\)dyn\.innerHTML=renderTalkBookPage\(\);/.test(IX) && /<iframe src=\\?"talkbook\.html\\?"/.test(IX), '길 · 틀 — talkbook.html 을 띄움(TA 전체 대본과 같은 틀)');
is(/talk: \['talkbook',/.test(HV) && /ids: \['talkbook', 'mikki_talk'/.test(HV) && /go\(\\'talkbook\\'\)/.test(HV), '오늘 화면 아래 「💬 화법」 — 맨 위 「📖 화법 한 권 펴기」 · 그 갈래 첫 줄');

console.log('\n[2] 글은 원래 자리에서');
const srcs = (PG.match(/<script src="([^"]+)"><\/script>/g) || []).map(s => s.match(/src="([^"]+)"/)[1]);
const need = ['../apex-stage.js', '../ta-open.js', '../ta-trend.js', '../ta-best.js', '상담자료/mikki-talk-data.js'];
is(need.every(n => srcs.includes(n)) && need.every(n => fs.existsSync(path.join(ROOT, 'app', n))), '싣는 파일 다섯이 모두 있다 — ' + need.join(' · '));
is(!/var OBJ=|var TOUCH=|var CATS=|var TA_FRAME=/.test(PG), '거절 · 카톡 · 걱정 · 전화 마디 표를 쪽에 또 적지 않음');

/* 가짜 창 */
const store = {};
const el = () => ({ style: {}, textContent: '', innerHTML: '', classList: { add() {}, remove() {}, toggle() {} } });
const ctx = { console, Math, JSON, String, Object, Array, Date, setTimeout: () => 0, clearTimeout() {},
  location: { hash: '' }, history: { replaceState() {} }, scrollY: 0, scrollTo() {}, navigator: {},
  localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
  document: { getElementById: el, createElement: el, body: { appendChild() {} } } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['apex-stage.js', 'ta-open.js', 'ta-trend.js', 'ta-best.js', 'app/상담자료/mikki-talk-data.js']) { try { vm.runInContext(rd(f), ctx); } catch (e) { console.log('    ' + f + ' ' + e.message); } }
const js = (PG.match(/<script>\r?\n\(function\(\)\{[\s\S]*?<\/script>/) || [''])[0].replace(/^<script>/, '').replace(/<\/script>$/, '');
let TB = null; try { vm.runInContext(js, ctx); TB = ctx.TALKBOOK; } catch (e) { console.log('    ' + e.message); }

console.log('\n[3] 여섯 장 × 여덟 마디');
is(!!TB && TB.CH.length === 6 && TB.CH.map(c => c.k).join() === 'first,ta,ap,pc,cs,after', '장 차례 = 첫 연락 → TA → AP → PC → CS → 계약 뒤');
const H = TB ? TB.CH.map((c, i) => TB.chHtml(i)) : [];
const secIds = h => (h.match(/id="s_([a-z]+_[a-z])"/g) || []).length;
is(H.length === 6 && H.every(h => secIds(h) === 8), '장마다 여덟 마디(목표 · 대본 · 니즈환기 · 질문 · 거절 · 카톡 · 더 깊게 · 연습)');
is(/id="s_no_all"/.test(H[0] || '') && (TB ? (TB.noHtml().match(/class="ln no"/g) || []).length : 0) >= 30, '첫 장에 「하면 안 되는 말」 — 흩어진 피할 말 ' + (TB ? (TB.noHtml().match(/class="ln no"/g) || []).length : 0) + '가지');

console.log('\n[4] 원래 글이 실제로 섬');
const S = ctx.APEX_STAGE;
is(S && (H[0].match(/class="obj/g) || []).length === S.obj.length && S.obj.length >= 28, '첫 연락 · TA 장 — 거절 ' + (S ? S.obj.length : 0) + '가지 전부');
is(S && S.taFrame.every(f => H[0].includes(f.t)), '전화를 여는 다섯 마디(TA_FRAME) 그대로');
is(ctx.TA_TREND && H[1].includes('여는 말') && H[1].includes('둘 중 고르기'), 'TA 장 — 화제별 다섯 마디(TA_TREND)');
is(S && S.pdel.every(p => H[5].includes(String(p.say).split('\n')[0].slice(0, 12))), '계약 뒤 장 — 증권 전달 차례(PDEL_STEP) 그대로');
const msgN = h => (h.match(/class="msg"/g) || []).length;
is(H.every(h => msgN(h) >= 3), '장마다 보낼 카톡 · 문자 ' + H.map(msgN).join(' · ') + '개');
is(H[2].includes('S · 상황') && H[2].includes('I · 걱정 키우기'), 'AP 장 — 걱정별 SPIN 네 질문');

console.log('\n[5] 더 깊게 — 열쇠가 실제로 있음');
const FP = rd('app/재무설계/실전화법서.html'), MK = rd('app/상담자료/미끼상품_접촉전략.html');
const deep = TB ? [].concat(...TB.CH.map(c => c.deep)) : [];
const miss = deep.filter(d => (d[0] === 'fp' && !FP.includes('id="' + d[1] + '"')) || (d[0] === 'mk' && !MK.includes('id="' + d[1] + '"')) || (d[0] === 'app' && !IX.includes("{id:'" + d[1] + "'")));
is(deep.length >= 30 && !miss.length, '책 장 · 앱 화면 ' + deep.length + '곳 모두 있음' + (miss.length ? ' — 없는 것: ' + miss.map(d => d[0] + ':' + d[1]).join(', ') : ''));
is(TB && TB.CH.every(c => ['기본', '실전', '심화'].every(l => c.deep.some(d => d[5] === l || (l === '기본' && c.k === 'pc')))), '장마다 기본 · 실전 · 심화 차례가 있음');

console.log('\n[6] 새로 쓴 글에 숫자 없음 · 저장 한 줄');
const vals = o => typeof o === 'string' ? [o] : Array.isArray(o) ? [].concat(...o.map(vals)) : (o && typeof o === 'object') ? [].concat(...Object.values(o).map(vals)) : [];
const own = TB ? vals([TB.SPIN, TB.ASK, TB.OPEN]).join(' ') : '';   // 글만(걱정 열쇠 cancer3 같은 이름표는 빼고)
is(own.length > 3000 && !/\d/.test(own), '걱정별 SPIN · 묻는 말과 까닭 · 여는 말 — 숫자 한 자도 없음');
is(!/fetch\(|\.from\(|\.rpc\(|XMLHttpRequest/.test(PG) && (PG.match(/localStorage\.setItem/g) || []).length === 1 && /apex_tb_read/.test(PG), '서버 안 부름 · 이 기기 「읽음」 한 줄(apex_tb_read)만');

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 화법 한 권 — 여섯 장 × 여덟 마디 · 글은 원래 자리 · 심화는 책 장으로 바로');
process.exit(bad ? 1 : 0);

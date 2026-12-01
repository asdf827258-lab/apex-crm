/* 🎙 상품 5분 화법 — 판 X642 (app/insight/talk5.js · 원본 APEX_상품인사이트/_스킬/apex-insight/kit/talk5.js)
   사장님 말씀 2026-12-01 「상품전략에서 상품에 대한 화법도, 더 디테일하게 길게 잡아줘, 5분이상 꽉 채울수 있게」

   ── 보는 것 (브라우저 안 띄움 — 쪽에 박힌 상품 자료를 그대로 읽어 돌림) ──
     [1] 싣는 줄 한 줄 — 상품전략기 맨 끝(</body> 앞) · 서버 안 부름 · 저장 없음
     [2] 상품마다 화법이 선다 — 이번 달 상품은 전부 5분 이상, 지난달 상품도 4분 이상(쉬운 설명 칸이 없어 조금 짧음)
     [3] 상품 글은 그 상품 칸에서만 — 설계사 말에 그 상품의 묻는 말 · 한 줄 · 거절 답이 그대로 들어 있다
     [4] 여기서 더한 글(분야 질문 · 다리 말 · 마무리)에 사실 숫자가 없다(근거 없는 숫자 금지) · 판매 쪽 말(업셀링 · 시책)은 안 섬
     [5] 차례 = 문 열기 → 상황 묻기 → 니즈환기 → 상품 소개 → … → 거절 → 마무리 · 복사 글에 「교육용 · 약관 확인」 머리말
     [6] 상품 한 장 · 문 열기 탭에 붙는다(openP · tkOutHTML 감싸기) — 원래 함수는 그대로 부른다                */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return ''; } };
const PAGE = rd('app/insight/index.html'), JS = rd('app/insight/talk5.js');

console.log('🎙 상품 5분 화법 (판 X642)');
console.log('\n[1] 싣는 줄 · 서버 안 부름');
const tags = PAGE.match(/<script src="talk5\.js[^"]*"><\/script>/g) || [];
is(tags.length === 1 && PAGE.lastIndexOf('<script src="talk5.js') > PAGE.lastIndexOf('if (tkHash()) return;') && PAGE.lastIndexOf('<script src="talk5.js') < PAGE.lastIndexOf('</body>'), '한 번만 · 쪽 맨 끝(</body> 앞)');
is(JS.length > 0 && !/fetch\(|\.from\(|\.rpc\(|localStorage\.setItem|XMLHttpRequest/.test(JS), '서버 안 부름 · 저장 없음');
is(/@media print\{body\.t5on>\*:not\(#t5\)/.test(JS) && !/@media print\{[^}]*?(^|[^.])body>\*:not/.test(JS) && /classList\.add\('t5on'\)/.test(JS) && /classList\.remove\('t5on'\)/.test(JS), '인쇄 규칙은 화법 창을 연 때만(body.t5on) — 안 열면 상품전략기 인쇄 그대로 (화면 점검 (5) 인쇄 빈 종이)');

/* 쪽의 상품 자료 */
const m = PAGE.match(/<script id="seed" type="application\/json">([\s\S]*?)<\/script>/);
let D = null; try { D = JSON.parse(m[1]); } catch (e) {}
const P = (D && D.products) || [], CUR = (D && D.meta && D.meta.month_key) || '';
const isCur = p => !p.month || p.month >= CUR;
const ctx = { window: null, document: { getElementById: () => null, createElement: () => ({}), head: { appendChild: () => 0 }, querySelectorAll: () => [] }, navigator: {}, console };
ctx.window = ctx; vm.createContext(ctx);
let T5 = null; try { vm.runInContext(JS, ctx); T5 = ctx.TALK5; } catch (e) { console.log('    ' + e.message); }

console.log('\n[2] 상품마다 · 5분');
is(P.length > 100 && !!T5, '상품 ' + P.length + '개를 읽었다');
const R = T5 ? P.map(p => ({ p, r: T5.build(p) })) : [];
const cur = R.filter(x => isCur(x.p)), prev = R.filter(x => !isCur(x.p));
const sec = L => L.map(x => x.r.sec).sort((a, b) => a - b);
const sc = sec(cur), sp = sec(prev);
is(cur.length > 0 && sc[0] >= 300, '이번 달 ' + cur.length + '개 모두 5분 이상 — 가장 짧은 것 ' + Math.round(sc[0] / 6) / 10 + '분 · 가운데 ' + Math.round(sc[sc.length >> 1] / 6) / 10 + '분');
is(!prev.length || sp[0] >= 240, '지난달 ' + prev.length + '개도 4분 이상 — 가장 짧은 것 ' + (sp.length ? Math.round(sp[0] / 6) / 10 : '-') + '분');

console.log('\n[3] 상품 글은 그 상품 칸에서');
const sample = cur.slice(0, 40);
const fpText = r => r.S.map(s => s.L.filter(l => l[0] !== 'memo').map(l => l[1]).join(' ')).join(' ');
is(sample.every(x => (x.p.talk_flow || []).slice(0, 2).every(t => fpText(x.r).includes(t.replace(/\s+/g, ' ').trim().replace(/[.]$/, '')))), '묻는 말(talk_flow) 앞 둘이 그대로 들어 있다');
is(sample.every(x => !(x.p.objections || []).length || fpText(x.r).includes(String(x.p.objections[0].q).trim())), '거절(objections) 묻는 말이 그대로 들어 있다');
is(sample.every(x => !((x.p.plus || {}).easy || {}).one_line || fpText(x.r).includes(x.p.plus.easy.one_line.trim().slice(0, 20))), '한 줄(easy.one_line)이 들어 있다');

console.log('\n[4] 더한 글에 사실 숫자 없음 · 판매 쪽 말 없음');
const CQ = T5 ? JSON.stringify(T5.CQ) : '';
const digits = (CQ.match(/\d[^"]{0,6}/g) || []).filter(x => !/^1년, 2년/.test(x) && !/^2년/.test(x));
is(CQ.length > 500 && !digits.length, '분야 질문 · 다리 말(11분야)에 숫자 없음' + (digits.length ? ' — ' + digits.join(' · ') : ''));
const closeLine = /이번 주 수요일이나 목요일 중에 언제가 편하세요/.test(JS) && !/30분이면/.test(JS);
is(closeLine, '마무리는 「두 날 중 고르기」 — 걸리는 시간 같은 숫자를 약속하지 않음');
is(R.every(x => x.r.S.filter(s => s.k === 'feat').every(s => !/업셀|히트|시책|수수료/.test(s.L.filter(l => l[0] === 'fp').map(l => l[1]).join(' ')))), '특징 마디에 업셀링 · 히트 · 시책 같은 판매 쪽 말이 고객 말로 안 섬');

console.log('\n[5] 차례 · 복사 머리말');
const ord = R.length ? R[0].r.S.map(s => s.k).join('>') : '';
is(/^open>ask>need>intro>.*obj>close$/.test(ord), '문 열기 → 상황 묻기 → 니즈환기 → 상품 소개 → … → 거절 → 마무리 (' + ord + ')');
is(T5 && /교육용/.test(T5.text(R[0].r).split('\n')[1]) && /약관/.test(T5.text(R[0].r).split('\n')[1]), '복사 글 둘째 줄 = 「설계사 교육용 — 숫자는 약관·설계서로 확인」');

console.log('\n[6] 붙는 자리');
is(/g\.openP = function/.test(JS) && /O\.apply\(this, arguments\)/.test(JS) && /g\.tkOutHTML = function/.test(JS) && /K\.apply\(this, arguments\)/.test(JS), '상품 한 장(openP) · 문 열기(tkOutHTML)를 감싸 원래 함수를 그대로 부른 뒤 카드만 더함');
is(/function openP\(id\)/.test(PAGE) && /function tkOutHTML\(\)/.test(PAGE), '감쌀 함수가 쪽에 그대로 있다');

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 상품마다 5분 넘는 화법 · 상품 글은 그 상품 칸에서 · 더한 글에 숫자 없음');
process.exit(bad ? 1 : 0);

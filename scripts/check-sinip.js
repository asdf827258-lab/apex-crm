/* ═════════════════════════════════════════════════════════════════════════
   check-sinip.js — 🎓 정착 4주 교과서 (판 X838)
   사장님 말씀 2026-12-12 「(신입관리표.xlsx) 여기에 맞게 전체 자료를 재구성하고 엑셀처럼 한눈에 보이는
   채점표를 만들고, … 이제까지 첨부한 모든 자료를 동원해서 여기에 맞춰 교육구성을 짜서 만들어줘」.

   보는 것 — 「지금 어떻게 생겼나」 가 아니라 「무엇을 지키나」 (8번)
     [1] 표 한 곳 — 엑셀의 과제 44줄이 빠짐없이(번호 1~44 · 글 네 칸) · 단계 1~6 · 역량 다섯 · 판정 숫자가 한 곳
     [2] 4주 구성 — 44과제가 네 주에 <b>빠짐없이 · 겹침없이</b>
     [3] 자료 — 가리키는 교재 쪽이 실제로 있고, 「」 로 옮긴 쪽 머리글이 그 쪽 글과 같다(쪽이 밀리면 운다) ·
         담보 사전 자리 · 파일 · 앱 화면이 실제로 있다 · 없는 자료를 지어 넣지 않았다(빈 과제는 비어 있다)
     [4] 본체 — 메뉴 · go() · 틀(iframe) · 옷 · 「보험 마스터 아카데미」 는 그대로
     [5] 지킬 선 — tnum 0(4-1번) · 되풀이 부름 0(7번) · SQL 은 블록 주석만 · anon 에 안 열림 · 열쇠를 안 박음
     [6] 화면 — 엑셀 채점표 44줄(단계 줄 합도 44) · 4주 구성 44줄 · 역량 5줄이 다 선다
     [7] ★ 같은 값 — 채점표에서 찍은 점수가 자료 보기에 같고, 반대도 같다 · 확인일은 3점 이상에 저절로 · 내리면 지움
         ★ 과제를 누르면 공부 자료가 <b>바로</b> 열린다 (사장님 「교육자료로 바로 넘어가라」 · 판 X839)
     [8] 판정 — 다 채우면 「통과」, 역량 하나가 최저 밑이면 「보완교육·재평가」
     [9] 폰(390px) — 세 화면과 과제 한 장 어디서도 가로로 안 넘친다
     [10] 본체 안에서 열리고, 교재 자료를 누르면 본체가 보험 마스터 아카데미 그 쪽으로 간다
     [11] 채운 자료 — 보충 교재 · AP 종이 한 장 (판 X848)   [12] AP 손글씨 (판 X841)   [13] 수기 A4 (판 X850)
     [14] 📒 노션 원본 펼침 — 44과제 자리 · 덩이마다 노션 원문 주소 · 전화·메일·실명 없음 · 비과세엔 「요건 충족 시」 ·
          노션에 없는 과제는 비워 둠 · 폰 390px (판 X849)
     [15] 📚 본부 교육자료 펼침 — 덩이마다 문서·쪽 · 실명·지점 이름 없음 · 비과세엔 「요건 충족 시」 · 과제 24 맨 앞 5세대 실손 ·
          교육자료 있는 과제는 자료 목록에서 그 쪽으로 · 폰 390px (판 X853) · 계빵세 12 · 11 · 43 · 실명 0 (판 X864)
     [16] 🗣 화법 아홉 — 5 · 8 · 16 · 26 · 27 · 28 · 33 · 36 · 39 장마다 출처 · 말 셋 · 거절 응대 · 하지 않는 말 · 숫자 안 지음 (판 X881)
   ═════════════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), http = require('http'), url = require('url'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

/* ── 걸개는 여기 한 곳 (8번) ── */
const F = { data: 'app/sinip-data.js', page: 'app/sinip.html', idx: 'app/index.html', sql: 'migration_90_sinip.sql',
  books: 'app/보험아카데미/books.js', dict: 'app/kijun-dict.js', fin: 'app/보험아카데미/finbooks.js' };

const box = {}; vm.createContext(box); vm.runInContext(rd(F.data), box);
const D = vm.runInContext('({T:SN_TASKS,S:SN_STAGE,C:SN_COMP,R:SN_RULE,W:SN_WEEKS,M:SN_MAT,SC:SN_SCORE,N:SN_NEED})', box);

console.log('[1] 표 한 곳 — 엑셀 과제 44줄');
const nums = D.T.map(t => t.n);
is(D.T.length === 44 && nums.every((n, i) => n === i + 1), '과제 44개 · 번호 1~44 차례대로 ← ' + D.T.length);
is(D.T.every(t => ['t', 'how', 'ev', 'chk'].every(k => typeof t[k] === 'string' && t[k].trim().length >= 2)), '과제마다 과제명 · 실습/적용 방법 · 증빙 · 관리자 확인 포인트가 다 있다');
is(D.T.every(t => D.S[t.st]) && [1, 2, 3, 4, 5, 6].every(s => D.T.some(t => t.st === s)), '단계는 1~6 — 단계마다 과제가 있다');
/* 엑셀 몇 줄을 그대로 견줌 — 글을 다듬어 버리면 운다(엑셀 원문 그대로가 약속) */
const XL = { 1: '보험설계사 역할과 영업 프로세스 이해', 12: 'AP 첫 미팅 흐름', 17: '간편추천 V2', 35: '예산 설계', 43: '활동 기록·300클럽·600클럽', 44: '통합 실전 모의상담' };
is(Object.keys(XL).every(n => D.T[n - 1].t === XL[n]), '엑셀 과제명 그대로 (1 · 12 · 17 · 35 · 43 · 44번 대조)');
is(D.T[34].how === '월 10만원 예산 가상 설계' && D.T[11].how.indexOf('계빵세') >= 0, '실습 방법도 엑셀 그대로 (35 · 12번)');
is(JSON.stringify(D.C) === JSON.stringify(['이해도', '수행도/실행력', '현장 적용도', '고객 설명 능력', '독립 수행도']), '역량 다섯 — 엑셀 64~68행 그대로');
is(D.R.tasks === D.T.length && D.R.avg === 3 && D.R.min === 2 && D.R.law === '적합' && D.R.fail === '보완교육·재평가', '판정 기준 — 44과제 · 평균 3↑ · 최저 2↑ · 준법 적합 · 「보완교육·재평가」');
is(D.SC.done === 3 && D.SC.max === 4, '점수 1~4 · 3점 이상 완료');

console.log('\n[2] 4주 구성 — 빠짐없이 · 겹침없이');
const wk = [].concat(...D.W.map(w => w.tasks));
is(D.W.length === 4 && D.W.map(w => w.w).join() === 'W1,W2,W3,W4', '네 주 W1~W4');
is(wk.length === 44 && new Set(wk).size === 44 && wk.every(n => n >= 1 && n <= 44), '44과제가 네 주에 한 번씩 ← ' + wk.length + '줄 · 다른 것 ' + new Set(wk).size);
let ord = true; for (let i = 1; i < wk.length; i++) if (D.T[wk[i] - 1].st < D.T[wk[i - 1] - 1].st) ord = false;
is(ord, '단계가 뒤로 가지 않는다 (1단계 → 6단계 순서로 배움)');

console.log('\n[3] 자료 — 있는 것만 · 쪽이 맞나');
const bsrc = rd(F.books), B = JSON.parse(bsrc.match(/var BOOKS = (\{.*?\});\n/s)[1]);
const dbox = { window: {} }; dbox.window = dbox; vm.createContext(dbox); vm.runInContext(rd(F.dict), dbox);
const dictIds = new Set(); dbox.KJ_DICT.forEach(g => g.d.forEach(x => dictIds.add(x.id)));
const fin = rd(F.fin), IX = rd(F.idx);
const tabIds = new Set((IX.match(/\{id:'([a-z_0-9]+)'/g) || []).map(x => x.slice(5, -1)));
const norm = s => String(s).replace(/[\s「」“”"'·.,—\-]/g, '');
let nBm = 0, nQ = 0, badL = [];
Object.keys(D.M).forEach(n => D.M[n].forEach(m => {
  const who = n + '번 ' + m.t;
  if (m.bm) {
    nBm++;
    const k = /^([A-Z]+\d?)-(\d+)$/.exec(m.bm);
    if (k) {
      const bk = B[k[1]], pg = bk && bk.s[+k[2] - 1];
      if (!pg) { badL.push(who + ' ← 그 권·쪽 없음 ' + m.bm); return; }
      if (!fs.existsSync(path.join(ROOT, 'app/보험아카데미/books/bm', k[1] + '.html'))) badL.push(who + ' ← 자료 보기가 바로 띄울 덱 파일이 없음 books/bm/' + k[1] + '.html');
      const q = /「([^」]+)」/.exec(m.d || '');
      if (q) { nQ++; if (norm(pg.join(' ')).indexOf(norm(q[1])) < 0) badL.push(who + ' ← 쪽 머리글이 다름 ' + m.bm + ' 「' + q[1] + '」 vs ' + pg.join(' ')); }
    } else if (/^FM-([a-z]+)$/.test(m.bm)) { if (fin.indexOf("k: '" + m.bm.slice(3) + "'") < 0) badL.push(who + ' ← 재무 마스터 덱 없음 ' + m.bm); }
    else if (['TERMS', 'SURG'].indexOf(m.bm) < 0) badL.push(who + ' ← 모르는 길 ' + m.bm);
  } else if (m.x) {
    /* 바깥 근거 — 공신력 있는 기관 원문만 · 누가 낸 것인지 적는다 (9번) */
    if (!/^https:\/\/([a-z0-9-]+\.)*(fss\.or\.kr|fsc\.go\.kr|law\.go\.kr|klia\.or\.kr|knia\.or\.kr|e-insmarket\.or\.kr|kidi\.or\.kr|pipc\.go\.kr|privacy\.go\.kr|hira\.or\.kr|nhis\.or\.kr|nps\.or\.kr|kcd\.or\.kr|silson24\.or\.kr|kofia\.or\.kr|fsec\.or\.kr|moef\.go\.kr|kosis\.kr|kfb\.or\.kr|kinfa\.or\.kr|kgs\.or\.kr|easylaw\.go\.kr|insure\.or\.kr|kdi\.re\.kr)(\/|$)/.test(m.x)) badL.push(who + ' ← 공신력 있는 기관 주소가 아님 ' + m.x);
    if (!m.src) badL.push(who + ' ← 출처(기관 이름)가 없음');
    if (/kdi\.re\.kr/.test(m.x) && !/(금융감독원|금융위원회).*재게재/.test(m.src)) badL.push(who + ' ← KDI 재게재는 원래 낸 기관과 「재게재」 를 밝혀야 함');
    if (/\d{4}-\d\d-\d\d/.test(m.d || '') && !/^\d{4}-\d\d-\d\d/.test(m.d)) badL.push(who + ' ← 날짜는 맨 앞에 한 번만');
  } else if (m.go) { if (!tabIds.has(m.go)) badL.push(who + ' ← 앱에 없는 화면 ' + m.go); }
  else if (m.u) {
    const f = m.u.split(/[?#]/)[0], h = (m.u.split('#')[1] || '');
    if (!fs.existsSync(path.join(ROOT, 'app', f))) badL.push(who + ' ← 파일 없음 ' + f);
    if (f === 'kijun-dict.html' && h && !dictIds.has(h)) badL.push(who + ' ← 담보 사전에 없는 자리 #' + h);
    if (f === 'talkbook.html' && h && ['first', 'ta', 'ap', 'pc', 'cs', 'after'].indexOf(h) < 0) badL.push(who + ' ← 화법 한 권에 없는 장 #' + h);
  } else badL.push(who + ' ← 갈 곳이 없음');
}));
is(badL.length === 0, '자료 ' + Object.values(D.M).reduce((a, x) => a + x.length, 0) + '개가 실제로 있는 자리를 가리킨다 (교재 쪽 ' + nBm + ' · 머리글 대조 ' + nQ + ')' + (badL.length ? '\n      ' + badL.join('\n      ') : ''));
is(nQ >= 20, '교재 쪽 머리글을 「」 로 옮겨 대조하는 자료가 스물 이상 (' + nQ + ')');
is(Object.keys(D.M).length === 44 && nums.every(n => Array.isArray(D.M[n])), '44과제 모두 자료 칸이 있다(없으면 빈 칸 — 지어 넣지 않음)');
const needN = [].concat(...D.N.map(x => x.n));
const nX = Object.values(D.M).reduce((a, L) => a + L.filter(m => m.x).length, 0);
is(nX >= 25, '🏛 공신력 있는 기관 원문(금감원 · 금융위 · 법령 · 협회 · 개인정보위) ' + nX + '곳');
is(nums.every(n => D.M[n].length || needN.indexOf(n) >= 0), '자료가 하나도 없는 과제는 반드시 요청 목록에 있다');
is(D.N.length >= 1 && D.N.every(x => x.t && x.ask && x.n.length && x.n.every(n => n >= 1 && n <= 44)), '📮 아직 없는 자료 — 무엇을 · 어떤 과제에 · 무엇을 주시면 되는지가 적혀 있다 (' + D.N.length + '건)');
is(needN.indexOf(43) < 0 && D.M[43].some(m => m.u === 'sinip-book.html#c-300'), '43 300클럽 기준 — 받은 자료(본부 시책 포스터 · 하루 양식 · 엑셀)로 채웠고 요청 목록에서 빠졌다(판 X1040 · 배점은 check-club300 이 잰다)');

console.log('\n[4] 본체에 붙었나');
is(/\{id:'sinip',[^}]*title:'정착 4주 교과서'/.test(IX), 'TABS 에 정착 4주 교과서');
is(/\{id:'sinip',[^}\n]*title:'정착 4주 교과서'[^}\n]*\}/.test(IX) && !/\{id:'sinip',[^}\n]*hide:true/.test(IX), '메뉴에 <b>숨지 않고</b> 선다 — 「성장」 의 대표 칸 (판 X939)');
is(/else if\(tab==='sinip'\)\{?dyn\.innerHTML=renderSinipPage\(\);/.test(IX) && /<iframe src="sinip\.html"/.test(IX), "go('sinip') 이 sinip.html 을 띄운다");
is(/var T_SKIN=\{[^}]*\bsinip:1/.test(IX), 'T_SKIN — 다른 교육 화면과 같은 옷');
is(/\{id:'bohum',icon:'📕',title:'보험 마스터 아카데미'/.test(IX), '「보험 마스터 아카데미」 는 그대로 (건드리지 않음)');

console.log('\n[5] 지킬 선');
const PG = rd(F.page), SQ = rd(F.sql);
is(!/tnum/.test(PG), 'tnum 0 — 인쇄한 관리표를 다시 읽을 수 있게 (4-1번)');
is(!/setInterval|setTimeout\([^,]*svPull/.test(PG), '서버를 되풀이해서 안 부른다 (7번)');
is(!/eyJhbGci|service_role|supabase\.co/.test(PG + rd(F.data)), '열쇠 · 주소를 박지 않는다 — 앱의 연결을 빌려 씀');
is(!/--/.test(SQ.replace(/\/\*[\s\S]*?\*\//g, '')), 'SQL 에 -- 주석 0 (9번)');
is(/enable row level security/.test(SQ) && !/to anon|to public/i.test(SQ) && /owner_id = auth\.uid\(\)/.test(SQ) && /is_team_viewer\(\)/.test(SQ), '서버 표 — RLS · 본인 + 팀을 보는 역할만 · anon 0');
is(!/bohum_|academy_/.test(SQ.replace(/\/\*[\s\S]*?\*\//g, '')), '표 이름이 아카데미 표와 안 겹친다');

/* ── 브라우저 ── */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json' };
const PORT = 8943;
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname), f = path.join(ROOT, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(rs);
});
console.log('\n[11] 채운 자료 — 보충 교재 · AP 종이 한 장 (판 X848)');
/* 사장님 말씀 2026-12-12 「없는 내용은 만들어서, 너가 채워가야지 … ap스크립트 원본은, 보장분석 상담자료 + 백지상담에서
   선을 그어주는것 … 간편추천은 em센터 자료에 있어 넣어. 회사별청구차이는 보케어 사용법으로 … 600클럽은, 우리자료」 */
const BK = rd('app/sinip-book.html'), A4 = rd('app/sinip-a4.html'), AP = rd('app/상담자료/ap_blank.html');
const CH = { 1: 'c-8step', 6: 'c-sys', 12: 'c-ap', 17: 'c-simple', 18: 'c-reg', 33: 'c-design', 35: 'c-10', 38: 'c-sign', 41: 'c-bocare', 43: 'c-600' };
is(Object.keys(CH).every(n => new RegExp('<section class="ch" id="' + CH[n] + '"><span class="tg">과제 ' + n + '<').test(BK)), '보충 교재 — 비어 있던 열 과제마다 제 장(과제 번호가 붙은)이 있다');
is(Object.keys(CH).every(n => D.M[n].some(m => m.u === 'sinip-book.html#' + CH[n])), '그 열 과제의 자료 칸이 제 장을 가리킨다');
const TALK = { 5: 'c-t5', 8: 'c-t8', 16: 'c-t16', 26: 'c-t26', 27: 'c-t27', 28: 'c-t28', 36: 'c-t36', 39: 'c-t39' };   /* 🗣 화법 장 (판 X881) — 33 은 c-design 안 c-design-talk */
const PB = [2, 4, 5, 7, 8, 11, 12, 13, 14, 16, 17, 18, 19, 21, 24, 27, 28, 29, 33, 37, 39, 41, 43, 44];   /* 📐 보강 장 (판 X950) — 신입 눈으로 따라가다 막힌 과제 */
const SECS = BK.split('<section class="ch"').slice(1);   /* 판 X1040 — 한 장 안에 출처가 둘(화면 순서 · 받은 자료)인 장이 생겨 「장마다」 를 장 단위로 잽니다 */
is(SECS.length >= Object.keys(CH).length + Object.keys(TALK).length + PB.length && SECS.every(x => /<div class="from">어디서 왔나 · /.test(x)), '장마다 「어디서 왔나」 가 있다 — 출처 없는 장이 없다(1번) ← ' + SECS.length + '장');
const hm = rd('app/home-v2.js').match(/var C6_PT = \{([^}]*)\}/)[1], C6 = {};
hm.replace(/(\w+):\s*(\d+)/g, (_, k, v) => { C6[k] = +v; });
const BKP = {}; BK.replace(/data-c6="(\w+)">(\d+)P</g, (_, k, v) => { BKP[k] = +v; });
is(Object.keys(C6).length === 5 && JSON.stringify(C6) === JSON.stringify(BKP), '600클럽 점수 — 보충 교재 표와 홈의 C6_PT 가 같다(5번) ← 홈 ' + JSON.stringify(C6) + ' · 책 ' + JSON.stringify(BKP));
const bmLinks = [...BK.matchAll(/href="(보험아카데미\/books\/bm\/(\w+)\.html)#p(\d+)"/g)];
is(bmLinks.length >= 8 && bmLinks.every(m => fs.existsSync(path.join(ROOT, 'app', m[1]))), '보충 교재의 교재 쪽 링크 ' + bmLinks.length + '곳 — 그 파일이 있다');
is(!/apps\.apple\.com\/[^"]*id\d/.test(BK), '확인 못 한 것은 적지 않는다 — 앱 주소 번호 (300클럽 점수는 판 X1040 에 받은 포스터로 채움 — check-club300)');
is(D.M[12][0].u === '상담자료/ap_blank.html', '과제 12 — 첫 자료가 AP 「종이 한 장 상담」 덱(누르면 바로 열림)');
const apN = (AP.match(/\n\s*say:'/g) || []).length, apA = (AP.match(/\n\s*ask:'/g) || []).length, apS = (AP.match(/\n\s*src:'/g) || []).length;
is(apN === 9 && apA >= 8 && apS === 9, 'AP 덱 — 아홉 장 · 장마다 대본(say) · 근거(src) ← say ' + apN + ' · ask ' + apA + ' · src ' + apS);
is(['걱정', '치료 과정', '보이지 않는', '진료예약', '대본 한 장'].every(w => AP.indexOf(w) >= 0), 'AP 덱 — 걱정 꺼내기 · 치료 과정 · 보이지 않는 아픔 · 진료예약 우선대행 · 대본 한 장');
is(!/tnum/.test(AP) && !/tnum/.test(BK) && !/tnum/.test(A4), '인쇄에 tnum 없음(4-1번)');

console.log('\n[16] 🗣 화법 아홉 — 지식은 있는데 「고객에게 뭐라고 말하나」 가 비어 있던 과제 (판 X881)');
/* 사장님 말씀 2026-12-13 「교과서는 신입이 따라와도 지식부터 화법까지 이해할수 있지 이제?」 → 「응 9개 화법 채워서 올려줘」.
   꼴(클래스 이름)이 아니라 「장이 서고 · 말이 셋 이상 · 거절 응대가 있고 · 하지 않는 말이 적혀 · 숫자를 지어 넣지 않았나」 를 잰다 */
const secOf = id => { const a = BK.indexOf('<section class="ch" id="' + id + '">'); return a < 0 ? '' : BK.slice(a, BK.indexOf('</section>', a)); };
const sayN = h => (h.match(/<div class="say">「/g) || []).length + (h.match(/<div class="say">\([^)]*\) 「/g) || []).length;
const talkBad = [];
Object.keys(TALK).forEach(n => { const h = secOf(TALK[n]);
  if (!h) return talkBad.push(n + ': 장 없음');
  if (!new RegExp('<span class="tg">과제 ' + n + '<').test(h)) talkBad.push(n + ': 과제 번호');
  if (!/<div class="from">어디서 왔나 · /.test(h)) talkBad.push(n + ': 출처');
  if (sayN(h) < 3 && !/<ol class="steps">[\s\S]*「/.test(h)) talkBad.push(n + ': 이렇게 말해요 셋 미만');
  const qa = h.split('고객이 이렇게 말하면')[1] || ''; if ((qa.match(/<tr><td>「/g) || []).length < 2) talkBad.push(n + ': 거절 응대 둘 미만');
  if (!/<div class="warn">⛔ /.test(h)) talkBad.push(n + ': 하지 않는 말');
  if (!D.M[n].some(m => m.e === '🗣' && m.u === 'sinip-book.html#' + TALK[n])) talkBad.push(n + ': 자료 칸이 이 장을 안 가리킴'); });
const dt = secOf('c-design'), dtk = dt.split('id="c-design-talk"')[1] || '';
if (sayN(dtk.split('<div class="warn">')[0]) < 3) talkBad.push('33: 설계 전 고객에게 하는 말 셋 미만');
is(!talkBad.length, '화법 아홉 장(5 · 8 · 16 · 26 · 27 · 28 · 33 · 36 · 39) — 출처 · 말 셋 · 거절 응대 둘 · 하지 않는 말 · 자료 칸 ← ' + (talkBad.join(' / ') || '모두'));
const talkAll = Object.values(TALK).map(secOf).join('') + dtk;
const moneyRe = /\d[\d,]*\s*(만\s*원|만원|억|원\b|%|세\b)/;
const sayTxt = (talkAll.match(/<div class="say">[\s\S]*?<\/div>|<tr><td>「[\s\S]*?<\/tr>|<small>「[\s\S]*?<\/small>/g) || []).filter(x => moneyRe.test(x.replace(/<[^>]+>/g, '')));
is(!sayTxt.length, '고객에게 하는 말에 보험료 · 한도 · 나이 숫자를 지어 넣지 않았다(1 · 2번) ← ' + sayTxt.slice(0, 2).map(x => x.replace(/<[^>]+>/g, '').slice(0, 40)).join(' / '));
is([5, 36, 39].every(n => /심사 결과에 따릅니다/.test(secOf(TALK[n]))), '권하는 장(5 · 36 · 39)에 「심사 결과에 따릅니다」(2번)');
/* 교재 쪽 링크가 실제 그 쪽까지 있나 — 파일만 있고 쪽이 없으면 빈 화면이 열린다 */
const pgCnt = {}; const pgBad = [...talkAll.matchAll(/href="보험아카데미\/books\/bm\/(\w+)\.html#p(\d+)"/g)].filter(m => {
  if (!(m[1] in pgCnt)) pgCnt[m[1]] = (rd('app/보험아카데미/books/bm/' + m[1] + '.html').match(/<section class="s[ "]/g) || []).length;
  return +m[2] < 1 || +m[2] > pgCnt[m[1]]; }).map(m => m[1] + '#p' + m[2]);
is(!pgBad.length, '화법 장의 교재 쪽 링크가 모두 그 교재 안의 쪽이다 ← ' + (pgBad.join(' · ') || '모두'));
const p5 = AP.match(/\{t:'치료는 한 번에 끝나지 않아요',pen:([\d.]+)/);
is(!!p5 && +p5[1] > 1 && +p5[1] <= 3, '5장 치료 과정 — 다른 장보다 빠르게(사장님 말씀 「5장 치료과정은 조금 더 빠르게」) ← ' + (p5 ? p5[1] + '배' : '없음'));

console.log('\n[17] 📐 보강 스물네 장 — 신입 눈으로 따라가다 막힌 자리 (판 X950)');
/* 사장님 말씀 2026-12-15 「응 신입눈으로 44과제 따라가봐」 → 24과제가 막혔다(증빙 틀 · 개수 · 지식 한 칸).
   꼴이 아니라 「장이 서나 · 출처가 있나 · 증빙을 채울 틀(표)이 있나 · 견본이 있나 · 자료 칸이 가리키나 · 말에 숫자를 지어 넣었나」 를 잰다 */
const pbBad = [];
PB.forEach(n => { const h = secOf('c-p' + n);
  if (!h) return pbBad.push(n + ': 장 없음');
  if (!new RegExp('<span class="tg">과제 ' + n + ' · 보강<').test(h)) pbBad.push(n + ': 과제 번호');
  if (!/<div class="from">어디서 왔나 · /.test(h)) pbBad.push(n + ': 출처');
  const frm = (h.split('📋 증빙 틀')[1] || '').split('<h3>')[0];
  if (!/<table>|<ol|<ul/.test(frm)) pbBad.push(n + ': 증빙 틀(표 · 목록) 없음');
  if (!/📎 견본/.test(h)) pbBad.push(n + ': 견본 없음');
  if (!D.M[n].some(m => m.e === '📐' && m.u === 'sinip-book.html#c-p' + n)) pbBad.push(n + ': 자료 칸이 이 장을 안 가리킴'); });
is(!pbBad.length, '보강 ' + PB.length + '장 — 과제 번호 · 출처 · 증빙 틀 · 견본 · 자료 칸 ← ' + (pbBad.join(' / ') || '모두'));
const pbAll = PB.map(n => secOf('c-p' + n)).join('');
const pbSay = (pbAll.match(/<div class="say">[\s\S]*?<\/div>/g) || []).filter(x => moneyRe.test(x.replace(/<[^>]+>/g, '')));
is(!pbSay.length, '보강 장의 고객에게 하는 말에 보험료 · 한도 · 나이 숫자가 없다(1 · 2번) ← ' + pbSay.slice(0, 2).map(x => x.replace(/<[^>]+>/g, '').slice(0, 40)).join(' | '));
const pbPg = [...pbAll.matchAll(/href="보험아카데미\/books\/bm\/(\w+)\.html#p(\d+)"/g)].filter(m => {
  if (!(m[1] in pgCnt)) pgCnt[m[1]] = (rd('app/보험아카데미/books/bm/' + m[1] + '.html').match(/<section class="s[ "]/g) || []).length;
  return +m[2] < 1 || +m[2] > pgCnt[m[1]]; }).map(m => m[1] + '#p' + m[2]);
is(!pbPg.length, '보강 장의 교재 쪽 링크가 모두 그 교재 안의 쪽이다 ← ' + (pbPg.join(' · ') || '모두'));
const p5s = secOf('c-p5');
is(['고객 이해', '적합성', '중요사항 안내'].every(w => (p5s.match(new RegExp('<th>[^<]*' + w)) || []).length) && /고객 이해<\/b> · <b>적합성<\/b> · <b>중요사항 안내/.test(secOf('c-t5')), '과제 5 — 엑셀 확인 포인트대로 「고객 이해 · 적합성 · 중요사항 안내」 세 칸(묶지 않는다)');
const p39 = secOf('c-p39').split('📎 견본')[0];
is((p39.match(/<tr><td class="n">\d<\/td>/g) || []).length === 5, '과제 39 — 가상 고지 사례 다섯');
/* 판 X969 — 과제 14 : 질문 목적 넷(노션 「재무설계 질문」) 을 원문 그대로 · 세금 결론 줄은 안 옮김 */
const p14 = secOf('c-p14'), p14t = p14.replace(/<[^>]+>/g, '');
const Q14 = { '상황파악 질문': '고객이 현재 처해 있는 배경, 정황, 사실, 정보 등을 수집하기 위한 질문', '문제인식 질문': '고객이 현재 안고 있는 어려움, 문제 등을 고객 자신이 스스로 인식하게끔 하는 질문',
  '시사 질문': '고객문제로 인해 발생 파급되는 결과에 대한 심각성 중요성 등을 고객 스스로 인지하게끔 하는 질문', '해결 질문': '고객으로 하여금 해결책의 효용가치, 이득 등을 느끼게 하여 fp의 해결안 제안에 동의를 구하는 질문' };
const q14Bad = Object.keys(Q14).filter(k => !new RegExp('<td><b>' + k + '</b></td><td>' + Q14[k] + '</td>').test(p14));
is(/data-q14="노션4"/.test(p14) && !q14Bad.length, '과제 14 — 질문 목적 넷이 노션 원문 그대로 한 줄씩 ← ' + (q14Bad.join(' · ') || '넷 다'));
is(!/비과세|과세/.test(p14t.split('어디서 왔나 · 노션 「재무설계 질문」')[0].split('질문은 목적으로 넷')[1] || 'x') && /재무설계 질문/.test(p14t), '과제 14 — 세금 결론(비과세) 예문은 옮기지 않았다(2번)');
/* 판 X971 — 과제 41 : 보케어 매뉴얼 「보험금 청구 V2」 순서대로 · 원본 그림은 안 올림 · 주민번호 예시 숫자 없음 */
const bc = secOf('c-bocare'), bct = bc.replace(/<[^>]+>/g, '');
const BCSTEP = ['[보상관리] → [보험금청구]', '최대 3개 보험사 동시청구 가능', '[단체실손보험] 체크', '계좌정보 입력', '[청구서류 파일 첨부(클릭)]', '[청구하기]', '[서명요청 알림톡 발송]'];
const bcMiss = BCSTEP.filter(w => bct.indexOf(w) < 0);
is(/data-bocare="폰"/.test(bc) && (bc.match(/<ol class="steps" id="bcSteps">([\s\S]*?)<\/ol>/) || ['', ''])[1].split('<li>').length - 1 === 6 && !bcMiss.length, '과제 41 — 폰 청구가 매뉴얼 차례대로 여섯 묶음 ← ' + (bcMiss.join(' · ') || '다 있음'));
is(['가상 FAX번호 필요, 보험사에 문의', '상단 [단체실손보험] 체크', '모바일 청구 링크로 청구'].every(w => bct.indexOf(w) >= 0) && /청구 5분 이내에만 취소 가능/.test(bct) && /보상담당자가 배정이 안 된 경우 접수가 되지 않습니다/.test(bct), '과제 41 — 별 셋 · 전송취소 · 「전송완료 ≠ 접수」 가 매뉴얼 글 그대로');
is(!/\d{6}\s*-\s*\d{7}|\d{6}-\d{7}/.test(bc) && !/<img/.test(bc) && !/우리 자료에 없는 것 — 보케어/.test(bc) && !D.N.some(x => x.n.indexOf(41) >= 0), '과제 41 — 주민번호 꼴 숫자 · 매뉴얼 그림 없음 · 「캡처 주세요」 요청이 내려갔다');
/* 판 X1013 — 과제 33 : 어느 회사 설계창이든 일곱 칸 · 회사별 단추 이름은 지어 적지 않음(1번) */
const p33 = secOf('c-p33'), p33t = p33.replace(/<[^>]+>/g, '');
const DS7 = ['사람', '직업', '상품 · 고지 유형', '기간', '담보', '계산', '저장 · 출력'];
const ds = [...((p33.match(/<ol class="steps" id="dsMap">([\s\S]*?)<\/ol>/) || ['', ''])[1].matchAll(/<b class="h">([^<]+)<\/b>/g))].map(m => m[1]);
is(/data-design="지도"/.test(p33) && ds.join('|') === DS7.join('|'), '과제 33 — 어느 회사 설계창이든 같은 일곱 칸이 차례대로 ← ' + ds.join(' · '));
const dsNote = (p33.match(/<table id="dsNote">([\s\S]*?)<\/table>/) || ['', ''])[1];
is(/<th>회사<\/th>/.test(dsNote) && (dsNote.match(/<tr><td><\/td>/g) || []).length >= 3 && /dsStuck/.test(p33), '과제 33 — 「막힐 때」 표 · 「내 회사 노트」 빈 줄(교육생이 채우는 증빙)');
is(/지어 적게 되기 때문입니다/.test(p33t) && !/(삼성|한화|교보|흥국|DB|KB|현대|메리츠|롯데|NH|라이나|AIA|신한|동양|미래에셋|ABL|하나손해|하나생명|농협)/.test(p33t.split('🧭 어느 회사 설계창이든')[1] || 'x') && !/\d+\s*(세|만원|원|%)/.test((p33t.split('🧭 어느 회사 설계창이든')[1] || '').replace(/100세 만기/g, '').replace(/월 10만원 예산 설계/g, '')), '과제 33 — 회사 이름 · 단추 경로 · 나이 · 금액을 지어 적지 않았다(「100세 만기」 · 「월 10만원 예산 설계」 장 이름은 빼고 잼)');
/* 사장님 결정 2026-12-15 — 셋 */
const BM4 = rd('app/보험아카데미/books/bm/BM4.html'), ACAD = ['data2.js', 'cases2.js', 'design.js', 'analysis.js', 'books/bm/BM4.html', 'books/bm/BM9.html'].map(f => rd('app/보험아카데미/' + f)).join('');
is(/겹치면 하나로/.test(BM4) && !/유리한 중복|좋은 중복|자기부담금 상쇄|정리하지 말고 둔/.test(ACAD + BK), '일배책 두 개 → 하나로 정리 — 교재 · 사례 · 보충 교재 어디에도 「유리한 중복 · 두라」 가 없다');
const s8 = secOf('c-8step');
is(/PC\(제안 · 청약\)/.test(s8) && /CS\(관리 · 청구\)/.test(s8), '교과서 단계 기준 — PC(제안 · 청약) → 증권전달 → CS(관리 · 청구)');
is(D.M[20].some(m => /5대 자금/.test(m.d) && /함축/.test(m.d)) && !/결정 필요/.test(rd('app/sinip-notion.js')), '필수자금 — 교과서는 5대(7대를 함축) · 「결정 필요」 가 남지 않았다');
is(D.N.some(x => x.n.indexOf(33) >= 0 && x.n.indexOf(18) >= 0), '화면 순서가 앱에 없는 17 · 18 · 33 은 요청 자료에 올라 있다');

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { console.log('\n(브라우저 없음 — 화면 점검은 못 함)'); is(false, 'playwright'); return fin2(); }
  await new Promise(r => srv.listen(PORT, r));
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept('홍길동'));
    await p.goto('http://127.0.0.1:' + PORT + '/app/sinip.html');
    await p.click('#addWho');
    /* 넘침은 문서 폭과 <b>눈에 보이는 칸의 오른쪽 끝</b> 둘 다로 잰다 — overflow 로 가려 두면 폭만으로는 안 보인다 */
    const W = () => p.evaluate(() => { let r = document.documentElement.scrollWidth;
      /* 안에서 옆으로 미는 칸(overflow-x auto · scroll) 속의 것은 밀어서 닿습니다 — 그 칸 자체만 잽니다. hidden 은 잘려 안 보이니 그대로 셉니다 (판 X864) */
      const clipped = e => { for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'scroll') return true; } return false; };
      document.querySelectorAll('#app *, #pg *').forEach(e => { const b = e.getBoundingClientRect(); if (b.width && b.height && e.offsetParent !== null && !clipped(e)) r = Math.max(r, Math.ceil(b.right)); });
      return r; });

    console.log('\n[6] 화면에 다 서나');
    is(await p.$$eval('#xlTask tr[data-row]', x => x.length) === 44, '엑셀 채점표 — 과제 44줄');
    is(await p.$$eval('#xlTask tr[data-row]', x => x.every(r => r.querySelectorAll('td.v button').length === 4)), '줄마다 점수 칸 1 · 2 · 3 · 4 넷');
    is(await p.$$eval('[data-stc]', x => x.length === 6 && x.reduce((a, e) => a + +e.textContent.split('/')[1], 0) === 44), '단계 줄 여섯 — 과제 수를 더하면 44');
    is(await p.$$eval('#xlComp tr[data-comp]', x => x.length) === 5, '역량 5줄 (초기 · 4주차)');
    is(await p.$$eval('#xlTask td.v button, #xlComp td.v button', x => x.every(e => e.getBoundingClientRect().height >= 44 && e.getBoundingClientRect().width >= 44)), '점수 칸이 모두 44px 이상 (철칙)');
    is(await p.$eval('#xlTask button.nm', e => e.getBoundingClientRect().width >= 120), '폰에서도 과제명 칸이 120px 이상 — 접은 칸 때문에 빈 칸이 생기지 않는다');
    is(await p.$$eval('[data-ask="신입판정"]', x => x.length) === 1, '최종 판정은 한 곳에서만 말한다');
    /* 폰 첫 화면에 표가 서나 — 교육생을 넣은 바로 그 화면(아이폰 13 높이 664)에서 과제 줄이 몇 개 보이나 (판 X874) */
    await p.setViewportSize({ width: 390, height: 664 }); await p.evaluate(() => scrollTo(0, 0));
    const fold = await p.evaluate(() => [...document.querySelectorAll('#xlTask tr[data-row]')].filter(r => r.getBoundingClientRect().bottom <= innerHeight).length);
    is(fold >= 2, '폰(390×664) 첫 화면에서 채점표 과제 줄이 보인다 — 내리지 않아도 ← ' + fold + '줄');
    await p.setViewportSize({ width: 390, height: 844 });

    console.log('\n[7] 같은 값 — 채점표 ↔ 자료 보기 · 자료가 바로 열리나');
    await p.click('tr[data-row="5"] [data-v="3"]');
    await p.click('tr[data-row="5"] button.nm');
    const a1 = await p.evaluate(() => [document.querySelector('#pg .sc button.s3') ? 3 : 0, /확인일\s*\d{4}-\d\d-\d\d/.test(document.querySelector("#pg .vs").textContent)]);
    is(a1[0] === 3 && a1[1], '채점표에서 찍은 3점이 과제 한 장에 같게 · 확인일이 저절로 찍힘');
    await p.click('#pg [data-score="5"][data-v="2"]');
    await p.click('#pg [data-act="close"]');
    const a2 = await p.evaluate(() => { const r = document.querySelector('tr[data-row="5"]'); return [!!r.querySelector('button.s2'), /재실습/.test(r.textContent), !/\d{4}-\d\d-\d\d/.test(r.textContent) && !snCur().task[5].d, document.querySelector('[data-stc="1"]').textContent.split('/')[0]]; });
    is(a2[0] && a2[1] && a2[2] && a2[3] === '0', '자료 보기에서 2점으로 내리면 채점표도 2점 · 단계 완료 수에서 빠짐 · 확인일은 지워짐 ← ' + JSON.stringify(a2));
    /* 폰에서 과제를 열면 교재가 화면을 차지해야 합니다 — 자료 버튼이 열 개라도 (판 X864 · 사장님 말씀 「설계사들이 단번에 사용할수 있는지」)
       버튼 꼴이 아니라 「교재가 화면 몇 px 에서 시작하나」 를 잽니다(8번) */
    const vbTop = await p.evaluate(() => { let mx = 1, mn = 1; for (let k = 1; k <= 44; k++) if ((SN_MAT[k] || []).length > mx) { mx = SN_MAT[k].length; mn = k; } openTask(mn); const r = { n: mn, mats: mx, top: Math.round(document.getElementById('vb').getBoundingClientRect().top) }; closeTask(); return r; });
    is(vbTop.top <= 260, '폰(390px)에서 자료가 제일 많은 과제(' + vbTop.n + '번 · ' + vbTop.mats + '개)를 열어도 교재가 화면 위쪽에서 시작 ← ' + vbTop.top + 'px');
    /* 자료 버튼 이름 — 짧고, 한 과제 안에서 같은 이름 둘이 없다 (판 X874 · 「AP 교과서」 버튼 둘이 섰던 자리) */
    const chipBad = await p.evaluate(() => { const r = []; for (let k = 1; k <= 44; k++) { openTask(k); const t = [...document.querySelectorAll('#pg .mt button')].map(b => b.textContent);
      t.forEach((x, i) => { if (x.length > 16) r.push(k + ':' + x); if (t.indexOf(x) !== i) r.push(k + ':같은 이름 ' + x); }); } return r; });
    is(!chipBad.length, '자료 버튼 이름이 짧고(16자 안) 한 과제 안에서 겹치지 않는다 ← ' + chipBad.slice(0, 4).join(' / '));
    /* 화법이 일인 과제(8 · 36)는 누르면 🗣 화법이 바로 열린다 (판 X881) */
    const t36 = await p.evaluate(() => [8, 36].map(n => { openTask(n); const f = document.querySelector('#pg iframe.mf'); return n + ':' + (f ? f.getAttribute('src') : '없음'); }));
    is(t36[0] === '8:sinip-book.html#c-t8' && t36[1] === '36:sinip-book.html#c-t36', '과제 8 · 36 을 누르면 🗣 화법 장이 바로 열린다 ← ' + t36.join(' · '));
    await p.evaluate(() => openTask(21));
    const fsrc = await p.evaluate(() => { const f = document.querySelector('#pg iframe.mf'); return f ? f.getAttribute('src') : ''; });
    is(fsrc === '보험아카데미/books/bm/BM2.html#p5', '과제를 누르면 공부 자료가 바로 열린다 — 21번은 보험 마스터 2권 덱 5쪽 ← ' + fsrc);
    /* 몇째 자리인지를 박지 않습니다 — 노션 펼침(X849)이 끼어 자리가 밀린 적이 있습니다(8번) */
    const kdI = await p.evaluate(() => SN_MAT[21].findIndex(m => /kijun-dict/.test(m.u || '')));
    await p.click('#pg [data-mt="' + kdI + '"]');
    is(kdI > 0 && await p.evaluate(i => /kijun-dict\.html#/.test(document.querySelector('#pg iframe.mf').getAttribute('src')) && document.querySelector('#pg [data-mt="' + i + '"]').classList.contains('on'), kdI), '자료 고르기 — 다른 자료(담보 사전)로 바뀐다 ← ' + kdI + '째');
    await p.click('#pg [data-score="21"][data-v="3"]');
    is(await p.evaluate(() => !!document.querySelector('#pg iframe.mf') && /kijun-dict/.test(document.querySelector('#pg iframe.mf').getAttribute('src')) && /\d{4}-\d\d-\d\d/.test(document.querySelector('#pg .vs').textContent)), '자료를 보면서 점수를 찍어도 자료가 닫히지 않는다 · 확인일이 위에 뜬다');
    await p.click('#pg [data-score="21"][data-v="3"]');
    await p.click('#pg [data-act="close"]');
    await p.click('[data-view="plan"]');
    is(await p.$$eval('.wt[data-open]', x => x.length) === 44, '4주 구성 — 44과제가 다 선다');
    is(await p.$$eval('.card .need', x => x.length) === D.N.length, '4주 구성 맨 위에 「📮 아직 없는 자료」 ' + D.N.length + '건이 다 선다');
    await p.evaluate(() => openTask(17, 'info'));
    is(await p.evaluate(() => document.querySelectorAll('#pg .need').length >= 1), '자료가 남은 과제 한 장(17)에 무엇을 요청했는지가 같이 보인다 (43 은 판 X1040 에 채움)');
    await p.click('#pg [data-act="close"]'); await p.click('[data-view="plan"]');
    is(await p.evaluate(() => document.querySelector('.wt[data-open="5"] .chip').classList.contains('s2') && /재실습/.test(document.querySelector('#wkW1').textContent)), '4주 구성에도 같은 점수 · 2점 과제는 「재실습」 에');
    await p.click('.wt[data-open="9"]'); await p.click('#pg [data-score="9"][data-v="4"]'); await p.click('#pg [data-act="close"]');
    await p.click('[data-view="sheet"]');
    is(await p.evaluate(() => !!document.querySelector('tr[data-row="9"] button.s4')), '4주 구성에서 연 과제 한 장의 4점이 채점표에 같게');
    await p.reload();
    is(await p.evaluate(() => !!document.querySelector('tr[data-row="9"] button.s4') && !!document.querySelector('tr[data-row="5"] button.s2')), '다시 열어도 그대로 (이 기기 저장)');

    console.log('\n[8] 판정');
    await p.evaluate(() => { for (let n = 1; n <= 44; n++) { const t = snCur().task[n] || (snCur().task[n] = {}); t.s = 3; t.d = '2026-12-12'; } SN_COMP.forEach(k => snCur().comp[k] = { a: 2, b: 3 }); snCur().law = '적합'; snSaveLocal(); render(); });
    is(await p.evaluate(() => /^통과$/.test(document.querySelector('.verdict b.v').textContent.trim()) && document.querySelector('.verdict').classList.contains('ok')), '44과제 완료 · 평균 3 · 최저 3 · 준법 적합 → 「통과」');
    await p.evaluate(() => { snCur().comp[SN_COMP[4]].b = 1; snCur().comp[SN_COMP[0]].b = 4; snCur().comp[SN_COMP[1]].b = 4; snSaveLocal(); render(); });
    is(await p.evaluate(() => /보완교육·재평가/.test(document.querySelector('.verdict b.v').textContent) && /최저 1/.test(document.querySelector('.verdict').textContent)), '평균은 넘어도 최저 1 → 「보완교육·재평가」 · 까닭 「최저 1」');
    await p.evaluate(() => { snCur().comp[SN_COMP[4]].b = 3; snCur().law = '보완필요'; snSaveLocal(); render(); });
    is(await p.evaluate(() => /보완교육·재평가/.test(document.querySelector('.verdict b.v').textContent)), '준법 보완필요 → 「보완교육·재평가」');
    await p.evaluate(() => { delete snCur().comp[SN_COMP[2]]; snCur().law = '적합'; snSaveLocal(); render(); });
    is(await p.evaluate(() => /아직 안 매김/.test(document.querySelector('.verdict').textContent) && /—/.test(document.querySelector('.xl.sm td').textContent)), '역량을 다 안 매기면 평균을 지어내지 않고 「아직 안 매김」 (1번)');

    console.log('\n[9] 폰 390px — 가로 넘침');
    const w = {}; w.sheet = await W();
    await p.click('tr[data-row="44"] button.nm'); w.task = await W(); await p.click('#pg [data-act="close"]');
    await p.click('[data-view="plan"]'); w.plan = await W();
    await p.click('[data-view="rec"]'); await p.click('[data-tog="wW1"]'); await p.click('[data-tog="c0"]'); w.rec = await W();
    is(Object.values(w).every(x => x <= 390), '채점표 · 과제 한 장 · 4주 구성 · 기록 모두 390px 안 ← ' + JSON.stringify(w));
    await p.fill('[data-text="week.W1.goal"]', '홍길동 주간 목표'); await p.press('[data-text="week.W1.goal"]', 'Tab');
    is(await p.evaluate(() => snCur().week.W1.goal === '홍길동 주간 목표'), '주간 체크인 글이 그 사람 값에 담긴다');
    is(await p.evaluate(() => /육성관리표/.test(sheetHtml(snCur())) && (sheetHtml(snCur()).match(/<tr>/g) || []).length > 60), '인쇄 · 엑셀 — 엑셀 관리표와 같은 차례의 표가 나온다');
    is(errs.length === 0, '오류 없이' + (errs.length ? ' ← ' + errs[0] : ''));

    console.log('\n[10] 본체에서 열리나');
    const STUB = rd('scripts/smoke.js').split('const STUB = `')[1].split('`;')[0];
    const c3 = await b.newContext({ viewport: { width: 390, height: 844 } });
    await c3.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
    const p3 = await c3.newPage();
    await p3.addInitScript(STUB);
    await p3.goto('http://127.0.0.1:' + PORT + '/app/index.html#home', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await p3.waitForTimeout(2500);
    await p3.evaluate(() => { document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
      OS.profile = { id: 's', name: '점검', role: 'owner', plan: 'vip' }; OS.session = { user: { id: 's' } }; window.toast = function () {}; });
    await p3.evaluate(() => go('sinip')); await p3.waitForTimeout(500);
    const fr = await p3.$('#dynPane iframe[src="sinip.html"]');
    is(!!fr, "go('sinip') 이 #dynPane 에 그 화면을 띄운다");
    is(await p3.evaluate(() => typeof navItemOf === 'function' ? !!navItemOf('sinip') : true), '메뉴 찾기가 그 화면을 안다');
    if (fr) {
      const f = await fr.contentFrame(); await f.waitForSelector('#app .top', { timeout: 15000 });
      await f.evaluate(() => { SN.list['홍길동'] = snBlank('홍길동'); SN.curName = '홍길동'; render(); });
      await f.evaluate(() => openTask(21));
      await p3.evaluate(() => document.querySelectorAll('#arBriefOvl').forEach(x => x.remove()));   /* 본체 덮개(오늘 브리핑)는 이 점검과 무관 */
      await f.evaluate(() => document.querySelector('#pg a[data-mat="21:0"]').click());
      await p3.waitForTimeout(600);
      is(await p3.evaluate(() => { const g = document.getElementById('bohumFrame'); return !!g && /BM2-5/.test(g.src + (function () { try { return g.contentWindow.location.hash; } catch (e) { return ''; } })()); }),
        '교재 자료를 누르면 본체가 보험 마스터 아카데미의 그 쪽(BM2-5)으로 간다');
    }
    console.log('\n[12] AP 종이 한 장 — 손으로 그리듯 하나씩 · 종이를 누르면 다 (판 X841)');
    /* 사장님 말씀 2026-12-12 「AP덱 애니메이션 더 천천히 손글씨처럼 그려줘」 — 꼴이 아니라 보이는 결과로 잽니다(8번) */
    const pa = await b.newPage({ viewport: { width: 1200, height: 800 } }); const apErr = []; pa.on('pageerror', e => apErr.push(e.message));
    await pa.goto('http://127.0.0.1:' + PORT + '/app/' + encodeURI('상담자료/ap_blank.html') + '#s5'); await pa.waitForTimeout(1800);
    const apSt = () => pa.evaluate(() => { const s = document.querySelector('.sl.on'), a = s.querySelectorAll('.d,.t'); let d = 0, w = 0;
      a.forEach(e => { if (e.classList.contains('t')) { if (e.classList.contains('in') && !e.getAttribute('clip-path')) d++; else if (e.getAttribute('clip-path')) w++; } else if (e._L && +e.style.strokeDashoffset === 0) d++; });
      return { d, w, n: a.length }; });
    const s1 = await apSt();
    is(s1.n >= 20 && s1.d <= 4, '1.8초 뒤에도 한 장의 그림이 다 서 있지 않다 — 천천히 하나씩 ← ' + JSON.stringify(s1));
    let wr = false; for (let i = 0; i < 40 && !wr; i++) { await pa.waitForTimeout(150); wr = (await apSt()).w === 1; }
    is(wr, '글씨는 한꺼번에 뜨지 않고 왼쪽부터 써 내려간다(잘린 채 넓어지는 글이 한 번에 하나)');
    await pa.click('.sl.on .paper'); await pa.waitForTimeout(150);
    const s2 = await apSt(); is(s2.d === s2.n, '종이를 누르면 남은 것이 한꺼번에 다 그려진다 ← ' + JSON.stringify(s2));
    await pa.evaluate(() => show(2)); await pa.waitForTimeout(400);
    is(await pa.evaluate(() => { const s = document.querySelector('.sl.on'); return [...s.querySelectorAll('.k')].length >= 3 && [...s.querySelectorAll('.k')].every(e => e.classList.contains('t') || +e.style.strokeDashoffset === 0); }),
      '앞 장에 이미 그린 선(인생 한 줄 · 곡선)은 다시 긋지 않는다');
    is(!apErr.length, 'AP 덱 오류 없음 ' + apErr.join(' | '));
    console.log('\n[13] 📝 수기 채점표 — A4 한 장에 딱 맞게 (판 X850) · 뒷면 전문가 2주 (판 X1140)');
    /* 사장님 말씀 2026-12-12 「이거 수기로 체크할수 있도록도 만들어 a4 한장에 딱 맞게 차게」 — 실제로 PDF 를 뽑아 잽니다 */
    const pq = await b.newPage({ viewport: { width: 900, height: 1200 } }); const a4Err = []; pq.on('pageerror', e => a4Err.push(e.message));
    await pq.goto('http://127.0.0.1:' + PORT + '/app/sinip-a4.html'); await pq.waitForTimeout(1200);
    const a4 = await pq.evaluate(() => { const s = document.getElementById('sh'), r = s.getBoundingClientRect(), k = [...s.children], last = k[k.length - 1].getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(s).paddingBottom);
      return { n: document.querySelectorAll('#sh .r[data-n]').length, box: document.querySelectorAll('#sh .r[data-n] .b').length, w: Math.round(r.width), h: Math.round(r.height), sh: s.scrollHeight, gap: Math.round(r.bottom - pad - last.bottom),
        comp: document.querySelectorAll('.cp tbody tr').length, rule: /통과/.test(s.textContent) && /보완교육·재평가/.test(s.textContent), cut: [...document.querySelectorAll('#sh .r[data-n] .t')].filter(t => t.scrollHeight > t.clientHeight + 1).length }; });
    is(a4.n === 44 && a4.box === 176, '44과제 · 과제마다 1 · 2 · 3 · 4 칸 ← ' + a4.n + '과제 · ' + a4.box + '칸');
    is(a4.comp === 6 && a4.rule, '역량 다섯 줄 + 평균 · 최저 · 판정(통과 / 보완교육·재평가)');
    is(Math.abs(a4.w - 794) <= 2 && Math.abs(a4.h - 1123) <= 2 && a4.sh <= a4.h, '종이 = A4(210 × 297mm) · 넘치지 않음 ← ' + a4.w + '×' + a4.h + ' · 안 ' + a4.sh);
    is(a4.gap >= 0 && a4.gap <= 6, '아래까지 꽉 참 — 빈 띠 없음 ← 남은 ' + a4.gap + 'px');
    is(a4.cut === 0, '과제 이름이 칸 밖으로 잘리지 않음');
    /* 🎓 판 X1140 — 뒷면 = 전문가 2주 열흘(EX_DAYS 한 곳) · 이 종이도 A4 한 쪽에 꽉 */
    const bk = await pq.evaluate(() => { const s = document.getElementById('sh2'); if (!s || !s.children.length) return null; const r = s.getBoundingClientRect(), k = [...s.children], last = k[k.length - 1].getBoundingClientRect(), pad = parseFloat(getComputedStyle(s).paddingBottom);
      return { d: [...s.querySelectorAll('.r[data-d]')].map(x => x.getAttribute('data-d')), box: s.querySelectorAll('.r[data-d] .b').length, ok: s.querySelectorAll('.r[data-d] .b3').length, pass: s.querySelectorAll('.r[data-d] .t em').length,
        w: Math.round(r.width), h: Math.round(r.height), sh: s.scrollHeight, gap: Math.round(r.bottom - pad - last.bottom), cut: [...s.querySelectorAll('.r[data-d] .t')].filter(t => t.scrollHeight > t.clientHeight + 1).length,
        fill: (() => { const D = s.querySelector('.days'), R = s.querySelectorAll('.days .r[data-d]'); return D && R.length ? Math.round(D.getBoundingClientRect().bottom - R[R.length - 1].getBoundingClientRect().bottom) : 99; })(),
        wk: [...s.querySelectorAll('.days .s')].map(x => x.textContent), rule: /열흘 모두 3점 이상이면 「수료」/.test(s.textContent), law: /요건 충족 시/.test(s.textContent) && /심사 결과에 따릅니다/.test(s.textContent) }; });
    const EXD = await pq.evaluate(() => typeof EX_DAYS === 'undefined' ? [] : EX_DAYS.map(d => d.k));
    is(!!bk && bk.d.join() === EXD.join() && EXD.length === 10 && bk.box === 40 && bk.ok === 20 && bk.pass === 10, '(판 X1140) 뒷면 — 전문가 2주 열흘이 EX_DAYS 그대로 · 날마다 1~4 칸(3 · 4 = 완료 칸) · 통과 기준 ← ' + (bk && bk.d.join(',')));
    is(!!bk && bk.wk.length === 2 && /1주차.*보장 전문가/.test(bk.wk[0]) && /2주차.*재무 전문가/.test(bk.wk[1]) && bk.rule && bk.law, '(판 X1140) 뒷면 — 주차 이름(EX_WK) · 수료 기준 · 세금 · 심사 문구');
    is(!!bk && Math.abs(bk.w - 794) <= 2 && Math.abs(bk.h - 1123) <= 2 && bk.sh <= bk.h && bk.gap >= 0 && bk.gap <= 6 && bk.fill >= 0 && bk.fill <= 3 && bk.cut === 0, '(판 X1140) 뒷면도 A4 · 넘치지 않고 꽉 참(열흘 줄이 표 바닥까지) · 글이 안 잘림 ← ' + (bk && bk.w + '×' + bk.h + ' · 남은 ' + bk.gap + 'px · 표 바닥 ' + bk.fill + 'px · 잘림 ' + bk.cut));
    await pq.emulateMedia({ media: 'print' });
    const pgs = async () => ((await pq.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true })).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    const pgN = await pgs();
    await pq.evaluate(() => document.body.setAttribute('data-only', '1')); const pg1 = await pgs();
    await pq.evaluate(() => document.body.setAttribute('data-only', '2')); const pg2 = await pgs();
    await pq.evaluate(() => document.body.removeAttribute('data-only'));
    is(pgN === 2 && pg1 === 1 && pg2 === 1, '인쇄하면 앞 · 뒤 딱 두 쪽 · 「앞면만」 · 「뒷면만」 은 한 쪽씩 ← ' + pgN + ' · ' + pg1 + ' · ' + pg2 + '쪽');
    is(!a4Err.length, '수기 채점표 오류 없음 ' + a4Err.join(' | '));
    is(await p.evaluate(() => { SN.view = 'sheet'; render(); const a = document.getElementById('a4Link'); return !!a && /^sinip-a4\.html(\?who=)?/.test(a.getAttribute('href')); }), '채점표 아래에 「📝 수기 채점표 A4」 — 그 교육생 머리 칸을 채워 엶');
    console.log('\n[14] 📒 노션 원본 펼침 — 과제마다 노션 대목이 원문 링크와 함께 (판 X849)');
    /* 사장님 말씀 2026-12-12 「노션에 아주 자세하게 내용들이 있어서 이걸 다 펼쳐서, 교육 자료에 맞게 모두 분배해서 만들어」 */
    {
      const nb = {}; vm.createContext(nb); vm.runInContext(rd('app/sinip-notion.js'), nb);
      const NN = vm.runInContext('SN_NOTION', nb), MAT = vm.runInContext('SN_MAT', box), keys = Object.keys(NN).map(Number);
      is(keys.length === 44 && keys.every(k => k >= 1 && k <= 44), '노션 자료가 44과제 자리를 다 갖는다 ← ' + keys.length);
      const filled = keys.filter(k => (NN[k].blocks || []).length), blocks = filled.reduce((a, k) => a + NN[k].blocks.length, 0);
      is(filled.length >= 40 && blocks >= 150, '40과제 넘게 · 150덩이 넘게 펼쳤다 ← ' + filled.length + '과제 · ' + blocks + '덩이');
      const unwired = filled.filter(k => !(MAT[k] || []).some(m => m.u === 'sinip-notion.html#t' + k));
      is(!unwired.length, '노션 덩이가 있는 과제는 자료 목록에서 그 쪽으로 간다 ← 빠짐 ' + unwired.join(','));
      const wrongWire = keys.filter(k => !(NN[k].blocks || []).length && (MAT[k] || []).some(m => /sinip-notion/.test(m.u || '')));
      is(!wrongWire.length, '노션에 없는 과제를 있는 것처럼 걸지 않았다(1번) ← ' + wrongWire.join(','));
      const all = JSON.stringify(NN), urls = [].concat(...filled.map(k => NN[k].blocks.map(x => x.url)));
      is(urls.every(u => /^https:\/\/app\.notion\.com\/p\/[0-9a-f]{32}$/.test(u)), '덩이마다 노션 원문 주소가 붙었다(지어 낸 주소 없음)');
      is(!/01[016789][-\s.]?\d{3,4}[-\s.]?\d{4}|\d{2,3}-\d{3,4}-\d{4}|[\w.+-]+@[\w-]+\.[a-z]/i.test(all) && !/윤시현/.test(all), '전화번호 · 메일 · 직원 실명 없음(3번)');
      const taxBad = [].concat(...filled.map(k => [].concat(...NN[k].blocks.map(x => (x.pts || []).concat(...(x.tbl || []))), NN[k].say || [])))
        .filter(t => /비과세|세액공제/.test(t) && !/요건 충족 시/.test(t));
      is(!taxBad.length, '비과세 · 세액공제를 말한 줄은 모두 「요건 충족 시」 를 단다(2번) ← ' + taxBad.slice(0, 2).join(' | '));
      const pn = await b.newPage({ viewport: { width: 390, height: 844 } }); const nErr = []; pn.on('pageerror', e => nErr.push(e.message));
      await pn.goto('http://127.0.0.1:' + PORT + '/app/sinip-notion.html'); await pn.waitForTimeout(400);
      is(await pn.evaluate(() => document.querySelectorAll('.toc li').length) === 44, '차례에 44과제가 다 선다');
      let sw = 0, shown = [], noneOk = true;
      for (const k of keys) {
        await pn.goto('http://127.0.0.1:' + PORT + '/app/sinip-notion.html#t' + k); await pn.waitForTimeout(25);
        const r = await pn.evaluate(() => ({ sw: document.documentElement.scrollWidth, blk: document.querySelectorAll('.blk a[href^="https://app.notion.com/"]').length, none: !!document.querySelector('[data-none]') }));
        sw = Math.max(sw, r.sw); if (r.blk) shown.push(k);
        if (!(NN[k].blocks || []).length && !r.none) noneOk = false;
      }
      is(shown.length === filled.length, '덩이가 있는 과제마다 화면에 노션 원문 링크가 선다 ← ' + shown.length + '/' + filled.length);
      is(noneOk, '노션에 없는 과제는 「찾지 못했습니다」 로 비워 둔다(지어 넣지 않음)');
      is(sw <= 390, '폰(390px)에서 44장 어디도 가로로 안 넘친다 ← ' + sw + 'px');
      is(!nErr.length, '노션 펼침 오류 없음 ' + nErr.join(' | '));
    }
    console.log('\n[15] 📚 본부 교육자료 펼침 — 과제마다 문서 · 쪽을 붙여 원문 그대로 · 5세대 실손 (판 X853) · 계빵세 (판 X864)');
    /* 사장님 말씀 2026-12-12 「실손의료비 5세대가 빠져있어 이거 참조하고, 자료를 넣을게 많아 더 넣을게」 · 「마지막 자료 넣었어」 */
    {
      const eb = {}; vm.createContext(eb); vm.runInContext(rd('app/sinip-edu.js'), eb);
      const E = vm.runInContext('SN_EDU', eb), MAT = vm.runInContext('SN_MAT', box), ek = Object.keys(E.t).map(Number).filter(k => (E.t[k] || []).length);
      const eb2 = [].concat(...ek.map(k => E.t[k]));
      is(ek.length >= 20 && eb2.length >= 200, '20과제 넘게 · 200덩이 넘게 담았다 ← ' + ek.length + '과제 · ' + eb2.length + '덩이');
      is(ek.every(k => k >= 1 && k <= 44), '과제 번호가 1~44 안에 있다');
      is(eb2.every(x => E.docs[x.d] && E.docs[x.d].t && x.pg && x.sec), '덩이마다 문서 이름 · 쪽 · 대목 제목이 붙었다(출처 없는 덩이 없음)');
      const all = JSON.stringify(E);
      is(!/01[016789][-\s.]?\d{3,4}[-\s.]?\d{4}|\d{2,3}-\d{3,4}-\d{4}|[\w.+-]+@[\w-]+\.[a-z]/i.test(all) && !/윤시현|전태수|전 태 수|블루채널|금융프라자/.test(all), '전화번호 · 메일 · 직원 실명 · 지점 이름 없음(3번)');
      const taxBad = [].concat(...eb2.map(x => (x.pts || []).concat(...(x.tbl || [])))).filter(t => /비과세|세액공제/.test(t) && !/요건 충족 시/.test(t));
      is(!taxBad.length, '비과세 · 세액공제를 말한 줄은 모두 「요건 충족 시」 를 단다(2번) ← ' + taxBad.slice(0, 2).join(' | '));
      const g5 = (E.t[24] || [])[0], d5 = g5 && E.docs[g5.d];
      is(!!g5 && /5세대/.test(g5.sec + (d5 ? d5.t : '')) && (g5.tbl || []).length > 1, '과제 24 실손의 맨 앞이 5세대 실손 표다');
      /* 🍞 계빵세 (판 X864 · 사장님 말씀 2026-12-13 「자 여기 계빵세」) — 과제 12 의 「자기소개 · 계빵세 · 니즈환기」 */
      const gi = E.docs.findIndex(d => /^계빵세/.test(d.t)), g12 = (E.t[12] || []).filter(x => x.d === gi);
      is(gi >= 0 && g12.length >= 2 && g12.some(x => /초회/.test(x.sec)), '과제 12 에 계빵세 「초회상담 공식」 이 선다 ← ' + g12.length + '덩이');
      is([11, 43].every(k => (E.t[k] || []).some(x => x.d === gi)), '계빵세가 11 자기소개 · 43 활동 기록(30 POINT) 에도 간다');
      const gTxt = JSON.stringify([].concat(...Object.values(E.t)).filter(x => x.d === gi));
      /* 슬라이드에 찍힌 이름은 이 자에도 적지 않습니다 — 2~3글자 낱말의 지문(sha256 앞 12자리)으로만 견줍니다(3번) */
      const NAMEH = ["7f1bb29d16ac", "5bc64e2563d9", "9b09799b9c84", "59676c43adf2", "9f5cf5be8ab8", "0f6e49f000b2", "bbcdb98374cb", "6782eec499f9", "e81d0945af3b", "eb1d436c8edf"];
      const hit = (gTxt.match(/[가-힣]{2,3}/g) || []).filter(w => NAMEH.indexOf(require('crypto').createHash('sha256').update(w).digest('hex').slice(0, 12)) >= 0);
      is(!hit.length && !/010-?\d{3,4}-?\d{4}/.test(gTxt), '계빵세 슬라이드에 찍힌 강사 · 고객 실명 · 전화번호를 옮기지 않았다(3번) ← ' + hit.length + '곳');
      is(!vm.runInContext('SN_NEED', box).some(x => /계빵세/.test(x.t)), '요청 목록에서 「계빵세 뜻」 이 내려갔다(받았으니)');
      const unwired = ek.filter(k => !(MAT[k] || []).some(m => m.u === 'sinip-notion.html#t' + k));
      is(!unwired.length, '교육자료가 있는 과제는 자료 목록에서 그 쪽으로 간다 ← 빠짐 ' + unwired.join(','));
      const pe = await b.newPage({ viewport: { width: 390, height: 844 } }); const eErr = []; pe.on('pageerror', e => eErr.push(e.message));
      let sw = 0, okN = 0;
      for (const k of ek) {
        await pe.goto('http://127.0.0.1:' + PORT + '/app/sinip-notion.html#t' + k); await pe.waitForTimeout(25);
        const r = await pe.evaluate(() => ({ sw: document.documentElement.scrollWidth, n: document.querySelectorAll('.blk[data-edu]').length, none: !!document.querySelector('[data-none]') }));
        sw = Math.max(sw, r.sw); if (r.n === E.t[k].length && !r.none) okN++;
      }
      is(okN === ek.length, '교육자료가 있는 과제마다 그 덩이가 빠짐없이 선다 ← ' + okN + '/' + ek.length);
      is(sw <= 390, '폰(390px)에서 교육자료 장도 가로로 안 넘친다 ← ' + sw + 'px');
      is(!eErr.length, '교육자료 펼침 오류 없음 ' + eErr.join(' | '));
    }

    console.log('\n[18] 👥 한눈에 — 관리자가 교육생 여럿을 한 표로 (판 X958)');
    {
      is((RA => /snJudge\(/.test(RA) && /snStageNow\(/.test(RA) && !/isDone\(|scoreOf\(/.test(RA))(PG.slice(PG.indexOf('function renderAll'), PG.indexOf('function tabBtn'))),
        '판정 · 지금 단계는 snJudge · snStageNow 한 곳을 부른다 — 한눈에 표가 다시 세지 않는다(5번)');
      const T = o => { const t = {}; for (const [n, s] of o) t[n] = { s, d: s >= 3 ? '2026-12-01' : '' }; return t; };
      const all = s => Array.from({ length: 44 }, (_, i) => [i + 1, s]);
      const COMP = D.C, comp = v => { const o = {}; COMP.forEach(k => { o[k] = { a: 2, b: v }; }); return o; };
      const d = new Date(); d.setDate(d.getDate() - 45); const old = d.toISOString().slice(0, 10);
      const L = { list: {
        '홍길동': { name: '홍길동', start: old, mgr: '홍판서', task: T(all(3).slice(0, 30).concat([[31, 2], [32, 1], [33, 2]])), comp: {}, law: '', week: {}, mon: {}, fol: {}, at: 0 },
        '홍길순': { name: '홍길순', start: '', mgr: '홍판서', task: T(all(4)), comp: comp(3), law: '적합', week: {}, mon: {}, fol: {}, at: 0 },
        '임꺽정': { name: '임꺽정', start: '', mgr: '', task: T(all(3).slice(0, 8).concat([[9, 2], [10, 1]])), comp: {}, law: '', week: {}, mon: {}, fol: {}, at: 0 } }, cur: '홍길동' };
      for (const w of [1100, 390]) {
        const pq = await b.newPage({ viewport: { width: w, height: 844 } }); const qe = []; pq.on('pageerror', e => qe.push(e.message));
        await pq.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
        await pq.addInitScript(l => { localStorage.setItem('apex_sinip_v1', JSON.stringify(l)); }, L);
        await pq.goto('http://127.0.0.1:' + PORT + '/app/sinip.html'); await pq.waitForTimeout(150);
        await pq.click('[data-view="all"]'); await pq.waitForTimeout(150);
        const A = await pq.evaluate(() => {
          const rows = [...document.querySelectorAll('#xlAll tr[data-allrow]')];
          return { order: rows.map(r => r.dataset.allrow),
            same: rows.every(r => { const j = snJudge(SN.list[r.dataset.allrow]); return +r.querySelector('[data-alldone]').dataset.alldone === j.done && r.querySelector('td.jd b').textContent === j.text; }),
            txt: rows.map(r => r.innerText.replace(/\s+/g, ' ')), sum: (document.querySelector('[data-allsum]') || {}).innerText || '', sw: document.documentElement.scrollWidth };
        });
        is(A.order.join(',') === '홍길동,임꺽정,홍길순', w + 'px — 세 분이 다 서고, 4주 지난 미통과 → 미통과 → 통과 차례 ← ' + A.order.join(','));
        is(A.same, w + 'px — 줄마다 완료 수 · 판정이 그 교육생 채점표의 판정(snJudge)과 같다');
        is(/교육생 3명/.test(A.sum) && /통과 1/.test(A.sum) && /보완교육·재평가 2/.test(A.sum) && /4주 지났는데 아직 1/.test(A.sum), w + 'px — 머리 줄 셈 ← ' + A.sum.replace(/\s+/g, ' '));
        if (w > 700) {
          is(/31번 · 32번 · 33번/.test(A.txt[0]) && /4주 지남/.test(A.txt[0]) && /9번 · 10번/.test(A.txt[1]), '「다시 볼 과제」 = 2점 이하 과제 · 4주 지난 분 표시');
          is(!/주째/.test(A.txt[1]) && /주째/.test(A.txt[0]), '입사일이 없으면 주차를 지어 적지 않는다(1번) ← ' + A.txt[1].slice(0, 60));
        } else {
          is(A.sw <= 390, '폰(390px)에서 한눈에 표가 가로로 안 넘친다 ← ' + A.sw + 'px');
          is(!/주째/.test(A.txt[1]) && /주째/.test(A.txt[0]), '폰에서도 입사일이 없으면 주차를 지어 적지 않는다(1번) ← ' + A.txt[1].slice(0, 40));
        }
        await pq.click('[data-pick="임꺽정"]'); await pq.waitForTimeout(120);
        const P2 = await pq.evaluate(() => SN.curName + '|' + SN.view + '|' + document.querySelectorAll('#xlTask tr[data-row]').length);
        is(P2 === '임꺽정|sheet|44', w + 'px — 이름을 누르면 그 교육생 채점표로 ← ' + P2);
        is(!qe.length, w + 'px — 오류 없음 ' + qe.join(' | '));
        await pq.close();
      }
    }
  } finally { await b.close(); srv.close(); }
  fin2();
})().catch(e => { console.error(e); process.exit(1); });
function fin2() { console.log(bad ? '\n✗ 정착 4주 교과서 — 고칠 자리 ' + bad + '곳' : '\n✓ 정착 4주 교과서 — 모두 통과'); process.exit(bad ? 1 : 0); }

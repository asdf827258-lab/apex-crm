/* 💼 <b>돈의 전문가 상담</b> — 「재무&보장 상담자료」 맨 앞 단추가 합본 51장을 제 덮개로 여나 ·
   KB 보장분석 덱과 그 저장 · 계산기 연결은 그대로인가.

   판 X677 · 사장님 말씀 2026-12-02 「자 이걸 이제 삽입해줘」
   (돈의 전문가 한 세트 합본 → CRM 재무&보장 상담자료 칸 · 합본 58장)

   ★ 몸(app/재무설계/돈의전문가_한세트합본.html)은 이 저장소에서 만들지 않습니다.
     사장님 PC 의 코드\재무상담PPT\build.py 가 뽑은 것을 그대로 옮겨 놓습니다.
   ★ KB 덱의 틀(#fpDeckFrame)은 💾 저장 · 🧮 계산기 자동 전달 · 이어서 가 물고 있습니다.
     그 주소(FP_DECK_URL)를 합본으로 바꾸면 셋이 조용히 깨집니다 — [2] 가 지킵니다.

   ── 보는 것 ─────────────────────────────────────────────────
     [1] 덮개 — 맨 앞 단추 · fp-one.js 를 부름 · 덮개 이름이 OS_FULL_MODES 에 · ESC · 주소가 실제 파일
     [2] KB 덱 그대로 — FP_DECK_URL 이 KB 덱 · KB 덱 단추가 남음 · 「저장한 상담」 카드가 남음
     [3] 쪽 — noindex(설계사 대본에 소식지 숫자 주의 줄이 있음) · 51장 · 서버로 보내는 요청 없음
   브라우저를 안 띄웁니다 — 몇 초면 끝납니다.                                   */
const fs = require('fs'), path = require('path');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const sec = (t) => console.log('\n' + t);

const SRC = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const JSP = path.join(ROOT, 'app/fp-one.js');
const JS = fs.existsSync(JSP) ? fs.readFileSync(JSP, 'utf8') : '';

console.log('💼 돈의 전문가 상담 (판 X677)');

sec('[1] 맨 앞 단추가 합본을 제 덮개로 연다');
const fd = SRC.slice(SRC.indexOf('function renderFpDeck(){'), SRC.indexOf('function osFpDeckAfterRender('));
is(fd.length > 100, 'renderFpDeck 를 찾았다');
is(/<div class="btn-row"><button class="btn btn-primary[^"]*" onclick="fpOneOpen\(\)">(<b>1차<\/b>)?💼 돈의 전문가 상담 열기<\/button>/.test(fd), '첫 단추(파란 단추)가 <b>💼 돈의 전문가 상담 열기</b>다');
is(/<script src="fp-one\.js\?v=[^"]+"><\/script>/.test(SRC), 'index.html 이 fp-one.js 를 부른다');
is(JS.length > 0, 'app/fp-one.js 가 있다');
is(/var OS_FULL_MODES=\[[^\]]*'fpone-mode'/.test(SRC), '덮개 이름(fpone-mode)이 OS_FULL_MODES 에 있다 — 빠지면 다른 화면으로 옮겨도 덮고 있습니다');
is(/osFullMode\('fpone-mode'\)/.test(JS), 'fpOneOpen 이 osFullMode 로 연다');
is(/Escape[\s\S]{0,80}fpone-mode[\s\S]{0,40}exitFpOne\(\)/.test(JS), 'ESC 로 닫힌다');
is(/exitFpOne\(\);go\(\\'home\\'\)">← 워크스페이스/.test(JS), '「← 워크스페이스」 단추가 있다');
const um = JS.match(/var URL='([^']+)'/);
is(!!um && fs.existsSync(path.join(ROOT, 'app', um[1])), '주소가 실제 파일이다 — ' + (um ? 'app/' + um[1] : '(없음)'));
is(!/fpDeckFrame/.test(JS.replace(/\/\*[\s\S]*?\*\//g, '')), 'KB 덱의 틀(#fpDeckFrame)을 건드리지 않는다');

sec('[2] KB 보장분석 덱과 저장 · 계산기 연결은 그대로');
is(/var FP_DECK_URL='상담자료\/KB보장분석\.html';/.test(SRC), 'FP_DECK_URL 은 여전히 KB 덱이다 (💾 저장 · 🧮 자동 전달 · 이어서 가 이 틀을 씁니다)');
is(/onclick="fpDeckOpen\(\)">KB 보장분석 덱<\/button>/.test(fd), '「KB 보장분석 덱」 단추가 남아 있다');
is(/저장한 상담/.test(fd) && /fpRepHtml\(\)/.test(fd), '「저장한 상담」 카드가 남아 있다');

sec('[3] 쪽이 성하다');
const PAGE = um ? path.join(ROOT, 'app', um[1]) : '';
const H = PAGE && fs.existsSync(PAGE) ? fs.readFileSync(PAGE, 'utf8') : '';
is(H.length > 200000, '합본이 있다 (' + Math.round(H.length / 1024) + 'KB)');
is(/<meta name="robots" content="noindex,nofollow">/.test(H), '<b>noindex</b> — 설계사 대본에 소식지 숫자 주의 줄이 들어 있습니다');
const n = (H.match(/\badd\(\{/g) || []).length;
is(n >= 30, '장 만드는 줄 ' + n + '개 (30 밑이면 잘못 옮긴 것 — X699 에서 연금 · 달러를 한 장씩으로 줄여 38개, X721 에서 변액 5장을 2장으로 줄여 35개)');
is(!/\bfetch\(|XMLHttpRequest|supabase/i.test(H), '서버로 보내는 요청이 없다 — 고객 숫자는 그 덱(localStorage) 안에만 남습니다');

sec('[4] 📄 화법 한 장 · 🎓 이해 교육 (판 X686)');
is(/onclick="fpOneOpen\(\\'talk\\'\)">📄 화법 한 장<\/button>/.test(fd), '「📄 화법 한 장」 단추가 있다');
is(/onclick="fpOneOpen\(\\'edu\\'\)">🎓 이해 교육<\/button>/.test(fd), '「🎓 이해 교육」 단추가 있다');
is(/data-k="deck"[\s\S]{0,80}data-k="talk"[\s\S]{0,80}data-k="edu"/.test(JS), '덮개 아래 막대에서 덱 · 화법 · 교육을 오간다');
[['talk', '돈의전문가_상담화법_한장.html', ['꼭 할 말', '고객 말 받기', '외울 숫자', '바꿔 말하기']],
 ['edu', '돈의전문가_이해교육.html', ['왜 이 순서인가', '꼭 알아야 할 개념 9가지', '연습하는 법', '확인 문제']]].forEach(function (x) {
  is(JS.indexOf("'재무설계/" + x[1] + "'") > 0, x[0] + ' 주소가 fp-one.js 에 있다');
  const P = path.join(ROOT, 'app/재무설계', x[1]);
  const T = fs.existsSync(P) ? fs.readFileSync(P, 'utf8') : '';
  is(T.length > 30000, x[1] + ' 이 있다 (' + Math.round(T.length / 1024) + 'KB)');
  is(/<meta name="robots" content="noindex,nofollow">/.test(T) && /data-theme="light"/.test(T), x[1] + ' — noindex · 흰색 고정');
  is(x[2].every(function (w) { return T.indexOf(w) > 0; }), x[1] + ' — 큰 칸(' + x[2].join(' · ') + ')이 다 있다');
  is(!/\bfetch\(|XMLHttpRequest|supabase/i.test(T), x[1] + ' — 서버로 보내는 요청이 없다');
});

sec('[7] 🤝 1차 · 2차 나란히 (판 X1198 · 사장님 말씀 2026-12-25 「돈의길 옆에 1차 2차로 나란히 붙여줘」)');
is(/onclick="fpOneOpen\(\)"><b>1차<\/b>💼 돈의 전문가 상담 열기<\/button>[\s\S]{0,120}onclick="fpOneOpen\(\\'tfa\\'\)"><b>2차<\/b>🤝 TFA 종합재무설계 열기<\/button>/.test(fd), '맨 앞 줄에 「1차 돈의 길」 바로 옆 「2차 TFA」 단추');
is(/onclick="fpOneOpen\(\\'tfaplus\\'\)">💵 TFA 설계사용 25장<\/button>/.test(fd), '「💵 TFA 설계사용 25장」 단추');
const FB = fs.readFileSync(path.join(ROOT, 'app/보험아카데미/finbooks.js'), 'utf8');
[['tfa', 'tfa'], ['tfaplus', 'tfaplus']].forEach(function (x) {
  const m = JS.match(new RegExp(x[0] + ":\\{url:'재무설계\\/([^']+)'[^}]*set:'tfa'"));
  const b = FB.match(new RegExp("k: '" + x[1] + "',\\s*g: '[^']+', f: '([^']+)'"));
  is(!!m && !!b && m[1] === b[1] && fs.existsSync(path.join(ROOT, 'app/재무설계', m[1])),
    x[0] + ' — 덮개 주소와 아카데미 선반 주소가 같은 실제 파일 (' + (m ? m[1] : '없음') + ' · ' + (b ? b[1] : '없음') + ')');
});
is(/data-k="tfa"[\s\S]{0,120}data-k="tfaplus"/.test(JS) && /data-x="tfa"/.test(JS) && /data-x="deck"/.test(JS), '덮개 막대 — 고객용 · 설계사용 탭과 1차 ↔ 2차 단추');

sec('[5] 맨 위 설명글 — osPage 가 이스케이프해 찍으므로 태그를 넣으면 글자로 보입니다 (판 X687)');
{
  const a = SRC.indexOf("return osPage('재무','재무&보장 상담자료',");
  const desc = a < 0 ? '' : SRC.slice(a, SRC.indexOf(',h);', a));
  is(desc.length > 40, '설명글 자리를 찾았다');
  is(!/<\/?[a-z]/i.test(desc), '설명글에 <b> 같은 태그가 없다');
}
sec('[6] 연금 한 장 · 변액 한 장 · 달러 한 장 (판 X688 · X699 · X721) — 연금 9장 · 변액 5장 · 달러 4장을 줄여서');
['모으기 · 노후의 빈칸', '모으기 · 연금 한 장', '굴리기 · 변액 한 장', '굴리기 · 바닥 보증과 비용', '달러 · 한 장'].forEach(function (k) {
  is(H.indexOf("kicker:'" + k + "'") > 0, '합본에 「' + k + '」 장이 있다');
});
['모으기 · 세금 네 겹', '모으기 · 나눠 담기', '달러가 필요한 이유 ②', '굴리기 · 왜 변액인가', '굴리기 · GMDB 최저사망보증', '굴리기 · 보증에는 비용이 듭니다'].forEach(function (k) {
  is(H.indexOf("kicker:'" + k + "'") < 0, '한 장으로 합친 옛 장 「' + k + '」이 다시 늘지 않았다 — 사장님 말씀 「쓸데없이 많다」');
});
is(/0\.0719\+0\.009448/.test(H), '건보료율이 2026 값(건강 7.19% + 장기요양 0.9448%)이다 — 해가 바뀌면 덱 one.js HBALL 과 출처 줄을 같이 고칩니다');
is(/월 150만원 이하/.test(H) && /10년 이상 유지/.test(H), '비과세 요건(월 150만원 · 5년 · 10년)이 연금 한 장에 있다');
is(/연금저축이 나쁜 게 아니에요/.test(H) && /연 900만원까지/.test(H), '연금저축을 깎아내리지 않는 문장(900만원까지는 먼저)이 화면에 있다');
is(/16\.5% 분리과세 중 선택/.test(H), '1,500만원 넘으면 「종합과세 또는 16.5% 분리과세 중 선택」이라고 출처 줄에 있다');
is(/공제받지 않은 납입금은 받을 때 세금 계산에서 빠짐/.test(H), '900만원 넘게 넣은 원금은 받을 때 세금에서 빠진다고 출처 줄에 있다(과장 방지)');
is(/떨어질 때도 있어요/.test(H) && /2009년 1,574원 → 2020년 1,286원/.test(H), '달러 한 장에 환율이 내려간 예(2009 → 2020)가 있다');
is(/2009\.3\.9 677/.test(H) && /과거가 앞날을 보장하지/.test(H), '변액 한 장의 S&P500 예에 「떨어진 적도 있다」 숫자와 「과거가 앞날을 보장하지 않음」이 같이 있다 (X721)');
is(/원금 보장 아님/.test(H) && /사업비/.test(H), '변액 한 장 아래에 「원금 보장 아님 · 사업비」가 있다 — 좋은 말만 남기지 않기');

console.log('\n' + (bad ? '✗ ' + bad + '곳 어긋남' : '✓ 모두 맞음'));
process.exit(bad ? 1 : 0);

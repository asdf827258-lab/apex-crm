/* 쌍둥이 점검 — <b>같은 것이 두 곳에 있지 않은가.</b>

   이번에 난 버그를 원인별로 세어 보니 가장 많았던 것이 이것이었다.

     · 넘기는 표가 FP_MAP·TOFIN_MAP <b>두 벌</b>이라 한쪽에만 생활비가 있었다
     · 발표 트랙을 삼항 사슬로 나열하다 <b>쿠폰 트랙만 빠뜨렸다</b>
     · 칸 모양 CSS 를 <b>한 화면에서만</b> 입혀 다른 화면이 벌거벗었다
     · className 을 통째로 갈아 끼워 <b>어디에 서 있는지를 잊었다</b>

   전부 「한 곳을 고쳤는데 다른 곳이 남아 있는」 모양이다. 사람이 눈으로
   찾을 수 없다 — app/index.html 한 파일이 4만 5천 줄, 함수가 2,900개다.

   그래서 기계가 본다. 브라우저를 안 띄우고 글자만 읽으므로 몇 초면 끝난다.

   ※ 규칙을 넓게 잡으면 헛것을 잡고, 헛것을 잡으면 사람이 점검을 안 믿는다.
     그래서 <b>확실한 것만</b> 잡는다. 예외는 코드에 한 줄 적어 빠져나간다.  */
const fs = require('fs'), path = require('path');

const FILES = ['app/index.html', 'app/finance.html', 'app/상담자료/통합상담_APEX.html'];
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const lineOf = (src, idx) => src.slice(0, idx).split('\n').length;

function read(f) {
  const p = path.join(process.cwd(), f);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null;
}

/* ── ① 매핑 표가 두 벌인가 ──────────────────────────────────────
   [['a','b'],['c','d']] 꼴 표에서 <b>첫 칸</b>만 모아 견준다. 두 표가
   키를 대부분 공유하면 같은 일을 하는 표가 둘이라는 뜻이다.          */
function mapTables(src) {
  const out = [];
  const re = /(?:var|const|let)\s+([A-Za-z_$][\w$]*)\s*=\s*\[\s*(\[[\s\S]{20,4000}?)\]\s*;/g;
  let m;
  while ((m = re.exec(src))) {
    const keys = (m[2].match(/\[\s*'([^']{2,40})'/g) || [])
      .map(x => x.replace(/^\[\s*'/, ''));
    if (keys.length >= 5) out.push({ name: m[1], keys: keys, at: lineOf(src, m.index) });
  }
  return out;
}
function overlap(a, b) {
  const S = new Set(b);
  let n = 0;
  a.forEach(k => { if (S.has(k)) n++; });
  return n / Math.max(1, Math.min(a.length, b.length));
}

/* ── ② 탭·트랙을 삼항 사슬로 나열했는가 ────────────────────────
   a==='x'?'1':a==='y'?'2':a==='z'?'3':'0' — 하나가 늘 때마다 여기를
   고쳐야 하고, 그래서 언젠가 하나를 빠뜨린다. 표로 바꾸면 빠뜨릴
   자리가 없어진다.                                                */
function ternChains(src) {
  const out = [];
  const re = /([A-Za-z_$][\w$.]*)\s*===?\s*'[^']{1,24}'\s*\?([^;{}]{0,80}?):\s*\1\s*===?\s*'[^']{1,24}'\s*\?([^;{}]{0,80}?):\s*\1\s*===?\s*'[^']{1,24}'\s*\?/g;
  let m;
  while ((m = re.exec(src))) {
    /* <b>글자 고르기</b>와 <b>일 시키기</b>를 갈라야 한다.
         c==='change'?'계약 변경':…   → 이름표를 고르는 것. 빠뜨려도 글자만 빈다.
         k==='d'?window.__apexD:…     → <b>무엇을 실행할지</b> 고르는 것.
                                        하나 빠뜨리면 그 트랙이 통째로 안 돈다.
       뒤쪽만 잡는다. 앞쪽까지 잡으면 헛것이 열 개씩 나오고, 그러면
       사람이 이 점검을 안 믿게 된다 — 그게 제일 나쁘다.            */
    /* 갈래마다 <b>따옴표로 시작하면</b> 이름표를 고르는 것이다.
       ('양호' · '점검' 같은 것 — 빠뜨려도 글자만 빈다)
       이름이나 호출로 시작하면 <b>무엇을 실행할지</b> 고르는 것이고,
       하나 빠뜨리면 그 트랙이 통째로 안 돈다. 뒤쪽만 잡는다.        */
    const arm = a => String(a || '').trim();
    /* 갈래가 <b>글자나 숫자</b>면 값을 고르는 것이다 ('양호' · 3).
       빠뜨려도 그 칸의 값만 빈다.
       갈래가 <b>이름이나 호출</b>이면 무엇을 실행할지 고르는 것이고,
       하나 빠뜨리면 그 트랙이 통째로 안 돈다 — 뒤쪽만 잡는다.       */
    const isLookup = [m[2], m[3]].every(a => /^(['"]|[0-9])/.test(arm(a)));
    if (isLookup) continue;
    out.push({ v: m[1], at: lineOf(src, m.index), txt: m[0].replace(/\s+/g, ' ').slice(0, 80) });
  }
  return out;
}

/* ── ③ 대소문자만 다른 이름 ────────────────────────────────────
   renderRealestate 와 renderRealEstate — 사람 눈에는 같아 보이는데
   기계에는 남남이다. 「없는 함수」 오류의 절반이 이것이다.          */
function caseTwins(src) {
  const names = new Set(), low = {}, out = [];
  const re = /function\s+([A-Za-z_$][\w$]*)\s*\(/g;
  let m;
  while ((m = re.exec(src))) names.add(m[1]);
  names.forEach(n => {
    /* 한두 글자 이름(p, P, $)은 그때그때 쓰는 지역 도우미라 겹쳐도 사고가
       안 난다. 사고가 나는 건 renderRealestate / renderRealEstate 처럼
       <b>사람 눈에 같아 보이는 긴 이름</b>이다. 거기만 잡는다. */
    if (n.length < 4) return;
    const k = n.toLowerCase();
    (low[k] = low[k] || []).push(n);
  });
  for (const k in low) if (low[k].length > 1) out.push(low[k]);
  return out;
}

/* ── ④ 돈 단위 규약 ────────────────────────────────────────────
   이번에 월 50만원이 <b>50억</b>으로 찍힌 원인이다. 함수는 만원을
   받는데 원 단위 값을 넣었다. 이름이 단위를 말해 주지 않으니 아무도
   모른다. 그래서 규약을 정하고 기계가 지킨다.

     이름이 …Won  으로 끝나면  → <b>만원</b>을 받는다
     이름이 …WonR 로 끝나면    → <b>원</b>을 받는다
     변수 이름에 won/Won 이 들어가면 → 그 변수는 <b>원</b>을 담는다

   그러므로 xxxWon(yyyWon) 은 거의 언제나 만 배 오류다.
   정말 맞는 경우에는 그 줄에 「원단위OK」 라고 적어 빠져나간다.      */
function unitMix(src) {
  const out = [];
  const re = /\b([A-Za-z_$][\w$]*Won)\s*\(\s*([A-Za-z_$][\w$]*)\s*[,)]/g;
  let m;
  while ((m = re.exec(src))) {
    const fn = m[1], arg = m[2];
    if (/WonR$/.test(fn)) continue;
    if (!/won$/i.test(arg)) continue;
    const line = src.slice(src.lastIndexOf('\n', m.index) + 1,
                           src.indexOf('\n', m.index));
    if (/원단위OK/.test(line)) continue;
    out.push({ at: lineOf(src, m.index), fn: fn, arg: arg, line: line.trim().slice(0, 90) });
  }
  return out;
}

/* ── ⑤ 화면마다 옷을 입혔는가 ──────────────────────────────────
   xxxCss() 가 넣어 주는 클래스를 쓰면서 그 함수를 안 부르면, 그 화면
   에서만 칸이 벌거벗은 채로 선다. 상담카드가 그랬다.                */
function cssMissing(src) {
  const out = [], injectors = [];
  const re = /function\s+([A-Za-z_$][\w$]*Css)\s*\(\)\s*\{([\s\S]{0,6000}?)\n\}/g;
  let m;
  while ((m = re.exec(re.lastIndex !== undefined ? src : src))) {
    const pre = (m[2].match(/'\.([a-z][a-z0-9]*)-/i) || [])[1];
    if (pre) injectors.push({ fn: m[1], pre: pre });
  }
  injectors.forEach(inj => {
    /* 그 접두사를 그리는 함수들 */
    const fr = /function\s+([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*\{([\s\S]{0,20000}?)\n\}/g;
    let f;
    while ((f = fr.exec(src))) {
      const body = f[2];
      if (f[1] === inj.fn) continue;
      if (body.indexOf('class="' + inj.pre + '-') < 0) continue;
      /* 그 함수 자신이 부르거나, 그 함수를 부르는 쪽이 부르면 된다 —
         여기서는 <b>같은 파일 어딘가에서 부르는지</b> 만 본다. 안 부르면
         어느 화면에서도 옷이 안 입혀진다는 뜻이라 확실한 고장이다. */
      if (src.indexOf(inj.fn + '()') < 0) out.push({ fn: f[1], css: inj.fn, pre: inj.pre });
      break;
    }
  });
  return out;
}

/* ── ⑥ 선언 없이 쓰는 전역 이름 ────────────────────────────────
   이번에 <b>NF_SITE_FALLBACK 선언 한 줄이 통째로 사라졌다.</b> 고치는
   중에 치환 앵커가 어긋나 옆줄을 먹은 것이다. 문법은 멀쩡했고, 화면
   점검 63개도 통과했다 — 그 함수를 부르는 화면 하나를 열기 전까지는
   아무도 몰랐다. CI 가 12분 뒤에야 잡아 줬다.

   조용히 사라지는 것이 제일 위험하다.

   ※ 처음엔 대문자 이름을 정규식으로 훑었다가 <b>색상 코드(D1D5DB)와
     카드 태그(TOTAL)까지 잡아</b> 헛것이 백 개씩 나왔다. 그런 알람은
     아무도 안 믿는다. 그래서 <b>진짜 파서</b>(eslint no-undef)로 바꿨다 —
     따옴표 안인지 코드인지, 어느 범위에서 선언됐는지를 파서가 안다.  */
var Linter = null;
try { Linter = require('eslint').Linter; } catch (e) { Linter = null; }

/* 브라우저·표준이 들고 있는 이름. 여기 없어서 걸리면 <b>여기에 적는다</b> —
   한 번 적으면 끝이고, 적는 순간 「이건 밖에서 온 것」이라는 기록이 된다. */
var BROWSER = ('window document location navigator history screen console alert confirm prompt ' +
  'setTimeout clearTimeout setInterval clearInterval requestAnimationFrame cancelAnimationFrame ' +
  'fetch Headers Request Response FormData URL URLSearchParams Blob File FileReader ' +
  'localStorage sessionStorage indexedDB caches crypto performance ' +
  'Event CustomEvent MouseEvent KeyboardEvent MessageEvent PopStateEvent ErrorEvent ' +
  'Element HTMLElement HTMLCanvasElement HTMLImageElement Image Audio Option Node NodeList ' +
  'DOMParser XMLSerializer XMLHttpRequest MutationObserver IntersectionObserver ResizeObserver ' +
  'Math JSON Date RegExp Object Array String Number Boolean Function Symbol BigInt ' +
  'Promise Map Set WeakMap WeakSet Proxy Reflect Error TypeError RangeError SyntaxError ' +
  'parseInt parseFloat isNaN isFinite encodeURIComponent decodeURIComponent encodeURI decodeURI ' +
  'NaN Infinity undefined globalThis self top parent frames escape unescape btoa atob structuredClone ' +
  'AbortController TextEncoder TextDecoder Intl getComputedStyle matchMedia print open close scrollTo ' +
  /* 📁 엑셀(.xlsx)은 zip 묶음이라 지퍼를 직접 엽니다 — 바깥 셈틀을 안 들여오려고
     브라우저가 이미 가진 것만 씁니다 (판 X135 · CLAUDE.md 10번) */
  'DecompressionStream CompressionStream ' +
  'Uint8Array Int8Array Uint16Array Int32Array Float32Array Float64Array ArrayBuffer DataView ' +
  'speechSynthesis SpeechSynthesisUtterance webkitSpeechRecognition SpeechRecognition ' +
  'MediaRecorder ClipboardItem Notification BroadcastChannel CSS ' +
  'addEventListener removeEventListener dispatchEvent scrollY scrollX innerWidth innerHeight ' +
  'devicePixelRatio pageXOffset pageYOffset getSelection requestIdleCallback queueMicrotask ' +
  'CanvasRenderingContext2D SVGElement Text Range').split(/\s+/);

/* 밖에서 실려 오는 것 — CDN 스크립트, 옆 파일, 서버가 심어 주는 값.
   <b>여기 적힌 것만</b> 봐주고 나머지는 잡는다.                       */
var EXTERNAL = ['supabase', 'PENSION', 'APEX_REPORT', 'html2canvas', 'PptxGenJS', 'pdfjsLib', 'JSZip',
  'saveAs', 'marked', 'Chart', 'gtag', 'dataLayer', 'APEX_SB', 'APEX_CFG', 'kakao', 'Kakao',
  'TossPayments',
  /* ⚠ 판 X719 — <b>제 갈래가 아닙니다.</b> 다른 세션이 판 X720 에서 넣은 줄
     (index.html 83722: window.CUS_V2 && CUS_V2.baTouch())이 main 에서도 울고 있어
     <b>모두의 CI 가 빨간불</b>이었습니다. 그 줄은 window.CUS_V2 로 먼저 막고
     try/catch 에 싸여 있어 <b>돌리는 데는 탈이 없습니다</b> — 이름이 app/cus-v2.js
     (1023줄 g.CUS_V2 = {…})에서 오는 것일 뿐입니다. index.html 은 그 파일을 싫고
     있습니다(3232줄). <b>이 자가 제 입으로 「밖에서 오는 것이면 EXTERNAL 에
     적으라」 고 했고, 그대로 합니다.</b> 고친 자리는 이 한 줄이 전부입니다. */
  'CUS_V2',
  /* <b>우리가 만든 공용 파일</b>에서 오는 것들. 남의 라이브러리와 섞여 있지만
     뜻이 다릅니다 — 이것은 <b>같은 것을 두 곳에 두지 않으려고</b> 일부러 뺀
     자리입니다 (5번). 두 화면(app/index.html · db-crm.html)이 함께 싣습니다.
       apex-hold.js  손에 자료가 있나 — 「아직」·「없음」·「못 받음」
       apex-next.js  「다음 한 걸음」 칸의 모양 — 말은 화면마다, 모양은 하나
     ※ apex-stage.js 의 APEX_STAGE 는 부르는 쪽이 typeof 로 감싸서 여기 없습니다. */
  'holdReady', 'holdOf', 'holdAll', 'holdSkel', 'holdSay', 'holdCss',
  'holdJong', 'holdEul', 'holdIga', 'holdRo', 'HOLD_VIEW', 'HOLD_RANK',
  'nextCss', 'nextSheet', 'nextSheetHide',
  /* ✨ home-v2.js — 새 「오늘」 화면(판 X502·X505 · 「홈」 갈래). app/index.html 이
     <script src="home-v2.js"> 로 싣고 그 파일 끝에서 g.HOME_V2 = API 로 답니다.
     ⚠ 이 자가 그 파일을 몰라 「선언 없이 쓰는 전역」 으로 울고 있었습니다 —
       <b>진짜 버그가 아닙니다.</b> 쓰는 자리 셋이 전부 window.HOME_V2 && 로
       막혀 있어 파일이 없어도 조용히 지나갑니다. 자가 제 쪽지에 「밖에서
       오는 것이면 EXTERNAL 에 적으라」 고 적어 두었고, 그대로 했습니다.
     ⚠ 제 갈래가 아닙니다(저는 site-saju 를 세우는 중이었습니다). main 이
       빨간 채로 있어 모두의 PR 이 같이 빨개지므로 한 줄만 보탭니다 — 홈
       세션의 코드는 한 글자도 안 건드렸습니다 (11번). */
  'HOME_V2',
  /* 🏷 판 X963 — app/apex-onm.js 가 window.APEX_ONM 으로 답니다(조직 이름 낱말 목록 한 곳). 본체의 자리는 전부 window.APEX_ONM 으로 먼저 막음 */
  'APEX_ONM',
  /* 👥 cus-v2.js — 판 X720 「이어서 연락」 줄(CUS_V2.baTouch). 그 파일 끝에서 g.CUS_V2 로 답니다.
     쓰는 자리가 window.CUS_V2 && 로 막혀 있어 진짜 버그가 아닙니다 — main 이 이것으로 빨간불이었습니다. */
  'CUS_V2',
  /* alm-slots.js — 알람 네 번(시각·문구) 한 벌. 앱은 <script> 로, <b>서버는
     netlify.toml 의 included_files</b> 로 같은 파일을 읽습니다. 시각이나
     문구를 index.html 에 또 적으면 화면과 알람이 다른 말을 합니다 (5번). */
  'ALM_SLOTS', 'almSlotOf', 'almSlotAt',
  /* apex-grow.js — 🌱 성장 로드맵(판 X409). index.html 은 <script src> 로 싣고
     go('edu') 에서 renderGrow()·grAfter() 를 부릅니다. 이 자는 src 스크립트를
     일부러 안 읽으므로(아래 scriptsOf) 여기 적어야 합니다.
     ⚠ 2026-11-13 에 제가 origin/main 을 받아 붙인 뒤 이 둘이 울었습니다 —
       main 의 CI 는 초록이었는데 제 손에서는 빨간불이었습니다. 코드는 멀쩡합니다
       (apex-grow.js 428·437줄에 선언이 있습니다). <b>자에게 알려 주지 않은 것</b>뿐입니다. */
  'renderGrow', 'grAfter'];

function scriptsOf(src) {
  var out = [], re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi, m;
  while ((m = re.exec(src))) {
    var attr = m[1] || '';
    if (/\bsrc\s*=/i.test(attr)) continue;
    if (/type\s*=\s*["'](?!text\/javascript|application\/javascript|module)/i.test(attr)) continue;
    out.push({ code: m[2], at: lineOf(src, m.index) });
  }
  return out;
}
function undeclared(src) {
  if (!Linter) return null;                       /* eslint 이 없으면 이 규칙은 건너뛴다 */
  var blocks = scriptsOf(src);
  if (!blocks.length) return [];
  /* 여러 <script> 가 전역을 나눠 쓰므로 <b>한 덩이로 이어</b> 본다.
     줄 번호는 블록마다 어긋나니, 이름만 보고 파일에서 다시 찾는다. */
  var joined = blocks.map(function (b) { return b.code; }).join('\n;\n');
  var g = {}, m;
  BROWSER.concat(EXTERNAL).forEach(function (k) { g[k] = 'readonly'; });
  /* 이 저장소는 IIFE 안에서 만들고 <b>window.X = …</b> 로 내보내는 자리가 많다.
     그렇게 내놓은 이름은 선언된 것으로 본다. */
  var win = /window\.([A-Za-z_$][\w$]*)\s*=[^=]/g;
  while ((m = win.exec(joined))) g[m[1]] = 'writable';
  /* <b>typeof X</b> 로 감싼 것은 「있으면 쓴다」 는 뜻이다 — 작성자가 없을
     수도 있음을 알고 지킨 자리이므로 잡지 않는다. NF_SITE_FALLBACK 처럼
     <b>지키지 않고 그냥 쓰는</b> 이름만 남는다.                       */
  var tof = /typeof\s+([A-Za-z_$][\w$]*)/g;
  while ((m = tof.exec(joined))) if (!g[m[1]]) g[m[1]] = 'readonly';
  var msgs;
  try {
    msgs = new Linter().verify(joined, {
      languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: g },
      rules: { 'no-undef': 'error' }
    });
  } catch (e) { return null; }
  var seen = {}, out = [];
  msgs.forEach(function (x) {
    var n = (String(x.message).match(/'([^']+)'/) || [])[1];
    if (!n || seen[n]) return;
    if (x.ruleId !== 'no-undef') return;
    seen[n] = 1;
    var at = src.indexOf(n);
    out.push({ n: n, at: at >= 0 ? lineOf(src, at) : 0 });
  });
  return out;
}

console.log('\n[0] 선언 없이 쓰는 전역 이름이 없는가');
if (!Linter) {
  console.log('  · eslint 가 없어 이 규칙은 건너뜁니다 (CI 에는 있습니다)');
} else {
  FILES.forEach(function (f) {
    var src = read(f);
    if (!src) return;
    var U = undeclared(src);
    if (U === null) { console.log('  · ' + f + ' — 읽지 못해 건너뜁니다'); return; }
    is(U.length === 0, '  ' + f +
      (U.length ? ' — ✗ ' + U.map(function (u) { return u.n + '(' + u.at + '줄 근처)'; }).join(' · ') +
        '\n      → 선언이 사라졌거나 이름을 잘못 쓴 것입니다. 밖에서 오는 것이면 ' +
        'check-twins.js 의 EXTERNAL 에 적어 주십시오.'
        : ' — 없음'));
  });
}

console.log('\n[1] 같은 일을 하는 표가 두 벌은 아닌가');
FILES.forEach(f => {
  const src = read(f);
  if (!src) return;
  const T = mapTables(src), pairs = [];
  for (let i = 0; i < T.length; i++)
    for (let j = i + 1; j < T.length; j++) {
      const o = overlap(T[i].keys, T[j].keys);
      if (o >= 0.7) pairs.push(T[i].name + '(' + T[i].at + '줄) ≈ ' + T[j].name +
        '(' + T[j].at + '줄) — 키 ' + Math.round(o * 100) + '% 같음');
    }
  is(pairs.length === 0, '  ' + f + ' — 표 ' + T.length + '개' +
    (pairs.length ? '\n      ✗ ' + pairs.join('\n      ✗ ') : ''));
});

console.log('\n[2] 탭·트랙을 삼항 사슬로 나열하지 않았는가');
FILES.forEach(f => {
  const src = read(f);
  if (!src) return;
  const C = ternChains(src);
  is(C.length === 0, '  ' + f +
    (C.length ? ' — ✗ ' + C.length + '곳\n      ' +
      C.slice(0, 3).map(c => c.at + '줄: ' + c.txt).join('\n      ') +
      '\n      → 표(객체) 하나로 바꾸면 트랙이 늘어도 빠뜨릴 자리가 없습니다'
      : ' — 없음'));
});

console.log('\n[3] 대소문자만 다른 이름이 없는가');
FILES.forEach(f => {
  const src = read(f);
  if (!src) return;
  const C = caseTwins(src);
  is(C.length === 0, '  ' + f +
    (C.length ? ' — ✗ ' + C.map(g => g.join(' / ')).join(' · ') : ' — 없음'));
});

console.log('\n[4] 돈 단위 규약 — …Won 은 만원, …WonR 은 원');
FILES.forEach(f => {
  const src = read(f);
  if (!src) return;
  const U = unitMix(src);
  is(U.length === 0, '  ' + f +
    (U.length ? ' — ✗ ' + U.length + '곳\n      ' +
      U.slice(0, 5).map(u => u.at + '줄: ' + u.fn + '(' + u.arg + ') — ' + u.line).join('\n      ') +
      '\n      → 원 단위면 ' + U[0].fn + 'R 을 쓰거나, 맞다면 그 줄에 「원단위OK」 라고 적으십시오'
      : ' — 없음'));
});

console.log('\n[5] 칸 모양 CSS 를 아무도 안 입히는 화면이 없는가');
FILES.forEach(f => {
  const src = read(f);
  if (!src) return;
  const M = cssMissing(src);
  is(M.length === 0, '  ' + f +
    (M.length ? ' — ✗ ' + M.map(x => x.fn + ' 가 .' + x.pre + '-* 를 쓰는데 ' + x.css + '() 를 아무도 안 부름').join(' · ')
      : ' — 없음'));
});

/* ── ⑦ <b>칸 표에 같은 열쇠가 두 줄</b> (판 X394) ─────────────────────
   ⚠⚠ 이 자리에서 실제로 데였습니다. CM_FIELDS 에 「엑셀 갈래」 칸을
   <b>'src' 라는 이름으로</b> 새로 더했는데, 그 표에는 <b>이미 'src' 가
   있었습니다</b> — 「어디서 오셨나(소개·지인·개척)」 입니다. 같은 이름,
   <b>다른 뜻</b>이었습니다. 담는 것도 다릅니다: 있던 쪽은 CREG_SRC 의
   <b>열쇠</b>이고 새 쪽은 사장님 엑셀 칸 이름 <b>날글</b>입니다. 그래서
   고객 카드의 「어디서 오셨나」 가 <b>빈칸</b>이 될 참이었습니다.
   ★ 아무도 안 울렸습니다 — check-html 은 <b>함수</b> 이름만 보고,
     자바스크립트는 배열에 같은 글자가 두 번 있어도 아무 말을 안 합니다.
     <b>여기가 그것을 볼 자리</b>입니다 (5번 · 8번).
   ★ 보는 표는 <b>열쇠가 첫 칸인 표</b>들입니다 — 늘면 여기 이름만 보탭니다. */
const 열쇠표 = ['CM_FIELDS', 'CLI_EX', 'CREG_SRC', 'CLI_FD', 'CLI_FD2', 'CC_RULES'];
function dupKeys(src, name) {
  /* 표 한 덩어리를 떼어 냅니다 — var NAME=[ … ]; 까지 */
  const i = src.search(new RegExp('(var|const)\\s+' + name + '\\s*=\\s*\\['));
  if (i < 0) return null;
  let d = 0, j = src.indexOf('[', i), k = j;
  for (; k < src.length; k++) {
    if (src[k] === '[') d++;
    else if (src[k] === ']') { d--; if (!d) break; }
  }
  /* ⚠ 주석을 먼저 걷습니다 — 쪽지 안의 「['src'」 를 세면 헛것입니다 (8번) */
  const body = src.slice(j, k + 1).replace(/\/\*[\s\S]*?\*\//g, ' ');
  /* ⚠⚠ 처음에 줄머리 regex 로 쟀다가 <b>CM_FIELDS 를 0개로 읽고</b> 「겹침
     없음」 이라 했습니다 — 0개는 겹칠 수가 없으니 <b>영영 안 우는 알람</b>
     이었습니다 (8번). 이제 괄호 깊이를 세어 <b>맨 바깥 칸만</b> 집습니다. */
  const keys = [];
  let d2 = 0;
  for (let q = 1; q < body.length - 1; q++) {
    const ch = body[q];
    if (ch === "'" || ch === '"') {                 /* 글 안은 건너뜁니다 */
      const quote = ch;
      while (++q < body.length && body[q] !== quote) if (body[q] === '\\') q++;
      continue;
    }
    if (ch === '[' || ch === '{') {
      if (d2 === 0) {                               /* 칸 하나가 시작됩니다 */
        const rest = body.slice(q, q + 200);
        const m1 = /^\[\s*'([^']+)'/.exec(rest) || /^\{\s*k\s*:\s*'([^']+)'/.exec(rest);
        if (m1) keys.push(m1[1]);
      }
      d2++;
    } else if (ch === ']' || ch === '}') d2--;
  }
  const seen = {}, dup = [];
  keys.forEach(x => { if (seen[x]) { if (dup.indexOf(x) < 0) dup.push(x); } else seen[x] = 1; });
  return { n: keys.length, dup };
}
console.log('\n[6] 칸 표에 <b>같은 열쇠가 두 줄</b> 있지 않은가 (판 X394 에서 데인 자리)');
열쇠표.forEach(name => {
  const src = read('app/index.html');
  const r = src ? dupKeys(src, name) : null;
  if (!r) { is(false, '  ' + name + ' — ✗ 표를 못 찾았습니다 (이름이 바뀌었으면 이 자도 고치십시오)'); return; }
  is(r.dup.length === 0, '  ' + name + ' 열쇠 ' + r.n + '개' +
    (r.dup.length ? ' — ✗ 두 번 적힌 것: ' + r.dup.join(' · ') : ' — 겹침 없음'));
});

console.log(bad ? '\n✗ ' + bad + '개 어긋남 — 같은 것이 두 곳에 있습니다\n'
                : '\n──────────────────────────────\n쌍둥이 점검 통과 — 고칠 자리가 하나씩입니다.\n');
process.exit(bad ? 1 : 0);

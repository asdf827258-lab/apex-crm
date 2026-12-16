/* 🏷 apex-onm.js — 조직 이름을 「우리 조직」 에만 (판 X949 · 따로 열리는 화면까지 판 X984 — 사주MBTI 는 혼자 서는 사이트와 바이트로 같아야 해 빠짐)
   사장님 말씀 (2026-12-15) 「조직이름은 나, 또는 관리자 본인 팀원들만 보이게끔」 · (2026-12-16) 「다음 파트도 진행해」.

   ★ 바꿀 낱말 목록은 <b>여기 한 곳</b>입니다 — 본체(index.html 의 onm*)도 이것을 부릅니다 (5번).
   ★ 판정은 본체만 합니다(로그인 · 관리자 팀 읽기 · onmCheck). 본체가 판정을 이 기기에 적어 두면
     (localStorage 「onm_now」 · '1' 우리 조직 · '0' 아님 · 없으면 모름) 따로 열리는 화면은 그것을 읽기만 합니다.
     열쇠가 apex_ 로 시작하지 않는 것은 일부러입니다 — 내 설정 따라가기(apex-kv-sync)에 실리지 않게(이 기기 · 지금 로그인한 분의 것).
   ★ <b>모를 때는 안 바꿉니다</b> — 로그인 전이거나 본체를 아직 안 열었으면 그대로(사장님 화면이 깜빡이지 않게).
   ⚠ 이것은 <b>보이는 이름</b>을 가리는 것이지 비밀이 아닙니다 — 글은 코드에 그대로 있습니다. */
(function (g) {
  'use strict';
  var WORDS = [
    [/[가-힣A-Za-z+]*에셋 ?· ?온탑본부/g, '우리 본부'],
    [/[가-힣A-Za-z]*에셋 온탑본부 윤시현 사업단/g, '우리 사업단'],
    [/[가-힣A-Za-z+]*에셋 온탑본부/g, '우리 본부'],
    [/온탑본부/g, '우리 본부'],
    [/윤시현의 ?두뇌/g, '팀 두뇌'],
    [/윤시현의 ?뇌/g, '팀의 뇌'],
    [/윤시현 사업단/g, '우리 사업단'],
    [/윤시현 AI CORE/g, 'AI CORE'],
    [/윤시현식/g, '현장식'],
    [/윤시현/g, '대표'],
    [/신입 TFA 육성/g, '신입 육성'],
    [/TFA ?업무관리/g, '업무관리'],
    [/TFA ?스케줄/g, '업무 스케줄'],
    [/(^|[^A-Za-z])TFA(?![A-Za-z])/g, '$1업무관리'],
    [/3W 축하/g, '주간 축하'],
    [/(^|[^A-Za-z0-9])3W(?![A-Za-z0-9])/g, '$1주간'],
    [/EM 운영센터/g, '교육 운영센터'],
    [/EM 전용 운영센터/g, '교육 운영센터'],
    [/(^|[^A-Za-z])EM(?![A-Za-z])/g, '$1교육담당']
  ];
  var ANY = /윤시현|온탑본부|TFA|3W|EM/;
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, SELECT: 1, NOSCRIPT: 1 };
  var CODE = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1 };
  var ATTR = ['title', 'placeholder', 'aria-label'];
  var KEY = 'onm_now';
  function say(t) {
    if (t == null || !ANY.test(t)) return t;
    for (var i = 0; i < WORDS.length; i++) t = t.replace(WORDS[i][0], WORDS[i][1]);
    return t;
  }
  function attrs(el) {
    for (var i = 0; i < ATTR.length; i++) { var v = el.getAttribute && el.getAttribute(ATTR[i]); if (v && ANY.test(v)) el.setAttribute(ATTR[i], say(v)); }
  }
  function keep(el) { return el.getAttribute && el.getAttribute('data-onm') === 'keep'; }
  function node(el) {
    if (!el) return;
    if (el.nodeType === 3) {
      var pa = el.parentNode; if (!pa || SKIP[pa.nodeName] || (pa.closest && pa.closest('[contenteditable="true"],[data-onm="keep"]'))) return;
      var t = el.nodeValue; if (ANY.test(t)) { var n = say(t); if (n !== t) el.nodeValue = n; }
      return;
    }
    if (el.nodeType !== 1 || keep(el)) return;
    if (!CODE[el.nodeName]) attrs(el);   /* 입력 칸도 안내 글(placeholder · title)은 바꿈 — 적은 글(value)은 그대로 */
    if (SKIP[el.nodeName]) return;
    var tw = g.document.createTreeWalker(el, 5 /* 글자|요소 */, null, false), c;
    while ((c = tw.nextNode())) {
      if (c.nodeType === 3) node(c);
      else if (!CODE[c.nodeName] && !keep(c)) attrs(c);
    }
  }
  /* 본체가 판정을 적는 곳 — true · false · null(모름 → 지움) */
  function put(st) {
    try { if (st === true) g.localStorage.setItem(KEY, '1'); else if (st === false) g.localStorage.setItem(KEY, '0'); else g.localStorage.removeItem(KEY); } catch (e) {}
  }
  function now() { try { var v = g.localStorage.getItem(KEY); return v === '1' ? true : v === '0' ? false : null; } catch (e) { return null; } }
  /* 따로 열리는 화면 — 「아님」 일 때만 바꾸고, 나중에 그려지는 것도 지켜봄 */
  var OBS = null;
  function run() {
    if (now() !== false || !g.document.body) return;
    if (g.document.title && ANY.test(g.document.title)) g.document.title = say(g.document.title);
    node(g.document.body);
    if (!OBS && typeof g.MutationObserver === 'function') {
      OBS = new g.MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === 'characterData' || m.type === 'attributes') node(m.target);
          else for (var j = 0; j < m.addedNodes.length; j++) node(m.addedNodes[j]);
        }
      });
      OBS.observe(g.document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
    }
  }
  g.APEX_ONM = { words: WORDS, any: ANY, skip: SKIP, say: say, node: node, put: put, now: now, run: run };
  /* 본체(onmCheck 가 있는 곳)는 제 판정으로 돌립니다 — 여기서는 따로 열리는 화면만 */
  function boot() { if (typeof g.onmCheck === 'function') return; run(); }
  if (g.document.readyState === 'loading') g.document.addEventListener('DOMContentLoaded', boot); else boot();
})(window);

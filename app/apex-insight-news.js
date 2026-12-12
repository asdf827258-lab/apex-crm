/* ══ 📣 고객뉴스 — 캐러셀 + 마지막 장에 내 사진·이름 ══ (판 X774)
 * 사장님 말씀 2026-12-07
 *   ① 「상품 전략기에서, 고객에게 어필할만한 이미지도 만들어내도록 캐러셀만들기 또는 한장의 이미지 + 본인 사진
 *      넣어서 고객에게 연락돌릴수 있도록 고객뉴스 만들기」
 *   ② (시안을 보고) 「우선 고객에게 직접 보내는거라 심의대상이 아니야. 지워버려 이미지를 딱 제작하는것으로 만들어
 *      캐러셀 버전이 훨씬 낫다. 대신 내 사진을 넣을수 있도록 이름하고, 해서 정책뉴스 & 상품전략에 있는 상품을
 *      만들어서 오늘 보낼것들과, 고객들에게 전달하면 너무 좋을거 같아」
 *   → 한 장 판·심의 문구·필수안내 장은 걷었다(사장님 결정 · 고객 1:1 직접 전달용).
 *
 * 두 가지만 합니다 — 새 캐러셀을 만들지 않고 「오늘의 카드뉴스」(#cnHost · CN) 를 그대로 씁니다.
 *   ⓐ 👤 내 소개 장 — 캐러셀 맨 끝에 「안녕하세요, ○○○입니다」 + 내 사진 장을 붙인다.
 *      정책·상품 뉴스 캐러셀이든 상품전략기 캐러셀이든 같은 띠(#inwBar)에서. 그 장은 보통 장(cta 모양)이라
 *      기본 카드·매거진 테마·저장·폰 저장 판이 원래 길 그대로 그린다. 사진은 그 장의 사진 칸(CN.imgs[i], me:1).
 *      사진·이름·한마디는 이 기기에만(localStorage apex_inw_me_v1) — 서버에 안 올린다.
 *   ⓑ 🧭 상품전략기 「📣 고객뉴스」 → inwOpen(P) — 고객 화면 글(c_*)로 6장을 채워 바로 캐러셀 칸으로.
 *      (표지 · 쉽게 말하면 · 이럴 때 받아요 · 못 받거나 적게 받아요 · 예를 들어(가상 사례) · 물어보기) + 내 소개 장.
 *      ★ 회사명·상품명·소식지 숫자는 상품전략기가 안 넘긴다(소식지는 고객 제시 금지 · 숫자는 약관 근거 글만).
 */
(function () {
  'use strict';
  if (typeof window === 'undefined') return;

  var KEY = 'apex_inw_me_v1';
  var ME = { name: '', say: '', photo: '', on: '' };
  try { var sv = JSON.parse(localStorage.getItem(KEY) || 'null'); if (sv) for (var k in sv) if (ME.hasOwnProperty(k)) ME[k] = '' + (sv[k] || ''); } catch (e) {}
  function meSave() { try { localStorage.setItem(KEY, JSON.stringify(ME)); return true; } catch (e) { toastS('사진이 커서 이 기기에 못 담았어요 — 다른 사진으로 골라 주세요.'); return false; } }
  function meName() {
    var v = ('' + ME.name).trim(); if (v) return v;
    try { var pn = window.OS && OS.profile && OS.profile.name; if (pn) return '' + pn; } catch (e) {}
    return '';
  }
  function meSay() { return ('' + ME.say).trim() || '궁금한 점은 언제든 편하게 물어보세요 :)'; }
  function E(s) { return ('' + (s == null ? '' : s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function toastS(m, ms) { try { toast(m, ms || 4000); } catch (e) { alert(m); } }
  function hasCN() { return typeof CN !== 'undefined' && typeof cardnewsSlides === 'function' && typeof renderTodayCard === 'function'; }
  function redraw() { var h = document.getElementById('cnHost'); if (h) h.innerHTML = renderTodayCard(); }

  /* ── ⓐ 내 소개 장 ──
     ★ CN.ai 에 끼워 넣지 않고 cardnewsSlides() 를 감싸 <b>맨 끝에 덧붙여</b> 보인다 —
       그래야 오늘의 카드뉴스(기본 주제) · AI 로 새로 만든 캐러셀 · 상품전략기 캐러셀 어디서든
       켜 두면 늘 마지막 장으로 따라오고, AI 다시 만들기·초기화에도 안 사라진다.
       장 모양은 point — 매거진 테마의 cta 장은 사진 대신 로고·팔로우 카드를 그려서 내 사진이 안 나온다. */
  var MEIMG = null;
  function loadMeImg(cb) {
    if (!ME.photo) { MEIMG = null; if (cb) cb(); return; }
    var im = new Image();
    im.onload = function () { MEIMG = im; if (cb) cb(); };
    im.onerror = function () { MEIMG = null; if (cb) cb(); };
    im.src = ME.photo;
  }
  function meOn() { return ME.on === '1'; }
  function meSlide(idx) {
    var nm = meName();
    return { t: 'point', layout: 'point', mk: '보내는 사람', mt: nm ? '안녕하세요,\n**' + nm + '**입니다' : '안녕하세요 :)', ms: meSay(), big: '', stat: '', items: [], img: '', n: idx, _me: 1 };
  }
  /* 내 사진은 그 장의 사진 칸(CN.imgs[끝]) — 그 장에 사용자가 다른 사진을 올렸으면 그것을 둔다 */
  function syncImg(idx) {
    if (typeof CN === 'undefined') return;
    if (!CN.imgs) CN.imgs = {};
    for (var k in CN.imgs) if (CN.imgs.hasOwnProperty(k) && CN.imgs[k] && CN.imgs[k].me && +k !== idx) delete CN.imgs[k];
    if (idx < 0) return;
    if (MEIMG && ME.photo) { if (!CN.imgs[idx] || CN.imgs[idx].me) CN.imgs[idx] = { img: MEIMG, url: ME.photo, me: 1 }; }
    else if (CN.imgs[idx] && CN.imgs[idx].me) delete CN.imgs[idx];
  }
  function meIdx() { if (!meOn() || typeof cardnewsSlides !== 'function') return -1; var s = cardnewsSlides(); return s.length - 1; }
  if (typeof window.cardnewsSlides === 'function') {
    var _cs = window.cardnewsSlides;
    window.cardnewsSlides = function () {
      var s = _cs.apply(this, arguments);
      if (!meOn()) { syncImg(-1); return s; }
      s = s.slice(); var idx = s.length; s.push(meSlide(idx)); syncImg(idx); return s;
    };
  }
  function addMe(silent) {
    ME.on = '1'; meSave();
    loadMeImg(function () { redraw(); if (!silent) toastS('마지막 장에 내 소개를 넣었어요 — 정책·상품 뉴스 캐러셀에도 늘 붙어요.', 3000); });
  }
  function removeMe() { ME.on = ''; meSave(); syncImg(-1); if (typeof CN !== 'undefined') { var n = cardnewsSlides().length; if (CN.i >= n) CN.i = Math.max(0, n - 1); } redraw(); }
  function refreshMe() { loadMeImg(redraw); }
  loadMeImg();

  window.inwMeAdd = function () { addMe(false); };
  window.inwMeDel = function () { removeMe(); };
  window.inwMeSet = function (k, v) { if (k !== 'name' && k !== 'say') return; ME[k] = ('' + v).trim(); meSave(); refreshMe(); };
  window.inwMePick = function () { var f = document.getElementById('inwMeFile'); if (f) { f.value = ''; f.click(); } };
  window.inwMePhotoDel = function () { ME.photo = ''; meSave(); refreshMe(); };
  /* 사진은 카드 사진 칸 비율(4:5) 가운데로 잘라 720×900 JPEG — 이 기기에 100KB 안팎 */
  window.inwMePhoto = function (inp) {
    var f = inp && inp.files && inp.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        var W = 720, H = 900, r = W / H, sw = im.width, sh = im.height, cw, ch;
        if (sw / sh > r) { ch = sh; cw = sh * r; } else { cw = sw; ch = sw / r; }
        var c = document.createElement('canvas'); c.width = W; c.height = H;
        c.getContext('2d').drawImage(im, (sw - cw) / 2, (sh - ch) / 4, cw, ch, 0, 0, W, H); /* 얼굴이 위쪽이라 위로 조금 */
        var old = ME.photo; ME.photo = c.toDataURL('image/jpeg', 0.85);
        if (!meSave()) { ME.photo = old; return; }
        addMe(true);
      };
      im.onerror = function () { toastS('사진을 읽지 못했어요.'); };
      im.src = '' + rd.result;
    };
    rd.readAsDataURL(f);
  };

  function css() {
    if (document.getElementById('inwCss')) return;
    var s = document.createElement('style'); s.id = 'inwCss';
    s.textContent = [
      '#inwBar{margin:0 0 12px;background:#EBF3FF;border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.55;color:#191F28}',
      '#inwBar .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}',
      '#inwBar .ph{width:48px;height:60px;border-radius:10px;background:#C9D6E8 center/cover no-repeat;flex:none;display:flex;align-items:center;justify-content:center;font-size:20px}',
      '#inwBar input{min-height:44px;border:1.5px solid #B9D1F5;border-radius:10px;padding:0 10px;font-size:14px;box-sizing:border-box;background:#fff}',
      '#inwBar input.nm{width:130px}#inwBar input.say{flex:1;min-width:180px}',
      '#inwBar button{min-height:44px;border-radius:10px;border:0;padding:0 14px;font-weight:800;cursor:pointer;background:#1B64DA;color:#fff;font-size:14px}',
      '#inwBar button.g{background:#fff;color:#191F28;border:1.5px solid #B9D1F5}'
    ].join('');
    document.head.appendChild(s);
  }
  function barHtml() {
    var on = meOn();
    return '<div id="inwBar">👤 <b>마지막 장에 내 사진·이름</b> — 고객에게 보낼 때 「안녕하세요, ○○○입니다」 장이 맨 끝에 붙어요. 사진·이름은 이 기기에만 저장돼요.' +
      '<div class="row"><div class="ph" style="' + (ME.photo ? 'background-image:url(' + ME.photo + ')' : '') + '">' + (ME.photo ? '' : '🙂') + '</div>' +
      '<button class="g" onclick="inwMePick()">' + (ME.photo ? '사진 바꾸기' : '🖼 내 사진') + '</button>' +
      (ME.photo ? '<button class="g" onclick="inwMePhotoDel()">사진 빼기</button>' : '') +
      '<input class="nm" type="text" placeholder="이름" value="' + E(meName()) + '" onchange="inwMeSet(\'name\',this.value)">' +
      '<input class="say" type="text" placeholder="' + E(meSay()) + '" value="' + E(ME.say) + '" onchange="inwMeSet(\'say\',this.value)">' +
      (on ? '<button class="g" onclick="inwMeDel()">내 소개 장 빼기</button>' : '<button onclick="inwMeAdd()">＋ 마지막 장으로 넣기</button>') +
      '<input type="file" id="inwMeFile" accept="image/*" style="display:none" onchange="inwMePhoto(this)"></div></div>';
  }
  if (typeof window.renderTodayCard === 'function') {
    var _rt = window.renderTodayCard;
    window.renderTodayCard = function () { var h = _rt.apply(this, arguments); try { css(); return barHtml() + h; } catch (e) { return h; } };
  }

  /* ── ⓑ 상품전략기 → 캐러셀 ── */
  function storyTx(p, max) {
    var s = p.story && p.story.text ? ('' + p.story.text) : ''; if (!s) return '';
    /* 문장 끝(. 요 다)에서 자른다 — lookbehind 는 옛 아이폰 사파리에서 파일 전체를 죽이므로 안 씀 */
    var out = '', parts = s.replace(/([.요다])\s+/g, '$1\n').split('\n');
    for (var i = 0; i < parts.length; i++) { if ((out + ' ' + parts[i]).length > max && out) break; out = out ? out + ' ' + parts[i] : parts[i]; }
    return out;
  }
  function trustQ(p) {
    var t = '' + (p.trust || ''), m = t.match(/[^.?!]*\?\s*$/);
    return { q: m ? m[0].trim() : '지금 가지신 보험은 어떻게 되어 있는지 같이 한번 볼까요?', rest: m ? t.slice(0, t.length - m[0].length).trim() : t };
  }
  /* ── 「가입하고 싶은」 상품 뉴스 (판 X834) ──
     사장님 말씀 2026-12-12 「약관한장보다 상품 전략기 상품을 뉴스로 만들어서 고객이 가입하고 싶게 끔 만들자」
     설명서(받아요·못 받아요) 순서를 뉴스 순서로 바꿨다:
       새 보장 소식 → 요즘 이런 걱정 → 그래서 나온 보장 → 약관으로 확인한 숫자(크게 한 개 + 더 보기) → 예를 들어(가상)
       → 내 보험 셀프 체크(☐) → 꼭 알아 두세요 → 증권 사진 한 장이면 같이 봐요
     ★ 숫자는 고객 화면 c_numbers(약관 근거)만 — 「소식지」 라는 말이나 회사 이름이 든 줄은 뺀다. 보험료·회사명·상품명 없음.
     ★ 「꼭 알아 두세요」 장은 빼지 않는다 — 못 받는 경우를 먼저 말해야 믿고 연락한다. */
  var CO_RE = /삼성|한화|메리츠|현대해상|라이나|교보|메트라이프|DB손|DB생명|KB손|KB라이프|흥국|롯데|NH|농협|AIA|처브|신한|미래에셋|하나|동양|ABL|KDB|AIG|푸본|iM|DGB|IBK|카디프|BNP|KB/;
  function sents(t) { return ('' + (t || '')).replace(/([.?!요다])\s+/g, '$1\n').split('\n'); }
  /* 목록 한 줄은 카드에서 두 줄(약 50자)까지만 그려져서 50자로 끊는다 */
  function cutW(t, n) {
    t = ('' + (t || '')).replace(/\s+/g, ' ').trim(); if (t.length <= n) return t;
    /* 고객 그림에 「…」 가 남지 않게 — 먼저 문장·마디 끝(. ? — , ( )에서 끊고, 없을 때만 띄어쓰기에서 「…」 */
    var c = t.slice(0, n), k = Math.max(c.lastIndexOf('. '), c.lastIndexOf('요 '), c.lastIndexOf('? '));
    if (k > n * 0.45) return parenOk(c.slice(0, k + 1).trim());
    k = Math.max(c.lastIndexOf(' — '), c.lastIndexOf(', '), c.lastIndexOf('('), c.lastIndexOf(' · '));
    if (k > n * 0.5) return parenOk(c.slice(0, k).replace(/[\s,·—(]+$/, '').trim());
    k = c.lastIndexOf(' '); return parenOk((k > n * 0.6 ? c.slice(0, k) : c)) + '…';
  }
  /* 끊은 자리가 괄호 안이면 괄호 앞에서 — 「100%(가입 1년 안 50」 처럼 숫자가 반만 남지 않게 */
  function parenOk(r) { var o = (r.match(/\(/g) || []).length, c = (r.match(/\)/g) || []).length; if (o > c) { var k = r.lastIndexOf('('); if (k > 8) r = r.slice(0, k).replace(/[\s,·—]+$/, ''); } return r; }
  function okNums(p) { var o = [], a = p.numbers || [], i, n; for (i = 0; i < a.length; i++) { n = a[i]; if (n && n.label && n.value && !/소식지/.test(n.label + n.value) && !CO_RE.test(n.label + n.value)) o.push(n); } return o; }
  function pickNum(nums) {
    var i, m;
    /* 받는 돈만 크게 — 「300만원 이상」「하루 25만원까지」 같은 문턱·한도 숫자는 크게 쓰지 않는다(%만 있으면 큰 숫자 장을 건너뜀) */
    for (i = 0; i < nums.length; i++) { m = ('' + nums[i].value).match(/\d[\d,.]*\s*(?:억\s*[\d,]*\s*만\s*원|억\s*원?|만\s*원|원|달러)(?!\s*(?:이상|이하|부터|까지|초과|미만|넘))/); if (m) return { big: m[0].replace(/\s+/g, ''), n: nums[i] }; }
    return null;
  }
  function caroPlan(p) {
    var tq = trustQ(p), st = storyTx(p, 75), S = [], nums = okNums(p), pk = pickNum(nums), i;
    /* 걱정 장은 고객 화면의 「믿음」 글 앞부분 — 약관 설명(「약관을 보니」「다만」)으로 시작하면 걱정이 아니라서 기본 말로 */
    var worry = sents(tq.rest).filter(function (x) { return !!x.trim(); });
    if (worry.length && /^(약관|다만|이 보험|이 상품)/.test(worry[0].trim())) worry = [];
    S.push({ layout: 'cover', kicker: p.isNew ? (p.mlabel ? p.mlabel + ' · ' : '') + '새로 나온 보장 소식' : (p.cat || '보장') + ' · 보장 뉴스', title: p.title,
      sub: '새로 나온 보장, 쉽게 풀어 드릴게요', img: '따뜻한 자연광의 거실, 40대 부부가 휴대폰 뉴스를 함께 보며 이야기하는 모습' });
    S.push({ layout: 'point', kicker: '요즘 이런 걱정', title: worry.length ? cutW(worry[0], 46) : '이런 일이 생기면, 지금 보험으로 충분할까요?', sub: worry.length > 1 ? cutW(worry.slice(1).join(' '), 70) : '지금 가진 보험으로 충분한지, 한 번쯤 궁금하셨죠?', img: '창가에서 생각에 잠긴 40대, 차분한 아침 빛' });
    if (p.one) S.push({ layout: 'point', kicker: '그래서 나온 보장', title: '그래서 **이런 보장**이 나왔어요', sub: cutW(p.one, 96), img: '밝은 카페 테이블 위 노트와 펜, 차분한 분위기' });
    /* 큰 숫자 — 기본 카드는 big 을 아래 띠에만 그려서 제목에도 크게(테마는 big 을 큰 글자로 그림) */
    if (pk) S.push({ layout: 'stat', kicker: '약관으로 확인한 숫자', big: pk.big, stat: '약관으로 확인한 숫자 · 가입 내용에 따라 달라요', title: cutW(pk.n.label.replace(/\s*\(.*$/, '').length >= 4 ? pk.n.label.replace(/\s*\(.*$/, '') : pk.n.label, 28) + '\n**' + pk.big + '**', sub: cutW(pk.n.value, 64) });
    var more = []; for (i = 0; i < nums.length && more.length < 3; i++) if (!pk || nums[i] !== pk.n) more.push(cutW(nums[i].label + ' — ' + nums[i].value, 50));
    if (more.length) S.push({ layout: 'list', kicker: '숫자로 더 보면', title: '약관에 **이렇게** 적혀 있어요', items: more });
    if (st) S.push({ layout: 'quote', kicker: '예를 들어', title: st, sub: '예를 들어 · 가상 사례예요. 실제로 받는 금액은 가입 내용에 따라 달라요.' });
    if ((p.get || []).length) { var ck = []; for (i = 0; i < p.get.length && i < 4; i++) ck.push(cutW(p.get[i], 50)); S.push({ layout: 'list', kicker: '내 보험 셀프 체크', title: '지금 보험에 **이게 있나요?**', items: ck }); }
    if ((p.not || []).length) { var nt = []; for (i = 0; i < p.not.length && i < 3; i++) nt.push(cutW(p.not[i], 50)); S.push({ layout: 'list', kicker: '꼭 알아 두세요', title: '이럴 땐 **못 받거나 적게** 받아요', items: nt }); }
    S.push({ layout: 'cta', kicker: '같이 확인해요', title: '증권 사진 한 장이면 돼요\n**빠진 곳**이 있는지 같이 볼게요', sub: tq.q, img: '상담 테이블에서 미소 지으며 설명하는 보험 설계사, 자연광' });
    return S;
  }
  window.inwOpen = function (P) {
    if (!P || !P.title) { toastS('고객 화면 글이 없는 상품이에요.'); return; }
    if (!hasCN() || typeof cnAiToSlides !== 'function') { toastS('캐러셀 칸을 못 찾았어요 — CRM 을 새로고침해 주세요.'); return; }
    var plan = caroPlan(P);
    CN.aiPlan = { sources: '보험 약관 · 보험사·상품별로 다를 수 있음', caption: '', titles: [P.title], pickTitle: P.title, slides: plan };
    /* 원문 = 고객 화면 글(약관 근거) — 캐러셀의 「원문에 없던 숫자」 점검이 이 글과 맞대 본다(판 X106) */
    CN.aiTopic = ['[상품전략기 고객 화면 · 약관 근거]', P.title, P.one].concat(P.get || [], P.not || [], okNums(P).map(function (n) { return n.label + ' ' + n.value; }), [P.story && P.story.text, P.trust]).filter(Boolean).join(String.fromCharCode(10));
    CN.ai = cnAiToSlides(plan); CN.i = 0; CN.imgs = {};
    try { go('biz_news'); } catch (e) {}
    var n = 0;
    (function put() {
      var h = document.getElementById('cnHost');
      if (!h) { if (n++ < 25) setTimeout(put, 200); return; }
      h.innerHTML = renderTodayCard();
      if (h.scrollIntoView) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
      toastS('캐러셀 칸에 ' + cardnewsSlides().length + '장을 채웠어요 — 테마·사진을 고르고 저장해서 보내세요.' + (meIdx() < 0 ? ' 위 띠에서 내 사진·이름 장도 넣을 수 있어요.' : ''), 7000);
    })();
  };

  /* 점검용 */
  window._inw = { caroPlan: caroPlan, meSlide: meSlide, barHtml: barHtml, addMe: addMe, removeMe: removeMe, meIdx: meIdx, loadMeImg: loadMeImg, ME: ME };
})();

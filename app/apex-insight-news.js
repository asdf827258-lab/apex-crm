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
      '#inwBar{margin:0 0 12px;background:#EBF3FF;border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.55;color:#1B3A6B}',
      '#inwBar .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}',
      '#inwBar .ph{width:48px;height:60px;border-radius:10px;background:#C9D6E8 center/cover no-repeat;flex:none;display:flex;align-items:center;justify-content:center;font-size:20px}',
      '#inwBar input{min-height:42px;border:1.5px solid #B9D1F5;border-radius:10px;padding:0 10px;font-size:14px;box-sizing:border-box;background:#fff}',
      '#inwBar input.nm{width:130px}#inwBar input.say{flex:1;min-width:180px}',
      '#inwBar button{min-height:42px;border-radius:10px;border:0;padding:0 14px;font-weight:800;cursor:pointer;background:#1B64DA;color:#fff;font-size:14px}',
      '#inwBar button.g{background:#fff;color:#1B3A6B;border:1.5px solid #B9D1F5}'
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
  function caroPlan(p) {
    var tq = trustQ(p), st = storyTx(p, 75), S = [];
    S.push({ layout: 'cover', kicker: (p.cat || '보장') + ' · 보장 한 장', title: p.title, sub: '', img: '따뜻한 자연광의 거실, 40대 부부가 서류를 함께 보며 이야기하는 모습' });
    if (p.one) S.push({ layout: 'point', kicker: '쉽게 말하면', title: '한 줄로 말하면', sub: p.one, img: '밝은 카페 테이블 위 노트와 펜, 차분한 분위기' });
    if ((p.get || []).length) S.push({ layout: 'list', kicker: '이럴 때 받아요', title: '이럴 때 **받아요**', items: p.get.slice(0, 4) });
    if ((p.not || []).length) S.push({ layout: 'list', kicker: '꼭 알아 두세요', title: '이럴 땐 **못 받거나 적게** 받아요', items: p.not.slice(0, 4) });
    if (st) S.push({ layout: 'quote', kicker: '예를 들어', title: st, sub: '예를 들어 · 가상 사례예요. 실제로 받는 금액은 가입 내용에 따라 달라요.' });
    S.push({ layout: 'cta', kicker: '같이 확인해요', title: tq.q, sub: tq.rest.slice(0, 70) || '회사·상품마다 다르니 지금 가지신 보험부터 같이 봐요.', img: '상담 테이블에서 미소 지으며 설명하는 보험 설계사, 자연광' });
    return S;
  }
  window.inwOpen = function (P) {
    if (!P || !P.title) { toastS('고객 화면 글이 없는 상품이에요.'); return; }
    if (!hasCN() || typeof cnAiToSlides !== 'function') { toastS('캐러셀 칸을 못 찾았어요 — CRM 을 새로고침해 주세요.'); return; }
    var plan = caroPlan(P);
    CN.aiPlan = { sources: '보험 약관 · 보험사·상품별로 다를 수 있음', caption: '', titles: [P.title], pickTitle: P.title, slides: plan };
    /* 원문 = 고객 화면 글(약관 근거) — 캐러셀의 「원문에 없던 숫자」 점검이 이 글과 맞대 본다(판 X106) */
    CN.aiTopic = ['[상품전략기 고객 화면 · 약관 근거]', P.title, P.one].concat(P.get || [], P.not || [], [P.story && P.story.text, P.trust]).filter(Boolean).join(String.fromCharCode(10));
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

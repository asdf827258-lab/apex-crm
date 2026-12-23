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
    loadMeImg(function () { redrawAll(); if (!silent) toastS('마지막 장에 내 소개를 넣었어요 — 정책·상품 뉴스 캐러셀에도 늘 붙어요.', 3000); });
  }
  function removeMe() { ME.on = ''; meSave(); syncImg(-1); if (typeof CN !== 'undefined') { var n = cardnewsSlides().length; if (CN.i >= n) CN.i = Math.max(0, n - 1); } redraw(); }
  function refreshMe() { loadMeImg(redrawAll); }
  /* 카드뉴스 칸과 「📜 한 장」 창을 같이 다시 그린다(판 X834) */
  function redrawAll() { redraw(); try { if (document.getElementById('inwLong')) longShow(); } catch (e) {} }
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
       → 내 보험 셀프 체크(☐) → 꼭 알아 두세요 → 본인인증 한 번이면 무엇이든 답해 드려요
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
  /* ── 「최대 얼마!」 (판 X834 · 사장님 말씀 「최대 얼마! 약간 이런 느낌으로 이득 어필이 더 제대로였으면 해」) ──
     ★ 새 숫자를 만들지 않는다 — 고객 화면 숫자(c_numbers · 약관 근거)에 적힌 그대로만, 「최대」 는 약관 말이 그 뜻일 때만:
       ① 「○억 가입 시」 + 「…한도 = 가입금액까지」 → 「1년에 최대 ○억원」   ② 값에 「최대 ○원」   ③ 이름에 「한도」 인 돈 → 「최대 ○원」
       ④ 그 밖의 받는 돈 중 가장 큰 것(최대 안 붙임)   ⑤ 「…365일까지」 → 「최대 365일」   ⑥ 「가입금액의 ○%」(→ 로 늘어나면 「최대」)
     문턱·인정 숫자(「300만원 이상」「하루 25만원까지 인정」)는 크게 안 쓴다. */
  var MNY = '\\d[\\d,.]*\\s*(?:억\\s*[\\d,]*\\s*만\\s*원|억\\s*원?|천\\s*만\\s*원|만\\s*원|원|달러)';
  function wonT(t) { t = ('' + t).replace(/\s+/g, ''); return /억$/.test(t) ? t + '원' : t; }
  function toWon(t) { t = ('' + t).replace(/[\s,]/g, ''); var e = 0, m; if ((m = t.match(/([\d.]+)억/))) e += parseFloat(m[1]) * 1e8; if ((m = t.match(/([\d.]+)천만원/))) e += parseFloat(m[1]) * 1e7; else if ((m = t.match(/([\d.]+)만원/))) e += parseFloat(m[1]) * 1e4; else if (!e && (m = t.match(/([\d.]+)원/))) e += parseFloat(m[1]); if ((m = t.match(/([\d.]+)달러/))) e += parseFloat(m[1]) * 1400; return e; }
  var BASE_RE = /\s*(\d[\d,.]*\s*(?:억|천\s*만\s*원|만\s*원))\s*가입\s*(?:시|기준)\s*/;
  function baseOf(l) { var m = ('' + l).match(BASE_RE); return m ? wonT(m[1]) + ' 가입 시' : ''; }
  function lblOf(l) { return ('' + l).replace(BASE_RE, ' ').replace(/\(\s*[,·]?\s*\)/g, '').replace(/\s*\((?:\d[^)]*가입 기준)\)\s*/, ' ').replace(/\s+/g, ' ').trim(); }
  function perOf(l) { var m = ('' + l).match(/(1년|한 해|1회 입원|평생|통산)/); return m ? (m[1] === '1회 입원' ? '한 번 입원에' : m[1] + '에') : ''; }
  function maxPick(nums) {
    var i, n, m, cap = null, base = '', best = null, v;
    for (i = 0; i < nums.length && !base; i++) base = baseOf(nums[i].label);
    for (i = 0; i < nums.length; i++) { n = nums[i]; if (/한도/.test(n.label) && /^가입금액(까지|\s*전액)?/.test(('' + n.value).trim())) { cap = n; break; } }
    if (base && cap) return { kind: 'cap', pre: perOf(cap.label), big: '최대 ' + base.replace(' 가입 시', ''), label: lblOf(cap.label), base: base, n: cap };
    for (i = 0; i < nums.length; i++) { m = ('' + nums[i].value).match(new RegExp('최대\\s*(' + MNY + ')')); if (m) return { kind: 'max', pre: '', big: '최대 ' + wonT(m[1]), label: lblOf(nums[i].label), base: baseOf(nums[i].label), n: nums[i] }; }
    for (i = 0; i < nums.length; i++) {
      if (/인정|구간|문턱|기준\s*금액|이상\s*쓴/.test(nums[i].label)) continue;
      m = ('' + nums[i].value).match(new RegExp('(' + MNY + ')(?!\\s*(?:이상|이하|부터|까지|초과|미만|넘|당))'));
      if (!m) continue; v = toWon(m[1]); if (v < 100000) continue;   /* 「1만원!」 처럼 작은 돈은 크게 안 씀 */
      if (!best || v > best.v) best = { v: v, t: wonT(m[1]), n: nums[i] };
    }
    if (best) { var cp = /한도/.test(best.n.label); return { kind: cp ? 'max' : 'one', pre: cp ? perOf(best.n.label) : '', big: (cp ? '최대 ' : '') + best.t, label: lblOf(best.n.label), base: baseOf(best.n.label), n: best.n }; }
    for (i = 0; i < nums.length; i++) { m = ('' + nums[i].value).match(/(\d[\d,]*\s*(?:일|회|번))\s*까지/); if (m && !/인정/.test(nums[i].label)) return { kind: 'days', pre: perOf(nums[i].value) || perOf(nums[i].label), big: '최대 ' + m[1].replace(/\s+/g, ''), label: lblOf(nums[i].label), base: '', n: nums[i] }; }
    best = null;
    for (i = 0; i < nums.length; i++) {
      var ps = ('' + nums[i].value).match(/가입금액(?:의)?\s*(\d+)\s*%|(\d+)\s*%\s*$/), all = ('' + nums[i].value).match(/(\d+)\s*%/g) || [];
      if (!/가입금액/.test(nums[i].value) || !all.length) continue;
      /* 「최대」 는 「…부터 200%」 처럼 늘어난 끝 숫자가 적혀 있을 때만 — 그 밖엔 가입금액 바로 뒤 % 그대로 */
      var um = ('' + nums[i].value).match(/부터\s*(\d+)\s*%/), up = !!um, mx;
      mx = up ? parseInt(um[1], 10) : parseInt((('' + nums[i].value).match(/가입금액(?:의)?\s*(\d+)\s*%/) || [0, 0])[1], 10);
      if (mx >= 100 && (!best || mx > best.v)) best = { v: mx, up: up, n: nums[i] };
    }
    if (best) return { kind: 'pct', pre: /할\s*때마다/.test(best.n.value) ? '할 때마다' : '', big: (best.up ? '최대 ' : '') + '가입금액 ' + best.v + '%', label: lblOf(best.n.label), base: '', n: best.n };
    return null;
  }
  /* 「받는 돈」 줄 — 크게 쓴 것 말고 받는 돈·횟수 줄 최대 3개(이름 — 값 그대로) */
  function gainRows(nums, mp) {
    var o = [], i, n, L = nums.filter(function (q) { return /\d\s*(?:억|만\s*원|원)/.test(q.value); }).concat(nums.filter(function (q) { return !/\d\s*(?:억|만\s*원|원)/.test(q.value); }));   /* 돈 적힌 줄 먼저 */
    for (i = 0; i < L.length && o.length < 3; i++) { n = L[i]; if (mp && n === mp.n) continue; if (/해지|환급|인정|구간|시점|목표/.test(n.label)) continue; if (!/\d/.test(n.value) && !/전액/.test(n.value)) continue; o.push(cutW(lblOf(n.label) + ' — ' + n.value, 44)); }
    return o;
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
    S.push({ layout: 'cta', kicker: '같이 확인해요', title: '본인인증 한 번이면\n**어떤 궁금한 것도** 답변 드릴 수 있어요', sub: tq.q, img: '상담 테이블에서 미소 지으며 설명하는 보험 설계사, 자연광' });
    return S;
  }
  window.inwCaro = function (P) {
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
      toastS('카드뉴스 칸에 ' + cardnewsSlides().length + '장을 채웠어요 — 테마·사진을 고르고 저장해서 보내세요.' + (meIdx() < 0 ? ' 위 띠에서 내 사진·이름 장도 넣을 수 있어요.' : ''), 7000);
    })();
  };


  /* ══ 📜 고객에게 보낼 한 장 — 길게 한 장 (판 X834) ══
     사장님 말씀 2026-12-12 「카드뉴스가 아니라 고객에게 보낼 한장으로 길게 딱 깔끔하게 만들어줘!」
     상품전략기 「📣 고객뉴스」 → 이 한 장이 먼저 뜬다(카드뉴스는 그 아래 「카드뉴스로 만들기」 로 남김).
     글 차례는 뉴스 순서 그대로(caroPlan 과 같은 글 · 같은 거름) — 다만 한 장은 길어도 되니 <b>줄을 자르지 않는다</b>.
     맨 아래는 내 사진·이름·한마디(이 기기에만 · ME). 심의 문구·필수안내는 없음(사장님 결정 · 고객 1:1 직접 전달용).
     그림은 캔버스로 직접 — 1080px 폭, 높이는 글 길이만큼. 카톡 안 브라우저는 내려받기가 막혀서 그림을 화면에 띄워 「꾹 눌러 저장」 도 같이. */
  var LW = 1080, LP = 80, LF = ' Pretendard, "Noto Sans KR", "Malgun Gothic", sans-serif';
  var LC = { ink: '#191F28', body: '#4E5968', sub: '#8B95A1', blue: '#1B64DA', blueBg: '#EEF4FF', line: '#E5E8EB', gray: '#F4F5F7', amber: '#B45309', amberBg: '#FFF7E8', navy: '#0B2447' };
  /* ── 후킹 (판 X834 · 사장님 말씀 「너무 어려워 강력한 후킹과 자극이 필요해 !」) ──
     맨 위는 설명이 아니라 <b>물음 하나</b> — 고객이 「어, 나는?」 하고 멈추게. 갈래(상품전략기 category)마다 한 벌.
     ★ 물음에는 숫자를 안 넣는다(숫자는 아래 「약관으로 확인한 숫자」 한 곳에서만 · 약관 근거).
     ★ 「간편」 물음은 간편심사 갈래에서만(사실인 것만). 글은 확 줄인다 — 줄마다 한 마디, 긴 목록·조항 이름은 뺀다. */
  /* ── 📰 실제 뉴스 (판 X834 · 사장님 말씀 「이거를 실제 뉴스로 겁을 주고 우리가 해결해 줄게! 느낌으로 어필해 줘!」) ──
     ★ 지어낸 기사·숫자 없음 — 2026-12-12 에 찾아 확인한 실제 보도·공식 통계만, 문장은 우리 말로 줄이고(기사 제목 그대로 베끼지 않음) 출처·날짜를 꼭 붙인다.
     ★ 언론사 로고·지면 모양은 흉내 내지 않는다(그냥 「뉴스」 카드). 숫자가 바뀌면 여기만 고치면 된다.
       cancer  국가암등록통계(2023년 기준, 2026.1 발표) 신규 암 환자 약 28만 8천 명 · 머니투데이 2025.5.30 비급여 신약 비용 부담
       care    한국보건사회연구원 — 간병인 고용 가구 월평균 간병비 370만 원(2025.9 보도)
       brainheart 질병관리청 — 2022년 심근경색 발생 10년 새 약 49%↑ · 재발 119%↑(머니투데이 2025.9.25)
       annuity 국민연금 노령연금 월평균 67만 9,924원(2025.7) · 50세 이상 적정 생활비 월 197만 6천 원(국민노후보장패널, 한국경제 2025.12.31)
       life    생명보험협회 — 사망 1건당 평균 사망보험금 1,311만 원 vs 가구 연간 지출 4,854만 원(2022년 기준)
       driver  특정범죄가중처벌법 제5조의13 — 어린이보호구역 어린이 상해: 1~15년 징역 또는 벌금 500만~3,000만 원 */
  var NEWS = {
    cancer: { h: '한 해 새로 암 진단받는 사람 약 28만 8천 명', s: '비싼 비급여 신약 때문에 「암보다 치료비가 더 두렵다」는 환자들이 늘고 있어요.', at: '2026-01', src: '국가암등록통계(2023년 기준, 2026.1 발표) · 머니투데이 2025.5.30' },
    care: { h: '간병인 쓰는 집, 한 달 간병비 평균 370만 원', s: '부모님 입원 한 번에 가족 월급이 통째로 나갈 수 있어요.', at: '2025-09', src: '한국보건사회연구원 자료 · 2025.9 보도' },
    brainheart: { h: '심근경색 10년 새 49% 늘고, 재발은 119% 급증', s: '한 번 쓰러졌던 분이 다시 쓰러지는 경우가 크게 늘었어요.', at: '2025-09', src: '질병관리청 자료(2022년 기준) · 머니투데이 2025.9.25' },
    annuity: { h: '국민연금 평균 월 68만 원, 필요한 생활비는 월 198만 원', s: '연금만으로는 필요한 생활비에 한참 모자라요.', at: '2025-12', src: '국민연금공단(2025.7) · 국민노후보장패널(한국경제 2025.12.31)' },
    life: { h: '평균 사망보험금 1,311만 원, 가족 1년 생활비는 4,854만 원', s: '남은 가족의 1년 생활비에 한참 못 미쳐요.', at: '2022', src: '생명보험협회 자료(2022년 기준) 인용 보도' },
    driver: { h: '스쿨존에서 아이가 다치면 벌금 최대 3,000만 원', s: '징역 1년 이상 15년 이하 또는 벌금 500만~3,000만 원 — 자동차보험만으로는 벌금·형사합의 같은 형사 비용이 해결되지 않아요.', src: '특정범죄가중처벌법 제5조의13(민식이법)' }
  };
  NEWS.dollar = NEWS.annuity; NEWS.health = NEWS.simple = NEWS.kids = NEWS.etc = NEWS.cancer;
  var HOOK = {
    cancer: ['암 진단비 한 번,', '그걸로 **충분할까요?**', '암 치료는 몇 년씩 이어지는데요'],
    care: ['입원하면 간병,', '**누가** 해 주나요?', '가족이 일을 쉬어야 할 수도 있어요'],
    brainheart: ['쓰러진 그날,', '치료비 **준비돼 있나요?**', '뇌·심장 병은 예고 없이 와요'],
    simple: ['병이 있어도', '**가입될까요?**', '아픈 적 있는 분도 볼 수 있는 보장이에요'],
    health: ['큰 병 걸리면', '지금 보험으로 **될까요?**', '빈 곳은 아프고 나서야 보여요'],
    life: ['내가 없을 때,', '가족은 **괜찮을까요?**', '남은 가족의 생활, 생각해 보셨어요?'],
    annuity: ['은퇴 후 매달,', '얼마가 **들어오나요?**', '월급이 끊긴 뒤를 지금 준비해요'],
    dollar: ['내 돈, 원화로만', '**모아도 될까요?**', '달러로 나눠 두는 방법도 있어요'],
    driver: ['사고 한 번에', '**벌금·합의금**까지?', '운전대를 잡는 분이라면 꼭 보세요'],
    kids: ['아이가 아플 때,', '**지금 보험**으로 될까요?', '아이 보험, 한 번 같이 봐요'],
    etc: ['지금 내 보험,', '정말 **충분할까요?**', '빈 곳은 아프고 나서야 보여요']
  };
  function hookOf(p) {
    var k = p.kind || '', t = (p.cat || '') + ' ' + (p.title || '');
    if (!HOOK[k]) k = /암/.test(t) ? 'cancer' : /간병|요양|치매/.test(t) ? 'care' : /뇌|심장|혈관/.test(t) ? 'brainheart' : /운전|자동차/.test(t) ? 'driver' : /연금|노후/.test(t) ? 'annuity' : /달러/.test(t) ? 'dollar' : /종신|사망/.test(t) ? 'life' : /어린이|자녀|태아/.test(t) ? 'kids' : 'etc';
    return { k: k, h: HOOK[k] };
  }
  function shortL(t, n) { return cutW(sents(t)[0] || t, n); }
  /* 셀프 체크 한 줄 — 64자까지는 그대로, 길면 「, 」「 — 」 마디 앞에서(괄호 속에서 안 끊음 · 뜻이 반만 남지 않게) */
  function chkCut(t) {
    t = ('' + (t || '')).replace(/\s+/g, ' ').trim(); if (t.length <= 64) return t;
    var ps = t.split(/(?:, | — )/), out = ps[0], k;
    if (out.length > 64) return cutW(t, 48);
    for (k = 1; k < ps.length && (out + ', ' + ps[k]).length <= 48; k++) out += ', ' + ps[k];
    return out;
  }
  function longPlan(p) {
    var tq = trustQ(p), nums = okNums(p), mp = maxPick(nums), hk = hookOf(p);
    return {
      chip: p.isNew ? (p.mlabel ? p.mlabel + ' · ' : '') + '새로 나온 보장' : '보장 소식', kind: hk.k,
      hook1: hk.h[0], hook2: hk.h[1], hookSub: hk.h[2], news: p.mkNews || NEWS[hk.k] || null,
      title: p.title || '',
      big: mp, gains: gainRows(nums, mp),
      story: p.story && p.story.text ? { who: ('' + (p.story.who || '')).replace(/^(?:가상\s*사례\s*:|예를\s*들어\s*:?)\s*/, ''), text: shortL(p.story.text, 70) } : null,
      get: (p.get || []).slice(0, 3).map(chkCut),
      not: (p.not || []).slice(0, 2).map(function (t) { return chkCut(sents(t)[0] || t); }),
      ask: tq.q, long: LONG.mode === 'long'
    };
  }
  function wrapL(x, t, w) {
    var out = [], words = ('' + (t || '')).replace(/[ \t\r\n]+/g, ' ').trim().split(' '), cur = '', k, ch;   /* 붙는 빈칸(\u00a0)은 살려 둠 — 숫자 덩이가 안 갈라지게 */
    for (k = 0; k < words.length; k++) {
      var wd = words[k], test = cur ? cur + ' ' + wd : wd;
      if (x.measureText(test).width <= w) { cur = test; continue; }
      if (cur) { out.push(cur); cur = ''; }
      if (x.measureText(wd).width <= w) { cur = wd; continue; }
      for (ch = 0; ch < wd.length; ch++) { if (x.measureText(cur + wd.charAt(ch)).width > w && cur) { out.push(cur); cur = ''; } cur += wd.charAt(ch); }
    }
    if (cur) out.push(cur);
    /* 문장부호만 다음 줄로 떨어지지 않게 */
    for (k = 1; k < out.length; k++) if (/^[.,?!)」』]/.test(out[k])) { out[k - 1] += out[k].charAt(0); out[k] = out[k].slice(1).trim(); if (!out[k]) { out.splice(k, 1); k--; } }
    /* 마지막 줄에 한두 글자만 홀로 남지 않게 — 앞줄 끝 낱말을 같이 내린다 */
    var nL = out.length;
    if (nL >= 2 && out[nL - 1].replace(/[.,?!)」』]/g, '').length <= 2) {
      var pw = out[nL - 2].split(' ');
      if (pw.length >= 2) { var mv = pw.pop(), cand = mv + ' ' + out[nL - 1]; if (x.measureText(cand).width <= w) { out[nL - 2] = pw.join(' '); out[nL - 1] = cand; } }
    }
    return out;
  }
  function rr(x, X, Y, W, H, r, fill) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); x.fillStyle = fill; x.fill(); }
  /* 글 한 덩이 — dry 면 높이만 잰다 */
  function txt(x, dry, t, X, Y, W, font, color, lh) {
    x.font = font + LF; var L = wrapL(x, t, W), k;
    if (!dry) { x.fillStyle = color; x.textBaseline = 'top'; for (k = 0; k < L.length; k++) x.fillText(L[k], X, Y + k * lh); }
    return L.length * lh;
  }
  /* 그림 한 칸 — 16:9 · 둥근 모서리 · 가운데 맞춰 채움. 그림이 없으면 자리도 안 잡는다 */
  function pic(x, dry, slot, X, y, W) {
    var g = longImg(slot); if (!g) return 0;
    var H = Math.round(W * 9 / 16);
    if (!dry) {
      var iw = g.width, ih = g.height, r = W / H, sw, sh, sx, sy;
      if (iw / ih > r) { sh = ih; sw = ih * r; sx = (iw - sw) / 2; sy = 0; } else { sw = iw; sh = iw / r; sx = 0; sy = (ih - sh) / 2.5; }
      x.save(); x.beginPath(); x.moveTo(X + 36, y); x.arcTo(X + W, y, X + W, y + H, 36); x.arcTo(X + W, y + H, X, y + H, 36); x.arcTo(X, y + H, X, y, 36); x.arcTo(X, y, X + W, y, 36); x.closePath(); x.clip();
      x.drawImage(g, sx, sy, sw, sh, X, y, W, H); x.restore();
    }
    return H;
  }
  /* 「**말**」 을 강조색으로 — 한 줄 안에서만 */
  function hlLine(x, dry, t, X, Y, font, base, hi) {
    var parts = ('' + t).split('**'), xx = X, k; x.font = font + LF; x.textBaseline = 'top';
    for (k = 0; k < parts.length; k++) { if (!parts[k]) continue; if (!dry) { x.fillStyle = k % 2 ? hi : base; x.fillText(parts[k], xx, Y); } xx += x.measureText(parts[k]).width; }
    return xx - X;
  }
  function longPaint(x, dry, D) {
    var W = LW - LP * 2, y = 0, i, h, X = LP;
    /* ① 표지 — 사장님 말씀 「확 와닿게 해봐 !!!!!!」: 잡지 표지처럼 그림을 화면 가득(4:5), 아래를 어둡게 덮고 그 위에 큰 물음.
       물음 글씨는 한 줄이 폭을 넘지 않을 때까지 줄여서 가장 크게(최대 116px). */
    var g = longImg('hero'), CH = g ? Math.round(LW * 5 / 4) : 820, fs = 116;
    while (fs > 72 && Math.max(hlLine(x, true, D.hook1, 0, 0, '900 ' + fs + 'px', '', ''), hlLine(x, true, D.hook2, 0, 0, '900 ' + fs + 'px', '', '')) > W) fs -= 4;
    var lh = Math.round(fs * 1.16), subY = CH - 96 - 46, h2Y = subY - 36 - lh, h1Y = h2Y - lh;
    if (!dry) {
      x.fillStyle = LC.navy; x.fillRect(0, 0, LW, CH);
      if (g) {
        var iw = g.width, ih = g.height, r = LW / CH, sw, sh, sx, sy;
        if (iw / ih > r) { sh = ih; sw = ih * r; sx = (iw - sw) / 2; sy = 0; } else { sw = iw; sh = iw / r; sx = 0; sy = (ih - sh) / 3; }
        x.drawImage(g, sx, sy, sw, sh, 0, 0, LW, CH);
        var gr = x.createLinearGradient(0, CH * 0.28, 0, CH); gr.addColorStop(0, 'rgba(11,27,58,0)'); gr.addColorStop(0.55, 'rgba(11,27,58,.82)'); gr.addColorStop(1, 'rgba(11,27,58,.97)');
        x.fillStyle = gr; x.fillRect(0, 0, LW, CH);
        var gt = x.createLinearGradient(0, 0, 0, 220); gt.addColorStop(0, 'rgba(0,0,0,.35)'); gt.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gt; x.fillRect(0, 0, LW, 220);
      }
      x.font = '800 30px' + LF; var cw = x.measureText(D.chip).width + 48;
      rr(x, X, 72, cw, 60, 30, '#FFD43B'); x.fillStyle = LC.navy; x.textBaseline = 'middle'; x.font = '800 30px' + LF; x.fillText(D.chip, X + 24, 72 + 31);
      x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 24; x.shadowOffsetY = 4;
      hlLine(x, false, D.hook1, X, h1Y, '900 ' + fs + 'px', '#FFFFFF', '#FFD43B');
      hlLine(x, false, D.hook2, X, h2Y, '900 ' + fs + 'px', '#FFFFFF', '#FFD43B');
      x.restore();
      x.font = '700 42px' + LF; x.fillStyle = '#D5DEEE'; x.textBaseline = 'top'; x.fillText(D.hookSub, X, subY);
    }
    y = CH + 96;
    /* ② 📰 실제 뉴스 — 겁 주기(진짜 보도·통계만, 출처·날짜 붙임) */
    if (D.news) {
      /* 숫자 덩이(「28만 8천 명」「370만 원」)가 두 줄로 갈라지지 않게 빈칸을 붙는 빈칸으로 */
      var N2 = { h: ('' + D.news.h).replace(/(약|평균|최대|월)? ?(\d[\d,]*(?:만|천)?) (?=\d|원|명|천)/g, function (m0, a0, b0) { return (a0 ? a0 + '\u00a0' : '') + b0 + '\u00a0'; }).replace(/(\d[\d,]*(?:만|천)?) (?=\d|원|명|천)/g, '$1\u00a0'), s: D.news.s, src: D.news.src }, nh1 = txt(x, true, N2.h, 0, 0, W - 112, '900 56px', LC.ink, 74), nh2 = txt(x, true, N2.s, 0, 0, W - 112, '600 34px', LC.body, 52), nb = 44 + 52 + 30 + nh1 + 22 + nh2 + 30 + 2 + 24 + 30 + 44, ny0 = y;
      if (!dry) {
        rr(x, X, ny0, W, nb, 28, '#FAF7F0'); x.fillStyle = '#1F2937'; x.fillRect(X, ny0, W, 10);
        var n3 = ny0 + 44; x.font = '900 30px' + LF; var bw = x.measureText('📰 실제 뉴스').width + 40;
        rr(x, X + 56, n3, bw, 52, 8, '#E03131'); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText('📰 실제 뉴스', X + 76, n3 + 27); n3 += 52 + 30;
        n3 += txt(x, false, N2.h, X + 56, n3, W - 112, '900 56px', LC.ink, 74) + 22;
        n3 += txt(x, false, N2.s, X + 56, n3, W - 112, '600 34px', LC.body, 52) + 30;
        x.fillStyle = '#D6D0C4'; x.fillRect(X + 56, n3, W - 112, 2); n3 += 2 + 24;
        x.font = '500 26px' + LF; x.fillStyle = LC.sub; x.textBaseline = 'top'; x.fillText('출처 · ' + N2.src, X + 56, n3);
      }
      y += nb + 88;
    }
    /* ②+ 해결 — 「걱정 마세요, 이렇게 해결해 드릴게요」 → 이 보장 */
    if (!dry) { x.textBaseline = 'top'; x.font = '900 60px' + LF; x.fillStyle = LC.ink; x.fillText('걱정 마세요.', X, y); }
    hlLine(x, dry, '**이렇게 해결해 드릴게요** 👇', X, y + 78, '900 60px', LC.ink, LC.blue);
    y += 78 + 60 + 44;
    if (!dry) { x.fillStyle = LC.blue; x.font = '800 32px' + LF; x.textBaseline = 'top'; x.fillText('그래서 나온 보장', X, y); }
    y += 52;
    y += txt(x, dry, D.title, X, y, W, '900 56px', LC.ink, 76) + 56;
    /* ③ 「최대 얼마!」 — 이 보장 하나로 받을 수 있는 돈(약관 근거 숫자만 · maxPick) */
    if (D.big) {
      var B = D.big, money = /원|달러/.test(B.big), BIG = B.big + '!', nf = 168;
      x.font = '900 ' + nf + 'px' + LF; while (nf > 84 && x.measureText(BIG).width > W - 112) { nf -= 6; x.font = '900 ' + nf + 'px' + LF; }
      if (money) {
        if (!dry) {
          rr(x, X, y, W, 132, 34, LC.gray);
          x.textBaseline = 'middle'; x.font = '700 36px' + LF; x.fillStyle = LC.sub; x.fillText('이 보장이 없으면', X + 48, y + 67);
          x.font = '900 84px' + LF; x.fillStyle = '#ADB5BD'; x.textAlign = 'right'; x.fillText('0원', X + W - 48, y + 70); x.textAlign = 'left';
        }
        y += 132 + 20;
      }
      var lbh = B.label ? txt(x, true, B.label, 0, 0, W - 112, '800 38px', '#fff', 54) : 0, gh = 0, k3;
      for (k3 = 0; k3 < D.gains.length; k3++) gh += txt(x, true, D.gains[k3], 0, 0, W - 160, '600 32px', '#fff', 46) + 16;
      var ph = B.pre ? 62 : 0, cy0 = y, chH = 48 + 58 + 24 + ph + nf + 8 + lbh + (gh ? 40 + 2 + 32 + gh : 0) + 24 + 36 + 48;
      if (!dry) {
        var gg = x.createLinearGradient(0, cy0, 0, cy0 + chH); gg.addColorStop(0, '#1B64DA'); gg.addColorStop(1, '#0B3D91');
        rr(x, X, cy0, W, chH, 44, gg);
        var yy = cy0 + 48; x.font = '800 30px' + LF; var tw = x.measureText('이 보장 하나로').width + 44;
        rr(x, X + 56, yy, tw, 58, 29, '#F03E3E'); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.fillText('이 보장 하나로', X + 78, yy + 30); yy += 58 + 24;
        x.textBaseline = 'top';
        if (B.pre) { x.font = '800 48px' + LF; x.fillStyle = '#fff'; x.fillText(B.pre, X + 56, yy); yy += ph; }
        x.save(); x.shadowColor = 'rgba(0,0,0,.25)'; x.shadowBlur = 18; x.font = '900 ' + nf + 'px' + LF; x.fillStyle = '#FFD43B'; x.fillText(BIG, X + 48, yy); x.restore(); yy += nf + 8;
        if (B.label) yy += txt(x, false, B.label, X + 56, yy, W - 112, '800 38px', '#fff', 54);
        if (gh) {
          yy += 40; x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(X + 56, yy, W - 112, 2); yy += 2 + 32;
          for (k3 = 0; k3 < D.gains.length; k3++) { x.font = '900 32px' + LF; x.fillStyle = '#FFD43B'; x.fillText('✓', X + 56, yy); yy += txt(x, false, D.gains[k3], X + 104, yy, W - 160, '600 32px', '#fff', 46) + 16; }
        }
        yy += 24; x.font = '500 26px' + LF; x.fillStyle = '#BFD4FF'; x.fillText('약관 기준' + (B.base ? ' · ' + B.base : '') + ' · 가입 내용에 따라 달라요', X + 56, yy);
      }
      y += chH + 96;
    }
    /* ④⑤⑥ 📖 길게 판 — 사장님 말씀 2026-12-13 「긴 버전도 해줘 너무 좋다. 두가지 버전으로 하고」
       짧게(물음 하나 + 연락 단추)와 길게(셀프 체크 · 예를 들어 · 꼭 알아 두세요까지)를 창 맨 위에서 고른다. */
    if (D.long) {
      if (D.get.length) {
        if (!dry) { x.fillStyle = LC.ink; x.font = '900 56px' + LF; x.textBaseline = 'top'; x.fillText('내 보험에도 있나요?', X, y); x.fillStyle = LC.sub; x.font = '600 32px' + LF; x.fillText('3초 셀프 체크 — 하나라도 「글쎄?」 면 꼭 물어보세요', X, y + 74); }
        y += 74 + 64;
        for (i = 0; i < D.get.length; i++) {
          var gth = txt(x, true, D.get[i], 0, 0, W - 140, '700 40px', LC.ink, 58); h = Math.max(104, 36 + gth + 36);
          if (!dry) { rr(x, X, y, W, h, 28, LC.gray); x.strokeStyle = LC.blue; x.lineWidth = 5; x.strokeRect(X + 36, y + h / 2 - 22, 44, 44); txt(x, false, D.get[i], X + 108, y + (h - gth) / 2, W - 140, '700 40px', LC.ink, 58); }
          y += h + 20;
        }
        y += 76;
      }
      if (D.story) {
        h = pic(x, dry, 'story', X, y, W); if (h) y += h + 28;
        var sth = txt(x, true, '“' + D.story.text + '”', 0, 0, W - 112, '700 44px', LC.ink, 64), ssh = 56 + 44 + sth + 20 + 40 + 56, ssy = y;
        if (!dry) {
          rr(x, X, ssy, W, ssh, 40, LC.blueBg);
          x.font = '800 30px' + LF; x.fillStyle = LC.blue; x.textBaseline = 'top'; x.fillText('예를 들어' + (D.story.who ? ' · ' + D.story.who : ''), X + 56, ssy + 56);
          txt(x, false, '“' + D.story.text + '”', X + 56, ssy + 56 + 44, W - 112, '700 44px', LC.ink, 64);
          x.font = '500 28px' + LF; x.fillStyle = LC.sub; x.fillText('가상 사례예요. 실제로 받는 금액은 가입 내용에 따라 달라요.', X + 56, ssy + 56 + 44 + sth + 20);
        }
        y += ssh + 76;
      }
      if (D.not.length) {
        var nnh = 52 + 52, k4;
        for (k4 = 0; k4 < D.not.length; k4++) nnh += txt(x, true, D.not[k4], 0, 0, W - 148, '600 36px', LC.body, 54) + 20;
        nnh += 32; var nny = y;
        if (!dry) {
          rr(x, X, nny, W, nnh, 36, LC.amberBg);
          var nn2 = nny + 52; x.font = '800 32px' + LF; x.fillStyle = LC.amber; x.textBaseline = 'top'; x.fillText('⚠ 꼭 알아 두세요', X + 56, nn2); nn2 += 52;
          for (k4 = 0; k4 < D.not.length; k4++) { x.fillStyle = LC.amber; x.font = '800 36px' + LF; x.fillText('·', X + 56, nn2); nn2 += txt(x, false, D.not[k4], X + 92, nn2, W - 148, '600 36px', LC.body, 54) + 20; }
        }
        y += nnh + 88;
      }
    }
    /* ④~⑦ 사장님 말씀 「글이 너무 많은데 이거 가지고 고객이 나한테 연락을 절대 안 할 거야」 →
       설명(셀프 체크 · 사례 · 꼭 알아 두세요 상자 · 긴 물음)은 다 걷고, 물음 하나 + 연락 단추 하나만.
       궁금증은 남겨 두고 답은 연락해서 — 단, 「꼭 알아 두세요」 첫 줄은 작은 글씨 한 줄로 남김(정직). */
    if (!dry) { x.fillStyle = '#E03131'; x.font = '800 36px' + LF; x.textBaseline = 'top'; x.fillText('빈 곳은 아프고 나서야 보여요', X, y); }
    y += 36 + 24;
    hlLine(x, dry, '내 보험엔 이게 **있을까요?**', X, y, '900 68px', LC.ink, LC.blue);
    y += 68 + 52;
    y = paintCta(x, dry, y);
    if (D.not.length && !D.long) { y += txt(x, dry, '※ ' + D.not[0], X, y, W, '500 28px', LC.sub, 42) + 64; }
    else y += 32;
    return paintMe(x, dry, y);
  }
  /* 연락 상자 — 「본인인증 한 번이면, 어떤 궁금한 것도 답변 드릴 수 있어요」 (상품 한 장 · 오늘의 한 장 같이) */
  function paintCta(x, dry, y) {
    var W = LW - LP * 2, X = LP;
    var CTA1 = '본인인증 한 번이면,', CTA2 = ['어떤 궁금한 것도', '답변 드릴 수 있어요'];   /* 「있어요」 가 홀로 남지 않게 줄을 손으로 나눔 */
    var ch = 64 + 80 + 76 * 2 + 40 + 76 + 56, cy = y;
    if (!dry) {
      rr(x, X, cy, W, ch, 44, LC.blue);
      x.textBaseline = 'top'; x.font = '900 60px' + LF; x.fillStyle = '#fff'; x.fillText(CTA1, X + 56, cy + 64);
      x.fillStyle = '#FFD43B'; x.fillText(CTA2[0], X + 56, cy + 64 + 80); x.fillText(CTA2[1], X + 56, cy + 64 + 80 + 76);
      var by2 = cy + 64 + 80 + 152 + 40; rr(x, X + 56, by2, W - 112, 76, 38, '#FFFFFF');
      x.fillStyle = LC.blue; x.font = '800 36px' + LF; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText('「궁금해요」 한 마디만 보내 주세요', X + W / 2, by2 + 39); x.textAlign = 'left'; x.textBaseline = 'top';
    }
    y += ch + 40;
    return y;
  }
  /* 보내는 사람 — 내 사진 · 이름 · 한마디(이 기기에만) */
  function paintMe(x, dry, y) {
    var W = LW - LP * 2, X = LP;
    /* ⑧ 보내는 사람 */
    var nm = meName(), ph = 168;
    if (!dry) {
      if (MEIMG) { x.save(); x.beginPath(); x.arc(X + ph / 2, y + ph / 2, ph / 2, 0, Math.PI * 2); x.clip(); var iw = MEIMG.width, ih = MEIMG.height, sz = Math.min(iw, ih); x.drawImage(MEIMG, (iw - sz) / 2, 0, sz, sz, X, y, ph, ph); x.restore(); }
      else { x.beginPath(); x.arc(X + ph / 2, y + ph / 2, ph / 2, 0, Math.PI * 2); x.fillStyle = LC.gray; x.fill(); x.font = '64px' + LF; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText('🙂', X + ph / 2, y + ph / 2 + 4); x.textAlign = 'left'; }
      x.textBaseline = 'top'; x.font = '500 30px' + LF; x.fillStyle = LC.sub; x.fillText('보내는 사람', X + ph + 40, y + 14);
      x.font = '800 44px' + LF; x.fillStyle = LC.ink; x.fillText(nm ? '안녕하세요, ' + nm + '입니다' : '안녕하세요 :)', X + ph + 40, y + 56);
    }
    var sayH = txt(x, true, meSay(), 0, 0, W - ph - 40, '500 32px', LC.body, 48);
    if (!dry) txt(x, false, meSay(), X + ph + 40, y + 116, W - ph - 40, '500 32px', LC.body, 48);
    y += Math.max(ph, 116 + sayH) + 96;
    return y;
  }
  function longCanvas(D) {
    var c = document.createElement('canvas'), x = c.getContext('2d');
    var paint = D && D.pol ? polPaint : longPaint;
    c.width = LW; c.height = 10; var H = Math.ceil(paint(x, true, D));
    c.height = H; x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, LW, H);
    paint(x, false, D); return c;
  }
  var LEN_KEY = 'apex_inw_len_v1';
  var LONG = { P: null, url: '', imgs: {}, busy: '', mode: 'short' };
  try { if (localStorage.getItem(LEN_KEY) === 'long') LONG.mode = 'long'; } catch (e) {}
  /* ── 🖼 그림 세 장(머리 · 걱정 · 사례) — 사장님 말씀 「이미지를 만들어서 삽입해서 해줘야지, 확 와닿으니까」 (판 X834)
     CRM 카드뉴스가 쓰는 그 그림 만들기(cnImgFetch · Gemini)를 그대로 부른다. 한 장 창이 열리면 빈 칸을 차례로 만든다.
     ★ 그림에 글자·숫자·로고를 넣지 말라고 꼭 붙인다(숫자는 약관 근거 글로만). 실제 사람·병원 이름 없음.
     ★ 직접 올린 사진이 있으면 그것을 둔다. 그림은 이 기기 화면에만(상품별로 잠깐 기억) — 서버에 안 올린다. */
  var PIC_SLOTS = ['hero'];   /* 짧게 판 — 표지 한 장(화면 가득) */
  /* 📖 길게 판(상품)은 사례 그림(16:9)도 한 장 더 — 사례 글이 있을 때만 */
  function slotsOf(P) { return (!P || P._pol || LONG.mode !== 'long' || !(P.story && P.story.text)) ? PIC_SLOTS : ['hero', 'story']; }
  function longImg(slot) { var P = LONG.P, m = P && LONG.imgs[P.id || P.title]; return m && m[slot] ? m[slot].img : null; }
  function picScene(P) {
    var t = (P.cat || '') + ' ' + (P.title || '');
    if (/암/.test(t)) return { hero: '진료를 마치고 병원 로비에서 가족과 손을 꼭 잡고 안도하는 한국인 40대 여성과 남편', worry: '병원 대기실 창가에 앉아 생각에 잠긴 한국인 중년 여성, 손에 서류 봉투' };
    if (/간병|요양|치매|돌봄/.test(t)) return { hero: '병실 침대 옆에서 어르신의 손을 잡아 주는 간병인과 안심한 표정의 딸', worry: '부모님 병실 앞 복도에서 휴대폰 메모를 보며 걱정하는 한국인 50대 딸' };
    if (/뇌|심장|혈관|순환/.test(t)) return { hero: '회복 중인 한국인 60대 아버지와 함께 공원을 천천히 걷는 가족', worry: '가슴에 손을 얹고 잠시 멈춰 선 한국인 50대 남성, 출근길' };
    if (/운전|자동차|교통/.test(t)) return { hero: '안전하게 주차한 차 옆에서 미소 짓는 한국인 40대 운전자', worry: '비 오는 밤 운전대를 잡고 긴장한 한국인 운전자' };
    if (/어린이|자녀|태아|아이/.test(t)) return { hero: '거실에서 아이를 안고 웃는 한국인 30대 부부', worry: '밤에 열이 나는 아이 이마에 손을 얹은 한국인 엄마' };
    if (/연금|노후|종신|저축|달러|사망/.test(t)) return { hero: '노을 지는 공원 벤치에서 여유롭게 이야기하는 한국인 60대 부부', worry: '식탁에서 가계부와 고지서를 보며 생각에 잠긴 한국인 50대 부부' };
    if (/수술|입원|치료/.test(t)) return { hero: '퇴원하는 날 병원 앞에서 가족과 웃는 한국인 50대 남성', worry: '입원 수속 서류를 들고 병원 복도에 선 한국인 40대 남성' };
    return { hero: '따뜻한 자연광의 거실에서 함께 웃으며 이야기하는 한국인 40대 부부', worry: '창가에서 차 한 잔을 들고 생각에 잠긴 한국인 40대' };
  }
  function picPrompt(slot, P) {
    if (P && P._pol) return polScene(P._pol) + ' — 감정이 확 느껴지는 순간, cinematic photorealistic photography, moody natural light, shallow depth of field, Korean people, vertical 4:5 portrait composition, subject in the upper two thirds, darker calm lower third, ' +
      'no graphic medical scenes, no blood, absolutely no text, no letters, no numbers, no logos, no watermarks, no hospital or company names.';
    var sc = picScene(P), st = P.story && P.story.text ? sents(P.story.text)[0] : '', who = P.story && P.story.who ? ('' + P.story.who).replace(/^(?:가상\s*사례\s*:|예를\s*들어\s*:?)\s*/, '') : '';
    /* 표지는 「확 와닿게」 — 안도하는 장면 말고, 걱정이 스치는 바로 그 순간(감정) · 세로 4:5 · 아래 1/3 은 글이 올라가니 비워 둠 */
    if (slot === 'hero') return sc.worry + ' — 감정이 확 느껴지는 순간, cinematic photorealistic photography, moody natural light, shallow depth of field, Korean people, vertical 4:5 portrait composition, subject in the upper two thirds, darker calm lower third, ' +
      'no graphic medical scenes, no blood, absolutely no text, no letters, no numbers, no logos, no watermarks, no hospital or company names.';
    var b = slot === 'worry' ? sc.worry : ('이야기 장면 — ' + (who ? who + ', ' : '') + (st || sc.hero));
    return b + ' — 따뜻하고 희망적인 분위기, photorealistic editorial photography, natural soft light, Korean people, horizontal 16:9 composition, ' +
      'no graphic medical scenes, absolutely no text, no letters, no numbers, no logos, no watermarks, no hospital or company names.';
  }
  function picFetch(prompt, slot) {
    var ar = slot === 'story' ? '16:9' : '4:5';   /* 표지는 세로 4:5 · 사례는 가로 16:9 */
    var models = ['gemini-2.5-flash-image', 'gemini-flash-latest'];
    function tryAt(k, cfg) {
      return cnImgFetch(models[k], prompt, cfg)['catch'](function (e) {
        var m = '' + ((e && e.message) || '');
        if (cfg && /imageConfig|aspect|Unknown name|Invalid JSON payload/i.test(m)) return tryAt(k, null);
        if (k + 1 < models.length && (/not.?found|unsupported|invalid|permission|404/i.test(m) || e.status === 404)) return tryAt(k + 1, cfg);
        throw e;
      });
    }
    return tryAt(0, { imageConfig: { aspectRatio: ar } });
  }
  function picSet(slot, url, mine) {
    var P = LONG.P; if (!P) return;
    var key = P.id || P.title, im = new Image();
    im.onload = function () { (LONG.imgs[key] = LONG.imgs[key] || {})[slot] = { img: im, url: url, mine: mine ? 1 : 0 }; if (LONG.P === P) longShow(); };
    im.src = url;
  }
  function picCan() { try { return typeof cnImgFetch === 'function' && typeof geminiReady === 'function' && geminiReady(); } catch (e) { return false; } }
  window.inwPicGen = function (force) {
    var P = LONG.P; if (!P || LONG.busy) return;
    if (!picCan()) { toastS('그림을 만들려면 설정에서 Gemini 연결이 필요해요 — 「🖼 직접 올리기」 로 사진을 넣을 수도 있어요.', 6000); return; }
    var key = P.id || P.title, have = LONG.imgs[key] || {};
    var todo = slotsOf(P).filter(function (s) { return force ? !(have[s] && have[s].mine) : !have[s]; });
    if (!todo.length) return;
    var i = 0;
    (function next() {
      if (LONG.P !== P || i >= todo.length) { LONG.busy = ''; if (LONG.P === P) longShow(); return; }
      var slot = todo[i++]; LONG.busy = slot + ' ' + i + '/' + todo.length; longShow();
      picFetch(picPrompt(slot, P), slot).then(function (u) { picSet(slot, u, false); next(); }, function (e) {
        var m = '' + ((e && e.message) || e);
        LONG.busy = ''; longShow();
        toastS('그림을 못 만들었어요 — ' + (/quota|rate|429|exhausted|exceeded/i.test(m) ? '무료 한도 초과, 잠시 뒤 다시 눌러 주세요' : m.slice(0, 120)), 7000);
      });
    })();
  };
  window.inwPicPick = function (slot) { var f = document.getElementById('inwPicFile'); if (!f) return; f.setAttribute('data-slot', slot); f.value = ''; f.click(); };
  window.inwPicFile = function (inp) {
    var f = inp && inp.files && inp.files[0], slot = inp && inp.getAttribute('data-slot'); if (!f || !slot) return;
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        var W = slot === 'story' ? 1280 : 1080, H = slot === 'story' ? 720 : 1350, r = W / H, sw = im.width, sh = im.height, cw, ch;   /* 표지 4:5 · 사례 16:9 */
        if (sw / sh > r) { ch = sh; cw = sh * r; } else { cw = sw; ch = sw / r; }
        var c = document.createElement('canvas'); c.width = W; c.height = H;
        c.getContext('2d').drawImage(im, (sw - cw) / 2, (sh - ch) / 3, cw, ch, 0, 0, W, H);
        picSet(slot, c.toDataURL('image/jpeg', 0.88), true);
      };
      im.src = '' + rd.result;
    };
    rd.readAsDataURL(f);
  };
  window.inwPicDel = function (slot) { var P = LONG.P, m = P && LONG.imgs[P.id || P.title]; if (m) delete m[slot]; longShow(); };
  function longCss() {
    if (document.getElementById('inwLongCss')) return;
    var s = document.createElement('style'); s.id = 'inwLongCss';
    s.textContent = [
      '#inwLong{position:fixed;top:0;left:0;right:0;bottom:0;z-index:99990;background:rgba(15,23,42,.72);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;-webkit-overflow-scrolling:touch}',
      '#inwLong .box{background:#fff;max-width:560px;width:100%;margin:16px;border-radius:20px;padding:16px;box-sizing:border-box;font-size:15px;line-height:1.55;color:#191F28}',
      '#inwLong .hd{display:flex;align-items:center;gap:8px;margin-bottom:10px}#inwLong .hd b{flex:1;font-size:17px}',
      '#inwLong button{min-height:44px;border-radius:12px;border:0;padding:0 14px;font-weight:800;cursor:pointer;background:#1B64DA;color:#fff;font-size:15px}',
      '#inwLong button.g{background:#F2F4F6;color:#191F28}',
      '#inwLong .acts{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}#inwLong .acts button{flex:1;min-width:140px}',
      '#inwLong .me{display:flex;gap:8px;flex-wrap:wrap;align-items:center;background:#EBF3FF;border-radius:14px;padding:10px;margin-bottom:10px}',
      '#inwLong .me input{min-height:44px;border:1.5px solid #B9D1F5;border-radius:10px;padding:0 10px;font-size:15px;box-sizing:border-box;background:#fff}',
      '#inwLong .me input.nm{width:120px}#inwLong .me input.say{flex:1;min-width:160px}',
      '#inwLong img.pv{width:100%;display:block;border-radius:12px;border:1px solid #E5E8EB}',
      '#inwLong .tip{font-size:14px;color:#4E5968;margin:6px 0 0}',
      '#inwLong .pic{background:#F7F8FA;border-radius:14px;padding:10px;margin-bottom:10px}#inwLong .pic .row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}#inwLong .pic .row button{flex:1;min-width:96px}',
      '#inwLong .pic .bz{color:#1B64DA;font-weight:700}#inwLong button[disabled]{opacity:.5}',
      '#inwLong .rp{margin:12px 0 0;border:1.5px solid #B9D1F5;border-radius:14px;background:#F5F9FF;overflow:hidden}#inwLong .rp summary{min-height:44px;display:flex;align-items:center;flex-wrap:wrap;gap:4px;padding:8px 12px;font-weight:900;font-size:16px;color:#1B64DA;cursor:pointer}#inwLong .rp summary span{font-weight:600;font-size:14px;color:#4E5968}',
      '#inwLong .rh{font-size:14px;color:#4E5968;padding:0 12px 8px}#inwLong .rs{font-weight:900;font-size:15px;padding:10px 12px 4px;color:#191F28;border-top:1px solid #DCE7F7;margin-top:4px}',
      '#inwLong .rr{background:#fff;margin:0 10px 8px;border-radius:12px;padding:10px 12px;border:1px solid #E5E8EB}#inwLong .rl{font-size:14px;font-weight:800;color:#1B64DA;margin-bottom:4px}#inwLong .rt{font-size:15px;color:#191F28;margin-bottom:8px}#inwLong .rr button{width:100%}',
      '#inwPick{position:fixed;top:0;left:0;right:0;bottom:0;z-index:99991;background:rgba(15,23,42,.72);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;-webkit-overflow-scrolling:touch}',
      '#inwWho{position:fixed;top:0;left:0;right:0;bottom:0;z-index:99992;background:rgba(15,23,42,.72);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;-webkit-overflow-scrolling:touch}',
      '#inwPick .box{background:#fff;max-width:560px;width:100%;margin:16px;border-radius:20px;padding:16px;box-sizing:border-box;font-size:15px;line-height:1.5;color:#191F28}',
      '#inwWho .box{background:#fff;max-width:560px;width:100%;margin:16px;border-radius:20px;padding:16px;box-sizing:border-box;font-size:15px;line-height:1.5;color:#191F28}',
      '#inwPick .hd{display:flex;align-items:center;gap:8px;margin-bottom:6px}#inwPick .hd b{flex:1;font-size:17px}#inwPick .sub{font-size:14px;color:#4E5968;margin-bottom:10px}',
      '#inwWho .hd{display:flex;align-items:center;gap:8px;margin-bottom:6px}#inwWho .hd b{flex:1;font-size:17px}#inwWho .sub{font-size:14px;color:#4E5968;margin-bottom:10px}',
      '#inwPick button{min-height:44px;border-radius:12px;border:0;padding:0 14px;font-weight:800;cursor:pointer;background:#F2F4F6;color:#191F28;font-size:15px}',
      '#inwWho button{min-height:44px;border-radius:12px;border:0;padding:0 14px;font-weight:800;cursor:pointer;background:#F2F4F6;color:#191F28;font-size:15px}',
      '#inwPick input.q{width:100%;min-height:44px;border:1.5px solid #B9D1F5;border-radius:12px;padding:0 12px;font-size:16px;box-sizing:border-box;margin-bottom:8px}',
      '#inwWho input.q{width:100%;min-height:44px;border:1.5px solid #B9D1F5;border-radius:12px;padding:0 12px;font-size:16px;box-sizing:border-box;margin-bottom:8px}',
      '#inwPick .chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}#inwPick .chips button{font-size:14px;padding:0 12px}#inwPick .chips button.on{background:#1B64DA;color:#fff}',
      '#inwWho .chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}#inwWho .chips button{font-size:14px;padding:0 12px}#inwWho .chips button.on{background:#1B64DA;color:#fff}',
      '#inwPick .ls{display:flex;flex-direction:column;gap:6px}#inwPick .it{display:flex;align-items:center;gap:10px;text-align:left;background:#fff;border:1px solid #E5E8EB;padding:10px 12px;min-height:56px}',
      '#inwWho .ls{display:flex;flex-direction:column;gap:6px}#inwWho .it{display:flex;align-items:center;gap:10px;text-align:left;background:#fff;border:1px solid #E5E8EB;padding:10px 12px;min-height:56px}',
      '#inwPick .it .ic{font-size:22px}#inwPick .it .tx{flex:1;min-width:0}#inwPick .it b{display:block;font-size:15px;line-height:1.4}#inwPick .it small{display:block;font-size:13px;color:#4E5968;font-weight:600}#inwPick .it em{font-style:normal;color:#E03131;font-weight:900}#inwPick .it .go{color:#1B64DA;font-size:14px;white-space:nowrap}',
      '#inwWho .it .ic{font-size:22px}#inwWho .it .tx{flex:1;min-width:0}#inwWho .it b{display:block;font-size:15px;line-height:1.4}#inwWho .it small{display:block;font-size:13px;color:#4E5968;font-weight:600}#inwWho .it em{font-style:normal;color:#E03131;font-weight:900}#inwWho .it .go{color:#1B64DA;font-size:14px;white-space:nowrap}',
      '#inwPick .em{padding:16px;text-align:center;color:#4E5968}',
      '#inwWho .em{padding:16px;text-align:center;color:#4E5968}',
      '#inwLong .sent{margin:12px 0 0;border:1.5px solid #FFD8A8;border-radius:14px;background:#FFF9F0;padding:10px 12px}#inwLong .sent .st{font-weight:900;font-size:16px;color:#191F28}#inwLong .sent .st small{display:block;font-weight:600;font-size:14px;color:#4E5968}#inwLong .sent>button{width:100%;margin-top:8px;background:#F76707;color:#fff}#inwLong .sent .sr{font-size:14px;color:#191F28;background:#fff;border:1px solid #F1E3D3;border-radius:10px;padding:8px 10px;margin-top:6px}#inwLong .sent .sr b{color:#E8590C}#inwLong .sent .sh{font-size:13px;color:#4E5968;margin-top:6px}#inwLong .sent .rb{display:block;width:100%;margin-top:6px;min-height:44px;border:0;border-radius:10px;background:#1A56DB;color:#fff;font-weight:900;font-size:14px;cursor:pointer}#inwLong .sent .rb.g{background:#F2F4F6;color:#191F28}#inwWho .it em{font-style:normal;font-weight:900;color:#1A56DB}',
      '#inwWho .it .go{background:#F76707;color:#fff;border-radius:10px;padding:6px 12px}#inwWho .it[disabled]{opacity:.5}',
      '#inwLong .msg{background:#F7F8FA;border-radius:14px;padding:10px;margin-bottom:10px}#inwLong .msg .len{margin:8px 0}#inwLong .msg textarea{width:100%;box-sizing:border-box;border:1.5px solid #B9D1F5;border-radius:12px;padding:10px;font-size:15px;line-height:1.55;font-family:inherit;resize:vertical}#inwLong .msg .acts{margin:6px 0 0}',
      '#inwLong .len{display:flex;gap:4px;background:#F2F4F6;border-radius:14px;padding:4px;margin-bottom:10px}#inwLong .len button{flex:1;background:transparent;color:#4E5968}#inwLong .len button.on{background:#fff;color:#1B64DA;box-shadow:0 1px 4px rgba(0,0,0,.12)}'
    ].join('');
    document.head.appendChild(s);
  }
  function longShow() {
    var P = LONG.P; if (!P) return;
    var c = longCanvas(P._pol ? polD(P._pol) : longPlan(P)); LONG.c = c; LONG.url = c.toDataURL('image/png');
    var el = document.getElementById('inwLong');
    if (!el) { longCss(); el = document.createElement('div'); el.id = 'inwLong'; el.onclick = function (e) { if (e.target === el) window.inwLongClose(); }; document.body.appendChild(el); }
    var lg = LONG.mode === 'long';
    el.innerHTML = '<div class="box"><div class="hd"><b>' + (P._pol ? '📜 오늘의 한 장' : '📜 고객에게 보낼 한 장') + '</b><button class="g" onclick="inwLongClose()">닫기</button></div>' +
      '<div class="len"><button class="' + (lg ? '' : 'on') + '" onclick="inwLen(\'short\')">⚡ 짧게 · 한눈에</button><button class="' + (lg ? 'on' : '') + '" onclick="inwLen(\'long\')">📖 길게 · 자세히</button></div>' +
      '<div class="me">👤 <input class="nm" type="text" placeholder="이름" value="' + E(meName()) + '" onchange="inwMeSet(\'name\',this.value)">' +
      '<input class="say" type="text" placeholder="' + E(meSay()) + '" value="' + E(ME.say) + '" onchange="inwMeSet(\'say\',this.value)">' +
      '<button class="g" onclick="inwMePick()">' + (ME.photo ? '사진 바꾸기' : '🖼 내 사진') + '</button></div>' +
      picBar() +
      '<div class="acts"><button onclick="inwLongSave()">⬇ 이미지 저장</button>' + (navigator.share ? '<button class="g" onclick="inwLongShare()">📤 카톡으로 보내기</button>' : '') + '</div>' +
      msgHtml(P) +   /* 💬 판 X1026 — 카톡 문구 셋 고르기 */
      '<img class="pv" alt="고객에게 보낼 한 장" src="' + LONG.url + '">' +
      '<div class="tip">카톡 안에서 열어 저장이 안 되면 그림을 <b>꾹 눌러 저장</b>하세요. 사진·이름은 이 기기에만 저장돼요.</div>' +
      npHtml(P) +   /* 📰 판 X927 — 오래됨 알림 + 새 뉴스 모아줘 */
      sentHtml() +
      replyHtml(P) +
      (P._pol ? '' : '<div class="acts"><button class="g" onclick="inwLongCaro()">🃏 카드뉴스로 만들기(여러 장)</button><button class="g" onclick="inwProdPick()">📦 다른 상품 고르기</button></div>') +
      '<input type="file" id="inwMeFile" accept="image/*" style="display:none" onchange="inwMePhoto(this)">' +
      '<input type="file" id="inwPicFile" accept="image/*" style="display:none" onchange="inwPicFile(this)"></div>';
  }
  /* ══ 💬 카톡 문구 셋 — 짧게 · 물어보며 · 만나자고 (판 X1026) ══
     사장님 말씀 2026-12-17 「이미지 + 카톡 문구까지 맞추어서 … 내가 어떤 글을 선택할수 있도록」.
     ★ 다정하게 · 묻는 말을 섞어서 · 결론(「비과세입니다」 · 「받으실 수 있어요」) 없이 · 숫자 없이 · 고객 이름 없이(「고객님」).
     고른 말투는 이 기기에 기억 · 고친 글은 이 한 장에만. */
  var MSG_KEY = 'apex_inw_tone';
  var MSG = { tone: '', edit: {} };
  function msgTopic(P) {
    if (P && P._pol) { var k = polStrip(P._pol.kicker || ''); return /^(오늘의|정책) 소식$|^보험 소식$/.test(k) || !k ? polStrip((P._pol.hook || [])[0] || P.title || '이번') : k; }
    var c = polStrip((P && P.cat) || ''); return c ? c + ' 보장' : '보장';
  }
  var MSG_TONES = [['short', '💬 짧게'], ['ask', '🙋 물어보며'], ['meet', '☕ 만나자고']];
  function msgText(P, tone) {
    var T = '「' + msgTopic(P) + '」';
    if (tone === 'short') return '고객님, 오늘 ' + T + ' 소식이 있어서 한 장으로 정리해 봤어요.\n시간 되실 때 한번 보세요 :)';
    if (tone === 'meet') return '고객님, 한 번 챙겨 보시면 좋을 ' + T + ' 소식이라 보내 드려요.\n다음에 잠깐 차 한잔하면서 고객님 것도 같이 봐 드릴까요?';
    return '고객님, 잘 지내셨어요?\n오늘 ' + T + ' 소식이 나와서 생각나 보내 드려요.\n혹시 이 부분 한 번 챙겨 보셨을까요?\n사람마다 달라서요, 궁금하시면 편하게 물어봐 주세요.';
  }
  function msgTone() { if (!MSG.tone) { try { MSG.tone = localStorage.getItem(MSG_KEY) || ''; } catch (e) {} } return /^(short|ask|meet)$/.test(MSG.tone) ? MSG.tone : 'ask'; }
  function msgId(P) { return (P && (P.id || P.title)) + '|' + msgTone(); }
  function msgNow() { var P = LONG.P; if (!P) return ''; var k = msgId(P); return MSG.edit.hasOwnProperty(k) ? MSG.edit[k] : msgText(P, msgTone()); }
  function msgHtml(P) {
    var t = msgTone();
    return '<div class="msg" id="inwMsg"><b>💬 카톡 문구 고르기</b><div style="font-size:15px;color:#4E5968">고른 문구는 「카톡으로 보내기」 때 같이 복사돼요</div>' +
      '<div class="len">' + MSG_TONES.map(function (x) { return '<button class="' + (t === x[0] ? 'on' : '') + '" onclick="inwMsgTone(\'' + x[0] + '\')">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<textarea id="inwMsgT" rows="5" oninput="inwMsgEdit(this.value)">' + E(msgNow()) + '</textarea>' +
      '<div class="acts"><button class="g" onclick="inwMsgCopy()">📋 문구 복사</button></div></div>';
  }
  window.inwMsgTone = function (k) {
    MSG.tone = k; try { localStorage.setItem(MSG_KEY, k); } catch (e) {}
    var el = document.getElementById('inwMsg'); if (el && LONG.P) el.outerHTML = msgHtml(LONG.P);
  };
  window.inwMsgEdit = function (v) { if (LONG.P) MSG.edit[msgId(LONG.P)] = '' + v; };
  window.inwMsgCopy = function () { var t = msgNow(); if (t) copyT(t); };
  function picBar() {
    var P = LONG.P, have = (P && LONG.imgs[P.id || P.title]) || {}, N = { hero: '표지', story: '사례' };
    var slots = slotsOf(P);
    var n = slots.filter(function (s) { return have[s]; }).length;
    return '<div class="pic"><b>🖼 그림 ' + n + '/' + slots.length + '</b>' + (LONG.busy ? ' <span class="bz">✨ 그림 만드는 중… ' + E(LONG.busy.replace(/^\S+ /, '')) + ' (장당 5~15초)</span>' : '') +
      '<div class="row">' + (picCan() ? '<button class="g" onclick="inwPicGen(' + (n ? 'true' : 'false') + ')"' + (LONG.busy ? ' disabled' : '') + '>✨ ' + (n ? '그림 다시 만들기' : '그림 만들기') + '</button>' : '') +
      slots.map(function (s) { return '<button class="g" onclick="inwPicPick(\'' + s + '\')">📷 ' + N[s] + (have[s] ? ' 바꾸기' : ' 올리기') + '</button>'; }).join('') + '</div></div>';
  }
  function longName() { var d = new Date(); return (LONG.P && LONG.P._pol ? '오늘의한장_' : '고객소식_') + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }
  /* 그림 저장 · 카톡 보내기 — 한 장 · 🏠 보험 집 사진(판 X1010) 같이 쓰는 한 곳 */
  function cvSave(c, nm) {
    if (!c) return;
    if (typeof cnDownload === 'function') { cnDownload(c, nm); return; }
    var a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = nm + '.png'; document.body.appendChild(a); a.click(); setTimeout(function () { try { a.remove(); } catch (e) {} }, 1500);
  }
  function cvShare(c, nm, done) {
    if (!c || !navigator.share) return;
    c.toBlob(function (b) {
      try {
        var f = new File([b], nm + '.png', { type: 'image/png' });
        if (navigator.canShare && !navigator.canShare({ files: [f] })) { cvSave(c, nm); if (done) done(); return; }
        navigator.share({ files: [f] }).then(function () { if (done) done(); })['catch'](function () {});
      } catch (e) { cvSave(c, nm); if (done) done(); }
    }, 'image/png');
  }
  window.inwLongSave = function () { cvSave(LONG.c, longName()); };
  window.inwLongShare = function () { var t = msgNow(); if (t) { copyT(t); } cvShare(LONG.c, longName()); };   /* 💬 판 X1026 — 문구도 같이 복사(카톡에서 그림 아래 붙여 넣기) */
  window.inwLongClose = function () { window.inwWhoClose(); var el = document.getElementById('inwLong'); if (el) el.parentNode.removeChild(el); LONG.c = null; };
  window.inwLongCaro = function () { var P = LONG.P; window.inwLongClose(); window.inwCaro(P); };
  /* 사진·이름을 바꾸면 한 장도 다시 그린다 */
  window.inwLen = function (m) {
    LONG.mode = m === 'long' ? 'long' : 'short'; LONG.userSet = true;
    try { localStorage.setItem(LEN_KEY, LONG.mode); } catch (e) {}
    longShow(); if (picCan()) window.inwPicGen(false);
  };
  window.inwOpen = function (P) {
    if (!P || !P.title) { toastS('고객 화면 글이 없는 상품이에요.'); return; }
    openP(P);
  };
  function openP(P) {
    LONG.P = P;
    try { var vp = LONG.userSet ? '' : verPick(); if (vp) LONG.mode = vp; } catch (eV) {}   /* ⚡📖 판 X956 — 답장이 더 잘 오는 판으로(직접 고르면 그대로) */
    var go2 = function () { try { longShow(); if (picCan()) window.inwPicGen(false); } catch (e) { toastS('한 장을 그리지 못했어요 — ' + (e && e.message || e)); } };
    LONG.forCid = LONG.nextCid || ''; LONG.nextCid = '';   /* 📌 판 X1030 — 이분께 열었으면 「이분께 보냈어요」 한 번에 */
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('800 68px Pretendard'), document.fonts.load('500 40px Pretendard')]).then(go2, go2);
    else go2();
  }

  /* ══ 📜 오늘의 한 장 — 정책·상품 뉴스 (판 X834) ══
     사장님 말씀 2026-12-13 「정책 상품 뉴스도 마찬가지로 하게 해주고, 정책 뉴스 → 오늘의 한장으로 정말 이쁘게 만들어줘 !
     각자 자리에 만드는거야」 → 상품은 상품전략기 「📣 고객뉴스」, 정책은 정책·상품 뉴스 화면(오늘의 카드뉴스 위 · 올린 소식마다)에서.
     글은 그 자리에 이미 있는 것만 쓴다 — 오늘의 카드뉴스 주제(CARD_NEWS_POOL · AI 로 만든 캐러셀) · 대표가 올린 소식 · 정책 표(한눈에 보기).
     ★ 새 숫자를 만들지 않는다. 출처 줄과 「제도·금액은 바뀔 수 있어요」 를 꼭 붙인다. 심의 문구 없음(고객 1:1 직접 전달용 · 사장님 결정). */
  function polStrip(t) { return ('' + (t == null ? '' : t)).replace(/\*\*/g, '').replace(/[ \t]+/g, ' ').replace(/^\s+|\s+$/g, ''); }
  function polDate() {
    var d = new Date(Date.now() + 9 * 3600 * 1000);
    return d.getUTCFullYear() + '. ' + (d.getUTCMonth() + 1) + '. ' + d.getUTCDate() + ' (' + '일월화수목금토'.charAt(d.getUTCDay()) + ')';
  }
  /* 제목 한 줄 → 표지 두 줄(「 — 」 · 쉼표 · 가운데 낱말 앞) */
  function polHook(t) {
    t = polStrip(t).replace(/\n/g, ' '); if (!t) return [''];
    var m = t.match(/^(.{4,}?)\s+[—–-]\s+(.{2,})$/); if (m) return [m[1], m[2]];
    var c = t.indexOf(', '); if (c >= 4 && c < t.length - 4) return [t.slice(0, c + 1), t.slice(c + 2)];
    if (t.length <= 12) return [t];
    var w = t.split(' '), best = 1, bd = 1e9, acc = 0, k;
    for (k = 0; k < w.length - 1; k++) { acc += w[k].length + 1; var dd = Math.abs(acc - t.length / 2); if (dd < bd) { bd = dd; best = k + 1; } }
    return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
  }
  /* 정책 표(bizNewsAllTopics)에서 같은 주제의 「한눈에 보기」 — 낱말이 주제 이름에 맞을 때만(헛짝 금지) */
  function polOver(kicker, pts) {
    if (typeof bizNewsAllTopics !== 'function') return null;
    var T = [], best = null, bs = 0;
    try { T = bizNewsAllTopics() || []; } catch (e) { return null; }
    var kw = polStrip(kicker).split(/[·\s,]+/).filter(function (w) { return w.length >= 2; });
    T.forEach(function (tp) {
      var ti = '' + (tp.title || ''), hay = ti + ' ' + (tp.overview || []).join(' '), sc = 0, hit = 0;
      kw.forEach(function (w) { if (ti.indexOf(w) >= 0) { sc += 3; hit++; } else if (hay.indexOf(w) >= 0) sc += 1; });
      (pts || []).forEach(function (p) { if (p.k && hay.indexOf(p.k) >= 0) sc += 2; });
      if (hit && sc > bs) { bs = sc; best = tp; }
    });
    if (!best || !(best.overview || []).length) return null;
    return { title: polStrip(best.title), lines: best.overview.slice(0, 3).map(polStrip) };
  }
  /* 오늘의 카드뉴스(지금 화면에 떠 있는 주제) → 오늘의 한 장 */
  function polFromCN() {
    if (typeof cardnewsSlides !== 'function') return null;
    var S = []; try { S = cardnewsSlides().filter(function (sl) { return sl && !sl._me; }); } catch (e) { return null; }
    if (!S.length) return null;
    var M = function (sl) { return typeof cnMagText === 'function' ? cnMagText(sl) : { k: sl.mk || sl.kicker || '', t: sl.mt || sl.hook || sl.k || sl.title || '', s: sl.ms || sl.d || sl.sub || '' }; };
    var LY = function (sl) { return typeof cnLayout === 'function' ? cnLayout(sl) : (sl.layout || (sl.t === 'cover' ? 'cover' : sl.t === 'cta' ? 'cta' : 'point')); };
    var ai = typeof CN !== 'undefined' && CN.ai && CN.ai.length, it = null;
    if (!ai && typeof cardnewsPick === 'function') { try { it = cardnewsPick(); } catch (e) { it = null; } }
    var cm = M(S[0]), pts = [], cta = '', src = '';
    S.slice(1).forEach(function (sl) {
      var L = LY(sl);
      if (L === 'cover' || L === 'cta') { if (sl.cta) cta = '' + sl.cta; return; }
      var m = M(sl), k = polStrip(m.t).replace(/\n/g, ' '), d = polStrip(m.s).replace(/\n/g, ' ');
      if (k || d) pts.push({ k: k, d: d });
    });
    if (it && it.cta) cta = '' + it.cta;
    try { if (typeof cnSrcOf === 'function') src = '' + (cnSrcOf() || ''); } catch (e) {}
    if (!src && it && it.src) src = '' + it.src;
    var kicker = it ? polStrip(it.kicker) : polStrip(cm.k).replace(/^[^\s가-힣A-Za-z0-9]+\s*/, '');
    var hook = polStrip(it ? it.hook : cm.t).split('\n').map(polStrip).filter(Boolean);
    if (hook.length === 1) hook = polHook(hook[0]);
    if (!hook.length || !pts.length) return null;
    return { pol: 1, kicker: kicker || '오늘의 소식', ic: it && it.ic ? it.ic : '', hook: hook, pts: pts, cta: polStrip(cta), src: polStrip(src), over: polOver(kicker, pts), tag: '' };
  }
  /* 대표가 올린 소식 하나 → 오늘의 한 장 (제목 · 내용 문장 · 출처 그대로) */
  function polFromExtra(i) {
    var ex = []; try { ex = typeof bizNewsExtra === 'function' ? bizNewsExtra() : []; } catch (e) { ex = []; }
    var it = ex[i | 0]; if (!it || !it.title) return null;
    var desc = '' + (it.desc || ''), m = desc.match(/출처:\s*([^·\n]+)/), body = polStrip(desc.replace(/출처:[^\n]*/g, ''));
    var pts = sents(body).map(polStrip).filter(function (t) { return t.length >= 4; }).slice(0, 5).map(function (t) { return { k: '', d: t }; });
    var src = m ? polStrip(m[1]) : (it.url ? ('' + it.url).replace(/^https?:\/\//, '').split('/')[0] : '');
    var kicker = '정책 소식'; try { if (typeof bizNewsCatName === 'function' && bizNewsCatName(it.cat)) kicker = bizNewsCatName(it.cat); } catch (e) {}
    if (!pts.length) pts = [{ k: '', d: polStrip(it.title) }];
    return { pol: 1, kicker: kicker, ic: '📰', hook: polHook(it.title), pts: pts, cta: '', src: src, over: polOver(it.title, pts), tag: polStrip(it.tag || ''), when: polStrip(it.date || '') };
  }
  /* 짧게/길게에 맞춰 한 벌 — 짧게: 핵심 3개(설명 한 문장) · 길게: 5개까지 + 한눈에 보기 + 이렇게 해 보세요 */
  function polD(B) {
    var lg = LONG.mode === 'long', D = {}, k;
    for (k in B) if (B.hasOwnProperty(k)) D[k] = B[k];
    D.long = lg; D.date = polDate();
    D.pts = (B.pts || []).slice(0, lg ? 5 : 3).map(function (p) { return { k: p.k, d: lg ? p.d : (p.k ? cutW(sents(p.d)[0] || p.d, 46) : cutW(p.d, 60)) }; });
    if (!lg) { D.over = null; D.cta = ''; }
    return D;
  }
  function polScene(D) {
    var t = (D.kicker || '') + ' ' + (D.hook || []).join(' ');
    if (/연금|노후|IRP|퇴직/.test(t)) return '저녁 식탁에서 연금 안내 우편물을 펼쳐 보며 생각에 잠긴 한국인 60대 부부';
    if (/건강보험|건보|병원비|실손|의료/.test(t)) return '병원 수납 창구 앞에서 영수증을 들고 잠시 멈춰 선 한국인 50대 여성';
    if (/다자녀|출산|양육|아이|자녀/.test(t)) return '거실 바닥에서 아이들과 서류를 펼쳐 보는 한국인 30대 부부';
    if (/장려금|기초|생계|복지|중위소득/.test(t)) return '늦은 밤 식탁에서 가계부를 정리하며 계산기를 두드리는 한국인 40대 엄마';
    if (/정책자금|노란우산|사장|소상공인|법인|사업/.test(t)) return '가게 문을 닫은 뒤 계산대에서 장부를 보며 생각에 잠긴 한국인 50대 사장님';
    if (/예금|ISA|숨은|계좌|금리|대출|카드|저축/.test(t)) return '창가 테이블에서 휴대폰 은행 앱과 통장을 번갈아 보는 한국인 40대';
    return '창가 식탁에서 휴대폰 뉴스를 보며 생각에 잠긴 한국인 40대 부부';
  }
  function polPaint(x, dry, D) {
    var W = LW - LP * 2, X = LP, y = 0, i, k;
    /* ① 표지 — 오늘의 한 장 머리띠(이름 · 날짜) + 그림 화면 가득 + 큰 물음(둘째 줄은 노란색) */
    var g = longImg('hero'), CH = g ? Math.round(LW * 5 / 4) : 960, HL = D.hook, fs = 112, lines;
    for (;;) {
      x.font = '900 ' + fs + 'px' + LF; lines = [];
      for (i = 0; i < HL.length; i++) { var w2 = wrapL(x, HL[i], W); for (k = 0; k < w2.length; k++) lines.push({ t: w2[k], hi: HL.length > 1 ? i > 0 : k > 0 }); }
      if (lines.length <= Math.max(2, HL.length) || fs <= 68) break;
      fs -= 4;
    }
    var lh = Math.round(fs * 1.18), subY = CH - 96 - 42, top0 = subY - 44 - lh * lines.length;
    if (!dry) {
      var bg = x.createLinearGradient(0, 0, LW, CH); bg.addColorStop(0, '#0B2447'); bg.addColorStop(1, '#19376D'); x.fillStyle = bg; x.fillRect(0, 0, LW, CH);
      if (g) {
        var iw = g.width, ih = g.height, r = LW / CH, sw, sh, sx, sy;
        if (iw / ih > r) { sh = ih; sw = ih * r; sx = (iw - sw) / 2; sy = 0; } else { sw = iw; sh = iw / r; sx = 0; sy = (ih - sh) / 3; }
        x.drawImage(g, sx, sy, sw, sh, 0, 0, LW, CH);
        var gr = x.createLinearGradient(0, CH * 0.3, 0, CH); gr.addColorStop(0, 'rgba(11,27,58,0)'); gr.addColorStop(0.55, 'rgba(11,27,58,.84)'); gr.addColorStop(1, 'rgba(11,27,58,.97)');
        x.fillStyle = gr; x.fillRect(0, 0, LW, CH);
        var gt = x.createLinearGradient(0, 0, 0, 260); gt.addColorStop(0, 'rgba(0,0,0,.5)'); gt.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gt; x.fillRect(0, 0, LW, 260);
      } else {
        x.save(); x.globalAlpha = 0.07; x.fillStyle = '#FFFFFF';
        x.beginPath(); x.arc(LW - 120, 260, 300, 0, Math.PI * 2); x.fill();
        x.beginPath(); x.arc(LW - 40, 560, 170, 0, Math.PI * 2); x.fill();
        x.beginPath(); x.arc(140, CH - 40, 220, 0, Math.PI * 2); x.fill();
        x.restore();
      }
      /* 머리띠 — 신문 이름처럼 */
      x.textBaseline = 'top'; x.font = '900 44px' + LF; x.fillStyle = '#FFFFFF'; x.fillText('오늘의 한 장', X, 64);
      x.font = '600 30px' + LF; x.fillStyle = '#D5DEEE'; x.textAlign = 'right'; x.fillText(D.date || polDate(), X + W, 74); x.textAlign = 'left';
      x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(X, 132, W, 3); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(X, 140, W, 1);
      var chip = (D.ic ? D.ic + ' ' : '') + D.kicker; x.font = '800 30px' + LF; var cw = x.measureText(chip).width + 48;
      rr(x, X, 172, cw, 60, 30, '#FFD43B'); x.fillStyle = LC.navy; x.textBaseline = 'middle'; x.fillText(chip, X + 24, 172 + 31);
      if (D.tag || D.when) {
        var tg = [D.tag, D.when].filter(Boolean).join(' · '); x.font = '700 28px' + LF; var tw2 = x.measureText(tg).width + 40;
        x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 2; x.beginPath(); x.moveTo(X + cw + 16 + 30, 172); x.arcTo(X + cw + 16 + tw2, 172, X + cw + 16 + tw2, 232, 30); x.arcTo(X + cw + 16 + tw2, 232, X + cw + 16, 232, 30); x.arcTo(X + cw + 16, 232, X + cw + 16, 172, 30); x.arcTo(X + cw + 16, 172, X + cw + 16 + tw2, 172, 30); x.closePath(); x.stroke();
        x.fillStyle = '#FFFFFF'; x.fillText(tg, X + cw + 36, 172 + 31);
      }
      x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 24; x.shadowOffsetY = 4; x.textBaseline = 'top'; x.font = '900 ' + fs + 'px' + LF;
      for (i = 0; i < lines.length; i++) { x.fillStyle = lines[i].hi ? '#FFD43B' : '#FFFFFF'; x.fillText(lines[i].t, X, top0 + i * lh); }
      x.restore();
      x.font = '700 40px' + LF; x.fillStyle = '#D5DEEE'; x.textBaseline = 'top';
      x.fillText(D.long ? '꼭 알아 둘 ' + D.pts.length + '가지, 끝까지 보세요 👇' : '1분이면 다 봐요 👇', X, subY);
    }
    y = CH + 96;
    /* ② 꼭 알아 둘 N가지 — 번호 카드 */
    if (!dry) { x.fillStyle = LC.blue; x.font = '800 32px' + LF; x.textBaseline = 'top'; x.fillText('POINT', X, y); }
    y += 50;
    hlLine(x, dry, '꼭 알아 둘 **' + D.pts.length + '가지**', X, y, '900 64px', LC.ink, LC.blue);
    y += 64 + 44;
    var NW = 128, TW = W - 56 * 2 - NW;
    for (i = 0; i < D.pts.length; i++) {
      var P2 = D.pts[i], kh = P2.k ? txt(x, true, P2.k, 0, 0, TW, '900 46px', LC.ink, 62) : 0, dfont = P2.k ? '600 36px' : '700 40px', dlh = P2.k ? 54 : 58;
      var dh = P2.d ? txt(x, true, P2.d, 0, 0, TW, dfont, LC.body, dlh) : 0, ch2 = Math.max(160, 52 + kh + (kh && dh ? 14 : 0) + dh + 52), cy2 = y;
      if (!dry) {
        rr(x, X, cy2, W, ch2, 36, i % 2 ? '#F7F9FC' : '#EEF4FF');
        x.font = '900 68px' + LF; x.fillStyle = LC.blue; x.textBaseline = 'top'; x.fillText((i < 9 ? '0' : '') + (i + 1), X + 48, cy2 + 46);
        x.fillStyle = 'rgba(27,100,218,.18)'; x.fillRect(X + 48 + NW - 24, cy2 + 48, 3, ch2 - 96);
        var ty = cy2 + 52;
        if (P2.k) ty += txt(x, false, P2.k, X + 56 + NW, ty, TW, '900 46px', LC.ink, 62) + (dh ? 14 : 0);
        if (P2.d) txt(x, false, P2.d, X + 56 + NW, ty, TW, dfont, P2.k ? LC.body : LC.ink, dlh);
      }
      y += ch2 + 22;
    }
    y += 70;
    /* ③ 📖 길게 — 한눈에 보기(정책 표) · 이렇게 해 보세요 */
    if (D.long && D.over && D.over.lines.length) {
      var oh = 56 + 44 + 40 + 28, ok;
      for (ok = 0; ok < D.over.lines.length; ok++) oh += txt(x, true, D.over.lines[ok], 0, 0, W - 148, '600 36px', LC.body, 54) + 22;
      oh += 34; var oy = y;
      if (!dry) {
        rr(x, X, oy, W, oh, 36, '#E5E8EB'); rr(x, X + 3, oy + 3, W - 6, oh - 6, 34, '#FFFFFF');
        var o2 = oy + 56; x.font = '800 32px' + LF; x.fillStyle = LC.blue; x.textBaseline = 'top'; x.fillText('📌 한눈에 보기', X + 56, o2);
        o2 += 44; x.font = '600 28px' + LF; x.fillStyle = LC.sub; x.fillText(cutW(D.over.title, 34), X + 56, o2);
        o2 += 40 + 28;
        for (ok = 0; ok < D.over.lines.length; ok++) {
          x.beginPath(); x.arc(X + 70, o2 + 26, 7, 0, Math.PI * 2); x.fillStyle = LC.blue; x.fill();
          o2 += txt(x, false, D.over.lines[ok], X + 92, o2, W - 148, '600 36px', LC.body, 54) + 22;
        }
      }
      y += oh + 56;
    }
    if (D.long && D.cta) {
      var th2 = txt(x, true, D.cta, 0, 0, W - 112, '800 44px', LC.ink, 62), tbh = 52 + 46 + th2 + 52, tby = y;
      if (!dry) {
        rr(x, X, tby, W, tbh, 36, LC.amberBg);
        x.font = '800 32px' + LF; x.fillStyle = LC.amber; x.textBaseline = 'top'; x.fillText('💡 이렇게 해 보세요', X + 56, tby + 52);
        txt(x, false, D.cta, X + 56, tby + 52 + 46, W - 112, '800 44px', LC.ink, 62);
      }
      y += tbh + 88;
    }
    /* ④ 내 경우엔? → 연락 상자 */
    if (!dry) { x.fillStyle = '#E03131'; x.font = '800 36px' + LF; x.textBaseline = 'top'; x.fillText('알고만 있어도 달라져요', X, y); }
    y += 36 + 24;
    hlLine(x, dry, '내 경우엔 **어떻게 될까요?**', X, y, '900 68px', LC.ink, LC.blue);
    y += 68 + 52;
    y = paintCta(x, dry, y);
    y += txt(x, dry, '출처 · ' + (D.src || '공공기관 발표') + ' · 제도·금액은 바뀔 수 있어요. 신청 조건은 기관에서 꼭 확인하세요.', X, y, W, '500 28px', LC.sub, 42) + 64;
    return paintMe(x, dry, y);
  }
  /* ── 여는 단추 — 각자 자리에 ──
     ⓐ 정책·상품 뉴스 맨 위(오늘의 카드뉴스 위) 「📜 오늘의 한 장」 → 지금 떠 있는 주제로
     ⓑ 직접 올린 소식마다 카드뉴스 단추 옆 「📜 한 장」 → 그 소식으로 */
  window.inwPolOpen = function () {
    var D = polFromCN(); if (!D) { toastS('오늘의 소식을 못 찾았어요 — 새로고침해 주세요.'); return; }
    openP({ id: 'pol:' + D.hook.join(' '), title: D.hook.join(' '), _pol: D });
  };
  window.inwPolExtra = function (i) {
    var D = polFromExtra(i); if (!D) { toastS('그 소식을 찾지 못했어요.'); return; }
    openP({ id: 'pol:x:' + D.hook.join(' '), title: D.hook.join(' '), _pol: D });
  };

  /* ══ 💬 「궁금해요」 답장 오면 이렇게 (판 X868) ══
     사장님 말씀 2026-12-13 「궁금해요 답장대본부터 같이하자」
     한 장 맨 아래 「「궁금해요」 한 마디만 보내 주세요」 를 보고 고객이 답하면 — 그다음 말을 순서대로.
     ★ 숫자를 넣지 않는다(고객은 한 장의 숫자를 이미 봤다) · 다정하게, 질문을 섞어서 · 결정은 천천히.
     ★ 갈래마다 「무엇이 궁금한지」 한 마디만 다르고, 순서(첫 답장 → 본인인증 → 빈 곳 한 가지 → 3일 뒤)는 같다. */
  var REPLY = {
    cancer: ['암 진단비가 한 번 나오고 끝나는지, 치료비까지 받을 수 있는지', '진단비만 있는지, 치료비도 들어 있는지'],
    care: ['입원하거나 돌봄이 필요할 때 간병비가 나오는지', '간병 보장이 들어 있는지, 어떤 경우에 나오는지'],
    brainheart: ['뇌·심장 쪽은 진단비가 어디까지 나오는지', '뇌·심장 보장이 좁게 들어 있는지, 넓게 들어 있는지'],
    simple: ['아픈 적이 있어도 가입할 수 있는지', '지금 건강 상태로 볼 수 있는 보장이 무엇인지'],
    health: ['큰 병이나 수술 때 지금 보험으로 충분한지', '수술·입원 보장이 어떻게 들어 있는지'],
    life: ['내가 없을 때 가족에게 무엇이 남는지', '사망보장이 어떻게, 언제까지 들어 있는지'],
    annuity: ['은퇴 뒤에 매달 얼마가 들어오는지', '지금 준비된 연금이 어느 정도인지'],
    dollar: ['원화로만 모아도 괜찮은지', '달러로 나눠 둘 만한 돈이 있는지'],
    driver: ['사고 났을 때 벌금·합의금까지 되는지', '운전자 보장이 지금 기준에 맞게 들어 있는지'],
    kids: ['아이가 아플 때 지금 보험으로 되는지', '아이 보험에 빠진 곳이 없는지'],
    etc: ['지금 내 보험이 정말 충분한지', '빠진 곳이나 겹치는 곳이 없는지']
  };
  function replyOf(P) {
    var pol = !!(P && P._pol), r, topic;
    if (pol) { r = ['이 제도가 내 경우엔 어떻게 되는지', '어떤 조건에 해당되시는지']; topic = polStrip(P._pol.kicker || P.title || '') || '이번'; }
    else { r = REPLY[hookOf(P || {}).k] || REPLY.etc; topic = polStrip((P && P.cat) || '') || '보장'; }
    return {
      k: pol ? 'pol' : hookOf(P || {}).k,
      topic: topic,
      steps: [
        ['① 첫 답장', '궁금해해 주셔서 고마워요 😊\n' + r[0] + ' — 이걸 제일 많이들 물어보세요.\n고객님은 어떻게 되어 있는지, 같이 한번 볼까요?'],
        ['② 「네」 하면 — 본인인증 안내', '본인인증 한 번만 해 주시면, 지금 가입하신 보험을 제가 한눈에 정리해 드릴 수 있어요.\n그걸 보고 ' + r[1] + ' 바로 알려 드릴게요.\n편하실 때 「지금 괜찮아요」 한 마디만 주세요 🙂'],
        ['③ 정리해 보고 나서 — 빈 곳 한 가지만', '정리해 보니, 고객님은 [빈 곳 한 가지] 쪽이 비어 있어요.\n이 한 가지만 짧게 설명드려도 될까요?\n통화가 편하세요, 만나서가 편하세요?'],
        ['④ 3일 지나도 답이 없으면', '지난번 보내 드린 「' + topic + '」 소식, 혹시 보셨어요? 😊\n궁금한 게 하나라도 있으면 편하게 물어보세요. 기다릴게요!']
      ],
      obj: [
        ['보험은 이미 많아요', '많이 준비해 두셨네요 👍\n그런데 많아도 정작 필요한 칸이 비어 있거나, 같은 게 겹쳐 있을 때가 있어요.\n겹치는 건 없는지만 같이 볼까요?'],
        ['개인정보가 좀…', '그럼요, 조심하시는 게 맞아요.\n본인인증은 고객님 휴대폰에서 직접 하시는 거예요. 저는 정리만 해 드리고, 결정은 천천히 하셔도 돼요.\n그래도 불편하시면 궁금하신 것만 말로 물어보셔도 다 알려 드릴게요. 어느 쪽이 편하세요?'],
        ['지금은 바빠요', '그럼요! 바쁘실 땐 나중에 보셔도 돼요 🙂\n편하실 때 「지금 괜찮아요」 한 마디만 주시면, 그때 짧게 알려 드릴게요.']
      ]
    };
  }
  function replyHtml(P) {
    var R = replyOf(P); LONG.rp = [];
    var row = function (lb, t) {
      LONG.rp.push(t);
      return '<div class="rr"><div class="rl">' + E(lb) + '</div><div class="rt">' + E(t).replace(/\n/g, '<br>') + '</div>' +
        '<button class="g" onclick="inwRpCopy(' + (LONG.rp.length - 1) + ')">📋 복사</button></div>';
    };
    return '<details class="rp"' + (LONG.rpOpen ? ' open' : '') + ' ontoggle="inwRpT(this.open)"><summary>💬 「궁금해요」 답장 오면 이렇게 <span>— 눌러서 복사해 보내세요</span></summary>' +
      '<div class="rh">한 장 맨 아래 「「궁금해요」 한 마디만 보내 주세요」 를 보고 답이 오면, 이 순서대로 보내세요. <b>고객님</b> 자리에 이름을 넣으면 더 좋아요.</div>' +
      R.steps.map(function (s) { return row(s[0], s[1]); }).join('') +
      '<div class="rs">이런 말이 오면</div>' + R.obj.map(function (s) { return row('「' + s[0] + '」', s[1]); }).join('') + '</details>';
  }
  window.inwRpT = function (o) { LONG.rpOpen = !!o; };
  window.inwRpCopy = function (k) { var t = (LONG.rp || [])[k]; if (t) copyT(t); };
  function copyOld(t) {
    try { var a = document.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); document.body.removeChild(a); } catch (e) {}
  }
  function copyT(t) {
    var done = function () { toastS('복사했어요 — 카톡에 붙여넣으세요', 2500); };
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(done, function () { copyOld(t); done(); }); return; } } catch (e) {}
    copyOld(t); done();
  }

  /* ══ 📌 누구에게 보냈어요? → 3일 뒤 「한 번 더」 (판 X886) ══
     사장님 말씀 2026-12-14 「보낸 기록·3일 뒤」 — 한 장을 보낸 고객을 고르면
       ① 그 고객 접촉 기록(CM.meta.touch)에 「📣 한 장 — 「주제」 …」 카톡 한 줄,
       ② 다음 할 일(CM.meta.nx)에 3일 뒤 「답 없으면 한 번 더」 한 줄.
     ★ 새 표·새 저장 길을 안 만든다 — CRM 의 cmSave 한 번(접촉 기록 + 다음 할 일을 한꺼번에).
       오늘 화면(cmTodo) · 달력 · 고객 창이 이미 nx 를 읽어, 3일 뒤 「오늘 할 일」 에 저절로 선다.
     ★ 내 고객(cmIsMine)만 — CRM 에 이미 있는 분만. 광고 문의자 번호는 저장하지 않는다(준법 결정 그대로).
     ★ 명단·관리 기록을 다 읽기 전엔 적지 않는다 — 덜 읽은 쪽지로 저장하면 옛 접촉 기록을 덮는다.
     ★ 같은 주제를 같은 분께 또 보내면 「한 번 더」 줄을 하나 더 쌓지 않고 날짜만 옮긴다. */
  var WHO = { q: '', busy: '', tries: 0, tm: 0 };
  var SENT_TAG = '📣 한 장';
  var HOUSE_TAG = '🏠 보험 집';   /* 판 X1010 — 보험 집 사진 보낸 기록 꼬리 */
  function crmOk() { return typeof cmSave === 'function' && typeof cmOf === 'function' && typeof cmNextAll === 'function' && typeof cmNextPatch === 'function'; }
  function whoReady() { return crmOk() && typeof CM !== 'undefined' && !!CM.loaded && typeof OSC !== 'undefined' && !!OSC.loaded && !OSC.busy; }
  function whoMine() {
    var all = (typeof OSC !== 'undefined' && OSC.list) ? OSC.list : [], o = [], i;
    for (i = 0; i < all.length; i++) if (all[i] && all[i].id && typeof cmIsMine === 'function' && cmIsMine(all[i])) o.push(all[i]);
    return o;
  }
  function whoNm(c) { var n = ''; try { n = typeof cmName === 'function' ? cmName(c) : ''; } catch (e) {} return n || (c && c.name_masked) || '고객'; }
  function kToday() { return typeof cmToday === 'function' ? cmToday() : new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10); }
  function kPlus(n) { return new Date(new Date(kToday() + 'T00:00:00Z').getTime() + n * 86400000).toISOString().slice(0, 10); }
  function kDay(d) { var m = /^\d{4}-(\d\d)-(\d\d)$/.exec(d || ''); return m ? (+m[1]) + '월 ' + (+m[2]) + '일' : (d || ''); }
  function sentKey(P) { return '📣 「' + replyOf(P).topic + '」'; }
  function sentNote(P) { return (SENT_TAG + ' — 「' + replyOf(P).topic + '」 ' + (P && P._pol ? '오늘의 한 장' : '고객 소식') + ' 보냄 · ' + (LONG.mode === 'long' ? '📖 길게' : '⚡ 짧게')).slice(0, 140); }   /* ⚡📖 판 X956 */
  function sentWhat(P) { return (sentKey(P) + ' 한 장 — 답 없으면 한 번 더 (💬 대본 ④)').slice(0, 120); }
  /* 이분께 마지막으로 보낸 한 장 — touch 는 새 것이 맨 앞(cmTouchAdd 가 unshift) */
  function sentLast(id) {
    var m = null, L, i;
    try { m = typeof cmMetaOf === 'function' ? cmMetaOf(id, null) : null; } catch (e) { m = null; }
    L = (m && m.touch) || [];
    for (i = 0; i < L.length; i++) if (L[i] && ('' + (L[i].note || '')).indexOf(SENT_TAG) === 0) return L[i];
    return null;
  }
  function sentNext(id) {
    var L = [], i;
    try { L = cmNextAll(id) || []; } catch (e) { L = []; }
    for (i = 0; i < L.length; i++) if (L[i] && ('' + L[i].what).indexOf('📣 「') === 0) return L[i];
    return null;
  }
  /* 최근 14일 보낸 분 — 한 장 창 아래 짧게(다섯 분까지) */
  function sentRecent() {
    if (!whoReady()) return [];
    var M = whoMine(), o = [], from = kPlus(-14), i, t;
    for (i = 0; i < M.length; i++) { t = sentLast(M[i].id); if (t && (t.at >= from || flowOpen(M[i].id))) o.push({ c: M[i], t: t, nx: sentNext(M[i].id) }); }   /* 🤝 판 X906 — 약속·후속이 남은 분은 14일이 지나도 */
    o.sort(function (a, b) { return a.t.at < b.t.at ? 1 : (a.t.at > b.t.at ? -1 : 0); });
    return o;
  }
  function sentRows() {
    var R = sentRecent(), h = '', i, r, nt;
    for (i = 0; i < R.length && i < 5; i++) {
      r = R[i]; nt = ('' + r.t.note).replace(SENT_TAG + ' — ', '');
      var fx = flowRow(r); if (fx) { h += fx; continue; }   /* 🤝 판 X906 — 약속 · 결과 단계 */
      var ra = repliedAt(r.c.id, r.t);
      h += '<div class="sr"><b>' + E(whoNm(r.c)) + '</b>님 · ' + E(kDay(r.t.at)) + ' · ' + E(nt) +
        (ra ? ' → <b>💬 ' + E(kDay(ra)) + ' 답장 받음</b>' : (r.nx && r.nx.due ? (r.nx.due <= kToday() ? ' → <b>오늘 할 일에 떠 있어요</b>' : ' → <b>' + E(kDay(r.nx.due)) + '</b> 한 번 더') : '')) +
        (ra ? '<button type="button" class="rb g" onclick="inwPrepOpen(\'' + E(r.c.id) + '\')">🗂 상담 준비 한 장</button>' :
          '<button type="button" class="rb" onclick="inwReplyGo(\'' + E(r.c.id) + '\')">💬 답장 왔어요</button>' +
          (r.nx && r.nx.due && r.nx.due <= kToday() ? '<button type="button" class="rb g" onclick="inwAngleGo(\'' + E(r.c.id) + '\')">🔁 다른 이야기로 한 장</button>' : '')) + '</div>';
    }
    if (R.length > 5) h += '<div class="sh">그 밖에 ' + (R.length - 5) + '분 더 — 고객 창 접촉 기록에 다 남아 있어요.</div>';
    if (R.length) h += '<div class="sh">답장이 오면 「💬 답장 왔어요」 — 오늘 할 일이 「상담 약속 잡기」 로 바뀌어요.</div>';
    return h;
  }
  function sentHtml() {
    if (!crmOk()) return '';
    return '<div class="sent" id="inwSent"><div class="st">📌 누구에게 보냈어요?<small>보낸 분을 적어 두면 <b>3일 뒤</b> 오늘 할 일에 「한 번 더」 가 떠요</small></div>' +
      (LONG.forCid && nwsNm(LONG.forCid) ? '<button onclick="inwWhoGo(\'' + E(LONG.forCid) + '\')">📌 ' + E(nwsNm(LONG.forCid)) + '님께 보냈어요</button>' : '') +
      '<button onclick="inwWhoOpen()">👤 보낸 고객 적기</button>' + sentRows() + '</div>';
  }
  function sentRepaint() { var el = document.getElementById('inwSent'); if (el) el.outerHTML = sentHtml(); homeRe(); }   /* 🛰 판 X956 — 오늘 시트도 */
  function whoList() {
    var M = whoMine(), q = ('' + (WHO.q || '')).replace(/\s+/g, ''), o = [], i, tp = LONG.P ? replyOf(LONG.P).topic : '', RK = {};
    for (i = 0; i < M.length; i++) if (!q || whoNm(M[i]).replace(/\s+/g, '').indexOf(q) >= 0) { o.push(M[i]); RK[M[i].id] = whoRank(M[i], tp); }
    WHO.rk = RK;
    o.sort(function (a, b) {
      var ra = RK[a.id], rb = RK[b.id];
      if (ra.r !== rb.r) return ra.r - rb.r;          /* ⭐ 판 X895 — 이 갈래 안 보냈고 2주간 연락 없던 분 → 이 갈래 안 보낸 분 → 보낸 분 */
      if (ra.last !== rb.last) return ra.last < rb.last ? -1 : 1;
      var x = (sentLast(a.id) || {}).at || '', y = (sentLast(b.id) || {}).at || '';
      if (x !== y) return x < y ? -1 : 1;          /* 오래 안 보낸 분부터 — 안 보낸 분이 맨 위 */
      x = whoNm(a); y = whoNm(b); return x < y ? -1 : (x > y ? 1 : 0);
    });
    return o;
  }
  function whoRows() {
    if (!whoReady()) return '<div class="em">고객 명단을 불러오는 중이에요…' + (WHO.tries > 12 ? '<br>오래 걸리면 「고객」 화면을 한 번 열었다가 다시 눌러 주세요.' : '') + '</div>';
    var L = whoList(), h = '', i, c, t;
    if (!whoMine().length) return '<div class="em">아직 내 고객이 없어요 — 「고객 넣기」 에서 먼저 넣어 주세요.</div>';
    if (!L.length) return '<div class="em">「' + E(WHO.q) + '」 이름의 고객이 없어요.</div>';
    for (i = 0; i < L.length && i < 60; i++) {
      c = L[i]; t = sentLast(c.id);
      h += '<button class="it" onclick="inwWhoGo(\'' + E(c.id) + '\')"' + (WHO.busy ? ' disabled' : '') + '><span class="ic">👤</span><span class="tx"><b>' + E(whoNm(c)) + '</b>' +
        '<small>' + (WHO.rk && WHO.rk[c.id] && whoWhy(WHO.rk[c.id]) ? '<em>' + E(whoWhy(WHO.rk[c.id])) + '</em> · ' : '') + (t ? E(kDay(t.at)) + '에 한 장 보냄 · ' + E(('' + t.note).replace(SENT_TAG + ' — ', '')) : '아직 보낸 한 장 없음') + '</small></span>' +
        '<span class="go">' + (WHO.busy === c.id ? '적는 중…' : '적기') + '</span></button>';
    }
    if (L.length > 60) h += '<div class="em">' + (L.length - 60) + '분 더 있어요 — 이름으로 찾아 주세요.</div>';
    return h;
  }
  function whoPaint() {
    var el = document.getElementById('inwWho'), P = LONG.P;
    if (!el || !P) return;
    el.innerHTML = '<div class="box"><div class="hd"><b>👤 누구에게 보냈어요?</b><button onclick="inwWhoClose()">닫기</button></div>' +
      '<div class="sub">「' + E(replyOf(P).topic) + '」 한 장 · 고르시면 <b>오늘 카톡으로 보냄</b>이 그 고객 접촉 기록에 남고, <b>' + E(kDay(kPlus(3))) + '</b> 오늘 할 일에 「한 번 더」 가 떠요.</div>' +
      '<input class="q" type="search" placeholder="이름으로 찾기" value="' + E(WHO.q) + '" oninput="inwWhoQ(this.value)">' +
      '<div class="ls" id="inwWhoLs">' + whoRows() + '</div></div>';
  }
  function whoKick() {
    try { if (typeof OSC !== 'undefined' && !OSC.loaded && !OSC.busy && typeof osLoadClients === 'function') osLoadClients(); } catch (e) {}
    try { if (typeof CM !== 'undefined' && !CM.loaded && typeof cmLoadAll === 'function') cmLoadAll(); } catch (e2) {}
  }
  function whoWait() {
    clearTimeout(WHO.tm);
    if (!document.getElementById('inwWho') || whoReady() || WHO.tries > 30) return;
    WHO.tm = setTimeout(function () { WHO.tries++; var ls = document.getElementById('inwWhoLs'); if (ls) ls.innerHTML = whoRows(); whoWait(); }, 1000);
  }
  window.inwWhoOpen = function () {
    if (!LONG.P || !crmOk()) return;
    var el = document.getElementById('inwWho');
    if (!el) { longCss(); el = document.createElement('div'); el.id = 'inwWho'; el.onclick = function (e) { if (e.target === el) window.inwWhoClose(); }; document.body.appendChild(el); }
    WHO.q = ''; WHO.tries = 0; whoKick(); whoPaint(); whoWait();
  };
  window.inwWhoClose = function () { clearTimeout(WHO.tm); var el = document.getElementById('inwWho'); if (el) el.parentNode.removeChild(el); };
  window.inwWhoQ = function (v) { WHO.q = v || ''; var ls = document.getElementById('inwWhoLs'); if (ls) ls.innerHTML = whoRows(); };
  /* 적기 — 접촉 기록 한 줄 + 3일 뒤 다음 할 일을 cmSave 한 번에 */
  function sentPatch(id, P) {
    var m = cmOf(id), T = (m.touch || []).slice(), at = kToday(), due = kPlus(3), key = sentKey(P), L = (cmNextAll(id) || []).slice(), hit = -1, i, k, patch;
    T.unshift({ at: at, how: '카톡', note: sentNote(P) });
    for (i = 0; i < L.length; i++) if (L[i] && ('' + L[i].what).indexOf(key) === 0) hit = i;
    if (hit >= 0) {
      k = L[hit].k && L[hit].k !== 'old' ? L[hit].k : (typeof cmNextKey === 'function' ? cmNextKey() : 'nx' + Date.now());
      L[hit] = { k: k, what: L[hit].what, due: due, at: L[hit].at || at };
    } else L.push({ k: typeof cmNextKey === 'function' ? cmNextKey() : 'nx' + Date.now(), what: sentWhat(P), due: due, at: at });
    patch = cmNextPatch(id, L); patch.touch = T;
    return { patch: patch, due: due, moved: hit >= 0 };
  }
  window.inwWhoGo = function (id) {
    var P = LONG.P, M, c = null, i, R, nm;
    if (!P || WHO.busy) return;
    if (!whoReady()) { toastS('고객 명단을 아직 다 못 읽었어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
    M = whoMine(); for (i = 0; i < M.length; i++) if (M[i].id === id) c = M[i];
    if (!c) { toastS('내 고객만 적을 수 있어요.'); return; }
    nm = whoNm(c); R = sentPatch(id, P); WHO.busy = id;
    var ls = document.getElementById('inwWhoLs'); if (ls) ls.innerHTML = whoRows();
    cmSave(id, R.patch, function () {
      WHO.busy = ''; window.inwWhoClose(); sentRepaint(); meRepaint();
      try { if (typeof cmDetailPaint === 'function') cmDetailPaint(id); } catch (e) {}
      var c6 = false; try { c6 = typeof window.c6Act === 'function' ? window.c6Act('ta', 1, 'inw:' + id) : false; } catch (e3) { c6 = false; }   /* 🏆 판 X895 — 600클럽 TA 1P(같은 분 하루 한 번) */
      toastS(nm + '님께 보낸 걸 적었어요 📌 ' + kDay(R.due) + ' 오늘 할 일에 「한 번 더」 가 ' + (R.moved ? '그 날로 옮겨졌어요' : '떠요') + (c6 === true ? ' · 🏆 600클럽 TA +1P' : ''), 5000);
    }, function () { WHO.busy = ''; var l2 = document.getElementById('inwWhoLs'); if (l2) l2.innerHTML = whoRows(); });
  };

  /* ══ 📦 상품 뉴스 — 정책·상품 뉴스 화면에서 상품전략기 상품도 (판 X868) ══
     사장님 말씀 2026-12-13 「정책상품뉴스 + 상품전략기 뉴스를 하나로 만들수 있도록 해보자」
     → 정책·상품 뉴스 맨 위 한 칸에서 「📜 정책 뉴스로」 · 「📦 상품 뉴스로」 둘 다. 상품전략기 「📣 고객뉴스」 도 그대로 같은 창.
     상품 목록은 insight/news.js(scripts/make-insight-news.js 가 상품전략기 시드에서 뽑은 고객 화면 글) — 누를 때만 싣는다.
     ★ 회사·상품 이름은 고르는 목록에만 — 한 장으로 넘길 땐 newsP 와 같은 칸만(회사·상품 이름 없음). */
  var PICK = { D: null, cat: '', q: '', only: true };
  function prodLoad(cb) {
    if (window.INW_PRODUCTS) { cb(window.INW_PRODUCTS); return; }
    var v = (typeof APP_BUILD !== 'undefined' ? ('' + APP_BUILD) : '').replace(/\D/g, '');
    var s = document.createElement('script'); s.src = 'insight/news.js?v=' + v;
    s.onload = function () { cb(window.INW_PRODUCTS || null); }; s.onerror = function () { cb(null); };
    document.head.appendChild(s);
  }
  function toP(p) {
    return { id: p.id, month: p.month, cat: p.cat, title: p.title, one: p.one, get: p.get || [], not: p.not || [], story: p.story || null,
      trust: p.trust || '', numbers: p.numbers || [], isNew: !!p.isNew, mlabel: p.mlabel || '', kind: p.kind || '' };
  }
  function pickList() {
    var D = PICK.D, q = polStrip(PICK.q);
    return ((D && D.list) || []).filter(function (p) {
      if (PICK.only && !p.isNew) return false;
      if (PICK.cat && p.cat !== PICK.cat) return false;
      if (q && (p.title + ' ' + p.one + ' ' + p.co + ' ' + p.nm + ' ' + p.cat).indexOf(q) < 0) return false;
      return true;
    });
  }
  function pickRows() {
    var L = pickList();
    if (!L.length) return '<div class="em">맞는 상품이 없어요. 「이번 달 새 상품만」 을 끄거나 다른 말로 찾아보세요.</div>';
    return L.map(function (p) {
      return '<button class="it" onclick="inwProdGo(\'' + E(p.id) + '\')"><span class="ic">' + E(p.ic) + '</span><span class="tx"><b>' + E(p.title) + '</b>' +
        '<small>' + E(p.cat) + ' · ' + E(p.co) + (p.isNew ? ' · <em>새로</em>' : '') + '</small></span><span class="go">한 장 ›</span></button>';
    }).join('');
  }
  function pickChips() {
    var D = PICK.D, cnt = {}, order = [];
    ((D && D.list) || []).forEach(function (p) { if (PICK.only && !p.isNew) return; if (!cnt[p.cat]) { cnt[p.cat] = 0; order.push(p.cat); } cnt[p.cat]++; });
    return '<button class="' + (PICK.only ? 'on' : '') + '" onclick="inwPickSet(\'only\')">✨ 이번 달 새 상품만</button>' +
      '<button class="' + (PICK.cat ? '' : 'on') + '" onclick="inwPickSet(\'cat\',\'\')">전체</button>' +
      order.map(function (c) { return '<button class="' + (PICK.cat === c ? 'on' : '') + '" onclick="inwPickSet(\'cat\',\'' + E(c) + '\')">' + E(c) + ' ' + cnt[c] + '</button>'; }).join('');
  }
  function pickShow() {
    longCss();
    var el = document.getElementById('inwPick');
    if (!el) { el = document.createElement('div'); el.id = 'inwPick'; el.onclick = function (e) { if (e.target === el) window.inwPickClose(); }; document.body.appendChild(el); }
    el.innerHTML = '<div class="box"><div class="hd"><b>📦 어떤 상품으로 한 장을 만들까요?</b><button class="g" onclick="inwPickClose()">닫기</button></div>' +
      '<div class="sub">상품전략기 ' + E((PICK.D && PICK.D.month) || '') + ' 상품 — 고객 화면 글(약관 근거)로 만들어요. 회사·상품 이름은 한 장에 안 들어가요.</div>' +
      '<input class="q" type="search" placeholder="찾기 — 암, 간병, 치매, 운전자…" value="' + E(PICK.q) + '" oninput="inwPickQ(this.value)">' +
      '<div class="chips" id="inwPickC">' + pickChips() + '</div><div class="ls" id="inwPickL">' + pickRows() + '</div></div>';
  }
  window.inwProdPick = function () {
    prodLoad(function (D) {
      if (!D || !D.list) { toastS('상품 목록을 부르지 못했어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
      PICK.D = D; pickShow();
    });
  };
  window.inwPickSet = function (k, v) {
    if (k === 'only') { PICK.only = !PICK.only; PICK.cat = ''; } else PICK.cat = v || '';
    var c = document.getElementById('inwPickC'), l = document.getElementById('inwPickL');
    if (c) c.innerHTML = pickChips(); if (l) l.innerHTML = pickRows();
  };
  window.inwPickQ = function (v) { PICK.q = v || ''; var l = document.getElementById('inwPickL'); if (l) l.innerHTML = pickRows(); };
  window.inwPickClose = function () { var el = document.getElementById('inwPick'); if (el) el.parentNode.removeChild(el); };
  window.inwProdGo = function (id) {
    var L = (PICK.D && PICK.D.list) || [], p = null, i;
    for (i = 0; i < L.length; i++) if (L[i].id === id) { p = L[i]; break; }
    if (!p) return;
    window.inwPickClose(); window.inwLongClose(); openP(toP(p));
  };

  /* ══ 🗓 이번 주 보낼 한 장 3개 (판 X892) ══
     사장님 말씀 2026-12-14 「이번 주 한 장 3개」 — 「무엇을 보낼지」 고민하는 시간을 없앤다.
     📜 오늘 고객에게 보낼 한 장 칸 안에 세 장: 🆕 이번 달 새로 · 🗓 지금 철 · 📅 약관 판 바뀜(없으면 🔁 2주간 안 보낸 갈래).
     ★ 한 주(월~일) 동안은 같은 세 개 — 팀이 같은 주에 같은 이야기를 한다. 「🔀 다른 3개」 는 이 화면에서만 돌린다(저장 안 함).
     ★ 고르는 재료는 상품 목록(insight/news.js)뿐 · 이유 글에 숫자 없음 · 큰 숫자는 약관 근거 숫자(maxPick) 그대로. */
  var WEEK = { off: 0, D: null };
  /* 철마다 갈래를 차례로 해 본다 — 앞 갈래에 고를 상품이 없으면 다음 갈래(이유 글도 그 갈래 것) */
  var SEASON = {
    w: { tag: '🗓 겨울', ks: [['brainheart', '추운 날엔 뇌·심장 이야기가 잘 와닿아요'], ['care', '연말·명절 — 부모님 돌봄 이야기가 잘 와닿는 때예요']] },
    sp: { tag: '🗓 봄', ks: [['kids', '새 학기 — 아이 보험을 돌아보는 때예요'], ['health', '새 계절 — 내 몸 챙기는 이야기를 꺼내기 좋은 때예요']] },
    su: { tag: '🗓 여름', ks: [['driver', '휴가철 — 운전·다칠 일 이야기가 잘 와닿아요'], ['health', '새 계절 — 내 몸 챙기는 이야기를 꺼내기 좋은 때예요']] },
    au: { tag: '🗓 가을', ks: [['cancer', '건강검진 철 — 검진 결과 이야기가 많아지는 때예요'], ['health', '건강검진 철 — 검진 결과 이야기가 많아지는 때예요']] }
  };
  function seasonOf(d) { var m = +(('' + d).slice(5, 7)); return m === 12 || m <= 2 ? SEASON.w : m <= 5 ? SEASON.sp : m <= 8 ? SEASON.su : SEASON.au; }
  function weekMon(d) {
    var t = Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)), wd = (new Date(t).getUTCDay() + 6) % 7;
    return new Date(t - wd * 86400000).toISOString().slice(0, 10);
  }
  function weekNo(d) { var m = weekMon(d); return Math.round(Date.UTC(+m.slice(0, 4), +m.slice(5, 7) - 1, +m.slice(8, 10)) / 604800000); }
  function sentCats() {
    var o = {}, R = [], i, m;
    try { R = sentRecent(); } catch (e) { R = []; }
    for (i = 0; i < R.length; i++) { m = ('' + R[i].t.note).match(/「([^」]+)」/); if (m) o[m[1]] = 1; }
    return o;
  }
  /* 주 번호로 섞어 고른다 — 목록 차례(갈래순)대로 돌면 몇 주 내내 같은 갈래만 나와서 */
  function hsh(t) { var h = 2166136261, i; for (i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } h ^= h >>> 16; h = Math.imul(h, 2246822507) >>> 0; h ^= h >>> 13; h = Math.imul(h, 3266489909) >>> 0; return (h ^ (h >>> 16)) >>> 0; }
  function rot(L, k) { var b = null, bh = 0, i, h; for (i = 0; i < L.length; i++) { h = hsh(L[i].id + '|' + k); if (!b || h < bh) { b = L[i]; bh = h; } } return b; }
  function weekPicks(D, today, off) {
    var L = (D && D.list) || [], k = weekNo(today) + (off | 0), used = {}, cats = {}, out = [], S = seasonOf(today), sc = sentCats();
    function free(p) { return !used[p.id]; }
    function take(p, tag, why) { if (!p) return; used[p.id] = 1; cats[p.cat] = 1; out.push({ p: p, tag: tag, why: why }); }
    function pick(c) { var a = c.filter(function (p) { return free(p) && !cats[p.cat]; }); return rot(a.length ? a : c.filter(free), k); }
    var big = L.filter(function (p) { return p.isNew && maxPick(p.numbers || []); });
    take(pick(big.length ? big : L.filter(function (p) { return p.isNew; })), '🆕 이번 달 새로', '새로 나온 보장 — 「이번 달 새로 나온 게 있어요」 로 말 걸기 좋아요');
    var si, sea, seaN, sp = null, sw = '';
    for (si = 0; si < S.ks.length && !sp; si++) {
      sea = L.filter(function (p) { return p.kind === S.ks[si][0] && free(p); }); seaN = sea.filter(function (p) { return p.isNew; });
      sp = pick(seaN.length ? seaN : sea); sw = S.ks[si][1];
    }
    take(sp, S.tag, sw);
    var ver = L.filter(function (p) { return p.ver; });
    if (pick(ver)) take(pick(ver), '📅 약관이 바뀜', '이번 달 약관이 바뀐 상품 — 「요즘 바뀐 거 있어요?」 로 말 걸기 좋아요');
    else {
      var un = L.filter(function (p) { return p.isNew && !sc[p.cat]; });
      take(pick(un.length ? un : L.filter(function (p) { return p.isNew; })), '🔁 2주간 안 보낸 종류', '최근 2주 동안 이 종류로는 아직 안 보냈어요');
    }
    return out;
  }
  function weekRows(D) {
    var today = kToday(), W = weekPicks(D, today, WEEK.off);
    if (!W.length) return '<div class="wem">이번 달 상품 목록이 비어 있어요 — 📦 상품 뉴스로 골라 주세요.</div>';
    return lastWeekHtml(today) + W.map(function (w) {
      var mp = maxPick(w.p.numbers || []), bc = bestCat();
      return '<button type="button" class="wc" onclick="inwWeekGo(\'' + E(w.p.id) + '\')"><span class="wt">' + E(w.tag) + '</span>' +
        (bc && bc === w.p.cat ? '<span class="wb">💬 내 한 장 중 답장 잘 와요</span>' : '') + '<b>' + E(w.p.ic) + ' ' + E(w.p.title) + '</b><small>' + E(w.why) + '</small>' +
        '<span class="wf">' + E(w.p.cat) + (mp ? ' · <em>' + E(mp.big) + '</em>' : '') + '<i>한 장 ›</i></span></button>';
    }).join('');
  }
  window.inwWeekMore = function () { WEEK.off++; if (document.getElementById('inwNws')) nwsShow(); };   /* 🔀 다른 3개 — ⭐ 창 「📦 상품」 에서 (이 화면에서만 · 저장 안 함) */
  window.inwWeekGo = function (id) {
    var L = (WEEK.D && WEEK.D.list) || [], i;
    for (i = 0; i < L.length; i++) if (L[i].id === id) { PICK.D = WEEK.D; window.inwLongClose(); openP(toP(L[i])); npAuto(LONG.P); return; }   /* ⚡ 판 X954 — 요즘 기사 미리 */
  };

  function polBtnHtml() {
    return '<div id="inwPolBtn"><div class="t"><b>📜 오늘 고객에게 보낼 한 장</b><span>정책 뉴스도, 상품전략기 상품도 <b>여기 한 곳에서</b> — ⚡ 짧게 · 📖 길게, 맨 아래 내 사진·이름</span></div>' +
      '<div class="bs"><button type="button" onclick="inwPolOpen()">📜 정책 뉴스로</button><button type="button" class="p" onclick="inwProdPick()">📦 상품 뉴스로</button></div>' + '</div>' + meHtml() + teamHtml();   /* 👥 판 X956 · 🗓 이번 주 3개는 판 X1030 부터 ⭐ 창 「📦 상품」 안(weekPicks 그 자 그대로 · 문 하나) */
  }
  (function () {
    if (document.getElementById && !document.getElementById('inwPolCss') && document.createElement) {
      try {
        var st = document.createElement('style'); st.id = 'inwPolCss';
        st.textContent = '#inwPolBtn{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:0 0 12px;padding:14px 16px;border-radius:16px;background:linear-gradient(135deg,#0B2447,#1B64DA);color:var(--t-on,#E7EAF0);line-height:1.5}' +
          '#inwPolBtn .t{flex:1;min-width:220px;font-size:14px}#inwPolBtn .t b{font-size:16px}#inwPolBtn .t span{display:block;color:var(--t-on-3,#D5DEEE);margin-top:2px}#inwPolBtn .t span b{font-size:14px;color:inherit}' +
          '#inwPolBtn button{min-height:44px;border:0;border-radius:12px;padding:0 16px;font-weight:900;font-size:15px;cursor:pointer;background:#FFD43B;color:var(--t-ink,#191F28)}' +
          '#inwPolBtn .bs{display:flex;gap:8px;flex-wrap:wrap}#inwPolBtn .bs button{flex:1;min-width:130px}#inwPolBtn button.p{background:#fff}' +
          '#inwPolBtn .wk{flex-basis:100%;margin-top:4px;padding-top:12px;border-top:1px solid rgba(255,255,255,.18)}' +
          '#inwPolBtn .wh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}#inwPolBtn .wh b{font-size:15px}#inwPolBtn .wh span{flex:1;font-size:13px;color:#fff}' +
          '#inwPolBtn .wh button.wr{background:rgba(0,0,0,.2);color:#fff;font-size:14px;min-height:44px}' +
          '.nwc-team{margin:10px 0 0;border:1px solid #E5E8EB;border-radius:14px;background:#fff;padding:10px 12px;font-size:14px;color:#191F28}.nwc-team summary{font-weight:800;cursor:pointer}.nwc-team .tr{padding:4px 0;border-bottom:1px solid #EEF0F3;color:#333D4B}.nwc-team .tn{color:#4E5968;font-size:13px;padding-top:6px}' +
          '#inwPolBtn .wy{flex-basis:100%;font-size:14px;font-weight:700;color:#fff;line-height:1.5;margin:0 0 4px}#inwPolBtn .wl{display:flex;gap:8px;flex-wrap:wrap}#inwPolBtn .wem{font-size:14px;color:#fff;padding:8px 0}' +
          '#inwPolBtn button.wc{flex:1 1 200px;display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:12px 14px;background:#fff;color:var(--t-ink,#191F28);font-weight:400;line-height:1.45}' +
          '#inwPolBtn .wc .wt{font-size:12px;font-weight:900;color:#fff;background:#C2410C;border-radius:8px;padding:2px 8px}#inwPolBtn .wc b{font-size:15px;font-weight:900}' +
          '#inwPolBtn .wc small{font-size:13px;color:var(--t-ink-2,#4E5968)}#inwPolBtn .wc .wf{display:flex;width:100%;gap:6px;font-size:13px;color:var(--t-ink-2,#4E5968);margin-top:2px}' +
          '#inwPolBtn .wc .wf em{font-style:normal;font-weight:900;color:var(--t-point,#1A56DB)}#inwPolBtn .wc .wf i{margin-left:auto;font-style:normal;font-weight:900;color:var(--t-point,#1A56DB)}' +
          '#nwcTabs{position:sticky;top:0;z-index:5;margin:0 0 10px;padding:4px;border-radius:14px;background:var(--t-card,#fff);border:1px solid var(--t-line,#E5E8EB);box-shadow:0 2px 10px rgba(0,0,0,.05)}' +
          '#nwcTabs .tb{display:flex;gap:4px}#nwcTabs .tb button{flex:1 1 0;min-width:0;min-height:44px;padding:0 4px;border:0;border-radius:11px;font-size:14px;font-weight:900;white-space:nowrap;cursor:pointer;background:transparent;color:var(--t-ink,#191F28)}' +
          '#nwcMikki{display:none}#nwcMikki.on{display:block}' +
          '#nwcTabs .tb button.on{background:var(--t-point,#1A56DB);color:#fff}' +
          '.nwc-me{margin:0 0 12px;padding:12px 14px;border-radius:16px;background:var(--t-card,#fff);border:1px solid var(--t-line,#E5E8EB);line-height:1.5}' +
          '.nwc-me .mh{font-size:15px;font-weight:900;color:var(--t-ink,#191F28)}.nwc-me .mh small{display:block;font-size:13px;font-weight:600;color:var(--t-ink-2,#4E5968)}.nwc-me .mh small b{color:var(--t-ink,#191F28)}' +
          '.nwc-me .mc{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 2px}.nwc-me .mc span{font-size:13px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--t-bg-2,#F5F7F9);color:var(--t-ink-2,#4E5968)}.nwc-me .mc span.on{background:var(--t-point-l,#EBF3FF);color:var(--t-point-d,#123A96)}' +
          '.nwc-me .mt{font-size:14px;color:var(--t-ink-2,#4E5968);margin-top:6px}.nwc-me .sr{font-size:14px;color:var(--t-ink,#191F28);background:var(--t-bg-3,#F7F9FA);border-radius:10px;padding:8px 10px;margin-top:6px}.nwc-me .sr b{color:var(--t-point-d,#123A96)}.nwc-me .sh{font-size:13px;color:var(--t-ink-2,#4E5968);margin-top:6px}' +
          '.nwc-me .rb{display:block;width:100%;margin-top:6px;min-height:44px;border:0;border-radius:10px;background:var(--t-point,#1A56DB);color:#fff;font-weight:900;font-size:14px;cursor:pointer}.nwc-me .rb.g{background:var(--t-bg-2,#F5F7F9);color:var(--t-ink,#191F28)}' +
          '.nwc-h3{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:900;color:var(--t-ink,#191F28);margin:14px 0 8px}.nwc-h3 button{margin-left:auto;min-height:44px;padding:0 12px;border:0;border-radius:10px;background:var(--t-bg-2,#F5F7F9);color:var(--t-ink,#191F28);font-size:14px;font-weight:800;cursor:pointer}' +
          '.nwc-mi .tg.tm{background:var(--t-ink,#191F28)}.nwc-mi .tg.lv{background:var(--t-ink-2,#4E5968)}.nwc-mi .f button.pin{background:var(--t-bg-2,#F5F7F9);color:var(--t-ink,#191F28)}' +
          '.nwc-np{display:flex;flex-direction:column;align-items:flex-start;width:100%;min-height:48px;margin-top:6px;padding:8px 12px;border:1px solid var(--t-line,#E5E8EB);border-radius:12px;background:var(--t-card,#fff);text-align:left;cursor:pointer}.nwc-np span{font-size:15px;font-weight:900;color:var(--t-ink,#191F28)}.nwc-np em{font-style:normal;font-size:13px;font-weight:700;color:var(--t-point-d,#123A96)}' +
          '.nwc-jump{display:flex;gap:6px;flex-wrap:wrap}.nwc-jump button{flex:1 1 150px;min-height:56px;padding:8px 12px;border:0;border-radius:12px;background:var(--t-point-l,#EBF3FF);color:var(--t-point-d,#123A96);font-size:15px;font-weight:900;text-align:left;cursor:pointer}.nwc-jump small{display:block;font-size:12px;font-weight:700;color:var(--t-ink-2,#4E5968)}' +
          '#inwPolBtn .wc .wb{font-size:12px;font-weight:900;color:var(--t-point-d,#123A96);background:var(--t-point-l,#EBF3FF);border-radius:8px;padding:2px 8px}' +
          '.nwc-sm{font-size:13px;font-weight:600;color:var(--t-ink-2,#4E5968);margin-left:6px}.nwc-cp{font-size:14px;color:var(--t-ink,#191F28);background:var(--t-point-l,#EBF3FF);border-radius:10px;padding:8px 10px;margin:4px 0 8px}.nwc-cp b{color:var(--t-point-d,#123A96)}' +
          '.nwc-mm{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:6px}.nwc-mm:empty{display:none}.nwc-mm .ml{font-size:13px;font-weight:900;color:var(--t-point-d,#123A96)}' +
          '.nwc-mm .mp{min-height:44px;padding:6px 12px;border:1px solid var(--t-line,#E5E8EB);border-radius:10px;background:var(--t-point-l,#EBF3FF);color:var(--t-point-d,#123A96);font-size:14px;font-weight:900;text-align:left;cursor:pointer}' +
          '.nwc-ml{display:flex;flex-direction:column;gap:8px}.nwc-mi{border:1px solid var(--t-line,#E5E8EB);border-radius:12px;padding:10px 12px;background:var(--t-card,#fff)}' +
          '.nwc-mi .t{font-size:15px;line-height:1.45;color:var(--t-ink,#191F28)}.nwc-mi .tg{display:inline-block;font-size:12px;font-weight:900;color:#fff;background:var(--t-point,#1A56DB);border-radius:8px;padding:1px 8px;margin-right:6px}' +
          '.nwc-mi .w{font-size:13px;color:var(--t-ink-2,#4E5968);margin-top:4px}.nwc-mi .f{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:6px;font-size:13px;color:var(--t-ink-2,#4E5968)}.nwc-mi .f span{flex:1;min-width:120px}' +
          '.nwc-mi .f button,.nwc-mi .f a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:10px;font-size:14px;font-weight:900;text-decoration:none;cursor:pointer;border:0}.nwc-mi .f button{background:var(--t-point,#1A56DB);color:#fff}.nwc-mi .f a{background:var(--t-bg-2,#F5F7F9);color:var(--t-ink,#191F28)}' +
          '.nwc-mt{font-size:13px;color:var(--t-ink-2,#4E5968);margin-top:8px}.nwc-go{display:block;width:100%;min-height:48px;margin-top:10px;border:0;border-radius:12px;background:var(--t-ink,#191F28);color:#fff;font-size:15px;font-weight:900;cursor:pointer}' +
          '.fin-float .ff-hub{display:inline-flex;align-items:center;gap:6px;background:#fff;color:#191F28;border:1px solid #E5E8EB;border-radius:999px;font-size:14px;font-weight:800;padding:8px 15px;cursor:pointer;min-height:44px}' +
          '.inw-pol-one{min-height:36px}';
        if (document.head && document.head.appendChild) document.head.appendChild(st);
      } catch (e) {}
    }
    if (typeof window.renderTodayCard === 'function') {
      var _rt2 = window.renderTodayCard;
      window.renderTodayCard = function () { var h = _rt2.apply(this, arguments); try { var b = polBtnHtml(); return b + h; } catch (e) { return h; } };
    }
    if (typeof window.nlCardBtn === 'function') {
      var _nb = window.nlCardBtn;
      window.nlCardBtn = function (fn, i) {
        var h = _nb.apply(this, arguments);
        return fn === 'bizNewsToCard' ? h + '<button type="button" class="btn btn-ghost inw-pol-one" onclick="inwPolExtra(' + (i | 0) + ')">📜 한 장</button>' : h;
      };
    }
  })();

  /* ══ 📰 뉴스·미끼 센터 · 💬 답장 왔어요 · 🏆 600클럽 TA · ⭐ 누구에게 (판 X895) ══
     사장님 말씀 2026-12-14 「미끼레이더와 정책상품뉴스를 하나로 만들어서 통합적으로 관리할수 있도록 하고, 1번,2번 4번 순서대로 해줘」
     ① 💬 답장 왔어요 — 📌 보낸 분 줄마다. 누르면 접촉 기록 「💬 답장 — 「주제」」 + 그 주제 「한 번 더」 줄이 「상담 약속 잡기」(오늘)로 바뀜.
        최근 30일 갈래별 「보낸 n번 · 답장 m번」 · 이번 주 3개에 「💬 답장 잘 와요」 표시(내 기록 기준 · 팀이 같은 세 개는 그대로).
     ② 🏆 보낸 고객을 적으면 600클럽 TA +1P (사장님 결정 「TA 1P로 저절로」) — home-v2 의 c6Act · 같은 고객 하루 한 번.
     ④ ⭐ 누구에게 — 고르기 목록 맨 위: 이 갈래를 아직 안 보냈고 2주간 연락 없던 분 → 이 갈래 아직 안 보낸 분 → 보낸 분.
     📰 한 화면 — 정책·상품 뉴스 맨 위 탭 셋 [📜 오늘 보낼 한 장] [📰 정책·상품 뉴스] [🎣 미끼 레이더] · 미끼 레이더가 모은 뉴스(mikki_news)에서 바로 📜 한 장.
        미끼 레이더 전체 화면에는 「📰 뉴스·미끼 센터」 단추 — 오가는 길이 하나.
     ★ 저장은 CRM 고객 기록(cmSave) 한 번 · 새 표 없음 · 미끼 뉴스는 이 기기에 미끼 레이더가 받아 둔 것을 읽기만. */
  var RE_TAG = '💬 답장';
  function topicOf(note) { var m = ('' + (note || '')).match(/「([^」]+)」/); return m ? m[1] : ''; }
  function touchesOf(id) { var m = null; try { m = typeof cmMetaOf === 'function' ? cmMetaOf(id, null) : null; } catch (e) { m = null; } return (m && m.touch) || []; }
  function repliedAt(id, t) {
    var L = touchesOf(id), tp = topicOf(t && t.note), i, x;
    for (i = 0; i < L.length; i++) { x = L[i]; if (x && ('' + (x.note || '')).indexOf(RE_TAG + ' — 「' + tp + '」') === 0 && (x.at || '') >= (t.at || '')) return x.at || ''; }
    return '';
  }
  function replyNote(tp) { return (RE_TAG + ' — 「' + tp + '」 한 장에 답장').slice(0, 140); }
  function replyWhat(tp) { return ('💬 「' + tp + '」 답장 — 상담 약속 잡기 (💬 대본 ①②)').slice(0, 120); }
  function replyPatch(id, tp) {
    var m = cmOf(id), T = (m.touch || []).slice(), at = kToday(), L = (cmNextAll(id) || []).slice(), hit = -1, i, k, patch, key = '📣 「' + tp + '」';
    T.unshift({ at: at, how: '카톡', note: replyNote(tp) });
    for (i = 0; i < L.length; i++) if (L[i] && ('' + L[i].what).indexOf(key) === 0) hit = i;
    k = hit >= 0 && L[hit].k && L[hit].k !== 'old' ? L[hit].k : (typeof cmNextKey === 'function' ? cmNextKey() : 'nx' + Date.now());
    if (hit >= 0) L[hit] = { k: k, what: replyWhat(tp), due: at, at: L[hit].at || at };
    else L.push({ k: k, what: replyWhat(tp), due: at, at: at });
    patch = cmNextPatch(id, L); patch.touch = T;
    return patch;
  }
  var REP = { busy: '' };
  window.inwReplyGo = function (id) {
    var M, c = null, i, t, tp, nm;
    if (REP.busy || !crmOk()) return;
    if (!whoReady()) { toastS('고객 명단을 아직 다 못 읽었어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
    M = whoMine(); for (i = 0; i < M.length; i++) if (M[i].id === id) c = M[i];
    if (!c) { toastS('내 고객만 적을 수 있어요.'); return; }
    t = sentLast(id); if (!t) { toastS('이분께 보낸 한 장 기록이 없어요.'); return; }
    if (repliedAt(id, t)) { toastS('이미 답장을 적어 두셨어요.'); return; }
    tp = topicOf(t.note) || '한 장'; nm = whoNm(c); REP.busy = id;
    cmSave(id, replyPatch(id, tp), function () {
      REP.busy = ''; sentRepaint(); meRepaint();
      try { if (typeof cmDetailPaint === 'function') cmDetailPaint(id); } catch (e) {}
      toastS(nm + '님 답장 적었어요 💬 상담 준비 한 장을 열어요', 4000);
      try { window.inwPrepOpen(id); } catch (e2) {}   /* 🗂 판 X896 — 답장 오면 바로 상담 준비 */
    }, function () { REP.busy = ''; });
  };
  /* 최근 30일 — 갈래(주제)별 보낸 수 · 답장 수 (내 고객 접촉 기록에서 셈) */
  function sentStats(from, to, MM) {   /* 🗓 판 X954 — 기간을 받음(없으면 최근 30일) · 지난주 돌아보기도 같은 셈 */
    var o = { sent: 0, rep: 0, appt: 0, deal: 0, by: {}, best: '' }, M, i, j, L, x, nt, tp, b, bk, seen = {}, by = function (t) { return (o.by[t] = o.by[t] || { s: 0, r: 0, a: 0, c: 0 }); };
    if (!whoReady()) return o;
    from = from || kPlus(-30); to = to || '9999-12-31';
    M = MM || whoMine();   /* 👥 판 X956 — 팀원 한 사람 고객만 셀 때 */
    for (i = 0; i < M.length; i++) {
      L = touchesOf(M[i].id);
      for (j = 0; j < L.length; j++) {
        x = L[j]; if (!x || (x.at || '') < from || (x.at || '') > to) continue; nt = '' + (x.note || ''); tp = topicOf(nt); if (!tp) continue;
        if (nt.indexOf(SENT_TAG) === 0) { o.sent++; by(tp).s++; }
        else if (nt.indexOf(RE_TAG + ' — ') === 0) { o.rep++; by(tp).r++; }
        else if (nt.indexOf('📅 약속 — ') === 0 && !seen['a' + M[i].id + tp]) { seen['a' + M[i].id + tp] = 1; o.appt++; by(tp).a++; }   /* 📈 판 X906 — 약속·계약은 같은 분·같은 갈래 한 번 */
        else if (nt.indexOf(RS_TAG) === 0 && nt.indexOf('✅') > 0 && !seen['c' + M[i].id + tp]) { seen['c' + M[i].id + tp] = 1; o.deal++; by(tp).c++; }
      }
    }
    for (bk in o.by) if (o.by.hasOwnProperty(bk)) { b = o.by[bk]; if (b.r > 0 && (!o.best || b.r > o.by[o.best].r || (b.r === o.by[o.best].r && b.s < o.by[o.best].s))) o.best = bk; }
    return o;
  }
  function meHtml() {
    if (!crmOk()) return '';
    if (!whoReady()) return '<div id="nwcMe"></div>';
    var S = sentStats(), ks = Object.keys(S.by).sort(function (a, b) { return (S.by[b].r - S.by[a].r) || (S.by[b].s - S.by[a].s); }).slice(0, 4);
    if (!S.sent && !S.rep) return '<div id="nwcMe"></div>';   /* 보낸 게 없으면 칸을 안 세움 — 정책·상품 뉴스 폰 길이 8화면 아래(check-ctgroup ⑦) */
    var hint = funnelHint(S);
    return '<div class="nwc-me" id="nwcMe"><div class="mh">📌 내가 보낸 한 장 <small>최근 30일 · 보낸 <b>' + S.sent + '</b>번 · 답장 <b>' + S.rep + '</b>번 · 약속 <b>' + S.appt + '</b>번 · 계약 <b>' + S.deal + '</b>번</small></div>' +
      (ks.length ? '<div class="mc">' + ks.map(function (k) { var b = S.by[k]; return '<span' + (k === S.best ? ' class="on"' : '') + '>' + (k === S.best ? '💬 ' : '') + E(k) + ' ' + b.s + '번 중 답장 ' + b.r + (b.a || b.c ? ' · 약속 ' + b.a + ' · 계약 ' + b.c : '') + '</span>'; }).join('') + '</div>' : '') +
      (hint ? '<div class="mt">📈 ' + E(hint) + '</div>' : '') +
      (verLine() ? '<div class="mt">' + E(verLine()) + '</div>' : '') +   /* ⚡📖 판 X956 */
      sentRows() + '</div>';
  }
  function meRepaint() { var el = document.getElementById('nwcMe'); if (el) el.outerHTML = meHtml(); }
  var ME_T = { n: 0, tm: 0 };
  function meKick() {
    clearTimeout(ME_T.tm); ME_T.n = 0;
    try { whoKick(); } catch (e) {}
    (function wait() {
      if (!document.getElementById('nwcMe')) return;
      if (whoReady()) { meRepaint(); try { var l = document.getElementById('inwWeekL'); if (l && WEEK.D) l.innerHTML = weekRows(WEEK.D); } catch (e2) {} return; }
      if (++ME_T.n > 20) return;
      ME_T.tm = setTimeout(wait, 1000);
    })();
  }
  function bestCat() { try { return whoReady() ? sentStats().best : ''; } catch (e) { return ''; } }

  /* ⭐ 누구에게 — 이 한 장(주제)을 아직 안 보냈고 2주간 연락 없던 분이 맨 위 */
  function whoRank(c, tp) {
    var L = touchesOf(c.id), last = '', same = false, i, x;
    for (i = 0; i < L.length; i++) { x = L[i]; if (!x) continue; if ((x.at || '') > last) last = x.at || ''; if (('' + (x.note || '')).indexOf(SENT_TAG + ' — 「' + tp + '」') === 0) same = true; }
    return { r: same ? 2 : (!last || last < kPlus(-14) ? 0 : 1), last: last, same: same };
  }
  function whoWhy(R) { return R.r === 0 ? '⭐ 추천 · ' + (R.last ? '2주간 연락 없음' : '연락 기록 없음') : R.r === 1 ? '이 종류 아직 안 보냄' : ''; }

  /* 📰 한 화면 — 탭 셋 + 🎣 미끼 레이더 칸 */
  var NWC = { tab: 'send' };
  function mkNews() {
    var L = []; try { L = JSON.parse(localStorage.getItem('mikki_news') || '[]') || []; } catch (e) { L = []; }
    return L.filter(function (x) { return x && x.title && (x.tags || []).indexOf('주의') < 0; })
      .sort(function (a, b) { return (+b.score || 0) - (+a.score || 0); }).slice(0, 5);
  }
  function mkConcept() {
    var o = null; try { o = JSON.parse(localStorage.getItem('mikki_concept') || 'null'); } catch (e) { o = null; }
    if (!o) return ''; return polStrip(o['컨셉'] || o.concept || o.title || '');
  }
  function mkAt() { var v = ''; try { v = JSON.parse(localStorage.getItem('mikki_newsAt') || '""') || ''; } catch (e) { v = ''; } return polStrip(v); }
  function nwcTabsHtml() {
    var T = [['send', '📜 보낼 한 장'], ['news', '📰 뉴스'], ['mikki', '🎣 미끼 레이더']];
    return '<div id="nwcTabs" role="tablist" aria-label="📰 뉴스·미끼 센터 — 보낼 한 장 · 정책·상품 뉴스 · 미끼 레이더"><div class="tb">' +
      T.map(function (t) { return '<button type="button" role="tab" class="' + (NWC.tab === t[0] ? 'on' : '') + '" onclick="nwcGo(\'' + t[0] + '\')">' + t[1] + '</button>'; }).join('') + '</div></div>';
  }
  function mkTag(x) { return x.from === 'team' ? '<span class="tg tm">📌 팀' + (x.by ? ' · ' + E(x.by) : '') + '</span>' : x.from === 'mk' ? '<span class="tg">🎣 ' + E((x.tags || [])[0] || '레이더') + '</span>' : '<span class="tg lv">🌐 오늘</span>'; }
  function mikkiHtml() {
    var L = mkAll(), cp = mkConcept();
    MK.list = L;
    return '<div class="rpt-sec' + (NWC.tab === 'mikki' ? ' on' : '') + '" id="nwcMikki"><div class="hd"><span class="n">🎣</span>미끼 레이더 <span class="nwc-sm">모은 소식 · 이달의 컨셉 · 이달 신상품 — 한 곳에</span></div>' +
      (cp ? '<div class="nwc-cp">🎭 이달의 컨셉 <b>' + E(cp) + '</b></div>' : '') +
      '<div class="nwc-h3">📥 모은 소식 <button type="button" onclick="inwMkPull()">🔄 새로 모으기</button></div>' +
      (L.length ? '<div class="nwc-ml">' + L.map(function (x, i) {
        var why = (x.why || [])[0] || '', u = mkHttp(x.link);
        return '<div class="nwc-mi"><div class="t">' + mkTag(x) + '<b>' + E(polStrip(x.title)) + '</b></div>' +
          (why ? '<div class="w">💡 연락 명분 — ' + E(why) + '</div>' : '') +
          '<div class="f"><span>' + E(polStrip(x.source || '')) + (x.date ? ' · ' + E(polStrip(('' + x.date).slice(0, 16))) : '') + '</span>' +
          '<button type="button" onclick="inwMikkiOne(' + i + ')">📜 한 장</button>' +
          (u ? '<a href="' + E(u) + '" target="_blank" rel="noopener">기사 보기 ↗</a>' : '') +
          (x.from === 'team' ? '' : '<button type="button" class="pin" onclick="inwMkPin(' + i + ')">📌 팀에 올리기</button>') + '</div>' +
          '<div class="nwc-mm" id="nwcMm' + i + '">' + (window.INW_PRODUCTS ? mkMatchHtml(x, i, window.INW_PRODUCTS) : '') + '</div></div>';   /* 🧩 판 X906 */
      }).join('') + '</div><div class="nwc-mt">📌 팀이 올린 것 → 🎣 미끼 레이더가 받은 것 → 🌐 오늘 들어온 보험 뉴스 차례 · ⚠ 부정 이슈는 뺐어요 · 「📌 팀에 올리기」 는 누구나 — 팀원 모두에게 떠요</div>'
        : '<div class="nwc-mt">아직 모은 소식이 없어요 — 「🔄 새로 모으기」 를 누르면 오늘 보험 뉴스를 받아 와요.</div>') +
      staleMk() +
      '<div class="nwc-h3">🆕 이달 신상품</div><div id="nwcMkNew">' + (window.INW_PRODUCTS ? mkNewRows(window.INW_PRODUCTS) : '<div class="nwc-mt">상품 목록을 부르는 중…</div>') + '</div>' +
      '<div class="nwc-h3">🧭 다른 일은 여기서</div><div class="nwc-jump">' +
        '<button type="button" onclick="go(\'insight\')">🧭 상품전략기 <small>신상품 분석 · 약관 · 베스트 · 고객 제시 발췌</small></button>' +
        '<button type="button" onclick="nwcGo(\'send\')">📜 보낼 한 장 <small>미끼 설계 · 접촉 · ⭐ 누구에게</small></button></div>' +
      '<button type="button" class="nwc-go" onclick="go(\'mikki\')">🎣 예전 미끼 레이더 자세히 (14칸) ›</button></div>';
  }
  function polFromMikki(i) {
    var it = (MK.list.length ? MK.list : mkAll())[i | 0]; if (!it || !it.title) return null;
    var t = polStrip(it.title), pts = [{ k: '', d: t }];
    return { pol: 1, kicker: polStrip((it.tags || [])[0] || '보험 소식'), ic: '📰', hook: polHook(t), pts: pts, cta: '', src: polStrip(it.source || ''), over: polOver(t, pts), tag: '', when: polStrip(('' + (it.date || '')).slice(0, 16)) };
  }
  window.inwMikkiOne = function (i) {
    var D = polFromMikki(i); if (!D) { toastS('그 뉴스를 찾지 못했어요.'); return; }
    openP({ id: 'pol:m:' + D.hook.join(' '), title: D.hook.join(' '), _pol: D });
  };
  window.nwcGo = function (k) {
    NWC.tab = k;
    var id = k === 'news' ? 'nwcNews' : k === 'mikki' ? 'nwcMikki' : 'cnHost', el = document.getElementById(id), bar = document.getElementById('nwcTabs');
    if (bar) { var bs = bar.querySelectorAll('.tb button'), j; for (j = 0; j < bs.length; j++) bs[j].className = j === ['send', 'news', 'mikki'].indexOf(k) ? 'on' : ''; }
    var mk = document.getElementById('nwcMikki'); if (mk) mk.className = 'rpt-sec' + (k === 'mikki' ? ' on' : '');   /* 🎣 칸은 누를 때만 펼침 — 폰 길이 */
    if (el && el.scrollIntoView) { try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { el.scrollIntoView(); } }
  };
  var LIVE_MK = '<div class="rpt-sec"><div class="hd"><span class="n">🌐</span>오늘 들어온 뉴스';
  function hubWrap(h) {
    if (h.indexOf('<div id="cnHost"') < 0) return h;
    h = h.replace('<div id="cnHost"', nwsDoor() + nwcTabsHtml() + mikkiHtml() + '<div id="cnHost"');   /* ⭐ 판 X1026 — 추천 먼저 */
    if (h.indexOf(LIVE_MK) >= 0) h = h.replace(LIVE_MK, '<div id="nwcNews"></div>' + LIVE_MK);
    return h;
  }
  function hubFloat() {
    try {
      var f = document.querySelector && document.querySelector('#mikkiScreen .fin-float');
      if (!f || document.getElementById('nwcFloat')) return;
      var b = document.createElement('button'); b.id = 'nwcFloat'; b.className = 'ff-hub'; b.type = 'button';
      b.textContent = '📰 뉴스·미끼 센터'; b.onclick = function () { NWC.tab = 'mikki'; go('biz_news'); };
      var bk = f.querySelector('.ff-back'); if (bk && bk.nextSibling) f.insertBefore(b, bk.nextSibling); else f.appendChild(b);
    } catch (e) {}
  }
  (function () {
    if (typeof window.renderBizNews === 'function') {
      var _rb = window.renderBizNews;
      window.renderBizNews = function () { var h = _rb.apply(this, arguments); try { setTimeout(function () { meKick(); mkNewFill(); }, 0); return hubWrap(h); } catch (e) { return h; } };
    }
    hubFloat();
    try { if (document.addEventListener) document.addEventListener('DOMContentLoaded', hubFloat); } catch (e) {}
  })();

  /* ══ 📰 고객에게 보낼 뉴스 — ⭐ 추천 먼저 · 그다음 고르기 (판 X1026) ══
     사장님 말씀 2026-12-17 「뉴스 고객에게 보내는건 정책상품 뉴스, 금리 좋은 뉴스. 오늘의 뉴스 / 이미지 + 카톡 문구까지 맞추어서 정리하고
     내가 어떤 글을 선택할수 있도록 글과 이미지에 대한 메뉴를 만들어서 선택해서 보낼수 있도록해」
     → 「우리가 가진 시스템으로 고객들을 터치하는데 있어서 고민 하지 않도록 먼저 추천 띄우고 그 다음에 고를수 있도록 하자!
        상품전략기에 뉴스부터 정책상품 뉴스까지 다 만들 수 있으니까」
     ★ 새로 만드는 것은 「고르는 창」 하나 — 글은 이미 받아 둔 것(📰 고객에게 전할 뉴스 NLIVE · 📌 팀에 올린 소식 · 대표가 올린 소식 ·
       오늘의 카드뉴스 · 상품전략기 상품), 그림 · 저장 · 카톡 · 보낸 기록은 📜 한 장 창(openP) 그대로 (5번).
     ★ 기사 제목 · 언론사 · 날짜는 그대로 옮기고 본문은 옮기지 않는다 · 숫자를 만들지 않는다 (1번 · 9번).
     ★ ⭐ 추천은 까닭을 말한다(오늘 나온 기사 · 팀에 올린 소식 · 답장이 잘 온 갈래 · 이번 주 아직 안 보낸 주제). */
  var NWS = { tab: '', busy: 0, L: null, cid: '', care: '', pick: '', D: null };
  var NWS_TABS = [['prod', '📦 상품'], ['pol', '📜 정책'], ['rate', '💰 금리'], ['today', '🌐 오늘']];   /* 📦 판 X1030 — 상품전략기 상품도 같은 창 */
  /* 📍 판 X1030 — 사장님 말씀 2026-12-17 「뉴스를 정책상품뉴스/상품전략기/등 내가 다른데서도 요청했는데, 그거 부터 확인해봐.
     그 부분의 뉴스만들기와 추천을 띄우고, 상황에맞는 다른 뉴스 전달할것들도 선택할 수 있도록」
     상황(고객 「📍 지금 상황」 CM_CARE 이름 그대로) → 상품전략기 갈래(insight/news.js 의 cat 이름 그대로) · 기사 제목 낱말.
     ★ 이 표는 여기 한 곳 — 고르는 자도 nwsBuild 한 곳(오늘 · 고객 한 장 · 상품전략기 · 정책·상품 뉴스 · 고객에게 전할 뉴스가 다 이 창을 연다 · 5번).
     ★ 맞는 게 없으면 없다고 적는다(지어내지 않음 · 1번). */
  var NWS_CARE = {
    '결혼 준비': { p: ['종신·정기', '암·치료비'], w: /결혼|신혼|혼인|예비부부|신혼부부/ },
    '출산 · 육아': { p: ['어린이·태아'], w: /출산|육아|아동|부모급여|임신|태아|어린이|아이/ },
    '이직 · 퇴사': { p: ['건강·수술', '연금·저축'], w: /퇴직|실업|이직|퇴사|IRP|고용보험|구직/ },
    '이사 · 내 집': { p: ['종신·정기'], w: /주택|전세|월세|주담대|청약|부동산|집값|이사/ },
    '개업 · 사업': { p: ['운전자·상해'], w: /소상공인|자영업|사업자|창업|노란우산|정책자금|법인|중소기업/ },
    '자녀 진학': { p: ['어린이·태아'], w: /교육비|학자금|입시|대학|학교|자녀|수능/ },
    '건강 문제': { p: ['간편·유병자', '건강·수술', '암·치료비', '뇌·심장'], w: /건강|암|치료|의료|실손|병원|수술|질병|진료/ },
    '부모님 일': { p: ['간병·치매'], w: /간병|치매|요양|상속|증여|부모|노인|돌봄|장기요양/ },
    '은퇴 준비': { p: ['연금·저축', '달러보험'], w: /연금|은퇴|노후|ISA|IRP|퇴직/ }
  };
  function nwsCares() {   /* 칩 이름은 고객 「지금 상황」 목록(CM_CARE) 그대로 — 그 목록에 없는 이름은 안 세움 */
    var L = []; try { L = (typeof CM_CARE !== 'undefined' && CM_CARE.filter) ? CM_CARE : []; } catch (e) { L = []; }
    return L.filter(function (k) { return k && NWS_CARE[k]; });
  }
  function nwsCareOf(cid) { var c = ''; try { c = cid && typeof cmOf === 'function' ? (cmOf(cid).care || '') : ''; } catch (e) { c = ''; } return NWS_CARE[c] ? c : ''; }
  function nwsFitOf(cid) {   /* 관심 갈래 — 고객 카드 「📰 오늘 소식」 이 쓰던 그 자(ccNewsCat) 그대로 · 못 읽으면 빈 글 */
    var k = ''; try { k = cid && typeof ccNewsCat === 'function' ? (ccNewsCat(cid) || '') : ''; } catch (e) { k = ''; }
    var t = ''; try { t = k && typeof APEX_FIT !== 'undefined' && APEX_FIT.catOf ? ((APEX_FIT.catOf(k) || {}).t || '') : ''; } catch (e2) { t = ''; }
    return { k: k, t: t };
  }
  function nwsSentTo(cid) {   /* 이분께 보낸 한 장 주제 — 고객 접촉 기록(📣 한 장 줄)에서 */
    var o = {}, m = null, L, i, x;
    try { m = cid && typeof cmMetaOf === 'function' ? cmMetaOf(cid, null) : null; } catch (e) { m = null; }
    L = (m && m.touch) || [];
    for (i = 0; i < L.length; i++) if (L[i] && ('' + L[i].note).indexOf(SENT_TAG) === 0) { x = ('' + L[i].note).match(/「([^」]+)」/); if (x) o[x[1]] = 1; }
    return o;
  }
  function nwsCareHit(care, x) { var C = NWS_CARE[care]; if (!C) return false; return x.tab === 'prod' ? C.p.indexOf(x.cat) >= 0 : C.w.test(x.title); }
  var NWS_RATE = /금리|예금|적금|저축|ISA|IRP|연금저축|파킹|특판|이자|채권/;
  var NWS_GOOD = /특판|최고|우대|높은|절세|혜택|비과세|세액공제|더 받|올려/;
  /* 주제(=보낸 기록의 「갈래」) — 제목에 든 낱말 하나. 없으면 갈래 이름 */
  var NWS_TOPIC = ['ISA', 'IRP', '연금저축', '퇴직연금', '국민연금', '기초연금', '연금', '실손', '간병', '치매', '암', '건강보험', '자동차보험', '운전자', '예금', '적금', '금리', '세금', '연말정산', '상속', '증여', '부동산', '전세', '대출', '지원금', '정책자금', '소상공인', '출산', '청년'];
  function nwsTopic(t, dflt) { var i; t = '' + (t || ''); for (i = 0; i < NWS_TOPIC.length; i++) if (t.indexOf(NWS_TOPIC[i]) >= 0) return NWS_TOPIC[i]; return dflt; }
  function nwsToks(t) { return polStrip(t).replace(/[^가-힣A-Za-z0-9%.]+/g, ' ').split(' ').filter(function (w) { return w.length >= 2; }); }
  /* 같은 일을 여러 언론사가 쓴 것 — 두 글자 넘는 낱말이 60% 넘게 겹치면 한 줄 */
  function nwsSame(a, b) {
    var A = nwsToks(a), B = nwsToks(b), n = 0, i; if (!A.length || !B.length) return false;
    for (i = 0; i < A.length; i++) if (B.indexOf(A[i]) >= 0) n++;
    return n / Math.min(A.length, B.length) >= 0.6;
  }
  function nwsDay(d) {   /* 기사 날짜 → 「12. 17」 · 못 읽으면 적지 않음 (9번) */
    var t = Date.parse(d || ''); if (!isFinite(t)) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(d || ''); return m ? (+m[2]) + '. ' + (+m[3]) : ''; }
    var k = new Date(t + 9 * 3600000); return (k.getUTCMonth() + 1) + '. ' + k.getUTCDate();
  }
  function nwsIsToday(d) { var t = Date.parse(d || ''); if (!isFinite(t)) return ('' + (d || '')).slice(0, 10) === kToday(); return new Date(t + 9 * 3600000).toISOString().slice(0, 10) === kToday(); }
  function nwsLive() {
    var L = []; try { if (typeof NLIVE !== 'undefined' && NLIVE.items && NLIVE.items.push) L = NLIVE.items; } catch (e) { L = []; }
    if (!L.length) { try { if (typeof nlLoad === 'function') { nlLoad(); L = NLIVE.items || []; } } catch (e2) { L = []; } }
    return L.filter(function (x) { return x && x.t; });
  }
  function nwsTabOf(x) {
    var c = x.cats || [];
    if (NWS_RATE.test(x.t) && (c.indexOf('save') >= 0 || c.indexOf('econ') >= 0 || c.indexOf('tax') >= 0)) return 'rate';
    if (c.indexOf('help') >= 0 || c.indexOf('fund') >= 0 || c.indexOf('tax') >= 0) return 'pol';
    return 'today';
  }
  function nwsBest() { var b = ''; try { b = bestCat(); } catch (e) { b = ''; } return b; }
  /* 지난 7일 내가 보낸 주제 (내 고객 접촉 기록) */
  function nwsSentWeek() { var o = {}, S; try { S = sentStats(kPlus(-7)); Object.keys(S.by).forEach(function (k) { if (S.by[k].s) o[k] = 1; }); } catch (e) {} return o; }
  function nwsBuild(opt) {   /* opt.sent — 점검이 「이번 주 보낸 주제」 를 바꿔 볼 때만 · opt.cid — 이분께(오늘 카드 · 고객 한 장에서 열 때) · opt.D — 상품 목록 */
    opt = opt || {};
    var out = { prod: [], pol: [], rate: [], today: [] }, all = [], add, best = nwsBest(), sentW = opt.sent || nwsSentWeek();
    var cid = opt.cid || '', care = cid ? nwsCareOf(cid) : '', fit = cid ? nwsFitOf(cid) : { k: '', t: '' }, sentC = cid ? nwsSentTo(cid) : {};
    add = function (x) {
      var i; if (x.tab !== 'prod') for (i = 0; i < all.length; i++) if (all[i].tab !== 'prod' && nwsSame(all[i].title, x.title)) { all[i].more++; return; }
      x.more = 0; all.push(x); out[x.tab].push(x);
    };
    mkPicks().forEach(function (x) { if (x && x.t) add({ tab: 'pol', title: polStrip(x.t), link: x.u || '', source: polStrip(x.src || ''), date: x.d || '', from: 'team', by: polStrip(x.by || ''), cats: [] }); });
    nwsLive().forEach(function (x) { add({ tab: nwsTabOf(x), title: polStrip(x.t), link: x.u || '', source: polStrip(x.s || ''), date: x.d || '', from: 'live', cats: x.cats || [] }); });
    /* 📦 상품전략기 — 🗓 이번 주 3개(weekPicks · 판 X892 그 자 그대로) 먼저, 그다음 이분 상황에 맞는 것, 그다음 이번 달 새 상품 */
    var D = opt.D || null, W = [], wk = {};
    try { W = D && D.list ? weekPicks(D, kToday(), WEEK.off) : []; } catch (eW) { W = []; }
    W.forEach(function (w) { wk[w.p.id] = w; });
    ((D && D.list) || []).forEach(function (p) {
      if (!p || !p.id) return;
      if (!wk[p.id] && !p.isNew && !(care && NWS_CARE[care].p.indexOf(p.cat) >= 0)) return;   /* 목록이 144개라 — 다 보기는 「상품 전부 보기」 */
      add({ tab: 'prod', title: p.title, pid: p.id, cat: p.cat, co: p.co || '', ic: p.ic || '📦', isNew: !!p.isNew, week: wk[p.id] ? wk[p.id].tag : '', from: 'prod', cats: [] });
    });
    all.forEach(function (x) {
      var dflt = x.tab === 'rate' ? '금리' : x.tab === 'pol' ? '정책 소식' : '오늘의 소식', why = [], sc = 0;
      x.topic = x.tab === 'prod' ? x.cat : nwsTopic(x.title, dflt);
      if (x.from === 'team') { sc += 3; why.push('📌 팀에 올린 소식' + (x.by ? '(' + x.by + ')' : '')); }
      if (x.week) { sc += 3; why.push('🗓 이번 주 3개 — ' + x.week); }
      if (x.tab !== 'prod' && nwsIsToday(x.date)) { sc += 2; why.push('오늘 나온 기사'); }
      if (x.tab === 'rate' && NWS_GOOD.test(x.title)) { sc += 2; why.push('고객께 반가운 금리 · 절세 소식'); }
      if (best && x.topic === best) { sc += 2; why.push('답장이 잘 오는 「' + best + '」'); }
      if (x.more) { sc += 1; why.push(x.more + 1 + '곳에서 다룬 일'); }
      if (care && nwsCareHit(care, x)) { sc += 5; why.push('상황 「' + care + '」 과 맞음'); }
      if (fit.k && (x.cats || []).indexOf(fit.k) >= 0) { sc += 2; why.push('관심 「' + (fit.t || fit.k) + '」 과 맞음'); }
      if (cid) {
        if (sentC[x.topic]) { sc -= 5; why.push('이분께 「' + x.topic + '」 이미 보냄'); }
        else why.push('이분께 아직 안 보낸 주제');
      } else if (sentW[x.topic]) { sc -= 4; why.push('이번 주 「' + x.topic + '」 이미 보냄'); }
      else why.push('이번 주 아직 안 보낸 주제');
      x.sc = sc; x.why = why; x.care = care && nwsCareHit(care, x) ? care : '';
    });
    ['prod', 'pol', 'rate', 'today'].forEach(function (k) { out[k].sort(function (a, b) { return b.sc - a.sc; }); out[k] = out[k].slice(0, 12); });
    /* ⭐ 하나 — 고객 없이 열면 기사에서만(오늘 화면 한 줄과 같은 답 · 상품 목록을 다 읽기 전후로 바뀌지 않게) · 이분께 열면 상품도 */
    out.rec = all.filter(function (x) { return cid || x.tab !== 'prod'; }).sort(function (a, b) { return b.sc - a.sc; })[0] || null;
    out.all = all; out.cid = cid; out.care = care; out.fit = fit;
    return out;
  }
  /* 📍 상황 칩을 누르면 — 네 갈래를 가로질러 그 상황에 맞는 것만(상품 먼저) */
  function nwsCareList(D, care) {
    return (D.all || []).filter(function (x) { return nwsCareHit(care, x); }).sort(function (a, b) { return (a.tab === 'prod' ? 0 : 1) - (b.tab === 'prod' ? 0 : 1) || b.sc - a.sc; }).slice(0, 12);
  }
  function nwsPol(x) {
    var t = polStrip(x.title).replace(/^(\s*[\[【][^\]】]{1,20}[\]】])+\s*/, '') || polStrip(x.title), pts = [{ k: '', d: polStrip(x.title) }];   /* 「[속보]」 · 「[자산관리와 절세]」 머리표는 표지 큰 글에서만 뺌 — 아래 줄엔 기사 제목 그대로 */
    return { pol: 1, kicker: x.topic, ic: '📰', hook: polHook(t), pts: pts, cta: '', src: x.source, over: polOver(t, pts), tag: '', when: nwsDay(x.date) };
  }
  function nwsWho(tp) {   /* ⭐ 이 주제로 먼저 연락할 분 — 아직 안 보냈고 2주간 연락 없던 분 수 (이름은 다음 창에서) */
    if (!whoReady()) return -1;
    var M = whoMine(), n = 0, i; for (i = 0; i < M.length; i++) if (whoRank(M[i], tp).r === 0) n++;
    return n;
  }
  function nwsRow(x, i) {
    if (x.tab === 'prod') return '<button class="it" onclick="inwNwsP(\'' + E(x.pid) + '\')"><span class="ic">' + E(x.ic) + '</span><span class="tx"><b>' + E(x.title) + '</b>' +
      '<small>' + E([x.cat, x.co].filter(Boolean).join(' · ')) + (x.week ? ' · ' + E(x.week) : x.isNew ? ' · 🆕 이번 달' : '') + '</small></span><span class="go">한 장 ›</span></button>';
    return '<button class="it" onclick="inwNwsA(' + i + ')"><span class="ic">' + (x.from === 'team' ? '📌' : x.tab === 'rate' ? '💰' : x.tab === 'pol' ? '📜' : '📰') + '</span><span class="tx"><b>' + E(x.title) + '</b>' +
      '<small>' + E([x.source, nwsDay(x.date)].filter(Boolean).join(' · ')) + (x.more ? ' · 같은 일 ' + (x.more + 1) + '곳' : '') + '</small></span><span class="go">한 장 ›</span></button>';
  }
  function nwsNm(cid) { var c = null; try { c = mineC(cid); } catch (e) { c = null; } return c ? whoNm(c) : ''; }
  function nwsHtml() {
    var D = NWS.L, rec = D.rec, pick = NWS.pick, tab = pick ? '' : (NWS.tab || (rec ? rec.tab : 'pol')), L = pick ? nwsCareList(D, pick) : (D[tab] || []), n, cn = !!polFromCN(), ex = 0, nm = D.cid ? nwsNm(D.cid) : '';
    try { ex = (typeof bizNewsExtra === 'function' ? bizNewsExtra() : []).length; } catch (e) { ex = 0; }
    var h = '<div class="box"><div class="hd"><b>' + (D.cid ? '⭐ ' + E(nm || '이분') + '님께 보낼 뉴스' : '📰 고객에게 보낼 뉴스') + '</b><button class="g" onclick="inwNwsClose()">닫기</button></div>' +
      (D.cid ? '<div class="sit">📍 지금 상황 <b>' + E(D.care || '몰라요') + '</b>' + (D.fit.t ? ' · 관심 <b>' + E(D.fit.t) + '</b>' : '') + (D.care ? '' : ' — 고객 화면 「지금 상황」 을 고르시면 거기 맞춰 골라 드려요') + '</div>' :
        '<div class="sub">① ⭐ 추천 → 그대로 보내도 되고, 아래에서 ② 글을 고르면 ③ 그림 · ④ 카톡 문구 · ⑤ 보낼 분까지 한 창에서 이어져요.</div>');
    if (rec) {
      n = D.cid ? -1 : nwsWho(rec.topic);
      h += '<div class="rec"><div class="rl">⭐ ' + (D.cid ? '이분께는 이걸 보내 보세요' : '오늘은 이걸 보내 보세요') + (rec.tab === 'prod' ? ' — 📦 상품' : '') + '</div><b>' + E(rec.title) + '</b>' +
        '<small>' + E(rec.tab === 'prod' ? [rec.cat, rec.co].filter(Boolean).join(' · ') : [rec.source, nwsDay(rec.date)].filter(Boolean).join(' · ')) + '</small>' +
        '<div class="rw">💡 ' + E(rec.why.join(' · ')) + '</div>' +
        (n > 0 ? '<div class="rw">👥 「' + E(rec.topic) + '」 아직 안 보냈고 2주간 연락 없던 분 <b>' + n + '분</b> — 다음 창 ⭐ 맨 위에 떠요</div>' : n === 0 ? '<div class="rw">👥 이 주제는 연락 드린 지 얼마 안 된 분들뿐이에요 — 보낸 분 적기에서 골라 주세요</div>' : '') +
        '<button class="big" onclick="inwNwsRec()">📜 이걸로 한 장 만들기 ›</button></div>';
    } else h += '<div class="em">아직 받아 둔 뉴스가 없어요.</div>';
    h += '<div class="chips">' + NWS_TABS.map(function (t) { return '<button class="' + (tab === t[0] ? 'on' : '') + '" onclick="inwNwsTab(\'' + t[0] + '\')">' + t[1] + '</button>'; }).join('') + '</div>';   /* 폰 한 줄에 넷 — 수는 안 적음 */
    var CR = nwsCares();
    if (CR.length) h += '<div class="cl">📍 상황으로 고르기</div><div class="cares">' + CR.map(function (k) { return '<button class="' + (pick === k ? 'on' : '') + '" onclick="inwNwsCare(\'' + E(k) + '\')">' + E(k) + '</button>'; }).join('') + '</div>';
    h += '<div class="ls">';
    if (tab === 'prod') {
      if (!NWS.D) h += '<div class="em">상품전략기 상품 목록을 읽는 중…</div>';
      else h += '<div class="cl">📦 상품전략기 ' + E(NWS.D.month || '') + ' — 🗓 이번 주 3개 먼저 (팀 모두 같은 세 개) <button type="button" class="wr" onclick="inwWeekMore()">🔀 다른 3개</button></div>' + lastWeekHtml(kToday());
    }
    if (tab === 'pol') {   /* 오늘의 카드뉴스 · 대표가 올린 소식도 여기서 — 만드는 곳은 그대로 */
      if (cn) h += '<button class="it" onclick="inwNwsCN()"><span class="ic">📜</span><span class="tx"><b>오늘의 카드뉴스 주제로 한 장</b><small>정책·상품 뉴스 화면에 떠 있는 주제</small></span><span class="go">한 장 ›</span></button>';
      for (var j = 0; j < ex && j < 5; j++) { var X = null; try { X = bizNewsExtra()[j]; } catch (e3) { X = null; } if (X && X.title) h += '<button class="it" onclick="inwNwsEx(' + j + ')"><span class="ic">🗞</span><span class="tx"><b>' + E(polStrip(X.title)) + '</b><small>대표가 올린 소식' + (X.date ? ' · ' + E(polStrip(X.date)) : '') + '</small></span><span class="go">한 장 ›</span></button>'; }
    }
    if (pick) h += L.length ? '' : '<div class="em">「' + E(pick) + '」 에 맞는 상품 · 기사가 오늘은 없어요.' + (NWS.D ? '' : ' (상품 목록을 읽는 중…)') + '</div>';
    if (L.length) h += L.map(function (x) { return nwsRow(x, D.all.indexOf(x)); }).join('');
    else if (!pick && tab !== 'prod') h += '<div class="em">' + (tab === 'rate' ? '오늘 받아 둔 금리 · 저축 기사가 없어요.' : '여기에 받아 둔 기사가 없어요.') + '</div>';
    if (tab === 'prod' && NWS.D) h += '<button class="it" onclick="inwNwsProd()"><span class="ic">📦</span><span class="tx"><b>상품 ' + ((NWS.D.list || []).length) + '개 전부 보기</b><small>암 · 간병 · 치매 · 운전자 … 찾아서 고르기</small></span><span class="go">고르기 ›</span></button>';
    if (tab === 'today' && typeof window.hmNw1Open === 'function') h += '<button class="it" onclick="inwNwsNw1()"><span class="ic">🖼</span><span class="tx"><b>오늘의 뉴스 한 장 (이미지)</b><small>오늘 받아 둔 소식 여러 개를 한 장으로 — SNS에 올리기</small></span><span class="go">만들기 ›</span></button>';
    h += '</div><button class="wide" onclick="inwNwsPull()"' + (NWS.busy ? ' disabled' : '') + '>' + (NWS.busy ? '⏳ 새 뉴스 모으는 중…' : '🔄 새 뉴스 모으기') + '</button>' +
      '<div class="ft">기사 제목 · 언론사 · 날짜만 그대로 옮겨요(본문 없음). 숫자 · 시행일은 원문에서 한 번 확인하고 보내 주세요. 상품은 상품전략기 고객 화면 글(약관 근거) 그대로예요.</div></div>';
    return h;
  }
  function nwsCss() {
    if (document.getElementById('inwNwsCss')) return; longCss();
    var s = document.createElement('style'); s.id = 'inwNwsCss';
    s.textContent = '#inwNws{position:fixed;top:0;left:0;right:0;bottom:0;z-index:99990;background:rgba(15,23,42,.72);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;-webkit-overflow-scrolling:touch}' +
      '#inwNws .box{background:#fff;max-width:560px;width:100%;margin:16px;border-radius:20px;padding:16px;box-sizing:border-box;font-size:15px;line-height:1.5;color:#191F28}' +
      '#inwNws .hd{display:flex;align-items:center;gap:8px;margin-bottom:6px}#inwNws .hd b{flex:1;font-size:17px}#inwNws .sub{font-size:15px;color:#4E5968;margin-bottom:10px}' +
      '#inwNws button{min-height:44px;border-radius:12px;border:0;padding:0 14px;font-weight:800;cursor:pointer;background:#F2F4F6;color:#191F28;font-size:15px}' +
      '#inwNws .rec{border:2px solid #3182F6;background:#F5F9FF;border-radius:16px;padding:12px 14px;margin-bottom:12px}#inwNws .rec .rl{font-weight:900;color:#1B64DA;margin-bottom:4px}' +
      '#inwNws .rec>b{display:block;font-size:16px;line-height:1.4}#inwNws .rec>small,#inwNws .it small{display:block;font-size:15px;color:#4E5968;font-weight:600}' +
      '#inwNws .rw{font-size:15px;color:#333D4B;margin-top:4px}#inwNws button.big{width:100%;margin-top:10px;background:#3182F6;color:#fff;font-size:16px}' +
      '#inwNws .chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}#inwNws .chips button{flex:1;padding:0 4px;white-space:nowrap;font-size:15px}#inwNws .chips button.on{background:#1B64DA;color:#fff}' +
      '#inwNws .ls{display:flex;flex-direction:column;gap:6px}#inwNws .it{display:flex;align-items:center;gap:10px;text-align:left;background:#fff;border:1px solid #E5E8EB;padding:10px 12px;min-height:56px}' +
      '#inwNws .it .ic{font-size:22px}#inwNws .it .tx{flex:1;min-width:0}#inwNws .it b{display:block;font-size:15px;line-height:1.4}#inwNws .it .go{color:#1B64DA;white-space:nowrap}' +
      '#inwNws .wy{background:#F2F4F6;border-radius:12px;padding:8px 12px;margin-bottom:6px;font-weight:700}#inwNws .sit{background:#FFF8E6;border-radius:12px;padding:8px 12px;margin-bottom:10px}#inwNws .cl{font-size:15px;font-weight:800;color:#4E5968;margin:2px 0 6px}' +
      '#inwNws .cares{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}#inwNws .cares button{border-radius:999px;padding:0 12px}#inwNws .cares button.on{background:#1B64DA;color:#fff}' +
      '#inwNws .em{padding:14px;text-align:center;color:#4E5968}#inwNws button.wide{width:100%;margin-top:10px}#inwNws button[disabled]{opacity:.5}#inwNws .ft{font-size:15px;color:#4E5968;margin-top:8px}';
    document.head.appendChild(s);
  }
  function nwsShow() {
    nwsCss(); NWS.L = nwsBuild({ cid: NWS.cid, D: NWS.D });
    var el = document.getElementById('inwNws');
    if (!el) { el = document.createElement('div'); el.id = 'inwNws'; el.onclick = function (e) { if (e.target === el) window.inwNwsClose(); }; document.body.appendChild(el); }
    el.innerHTML = nwsHtml();
  }
  window.inwNwsOpen = function (tab, cid) {   /* cid — 오늘 고객 카드 · 고객 한 장에서 「이분께」 */
    NWS.tab = tab || ''; NWS.cid = cid || ''; NWS.pick = '';
    try { whoKick(); } catch (e) {}
    nwsShow();
    if (!NWS.D) prodLoad(function (D) { if (D && D.list) { NWS.D = D; WEEK.D = WEEK.D || D; if (document.getElementById('inwNws')) nwsShow(); } });   /* 상품 목록은 앱 안 파일 — 서버 안 부름 */
    if (!nwsLive().length && !NWS.busy) window.inwNwsPull();   /* 비어 있을 때만 한 번 모은다 (7번) */
  };
  window.inwNwsCare = function (k) { NWS.pick = NWS.pick === k ? '' : (NWS_CARE[k] ? k : ''); nwsShow(); };
  window.inwNwsNw1 = function () { window.inwNwsClose(); try { window.hmNw1Open(); } catch (e) {} };
  window.inwNwsClose = function () { var el = document.getElementById('inwNws'); if (el) el.parentNode.removeChild(el); };
  window.inwNwsTab = function (k) { NWS.tab = k; NWS.pick = ''; nwsShow(); };
  window.inwNwsPull = function () {
    if (typeof nlPull !== 'function') { toastS('뉴스 모으기를 못 찾았어요 — 새로고침해 주세요.'); return; }
    NWS.busy = 1; if (document.getElementById('inwNws')) nwsShow();
    nlPull(function () { NWS.busy = 0; if (document.getElementById('inwNws')) nwsShow(); });
  };
  function nwsOpenOne(x) {
    if (x.tab === 'prod') { window.inwNwsP(x.pid); return; }
    var D = nwsPol(x); LONG.nextCid = NWS.cid; window.inwNwsClose(); openP({ id: 'pol:n:' + D.hook.join(' '), title: D.hook.join(' '), _pol: D });
  }
  window.inwNwsP = function (id) {   /* 상품 한 장 — 🗓 이번 주 3개를 누를 때(inwWeekGo)와 같은 길 */
    var L = (NWS.D && NWS.D.list) || [], i;
    for (i = 0; i < L.length; i++) if (L[i].id === id) { PICK.D = NWS.D; LONG.nextCid = NWS.cid; window.inwNwsClose(); openP(toP(L[i])); npAuto(LONG.P); return; }
    toastS('그 상품을 찾지 못했어요.');
  };
  window.inwNwsGo = function (tab, i) { var x = ((NWS.L || {})[tab] || [])[i | 0]; if (!x) { toastS('그 뉴스를 찾지 못했어요.'); return; } nwsOpenOne(x); };
  window.inwNwsA = function (i) { var x = ((NWS.L || {}).all || [])[i | 0]; if (!x) { toastS('그 뉴스를 찾지 못했어요.'); return; } nwsOpenOne(x); };
  window.inwNwsRec = function () { var x = NWS.L && NWS.L.rec; if (!x) return; nwsOpenOne(x); };
  window.inwNwsProd = function () { window.inwNwsClose(); window.inwProdPick(); };
  window.inwNwsCN = function () { window.inwNwsClose(); window.inwPolOpen(); };
  window.inwNwsEx = function (i) { window.inwNwsClose(); window.inwPolExtra(i); };
  /* 문 — 📰 고객에게 전할 뉴스 · 정책·상품 뉴스 맨 위 (같은 단추 한 벌) */
  function nwsDoor() {   /* 한 줄 — 정책·상품 뉴스 폰 길이 8화면 아래(check-ctgroup ⑦) · 색은 목각 안 색(check-mokgak) */
    return '<button type="button" id="inwNwsDoor" onclick="inwNwsOpen()" style="display:block;width:100%;min-height:48px;margin:6px 0 8px;border:2px solid #3182F6;background:#F5F9FF;border-radius:14px;padding:6px 14px;text-align:left;cursor:pointer;font-size:16px;font-weight:900;color:#191F28">' +
      '⭐ 오늘 보낼 뉴스 — 추천 보기 ›</button>';
  }
  /* 🏠 오늘 · 👤 고객 한 장에 서는 한 줄 (판 X1030) — ⭐ 는 위 nwsBuild 한 곳의 답 그대로(오늘 화면과 창이 다른 기사를 말하지 않게 · 5번).
     오늘 화면은 자주 다시 그려서 — 같은 날 · 같은 기사 수 · 1분 안이면 지난 답을 다시 씀 */
  var NWS_MEMO = { k: '', at: 0, rec: null };
  function nwsRecNow() {
    var k = kToday() + '|' + nwsLive().length + '|' + mkPicks().length, now = Date.now();
    if (NWS_MEMO.k === k && now - NWS_MEMO.at < 60000) return NWS_MEMO.rec;
    var r = null; try { r = nwsBuild({}).rec; } catch (e) { r = null; }
    NWS_MEMO = { k: k, at: now, rec: r }; return r;
  }
  window.INW_NWS = {
    line: function (cls) {   /* 600클럽 카드 안 한 줄 — ⭐ 제목이 그대로 보임 */
      var r = nwsRecNow();
      return '<button type="button" class="' + (cls || 'qnews') + '" id="inwNwsLine" onclick="inwNwsOpen()"><b>⭐ 오늘 보낼 뉴스</b><span>' + E(r ? r.title : '추천 보기') + '</span><i>›</i></button>';
    },
    who: function (cid, cls) {   /* 이분께 — 오늘 고객 카드 · 고객 한 장 */
      if (!cid) return '';
      return '<button type="button" class="' + (cls || 'qnews') + '" onclick="inwNwsOpen(\'\',\'' + E(cid) + '\')"><b>📰 이분께 보낼 뉴스</b><span>상황에 맞게 추천 · 고르기</span><i>›</i></button>';
    },
    say: nwsSay
  };
  /* 💬 보낼 말 테마 — 📜 정책 · 📦 상품 · 💰 금리 · 🌐 오늘 뉴스 (판 X1060)
     사장님 말씀 2026-12-19 「카톡이 상품전략기 말만 있고 상품정책뉴스나, 4년분급 관리 등 여러가지 테마로 선택할수 있도록 하기로 했잖아」.
     ★ 고르는 자 · 글은 있던 것 그대로 — 뉴스 고르기(nwsBuild · 이분 상황 점수) · 카톡 문구(msgText · 고른 말투) 한 곳씩 (5번).
       갈래마다 맨 위 하나만 · 기사는 제목 · 언론사 · 주소를 그대로 붙임(9번) · 기사가 없는 갈래는 안 세움(지어내지 않음 · 1번).
     ★ 서버 안 부름(nwsLive 는 이 기기에 받아 둔 것) · 고객 창이 그릴 때마다 부르므로 1분 기억(nwsRecNow 와 같은 꼴 · 7번). */
  var NWS_SAY = { k: '', at: 0, L: null }, NWS_SAY_T = { prod: ['📦', '상품 소식'], pol: ['📜', '정책 뉴스'], rate: ['💰', '금리 뉴스'], today: ['🌐', '오늘 뉴스'] };
  function nwsSay(cid) {
    var k = (cid || '') + '|' + kToday() + '|' + nwsLive().length + '|' + mkPicks().length + '|' + msgTone() + '|' + (NWS.D ? 1 : 0), now = Date.now();
    if (NWS_SAY.k === k && now - NWS_SAY.at < 60000) return NWS_SAY.L.slice();
    var D = null, out = [], seen = {}, tone = msgTone();
    try { D = nwsBuild({ cid: cid || '', D: NWS.D || WEEK.D || null }); } catch (e) { D = null; }
    var add = function (x, star) {
      if (!x || !x.title || seen[x.title]) return; seen[x.title] = 1;
      var T0 = NWS_SAY_T[x.tab] || ['📰', '뉴스'], P = x.tab === 'prod' ? { cat: x.cat, title: x.title } : { _pol: nwsPol(x), title: x.title };
      out.push({ lb: T0[0] + ' ' + T0[1], th: 'news', tab: x.tab, rec: !!star,   /* ⭐ 는 고객 창이 맨 앞 하나에만 붙임 — 두 별이 서면 어느 것이 추천인지 헷갈림 */
        note: x.title + (x.source ? ' — ' + x.source : '') + (x.why && x.why.length ? ' · ' + x.why[0] : ''),
        text: function () {
          var t = msgText(P, tone);
          if (x.link) t += '\n\n[읽어 보실 만한 기사]\n' + x.title + (x.source ? ' — ' + x.source : '') + '\n' + x.link;
          return t;
        } });
    };
    if (D) { add(D.rec, 1); ['pol', 'prod', 'rate', 'today'].forEach(function (t) { add((D[t] || [])[0]); }); }
    NWS_SAY = { k: k, at: now, L: out };
    return out.slice();
  }
  (function () {
    if (typeof window.renderNewsLive === 'function') {
      var _rn = window.renderNewsLive;
      window.renderNewsLive = function () {
        var h = _rn.apply(this, arguments);
        try { var k = h.indexOf('<div class="page-desc">'), e = k >= 0 ? h.indexOf('</div></div>', k) : -1; return e >= 0 ? h.slice(0, e + 12) + nwsDoor() + h.slice(e + 12) : h; } catch (e2) { return h; }
      };
    }
  })();

  /* ══ 🗂 상담 준비 한 장 · 🔁 다른 각도 한 장 · 🎣 미끼 레이더 한 곳 (판 X896) ══
     사장님 말씀 2026-12-14 「1번,2번 순서대로 해줘 미끼뉴스는 대표전용 아니어도 되고, 미끼레이더를 흩어지지 않게 간단하게 정보를 모으는 곳으로 하나로 만들고 싶다」
     (미끼 레이더 = 🎣 탭 하나 — 사장님 고름)
     ① 💬 답장 왔어요 → 🗂 상담 준비 한 장: 최근 연락 3줄 · 같은 갈래 상품 2~3개(약관 근거 큰 숫자 · 받는 것 · 안 되는 것) · 💬 대본 ①② + 거절 셋 · 📅 약속 날짜 적기(cmSave 한 번).
     ② 「한 번 더」 날(3일 뒤)이 된 📌 줄에 🔁 다른 각도 한 장 — 같은 갈래 다른 상품을 📖 길게 / ⚡ 짧게, 또는 📜 정책 뉴스로.
     🎣 미끼 레이더 한 곳 — 📥 모은 소식(📌 팀에 올린 것 · 🎣 미끼 레이더가 받은 것 · 🌐 오늘 들어온 보험 뉴스를 한 줄로) · 🎭 이달의 컨셉 · 🆕 이달 신상품.
        누구나 「📌 팀에 올리기」 — app_config 의 mikki_picks 한 줄(migration_91 이 그 한 줄만 팀원에게 엶 · db_sources 와 같은 방식).
        겹치는 칸(신상품 분석 · 약관 · 베스트 · 고객 제시 발췌 · 미끼 설계기 · 접촉 엔진)은 상품전략기 · 📜 한 장으로 바로 가는 단추로 대신. 예전 14칸 화면은 맨 아래 「자세히」.
     ★ 새 숫자 없음(큰 숫자는 상품 목록의 약관 근거 숫자 maxPick 그대로) · 고객 이름은 팀에 올리는 소식에 안 들어감(기사 제목·주소·출처·날짜 · 올린 사람 이름만). */
  function catProds(D, tp) { return ((D && D.list) || []).filter(function (p) { return p && p.cat === tp; }); }
  function sortBy(L, seed) { return L.slice().sort(function (a, b) { return ((b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)) || (hsh(a.id + '|' + seed) - hsh(b.id + '|' + seed)); }); }
  function prepProds(D, tp, seed) {
    var L = catProds(D, tp), A = L.filter(function (p) { return !!maxPick(p.numbers || []); });
    return sortBy(A.length >= 2 ? A : L, seed).slice(0, 3);
  }
  function sheetCss() {
    if (document.getElementById('inwPrepCss')) return;
    var st = document.createElement('style'); st.id = 'inwPrepCss';
    st.textContent = '.inw-sh{position:fixed;top:0;left:0;right:0;bottom:0;z-index:99991;background:rgba(15,23,42,.72);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;-webkit-overflow-scrolling:touch}' +
      '.inw-sh .box{background:#fff;max-width:560px;width:100%;margin:16px;border-radius:20px;padding:16px;box-sizing:border-box;font-size:15px;line-height:1.5;color:#191F28}' +
      '.inw-sh .hd{display:flex;align-items:center;gap:8px;margin-bottom:6px}.inw-sh .hd b{flex:1;font-size:17px}.inw-sh .sub{font-size:14px;color:#4E5968;margin-bottom:10px}' +
      '.inw-sh button{min-height:44px;border-radius:12px;border:0;padding:0 14px;font-weight:800;cursor:pointer;background:#F2F4F6;color:#191F28;font-size:15px}' +
      '.inw-sh .sc{margin:12px 0 0;padding:12px;border-radius:14px;background:#F7F9FA}.inw-sh .st{font-weight:900;font-size:15px;margin-bottom:6px}' +
      '.inw-sh .tl{font-size:14px;color:#333D4B;padding:4px 0;border-bottom:1px solid #EEF0F3}.inw-sh .tl:last-child{border-bottom:0}.inw-sh .tl b{color:#1A56DB}' +
      '.inw-sh .pc{background:#fff;border:1px solid #E5E8EB;border-radius:12px;padding:10px 12px;margin-top:8px}.inw-sh .pc .pt{font-weight:900;font-size:15px}.inw-sh .pc .pm{font-size:13px;color:#4E5968}' +
      '.inw-sh .pc .big{font-size:20px;font-weight:900;color:#1A56DB;margin:4px 0}.inw-sh .pc .g1{font-size:14px;color:#333D4B}.inw-sh .pc .n1{font-size:13px;color:#8A4B00}' +
      '.inw-sh .pc .bt{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.inw-sh .pc .bt button{flex:1 1 120px}.inw-sh .p{background:#1A56DB;color:#fff}' +
      '.inw-sh .rr{background:#fff;border-radius:10px;padding:8px 10px;margin-top:6px;border:1px solid #EEF0F3}.inw-sh .rl{font-size:13px;font-weight:900;color:#4E5968}.inw-sh .rt{font-size:14px;white-space:normal}.inw-sh .rr button{margin-top:6px;width:100%}' +
      '.inw-sh .dt{display:flex;gap:6px;flex-wrap:wrap}.inw-sh .dt input{flex:1 1 150px;min-height:44px;border:1.5px solid #B9D1F5;border-radius:12px;padding:0 10px;font-size:16px;box-sizing:border-box}' +
      '.inw-sh .wide{width:100%;margin-top:10px}.inw-sh .em{font-size:14px;color:#4E5968}';
    document.head.appendChild(st);
  }
  function sheet(id, html) {
    sheetCss();
    var el = document.getElementById(id);
    if (!el) { el = document.createElement('div'); el.id = id; el.className = 'inw-sh'; el.onclick = function (e) { if (e.target === el) el.parentNode.removeChild(el); }; document.body.appendChild(el); }
    el.innerHTML = '<div class="box">' + html + '</div>';
    return el;
  }
  function sheetClose(id) { var el = document.getElementById(id); if (el && el.parentNode) el.parentNode.removeChild(el); }
  function mineC(id) { var M = whoMine(), i; for (i = 0; i < M.length; i++) if (M[i].id === id) return M[i]; return null; }
  function prodCard(p, btns) {
    var mp = maxPick(p.numbers || []), g = (p.get || []).slice(0, 2), n = (p.not || []).slice(0, 1);
    return '<div class="pc"><div class="pt">' + E(p.ic || '📦') + ' ' + E(p.title) + '</div><div class="pm">' + E(p.cat) + (p.co ? ' · ' + E(p.co) : '') + (p.isNew ? ' · 이번 달 새로' : '') + '</div>' +
      (mp ? '<div class="big">' + E(mp.pre || '') + ' ' + E(mp.big || '') + '</div>' : '') +
      g.map(function (t) { return '<div class="g1">✓ ' + E(polStrip(t)) + '</div>'; }).join('') +
      n.map(function (t) { return '<div class="n1">⚠ ' + E(polStrip(t)) + '</div>'; }).join('') +
      '<div class="bt">' + btns + '</div></div>';
  }

  /* ① 🗂 상담 준비 한 장 */
  var PREP = { id: '', tp: '', D: null, rp: [], busy: '' };
  function prepTopic(id) { var t = sentLast(id); return t ? topicOf(t.note) : ''; }
  function prepRows(id) {
    return touchesOf(id).slice(0, 3).map(function (x) { return '<div class="tl"><b>' + E(kDay(x.at || '')) + '</b> · ' + E(x.how || '') + ' · ' + E(polStrip(x.note || '')) + '</div>'; }).join('') ||
      '<div class="em">아직 연락 기록이 없어요.</div>';
  }
  function prepHtml(c, tp, D) {
    var L = prepProds(D, tp, c.id), P = L[0] ? toP(L[0]) : { cat: tp, title: tp }, R = replyOf(P), rows = [];
    PREP.rp = [];
    var row = function (lb, t) { PREP.rp.push(t); return '<div class="rr"><div class="rl">' + E(lb) + '</div><div class="rt">' + E(t).replace(/\n/g, '<br>') + '</div><button onclick="inwPrepCopy(' + (PREP.rp.length - 1) + ')">📋 복사</button></div>'; };
    rows = R.steps.slice(0, 2).map(function (s) { return row(s[0], s[1]); }).concat(R.obj.map(function (s) { return row('「' + s[0] + '」 이 오면', s[1]); }));
    return '<div class="hd"><b>🗂 ' + E(whoNm(c)) + '님 상담 준비 — 「' + E(tp) + '」</b><button onclick="inwPrepClose()">닫기</button></div>' +
      '<div class="sub">답장이 왔어요 🎉 상담 전에 이 한 장만 보고 가세요. 숫자는 약관 근거 숫자 그대로예요.</div>' +
      '<div class="sc"><div class="st">📇 최근 연락</div>' + prepRows(c.id) + '</div>' +
      '<div class="sc"><div class="st">📦 같은 종류 상품 ' + L.length + '개</div>' +
      (L.length ? L.map(function (p) { return prodCard(p, '<button class="p" onclick="inwPrepP(\'' + E(p.id) + '\',\'long\')">📜 한 장 만들기</button>'); }).join('') : '<div class="em">이 종류 상품을 상품 목록에서 못 찾았어요 — 상품전략기에서 골라 주세요.</div>') +
      '<button class="wide" onclick="inwPrepClose();go(\'insight\')">🧭 상품전략기 열기 — 약관 탭 「질문 × 상품 표」 · 약관 글끼리 비교</button></div>' +
      '<div class="sc"><div class="st">💬 이렇게 말해 보세요</div>' + rows.join('') + '</div>' +
      '<div class="sc"><div class="st">📅 약속 잡혔어요</div><div class="dt"><input type="date" id="inwPrepD" value="' + E(kPlus(1)) + '" min="' + E(kToday()) + '">' +
      '<button class="p" onclick="inwPrepDate()">약속 날짜 적기</button></div><div class="em" style="margin-top:6px">적으면 그날 오늘 할 일에 「🤝 상담 약속」 이 떠요.</div></div>';
  }
  window.inwPrepOpen = function (id) {
    if (!whoReady()) { toastS('고객 명단을 아직 다 못 읽었어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
    var c = mineC(id), tp = prepTopic(id);
    if (!c || !tp) { toastS('이분께 보낸 한 장 기록이 없어요.'); return; }
    prodLoad(function (D) { PREP.id = id; PREP.tp = tp; PREP.D = D; sheet('inwPrep', prepHtml(c, tp, D)); });
  };
  window.inwPrepClose = function () { sheetClose('inwPrep'); };
  window.inwPrepCopy = function (k) { var t = PREP.rp[k]; if (t) copyT(t); };
  window.inwPrepP = function (id, m) {
    var L = (PREP.D && PREP.D.list) || [], i;
    for (i = 0; i < L.length; i++) if (L[i].id === id) { sheetClose('inwPrep'); sheetClose('inwAng'); LONG.mode = m === 'long' ? 'long' : 'short'; openP(toP(L[i])); return; }
  };
  function apptWhat(tp) { return ('🤝 「' + tp + '」 상담 약속 — 🗂 상담 준비 한 장 보고 가기').slice(0, 120); }
  function apptPatch(id, tp, d) {
    var L = (cmNextAll(id) || []).slice(), hit = -1, i, k, key = '💬 「' + tp + '」 답장';
    for (i = 0; i < L.length; i++) if (L[i] && ('' + L[i].what).indexOf(key) === 0) hit = i;
    k = hit >= 0 && L[hit].k && L[hit].k !== 'old' ? L[hit].k : (typeof cmNextKey === 'function' ? cmNextKey() : 'nx' + Date.now());
    if (hit >= 0) L[hit] = { k: k, what: apptWhat(tp), due: d, at: L[hit].at || kToday() };
    else L.push({ k: k, what: apptWhat(tp), due: d, at: kToday() });
    return cmNextPatch(id, L);
  }
  window.inwPrepDate = function () {
    var el = document.getElementById('inwPrepD'), d = el ? ('' + el.value) : '', id = PREP.id, tp = PREP.tp;
    if (!/^\d{4}-\d\d-\d\d$/.test(d)) { toastS('약속 날짜를 골라 주세요.'); return; }
    if (d < kToday()) { toastS('지난 날짜는 적을 수 없어요.'); return; }
    if (PREP.busy || !id || !whoReady() || !mineC(id)) return;
    PREP.busy = id;
    var ap = apptPatch(id, tp, d), T = (cmOf(id).touch || []).slice();
    T.unshift({ at: kToday(), how: '카톡', note: ('📅 약속 — 「' + tp + '」 ' + kDay(d)).slice(0, 140) }); ap.touch = T;   /* 📈 판 X906 — 깔때기 「약속」 칸이 셈 */
    cmSave(id, ap, function () {
      PREP.busy = ''; sheetClose('inwPrep'); sentRepaint(); meRepaint();
      try { if (typeof cmDetailPaint === 'function') cmDetailPaint(id); } catch (e) {}
      toastS('🤝 ' + kDay(d) + ' 상담 약속을 적었어요 — 그날 오늘 할 일에 떠요', 5000);
    }, function () { PREP.busy = ''; });
  };

  /* ② 🔁 다른 각도 한 장 — 「한 번 더」 날이 된 분께 같은 이야기를 또 보내지 않게 */
  function angleDue(id) { var n = sentNext(id); return !!(n && n.due && n.due <= kToday()); }
  function angleHtml(c, tp, D) {
    var t = sentLast(c.id) || {}, L = sortBy(catProds(D, tp), c.id + '|' + (t.at || '')).slice(0, 3);
    return '<div class="hd"><b>🔁 ' + E(whoNm(c)) + '님께 다른 이야기로 — 「' + E(tp) + '」</b><button onclick="inwAngClose()">닫기</button></div>' +
      '<div class="sub">' + E(kDay(t.at || '')) + '에 보낸 한 장에 아직 답이 없어요. 같은 걸 또 보내기보다, 같은 이야기를 다른 상품 · 다른 길이로 보내 보세요.</div>' +
      (L.length ? L.map(function (p) {
        return prodCard(p, '<button class="p" onclick="inwPrepP(\'' + E(p.id) + '\',\'long\')">📖 길게 · 자세히</button><button onclick="inwPrepP(\'' + E(p.id) + '\',\'short\')">⚡ 짧게 · 한눈에</button>');
      }).join('') : '<div class="em">「' + E(tp) + '」 종류 상품이 상품 목록에 없어요 — 아래 두 길로 골라 보세요.</div>') +
      '<button class="wide" onclick="inwAngClose();inwPolOpen()">📜 정책 뉴스로 한 장</button>' +
      '<button class="wide" onclick="inwAngClose();inwProdPick()">📦 다른 상품 고르기</button>' +
      '<div class="em" style="margin-top:8px">보내고 나서 「👤 보낸 고객 적기」 를 누르면 「한 번 더」 날짜가 다시 3일 뒤로 옮겨져요.</div>';
  }
  window.inwAngleGo = function (id) {
    if (!whoReady()) { toastS('고객 명단을 아직 다 못 읽었어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
    var c = mineC(id), tp = prepTopic(id);
    if (!c || !tp) { toastS('이분께 보낸 한 장 기록이 없어요.'); return; }
    prodLoad(function (D) { PREP.D = D; sheet('inwAng', angleHtml(c, tp, D)); });
  };
  window.inwAngClose = function () { sheetClose('inwAng'); };

  /* 🎣 미끼 레이더 한 곳 — 📌 팀에 올리기(누구나) */
  var MK = { list: [], busy: '' };
  function mkPicks() { var v = []; try { v = JSON.parse((typeof OS !== 'undefined' && OS.cfg && OS.cfg.mikki_picks) || '[]') || []; } catch (e) { v = []; } return v && v.push ? v : []; }
  function mkKey(t) { return polStrip(t).replace(/\s+/g, '').slice(0, 28); }
  function mkHttp(u) { return /^https?:\/\//.test('' + (u || '')) ? '' + u : ''; }
  function mkLive() {
    var L = []; try { if (typeof NLIVE !== 'undefined' && NLIVE.items && NLIVE.items.push) L = NLIVE.items; } catch (e) { L = []; }
    return L.filter(function (x) { return x && x.t && (x.cats || []).indexOf('ins') >= 0; })
      .map(function (x) { return { title: x.t, link: x.u || '', source: x.s || '', date: x.d || '', tags: [], why: [], from: 'live' }; });
  }
  function mkAll() {
    var out = [], seen = {}, add = function (x) { var k = mkKey(x.title); if (!k || seen[k]) return; seen[k] = 1; out.push(x); };
    mkPicks().forEach(function (x) { if (x && x.t) add({ title: x.t, link: x.u || '', source: x.src || '', date: x.d || '', tags: [], why: [], from: 'team', by: x.by || '', at: x.at || '' }); });
    mkNews().forEach(function (x) { add({ title: x.title, link: x.link || '', source: x.source || '', date: x.date || '', tags: x.tags || [], why: x.why || [], from: 'mk' }); });
    mkLive().forEach(add);
    return out.slice(0, 8);
  }
  window.inwMkPin = function (i) {
    var it = MK.list[i | 0], sb = typeof osClient === 'function' ? osClient() : null, me = '';
    if (!it || it.from === 'team' || MK.busy) return;
    if (!sb) { toastS('서버 연결이 필요해요 — 로그인 뒤 다시 눌러 주세요.'); return; }
    try { me = (OS.profile && OS.profile.name) || ''; } catch (e) { me = ''; }
    MK.busy = '1';
    sb.from('app_config').select('value').eq('key', 'mikki_picks').then(function (r) {
      var L = []; try { L = JSON.parse((r && r.data && r.data[0] && r.data[0].value) || '[]') || []; } catch (e) { L = []; }
      if (!L.push) L = [];
      var k = mkKey(it.title), old = kPlus(-30), j;
      for (j = 0; j < L.length; j++) if (mkKey(L[j].t) === k) { MK.busy = ''; toastS('이미 팀에 올라가 있어요.'); return; }
      L.unshift({ t: polStrip(it.title).slice(0, 160), u: mkHttp(it.link), src: polStrip(it.source).slice(0, 40), d: polStrip(it.date).slice(0, 16), by: polStrip(me).slice(0, 20), at: kToday() });
      L = L.filter(function (x) { return x && x.t && (x.at || '') >= old; }).slice(0, 20);
      var v = JSON.stringify(L);
      return sb.from('app_config').upsert([{ key: 'mikki_picks', value: v, updated_at: new Date().toISOString() }], { onConflict: 'key' }).then(function (w) {
        MK.busy = '';
        if (w && w.error) { toastS('올리지 못했어요 — ' + (w.error.message || ''), 6000); return; }
        try { OS.cfg = OS.cfg || {}; OS.cfg.mikki_picks = v; } catch (e) {}
        mkRepaint(); toastS('📌 팀에 올렸어요 — 팀원 모두의 🎣 미끼 레이더에 떠요', 4000);
      });
    }, function () { MK.busy = ''; toastS('올리지 못했어요 — 잠시 뒤 다시 눌러 주세요.'); });
  };
  window.inwMkPull = function () { if (typeof nlPull === 'function') nlPull(mkRepaint); else toastS('뉴스 모으기를 못 찾았어요 — 새로고침해 주세요.'); };
  window.inwMkProd = function (id) {
    prodLoad(function (D) { var L = (D && D.list) || [], i; for (i = 0; i < L.length; i++) if (L[i].id === id) { openP(toP(L[i])); return; } });
  };
  function mkNewRows(D) {
    var seen = {}, L = ((D && D.list) || []).filter(function (p) { if (!p.isNew || seen[p.cat] || !maxPick(p.numbers || [])) return false; seen[p.cat] = 1; return true; }).slice(0, 4);   /* 갈래가 서로 다른 넷 */
    return L.length ? L.map(function (p) { var mp = maxPick(p.numbers || []);
      return '<button type="button" class="nwc-np" onclick="inwMkProd(\'' + E(p.id) + '\')"><span>' + E(p.ic || '📦') + ' ' + E(p.title) + '</span><em>' + E(p.cat) + ' · ' + E((mp.pre || '') + ' ' + (mp.big || '')) + '</em></button>'; }).join('')
      : '<div class="nwc-mt">이번 달 새 상품이 아직 없어요.</div>';
  }
  function mkNewFill() { var el = document.getElementById('nwcMkNew'); if (!el) return; prodLoad(function (D) { var e2 = document.getElementById('nwcMkNew'); if (e2) e2.innerHTML = mkNewRows(D); mkMatchFill(D); }); }
  function mkRepaint() { var el = document.getElementById('nwcMikki'); if (el) { el.outerHTML = mikkiHtml(); mkNewFill(); } }

  /* ══ 🤝 상담 결과 한 줄 · 📈 내 한 장 깔때기 · 🧩 소식 → 맞는 상품 한 장 · 📰 뉴스 오래됨 알림 (판 X906) ══
     사장님 말씀 2026-12-14 「순서대로 다 해줘」 (① 결과 한 줄 → ② 깔때기 → ③ 소식→상품 → ④ 오래됨)
     ① 「🤝 상담 약속」 날이 되면 📌 줄에 「🤝 상담 어땠어요?」 — ✅ 계약했어요 · ⏸ 생각해 볼게요 · ✋ 이번엔 안 해요.
        접촉 기록 한 줄(만남) + 약속 줄을 다음 할 일로 바꿈(cmSave 한 번): ✅ 7일 뒤 「🎁 소개 여쭙기」 · ⏸ 7일 뒤 「다시 여쭙기」 · ✋ 90일 뒤 「☕ 안부 한 번」.
        🏆 600클럽 — 상담 결과를 적으면 초회상담(cho), 계약이면 계약체결(con)도 저절로(같은 분 하루 한 번은 c6Act 가 막음).
        소개는 실제로 여쭤보고 「🎁 여쭤봤어요」 를 눌렀을 때만(ref · 접촉 기록 한 줄 + 🎁 할 일 끝냄).
     ② 📌 내가 보낸 한 장 — 보냄 · 답장 · 약속 · 계약 네 칸 · 갈래마다 가장 많이 끊기는 칸 한 줄(앞 칸이 3번 넘을 때만 · 내 기록만).
     ③ 🎣 모은 소식 줄마다 제목으로 갈래를 짐작해 「🧩 맞는 상품」 둘 — 누르면 그 기사가 📰 실제 뉴스 자리에 들어간 상품 한 장(기사 제목 그대로).
     ④ 한 장에 쓰는 실제 뉴스 표(NEWS)에 자료 시점(at) — 1년이 넘으면 한 장 창(만드는 사람만 봄)과 🎣 칸에 「새 기사로 바꿔 보세요」.
     ★ 새 표·새 저장 길 없음(CRM cmSave) · 새 숫자 없음(깔때기는 내 접촉 기록을 세기만 · 기사 제목은 그대로). */
  var RS_TAG = '🤝 상담 — ';
  var RES = {
    ok: ['✅', '계약했어요', 7, '🎁 「{tp}」 계약 — 소개 여쭙기 (🎁 대본)', '7일 뒤 🎁 소개 여쭙기'],
    wait: ['⏸', '생각해 볼게요', 7, '⏸ 「{tp}」 생각해 볼게요 — 다시 여쭙기', '7일 뒤 다시 여쭙기'],
    no: ['✋', '이번엔 안 해요', 90, '☕ 「{tp}」 안부 한 번 — 이번엔 안 하신 분', '90일 뒤 안부 한 번만']
  };
  var FOL = {
    ok: [['① 고마움', '오늘 믿고 맡겨 주셔서 정말 고마워요 😊 앞으로 보험금 받을 일 생기시면 제일 먼저 연락 주세요.'],
      ['② 이유', '고객님처럼 「몰랐는데 빈 곳이 있었네」 하시는 분이 생각보다 많아요.'],
      ['③ 떠올리기', '혹시 주변에 요즘 보험 때문에 고민하시는 분, 한 분 떠오르시나요?'],
      ['④ 부담 덜기', '가입 권유는 안 할게요. 지금 보험이 괜찮은지 같이 한 번 봐 드리기만 해요.'],
      ['⑤ 다음', '편하실 때 그분께 제 연락처만 전해 주셔도 돼요. 제가 먼저 연락드려도 괜찮을까요?']],
    wait: [['다시 여쭙기', '지난번 이야기 나눈 「{tp}」, 생각해 보셨어요? 😊 궁금한 게 남았으면 편하게 물어보세요. 한 번 더 같이 볼까요?'],
      ['부담 덜기', '지금 정하지 않으셔도 괜찮아요. 다만 빈 곳은 아프고 나서야 보이니까, 마음 정해지시면 언제든 말씀 주세요.']],
    no: [['안부 한 번', '잘 지내셨어요? 😊 지난번엔 시간 내 주셔서 고마웠어요. 그사이 보험 때문에 궁금한 거 생기셨으면 편하게 물어보세요.']]
  };
  var FL = { id: '', tp: '', k: '', busy: '', rp: [] };
  function flowCss() {
    sheetCss();
    if (document.getElementById('inwFlowCss')) return;
    var st = document.createElement('style'); st.id = 'inwFlowCss';
    st.textContent = '.inw-sh .wide small,.inw-sh .rs small{display:block;font-size:13px;font-weight:600;margin-top:2px}.inw-sh .rs{display:flex;flex-direction:column;gap:8px;margin-top:6px}.inw-sh .rs button{min-height:56px;text-align:left}' +
      '#inwLong .old{margin:10px 0 0;border:1.5px solid #FFD8A8;border-radius:14px;background:#FFF9F0;padding:10px 12px;font-size:14px;color:#8A4B00;line-height:1.5}#inwLong .old button{margin-top:8px;width:100%}' +
      '#inwLong .np{margin:10px 0 0;border:1px solid #E5E8EB;border-radius:14px;background:#F7F9FA;padding:10px 12px;font-size:14px;color:#333D4B;line-height:1.5}#inwLong .np.old{border:1.5px solid #FFD8A8;background:#FFF9F0;color:#8A4B00}' +
      '#inwLong .np>button{margin-top:8px;width:100%}#inwLong .np .ne{margin-top:6px;color:#4E5968}#inwLong .np .ni{background:#fff;border:1px solid #EEF0F3;border-radius:10px;padding:8px 10px;margin-top:6px;color:#191F28}' +
      '#inwLong .np .ni small{display:block;color:#4E5968;font-size:13px}#inwLong .np .ni button{margin-top:6px;width:100%;background:#1A56DB;color:#fff}';
    document.head.appendChild(st);
  }
  function nxFind(id, pre) {
    var L = [], i;
    try { L = cmNextAll(id) || []; } catch (e) { L = []; }
    for (i = 0; i < L.length; i++) if (L[i] && ('' + L[i].what).indexOf(pre) === 0) return L[i];
    return null;
  }
  function apptNext(id) { return nxFind(id, '🤝 「'); }
  function resLast(id, tp, from) {
    var L = touchesOf(id), i, x, k;
    for (i = 0; i < L.length; i++) {
      x = L[i]; if (!x || (x.at || '') < (from || '')) continue;
      if (('' + (x.note || '')).indexOf(RS_TAG + '「' + tp + '」') !== 0) continue;
      for (k in RES) if (RES.hasOwnProperty(k) && ('' + x.note).indexOf(RES[k][0]) > 0) return { k: k, at: x.at || '' };
    }
    return null;
  }
  function flowOpen(id) { var h = nxFind(id, '☕ 「'); return !!(apptNext(id) || nxFind(id, '🎁 「') || nxFind(id, '⏸ 「') || (h && h.due && h.due <= kToday())); }   /* ☕ 판 X954 — 안부 날이 되면 다시 줄에 */
  function resNote(tp, k) { return (RS_TAG + '「' + tp + '」 ' + RES[k][0] + ' ' + RES[k][1]).slice(0, 140); }
  function resPatch(id, tp, k) {
    var m = cmOf(id), T = (m.touch || []).slice(), at = kToday(), L = (cmNextAll(id) || []).slice(), hit = -1, i, kk, nx, p, key = '🤝 「' + tp + '」';
    T.unshift({ at: at, how: '만남', note: resNote(tp, k) });
    for (i = 0; i < L.length; i++) if (L[i] && ('' + L[i].what).indexOf(key) === 0) hit = i;
    kk = hit >= 0 && L[hit].k && L[hit].k !== 'old' ? L[hit].k : (typeof cmNextKey === 'function' ? cmNextKey() : 'nx' + Date.now());
    nx = { k: kk, what: RES[k][3].replace('{tp}', tp).slice(0, 120), due: kPlus(RES[k][2]), at: at };
    if (hit >= 0) L[hit] = nx; else L.push(nx);
    p = cmNextPatch(id, L); p.touch = T;
    if (k === 'ok' && !(m && m.cd)) p.cd = at;   /* 📆 판 X956 — 계약일이 비었으면 오늘로 → 📆 4년 유지관리(48개월)에 바로 */
    return p;
  }
  /* 📌 줄 — 약속·결과 단계면 이 줄이 대신 섬(sentRows 가 부름) */
  function flowRow(r) {
    var id = r.c.id, tp = topicOf(r.t.note), ap = apptNext(id), rs = resLast(id, tp, r.t.at), nt = ('' + r.t.note).replace(SENT_TAG + ' — ', ''), b = '', st = '';
    if (rs) {
      st = ' → <b>' + RES[rs.k][0] + ' ' + E(kDay(rs.at)) + ' ' + E(RES[rs.k][1]) + '</b>';
      if (rs.k === 'ok' && nxFind(id, '🎁 「' + tp + '」')) b = '<button type="button" class="rb g" onclick="inwFolOpen(\'' + E(id) + '\')">🎁 소개 여쭙기 대본</button>';
      else if (rs.k === 'ok') b = '<button type="button" class="rb" onclick="inwIntroOpen(\'' + E(id) + '\')">👤 소개받았어요</button>';   /* 🎁 판 X954 */
      else if (rs.k === 'no' && helloDue(id, tp)) b = '<button type="button" class="rb" onclick="inwHelloOpen(\'' + E(id) + '\')">☕ 안부 한 장</button>';   /* ☕ 판 X954 */
      else if (rs.k === 'wait' && nxFind(id, '⏸ 「' + tp + '」')) b = '<button type="button" class="rb g" onclick="inwFolOpen(\'' + E(id) + '\')">⏸ 다시 여쭙기 대본</button>';
    } else if (ap && topicOf(ap.what) === tp) {
      st = ' → <b>🤝 ' + E(kDay(ap.due)) + ' 상담 약속</b>';
      b = ap.due <= kToday() ? '<button type="button" class="rb" onclick="inwResOpen(\'' + E(id) + '\')">🤝 상담 어땠어요?</button>' :
        '<button type="button" class="rb g" onclick="inwPrepOpen(\'' + E(id) + '\')">🗂 상담 준비 한 장</button>';
    } else return '';
    return '<div class="sr"><b>' + E(whoNm(r.c)) + '</b>님 · ' + E(kDay(r.t.at)) + ' · ' + E(nt) + st + b + '</div>';
  }
  function resHtml(c, tp, ap) {
    var k, h = '';
    for (k in RES) if (RES.hasOwnProperty(k)) h += '<button type="button" class="' + (k === 'ok' ? 'p' : '') + '" onclick="inwResGo(\'' + k + '\')"' + (FL.busy ? ' disabled' : '') + '>' + RES[k][0] + ' ' + E(RES[k][1]) + '<small>' + E(RES[k][4]) + '</small></button>';
    return '<div class="hd"><b>🤝 ' + E(whoNm(c)) + '님 상담 어땠어요? — 「' + E(tp) + '」</b><button onclick="inwResClose()">닫기</button></div>' +
      '<div class="sub">' + E(kDay(ap && ap.due || '')) + ' 상담 — 하나만 눌러 주세요. 접촉 기록에 남고, 다음 할 일이 저절로 잡혀요.</div>' +
      '<div class="rs">' + h + '</div>' +
      '<div class="em" style="margin-top:8px">🏆 600클럽 — 초회상담이 저절로 들어가요(계약이면 계약체결도).</div>';
  }
  window.inwResOpen = function (id) {
    if (!whoReady()) { toastS('고객 명단을 아직 다 못 읽었어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
    var c = mineC(id), ap = apptNext(id), tp = ap ? topicOf(ap.what) : '';
    if (!c || !tp) { toastS('이분 상담 약속을 못 찾았어요.'); return; }
    FL.id = id; FL.tp = tp; flowCss(); sheet('inwRes', resHtml(c, tp, ap));
  };
  window.inwResClose = function () { sheetClose('inwRes'); };
  window.inwResGo = function (k) {
    var id = FL.id, tp = FL.tp, c = mineC(id);
    if (!RES[k] || FL.busy || !id || !tp || !whoReady() || !c || !apptNext(id)) return;
    FL.busy = id;
    var cdNew = k === 'ok' && !(cmOf(id) || {}).cd;
    cmSave(id, resPatch(id, tp, k), function () {
      FL.busy = ''; sheetClose('inwRes'); sentRepaint(); meRepaint();
      try { if (typeof cmDetailPaint === 'function') cmDetailPaint(id); } catch (e) {}
      var c6 = false;
      try { if (typeof window.c6Act === 'function') { c6 = window.c6Act('cho', 1, 'inwcho:' + id); if (k === 'ok') window.c6Act('con', 1, 'inwcon:' + id); } } catch (e3) { c6 = false; }
      toastS(RES[k][0] + ' ' + whoNm(c) + '님 상담 결과를 적었어요 — ' + RES[k][4] + ' 할 일이 잡혔어요' + (cdNew ? ' · 📆 4년 유지관리 시작' : '') + (c6 === true ? ' · 🏆 600클럽' : ''), 5000);
      FL.k = k; folShow(c, tp, k);
    }, function () { FL.busy = ''; });
  };
  function folHtml(c, tp, k) {
    FL.rp = [];
    var rows = (FOL[k] || []).map(function (s) {
      var t = s[1].replace('{tp}', tp); FL.rp.push(t);
      return '<div class="rr"><div class="rl">' + E(s[0]) + '</div><div class="rt">' + E(t) + '</div><button onclick="inwFolCopy(' + (FL.rp.length - 1) + ')">📋 복사</button></div>';
    }).join('');
    var T = { ok: '🎁 소개 여쭙기 — 다섯 마디', wait: '⏸ 다시 여쭙기', no: '☕ 안부 한 번' };
    return '<div class="hd"><b>' + E(T[k]) + ' — ' + E(whoNm(c)) + '님</b><button onclick="inwFolClose()">닫기</button></div>' +
      '<div class="sub">' + (k === 'ok' ? '계약 축하드려요 🎉 증권 전해 드릴 때 이렇게 여쭤 보세요. 한 번에 다 말하지 말고 한 마디씩, 물음으로 끝내요.' :
        k === 'wait' ? E(kDay(kPlus(7))) + '에 오늘 할 일로 떠요. 그때 이렇게 여쭤 보세요.' : '90일 뒤 오늘 할 일에 「안부 한 번」 이 떠요. 그때까지는 연락을 쉬어요.') + '</div>' +
      '<div class="sc">' + rows + '</div>' +
      (k === 'ok' ? '<button class="wide p" onclick="inwRefGo()"' + (FL.busy ? ' disabled' : '') + '>🎁 소개 여쭤봤어요 <small>접촉 기록에 남기고 할 일을 끝내요 · 🏆 600클럽 소개 여쭙기</small></button>' +
        '<button class="wide" onclick="inwIntroOpen(\'' + E(c.id) + '\')">👤 소개받았어요 <small>소개받은 분 이름 → 고객으로 넣기 · 첫 한 장</small></button>' : '');   /* 🎁 판 X954 */
  }
  function folShow(c, tp, k) { if (!FOL[k]) return; flowCss(); sheet('inwFol', folHtml(c, tp, k)); }
  window.inwFolOpen = function (id) {
    if (!whoReady()) { toastS('고객 명단을 아직 다 못 읽었어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
    var c = mineC(id), t = sentLast(id), tp = t ? topicOf(t.note) : '', rs = tp ? resLast(id, tp, t.at) : null;
    if (!c || !rs) { toastS('이분 상담 결과를 못 찾았어요.'); return; }
    FL.id = id; FL.tp = tp; FL.k = rs.k; folShow(c, tp, rs.k);
  };
  window.inwFolClose = function () { sheetClose('inwFol'); };
  window.inwFolCopy = function (k) { var t = FL.rp[k]; if (t) copyT(t); };
  function refPatch(id, tp) {
    var m = cmOf(id), T = (m.touch || []).slice(), L = (cmNextAll(id) || []).filter(function (x) { return !(x && ('' + x.what).indexOf('🎁 「' + tp + '」') === 0); }), p;
    T.unshift({ at: kToday(), how: '만남', note: ('🎁 소개 여쭤봄 — 「' + tp + '」').slice(0, 140) });
    p = cmNextPatch(id, L); p.touch = T;
    return p;
  }
  window.inwRefGo = function () {
    var id = FL.id, tp = FL.tp, c = mineC(id);
    if (FL.busy || !id || !tp || !whoReady() || !c || !nxFind(id, '🎁 「' + tp + '」')) { if (c && !FL.busy) toastS('이미 적어 두셨어요.'); return; }
    FL.busy = id;
    cmSave(id, refPatch(id, tp), function () {
      FL.busy = ''; sheetClose('inwFol'); sentRepaint(); meRepaint();
      try { if (typeof cmDetailPaint === 'function') cmDetailPaint(id); } catch (e) {}
      var c6 = false; try { c6 = typeof window.c6Act === 'function' ? window.c6Act('ref', 1, 'inwref:' + id) : false; } catch (e3) { c6 = false; }
      toastS('🎁 ' + whoNm(c) + '님께 소개 여쭤본 걸 적었어요' + (c6 === true ? ' · 🏆 600클럽 소개 여쭙기' : ''), 4000);
    }, function () { FL.busy = ''; });
  };

  /* ② 📈 깔때기 — 끊기는 칸 한 줄(앞 칸이 3번 넘을 때만 · 숫자를 지어내지 않음) */
  function funnelHint(S) {
    var ks = Object.keys(S.by), i, b, k;
    for (i = 0; i < ks.length; i++) {
      k = ks[i]; b = S.by[k];
      if (b.s >= 3 && !b.r) return '「' + k + '」 한 장은 아직 답장이 없어요 → 🔁 다른 이야기로 한 장이나 다른 종류로 바꿔 보세요.';
      if (b.r >= 3 && !b.a) return '「' + k + '」 답장은 오는데 약속까지 안 가요 → 🗂 상담 준비 한 장의 대본 ①② 를 써 보세요.';
      if (b.a >= 3 && !b.c) return '「' + k + '」 약속은 잡히는데 계약까지 안 가요 → 상품전략기 「질문 × 상품 표」 로 준비해 보세요.';
    }
    return '';
  }

  /* ③ 🧩 소식 → 맞는 상품 — 기사 제목으로 갈래 짐작(짐작이 안 되면 안 붙임) */
  var MK_CAT = [['간편·유병자', /간편|유병|고혈압|당뇨|병력/], ['암·치료비', /암|항암|표적|중입자|양성자/], ['간병·치매', /간병|요양|치매|돌봄/],
    ['뇌·심장', /뇌졸중|뇌혈관|뇌출혈|심장|심근|협심|혈관/], ['운전자·상해', /운전|교통사고|스쿨존|자동차|음주/], ['연금·저축', /연금|노후|은퇴|세액공제/],
    ['달러보험', /달러|환율|외화/], ['종신·정기', /종신|사망보험|정기보험|유족/], ['어린이·태아', /어린이|태아|자녀|출산|임신/], ['건강·수술', /수술|입원|실손|비급여|건강보험/]];
  function mkCatOf(t) { t = '' + (t || ''); for (var i = 0; i < MK_CAT.length; i++) if (MK_CAT[i][1].test(t)) return MK_CAT[i][0]; return ''; }
  function mkMatch(x, D) {
    var cat = mkCatOf(x && x.title); if (!cat) return [];
    var L = catProds(D, cat).filter(function (p) { return !!maxPick(p.numbers || []); });
    return sortBy(L, mkKey(x.title)).slice(0, 2);
  }
  function mkMatchHtml(x, i, D) {
    var L = mkMatch(x, D); if (!L.length) return '';
    return '<span class="ml">🧩 맞는 상품 · ' + E(L[0].cat) + '</span>' + L.map(function (p) {
      return '<button type="button" class="mp" onclick="inwMkMatch(' + i + ',\'' + E(p.id) + '\')">' + E(p.ic || '📦') + ' ' + E(p.title) + '</button>'; }).join('');
  }
  function mkMatchFill(D) { (MK.list || []).forEach(function (x, i) { var el = document.getElementById('nwcMm' + i); if (el) el.innerHTML = mkMatchHtml(x, i, D); }); }
  function mkNewsOf(it) {
    var src = [polStrip(it.source || ''), polStrip(('' + (it.date || '')).slice(0, 16))].filter(function (s) { return !!s; }).join(' · ');
    return { h: polStrip(it.title).slice(0, 80), s: '이 소식, 내 보험과도 이어져 있을 수 있어요.', src: (src || '뉴스') + ' 보도' };
  }
  window.inwMkMatch = function (i, pid) {
    var it = (MK.list || [])[i | 0]; if (!it) return;
    prodLoad(function (D) {
      var L = (D && D.list) || [], j, P;
      for (j = 0; j < L.length; j++) if (L[j].id === pid) { P = toP(L[j]); P.mkNews = mkNewsOf(it); openP(P); return; }
      toastS('그 상품을 찾지 못했어요.');
    });
  };

  /* ④ 📰 뉴스 오래됨 — 자료 시점이 1년 넘은 표 */
  var NEWS_LB = { cancer: '암', care: '간병', brainheart: '뇌·심장', annuity: '연금·달러', life: '종신', driver: '운전자' };
  function newsOld(n) { return !!(n && n.at && n.at < kPlus(-365).slice(0, 7)); }
  function atLabel(a) { var m = /^(\d{4})(?:-(\d\d))?$/.exec(a || ''); return m ? m[1] + '년' + (m[2] ? ' ' + (+m[2]) + '월' : '') : (a || ''); }
  function staleList() { var o = [], k; for (k in NEWS_LB) if (NEWS_LB.hasOwnProperty(k) && newsOld(NEWS[k])) o.push({ k: k, lb: NEWS_LB[k], at: NEWS[k].at }); return o; }
  function staleMk() {
    var L = staleList(); if (!L.length) return '';
    return '<div class="nwc-mt">⚠ 한 장 뉴스 표 중 1년 넘은 자료 — ' + L.map(function (x) { return E(x.lb) + '(' + E(atLabel(x.at)) + ')'; }).join(' · ') + ' · 그 종류 한 장을 열면 「📰 새 뉴스 모아줘」 로 요즘 기사를 받아 넣을 수 있어요(위 소식의 「🧩 맞는 상품」 도 돼요).</div>';
  }
  window.inwStaleGo = function () { window.inwLongClose(); NWC.tab = 'mikki'; go('biz_news'); };

  /* 📰 새 뉴스 모아줘 (판 X927) — 사장님 말씀 2026-12-14 「1년 넘은 뉴스 이건, 그냥 뉴스모으기 처럼 하면 뉴스 모아줘, 버튼 만들고」
     한 장 창에서 그 갈래 뉴스를 받아 와(CRM 의 nlPullCat → /api/market · config/sources.json 「한장_」 칸 = 구글 뉴스 검색)
     「이 기사로」 를 누르면 📰 실제 뉴스 자리에 들어감(기사 제목 그대로 · 출처·날짜 · 덧붙인 말에 숫자 없음). ↩ 원래 뉴스로 되돌리기.
     ★ 이 파일은 서버를 안 부름(부르는 건 index.html 의 nlPullCat) · 고른 기사는 이 한 장에만(저장 안 함). */
  var NP = { busy: false, list: null, err: '', k: '' };
  var NEWS_FEED = { cancer: '한장_암', care: '한장_간병', brainheart: '한장_뇌심장', annuity: '한장_연금', life: '한장_종신', driver: '한장_운전자' };
  NEWS_FEED.health = NEWS_FEED.simple = NEWS_FEED.kids = NEWS_FEED.etc = NEWS_FEED.cancer; NEWS_FEED.dollar = NEWS_FEED.annuity;
  function npHtml(P) {
    if (!P || P._pol) return '';
    var n = NEWS[hookOf(P).k], old = !P.mkNews && newsOld(n), key = P.id || P.title, h;
    if (NP.k !== key) { NP.list = null; NP.err = ''; NP.k = key; }
    flowCss();
    h = '<div class="np' + (old ? ' old' : '') + '"><div class="nt">' + (old ? '⚠ 이 한 장의 📰 실제 뉴스는 <b>' + E(atLabel(n.at)) + '</b> 자료예요 — 1년이 넘었어요.' :
      P.mkNews ? (P.mkAuto ? '📰 이번 주 한 장이라 <b>요즘 기사</b>를 미리 넣어 뒀어요.' : '📰 실제 뉴스 — 고르신 기사가 들어가 있어요.') : '📰 실제 뉴스를 요즘 기사로 바꿀 수 있어요.') + '</div>' +
      '<button class="g" onclick="inwNewsPull()"' + (NP.busy ? ' disabled' : '') + '>' + (NP.busy ? '뉴스 모으는 중…' : '📰 새 뉴스 모아줘') + '</button>';
    if (NP.err) h += '<div class="ne">' + E(NP.err) + '</div>';
    if (NP.list) h += NP.list.length ? NP.list.map(function (x, i) {
      return '<div class="ni"><b>' + E(x.t) + '</b><small>' + E([x.s, x.d].filter(function (v) { return !!v; }).join(' · ')) + '</small><button onclick="inwNewsUse(' + i + ')">이 기사로</button></div>';
    }).join('') : '<div class="ne">이 종류 새 기사를 못 찾았어요 — 잠시 뒤 다시 눌러 주세요.</div>';
    if (P.mkNews) h += '<button class="g" onclick="inwNewsBack()">↩ 원래 뉴스로</button>';
    return h + '</div>';
  }
  function npRepaint() { var el = document.querySelector ? document.querySelector('#inwLong .np') : null; if (el) el.outerHTML = npHtml(LONG.P); }
  window.inwNewsPull = function () {
    var P = LONG.P; if (!P || NP.busy) return;
    if (typeof nlPullCat !== 'function') { NP.err = '뉴스 모으기를 못 찾았어요 — 새로고침해 주세요.'; npRepaint(); return; }
    NP.busy = true; NP.err = ''; NP.k = P.id || P.title; npRepaint();
    nlPullCat(NEWS_FEED[hookOf(P).k] || '한장_암', function (L, err) {
      NP.busy = false; NP.err = err || '';
      NP.list = err ? null : (L || []).filter(function (x) { return x && x.t; }).slice(0, 6);
      npRepaint();
    });
  };
  window.inwNewsUse = function (i) {
    var x = NP.list && NP.list[i | 0]; if (!x || !LONG.P) return;
    LONG.P.mkNews = mkNewsOf({ title: x.t, source: x.s, date: x.d }); delete LONG.P.mkAuto; NP.list = null; longShow();
    toastS('📰 그 기사로 바꿨어요 — 한 장을 다시 그렸어요', 3000);
  };
  window.inwNewsBack = function () { if (!LONG.P) return; delete LONG.P.mkNews; delete LONG.P.mkAuto; NP.list = null; longShow(); };


  /* ══ 🎁 소개받았어요 · ⚡ 이번 주 3개 요즘 기사 · ☕ 안부 한 장 · 🗓 지난주 돌아보기 (판 X954) ══════════
     사장님 말씀 2026-12-16 「응 1번부터 4번까지 띄워줘」
     ① 🎁 계약하신 분 줄·소개 대본에 「👤 소개받았어요」 → 이름 → 그분(소개해 주신 분) 접촉 기록 한 줄(cmSave 한 번)
        → ➕ 고객으로 넣기(CRM 「고객 넣기」 창을 이름·「소개」·소개자까지 채워 엶 — 새 저장 코드 없음) · 📜 첫 한 장 · 첫 인사 한 줄
        ★ 첫 인사엔 소개해 주신 분의 보험 이야기를 안 넣음(그분 정보)
     ② ⚡ 이번 주 3개 카드를 누르면 그 갈래 요즘 기사(30일 안)를 📰 자리에 미리 — 못 받으면 표 그대로 · ↩ 원래 뉴스로
     ③ ☕ 「이번엔 안 해요」 분 안부 날 — 권유 없는 계절 안부 한 장(숫자 없음) · 📋 복사 · 「☕ 안부 보냈어요」(cmSave 한 번)
     ④ 🗓 월요일 — 이번 주 3개 위에 지난주(월~일) 보낸·답장·약속·계약 한 줄 + 다음 한 마디(내 기록만) */
  var IN = { id: '', tp: '', nm: '', busy: '' };
  var HELLO_SEA = {
    w: '요즘 많이 추워졌죠? 감기 조심하시고 따뜻하게 지내세요 😊',
    sp: '환절기라 아침저녁으로 쌀쌀하죠? 건강 잘 챙기고 계시죠 😊',
    su: '더위에 지치지는 않으셨어요? 물 자주 드시고 건강 잘 챙기세요 😊',
    au: '날이 많이 선선해졌어요. 건강하게 잘 지내고 계시죠? 😊'
  };
  var HELLO_TIP = '병원 다녀오시면 영수증이랑 진료비 세부내역서는 버리지 말고 모아 두세요. 나중에 보험금 청구할 때 쓸 수 있어요.';
  var HELLO_END = '궁금한 거 생기면 편하게 물어보세요. 언제든 괜찮아요.';
  function helloSea(d) { var m = +(('' + d).slice(5, 7)); return m === 12 || m <= 2 ? 'w' : m <= 5 ? 'sp' : m <= 8 ? 'su' : 'au'; }
  function helloLines(c, d) { return ['안녕하세요 ' + whoNm(c) + '님, ' + HELLO_SEA[helloSea(d || kToday())], HELLO_TIP, HELLO_END]; }
  function helloDue(id, tp) { var h = nxFind(id, '☕ 「' + tp + '」'); return !!(h && h.due && h.due <= kToday()); }
  function introGreet(nm, by) { return '안녕하세요 ' + nm + '님 😊 ' + by + '님 소개로 연락드려요. 가입 권유보다는, 지금 갖고 계신 보험이 괜찮은지 같이 한 번 봐 드리려고요. 편하실 때 잠깐 이야기 나눠도 될까요?'; }
  function introPatch(id, tp, nm) {
    var m = cmOf(id), T = (m.touch || []).slice();
    T.unshift({ at: kToday(), how: '만남', note: ('🎁 소개받음 — ' + nm + '님 (「' + tp + '」 계약하신 분)').slice(0, 140) });
    return { touch: T };
  }
  function helloPatch(id, tp) {
    var m = cmOf(id), T = (m.touch || []).slice(), L = (cmNextAll(id) || []).filter(function (x) { return !(x && ('' + x.what).indexOf('☕ 「' + tp + '」') === 0); }), p;
    T.unshift({ at: kToday(), how: '카톡', note: ('☕ 안부 — 「' + tp + '」 권유 없이 안부만').slice(0, 140) });
    p = cmNextPatch(id, L); p.touch = T;
    return p;
  }
  function introHtml(c, tp) {
    return '<div class="hd"><b>👤 ' + E(whoNm(c)) + '님이 소개해 주셨어요</b><button onclick="inwIntroClose()">닫기</button></div>' +
      '<div class="sub">소개받은 분 이름을 적어 주세요. ' + E(whoNm(c)) + '님 접촉 기록에 「🎁 소개받음」 이 남고, 바로 고객으로 넣을 수 있어요.</div>' +
      '<div class="dt"><input id="inwIntroNm" type="text" maxlength="20" placeholder="예: 성춘향" autocomplete="off"><button class="p" onclick="inwIntroGo()"' + (IN.busy ? ' disabled' : '') + '>적기</button></div>';
  }
  function introNextHtml(c, tp, nm) {
    var g = introGreet(nm, whoNm(c)); FL.rp = [g];
    return '<div class="hd"><b>🎁 ' + E(nm) + '님 — 이제 이렇게</b><button onclick="inwIntroClose()">닫기</button></div>' +
      '<div class="sub">' + E(whoNm(c)) + '님 접촉 기록에 적었어요. 아래 차례로 해 보세요.</div>' +
      '<button class="wide p" onclick="inwIntroAdd()">➕ ' + E(nm) + '님 고객으로 넣기 <small>고객 넣기 창이 이름 · 「소개」 · 소개해 주신 분까지 채워서 열려요</small></button>' +
      '<div class="sc"><div class="st">💬 첫 인사 한 줄</div><div class="rr"><div class="rt">' + E(g) + '</div><button onclick="inwFolCopy(0)">📋 복사</button></div>' +
      '<div class="em" style="margin-top:6px">소개해 주신 분의 보험 이야기는 꺼내지 않아요 — 그분 정보예요.</div></div>' +
      '<button class="wide" onclick="inwIntroOne()">📜 ' + E(nm) + '님께 보낼 첫 한 장 <small>「' + E(tp) + '」 종류 한 장부터 — 다른 상품으로 바꿀 수 있어요</small></button>';
  }
  window.inwIntroOpen = function (id) {
    if (!whoReady()) { toastS('고객 명단을 아직 다 못 읽었어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
    var c = mineC(id), t = sentLast(id), tp = t ? topicOf(t.note) : '';
    if (!c || !tp) { toastS('이분 기록을 못 찾았어요.'); return; }
    sheetClose('inwFol'); IN.id = id; IN.tp = tp; IN.nm = ''; flowCss(); sheet('inwIntro', introHtml(c, tp));
    try { var n = document.getElementById('inwIntroNm'); if (n) n.focus(); } catch (e) {}
  };
  window.inwIntroClose = function () { sheetClose('inwIntro'); };
  window.inwIntroGo = function () {
    var id = IN.id, tp = IN.tp, c = mineC(id), el = document.getElementById('inwIntroNm'), nm = el ? ('' + el.value).replace(/^\s+|\s+$/g, '').slice(0, 20) : '';
    if (!nm) { toastS('소개받은 분 이름을 적어 주세요.'); return; }
    if (IN.busy || !id || !tp || !c || !whoReady()) return;
    IN.busy = id;
    cmSave(id, introPatch(id, tp, nm), function () {
      IN.busy = ''; IN.nm = nm; sentRepaint(); meRepaint();
      try { if (typeof cmDetailPaint === 'function') cmDetailPaint(id); } catch (e) {}
      sheet('inwIntro', introNextHtml(c, tp, nm));
      toastS('🎁 ' + whoNm(c) + '님 접촉 기록에 「' + nm + '님 소개」 를 적었어요', 3500);
    }, function () { IN.busy = ''; });
  };
  window.inwIntroAdd = function () {
    var c = mineC(IN.id), nm = IN.nm;
    if (!nm || !c) return;
    if (typeof cregOpen !== 'function' || typeof cregStep !== 'function' || typeof CREG === 'undefined') { toastS('고객 넣기 창을 아직 못 읽었어요 — 새로고침해 주세요.'); return; }
    sheetClose('inwIntro');
    cregOpen();
    var n = document.getElementById('cregNm'); if (n) n.value = nm;
    CREG.src = 'ref'; CREG.ref = ('' + whoNm(c)).slice(0, 20);
    cregStep(3);
  };
  window.inwIntroOne = function () {
    var tp = IN.tp;
    sheetClose('inwIntro');
    prodLoad(function (D) {
      var L = catProds(D, tp).filter(function (p) { return p.isNew; }), A = L.length ? L : catProds(D, tp);
      if (!A.length) { window.inwProdPick(); return; }
      A = A.slice().sort(function (a, b) { return (maxPick(b.numbers || []) ? 1 : 0) - (maxPick(a.numbers || []) ? 1 : 0); });
      PICK.D = D; openP(toP(A[0])); npAuto(LONG.P);
    });
  };
  function helloHtml(c, tp) {
    var L = helloLines(c, kToday()); FL.rp = [L.join('\n\n')].concat(L);
    return '<div class="hd"><b>☕ ' + E(whoNm(c)) + '님 안부 한 장</b><button onclick="inwHelloClose()">닫기</button></div>' +
      '<div class="sub">「이번엔 안 해요」 하신 지 90일 — 권유 없이 안부만 전해요. 숫자 · 상품 이야기는 넣지 않았어요.</div>' +
      '<div class="sc">' + L.map(function (t, i) { return '<div class="rr"><div class="rt">' + E(t) + '</div><button onclick="inwFolCopy(' + (i + 1) + ')">📋 복사</button></div>'; }).join('') +
      '<button class="wide" onclick="inwFolCopy(0)">📋 세 줄 한 번에 복사</button></div>' +
      '<button class="wide p" onclick="inwHelloGo()"' + (IN.busy ? ' disabled' : '') + '>☕ 안부 보냈어요 <small>접촉 기록에 남기고 할 일을 끝내요</small></button>';
  }
  window.inwHelloOpen = function (id) {
    if (!whoReady()) { toastS('고객 명단을 아직 다 못 읽었어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
    var c = mineC(id), t = sentLast(id), tp = t ? topicOf(t.note) : '';
    if (!c || !tp || !helloDue(id, tp)) { toastS('이분 안부 날을 못 찾았어요.'); return; }
    IN.id = id; IN.tp = tp; flowCss(); sheet('inwHello', helloHtml(c, tp));
  };
  window.inwHelloClose = function () { sheetClose('inwHello'); };
  window.inwHelloGo = function () {
    var id = IN.id, tp = IN.tp, c = mineC(id);
    if (IN.busy || !id || !tp || !c || !whoReady() || !helloDue(id, tp)) return;
    IN.busy = id;
    cmSave(id, helloPatch(id, tp), function () {
      IN.busy = ''; sheetClose('inwHello'); sentRepaint(); meRepaint();
      try { if (typeof cmDetailPaint === 'function') cmDetailPaint(id); } catch (e) {}
      toastS('☕ ' + whoNm(c) + '님께 안부 전한 걸 적었어요', 3500);
    }, function () { IN.busy = ''; });
  };
  /* ⚡ 이번 주 3개 — 요즘 기사(30일 안) 첫 건을 미리(이미 고른 기사가 있으면 안 바꿈) */
  function npAuto(P) {
    if (!P || P._pol || P.mkNews || typeof nlPullCat !== 'function') return;
    var feed = NEWS_FEED[hookOf(P).k] || '한장_암', from = kPlus(-30);
    nlPullCat(feed, function (L, err) {
      if (err || !L || LONG.P !== P || P.mkNews) return;
      var x = null, i;
      for (i = 0; i < L.length; i++) if (L[i] && L[i].t && L[i].d && L[i].d >= from) { x = L[i]; break; }
      if (!x) return;
      P.mkNews = mkNewsOf({ title: x.t, source: x.s, date: x.d }); P.mkAuto = 1; NP.list = null;
      try { longShow(); } catch (e) {}
      toastS('📰 요즘 기사를 미리 넣어 뒀어요 — ↩ 원래 뉴스로 되돌릴 수 있어요', 3500);
    });
  }
  /* 🗓 월요일 — 지난주(월~일) 내 기록 한 줄 */
  function lastWeekLine(today) {
    if (!whoReady()) return '';
    var mon = weekMon(today), from = new Date(Date.parse(mon + 'T00:00:00Z') - 7 * 86400000).toISOString().slice(0, 10),
      to = new Date(Date.parse(mon + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10), S = sentStats(from, to), nx;
    if (!S.sent) nx = '지난주엔 보낸 한 장이 없어요 → 아래 세 개 중 하나로 시작해 보세요.';
    else if (S.best) nx = '답장이 온 「' + S.best + '」 종류를 이번 주에도 한 번 더 보내 보세요.';
    else nx = '지난주엔 답장이 없었어요 → 이번 주는 다른 종류로 바꿔 보세요.';
    return '🗓 지난주 돌아보기 — 보낸 ' + S.sent + ' · 답장 ' + S.rep + ' · 약속 ' + S.appt + ' · 계약 ' + S.deal + ' → ' + nx;
  }
  function lastWeekHtml(today) {
    if (weekMon(today) !== today) return '';   /* 월요일에만 */
    var t = lastWeekLine(today);
    return t ? '<div class="wy">' + E(t) + '</div>' : '';
  }

  /* ══ 🛰 오늘에 — 한 장 흐름 할 일 (판 X956) ══════════════════════════════════
     사장님 말씀 2026-12-16 「머지해주고, 이걸 오늘에다가 활용할수 있도록 만들어」
     홈 「🛰 자비스가 챙기는 중」 시트에 「📣 한 장 — 오늘 할 것」 한 묶음(청구 CLS_DUE 와 같은 꼴 · home-v2.js 두 줄).
     오늘(또는 지난) 날짜인 한 장 할 일만 — 📣 한 번 더 · 🤝 상담 약속 · 🎁 소개 여쭙기 · ⏸ 다시 여쭙기 · ☕ 안부 한 번.
     줄마다 <b>그 자리에서 끝내는 단추</b>(이미 있는 창을 그대로 엶) — 새 셈 · 새 저장 없음.
     ★ 같은 할 일이 「직접 적어 둔 일정 · 밀린 것」 에도 서면 두 줄이 되므로 home-v2 가 INW_DUE.mine(글) 으로 거름. */
  var DUE_K = [['📣 「', 'more', '📣', '한 번 더'], ['🤝 「', 'appt', '🤝', '상담 약속'], ['🎁 「', 'ref', '🎁', '소개 여쭙기'], ['⏸ 「', 'wait', '⏸', '다시 여쭙기'], ['☕ 「', 'hello', '☕', '안부 한 번']];
  function dueKind(what) { var w = '' + (what || ''), i; for (i = 0; i < DUE_K.length; i++) if (w.indexOf(DUE_K[i][0]) === 0) return DUE_K[i]; return null; }
  function dueList() {
    try { whoKick(); } catch (e) {}
    if (!whoReady()) return [];
    var M = whoMine(), td = kToday(), out = [], i, j, L, x, k;
    for (i = 0; i < M.length; i++) {
      try { L = cmNextAll(M[i].id) || []; } catch (e2) { L = []; }
      for (j = 0; j < L.length; j++) {
        x = L[j]; k = x && dueKind(x.what);
        if (!k || !x.due || x.due > td) continue;
        out.push({ id: M[i].id, nm: whoNm(M[i]), k: k[1], e: k[2], lab: k[3], tp: topicOf(x.what), due: x.due, late: x.due < td });
      }
      cgOf(M[i].id, td).forEach(function (q) { out.push({ id: M[i].id, nm: whoNm(M[i]), k: q.k, e: q.k === 'bd' ? '🎂' : '🎉', lab: q.k === 'bd' ? '생일' : '가입 ' + q.n + '주년', tp: '', due: td, late: false }); });   /* 🎂🎉 판 X956 */
    }
    out.sort(function (a, b) { return a.due < b.due ? -1 : (a.due > b.due ? 1 : 0); });
    return out;
  }
  function dueBtns(x) {
    var q = '\'' + E(x.id) + '\'', b = function (cls, fn, t) { return '<button type="button" class="' + cls + '" onclick="' + fn + '(' + q + ')">' + t + '</button>'; };
    if (x.k === 'more') return b('p', 'inwReplyGo', '💬 답장 왔어요') + b('g', 'inwAngleGo', '🔁 다른 이야기로 한 장');
    if (x.k === 'appt') return b('p', 'inwResOpen', '🤝 상담 어땠어요?') + b('g', 'inwPrepOpen', '🗂 상담 준비 한 장');
    if (x.k === 'ref') return b('p', 'inwFolOpen', '🎁 소개 여쭙기 대본') + b('g', 'inwIntroOpen', '👤 소개받았어요');
    if (x.k === 'wait') return b('p', 'inwFolOpen', '⏸ 다시 여쭙기 대본');
    if (x.k === 'hello') return b('p', 'inwHelloOpen', '☕ 안부 한 장');
    if (x.k === 'bd' || x.k === 'anni') return b('p', 'inwCongOpen', x.k === 'bd' ? '🎂 축하 한 장' : '🎉 감사 한 장');
    return '';
  }
  function dueCss() {
    if (document.getElementById('inwDueCss')) return;
    var st = document.createElement('style'); st.id = 'inwDueCss';
    st.textContent = '.inw-due-r{background:#fff;border:1px solid #E5E8EB;border-radius:14px;padding:12px;margin-top:8px;color:#191F28;font-size:15px;line-height:1.45}' +
      '.inw-due-r .s{font-size:13px;color:#4E5968;margin-top:2px}.inw-due-r .s.l{color:#B42318;font-weight:700}' +
      '.inw-due-b{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.inw-due .inw-due-b button,#hv2Sheet .inw-due .inw-due-b button{flex:1 1 130px;min-height:44px;border-radius:12px;border:1px solid #E5E8EB;font-weight:800;font-size:14px;cursor:pointer;background:#F2F4F6;color:#191F28;justify-content:center}' +
      '.inw-due-f{display:block;width:100%;text-align:left;background:#fff;border:1px solid #E5E8EB;border-radius:14px;padding:14px;margin-top:8px;color:#191F28;font-size:16px;cursor:pointer;min-height:56px}.inw-due-f span{display:block;font-size:14px;color:#4E5968;margin-top:3px}.inw-due-x{border:0;background:none;color:#1A56DB;font-weight:700;font-size:13px;cursor:pointer;padding:0 4px}' +
      '.inw-due .inw-due-b button.p,#hv2Sheet .inw-due .inw-due-b button.p{background:#1A56DB;border-color:#1A56DB;color:#fff}.inw-due-n{font-size:13px;color:#4E5968;padding:8px 4px 0}';
    document.head.appendChild(st);
  }
  /* 🧹 판 X1009 — 「오늘」 👆 카드(한 분씩)와 같은 할 일이라 🛰 에서는 <b>접힌 한 줄</b>로만 (사장님 말씀 2026-12-17 「순서대로 다 해줘」 ①).
     펴면 예전 목록 그대로 — 한꺼번에 보고 싶을 때만. 새 저장 없음(펴짐은 이 화면에서만). */
  var DUE_OPEN = { on: false };
  window.inwDueOpen = function () { DUE_OPEN.on = !DUE_OPEN.on; homeRe(); };
  function dueHtml() {
    var D = dueList();
    if (!D.length) return '';
    dueCss();
    if (!DUE_OPEN.on) return '<div class="inw-due inw-due-fold"><button type="button" class="inw-due-f" onclick="inwDueOpen()"><b>📣 한 장 할 일 ' + D.length + '개</b><span>「오늘」 맨 위 👆 카드에서 한 분씩 해요 · 펴서 다 보기 ▾</span></button></div>';
    return '<h2>📣 한 장 — 오늘 할 것 <small>' + D.length + '분 · <button type="button" class="inw-due-x" onclick="inwDueOpen()">접기 ▴</button></small></h2><div class="inw-due">' +
      D.slice(0, 20).map(function (x) {
        return '<div class="inw-due-r"><b>' + E(x.e + ' ' + x.nm) + '님 · ' + E(x.lab) + '</b>' +
          '<div class="s' + (x.late ? ' l' : '') + '">' + (x.tp ? '「' + E(x.tp) + '」 · ' : '권유 없이 축하만 · ') + (x.late ? E(kDay(x.due)) + '부터 밀렸어요' : '오늘') + '</div>' +
          '<div class="inw-due-b">' + dueBtns(x) + '</div></div>';
      }).join('') +
      (D.length > 20 ? '<div class="inw-due-n">그 밖에 ' + (D.length - 20) + '분 더 — 정책·상품 뉴스 📌 칸에 다 있어요.</div>' : '') +
      '<div class="inw-due-n">눌러서 끝내면 이 줄에서 빠져요 · 고객 창 「다음 할 일」 과 같은 기록이에요.</div></div>';
  }
  function homeRe() {
    try { if (document.getElementById('hv2Sheet') && typeof HOME_V2 !== 'undefined' && HOME_V2.jv) HOME_V2.jv(); } catch (e) {}
    try { if (document.getElementById('inwOne') && typeof HOME_V2 !== 'undefined' && HOME_V2.paint) HOME_V2.paint(); } catch (e2) {}   /* 👆 판 X1008 — 끝내면 오늘 카드가 다음 분으로 */
  }
  window.INW_DUE = { open: DUE_OPEN, list: dueList, n: function () { return dueList().length; }, html: dueHtml, mine: function (what) { return !!dueKind(what); } };
  /* ══ 👆 오늘 한 분씩 (판 X1008) ═══════════════════════════════════════════
     사장님 말씀 2026-12-17 「오늘 한 분씩부터」 · 앞서 「너무 복잡해질까봐 … 10대도 60대도 누구나 할수 있도록」.
     「오늘」 🎯 미션 카드 안(지금 할 일 한 줄 밑)에 <b>카드 한 장 · 한 분</b>:
       「홍길동님께 한 번 더 연락할 날이에요」 + 큰 단추 하나 + (작게) 다른 일 하나 · 다음 분 ›.
     ★ 목록은 dueList 그대로(새 셈 없음) · 단추는 이미 있는 창(dueBtns 와 같은 함수) — 새 저장 없음.
     ★ 「다음 분 ›」 은 이 화면 동안만 넘김(저장 안 함). 끝내면 기록이 바뀌어 저절로 빠지고 다음 분이 섬(homeRe).
     ★ 🛰 챙기는 중 시트의 「📣 한 장 — 오늘 할 것」 은 그대로 — 다 보고 싶을 때. */
  var ONE = { i: 0 };
  function oneSay(x) {
    var nm = (x && x.nm) || '고객', tp = x && x.tp ? '「' + x.tp + '」 ' : '', late = x && x.late ? kDay(x.due) + '부터 밀렸어요 · ' : '';
    var t = '', s = '';
    if (x.k === 'more') { t = nm + '님께 한 번 더 연락할 날이에요'; s = tp + '한 장에 아직 답이 없어요'; }
    else if (x.k === 'appt') { t = nm + '님 상담 날이에요'; s = x.late ? '상담 어땠는지 하나만 눌러 주세요' : '만나기 전에 준비 한 장을 봐요'; }
    else if (x.k === 'ref') { t = nm + '님께 소개를 여쭐 날이에요'; s = '대본 그대로 읽으면 돼요'; }
    else if (x.k === 'wait') { t = nm + '님께 다시 여쭐 날이에요'; s = '「생각해 볼게요」 하신 지 일주일이에요'; }
    else if (x.k === 'hello') { t = nm + '님께 안부 전할 날이에요'; s = '권유 없이 안부만 전해요'; }
    else if (x.k === 'bd') { t = '오늘 ' + nm + '님 생일이에요 🎂'; s = '축하만 전해요'; }
    else if (x.k === 'anni') { t = nm + '님 ' + (x.lab || '가입 주년') + '이에요 🎉'; s = '고마운 마음만 전해요'; }
    else { t = nm + '님 · ' + (x.lab || ''); s = ''; }
    return { t: t, s: late + s };
  }
  /* 큰 단추 하나 · 작은 다른 일 하나 — [함수 이름, 글] */
  function oneMain(x) {
    if (x.k === 'more') return ['inwAngleGo', '🔁 다른 한 장 보내기'];
    if (x.k === 'appt') return x.late ? ['inwResOpen', '🤝 상담 어땠어요?'] : ['inwPrepOpen', '🗂 상담 준비 보기'];
    if (x.k === 'ref') return ['inwFolOpen', '🎁 소개 여쭙기 대본'];
    if (x.k === 'wait') return ['inwFolOpen', '⏸ 다시 여쭙기 대본'];
    if (x.k === 'hello') return ['inwHelloOpen', '☕ 안부 한 장'];
    if (x.k === 'bd') return ['inwCongOpen', '🎂 축하 한 장'];
    if (x.k === 'anni') return ['inwCongOpen', '🎉 감사 한 장'];
    return null;
  }
  function oneAlt(x) {
    if (x.k === 'more') return ['inwReplyGo', '💬 답장 왔어요'];
    if (x.k === 'appt') return x.late ? ['inwPrepOpen', '🗂 준비 한 장'] : ['inwResOpen', '🤝 상담 끝났어요'];
    if (x.k === 'ref') return ['inwIntroOpen', '👤 소개받았어요'];
    return null;
  }
  function oneCss() {
    if (document.getElementById('inwOneCss')) return;
    var st = document.createElement('style'); st.id = 'inwOneCss';
    st.textContent = '#hv2 .inw-one,.inw-one{background:#fff;border:2px solid #1A56DB;border-radius:18px;padding:16px;margin:10px 0;color:#191F28;text-align:left}' +
      '.inw-one .hd{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:15px;color:#4E5968}.inw-one .hd b{color:#1A56DB;font-size:16px}' +
      '.inw-one .hd em{font-style:normal;color:#166534;font-weight:800}.inw-one.done{border-color:#16A34A;background:#F1FBF4}' +   /* 🎉 판 X1016 */
      '.inw-one .nm{font-size:20px;font-weight:800;line-height:1.4;margin-top:8px;word-break:keep-all}' +
      '.inw-one .s{font-size:16px;color:#4E5968;margin-top:4px;line-height:1.45;word-break:keep-all}.inw-one .s.l{color:#B42318;font-weight:700}' +
      '#hv2 .inw-one button.go,.inw-one button.go{display:block;width:100%;min-height:56px;margin-top:12px;border:0;border-radius:14px;background:#1A56DB;color:#fff;font-size:18px;font-weight:800;cursor:pointer;text-align:center}' +
      '.inw-one .ft{display:flex;gap:8px;margin-top:8px}' +
      '.cv2 .nxb.inw-nb{flex-wrap:wrap}.cv2 .nxb.inw-nb button{flex:1 1 100%;width:100%;margin:6px 0 0;min-height:52px;font-size:17px;justify-content:center}' +
      '.inw-nb .t small+small{font-weight:600;color:#4E5968;font-size:13px;margin-top:2px}.inw-nb .t small.l{color:#B42318;font-weight:700}' +   /* 📱 판 X1009 고객 창 띠 */
      '#hv2 .inw-one .ft button,.inw-one .ft button{flex:1 1 0;min-height:46px;border:1px solid #E5E8EB;border-radius:12px;background:#F2F4F6;color:#191F28;font-size:15px;font-weight:700;cursor:pointer;text-align:center}';
    document.head.appendChild(st);
  }
  /* 🎉 판 X1016 ③ — 오늘 끝낸 분 수: 내 고객 중 오늘 날짜로 한 장 흐름 기록(CU_TAGS — 보냄 · 답장 · 상담 · 소개 · 안부 · 축하 · 보험 집)이 남은 분(한 분은 한 번). 새 저장 없음. */
  function doneToday() {
    var M = whoMine(), td = kToday(), n = 0, i, j, k, L, nt, hit;
    for (i = 0; i < M.length; i++) {
      L = touchesOf(M[i].id); hit = false;
      for (j = 0; j < L.length && !hit; j++) {
        if (!L[j] || L[j].at !== td) continue;
        nt = '' + (L[j].note || '');
        for (k = 0; k < CU_TAGS.length; k++) if (nt.indexOf(CU_TAGS[k]) === 0) { hit = true; break; }
      }
      if (hit) n++;
    }
    return n;
  }
  function todayOneHtml() {
    var D = dueList(), dn = 0;
    try { dn = doneToday(); } catch (eD) { dn = 0; }
    if (!D.length) {
      if (!dn) return '';
      oneCss();
      return '<div class="inw-one done" id="inwOne"><div class="hd"><b>👆 오늘 한 분씩</b></div><div class="nm">오늘 할 일 다 했어요 🎉</div><div class="s">오늘 ' + dn + '분 챙겼어요. 수고 많으셨어요!</div></div>';
    }
    if (ONE.i >= D.length || ONE.i < 0) ONE.i = 0;
    var x = D[ONE.i], w = oneSay(x), m = oneMain(x), a = oneAlt(x), q = '\'' + E(x.id) + '\'';
    if (!m) return '';
    oneCss();
    return '<div class="inw-one" id="inwOne"><div class="hd"><b>👆 오늘 한 분씩</b><span>' + (dn ? '<em>오늘 ' + dn + '분 끝냈어요 👏</em> · ' : '') + '남은 일 ' + D.length + '개</span></div>' +
      '<div class="nm">' + E(w.t) + '</div>' + (w.s ? '<div class="s' + (x.late ? ' l' : '') + '">' + E(w.s) + '</div>' : '') +
      '<button type="button" class="go" onclick="' + m[0] + '(' + q + ')">' + m[1] + '</button>' +
      ((a || D.length > 1) ? '<div class="ft">' + (a ? '<button type="button" onclick="' + a[0] + '(' + q + ')">' + a[1] + '</button>' : '') +
        (D.length > 1 ? '<button type="button" onclick="inwOneNext()">다음 분 ›</button>' : '') + '</div>' : '') + '</div>';
  }
  window.inwOneNext = function () {
    ONE.i++;
    try { if (typeof HOME_V2 !== 'undefined' && HOME_V2.paint) { HOME_V2.paint(); return; } } catch (e) {}
    var el = document.getElementById('inwOne'); if (el) el.outerHTML = todayOneHtml();
  };
  window.INW_DUE.one = todayOneHtml;
  /* 📱 판 X1009 ③ — 고객 창 첫 화면 「다음 할 일」 띠: 이분께 오늘(또는 밀린) 한 장 할 일이 있으면 그것 하나 + 큰 단추 하나.
     없으면 📆 4년 관리에서 연락할 개월이 된 분은 그것 하나. 둘 다 없으면 '' (원래 띠 그대로).
     ★ 단추는 늘 하나 — 원래 띠도 오늘 약속이면 단추 하나(💬 확인 카톡)라 첫 화면 누를 것 수는 그 경우와 같음(판 X748 눈금).
     ★ 새 셈 · 새 저장 없음: dueList · mstOf 그대로, 단추는 이미 있는 창. */
  function cuNowBand(id) {
    if (!id) return '';
    var D = dueList().filter(function (x) { return x.id === id; }), x, w, m, r = null, m4;
    if (D.length) {
      x = D[0]; w = oneSay(x); m = oneMain(x); oneCss();
      if (m) return '<div class="nxb inw-nb"><span class="e">' + E(x.e || '📣') + '</span><span class="t"><small>지금 할 것' + (D.length > 1 ? ' · ' + D.length + '개 중 하나' : '') + '</small><b>' + E(w.t) + '</b>' +
        (w.s ? '<small class="' + (x.late ? 'l' : '') + '">' + E(w.s) + '</small>' : '') + '</span>' +
        '<button type="button" onclick="' + m[0] + '(\'' + E(id) + '\')">' + E(m[1]) + '</button></div>';
    }
    try { m4 = typeof cmOf === 'function' ? cmOf(id) : null; r = m4 && m4.cd && typeof mstOf === 'function' ? mstOf({ id: id }) : null; } catch (e) { r = null; }
    var lh = lastHouse(id);   /* 🏠 판 X1016 ② — 전에 보험 집 사진을 보냈으면 「그사이 바뀐 것」 보기가 할 말 */
    if (r && r.due && r.due.step) return '<div class="nxb inw-nb"><span class="e">📆</span><span class="t"><small>지금 할 것</small><b>계약 ' + r.due.step.m + '개월째 — 연락할 때예요</b><small>' +
      (lh && typeof cvpOpen === 'function' ? E(kDay(lh.at)) + ' 보낸 보험 집 사진' + (lh.n ? '(빈 방 ' + lh.n + '곳)' : '') + ' — 그사이 바뀐 곳을 봐요' : '4년 관리 화면에서 할 말을 볼 수 있어요') + '</small></span>' +
      (lh && typeof cvpOpen === 'function' ? '<button type="button" onclick="cvpOpen(\'' + E(id) + '\')">🏠 보험 집 다시 보기</button></div>' : '<button type="button" onclick="go(\'keep4\')">📆 4년 관리 보기</button></div>');
    return '';
  }
  window.INW_DUE.band = cuNowBand;


  /* ══ 📆 4년 관리로 잇기 · 👤 고객 창 한 장 이력 · 🎂 생일·가입 주년 · ⚡📖 짧게 vs 길게 · 👥 팀 한 장 (판 X956) ══════
     사장님 말씀 2026-12-16 「응 순서대로 다 해주고, 가장 중요한건 오늘과 더불어서 고객관리를 디테일하게 4년동안 꾸준한 관리가 필요해요」
     ★ 4년 관리는 <b>이미 있는 「📆 4년 유지관리」(keep4 · MST_STEPS 48개월 · 오늘의 「계약 마디」)</b>를 그대로 씀 — 새로 안 만듦.
       「✅ 계약했어요」 를 누를 때 그분 계약일(cd)이 비어 있으면 오늘로 적어 4년 관리에 바로 올라탐(같은 cmSave 한 번).
     ① 👤 고객 창 「📞 쌓인 접촉 기록」 위 — 이분과 주고받은 한 장(보냄·답장·약속·상담·소개·안부·축하) · 📆 4년 관리 몇 개월째 · 📜 다음에 보낼 한 장
     ② 🎂 생일(고객 창에 적힌 생일만) · 🎉 가입 1~4주년(계약일 기준) — 오늘 「📣 한 장」 묶음에 · 권유 없는 축하 한 장 · 보냈어요(cmSave 한 번)
     ③ ⚡📖 보낸 기록에 짧게/길게를 같이 적고, 📌 칸에 판별 답장 수 · 둘 다 3번 넘으면 답장이 더 잘 오는 판으로 한 장을 엶(직접 고르면 그대로)
     ④ 👥 팀장(지점장·대표) — 팀원별 보낸·답장·약속·계약 수만(고객 이름 없음 · 접어 둠) */
  var CG = { id: '', k: '', n: 0, busy: '' };
  function verOf(note) { return /📖 길게/.test(note) ? 'l' : (/⚡ 짧게/.test(note) ? 's' : ''); }
  function verStats(M) {
    var o = { s: { s: 0, r: 0 }, l: { s: 0, r: 0 } }, from = kPlus(-60), i, j, L, x, nt, rep, v;
    if (!whoReady()) return o;
    M = M || whoMine();
    for (i = 0; i < M.length; i++) {
      L = touchesOf(M[i].id); rep = false;
      for (j = 0; j < L.length; j++) {
        x = L[j]; if (!x || (x.at || '') < from) continue; nt = '' + (x.note || '');
        if (nt.indexOf(RE_TAG + ' — ') === 0) rep = true;
        else if (nt.indexOf(SENT_TAG) === 0) { v = verOf(nt); if (v) { o[v].s++; if (rep) o[v].r++; } rep = false; }
      }
    }
    return o;
  }
  function verPick(o) {
    o = o || verStats(); if (o.s.s < 3 || o.l.s < 3) return '';
    var a = o.s.r / o.s.s, b = o.l.r / o.l.s;
    return a > b ? 'short' : (b > a ? 'long' : '');
  }
  function verLine() {
    var o = verStats(), p = verPick(o);
    if (!o.s.s && !o.l.s) return '';
    return '⚡ 짧게 ' + o.s.s + '번 중 답장 ' + o.s.r + ' · 📖 길게 ' + o.l.s + '번 중 답장 ' + o.l.r + (p ? ' → 「' + (p === 'long' ? '길게' : '짧게') + '」 가 답장이 더 잘 와요 — 한 장을 그 판으로 열어요' : '');
  }
  /* 🎂 · 🎉 — 오늘이 생일(MM-DD)이거나 가입 n주년(1~4)인 분 */
  function cgAdd(cd, n) {
    var p = ('' + (cd || '')).split('-'); if (p.length !== 3) return '';
    var t = new Date(Date.UTC(+p[0], +p[1] - 1 + n, 1)), last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
    t.setUTCDate(Math.min(+p[2], last)); return t.toISOString().slice(0, 10);
  }
  function cgOf(id, td) {
    var m = null, o = [], n; td = td || kToday();
    try { m = typeof cmMetaOf === 'function' ? cmMetaOf(id, null) : null; } catch (e) { m = null; }
    if (!m) return o;
    if (m.bd && ('' + m.bd) === td.slice(5)) o.push({ k: 'bd', n: 0 });
    if (m.cd) for (n = 1; n <= 4; n++) if (cgAdd(m.cd, n * 12) === td) o.push({ k: 'anni', n: n });
    return o.filter(function (x) { return !cgDone(id, x, td); });
  }
  function cgTag(x) { return x.k === 'bd' ? '🎂 생일 축하' : '🎉 가입 ' + x.n + '주년 축하'; }
  function cgDone(id, x, td) { var L = touchesOf(id), i; for (i = 0; i < L.length; i++) if (L[i] && L[i].at === td && ('' + L[i].note).indexOf(cgTag(x)) === 0) return true; return false; }
  function cgLines(c, x) {
    var nm = whoNm(c);
    return x.k === 'bd' ? [nm + '님, 생일 정말 축하드려요 🎂', '오늘 하루는 좋아하시는 것 하시면서 편하게 보내세요.', '늘 건강하시고, 궁금한 거 생기면 언제든 편하게 연락 주세요 😊'] :
      [nm + '님, 오늘이 저와 인연 맺은 지 ' + x.n + '년 되는 날이에요 🎉', '그동안 믿고 맡겨 주셔서 정말 고마워요.', '보험금 받을 일 생기시면 저한테 제일 먼저 연락 주세요. 서류부터 같이 챙겨 드릴게요 😊'];
  }
  function cgHtml(c, x) {
    var L = cgLines(c, x); FL.rp = [L.join('\n\n')].concat(L);
    return '<div class="hd"><b>' + (x.k === 'bd' ? '🎂 ' + E(whoNm(c)) + '님 생일' : '🎉 ' + E(whoNm(c)) + '님 가입 ' + x.n + '주년') + '</b><button onclick="inwCongClose()">닫기</button></div>' +
      '<div class="sub">권유 없이 축하만 전해요. 상품 · 보험료 이야기는 넣지 않았어요.</div>' +
      '<div class="sc">' + L.map(function (t, i) { return '<div class="rr"><div class="rt">' + E(t) + '</div><button onclick="inwFolCopy(' + (i + 1) + ')">📋 복사</button></div>'; }).join('') +
      '<button class="wide" onclick="inwFolCopy(0)">📋 세 줄 한 번에 복사</button></div>' +
      '<button class="wide p" onclick="inwCongGo()"' + (CG.busy ? ' disabled' : '') + '>' + (x.k === 'bd' ? '🎂' : '🎉') + ' 축하 보냈어요 <small>접촉 기록에 남겨요 · 오늘 줄에서 빠져요</small></button>';
  }
  window.inwCongOpen = function (id) {
    if (!whoReady()) { toastS('고객 명단을 아직 다 못 읽었어요 — 잠시 뒤 다시 눌러 주세요.'); return; }
    var c = mineC(id), X = c ? cgOf(id) : [];
    if (!c || !X.length) { toastS('오늘 축하할 날을 못 찾았어요.'); return; }
    CG.id = id; CG.k = X[0].k; CG.n = X[0].n; flowCss(); sheet('inwCong', cgHtml(c, X[0]));
  };
  window.inwCongClose = function () { sheetClose('inwCong'); };
  window.inwCongGo = function () {
    var id = CG.id, c = mineC(id), x = { k: CG.k, n: CG.n }, m, T;
    if (CG.busy || !id || !c || !whoReady() || cgDone(id, x, kToday())) return;
    m = cmOf(id); T = (m.touch || []).slice(); T.unshift({ at: kToday(), how: '카톡', note: (cgTag(x) + ' — 권유 없이 축하만').slice(0, 140) });
    CG.busy = id;
    cmSave(id, { touch: T }, function () {
      CG.busy = ''; sheetClose('inwCong'); sentRepaint(); meRepaint();
      try { if (typeof cmDetailPaint === 'function') cmDetailPaint(id); } catch (e) {}
      toastS(cgTag(x) + ' — ' + whoNm(c) + '님 접촉 기록에 적었어요', 3500);
    }, function () { CG.busy = ''; });
  };
  /* 👤 고객 창 — 이분과 주고받은 한 장 · 4년 관리 · 다음 한 장 */
  var CU_TAGS = [SENT_TAG, RE_TAG + ' — ', '📅 약속 — ', RS_TAG, '🎁 ', '☕ 안부', '🎂 ', '🎉 ', HOUSE_TAG];   /* 🏠 판 X1010 */
  function cuRows(id) {
    var L = touchesOf(id), o = [], i, j, nt;
    for (i = 0; i < L.length && o.length < 8; i++) {
      nt = '' + (L[i] && L[i].note || '');
      for (j = 0; j < CU_TAGS.length; j++) if (nt.indexOf(CU_TAGS[j]) === 0) { o.push(L[i]); break; }
    }
    return o;
  }
  function cuSentCats(id) { var L = touchesOf(id), o = {}, i, t; for (i = 0; i < L.length; i++) if (L[i] && ('' + L[i].note).indexOf(SENT_TAG) === 0) { t = topicOf(L[i].note); if (t) o[t] = 1; } return o; }
  function cuK4(id) {
    var m = null, r = null;
    try { m = typeof cmOf === 'function' ? cmOf(id) : null; } catch (e) { m = null; }
    if (!m || !m.cd) return '';
    try { r = typeof mstOf === 'function' ? mstOf({ id: id }) : null; } catch (e2) { r = null; }
    var mo = 0, p = ('' + m.cd).split('-'), t = kToday().split('-');
    if (p.length === 3) mo = (+t[0] - +p[0]) * 12 + (+t[1] - +p[1]) - (+t[2] < +p[2] ? 1 : 0);
    var s = '📆 <b>4년 유지관리</b> — ' + E(('' + m.cd).slice(0, 4) + '년 ' + kDay(m.cd)) + ' 계약 · ' + (mo >= 48 ? '48개월을 다 챙겼어요' : (mo < 0 ? '0' : mo) + '개월째 / 48');
    if (r && r.due && r.due.step) s += ' · <b>' + r.due.step.m + '개월째 연락할 때</b>예요';
    else if (r && r.next && r.next.step) s += ' · 다음 연락 ' + r.next.step.m + '개월째 ' + E(kDay(r.next.at));
    return '<div class="cu-k4">' + s + '<button type="button" onclick="go(\'keep4\')">📆 4년 관리 보기</button></div>';
  }
  function cuHtml(id, bare) {
    if (!crmOk() || !id) return '';
    custCss();
    var R = cuRows(id), k4 = cuK4(id), sc = Object.keys(cuSentCats(id));
    return (bare ? '' : '<div class="t-lab" style="margin-top:22px">📣 이분과 주고받은 한 장</div>') + '<div class="inw-cu">' + k4 +
      (R.length ? R.map(function (x) { return '<div class="cu-r"><span>' + E(kDay(x.at)) + '</span>' + E(('' + x.note).slice(0, 80)) + '</div>'; }).join('') :
        '<div class="cu-e">아직 이분께 보낸 한 장이 없어요.</div>') +
      (typeof cvpOpen === 'function' ? '<button type="button" class="cu-go cu-cvp" onclick="cvpOpen(\'' + E(id) + '\')">🏠 보험 집 보기<small>빈 방 · 채울 상품 · 할 말</small></button>' : '') +   /* 🧩 판 X961 */
      '<button type="button" class="cu-go" onclick="inwNextOne(\'' + E(id) + '\')">📜 다음에 보낼 한 장' + (sc.length ? '<small>보낸 종류(' + E(sc.join(' · ')) + ') 말고 새 종류부터</small>' : '<small>이번 달 새 상품부터</small>') + '</button></div>';
  }
  function custCss() {
    if (document.getElementById('inwCuCss')) return;
    var st = document.createElement('style'); st.id = 'inwCuCss';
    st.textContent = '.inw-cu{background:#F7F9FA;border:1px solid #E5E8EB;border-radius:14px;padding:10px 12px;margin-top:6px;font-size:14px;color:#191F28;line-height:1.5}' +
      '.inw-cu .cu-k4{background:#fff;border:1px solid #D6E4FB;border-radius:12px;padding:8px 10px;margin-bottom:6px;color:#191F28}.inw-cu .cu-k4 button{display:block;width:100%;margin-top:6px;min-height:40px;border:0;border-radius:10px;background:#E8F0FE;color:#1A56DB;font-weight:800;font-size:14px;cursor:pointer}' +
      '.inw-cu .cu-r{padding:4px 0;border-bottom:1px solid #EEF0F3;color:#333D4B}.inw-cu .cu-r span{display:inline-block;min-width:64px;color:#4E5968;font-weight:700}.inw-cu .cu-e{color:#4E5968;padding:4px 0}' +
      '.inw-cu .cu-go{display:block;width:100%;margin-top:8px;min-height:48px;border:0;border-radius:12px;background:#1A56DB;color:#fff;font-weight:800;font-size:15px;cursor:pointer}.inw-cu .cu-go.cu-cvp{background:#191F28}.inw-cu .cu-go small{display:block;font-size:12px;font-weight:600}';
    document.head.appendChild(st);
  }
  window.inwNextOne = function (id) {
    var sc = cuSentCats(id), c = null, M, i;
    try { M = (typeof OSC !== 'undefined' && OSC.list) || []; for (i = 0; i < M.length; i++) if (M[i].id === id) c = M[i]; } catch (e) {}
    prodLoad(function (D) {
      var L = (D && D.list) || [], A;
      if (!L.length) { toastS('상품 목록을 부르지 못했어요.'); return; }
      A = L.filter(function (p) { return p.isNew && !sc[p.cat] && maxPick(p.numbers || []); });
      if (!A.length) A = L.filter(function (p) { return !sc[p.cat]; });
      if (!A.length) A = L.filter(function (p) { return p.isNew; });
      if (!A.length) A = L;
      PICK.D = D; openP(toP(A[0])); npAuto(LONG.P);
      if (c) toastS('📜 ' + whoNm(c) + '님께 보낼 한 장이에요 — 보낸 뒤 「👤 보낸 고객 적기」 에서 ' + whoNm(c) + '님을 눌러 주세요', 5000);
    });
  };
  window.INW_CUST = { html: cuHtml };
  /* 👥 팀장 — 팀원별 숫자만(30일) */
  function teamRows() {
    if (typeof hwhoCan !== 'function' || !hwhoCan() || !whoReady()) return [];
    var all = (typeof OSC !== 'undefined' && OSC.list) || [], by = {}, k, out = [], S, i;
    for (i = 0; i < all.length; i++) if (all[i] && all[i].id && all[i].advisor_id) (by[all[i].advisor_id] = by[all[i].advisor_id] || []).push(all[i]);
    for (k in by) if (by.hasOwnProperty(k)) { S = sentStats(null, null, by[k]); if (S.sent) out.push({ id: k, nm: typeof hwhoName === 'function' ? hwhoName(k) : '팀원', S: S }); }
    out.sort(function (a, b) { return (b.S.rep - a.S.rep) || (b.S.sent - a.S.sent); });
    return out;
  }
  function teamHtml() {
    var R = teamRows(); if (R.length < 2) return '';
    var t = { s: 0, r: 0, a: 0, c: 0 }; R.forEach(function (x) { t.s += x.S.sent; t.r += x.S.rep; t.a += x.S.appt; t.c += x.S.deal; });
    return '<details class="nwc-team"><summary>👥 팀 한 장 · 최근 30일 — 보낸 ' + t.s + ' · 답장 ' + t.r + ' · 약속 ' + t.a + ' · 계약 ' + t.c + '</summary>' +
      R.map(function (x) { return '<div class="tr"><b>' + E(x.nm) + '</b> 보낸 ' + x.S.sent + ' · 답장 ' + x.S.rep + ' · 약속 ' + x.S.appt + ' · 계약 ' + x.S.deal + '</div>'; }).join('') +
      '<div class="tn">숫자만 보여요 — 고객 이름은 안 보여요.</div></details>';
  }
  /* 점검용 */
  /* 🧩 판 X961 — 「이분께 맞는 설계 · 보험 배치도」(apex-coverplan.js)가 빌려 쓰는 부품 — 한 장 창 · 상품 목록 · 「최대 얼마」 는 여기 하나 (5번) */
  /* 🏠 판 X1010 — 보험 집 사진을 저장·보내면 그 고객 접촉 기록에 한 줄(하루 한 번 · 빈 방 수만 · 상품·금액 없음) */
  function houseSent(id, n, names) {
    var c = mineC(id); if (!c || !whoReady()) return;
    var m = cmOf(id), T = (m.touch || []).slice(), td = kToday(), i;
    for (i = 0; i < T.length; i++) if (T[i] && T[i].at === td && ('' + T[i].note).indexOf(HOUSE_TAG) === 0) return;
    T.unshift({ at: td, how: '카톡', note: (HOUSE_TAG + ' — 사진 보냄 · ' + (n ? '빈 방 ' + n + '곳' + (names && names.length ? ': ' + names.join(' / ') : '') : '방이 다 채워짐')).slice(0, 140) });   /* 판 X1016 — 빈 방 이름도(다음에 「그사이 바뀐 것」 비교) */
    cmSave(id, { touch: T }, function () { try { if (typeof cmDetailPaint === 'function') cmDetailPaint(id); } catch (e) {} toastS('🏠 ' + whoNm(c) + '님 접촉 기록에 「보험 집 사진 보냄」 을 적었어요', 3500); }, function () {});
  }
  /* 🏠 판 X1016 ② — 가장 최근 「보험 집 사진 보냄」 줄 → { at, n, names } (빈 방 이름은 판 X1016 부터 적힘 · 옛 줄은 names 없음) */
  function lastHouse(id) {
    var L = touchesOf(id), i, nt, m;
    for (i = 0; i < L.length; i++) {
      nt = '' + (L[i] && L[i].note || '');
      if (nt.indexOf(HOUSE_TAG + ' — 사진 보냄') !== 0) continue;
      m = nt.match(/빈 방 (\d+)곳(?:: (.*))?$/);
      return { at: L[i].at, n: m ? +m[1] : 0, names: m && m[2] ? m[2].split(' / ') : null };
    }
    return null;
  }
  window.INW_API = { lastHouse: lastHouse, kDay: kDay, pic: { LW: LW, LP: LP, LC: LC, LF: LF, rr: rr, txt: txt, cta: paintCta, me: paintMe, loadMe: loadMeImg, meName: meName }, cvSave: cvSave, cvShare: cvShare, houseSent: houseSent, prodLoad: prodLoad, maxPick: maxPick, toP: toP, openP: openP, npAuto: npAuto, LONG: function () { return LONG; }, sheet: sheet, sheetClose: sheetClose, flowCss: flowCss, nwsBuild: nwsBuild };
  window._inw = { doneToday: doneToday, lastHouse: lastHouse, cuNowBand: cuNowBand, DUE_OPEN: DUE_OPEN, CG: CG, verOf: verOf, verStats: verStats, verPick: verPick, verLine: verLine, cgAdd: cgAdd, cgOf: cgOf, cgLines: cgLines, cuRows: cuRows, cuHtml: cuHtml, cuK4: cuK4, teamRows: teamRows, teamHtml: teamHtml, DUE_K: DUE_K, ONE: ONE, oneSay: oneSay, oneMain: oneMain, oneAlt: oneAlt, todayOneHtml: todayOneHtml, dueKind: dueKind, dueList: dueList, dueBtns: dueBtns, dueHtml: dueHtml, IN: IN, HELLO_SEA: HELLO_SEA, helloLines: helloLines, helloDue: helloDue, introGreet: introGreet, introPatch: introPatch, helloPatch: helloPatch, npAuto: npAuto, lastWeekLine: lastWeekLine, lastWeekHtml: lastWeekHtml, NP: NP, NEWS_FEED: NEWS_FEED, npHtml: npHtml, FL: FL, RES: RES, resPatch: resPatch, refPatch: refPatch, flowRow: flowRow, resLast: resLast, apptNext: apptNext, funnelHint: funnelHint, mkCatOf: mkCatOf, mkMatch: mkMatch, mkMatchHtml: mkMatchHtml, mkNewsOf: mkNewsOf, newsOld: newsOld, staleList: staleList, staleMk: staleMk, MK: MK, PREP: PREP, mkAll: mkAll, mkPicks: mkPicks, prepHtml: prepHtml, prepProds: prepProds, apptPatch: apptPatch, angleHtml: angleHtml, angleDue: angleDue, NWC: NWC, hubWrap: hubWrap, mikkiHtml: mikkiHtml, nwcTabsHtml: nwcTabsHtml, mkNews: mkNews, polFromMikki: polFromMikki, meHtml: meHtml, sentStats: sentStats, replyPatch: replyPatch, repliedAt: repliedAt, whoRank: whoRank, whoWhy: whoWhy, bestCat: bestCat, sentRows: sentRows, WEEK: WEEK, weekPicks: weekPicks, weekRows: weekRows, weekMon: weekMon, weekNo: weekNo, seasonOf: seasonOf, sentCats: sentCats, LONG: LONG, WHO: WHO, SENT_TAG: SENT_TAG, sentPatch: sentPatch, sentHtml: sentHtml, sentRecent: sentRecent, whoList: whoList, whoMine: whoMine, whoRows: whoRows, kPlus: kPlus, REPLY: REPLY, replyOf: replyOf, replyHtml: replyHtml, PICK: PICK, pickList: pickList, toP: toP, prodLoad: prodLoad, polBtnHtml: polBtnHtml, polFromCN: polFromCN, polFromExtra: polFromExtra, polD: polD, polScene: polScene, polHook: polHook, polOver: polOver, slotsOf: slotsOf, NEWS: NEWS, maxPick: maxPick, gainRows: gainRows, HOOK: HOOK, chkCut: chkCut, picPrompt: picPrompt, picScene: picScene, picSet: picSet, LONG: LONG, longPlan: longPlan, longCanvas: longCanvas, wrapL: wrapL, caroPlan: caroPlan, meSlide: meSlide, barHtml: barHtml, addMe: addMe, removeMe: removeMe, meIdx: meIdx, loadMeImg: loadMeImg, ME: ME };
})();

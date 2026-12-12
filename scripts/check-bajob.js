/* 🎨 <b>칸마다 무슨 일을 하는가 — 빛깔로 가른다</b> (판 X690 · app/ba.html)

   사장님 말씀 (2026-12-02) —
     「이미지 띄어줘, 진짜 제대로 <b>토스테마</b>와, 그리고 <b>색 구분 선으로 칸을 제대로
      구분해서 각자 하는일을 다르게</b> 하고싶어. 전체적으로 <b>디자인을 재구성</b>하고
      싶다고. <b>안에 기능들은 그대로 냅두고</b>」
     → 「응 그리고 <b>칸 구분을 명확하게</b> 해줘」

   만들기 화면에 카드가 열셋인데 다 같은 흰 네모라, 어느 칸이 무슨 일을 하는지
   <b>제목을 읽어야만</b> 알았습니다. 이제 셋으로 가릅니다 —
     ① 왼쪽 <b>6px 띠</b>  ② 제목 옆 <b>이름표</b>(그 색)  ③ 제목 <b>밑 선</b>
   하나만으로는 약합니다. 사장님이 「명확하게」 라고 하신 까닭입니다.

   ── 여기서 재는 것 ─────────────────────────────────────────────────────
     [1] ★★ <b>칸마다 셋이 다 서나</b> — 띠 폭·색 · 이름표 글 · 밑줄 두께를
            <b>그려진 대로</b> 읽습니다(철자가 아니라 성질 — 8번)
     [2] ★★ <b>일이 다르면 색이 다르나</b> (사장님 말씀) — 일곱 갈래의 띠 색이
            서로 겹치지 않나 · 같은 일을 하는 칸끼리는 <b>같은 색</b>인가
     [3] ★★ <b>띠가 눈에 보이나</b> — 흰 카드 위에서 대비 1.4 위인가
     [4] ★★ <b>이름표가 읽히나</b> — 글자·바탕 대비 <b>4.5</b> 위 (이 파일 머리글
            「옅은 회색으로 층을 나누지 않습니다」 — 실제로 7곳이 여기서 걸렸습니다)
     [5] ★★ <b>색을 지어내지 않았나</b> (1번) — 띠·이름표 바탕이 사장님 시안
            (docs/토스판_사본.html)에 <b>적혀 있는 값인가</b>. 시안을 그때그때 읽어
            견줍니다 — 자 안에 색을 베껴 적지 않습니다 (5번)
     [6] ★★ <b>⛔ 광고심의 색을 안 건드렸나</b> — --t-seal · --t-sealk 두 값 그대로 ·
            칸 구분에 <b>그 색을 쓰지 않았나</b>
     [7] ★★ <b>자리를 안 먹었나</b> — 이름표를 <b>껐다 켜</b> 높이를 잽니다.
            차이가 <b>0px</b> 이어야 합니다 (한 줄 위로 빼면 카드 열셋에 +570px)
     [8] ★★ <b>인쇄에서는 접히나</b> — 종이에서는 제목이 이미 가릅니다.
            이름표는 사라지고 <b>띠는 남아야</b> 합니다
     [9] ★  <b>터진 것 0 · 새 바깥 부름 0</b> (7번)

   ⚠ <b>안 재는 것과 까닭</b> (8번) —
     · 화면 길이·44px·13px 은 안 묻습니다 — <b>check-baeasy</b> · <b>check-baedit</b> ·
       <b>check-bafit</b> 이 임자입니다. 여기서 또 세면 두 곳이 각자 셉니다 (5번).
     · 칸이 몇 개인지·무엇이 서는지도 안 셉니다 — <b>check-basteps</b> 가 임자입니다.
     · 고객에게 보여주기(.show)는 한 줄도 안 봅니다 — 건드리지 않았습니다.
     · 사장님 <b>진짜 서버는 한 번도 안 부릅니다</b> — 바깥은 전부 끊습니다.

   ⚠ <b>조용한 둘은 색만으로 가르지 않습니다.</b> 「지금 있는 것」(#6B7684)과
     「읽는 자료」(#8B95A1)는 둘 다 회색입니다 — 일부러입니다(둘 다 <b>읽기만</b> 하는
     칸이라 시끄러우면 안 됩니다). 둘을 가르는 것은 <b>이름표 글</b>이고, 이 자는
     그 글이 서로 다른지를 잽니다. 색이 가른다고 적지 않습니다 (1번).

   ⚠ <b>되돌림 열</b>이 다 웁니다 — 띠 지우기 · 이름표 글 비우기 · 밑줄 빼기 ·
     두 갈래에 같은 색 주기 · 옅은 글자로 되돌리기 · 지어낸 색 쓰기 ·
     seal 색 쓰기 · 이름표를 한 줄 위로 빼기 · 인쇄에서 이름표 남기기.         */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': /\.js$/.test(f) ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8' });
  fs.createReadStream(f).pipe(rs);
});

/* ★ 시안에 적힌 색을 <b>그때그때 읽습니다</b> — 자 안에 베껴 적으면 시안이 바뀔 때
   이 자만 옛 색을 붙들고 거짓말을 합니다 (5번 · 「표는 하나만 두고 가리킨다」). */
/* ★★ 판 X713 — <b>시안이 두 장이 됐습니다.</b> 사장님께서 2026-12-03 에
   <b>편집판 시안</b>(미리비즈 트렌드 보고서)을 주시면서 「전체적인 테마를」 바꾸라
   하셨습니다. 이 자가 지키는 것은 <b>「색을 지어내지 않았나」</b> 이지
   <b>「어느 파일을 보나」</b> 가 아닙니다 (8번 · 자는 지키려는 것을 재야 합니다).
   그래서 <b>주신 시안 둘을 다 읽어</b> 견줭니다. ⚠ 「둘 다 받는다」 지
   「아무거나 받는다」 가 아닙니다 — 두 파일 밖의 값은 여전히 정확히 쏵니다. */
const SIAN = fs.readFileSync(path.join(ROOT, 'docs/토스판_사본.html'), 'utf8')
  + '\n' + fs.readFileSync(path.join(ROOT, 'docs/편집판_시안.html'), 'utf8')
  /* ★ 판 X718 — 시안이 <b>셋</b>입니다. 돈의길판은 돈의길 덱의 종이·선·잉크·상태색을
     그대로 옮기고 청록이 하던 역할만 저장소에 있는 보라로 바꾼 것입니다. */
  + '\n' + fs.readFileSync(path.join(ROOT, 'docs/돈의길판_시안.html'), 'utf8')
  /* ★ 판 X832 — 넷째 시안. 시그널플래너 앱 화면에서 <b>점 하나씩 잰</b> 값(강조 보라 #5025FF …)과
     사장님이 정하신 「전 빨강 · 후 파랑」 — 어디서 온 값인지 그 파일 머리에 적혀 있습니다. */
  + '\n' + fs.readFileSync(path.join(ROOT, 'docs/시그널판_시안.html'), 'utf8');
const SIAN_HEX = {};
(SIAN.match(/--[teg]-[a-z0-9-]+\s*:\s*#[0-9A-Fa-f]{6}/g) || []).forEach((m) => {
  const a = m.split(':'); SIAN_HEX[a[0].trim()] = a[1].trim().toUpperCase();
});
const SIAN_VALS = Object.keys(SIAN_HEX).map((k) => SIAN_HEX[k]);
/* 진한 글자색은 편집판·토스판 시안에 없습니다(거기는 --t-point-d 하나뿐). 그래서
   <b>본체에 이미 쓰고 있는 색인가</b>로 묻습니다 — 새로 지어낸 색이면 걸립니다.
   ★ 판 X718 — <b>돈의길판 시안에는 잉크가 넷</b>(--g-navy · --g-ink · --g-sub ·
     --g-mute) 들어 있습니다. 시안에 적힌 값이면 당연히 받습니다 — 위 SIAN_VALS 가
     셋을 다 읽으므로 따로 적을 것이 없습니다. */
const IDX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8').toUpperCase();
const BA = fs.readFileSync(path.join(ROOT, 'app/ba.html'), 'utf8');

const hex = (c) => {
  const m = String(c).match(/rgba?\(([^)]+)\)/); if (!m) return String(c).toUpperCase();
  const a = m[1].split(',').map((x) => parseFloat(x));
  if (a.length > 3 && a[3] === 0) return 'TRANSPARENT';
  return '#' + a.slice(0, 3).map((n) => ('0' + Math.round(n).toString(16)).slice(-2)).join('').toUpperCase();
};
const lum = (h) => {
  const v = [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
};
const con = (a, b) => { const x = lum(a), y = lum(b); return ((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)); };

(async () => {
  await new Promise((r) => srv.listen(0, r));
  const port = srv.address().port;
  const br = await chromium.launch({ args: ['--no-sandbox'] });
  const outs = [];
  const pg = await br.newPage({ viewport: { width: 1440, height: 900 } }); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  await pg.route('**://**', (r) => {
    const u = r.request().url();
    if (u.indexOf('127.0.0.1:' + port) >= 0) return r.continue();
    outs.push(u); return r.abort();
  });
  const errs = [];
  pg.on('pageerror', (e) => errs.push(String(e).slice(0, 130)));
  await pg.goto('http://127.0.0.1:' + port + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(900);

  const R = await pg.evaluate(async () => {
    const O = {}, w = (n) => new Promise((r) => setTimeout(r, n));
    localStorage.clear(); doSample(); go('edit'); await w(700);
    const seen = {}, mark = {};
    /* ⚠ 걸음 셋을 돌며 거두다 보니 <b>같은 칸을 두 번</b> 세어 「돈 2곳」 이라고 적었습니다 —
       걸음이 바뀌어도 안 지워지는 칸이 있습니다. 제목으로 한 번만 셉니다 (1번). */
    const grab = (list) => [].forEach.call(list || document.querySelectorAll('.card'), (c) => {
      const job = (String(c.className).match(/\bjb-[a-z]+/) || [''])[0];
      if (!job) return;
      if (!c.offsetParent && c.getBoundingClientRect().height <= 0) return;
      const h2 = c.querySelector(':scope > h2'); if (!h2) return;
      const bf = getComputedStyle(c, '::before'), af = getComputedStyle(h2, '::after'), hs = getComputedStyle(h2);
      /* ⚠⚠ 판 X718 — 띠가 <b>그라데이션</b>이 되면서 backgroundColor 가 투명이 되어
         이 자가 열두 칸을 「띠가 없다」 고 읽었습니다. <b>앱이 아니라 자가 틀린</b>
         것입니다 (CLAUDE.md 8번). 띠의 <b>첫 색</b>을 background-image 에서 꺼냅니다 —
         지키려는 것은 「띠가 서고 갈래마다 다른가」 이지 「무엇으로 칠했나」 가 아닙니다.
         ★ 걸개를 여기 <b>한 곳</b>에 둡니다 — 아래 [5] 도 이 값을 씁니다 (5번).   */
      const railOf = (st) => {
        const bc = String(st.backgroundColor);
        if (!/transparent/.test(bc) && !/rgba\([^)]*,\s*0\s*\)/.test(bc)) return bc;
        const m = String(st.backgroundImage || '').match(/rgba?\([^)]+\)/);
        return m ? m[0] : bc;
      };
      const h2t = (h2.textContent || '').trim().slice(0, 22);
      if (mark[job + '|' + h2t]) return; mark[job + '|' + h2t] = 1;
      const row = seen[job] || (seen[job] = []);
      row.push({
        t: (h2.textContent || '').trim().slice(0, 22),
        rail: railOf(bf), railW: Math.round(parseFloat(bf.width) || 0),
        lab: String(af.content || '').replace(/^"|"$/g, ''),
        labW: Math.round(parseFloat(af.width) || 0), labH: Math.round(parseFloat(af.height) || 0),
        /* 판 X718 — 이름표가 알약에서 <b>바탕 없는 눈썹글</b>이 되었습니다(덱의 .kk
           말투). 바탕이 없으니 <b>뒤에 깔린 칸 바탕</b>을 임자로 삼습니다 — 재려는 것은
           「이름표 글자가 읽히는가」 이고, 그러려면 바탕이 칸 색이어야 맞습니다. */
        labBg: (function () { const b = String(af.backgroundColor);
          return (/transparent/.test(b) || /rgba\([^)]*,\s*0\s*\)/.test(b))
            ? getComputedStyle(c).backgroundColor : b; })(), labK: af.color, labDisp: af.display,
        line: Math.round(parseFloat(hs.borderBottomWidth) || 0),
        lineC: hs.borderBottomColor, card: getComputedStyle(c).backgroundColor
      });
    });
    for (let s = 1; s <= 3; s++) { bsGo(s); await w(500); grab(); }
    /* ★ 「탈」(jb-bad) 은 <b>그리다 터져야</b> 서는 칸이라 성한 판에서는 안 보입니다.
       일부러 터뜨릴 수는 없으니 <b>씨를 심어</b> 그 규칙이 실제로 그려지는지만 봅니다 —
       규칙은 CSS 에 있고, 없으면 사장님이 탈을 봐야 할 때 흰 네모가 섭니다. */
    const probe = document.createElement('div');
    probe.className = 'card jb-bad';
    probe.innerHTML = '<h2>⚠ 씨</h2>';
    const host = [].filter.call(document.querySelectorAll('.card'), (c) => c.offsetParent)[0];
    (host ? host.parentNode : document.body).appendChild(probe);
    await w(250); grab([probe]); probe.remove();
    O.seen = seen;
    /* [7] 이름표를 <b>껐다 켜</b> 높이를 잽니다 — 자리를 먹었는지는 재어야 압니다 */
    bsGo(3); await w(450);
    const h0 = Math.round(document.documentElement.scrollHeight);
    const st = document.createElement('style');
    st.id = 'bajobOff';
    st.textContent = '.card[class*="jb-"]>h2::after{display:none!important}';
    document.head.appendChild(st); await w(350);
    O.hOff = Math.round(document.documentElement.scrollHeight);
    st.remove(); await w(350);
    O.hOn = Math.round(document.documentElement.scrollHeight);
    O.hFirst = h0;
    /* [6] 광고심의 색 — 뿌리에 적힌 그대로인가 */
    const rs = getComputedStyle(document.documentElement);
    O.seal = (rs.getPropertyValue('--t-seal') || '').trim();
    O.sealk = (rs.getPropertyValue('--t-sealk') || '').trim();
    return O;
  });

  /* [8] 인쇄 — 이름표는 접히고 띠는 남나 */
  await pg.emulateMedia({ media: 'print' });
  await pg.waitForTimeout(350);
  const P = await pg.evaluate(() => {
    const out = [];
    [].forEach.call(document.querySelectorAll('.card'), (c) => {
      if (!/\bjb-[a-z]+/.test(String(c.className))) return;
      const h2 = c.querySelector(':scope > h2'); if (!h2) return;
      const bf = getComputedStyle(c, '::before'), af = getComputedStyle(h2, '::after');
      const rl = (st) => { const bc = String(st.backgroundColor);
        if (!/transparent/.test(bc) && !/rgba\([^)]*,\s*0\s*\)/.test(bc)) return bc;
        const m = String(st.backgroundImage || '').match(/rgba?\([^)]+\)/); return m ? m[0] : bc; };
      out.push({ disp: af.display, railW: Math.round(parseFloat(bf.width) || 0), rail: rl(bf) });
    });
    return out;
  });
  await pg.emulateMedia({ media: 'screen' });
  await br.close(); srv.close();

  const JOBS = Object.keys(R.seen || {});
  const one = {}; JOBS.forEach((j) => { one[j] = R.seen[j][0]; });

  head('🎨 보장 전·후 — 칸마다 무슨 일을 하는가 (판 X690)');
  console.log('  갈래 ' + JOBS.length + '가지 · 칸 ' + JOBS.reduce((n, j) => n + R.seen[j].length, 0) + '곳');
  JOBS.forEach((j) => console.log('    ' + j.replace('jb-', '').padEnd(6) + ' ' + hex(one[j].rail) +
    ' 「' + one[j].lab + '」 ' + R.seen[j].length + '곳 — ' + R.seen[j].map((x) => x.t).join(' · ').slice(0, 56)));

  head('[1] 칸마다 셋이 다 선다 — 띠 · 이름표 · 밑줄');
  is(JOBS.length >= 6, '갈래가 여섯 이상 선다 — ' + JOBS.length + '가지');
  const noRail = [], noLab = [], noLine = [];
  JOBS.forEach((j) => R.seen[j].forEach((x) => {
    if (x.railW < 6 || hex(x.rail) === 'TRANSPARENT') noRail.push(j + ' ' + x.t + ' ' + x.railW + 'px');
    /* ⚠ 처음에 바닥을 <b>30px</b> 로 두었다가 「돈」(13px) · 「다음」(26px) 이 걸렸습니다 —
       ::after 의 width 는 <b>글자칸만</b>(좌우 9px 덧살 제외) 재므로 짧은 이름표는 당연히
       좁습니다. 글자 수를 벌 주고 있었습니다. 재야 할 것은 <b>보이는가</b> 입니다 (8번). */
    if (!x.lab || x.lab === 'none' || x.labW < 10 || x.labH < 20) noLab.push(j + ' ' + x.t + ' 「' + x.lab + '」 ' + x.labW + '×' + x.labH);
    /* 판 X718 — 밑선을 2px → <b>1px</b> 로 얇혔습니다(덱에는 굵은 선이 없습니다).
       재려는 것은 「선이 <b>있는가</b>」 이지 「몇 px 인가」 가 아닙니다 (8번). */
    if (x.line < 1) noLine.push(j + ' ' + x.t + ' ' + x.line + 'px');
  }));
  is(!noRail.length, '왼쪽 6px 띠가 모든 칸에 — 빠진 곳 ' + noRail.length + (noRail.length ? ' ⟨' + noRail.slice(0, 3).join(' / ') + '⟩' : ''));
  is(!noLab.length, '제목 옆 이름표가 모든 칸에 — 빠진 곳 ' + noLab.length + (noLab.length ? ' ⟨' + noLab.slice(0, 3).join(' / ') + '⟩' : ''));
  is(!noLine.length, '제목 밑 선이 모든 칸에 — 빠진 곳 ' + noLine.length + (noLine.length ? ' ⟨' + noLine.slice(0, 3).join(' / ') + '⟩' : ''));
  const fat = JOBS.map((j) => R.seen[j].filter((x) => x.labW > 220).length).reduce((a, b) => a + b, 0);
  is(!fat, '이름표가 글자를 꼭 감싼다 (220px 위 0곳) — ' + fat + '곳' +
    '  ⟨한 번 flex:0 0 100% 로 칸 폭 358px 이 됐습니다⟩');

  head('[2] 일이 다르면 색이 다르다 · 같은 일은 같은 색');
  const railOf = {}; JOBS.forEach((j) => { railOf[j] = hex(one[j].rail); });
  const dup = [];
  JOBS.forEach((a, i) => JOBS.slice(i + 1).forEach((b) => { if (railOf[a] === railOf[b]) dup.push(a + '=' + b + ' ' + railOf[a]); }));
  is(!dup.length, '일곱 갈래의 띠가 서로 안 겹친다 — 겹친 짝 ' + dup.length + (dup.length ? ' ⟨' + dup.join(' / ') + '⟩' : ''));
  const wob = [];
  JOBS.forEach((j) => R.seen[j].forEach((x) => { if (hex(x.rail) !== railOf[j]) wob.push(j + ' ' + x.t); }));
  is(!wob.length, '같은 일을 하는 칸끼리는 같은 색 — 어긋난 곳 ' + wob.length);
  const labs = JOBS.map((j) => one[j].lab);
  is(new Set(labs).size === JOBS.length, '이름표 글도 갈래마다 다르다 — ' + new Set(labs).size + '/' + JOBS.length +
    '  ⟨조용한 회색 둘을 가르는 것은 색이 아니라 이 글입니다⟩');

  head('[3] 띠가 흰 카드 위에서 눈에 보인다 (대비 1.4 위)');
  const dim = JOBS.filter((j) => con(railOf[j], hex(one[j].card)) < 1.4)
    .map((j) => j + ' ' + railOf[j] + ' ' + con(railOf[j], hex(one[j].card)).toFixed(2));
  is(!dim.length, '안 보이는 띠 ' + dim.length + '곳' + (dim.length ? ' ⟨' + dim.join(' / ') + '⟩' : '') +
    '  ⟨제일 옅은 것 ' + Math.min.apply(null, JOBS.map((j) => +con(railOf[j], hex(one[j].card)).toFixed(2))).toFixed(2) + '⟩');

  head('[4] 이름표가 읽힌다 (글자·바탕 대비 4.5 위)');
  const low = JOBS.filter((j) => con(hex(one[j].labK), hex(one[j].labBg)) < 4.5)
    .map((j) => j + ' ' + hex(one[j].labK) + '/' + hex(one[j].labBg) + ' ' + con(hex(one[j].labK), hex(one[j].labBg)).toFixed(2));
  is(!low.length, '4.5 아래 ' + low.length + '곳' + (low.length ? ' ⟨' + low.join(' / ') + '⟩' : '') +
    '  ⟨제일 낮은 것 ' + Math.min.apply(null, JOBS.map((j) => +con(hex(one[j].labK), hex(one[j].labBg)).toFixed(2))).toFixed(2) + '⟩');

  head('[5] 색을 지어내지 않았다 (1번) — 시안 ' + SIAN_VALS.length + '가지와 견줌');
  const madeR = JOBS.filter((j) => SIAN_VALS.indexOf(railOf[j]) < 0).map((j) => j + ' ' + railOf[j]);
  const madeB = JOBS.filter((j) => SIAN_VALS.indexOf(hex(one[j].labBg)) < 0).map((j) => j + ' ' + hex(one[j].labBg));
  is(!madeR.length, '띠 색이 모두 시안에 적힌 값 — 밖의 값 ' + madeR.length + (madeR.length ? ' ⟨' + madeR.join(' / ') + '⟩' : ''));
  is(!madeB.length, '이름표 바탕도 모두 시안의 값 — 밖의 값 ' + madeB.length + (madeB.length ? ' ⟨' + madeB.join(' / ') + '⟩' : ''));
  const madeK = JOBS.filter((j) => {
    const h = hex(one[j].labK); return SIAN_VALS.indexOf(h) < 0 && IDX.indexOf(h) < 0;
  }).map((j) => j + ' ' + hex(one[j].labK));
  is(!madeK.length, '진한 글자색은 본체에 이미 쓰는 색 — 새로 지어낸 것 ' + madeK.length +
    (madeK.length ? ' ⟨' + madeK.join(' / ') + '⟩' : '') + '  ⟨시안엔 진한 색이 --t-point-d 하나뿐입니다⟩');
  /* ⚠ 여기에 「--t-gry 가 다시 안 들어왔나」 를 넣었다가 <b>제 머리글 주석</b>에 그 이름을
     적어 둔 탓에 제가 저를 걸었습니다. 글자를 세는 자였습니다 — 지어낸 색을 쓰면
     바로 위 세 줄이 <b>그려진 색</b>으로 잡습니다. 두 곳에서 세지 않습니다 (5번·8번). */

  head('[6] ⛔ 광고심의가 정한 색은 안 건드린다');
  /* ⚠ 처음에 --t-seal · --t-sealk 두 값이 그대로인지를 여기서 물었다가 <b>둘 다 빈칸</b>으로
     나왔습니다 — 이 화면은 그 토큰을 <b>선언하지 않습니다</b>(#FFF9EC·#8A6A2F 를 날 hex 로
     쓰는 자리가 광고심의 띠에 따로 있습니다). 자의 테두리 밖을 재고 있었습니다
     (0-2번 「무엇을 보는 자인가를 먼저 읽으십시오」). 그 값의 임자는 <b>check-sealcolor</b>
     입니다 — 여기서는 <b>칸 구분이 그 색을 빌려 쓰지 않는지</b>만 봅니다 (5번). */
  console.log('    이 화면은 --t-seal 을 선언하지 않습니다 (뿌리에서 읽은 값 「' +
    (R.seal || '') + '」 · 「' + (R.sealk || '') + '」) — 임자는 check-sealcolor');
  const sealUse = JOBS.filter((j) => ['#FFF9EC', '#8A6A2F'].indexOf(railOf[j]) >= 0 ||
    ['#FFF9EC', '#8A6A2F'].indexOf(hex(one[j].labBg)) >= 0);
  is(!sealUse.length, '칸 구분에 그 색을 쓰지 않는다 — ' + sealUse.length + '곳');

  head('[7] 이름표가 자리를 안 먹는다 — 껐다 켜 재기');
  console.log('    이름표 켜짐 ' + R.hOn + 'px · 껐을 때 ' + R.hOff + 'px');
  is(R.hOn === R.hOff, '높이 차이 ' + (R.hOn - R.hOff) + 'px — 0px 이어야 한다' +
    '  ⟨한 줄 위로 빼면 카드 열셋에 +570px, 길이 선을 넘습니다⟩');

  head('[8] 인쇄 — 이름표는 접히고 띠는 남는다');
  is(P.length > 0, '인쇄에서도 칸이 선다 — ' + P.length + '곳');
  is(P.every((x) => x.disp === 'none'), '이름표가 모두 접힌다 — 남은 곳 ' + P.filter((x) => x.disp !== 'none').length);
  is(P.every((x) => x.railW >= 1 && hex(x.rail) !== 'TRANSPARENT'),
    '띠는 남는다 — 사라진 곳 ' + P.filter((x) => !(x.railW >= 1 && hex(x.rail) !== 'TRANSPARENT')).length +
    ' (폭 ' + (P[0] ? P[0].railW : 0) + 'px)');

  head('[9] 터진 것 · 바깥');
  is(!errs.length, '터진 것 ' + errs.length + (errs.length ? ' ⟨' + errs.slice(0, 2).join(' / ') + '⟩' : ''));
  /* 판 X718 — <b>fonts.googleapis.com</b> 을 명단에 넣습니다. 제목에 얹는 명조
     (Noto Serif KR)를 받는 주소이고, <b>돈의길 덱이 쓰는 바로 그 주소</b>입니다.
     ⚠ 넓히되 <b>느슨하게는 안 합니다</b> — 글꼴 주소 넷만 빠지고, 그 밖의 바깥
       부름은 여전히 그대로 걸립니다 (CLAUDE.md 8번).                        */
  const newOut = outs.filter((u) => !/cdn\.jsdelivr\.net|fastly|pretendard|fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(u));
  is(!newOut.length, '새 바깥 부름 ' + newOut.length + (newOut.length ? ' ⟨' + newOut.slice(0, 2).join(' / ') + '⟩' : '') +
    '  ⟨글꼴 CDN 은 전부터 있던 것이라 셈에서 뺍니다⟩');

  console.log('\n' + (bad ? '✗ ' + bad + '곳' : '✓ 칸마다 무슨 일인지 빛깔로 압니다 — 띠 · 이름표 · 밑줄 셋'));
  process.exit(bad ? 1 : 0);
})().catch((e) => { console.error('✗ ' + e.message); try { srv.close(); } catch (x) {} process.exit(1); });

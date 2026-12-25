/* ══════════════════════════════════════════════════════════════════════
   ba-mok.js — 🪵 보장분석 <b>목각 테마 · 전·후 한눈에 표 · 엑셀 미리보기</b> (판 X745)

   사장님 말씀 (2026-12-05) —
   「지금 내 윤프로 CRM에 보장분석 전&후 비교자료가 <b>너무 복잡해서 정말 보기 쉽게</b>,
     디자인을 새롭게 하고 싶어, <b>오늘에 있는 느낌으로 표</b>를 만들고 하고 싶고,
     <b>목각으로 테마를 새로</b> 만들고 싶어, 그리고 엑셀다운로드 있는데, <b>엑셀 다운로드 전
     한번에 엑셀처럼 싹 볼수 있도록 띄어주는것</b>도 만들어줘」

   이름은 전부 <b>bmk*</b> 입니다 (CLAUDE.md 11번 · 이름 접두사).

   ── ① 🪵 목각 테마 ─────────────────────────────────────────────────
   ★ 목각 = 본체 「오늘」 이 입은 옷(app/ui.css 의 --t-*) — 회백 판(#F2F4F6) 위 흰 카드,
     파랑 하나(#5025FF), 글씨 #191F28. <b>색을 새로 지어내지 않았습니다</b> (1번):
     파랑·잉크·선·판은 ui.css 의 --t-* 그대로, 나머지 몇은 이 화면 .show 가 이미 쓰는 값입니다.
   ★ 규칙을 새로 쓰지 않고 <b>토큰(--e-*)만 갈아 끼웁니다</b> — 이 화면은 색을 전부
     --e-* 로 받으므로, html.bmk 한 곳에서 값을 바꾸면 1,000곳이 따라옵니다 (5번).
     금속(판 X742)의 그라데이션·그림자만 끕니다 — 목각은 납작한 흰 카드입니다.
   ★ <b>돈의길(보라·메탈)은 그대로 남습니다</b> — 「🎨 테마」 단추로 오갑니다. 고른 것은
     이 기기에만 적습니다(ba_theme_v1). 처음 여는 분은 <b>목각</b>입니다.
   ⛔ 고객에게 보여주기(.show)는 손대지 않습니다 — 거기는 제 토큰을 따로 듭니다.

   ── ② 📋 전·후 한눈에 — 「오늘」 처럼 숫자 칸 + 표 ─────────────────────
   ★ 숫자는 <b>다시 세지 않습니다</b> — calc()(합계) · diff()(늘고 준 것) · fee()·man()
     그대로입니다. 옆 칸 「늘어나는 담보 N건」 과 이 표의 N 이 <b>같은 자</b>에서 옵니다 (5번).
   ★ 빈 칸 = <b>안 적힘(모름)</b>. 「0」 으로 적지 않습니다 (1번).
   ★ 뜻을 색만으로 나르지 않습니다 — 결과 칸은 늘 ▲▼＋－ 글자와 낱말을 함께 답니다.

   ── ③ 📊 엑셀 미리보기 ──────────────────────────────────────────────
   ★ <b>받을 파일 그대로</b>를 폅니다 — BA_XL.build() 가 낸 시트 XML 과 꼴(styles.xml)을
     읽어 칸·색·글꼴·합친 칸·틀 고정까지 그대로 그립니다. 화면용 표를 따로 짜면
     미리보기와 파일이 두 벌이 되어 언젠가 어긋납니다 (5번).
   ★ 아래 시트 탭 · 위 A B C 머리 · 왼쪽 1 2 3 줄 번호 — 엑셀처럼.
   ★ 그래프 시트의 그림은 엑셀이 그리는 것이라 여기서는 <b>못 그린다고</b> 적습니다 (1번).
   ══════════════════════════════════════════════════════════════════════ */
(function (g) {
  'use strict';
  var LSK = 'ba_theme_v1';

  /* ══ ① 🪵 테마 ══════════════════════════════════════════════════ */
  function bmkTheme() {
    if (g.BA_THEME === 'gil' || g.BA_THEME === 'mok') return g.BA_THEME;
    /* 판 X826 — 사장님 말씀 (2026-12-11) 「너무 테마가 복잡해서 어렵다」 → 옷은 목각(토스) <b>한 벌</b>.
       예전에 이 기기에서 돈의길을 골라 두셨어도(ba_theme_v1) 목각으로 엽니다. 🎨 단추는 걷었습니다.
       돈의길 옷 자체는 지우지 않았습니다 — 점검(check-bagil · bametal)이 BA_THEME 로 불러 잽니다 */
    return 'mok';
  }
  function bmkThemeApply() {
    var on = bmkTheme() === 'mok';
    document.documentElement.classList.toggle('bmk', on);
    var b = document.getElementById('bmkThemeBtn');
    if (b) b.innerHTML = on ? '🎨 목각 → 돈의길' : '🎨 돈의길 → 목각';
  }
  function bmkThemeToggle() {
    var nx = bmkTheme() === 'mok' ? 'gil' : 'mok';
    try { localStorage.setItem(LSK, nx); } catch (e) {}
    g.BA_THEME = nx;
    bmkThemeApply();
    if (typeof g.toast === 'function') g.toast(nx === 'mok' ? '🪵 목각 — 「오늘」 과 같은 밝은 옷으로 바꿨습니다' : '🟣 돈의길 — 보라 · 메탈 옷으로 바꿨습니다');
  }

  var CSS = [
    /* ── 토큰만 갈아 끼웁니다 — 값의 출처는 머리글 ① ── */
    'html.bmk{',
    ' --e-ora:#5025FF;--e-ora-p:#3D12E6;--e-ora-l:#C7B2FF;--e-ora-ll:#DDD3FF;--e-ora-d:#5025FF;',
    ' --e-ink:#191F28;--e-ink2:#4E5968;--e-sub:#4E5968;--e-mute:#6B7684;',
    ' --e-bg:#F2F4F6;--e-panel:#E5E8EB;--e-line:#E5E8EB;--e-line2:#E5E8EB;--e-card:#FFFFFF;',
    ' --e-soft:#F9FAFB;--e-navy2:#3D12E6;--e-tint:#F2EEFF;--e-tint2:#F8FAFC;',
    /* 칸 띠(jb-*)의 「조용한」 회색 — 토스판 시안(=목각)의 --t-sub 그대로. 일곱 띠는 여전히 서로 다릅니다 */
 ' --t-sub:#6B7684;--t-sub2:#8B95A1;',
    ' --sf:\'Pretendard Variable\',Pretendard,-apple-system,\'Malgun Gothic\',sans-serif;',
    ' --r1:16px;--r2:12px;--r3:10px;',
    ' --e-m1:#FFFFFF;--e-m2:#F9FAFB;--e-m3:#F2F4F6;--e-m8:#B0B8C1;',
    ' --e-shade:rgba(0,0,0,.04);--e-shade2:rgba(0,0,0,.06)}',
    /* ⛔ 고객 화면은 제 토큰 그대로 — .show 가 더 아래에서 다시 적습니다(차례가 아니라 더 센 자리) */
    '@media screen{',
    /* 카드 — 납작한 흰 판, 그림자 한 겹 (목각 .t-card) */
    ' html.bmk .card{background-image:none;border-color:#EEF0F3;box-shadow:0 1px 3px rgba(0,0,0,.04)}',
    ' html.bmk .bg{background-image:none;background-color:#F9FAFB;border-color:#EEF0F3;box-shadow:none}',
    ' html.bmk input,html.bmk select,html.bmk textarea,html.bmk .f input,html.bmk .f select,html.bmk .st input{',
    '   background-image:none;background-color:#FFFFFF;border-color:#B0B8C1;box-shadow:none}',
    ' html.bmk .f input:focus,html.bmk .f select:focus,html.bmk .st input:focus{border-color:#5025FF;box-shadow:0 0 0 3px #F2EEFF}',
    ' html.bmk .tab,html.bmk .mini,html.bmk .btn.g,html.bmk .btn.xlb,html.bmk .btn.d,html.bmk .btn.n{',
    '   background-image:none;background-color:#FFFFFF;border-color:#E5E8EB;box-shadow:none}',
    ' html.bmk .btn,html.bmk .tab.on,html.bmk .mini.on,html.bmk .mini.go,html.bmk .card>h2 .n{',
    '   background-image:none;box-shadow:none}',
    ' html.bmk .btn:not(.g):not(.xlb):not(.d):not(.n){background-color:#5025FF;border-color:#5025FF}',
    ' html.bmk .btn:active,html.bmk .tab:active,html.bmk .mini:active{background-image:none;box-shadow:none;filter:brightness(.96)}',
    /* 머리띠 — 「오늘」 아침 보고의 남색→파랑 (흰 글 대비 #3D12E6 11.0 · #5025FF 6.4) */
    ' html.bmk .bar{background-color:#3D12E6;background-image:linear-gradient(120deg,#3D12E6 0%,#5025FF 100%);box-shadow:0 2px 10px -6px rgba(0,0,0,.25)}',
    ' html.bmk .bar .tab{background-color:rgba(0,0,0,.18);background-image:none;border-color:rgba(255,255,255,.34);box-shadow:none;color:#fff}',
    ' html.bmk .bar .tab.on,html.bmk .bar .mini.on{background:#fff;border-color:#fff;color:#3D12E6;box-shadow:0 1px 4px rgba(0,0,0,.2)}',
    ' html.bmk .bar2{background-image:none;background-color:#FFFFFF;box-shadow:inset 0 -1px 0 #E5E8EB}',
    ' html.bmk .card::before{box-shadow:none}',
    '}',
    /* 고객 화면은 그대로 (판 X742 의 되돌림과 같은 자리) */
    'html.bmk .show .card,html.bmk .show .bg,html.bmk .show .tab,html.bmk .show .mini,html.bmk .show .btn{background-image:none;box-shadow:none}',

    /* ══ ② 📋 전·후 한눈에 ══ — 목각(오늘) 그대로: 흰 카드 · 회색 숫자 칸 · 큰 파란 숫자 */
    '.bmk-cmp{background:#fff;border:1px solid #EEF0F3;border-radius:18px;padding:20px 22px;margin:0 0 12px;',
    ' box-shadow:0 1px 3px rgba(0,0,0,.04);color:#191F28;font-family:\'Pretendard Variable\',Pretendard,-apple-system,\'Malgun Gothic\',sans-serif;letter-spacing:-.01em}',
    '.bmk-cmp .hd{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 4px}',
    '.bmk-cmp .hd h3{margin:0;font-size:20px;font-weight:800;letter-spacing:-.03em}',
    '.bmk-cmp .hd .who{font-size:14px;color:#4E5968;font-weight:600}',
    '.bmk-cmp .hd .r{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}',
    '.bmk-cmp .sub{font-size:13px;color:#4E5968;margin:0 0 14px}',
    '.bmk-b{min-height:44px;padding:0 14px;border-radius:12px;border:1px solid #E5E8EB;background:#fff;color:#191F28;',
    ' font-size:14px;font-weight:700;cursor:pointer;font-family:inherit;letter-spacing:inherit}',
    '.bmk-b:hover{background:#F9FAFB}',
    '.bmk-b.pri{background:#5025FF;border-color:#5025FF;color:#fff}',
    '.bmk-b.pri:hover{background:#3D12E6}',
    /* 숫자 칸 — 「오늘」 의 「고객 N분」 칸과 같은 결 */
    '.bmk-kpi{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin:0 0 14px}',
    '.bmk-kpi .k{background:#F9FAFB;border-radius:14px;padding:12px 14px;min-width:0}',
    '.bmk-kpi .k b{display:block;font-size:22px;font-weight:800;letter-spacing:-.03em;color:#5025FF;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bmk-kpi .k b.ink{color:#191F28}.bmk-kpi .k b.neg{color:#B42318}.bmk-kpi .k b.pos{color:#065F46}',
    '.bmk-kpi .k .lb{display:block;font-size:13px;color:#4E5968;font-weight:600;margin-top:2px}',
    '.bmk-kpi .k .sm{display:block;font-size:13px;color:#4E5968;margin-top:1px}',
    '.bmk-kpi .k b .u{font-size:15px;font-weight:700;margin-left:1px}',
    '@media (max-width:900px){.bmk-kpi{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@media (max-width:520px){.bmk-kpi{grid-template-columns:repeat(2,minmax(0,1fr))}.bmk-cmp{padding:16px 14px}}',
    /* 거르기 칩 */
    '.bmk-chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}',
    '.bmk-chips button{min-height:44px;padding:0 13px;border-radius:99px;border:1px solid #E5E8EB;background:#fff;color:#4E5968;',
    ' font-size:13px;font-weight:700;cursor:pointer;font-family:inherit}',
    '.bmk-chips button.on{background:#191F28;border-color:#191F28;color:#fff}',
    '.bmk-chips button em{font-style:normal;margin-left:4px;opacity:.75}',
    /* 표 */
    '.bmk-tw{border:1px solid #EEF0F3;border-radius:14px;overflow:auto}',
    '.bmk-t{width:100%;border-collapse:collapse;font-size:14px;min-width:560px}',
    '.bmk-t th{position:sticky;top:0;z-index:1;background:#F9FAFB;color:#4E5968;font-size:13px;font-weight:700;text-align:right;padding:10px 12px;border-bottom:1px solid #E5E8EB;white-space:nowrap}',
    '.bmk-t th:first-child{text-align:left}',
    '.bmk-t td{padding:10px 12px;border-bottom:1px solid #F2F4F6;text-align:right;white-space:nowrap}',
    '.bmk-t td.n{text-align:left;white-space:normal;font-weight:600;color:#191F28}',
    '.bmk-t td.n small{display:block;font-size:13px;font-weight:500;color:#4E5968}',
    '.bmk-t td.b{color:#4E5968}',
    '.bmk-t td.a{font-weight:800;color:#191F28}',
    '.bmk-t td.d.up{color:#5025FF;font-weight:800}.bmk-t td.d.dn{color:#B42318;font-weight:800}',
    '.bmk-t td.x{text-align:center}',
    '.bmk-t tr.bmk-gp td{background:#F2F4F6;color:#191F28;font-weight:800;text-align:left;font-size:14px;padding:8px 12px}',
    '.bmk-t tr.bmk-gp td em{font-style:normal;font-weight:600;color:#4E5968;font-size:13px;margin-left:6px}',
    '.bmk-t tr.bmk-pm td{background:#F2EEFF;font-weight:800;border-bottom:0}',
    '.bmk-t tr:hover td:not([colspan]){background:#FAFBFC}',
    '.bmk-t .mt{color:#6B7684;font-weight:500}',
    '.bmk-t .hand{display:inline-block;margin-left:4px;font-size:12px;font-weight:700;color:#8A5A12;background:#FBF3E4;border-radius:6px;padding:0 5px}',
    /* 결과 알약 — 글자 + 색 (색만으로 나르지 않습니다) */
    '.bmk-p{display:inline-block;min-width:66px;padding:2px 9px;border-radius:99px;font-size:13px;font-weight:800;text-align:center}',
    '.bmk-p.up{background:#F2EEFF;color:#5025FF}.bmk-p.nw{background:#EAF4EF;color:#065F46}',
    '.bmk-p.dn,.bmk-p.go{background:#FBEFED;color:#B42318}.bmk-p.sm{background:#F2F4F6;color:#4E5968}',
    '.bmk-p.no{background:#fff;color:#6B7684;border:1px dashed #D1D6DB}',
    '.bmk-foot{font-size:13px;color:#4E5968;margin:10px 2px 0;line-height:1.6}',
    '.bmk-empty{padding:28px 12px;text-align:center;color:#4E5968;font-size:14px}',
    '@media screen{.bmk-t td,.bmk-kpi b{font-variant-numeric:tabular-nums}}',
    /* 폰 — 옆으로 밀지 않게: 「차이」 칸은 결과 알약이 대신 말하므로 접고 칸을 좁힙니다 */
    '@media (max-width:600px){.bmk-t{min-width:0;font-size:13.5px}.bmk-t th,.bmk-t td{padding:9px 7px}',
    ' .bmk-t th:nth-child(4),.bmk-t td.d{display:none}.bmk-p{min-width:0;padding:2px 7px}.bmk-t td{white-space:normal}}',

    /* ══ 덮개 — 크게 보기 · 엑셀 미리보기 공용 ══ */
    '.bmk-ov{position:fixed;inset:0;z-index:9000;background:#F2F4F6;display:flex;flex-direction:column;font-family:\'Pretendard Variable\',Pretendard,-apple-system,\'Malgun Gothic\',sans-serif;color:#191F28}',
    '.bmk-ov .ovh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 16px;background:#fff;border-bottom:1px solid #E5E8EB}',
    '.bmk-ov .ovh h3{margin:0;font-size:17px;font-weight:800;letter-spacing:-.02em}',
    '.bmk-ov .ovh .meta{font-size:13px;color:#4E5968}',
    '.bmk-ov .ovh .r{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap;align-items:center}',
    '.bmk-ov .ovb{flex:1 1 auto;overflow:auto;padding:16px}',
    '.bmk-ov .ovb .bmk-cmp{max-width:1180px;margin:0 auto}',

    /* 엑셀 미리보기 — 엑셀 창 결 (초록 띠는 엑셀의 상징색 #217346 · 이 파일 제목 글꼴도 그 색) */
    '.bmk-xl .ovh{background:#217346;border-bottom:0;color:#fff}',
    '.bmk-xl .ovh .meta{color:#E6F2EA}',
    '.bmk-xl .ovh .bmk-b{border-color:rgba(255,255,255,.55);background:rgba(255,255,255,.08);color:#fff}',
    '.bmk-xl .ovh .bmk-b.pri{background:#fff;border-color:#fff;color:#17552F}',
    '.bmk-xl .ovh select{min-height:36px;border-radius:8px;border:1px solid rgba(255,255,255,.55);background:#17552F;color:#fff;padding:0 8px;font-family:inherit}',
    '.bmk-xl .fx{display:flex;align-items:center;gap:8px;padding:5px 10px;background:#fff;border-bottom:1px solid #D4D4D4;font-size:13px;color:#333}',
    '.bmk-xl .fx .ref{min-width:64px;padding:2px 8px;border:1px solid #D4D4D4;border-radius:3px;text-align:center;color:#191F28}',
    '.bmk-xl .fx .fn{font-style:italic;color:#6B7684;font-family:Georgia,serif}',
    '.bmk-xl .fx .val{flex:1 1 auto;padding:2px 8px;border:1px solid #D4D4D4;border-radius:3px;min-height:24px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.bmk-xl .ovb{padding:0;background:#fff}',
    '.bmk-gw{transform-origin:0 0}',
    '.bmk-g{border-collapse:separate;border-spacing:0;table-layout:fixed;font-family:\'Malgun Gothic\',\'맑은 고딕\',\'Pretendard Variable\',Pretendard,sans-serif;color:#000}',
    '.bmk-g td{border-right:1px solid #EDEFF2;border-bottom:1px solid #EDEFF2;padding:0 4px;overflow:hidden;vertical-align:middle;background-clip:padding-box;font-size:13.3px;line-height:1.25}',
    '.bmk-g td.ov{overflow:visible;white-space:nowrap;position:relative;z-index:3}',
    '.bmk-g td.ov.fz{position:sticky;z-index:4}',
    '.bmk-g td.wr{white-space:normal;word-break:keep-all}',
    '.bmk-g td.bd{border-right-color:#D6D6D6;border-bottom-color:#D6D6D6}',
    '.bmk-g td.sel{outline:2px solid #217346;outline-offset:-2px}',
    '.bmk-g .ch,.bmk-g .rh{background:#F3F3F3;color:#555;font-size:12px;text-align:center;font-family:\'Pretendard Variable\',Pretendard,sans-serif;border-color:#D4D4D4;position:sticky;z-index:3}',
    '.bmk-g .ch{top:0}.bmk-g .rh{left:0;z-index:2}.bmk-g .cr{top:0;left:0;z-index:5}',
    '.bmk-g td.fz{position:sticky;z-index:1}',
    '.bmk-tabs{display:flex;align-items:stretch;gap:0;overflow-x:auto;background:#F3F3F3;border-top:1px solid #D4D4D4;padding:0 8px;flex:0 0 auto}',
    '.bmk-tabs button{flex:0 0 auto;min-height:38px;padding:0 14px;border:0;border-right:1px solid #D4D4D4;background:transparent;font-size:13px;color:#333;cursor:pointer;font-family:inherit;border-bottom:3px solid transparent;white-space:nowrap}',
    '.bmk-tabs button.on{background:#fff;color:#17552F;font-weight:800}',
    '.bmk-xl .draw{padding:16px;border-top:1px dashed #D4D4D4;background:#FAFAFA}',
    '.bmk-xl .draw svg{display:block;width:100%;max-width:900px;height:auto;background:#fff}',
    '.bmk-xl .note{margin:12px 16px;padding:10px 14px;border-radius:10px;background:#FFF8E1;color:#5D4300;font-size:13px}',
    '.bmk-xl .dlbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 16px;background:#fff;border-top:1px solid #D4D4D4}',
    '.bmk-xl .dlbar .t{font-size:13px;color:#4E5968}',
    '.bmk-xl .dlbar .r{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}',
    '.bmk-xl .dlbar .bmk-b.pri{background:#217346;border-color:#217346}',
    '.bmk-xl .dlbar .bmk-b.pri:hover{background:#17552F}',
    '@media print{.bmk-ov{display:none!important}}'
  ].join('\n');

  function bmkCssOn() {
    if (document.getElementById('bmkCss')) return;
    var st = document.createElement('style'); st.id = 'bmkCss'; st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ══ ② 📋 전·후 한눈에 ══════════════════════════════════════════ */
  var V = { f: 'chg' };              /* 거르기: all · chg · up · dn · emp */
  function E(s) { return typeof g.esc === 'function' ? g.esc(s) : String(s == null ? '' : s); }
  function mask(s) { s = String(s || '').trim(); return s ? (s.charAt(0) + '○○') : ''; }
  function U(k) { return (g.UNIT && g.UNIT[k]) || 'L'; }
  function amt(v, k) {
    if (v === undefined || v === null) return '<span class="mt">—</span>';
    var u = U(k), s = g.man(v);
    return u === 'D' ? s + '<small class="mt">/일</small>' : (u === 'M' ? s + '<small class="mt">/월</small>' : s);
  }
  /* 한 담보의 상태 — calc() 의 b·a 를 그대로 견줍니다 (diff() 와 같은 규칙 · 5번) */
  function st(b, a) {
    if (b === undefined && a === undefined) return 'no';
    if (b === undefined) return 'nw';
    if (a === undefined) return (b > 0 ? 'go' : 'sm');
    return a > b ? 'up' : (a < b ? 'dn' : 'sm');
  }
  /* 🔺 판 X1207 — ▲▼ 는 <b>늘고 줄었다</b>는 뜻입니다. 선 그림 갈아끼우기(apex-icon)가 화면 칸에서는
     꺾쇠(⌃⌄ · 접고 펴는 모양)로 바꾸고, 크게 보기 창에서는 세모 그대로 두어 <b>같은 표가 두 모양</b>이었습니다.
     data-noico 로 세모 하나로 맞춥니다 — 그 문은 apex-icon 이 이미 냅니다(새 장치 안 만듦 · 5번). */
  function AR(c) { return '<span class="bmk-ar" data-noico>' + c + '</span>'; }
  g.bmkAr = AR;
  var PL = { up: '▲ 늘어남', nw: '＋ 새로', dn: '▼ 줄어듦', go: '－ 빠짐', sm: '＝ 그대로', no: '안 적힘' };
  /* PL 은 <b>글자</b>로 둡니다 — 전 · 후 좌우 판(ba-sig.js)이 g.BMK_PL 로 빌려 esc 를 지나 찍습니다.
     칸에 그릴 때만 앞머리 ▲▼ 를 AR() 로 감쌉니다 (글에 HTML 을 섞으면 꼬리표가 글자로 찍혔습니다 · 판 X1207 에서 데임) */
  function plH(k) { var t = PL[k] || ''; var c = t.charAt(0); return (c === '▲' || c === '▼') ? AR(c) + E(t.slice(1)) : E(t); }
  g.bmkPlHtml = plH;

  function bmkData() {
    var S = g.S, C = g.calc(), D = g.diff(C), rows = [], cnt = { all: 0, chg: 0, up: 0, dn: 0, emp: 0 };
    (g.STD || []).forEach(function (gp) {
      gp.rows.forEach(function (rw) {
        var b = C.b[rw.k], a = C.a[rw.k], s = st(b, a);
        var o = { gp: gp, rw: rw, b: b, a: a, s: s,
          hand: (S.man && ((S.man.b && S.man.b[rw.k] !== undefined) || (S.man.a && S.man.a[rw.k] !== undefined))) };
        rows.push(o);
        if (s === 'no') { cnt.emp++; return; }
        cnt.all++;
        if (s === 'up' || s === 'nw') { cnt.up++; cnt.chg++; }
        if (s === 'dn' || s === 'go') { cnt.dn++; cnt.chg++; }
      });
    });
    var nB = S.before.length, nCancel = S.before.filter(function (p) { return p.act === 'cancel'; }).length;
    return { S: S, C: C, D: D, T: g.tally(), rows: rows, cnt: cnt, nB: nB, nA: nB - nCancel + S.after.length,
      nNew: S.after.length, nCancel: nCancel,
      nEndo: S.before.filter(function (p) { return p.act === 'endo'; }).length };
  }
  function keep(o) {
    var f = V.f;
    if (f === 'emp') return true;
    if (o.s === 'no') return false;
    if (f === 'all') return true;
    if (f === 'up') return o.s === 'up' || o.s === 'nw';
    if (f === 'dn') return o.s === 'dn' || o.s === 'go';
    return o.s !== 'sm';                 /* chg — 바뀐 것만 */
  }
  function bmkCmpHtml(big, noKpi) {
    var X = bmkData(), S = X.S, C = X.C, cnt = X.cnt;
    var nm = mask(S.who && S.who.name);
    if (!S.before.length && !S.after.length) {
      return '<div class="bmk-cmp" id="bmkCmp"><div class="hd"><h3>📋 전 · 후 한눈에</h3></div>' +
        '<div class="bmk-empty">아직 적힌 계약이 없습니다 — <b>② 지금 보험</b>에 계약을 넣으시면 여기 표가 섭니다.<br>아무 숫자도 만들지 않습니다.</div></div>';
    }
    /* 「지금 매달 얼마」 는 <b>premCalc 한 곳</b>이 답합니다 — 옆 칸 「지금 이 순간」 과 같은 자.
       calc().premB 로 따로 세면 납입이 끝난 계약까지 더해 한 화면에 두 답이 섭니다 (0-1 · 5번). */
    var P = g.premCalc(), dP = P.monD;
    var pmMiss = (P.noPremB || P.noPremA) ? ('보험료 모름 ' + (P.noPremB + P.noPremA) + '건 빼고 셈') : '';
    var k = function (val, lb, cls, sm) {
      return '<div class="k"><b class="' + (cls || '') + '">' + val + '</b><span class="lb">' + lb + '</span>' + (sm ? '<span class="sm">' + sm + '</span>' : '') + '</div>'; };
    var h = '<div class="bmk-cmp" id="bmkCmp"' + (big ? ' data-big="1"' : '') + (noKpi ? ' data-nokpi="1"' : '') + '>' +
      '<div class="hd"><h3>📋 전 · 후 한눈에</h3>' + (nm ? '<span class="who">' + E(nm) + ' 님</span>' : '') +
      '<span class="r">' +
      (big ? '' : '<button class="bmk-b" onclick="bmkCmpOpen()">⤢ 크게 보기</button>') +
      '<button class="bmk-b pri" onclick="baXlGo(0)">📊 엑셀 미리보기</button></span></div>' +
      '<p class="sub">지금 든 보험(🔵)과 바꾸면(🟢)을 담보 한 줄씩 나란히 · 금액은 <b>만원</b> · 빈 칸(—)은 <b>안 적힘</b>이지 0 이 아닙니다.</p>' +
      /* 🧰 판 X746 — 작업대에서는 오른쪽 결과 칸이 같은 수를 이미 세웁니다 → 숫자 칸을 접습니다(같은 것을 한 화면에 두 번 · 5번) */
      (noKpi ? '' : '<div class="bmk-kpi" data-ask="전후요약">' +
      k(g.fee(P.monB), '🔵 월 보험료 · 지금', 'ink') +
      k(g.fee(P.monA), '🟢 월 보험료 · 바꾸면', '', pmMiss) +
      k(dP === null ? '모름' : ((dP > 0 ? '+' : '') + g.fee(dP)), dP > 0 ? '매달 더 내는 돈' : (dP < 0 ? '매달 덜 내는 돈' : '보험료 차이'), dP > 0 ? 'neg' : (dP < 0 ? 'pos' : 'ink')) +
      k(X.D.gain.length + '<span class="u">건</span>', '늘어나는 담보') +
      k(X.D.loss.length + '<span class="u">건</span>', '줄어드는 담보', X.D.loss.length ? 'neg' : 'ink') +
      k(X.nB + '<span class="u">건</span> · ' + X.nA + '<span class="u">건</span>', '계약 수 · 전과 후', 'ink',
        '유지 ' + X.T.keep + ' · 배서 ' + X.T.endo + ' · 해지 ' + X.T.cancel + ' · 새로 ' + X.nNew) +
      '</div>');
    var chip = function (f, lb, n) { return '<button class="' + (V.f === f ? 'on' : '') + '" onclick="bmkCmpF(\'' + f + '\')">' + lb + '<em>' + n + '</em></button>'; };
    h += '<div class="bmk-chips" role="group" aria-label="거르기">' +
      chip('chg', '바뀐 것만', cnt.chg) + chip('up', AR('▲') + ' 늘어남', cnt.up) + chip('dn', AR('▼') + ' 줄어듦', cnt.dn) +
      chip('all', '적힌 담보 전부', cnt.all) + chip('emp', '빈 담보까지', cnt.all + cnt.emp) + '</div>';
    var body = '', shown = 0, curG = null;
    X.rows.forEach(function (o) {
      if (!keep(o)) return;
      if (curG !== o.gp) {
        curG = o.gp;
        var gs = X.rows.filter(function (q) { return q.gp === curG && keep(q); });
        var gu = gs.filter(function (q) { return q.s === 'up' || q.s === 'nw'; }).length,
          gd = gs.filter(function (q) { return q.s === 'dn' || q.s === 'go'; }).length;
        body += '<tr class="bmk-gp"><td colspan="5">' + E(curG.ic) + ' ' + E(curG.mid) +
          '<em>' + E(curG.big) + ' · ' + gs.length + '가지' + (gu ? ' · ' + AR('▲') + gu : '') + (gd ? ' · ' + AR('▼') + gd : '') + '</em></td></tr>';
      }
      shown++;
      var d = (o.b === undefined && o.a === undefined) ? null : (o.a || 0) - (o.b || 0);
      body += '<tr><td class="n">' + E(o.rw.n) + (o.hand ? '<span class="hand" title="합계를 손으로 고친 칸">손</span>' : '') +
        (U(o.rw.k) === 'A' ? '<small>한도</small>' : '') + '</td>' +
        '<td class="b">' + amt(o.b, o.rw.k) + '</td>' +
        '<td class="a">' + amt(o.a, o.rw.k) + '</td>' +
        '<td class="d ' + (d > 0 ? 'up' : (d < 0 ? 'dn' : '')) + '">' + (d === null || d === 0 ? '<span class="mt">—</span>' : ((d > 0 ? '+' : '') + g.man(d))) + '</td>' +
        '<td class="x"><span class="bmk-p ' + o.s + '">' + plH(o.s) + '</span></td></tr>';
    });
    if (!shown) {
      body = '<tr><td colspan="5"><div class="bmk-empty">' +
        (V.f === 'dn' ? '줄어드는 담보가 없습니다 — 지금보다 빠지는 보장이 없습니다.' :
          (V.f === 'up' ? '늘어나는 담보가 없습니다.' : '바뀐 담보가 없습니다 — ③ 바꿀 것에서 새 계약·배서·해지를 정하시면 섭니다.')) +
        '</div></td></tr>';
    }
    body += '<tr class="bmk-pm"><td class="n">월 보험료</td><td class="b">' + g.fee(P.monB) + '</td><td class="a">' + g.fee(P.monA) + '</td>' +
      '<td class="d ' + (dP > 0 ? 'dn' : (dP < 0 ? 'up' : '')) + '">' + (dP ? ((dP > 0 ? '+' : '') + g.fee(dP)) : '—') + '</td><td class="x"></td></tr>';
    h += '<div class="bmk-tw"' + (big ? '' : ' style="max-height:560px"') + '><table class="bmk-t"><thead><tr>' +
      '<th>담보</th><th>🔵 지금</th><th>🟢 바꾸면</th><th>차이</th><th style="text-align:center">결과</th></tr></thead><tbody>' +
      body + '</tbody></table></div>' +
      '<p class="bmk-foot">합계는 화면 옆 칸 · 엑셀과 <b>같은 셈</b>(calc)입니다. 「손」 은 합계를 손으로 고치신 담보입니다. ' +
      '보장·보험료는 <b>심사 결과에 따릅니다.</b></p></div>';
    return h;
  }
  function bmkCmpCard() { return bmkCmpHtml(false); }
  function bmkCmpF(f) {
    V.f = f;
    [].forEach.call(document.querySelectorAll('.bmk-cmp'), function (el) {
      var big = el.getAttribute('data-big') === '1', box = document.createElement('div');
      box.innerHTML = bmkCmpHtml(big, el.getAttribute('data-nokpi') === '1'); el.parentNode.replaceChild(box.firstChild, el);
    });
  }
  function ov(id, cls, inner) {
    bmkClose();
    var d = document.createElement('div'); d.id = id; d.className = 'bmk-ov ' + (cls || '');
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = inner; document.body.appendChild(d);
    document.body.style.overflow = 'hidden';
    return d;
  }
  function bmkClose() {
    ['bmkOv', 'bmkXl'].forEach(function (id) { var x = document.getElementById(id); if (x) x.remove(); });
    document.body.style.overflow = '';
  }
  function bmkCmpOpen() {
    ov('bmkOv', '', '<div class="ovh"><h3>📋 보장분석 전 · 후 한눈에</h3><span class="meta">담보 한 줄씩 · 금액 만원</span>' +
      '<span class="r"><button class="bmk-b" onclick="bmkClose()">✕ 닫기</button></span></div>' +
      '<div class="ovb">' + bmkCmpHtml(true) + '</div>');
  }

  /* ══ ③ 📊 엑셀 미리보기 — 받을 파일 그대로를 폅니다 ══════════════════ */
  var XS = null;                      /* 펴 둔 것: { o, sty, i, real, z } */
  function A(el, n) { return el.getAttribute(n); }
  function kids(el, tag) { return [].filter.call(el.getElementsByTagName(tag), function () { return true; }); }
  function argb(el) { if (!el) return null; var v = A(el, 'rgb'); return v ? '#' + v.slice(-6) : null; }
  function parseSty(xml) {
    var d = new DOMParser().parseFromString(xml, 'application/xml');
    var fonts = kids(d, 'font').map(function (f) {
      var sz = f.getElementsByTagName('sz')[0], c = f.getElementsByTagName('color')[0];
      return { b: f.getElementsByTagName('b').length > 0, sz: sz ? +A(sz, 'val') : 10, c: argb(c) || '#000000' };
    });
    var fills = kids(d, 'fill').map(function (f) {
      var p = f.getElementsByTagName('patternFill')[0];
      if (!p || A(p, 'patternType') !== 'solid') return null;
      return argb(p.getElementsByTagName('fgColor')[0]);
    });
    var cx = d.getElementsByTagName('cellXfs')[0];
    var xfs = cx ? [].map.call(cx.getElementsByTagName('xf'), function (x) {
      var al = x.getElementsByTagName('alignment')[0];
      return { f: +A(x, 'fontId') || 0, fl: +A(x, 'fillId') || 0, bd: +A(x, 'borderId') || 0, nf: +A(x, 'numFmtId') || 0,
        h: al ? A(al, 'horizontal') : null, w: al ? A(al, 'wrapText') === '1' : false };
    }) : [];
    return { fonts: fonts, fills: fills, xfs: xfs };
  }
  function colN(ref) { var m = String(ref).match(/^([A-Z]+)(\d+)$/), n = 0, i; if (!m) return null;
    for (i = 0; i < m[1].length; i++) n = n * 26 + (m[1].charCodeAt(i) - 64);
    return { c: n - 1, r: +m[2] }; }
  function colL(n) { var s = ''; n++; while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = (n - m - 1) / 26; } return s; }
  function fmtNum(v, nf) {
    if (nf === 164) return Math.round(v).toLocaleString('ko-KR');
    if (nf === 165) return (Math.round(v * 100) / 100).toLocaleString('ko-KR', { maximumFractionDigits: 2 });
    return String(v);
  }
  function parseSheet(xml) {
    var d = new DOMParser().parseFromString(xml, 'application/xml');
    var widths = [], cells = {}, heights = {}, maxR = 0, maxC = 0, merges = [], fz = [0, 0], tab = null;
    kids(d, 'col').forEach(function (c) { var a = +A(c, 'min'), b = +A(c, 'max'), w = +A(c, 'width');
      for (var i = a; i <= b; i++) widths[i - 1] = w; });
    var pane = d.getElementsByTagName('pane')[0];
    if (pane) fz = [+A(pane, 'xSplit') || 0, +A(pane, 'ySplit') || 0];
    var tc = d.getElementsByTagName('tabColor')[0]; if (tc) tab = argb(tc);
    kids(d, 'row').forEach(function (r) {
      var rn = +A(r, 'r'); if (A(r, 'ht')) heights[rn] = +A(r, 'ht');
      if (rn > maxR) maxR = rn;
      [].forEach.call(r.getElementsByTagName('c'), function (c) {
        var p = colN(A(c, 'r')); if (!p) return;
        var v = null, t = A(c, 't'), num = false;
        if (t === 'inlineStr') { var tt = c.getElementsByTagName('t')[0]; v = tt ? tt.textContent : ''; }
        else { var vv = c.getElementsByTagName('v')[0]; if (vv) { v = +vv.textContent; num = true; } }
        cells[p.r + ':' + p.c] = { v: v, num: num, s: +(A(c, 's') || 0) };
        if (p.c + 1 > maxC) maxC = p.c + 1;
      });
    });
    kids(d, 'mergeCell').forEach(function (m) {
      var ab = A(m, 'ref').split(':'), a = colN(ab[0]), b = colN(ab[1]);
      if (a && b) merges.push({ r0: a.r, c0: a.c, r1: b.r, c1: b.c });
    });
    if (widths.length > maxC) maxC = widths.length;
    return { widths: widths, cells: cells, heights: heights, maxR: maxR, maxC: maxC, merges: merges, fz: fz, tab: tab };
  }
  function pxW(w) { return Math.round((w || 8.43) * 7 + 5); }
  function pxH(h) { return Math.round((h || 16.5) * 4 / 3); }
  function gridHtml(P, sty) {
    var cover = {}, span = {};
    P.merges.forEach(function (m) {
      span[m.r0 + ':' + m.c0] = { rs: m.r1 - m.r0 + 1, cs: m.c1 - m.c0 + 1 };
      for (var r = m.r0; r <= m.r1; r++) for (var c = m.c0; c <= m.c1; c++) if (r !== m.r0 || c !== m.c0) cover[r + ':' + c] = 1;
    });
    var cw = [], i, left = [40], top = [22];
    for (i = 0; i < P.maxC; i++) { cw.push(pxW(P.widths[i])); left.push(left[i] + cw[i]); }
    for (i = 1; i <= P.maxR; i++) top.push(top[i - 1] + pxH(P.heights[i]));
    var h = '<table class="bmk-g" id="bmkGrid" style="width:' + left[P.maxC] + 'px"><colgroup><col style="width:40px">' +
      cw.map(function (w) { return '<col style="width:' + w + 'px">'; }).join('') + '</colgroup>';
    h += '<tr style="height:22px"><td class="ch rh cr"></td>';
    for (i = 0; i < P.maxC; i++) h += '<td class="ch">' + colL(i) + '</td>';
    h += '</tr>';
    for (var r = 1; r <= P.maxR; r++) {
      var rz = r <= P.fz[1];
      h += '<tr style="height:' + pxH(P.heights[r]) + 'px"><td class="rh"' + (rz ? ' style="top:' + top[r - 1] + 'px;z-index:4"' : '') + '>' + r + '</td>';
      for (var c = 0; c < P.maxC; c++) {
        var key = r + ':' + c; if (cover[key]) continue;
        var cel = P.cells[key], sp = span[key], cz = c < P.fz[0];
        var x = cel ? (sty.xfs[cel.s] || {}) : {}, css = [], cls = [];
        if (cel) {
          var fo = sty.fonts[x.f] || {}, fl = sty.fills[x.fl];
          if (fl) css.push('background:' + fl);
          if (fo.c && fo.c !== '#000000') css.push('color:' + fo.c);
          if (fo.b) css.push('font-weight:700');
          if (fo.sz && fo.sz !== 10) css.push('font-size:' + (fo.sz * 4 / 3).toFixed(1) + 'px');
          var ha = x.h || (cel.num ? 'right' : 'left');
          css.push('text-align:' + ha);
          if (x.bd) cls.push('bd');
          if (x.w) cls.push('wr'); else if (!cel.num && !sp && cel.v) cls.push('ov');   /* 값이 있는 글 칸만 옆으로 넘칩니다 — 엑셀처럼 */
        }
        if (rz || cz) {
          cls.push('fz');
          if (rz) css.push('top:' + top[r - 1] + 'px');
          if (cz) css.push('left:' + left[c] + 'px');
          if (!(cel && sty.fills[x.fl])) css.push('background:#fff');
          if (rz && cz && cls.indexOf('ov') < 0) css.push('z-index:2');
        }
        var txt = '';
        if (cel && cel.v !== null && cel.v !== '') txt = cel.num ? fmtNum(cel.v, x.nf) : E(cel.v);
        h += '<td data-r="' + colL(c) + r + '"' + (sp ? ' rowspan="' + sp.rs + '" colspan="' + sp.cs + '"' : '') +
          (cls.length ? ' class="' + cls.join(' ') + '"' : '') + (css.length ? ' style="' + css.join(';') + '"' : '') + '>' + txt + '</td>';
      }
      h += '</tr>';
    }
    return h + '</table>';
  }
  function bmkXlPaint() {
    var q = XS.o.sh[XS.i], P = parseSheet(q.x);
    var body = document.getElementById('bmkXlBody');
    var draw = '';
    if (q.도해) draw = '<div class="draw"><div style="font-size:13px;color:#4E5968;margin-bottom:8px">엑셀에서는 표 아래에 이 도해가 도형으로 앉습니다</div>' + q.도해 + '</div>';
    else if (q.그래프) draw = '<div class="note">📈 이 시트의 <b>그래프 그림</b>은 엑셀이 열 때 직접 그립니다 — 여기서는 표만 보여 드립니다. 숫자는 표와 같습니다.</div>';
    body.innerHTML = '<div class="bmk-gw" style="zoom:' + XS.z + '">' + gridHtml(P, XS.sty) + '</div>' + draw;
    body.scrollTop = 0; body.scrollLeft = 0;
    [].forEach.call(document.querySelectorAll('#bmkXlTabs button'), function (b, i) {
      b.classList.toggle('on', i === XS.i);
    });
    var sel = document.getElementById('bmkXlRef'), val = document.getElementById('bmkXlVal');
    if (sel) sel.textContent = 'A1';
    if (val) { var c0 = P.cells['1:0']; val.textContent = c0 && c0.v !== null ? String(c0.v) : ''; }
  }
  function bmkXlTab(i) { XS.i = i; bmkXlPaint(); }
  function bmkXlZoom(z) { XS.z = +z; bmkXlPaint(); }
  function bmkXlOpen(real) {
    if (!g.BA_XL || typeof g.BA_XL.build !== 'function') { if (typeof g.toast === 'function') g.toast('엑셀 만드는 자를 못 불렀습니다 — 새로고침해 주세요'); return; }
    var o;
    try { o = g.BA_XL.build({ real: !!real }); }
    catch (e) { if (typeof g.toast === 'function') g.toast('엑셀을 못 만들었습니다 — ' + ((e && e.message) || '까닭 모름')); return; }
    XS = { o: o, sty: parseSty(o.styles), i: 0, real: !!real, z: (g.innerWidth < 700 ? 0.7 : 0.9) };
    var size = 0; try { size = g.BA_XL._zip(o.files).size; } catch (e) {}
    var tabs = o.sh.map(function (q, i) {
      var P = q.x.match(/tabColor rgb="FF([0-9A-F]{6})"/);
      return '<button onclick="bmkXlTab(' + i + ')"' + (P ? ' style="border-bottom-color:#' + P[1] + '"' : '') + '>' + E(q.n) + '</button>';
    }).join('');
    ov('bmkXl', 'bmk-xl',
      '<div class="ovh"><h3>📊 엑셀 미리보기</h3><span class="meta">' + E(o.name) + ' · 시트 ' + o.sh.length + '장' +
      (size ? ' · ' + Math.round(size / 1024) + 'KB' : '') + ' · 받을 파일 그대로입니다</span>' +
      '<span class="r"><select aria-label="크게 작게" onchange="bmkXlZoom(this.value)">' +
      [0.6, 0.75, 0.9, 1].map(function (z) { return '<option value="' + z + '"' + (z === XS.z ? ' selected' : '') + '>' + Math.round(z * 100) + '%</option>'; }).join('') +
      (XS.z === 0.7 ? '<option value="0.7" selected>70%</option>' : '') +
      '</select><button class="bmk-b" onclick="bmkClose()">✕ 닫기</button></span></div>' +
      '<div class="fx"><span class="ref" id="bmkXlRef">A1</span><span class="fn">fx</span><span class="val" id="bmkXlVal"></span></div>' +
      '<div class="ovb" id="bmkXlBody"></div>' +
      '<div class="bmk-tabs" id="bmkXlTabs" role="tablist">' + tabs + '</div>' +
      '<div class="dlbar"><span class="t">이름 ' + (real ? '<b>실명</b>' : '<b>가림</b>(첫 글자 + ○○)') + ' · 금액 만원 · 빈 칸 = 안 적힘(모름)</span>' +
      '<span class="r">' + (real ? '' : '<button class="bmk-b" onclick="baXlGo(1)">실명으로 다시 보기</button>') +
      '<button class="bmk-b pri" id="bmkXlDl" onclick="bmkXlDown()">📥 이대로 엑셀 받기</button></span></div>');
    /* 칸을 누르면 위 칸에 주소·값 — 엑셀처럼 */
    document.getElementById('bmkXlBody').addEventListener('click', function (e) {
      var td = e.target.closest ? e.target.closest('td[data-r]') : null; if (!td) return;
      var prev = document.querySelector('#bmkGrid td.sel'); if (prev) prev.classList.remove('sel');
      td.classList.add('sel');
      document.getElementById('bmkXlRef').textContent = td.getAttribute('data-r');
      document.getElementById('bmkXlVal').textContent = td.textContent;
    });
    bmkXlPaint();
  }
  function bmkXlDown() {
    if (!XS) return;
    try {
      var o = g.BA_XL.make({ real: XS.real });
      if (typeof g.toast === 'function') g.toast('📊 ' + o.name + ' 을 내려받았습니다 (' + Math.round(o.size / 1024) + 'KB · 계약 전 ' + o.cols.B.length + ' · 후 ' + o.cols.A.length + ')');
    } catch (e) { if (typeof g.toast === 'function') g.toast('엑셀을 못 만들었습니다 — ' + ((e && e.message) || '까닭 모름')); }
  }

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && (document.getElementById('bmkOv') || document.getElementById('bmkXl'))) bmkClose(); });

  g.bmkTheme = bmkTheme; g.bmkThemeApply = bmkThemeApply; g.bmkThemeToggle = bmkThemeToggle;
  g.bmkCmpCard = bmkCmpCard; g.bmkCmpHtml = bmkCmpHtml; g.bmkCmpF = bmkCmpF; g.bmkCmpOpen = bmkCmpOpen; g.bmkClose = bmkClose;
  g.bmkXlOpen = bmkXlOpen; g.bmkXlTab = bmkXlTab; g.bmkXlZoom = bmkXlZoom; g.bmkXlDown = bmkXlDown;
  g.bmkData = bmkData;
  g.bmkAmt = amt; g.BMK_PL = PL;   /* 판 X832 — 전 · 후 좌우 판(ba-sig.js)이 금액 글 · 상태 이름을 이 한 곳에서 빌립니다 (5번) */

  bmkCssOn();
  bmkThemeApply();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bmkThemeApply);
})(window);

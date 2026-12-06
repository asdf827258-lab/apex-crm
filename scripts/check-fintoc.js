/* check-fintoc — 재무설계 계산기 「모든 메뉴 목차 · 토스 테마」 (이름에 toss 를 안 씁니다 — 토스페이먼츠와 부딪힘 · S09) — 재무설계 계산기가 「토스 테마 · 모든 메뉴 목차」 로 서나 (판 X706)

   사장님 말씀 (2026-12-03) 「하 진짜 끝까지 별론데, 그냥 아예 너가 재무설계 계산기 모든 메뉴를 목차로 토스테마로 따와,,
   전혀 신경쓰지말고 디자인을」. 판 X701(A · PB 대시보드 — 남색 · 금 · 아이보리, 위에 네 단계 띠)을 토스 옷으로 바꿨습니다.

   재는 것
     [1] 색 (정적) — finToss 블록이 finV2 뒤에 있다(뒤에 와야 이깁니다) · 값은 pb-theme.css :root.pb-toss 한 곳 · 두 계산기가 같은 옷 ·
         글자로 쓰는 토큰이 흰 바탕과 회색 바탕 모두 4.5 이상
     [2] 목차 (1440) — 메뉴가 왼쪽 숫자 옆 한 기둥(고정 · 화면 높이) · 칸이 전부 그 기둥 안에 보이고 44px 이상 ·
         본문이 기둥과 안 겹친다 · 지금 칸은 옅은 파랑 바탕 · 바탕 회색(#F2F4F6) · 카드 흰 바탕 둥근 24 · 영어 머리(card-tag) 없음
     [3] 폰 (390) — 메뉴 접기(tbm-shut)가 목차 모양 규칙에 지지 않는다(★ 처음 만들 때 실제로 졌습니다 — 접어도 열네 줄이 다 펴져 있었음) ·
         펴면 목록이 선다 · 옆으로 넘치지 않는다
     [4] 빈 계산기 — 메뉴 가림(fin-empty)도 목차 모양 규칙에 지지 않는다 (신입 길 · check-rookie 와 같은 자리)
     [5] 📽 내 발표 자료 (판 X727 · 「그 안에 내가 만든 발표덱은!?」) — 원본 트랙 덱이 목차 맨 위에 칸으로 다 서고(이름은 APEX_TRACK 한 곳) ·
         누르면 그 덱이 오늘 숫자 · 발표 모드로 열린다 · 네 단계 묶음은 그대로 넷
     [6] 📊 종합 대시보드 (판 X728 · 「대쉬보드도 조금더 보기쉽게」) — 읽는 차례 숫자 넷 → 3대 점검 → 돈의 흐름 → 도넛 ·
         빈 피드백 칸 · 겹치는 제목 안 세움 · 폰에서 3대 점검 한 줄에 하나
     [7] 🖥 한 화면 대시보드 (판 X731 · 「폰은 우선 어렵더라도 한 화면 대쉬보드로 만들자」) — 1440×900 · 1536×864 에서
         <b>안 내리고</b> 다 보인다(마지막 칸 아래 끝이 창 안) · 칸이 서로 안 겹친다 · 단추 줄이 결론 글자를 안 덮는다 ·
         3대 점검의 판정과 까닭(숫자)이 <b>안 잘린다</b> · 숫자 넷 → [3대 점검 · 돈의 흐름 · 건전성] → [도넛 둘] 차례
         ⚠ 견본(홍길동) 띠가 붙은 채로 잽니다 — 실제 고객은 그 띠가 없어 더 넉넉합니다.
   ⚠ 바깥을 한 번도 안 부릅니다. */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const FIN = fs.readFileSync(path.join(ROOT, 'app/finance.html'), 'utf8');

console.log('[1] 색 (정적)');
const v2 = FIN.indexOf('<style id="finV2">'), tz = FIN.indexOf('<style id="finToss">');
is(tz > 0, '토스 블록(finToss)이 있다');
is(tz > v2, '토스 블록이 A 틀(finV2) 뒤에 온다 — 앞에 오면 집니다');
const PB = fs.readFileSync(path.join(ROOT, 'app/재무설계/pb-theme.css'), 'utf8');
const NC = fs.readFileSync(path.join(ROOT, 'app/재무설계/계산기.html'), 'utf8');
const pt = PB.indexOf(':root.pb-toss{'), blk = pt > 0 ? PB.slice(pt, PB.indexOf('}', pt)) : '';
is(pt > 0, '토스 값은 pb-theme.css 의 :root.pb-toss 한 곳(5번)');
is(/<html[^>]*class="[^"]*\bpb-toss\b/.test(FIN) && /<html[^>]*class="[^"]*\bpb-toss\b/.test(NC), '두 계산기(옛 창 · 새 창)가 같은 토스 옷을 입는다(html class="pb-toss")');
const tok = n => { const m = blk.match(new RegExp('--pb-' + n + ':\\s*(#[0-9A-Fa-f]{6})')); return m ? m[1] : null; };
const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4));
  return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const GREY = lum('#F2F4F6');
['ink', 'ink2', 'sub', 'mute', 'navy', 'goldT', 'pos', 'warn', 'neg'].forEach(n => {
  const h = tok(n); const r = h ? 1.05 / (lum(h) + .05) : 0, g = h ? (GREY + .05) / (lum(h) + .05) : 0;
  is(h && r >= 4.5 && g >= 4.5, `글자 토큰 --pb-${n} ${h || '없음'} — 흰 바탕 ${r.toFixed(2)} · 회색 바탕 ${g.toFixed(2)} (둘 다 4.5 이상)`);
});
is(/--pb-ivory:\s*#F2F4F6/i.test(blk), '바탕은 토스 회색 #F2F4F6');
const fb = tz > 0 ? FIN.slice(tz, FIN.indexOf('</style>', tz)) : '';
is(!/--pb-[a-z0-9]+\s*:/.test(fb.replace(/var\(--pb-[a-z0-9]+\)/g, '')), '토스 블록이 색 값을 따로 정하지 않는다(값은 pb-theme.css)');

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 가 없습니다'); return done(); }
  const b = await chromium.launch(), errs = [];
  const open = async (vp, sample, init) => { const p = await b.newPage({ viewport: vp }); p.on('pageerror', e => errs.push(e.message));
    await p.route('**://**', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
    if (init) await p.addInitScript(init);
    await p.goto('file://' + path.join(ROOT, 'app/finance.html')); await p.waitForTimeout(800);
    if (sample) { await p.evaluate(() => finSample()); await p.waitForTimeout(500); } return p; };

  console.log('[2] 목차 (1440)');
  let p = await open({ width: 1440, height: 900 }, true);
  const d = await p.evaluate(() => {
    const tb = document.querySelector('.report-topbar'), r = tb.getBoundingClientRect(), cs = getComputedStyle(tb);
    /* 판 X748 — 함께 서는 칸(.fst-sub)은 접혀 있습니다(「페이지가 너무 많아서 함축시켜」). 판 X749 부터 보여 주기 단추(▶ N장 · 내 발표 자료)는
       접는 판 없이 메뉴 안에 섭니다(「발표덱을 없애고 메뉴에 녹여내줘」) — 그것까지 다 보여야 합니다 */
    const tabs = [].slice.call(tb.querySelectorAll('.report-tab:not(.fst-sub), .fst-act'));
    const out = tabs.filter(t => { const q = t.getBoundingClientRect(); return t.offsetParent === null || q.height < 44 || q.left < r.left - 1 || q.right > r.right + 1; })
      .map(t => (t.textContent || '').trim().slice(0, 10));
    const pane = document.querySelector('.tab-pane.on').getBoundingClientRect();
    const on = tb.querySelector('.report-tab.on'), card = document.querySelector('.tab-pane.on .card');
    const tag = document.querySelector('.tab-pane.on .card-tag');
    return { pos: cs.position, left: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height), n: tabs.length, out,
      paneL: Math.round(pane.left), onBg: on ? getComputedStyle(on).backgroundColor : '', bodyBg: getComputedStyle(document.body).backgroundColor,
      cardBg: card ? getComputedStyle(card).backgroundColor : '', cardR: card ? getComputedStyle(card).borderTopLeftRadius : '',
      tagShown: !!(tag && tag.offsetParent) };
  });
  is(d.pos === 'fixed' && d.left >= 280 && d.left <= 300 && d.h >= 890, `메뉴가 왼쪽 숫자 옆 한 기둥 — ${d.pos} · 왼쪽 ${d.left}px · 높이 ${d.h}px`);
  is(d.n >= 10 && d.out.length === 0, `메뉴 칸 ${d.n}개가 전부 기둥 안에 보이고 44px 이상` + (d.out.length ? ' — 어긋남: ' + d.out.join(', ') : ''));
  is(d.paneL >= d.left + d.w, `본문(${d.paneL}px)이 목차(${d.left + d.w}px까지)와 안 겹친다`);
  is(d.onBg === 'rgb(232, 243, 255)', `지금 칸은 옅은 파랑 — ${d.onBg}`);
  is(d.bodyBg === 'rgb(242, 244, 246)', `바탕 토스 회색 — ${d.bodyBg}`);
  is(d.cardBg === 'rgb(255, 255, 255)' && d.cardR === '24px', `카드 흰 바탕 · 둥근 24 — ${d.cardBg} · ${d.cardR}`);
  is(!d.tagShown, '카드 영어 머리(card-tag)가 안 보인다');
  await p.close();

  console.log('[3] 폰 (390)');
  p = await open({ width: 390, height: 844 }, true, () => { try { localStorage.setItem('apex_fin_tbm_v1', '1'); } catch (e) {} });
  const ph = await p.evaluate(() => ({ shut: document.body.classList.contains('tbm-shut'),
    g: getComputedStyle(document.querySelector('.top-tab-grid')).display, sw: document.documentElement.scrollWidth }));
  is(ph.shut && ph.g === 'none', `접힌 메뉴는 정말 접힌다 — tbm-shut ${ph.shut} · display ${ph.g}`);
  is(ph.sw <= 391, `옆으로 안 넘친다 — ${ph.sw}px`);
  await p.evaluate(() => tbmSet(false)); await p.waitForTimeout(200);
  const op = await p.evaluate(() => { const t = [].slice.call(document.querySelectorAll('.top-tab-grid .report-tab:not(.fst-sub)'));
    return { g: getComputedStyle(document.querySelector('.top-tab-grid')).display, vis: t.filter(x => x.offsetParent && x.getBoundingClientRect().height >= 44).length, n: t.length }; });
  is(op.g !== 'none' && op.vis === op.n && op.n >= 7, `펴면 목록이 선다 — ${op.vis}/${op.n}칸`);
  await p.close();

  console.log('[4] 빈 계산기');
  p = await open({ width: 1440, height: 900 }, false);
  const em = await p.evaluate(() => ({ e: document.body.classList.contains('fin-empty'), g: getComputedStyle(document.querySelector('.top-tab-grid')).display }));
  is(!em.e || em.g === 'none', `숫자가 없으면 메뉴를 가린다(신입 길) — fin-empty ${em.e} · display ${em.g}`);
  await p.close();

  console.log('[5] 📽 내 발표 자료 (판 X727 「그 안에 내가 만든 발표덱은!?」 → 판 X749 「발표덱을 없애고 메뉴에 녹여내줘」)');
  p = await open({ width: 1440, height: 900 }, true);
  const md = await p.evaluate(() => {
    const T = window.APEX_TRACK, want = T ? T.keys() : [], OF = window.APEX_TRACK_OF || {};
    const bs = [].slice.call(document.querySelectorAll('.report-topbar .top-tab-grid .fst-deck'));
    /* 그 트랙을 쓰는 칸(APEX_TRACK_OF → 머리 칸) 바로 밑에 섰나 — 위에 있는 가장 가까운 칸이 그 칸인가 · 표에 없는 트랙은 ₩연금 칸 밑 */
    const home = k => { for (const t in OF) if (OF[t] === k) return finHeadOf(t); for (const t in OF) if (OF[t] === 'w') return finHeadOf(t); return 'pension'; };
    const above = b => { let e = b.closest('.fst-pills'); e = e && e.previousElementSibling; while (e && !e.classList.contains('report-tab')) e = e.previousElementSibling; return e ? finTabKey(e) : ''; };
    const miss = bs.filter(b => above(b) !== home(b.getAttribute('data-tk'))).map(b => b.getAttribute('data-tk') + '→' + above(b));
    return { want: want.join(','), got: bs.map(b => b.getAttribute('data-tk')).sort().join(','), wantS: want.slice().sort().join(','),
      vis: bs.filter(b => b.offsetParent && b.getBoundingClientRect().height >= 44).length,
      names: bs.every(b => { const k = b.getAttribute('data-tk'), n = String(T.name[k]); return n.indexOf(b.querySelector('.fst-at').textContent) >= 0; }),
      miss, fold: document.querySelectorAll('.top-tab-grid details, .top-tab-grid .fst-pres, .top-tab-grid .fst-my').length, grps: document.querySelectorAll('.top-tab-grid .fst-grp').length };
  });
  is(md.want.length > 0 && md.got === md.wantS && md.vis === md.want.split(',').length && !md.fold, `원본 트랙 덱이 접는 판 없이 목차 안에 다 보인다 — ${md.got} (표 ${md.want})`);
  is(md.names, '칸 이름이 APEX_TRACK 한 곳의 이름 그대로(5번)');
  is(!md.miss.length, '★ 저마다 <b>그 트랙을 쓰는 칸 바로 밑</b>에 선다(APEX_TRACK_OF 한 곳 · 없는 트랙은 ₩연금 칸 밑)' + (md.miss.length ? ' — 어긋남: ' + md.miss.join(', ') : ''));
  is(md.grps === 4, `네 단계 묶음은 그대로 넷 — ${md.grps}`);
  await p.click('.fst-deck[data-tk="w"]'); await p.waitForTimeout(1200);
  const src = await p.evaluate(() => { const f = document.querySelector('#apexDeckModal iframe'); return f ? decodeURIComponent(f.getAttribute('src') || '') : ''; });
  is(/상담자료\/통합상담_APEX\.html\?/.test(src) && /[?&]track=w(&|$)/.test(src) && /[?&]present=1/.test(src) && /[?&]name=홍길동/.test(src),
    '누르면 그 덱이 오늘 숫자 · 발표 모드로 앱 안 창에 열린다 — ' + src.slice(0, 70));
  await p.close();

  console.log('[6] 📊 종합 대시보드 한 번에 읽히게 (판 X728 · 사장님 말씀 「재무설계 대쉬보드도 조금더 보기쉽게」)');
  const dbRead = () => {
    const R = s => { const e = document.querySelector(s); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
    const fb = document.getElementById('total-feedback'), fbc = fb && fb.closest('.card');
    const ttl = document.querySelector('#tab-dashboard > .sec-hd .sec-title');
    const g = [...document.querySelectorAll('#dash-factcheck .g3 > div')];
    const cut = g.map(d => [...d.children].slice(0, 3).filter(c => c.offsetParent && c.scrollHeight > c.clientHeight + 2).length).reduce((a, b) => a + b, 0);
    const say = document.querySelector('#tab-dashboard #fstBar .fst-say'); let sayR = null;
    if (say) { const rg = document.createRange(); rg.selectNodeContents(say); const rs = [...rg.getClientRects()]; if (rs.length) sayR = { r: Math.max(...rs.map(x => x.right)), t: Math.min(...rs.map(x => x.top)), b: Math.max(...rs.map(x => x.bottom)) }; }
    const act = R('#tab-dashboard > .sec-hd .dash-act');
    const cards = ['#dash-metrics', '#tab-dashboard > .card:has(#dash-factcheck)', '#tab-dashboard .card:has(#cf-stack)', '#tab-dashboard .card:has(#health-score-wrap)',
      '#tab-dashboard .card:has(#expense-donut-wrap)', '#tab-dashboard .card:has(#saving-donut-wrap)'].map(R);
    let over = 0; for (let i = 0; i < cards.length; i++) for (let j = i + 1; j < cards.length; j++) { const a = cards[i], c = cards[j]; if (a && c && a.l < c.r - 1 && c.l < a.r - 1 && a.t < c.b - 1 && c.t < a.b - 1) over++; }
    /* 판 X750 — 「종합 진단」 에서 3대 점검(생존 개월수 · 대출 부담 · 동시성)이 <b>한 번만</b> 서나 — 눈에 보이는 머리글을 셉니다 */
    const once = [...document.querySelectorAll('.tab-pane.on *')].filter(e => e.offsetParent && e.children.length === 0 && /생존 개월수/.test(e.textContent || '')).length;
    const full = !!(document.getElementById('factcheck-full') || {}).offsetParent;
    return { cards, over, cut, sayR, act, once, full, vh: innerHeight, docScroll: document.scrollingElement.scrollHeight - innerHeight,
      fbHidden: !fb || fb.innerHTML.trim() !== '' || !fbc.offsetParent, ttl: !!(ttl && ttl.offsetParent),
      cols: g.length ? new Set(g.map(d => Math.round(d.getBoundingClientRect().left))).size : 0, sw: document.documentElement.scrollWidth };
  };
  for (const w of [1440, 390]) {
    p = await open({ width: w, height: 900 }, true);
    const db = await p.evaluate(dbRead);
    const [kpi, fc, cf, , dn] = db.cards.map(c => c ? c.t : -1);
    /* 판 X750 — 「응 그렇게해」. 3대 점검은 함께 서는 팩트체크 쪽(할 일까지 적힌 판)에만 — 대시보드 쪽 요약 카드는 화면에서 접힙니다 */
    is(kpi >= 0 && kpi < cf && cf < dn && fc < 0, `${w} — 읽는 차례: 숫자 넷 → 돈의 흐름 → 도넛 · 대시보드 쪽 3대 점검 카드는 안 선다 (${[kpi, cf, dn].map(Math.round).join(' · ')} · 3대 ${fc < 0 ? '접힘' : Math.round(fc)})`);
    is(db.once === 1 && db.full, `${w} — ★ 「종합 진단」 한 화면에 3대 점검이 <b>한 번만</b> 선다(팩트체크 쪽) — 「생존 개월수」 ${db.once}번`);
    is(db.fbHidden, `${w} — 비어 있는 「종합 피드백」 칸을 안 세운다`);
    is(!db.ttl, `${w} — 위 띠와 같은 말을 하던 화면 제목을 또 안 적는다`);
    if (w < 500) { is(db.sw <= 391, `폰 — 옆으로 안 넘친다 ${db.sw}px`); }
    await p.close();
  }

  console.log('[7] 🖥 한 화면 대시보드 (판 X731 · 사장님 말씀 「폰은 우선 어렵더라도 한 화면 대쉬보드로 만들자」)');
  for (const [w, h] of [[1440, 900], [1536, 864]]) {
    p = await open({ width: w, height: h }, true);
    const db = await p.evaluate(dbRead);
    const bottom = Math.max(...db.cards.filter(Boolean).map(c => c.b));
    is(db.cards.filter((c, i) => i !== 1).every(Boolean), `${w}×${h} — 다섯 칸(숫자 넷 · 돈의 흐름 · 건전성 · 지출 · 저축)이 다 선다 (3대 점검은 팩트체크 쪽 · 판 X750)`);
    is(bottom <= h, `${w}×${h} — <b>안 내리고</b> 다 보인다 — 마지막 칸 아래 끝 ${Math.round(bottom)}px ≤ ${h}`);
    is(db.over === 0, `${w}×${h} — 칸끼리 안 겹친다 (${db.over})`);
    const [, fc, cf, hl, ex, sv] = db.cards;
    is(!fc && cf && hl && Math.abs(cf.t - hl.t) < 2 && cf.r <= hl.l && (hl.r - cf.l) > (hl.r - hl.l) * 1.8, `${w}×${h} — 돈의 흐름 · 건전성이 한 줄을 나눈다(왼쪽부터)`);
    is(ex && sv && Math.abs(ex.t - sv.t) < 2 && ex.t >= cf.b, `${w}×${h} — 도넛 둘이 그 아래 한 줄`);
    is(db.sayR && db.act && (db.sayR.r <= db.act.l || db.sayR.b <= db.act.t), `${w}×${h} — 단추 줄이 결론 글자를 안 덮는다` + (db.sayR && db.act ? ` (글자 끝 ${Math.round(db.sayR.r)} · 단추 시작 ${Math.round(db.act.l)})` : ''));
    await p.close();
  }

  is(errs.length === 0, '페이지 오류 0' + (errs.length ? ' — ' + errs.slice(0, 2).join(' / ') : ''));
  await b.close(); done();
})();
function done() { console.log(bad.length ? `\n✗ ${bad.length}가지 어긋남` : '\n✓ 토스 목차 그대로'); process.exit(bad.length ? 1 : 0); }

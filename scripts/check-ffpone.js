/* check-ffpone — 재무설계 계산기: 메뉴 하나 · 팩트파인딩 여섯 칸 · 맞는 상품이 펴져 있나 (판 X822)

   사장님 말씀 (2026-12-11)
     「메뉴가 이렇게 두개 나오는거 부터 너무 별로고 / 고객 팩트파인딩은 가족구성원 소득 /지출 / 대출 / 생활비 / 등 큰 틀로 구성해줘
       그걸 재무설계상담으로 적용될수 있도록 하고, 지금 보여주는 ppt나 이런게 전혀 와닿지가 않아서 도움이 안된다.」
     「전에 투자포트폴리오/부동산대출에는 맞는 상품들을 찾아줬는데 왜 그게 갑자기 다 안되는지」
   무엇이 그랬나
     ① 왼쪽 입력 기둥(접는 칸 열두 개)과 가운데 STEP 메뉴가 나란히 — 메뉴가 둘이었다.
     ② 대출 상품 6개 비교 · 코어 ETF · 위성 종목 · 절세 계좌가 판 X705 에서 「눌러서 펴기」 로 접혀 아무도 못 봤다.
   그래서 재는 것
     [1] 컴퓨터(1440×900) · 폰(390×844) — 옛 입력 기둥이 화면에 없다 · 메뉴의 팩트파인딩 묶음이 여섯 칸(이름 그대로 · 차례대로 · 판 X826 부터 맨 아래 「더 정확히」)
     [2] 옛 입력 칸이 하나도 안 사라졌다 — 모두 팩트파인딩 화면 안에 있고, 그 칸에 적으면 계산(finCore)이 따라온다
     [3] 가족 화면 — 오른쪽에 「아무 숫자도 만들지 않습니다」 (빈 계산기의 첫 화면은 판 X826 부터 「오늘 시장 · 상품」 · check-fqstart)
     [4] 자녀 나이 「8, 5」 → 자녀 수 2 · 막내 5 (잠김) · 지우면 둘 다 빈칸(근거 없는 값이 남지 않는다)
     [5] 대출 목록 — 주택담보 2억 3.5% 90 · 신용 1,000 6% 30 → 주택담보 잔액 20000 · 금리 3.5 · 총 부채 1000 · 월 원리금 120.
         월 상환을 모르는 건이 생기면 월 원리금 칸을 지어 채우지 않고 풀어 준다
     [6] 부동산·대출 — 맞는 대출 상품 카드가 펴져 있고(첫 화면 둘째 카드) · 집이 있으면 디딤돌은 「안 맞음」 ·
         나이를 모르면 청년 상품을 「맞는 상품」 이라 하지 않는다 · 희망 주택 가격을 모르면 어떤 것도 「맞는 상품」 이 아니다
     [7] 투자 포트폴리오 — 코어 ETF · 위성 종목 · 절세 계좌가 펴져 있고 상품 줄이 실제로 보인다
     [8] 메뉴에 보여 줄 자료(10장) 칸이 없다 · 새 계산기 · 쉬운 상담 창 단추가 안 보인다 (사장님이 만드신 「📽 내 발표 자료」 는 맨 아래 그대로)
   ★ 눈에 보이는 결과(보이나 · 값이 따라오나)로 잽니다. 이름으로 찾는 걸개는 맨 위 한 곳(8번).
   ⚠ 바깥을 한 번도 안 부릅니다. */
const path = require('path');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };

/* 걸개 — 여기 한 곳 */
const MENU = '.top-tab-grid .report-tab';
const FF_NAMES = ['가족', '소득', '고정 지출', '생활비', '대출 · 집', '저축 · 연금 · 자산'];
const OLD_INPUT = '.sidebar';
const IDS = ['s_name','s_age','s_gender','s_job','s_jobg','s_rage','s_itype','s_target','s_ret','s_nps','s_retire_pen','s_pen_now','s_pen_acc','s_realty','s_severance',
  's_sev_years','s_debt','s_gross','s_biz_rev','s_biz_cost','s_self','s_spouse','s_yellow','s_passive','s_other','s_housing','s_loan','s_food','s_telecom','s_transport',
  's_insurance','s_medical','s_edu','s_support','s_dining','s_shopping','s_travel','s_choice_etc','s_emerg','s_emerg_acc','s_pension','s_irp','s_isa','s_taxfree','s_general',
  'r_house_type','r_house_val','r_house_year','r_jeonse','r_monthly_rent','r_mortgage','r_mortgage_rate','r_region','r_buy_plan','r_target_val','d_pay','d_payy','d_waity',
  'd_tax_year','d_rate_now','d_rate_target','d_refund_rate','inh_total','inh_spouse','inh_children','inh_youngest','inh_gift','inh_cash','inh_gift_to','inh_memo','s_inf'];
const VIS = `function(e){ if(!e) return false; var r=e.getBoundingClientRect(); return !!e.offsetParent && r.width>0 && r.height>0; }`;

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { console.log('playwright 없음 — 건너뜀'); process.exit(0); }
  const b = await chromium.launch();
  const url = 'file://' + path.join(ROOT, 'app', 'finance.html');
  const open = async (w, h) => {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route('**://**', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());   /* 바깥을 막습니다 — 진짜 서버를 안 읽습니다 */
    await p.goto(url); await p.waitForTimeout(1600);
    p.errs = errs; return p;
  };
  const tab = (p, k) => p.evaluate(k => { switchTab(k, finStepBtn(k)); }, k).then(() => p.waitForTimeout(250));
  const setv = (p, id, v) => p.evaluate(([id, v]) => { var e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]);

  for (const [w, h, nm] of [[1440, 900, '컴퓨터'], [390, 844, '폰']]) {
    console.log(`[1] ${nm} ${w}×${h} — 메뉴 하나`);
    const p = await open(w, h);
    const r = await p.evaluate(([MENU, OLD, VIS]) => { const vis = eval('(' + VIS + ')');
      const sb = document.querySelector(OLD);
      const grp = [...document.querySelectorAll('.fst-more')].find(g => /팩트파인딩/.test((g.querySelector('.fst-more-go') || {}).textContent || ''));   /* 판 X826 — 여섯 칸은 맨 아래 「더 정확히」 묶음으로 내렸습니다(STEP 1 은 정보 먼저 · 6문항 · 맞춤 정리 — check-fqstart) */
      const names = [...(grp ? grp.querySelectorAll('.report-tab') : [])].map(b => (b.querySelector('.rt-title') || b).textContent.trim());
      return { sbVis: vis(sb), names, hd: grp ? grp.querySelector('.fst-more-go').textContent : '' }; }, [MENU, OLD_INPUT, VIS]);
    is(!r.sbVis, `옛 입력 기둥이 화면에 없다`);
    is(JSON.stringify(r.names) === JSON.stringify(FF_NAMES), `팩트파인딩 묶음 = 여섯 칸 차례대로 (지금: ${r.names.join(' · ')})`);
    is(/팩트파인딩/.test(r.hd), `그 묶음 문이 「더 정확히 — 팩트파인딩」`);
    if (w === 1440) {
      console.log('[3] 가족 화면 (빈 계산기의 첫 화면은 판 X826 부터 「오늘 시장 · 상품」 — check-fqstart)');
      await tab(p, 'pfam');
      const e = await p.evaluate(VIS => { const vis = eval('(' + VIS + ')'); const on = document.querySelector('.tab-pane.on');
        const side = on && on.querySelector('.ffp-side'); return { on: on && on.id, side: side ? side.innerText : '', name: vis(document.getElementById('s_name')) }; }, VIS);
      is(e.on === 'tab-pfam', `가족 화면이 열린다 (지금: ${e.on})`);
      is(e.name, `가족 화면에 고객명 칸이 보인다`);
      is(/아무 숫자도 만들지 않습니다/.test(e.side), `숫자가 모자라면 오른쪽에 「아무 숫자도 만들지 않습니다」`);

      console.log('[2] 옛 칸이 다 팩트파인딩 안에 · 적으면 계산이 따라온다');
      const lost = await p.evaluate(IDS => IDS.filter(id => { const e = document.getElementById(id); return !e || !e.closest('.ffp-pane'); }), IDS);
      is(!lost.length, `옛 입력 칸 ${IDS.length}개가 모두 팩트파인딩 화면 안 (빠진 것: ${lost.join(', ') || '없음'})`);
      await tab(p, 'pinc'); await setv(p, 's_gross', '6000');
      const inc = await p.evaluate(VIS => { const vis = eval('(' + VIS + ')'); return { v: vis(document.getElementById('s_gross')), i: finCore().income }; }, VIS);
      is(inc.v && inc.i === 500, `소득 화면 연 총급여 6000 → 들어오는 돈 500 (지금: ${inc.i})`);

      console.log('[4] 자녀 나이 → 자녀 수 · 막내');
      await tab(p, 'pfam'); await setv(p, 'ffp_kids', '8, 5');
      let k = await p.evaluate(() => ({ c: document.getElementById('inh_children').value, y: document.getElementById('inh_youngest').value, ro: document.getElementById('inh_children').readOnly }));
      is(k.c === '2' && k.y === '5' && k.ro, `「8, 5」 → 자녀 2 · 막내 5 · 잠김 (지금: ${k.c} · ${k.y} · ${k.ro})`);
      await setv(p, 'ffp_kids', '');
      k = await p.evaluate(() => ({ c: document.getElementById('inh_children').value, y: document.getElementById('inh_youngest').value, ro: document.getElementById('inh_children').readOnly }));
      is(k.c === '' && k.y === '' && !k.ro, `지우면 둘 다 빈칸 · 풀림 (지금: 「${k.c}」 · 「${k.y}」)`);

      console.log('[5] 대출 목록 → 옛 칸');
      await tab(p, 'ploan');
      await p.evaluate(() => { ffpLoanAdd(); ffpLoanAdd(); });
      const fill = async (i, f, v) => p.evaluate(([i, f, v]) => { ffpLoanEdit(i, f, v); }, [i, f, v]);
      await fill(0, 'k', '주택담보'); await fill(0, 'b', '20000'); await fill(0, 'r', '3.5'); await fill(0, 'p', '90');
      await fill(1, 'k', '신용'); await fill(1, 'b', '1000'); await fill(1, 'r', '6'); await fill(1, 'p', '30');
      let L = await p.evaluate(() => ['r_mortgage', 'r_mortgage_rate', 's_debt', 's_loan'].map(id => document.getElementById(id).value));
      is(L.join() === '20000,3.5,1000,120', `주택담보 20000 · 금리 3.5 · 총 부채 1000 · 월 원리금 120 (지금: ${L.join(' · ')})`);
      const rows = await p.evaluate(VIS => { const vis = eval('(' + VIS + ')'); return [...document.querySelectorAll('.ffp-lrow')].filter(vis).length; }, VIS);
      is(rows === 2, `대출 두 줄이 화면에 보인다 (지금: ${rows})`);
      await fill(1, 'p', '');
      L = await p.evaluate(() => { const e = document.getElementById('s_loan'); return [e.value, e.readOnly]; });
      is(L[0] === '' && !L[1], `월 상환을 모르는 건이 생기면 월 원리금 칸을 지어 채우지 않는다 (지금: 「${L[0]}」 · 잠김 ${L[1]})`);
      await p.evaluate(() => { ffpLoanDel(1); ffpLoanDel(0); });

      console.log('[6] 부동산·대출 — 맞는 대출 상품');
      await p.evaluate(() => { finSample(); document.getElementById('s_age').value = ''; document.getElementById('r_house_type').value = '자가(1주택)'; });
      await tab(p, 'realestate');
      const re = await p.evaluate(VIS => { const vis = eval('(' + VIS + ')');
        const cards = [...document.querySelectorAll('#realestate-content > .card')];
        const ix = cards.findIndex(c => c.querySelector('.loan-live-card'));
        const L = [...document.querySelectorAll('.loan-live-card')];
        const line = n => { const c = L.find(x => x.innerText.indexOf(n) >= 0); return c ? c.innerText.split('\n')[0] : ''; };
        return { ix, vis: L.filter(vis).length, did: line('디딤돌'), young: line('청년'), tv: document.getElementById('r_target_val').value }; }, VIS);
      is(re.ix === 1, `맞는 대출 상품 카드가 「한 장으로」 바로 밑 (지금: ${re.ix + 1}번째)`);
      is(re.vis >= 6, `대출 상품 여섯이 펴져 보인다 (지금: ${re.vis})`);
      is(/안 맞음/.test(re.did) && /무주택/.test(re.did), `집이 있으면 디딤돌은 「안 맞음 — 무주택」 (지금: ${re.did})`);
      is(!/맞는 상품/.test(re.young), `나이를 모르면 청년 상품을 「맞는 상품」 이라 하지 않는다 (지금: ${re.young})`);
      await setv(p, 'r_target_val', ''); await tab(p, 'realestate');
      const none = await p.evaluate(() => [...document.querySelectorAll('.loan-live-card')].filter(c => /맞는 상품/.test(c.innerText.split('\n')[0])).length);
      is(none === 0, `희망 주택 가격을 모르면 어떤 것도 「맞는 상품」 이 아니다 (지금: ${none})`);

      console.log('[7] 투자 포트폴리오 — 상품이 펴져 있나');
      await tab(p, 'invest');
      const iv = await p.evaluate(VIS => { const vis = eval('(' + VIS + ')');
        return ['core-assets', 'satellite-assets', 'tax-account-guide'].map(id => { const e = document.getElementById(id); return id + ':' + (vis(e) && e.getBoundingClientRect().height > 100 ? 'ok' : 'x'); }); }, VIS);
      is(iv.every(x => /ok$/.test(x)), `코어 ETF · 위성 종목 · 절세 계좌가 펴져 보인다 (${iv.join(' · ')})`);
    }
    console.log('[8] 보여 줄 자료 · 창 단추');
    const m = await p.evaluate(VIS => { const vis = eval('(' + VIS + ')'); const g = document.querySelector('.top-tab-grid');
      return { txt: g.innerText, btn: ['ncBtn', 'ezBtn', 'dkmBtn', 'sbmBtn'].filter(id => vis(document.getElementById(id))) }; }, VIS);
    is(!/보여 줄 자료/.test(m.txt), `메뉴에 보여 줄 자료(10장)가 없다`);
    is(!m.btn.length, `새 계산기 · 쉬운 상담 · 보여 줄 자료 · 입력 열기 단추가 안 보인다 (보이는 것: ${m.btn.join(', ') || '없음'})`);
    is(!p.errs.length, `스크립트 오류 0 (${p.errs.slice(0, 2).join(' / ')})`);
    await p.close();
  }
  await b.close();
  console.log(bad.length ? `\n✗ ${bad.length}가지 어긋남` : '\n✓ 메뉴 하나 · 팩트파인딩 여섯 칸 · 맞는 상품 펴짐');
  process.exit(bad.length ? 1 : 0);
})();

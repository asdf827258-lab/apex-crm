/* check-fqstart — 재무설계 계산기: 정보 먼저 → 질문 여섯 → 맞춤 정리 (판 X826)

   사장님 말씀 (2026-12-12)
     「처음부터 고객이 써야만 정보전달이 되니, 답답해, 처음에는 정보 전달 먼저 하고, 내 상황에 맞게 정리가 되었는데
       질문하는것들이 너무 많아.. 주식/부동산대출도 실시간으로 확인하고 연동했는데」
   무엇이 그랬나
     ① 빈 계산기는 「가족」 입력 화면으로 열렸다 — 적기 전에는 아무것도 안 보였다.
     ② 입력 칸이 일흔 개가 넘었다.
     ③ 계산기는 서버 창구(/api/market)를 한 번도 부르지 않았다. ETF 「오늘 등락률」 은 코드에 적힌 고정값이었다(지어낸 숫자).
     ④ 예시 고객(전세 · 6억 집 계획)으로 돌리니 「LTV 한도 0 · 실질 가능액 0」 아래 상품마다 「가능액 4억 6,566만」,
        소득 요건을 안 본 정책대출과 전세자금대출이 「맞는 상품」.
   그래서 재는 것 (눈에 보이는 결과로 — 걸개는 맨 위 한 곳)
     [1] 빈 계산기는 「오늘 시장 · 상품」 으로 열리고, 아무것도 안 적어도 서버에서 받은 금리 · 시세가 선다
     [2] 서버가 못 주면 숫자를 만들지 않는다 — 「못 받아 왔습니다」 · 투자 카드에 고정 등락률이 안 찍힌다
     [3] 서버는 화면을 열 때 한 번만 — 화면을 오가도 다시 안 부른다(7번)
     [4] 6문항 — 문항은 여섯 · 적으면 원래 칸에 들어가 계산(finCore)이 따라온다 · 나눠 적은 돈이 있으면 합계 칸은 잠긴다
     [5] 맞춤 정리 — 숫자는 finCore 그대로 · 먼저 고칠 곳이 차례로 선다
     [6] 대출 — 은행 주담대만 「맞는 상품」 · 보금자리/디딤돌 「조건 확인」 · 버팀목 「다른 용도」 · 청년/신생아 「안 맞음」 ·
         부동산·대출 화면의 LTV 한도가 0 이 아니고 실질 가능액이 은행 상품 가능액과 같다
     [7] 메뉴 STEP 1 은 셋(오늘 시장 · 상품 · 내 상황 6문항 · 맞춤 정리) · 팩트파인딩 여섯 칸은 「더 정확히」 묶음에 그대로
   ⚠ 바깥을 한 번도 안 부릅니다 — /api/market 은 이 자가 세운 가짜 창구(점검용 값)입니다. */
const path = require('path'), http = require('http'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };

/* 걸개 — 여기 한 곳 */
const STEP1 = ['오늘 시장 · 상품', '내 상황 6문항', '맞춤 정리'];
const FF = ['가족', '소득', '고정 지출', '생활비', '대출 · 집', '저축 · 연금 · 자산'];
const MENU = '.top-tab-grid .report-tab';
const TEST = { base: 7.77, quote: 12345, rate: 3.21 };   /* 점검용 값 — 진짜 시장 값이 아닙니다 */

let api = 'ok', hits = 0;
const srv = http.createServer((rq, rs) => {
  const u = new URL(rq.url, 'http://x');
  if (u.pathname === '/api/market') {
    hits++;
    if (api !== 'ok') { rs.writeHead(500); rs.end('{}'); return; }
    const k = u.searchParams.get('kind');
    const body = k === 'econ' ? { ok: true, econ: [{ id: 'base_rate', name: '한국은행 기준금리', unit: '%', value: TEST.base, time: '202612', diff: 0 }, { id: 'cd91', name: 'CD금리(91일)', unit: '%', value: 6.66, time: '20261211', diff: 0.01 }] }
      : k === 'index' ? { ok: true, indices: [{ name: '코스피', price: 9999.9, changeRate: 0.5 }] }
      : { ok: true, quotes: String(u.searchParams.get('codes') || '').split(',').map(c => ({ code: c, price: TEST.quote, changeRate: TEST.rate })) };
    rs.writeHead(200, { 'Content-Type': 'application/json' }); rs.end(JSON.stringify(body)); return;
  }
  const f = path.join(ROOT, decodeURIComponent(u.pathname));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end(); return; }
  const ext = path.extname(f);
  rs.writeHead(200, { 'Content-Type': ext === '.html' ? 'text/html; charset=utf-8' : ext === '.js' ? 'text/javascript; charset=utf-8' : 'application/octet-stream' });
  fs.createReadStream(f).pipe(rs);
});

(async () => {
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { console.log('playwright 없음 — 건너뜀'); process.exit(0); }
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch();
  const open = async () => {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route('**://**', r => r.request().url().startsWith(base) ? r.continue() : r.abort());   /* 바깥을 막습니다 */
    await p.goto(base + '/app/finance.html'); await p.waitForTimeout(2000);
    p.errs = errs; return p;
  };
  const tab = (p, k) => p.evaluate(k => { switchTab(k, finStepBtn(k)); }, k).then(() => p.waitForTimeout(350));
  const paneText = p => p.evaluate(() => { const o = document.querySelector('.tab-pane.on'); return o ? o.id + '|' + o.innerText : ''; });

  console.log('[1] 빈 계산기 — 정보 먼저');
  api = 'ok'; hits = 0;
  let p = await open();
  let t = await paneText(p);
  is(t.startsWith('tab-ptoday|'), `빈 계산기는 오늘 시장 · 상품으로 열린다 (지금: ${t.split('|')[0]})`);
  is(t.includes(String(TEST.base)) && t.includes('기준금리'), `아무것도 안 적어도 서버에서 받은 기준금리가 선다`);
  is(t.includes(TEST.quote.toLocaleString() + '원') && t.includes('+' + TEST.rate.toFixed(2) + '%'), `코어 ETF 에 받은 시세 · 등락률이 선다`);
  is(/보금자리론/.test(t) && /디딤돌대출/.test(t) && /상담 기준/.test(t), `대출 상품 표가 서고 금리는 「상담 기준」 이라고 밝힌다`);

  console.log('[3] 서버는 열 때 한 번');
  const h0 = hits;
  for (const k of ['pquick', 'pmine', 'ptoday', 'invest', 'ptoday']) await tab(p, k);
  is(h0 > 0 && h0 <= 3 && hits === h0, `화면을 다섯 번 오가도 다시 안 부른다 (처음 ${h0}번 · 지금 ${hits}번)`);
  await p.close();

  console.log('[2] 서버가 못 주면 숫자를 만들지 않는다');
  api = 'fail';
  p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.route('**://**', r => r.request().url().startsWith(base) ? r.continue() : r.abort());
  await p.goto(base + '/app/finance.html'); await p.evaluate(() => sessionStorage.clear()); await p.reload(); await p.waitForTimeout(2000);
  t = await paneText(p);
  is(/못 받아 왔습니다/.test(t) && /아무 숫자도 만들지 않습니다/.test(t), `「못 받아 왔습니다 — 아무 숫자도 만들지 않습니다」`);
  is(!t.includes(String(TEST.base)) && !/기준금리/.test(t.split('코어 ETF')[0]), `금리 칸에 숫자가 서지 않는다`);
  await tab(p, 'invest');
  const fake = await p.evaluate(() => { const o = document.getElementById('tab-invest'); return o ? (o.innerText.match(/[+-]\d+\.\d\d%/g) || []) : ['없음']; });
  is(fake.length === 0, `투자 포트폴리오에 고정 등락률(지어낸 값)이 안 찍힌다 (찍힌 것: ${fake.slice(0, 4).join(' ')})`);
  await p.close();

  console.log('[4] 6문항');
  api = 'ok';
  p = await open();
  await tab(p, 'pquick');
  const nq = await p.evaluate(() => document.querySelectorAll('#tab-pquick .fq-q').length);
  is(nq === 6, `문항은 여섯 (지금: ${nq})`);
  const typ = async (id, v) => { await p.fill(`[data-fq-in="${id}"]`, String(v)); await p.waitForTimeout(40); };
  const chip = async (id, v) => { await p.click(`[data-fq-set="${id}"][data-v="${v}"]`); await p.waitForTimeout(40); };
  await typ('s_name', '홍길동'); await typ('s_age', 38); await chip('s_gender', '남성'); await typ('s_rage', 60);
  await chip('inh_spouse', '있음'); await typ('ffp_kids', '7, 4');
  await typ('s_gross', 7000); await typ('s_spouse', 250); await typ('s_other', 0);
  await typ('s_fixed_sum', 353); await typ('s_choice_sum', 140); await typ('s_save_sum', 130);
  await typ('r_mortgage', 0); await typ('s_debt', 21500); await typ('s_loan', 103);
  await chip('r_house_type', '전세'); await chip('r_region', '경기'); await typ('r_target_val', 60000); await chip('r_buy_plan', '2~3년'); await typ('s_target', 350); await typ('s_nps', 130);
  let v = await p.evaluate(() => { const d = finCore(); return { inc: d.income, fixed: d.fixed, choice: d.choice, saving: d.saving, sur: d.surplus, kids: document.getElementById('inh_children').value, age: document.getElementById('s_age').value, done: fqDone() }; });
  is(v.age === '38' && v.kids === '2', `적은 값이 원래 칸에 들어간다 (나이 ${v.age} · 자녀 ${v.kids})`);
  is(v.inc === 833 && v.fixed === 456 && v.choice === 140 && v.saving === 130 && v.sur === 107, `계산이 따라온다 — 833 · 456 · 140 · 130 → 남는 돈 107 (지금 ${v.inc} · ${v.fixed} · ${v.choice} · ${v.saving} → ${v.sur})`);
  is(v.done === 6, `여섯 문항이 다 찼다고 센다 (지금 ${v.done})`);
  await p.evaluate(() => { const e = document.getElementById('s_dining'); e.value = '40'; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await tab(p, 'pquick');
  const warn = await p.evaluate(() => document.querySelector('#tab-pquick').innerText);
  is(/두 번 셉니다/.test(warn), `합계와 나눠 적은 칸이 같이 있으면 「두 번 셉니다」 라고 알린다`);
  await p.evaluate(() => { const e = document.getElementById('s_choice_sum'); e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await tab(p, 'pquick');
  const ro = await p.evaluate(() => { const q = document.querySelector('#tab-pquick'); return { box: /나눠 적은 합계/.test(q.innerText), inp: !!q.querySelector('[data-fq-in="s_choice_sum"]') }; });
  is(ro.box && !ro.inp, `나눠 적은 돈만 있으면 합계 칸은 「나눠 적은 합계」 로 잠긴다`);
  await p.evaluate(() => { ['s_dining'].forEach(id => { const e = document.getElementById(id); e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); }); const s = document.getElementById('s_choice_sum'); s.value = '140'; s.dispatchEvent(new Event('input', { bubbles: true })); render(); });

  console.log('[5] 맞춤 정리');
  await tab(p, 'pmine');
  t = await paneText(p);
  const m = t.split('|')[1] || '';
  is(/833만원/.test(m) && /107만원/.test(m), `우리 집 한 달 — finCore 숫자 그대로 (833 · 107)`);
  const fx = await p.evaluate(() => [...document.querySelectorAll('#tab-pmine .fq-fix')].map(x => x.innerText.split('\n')[0]));
  is(fx.length >= 1 && /은퇴 뒤 매달/.test(fx[0]), `먼저 고칠 곳이 차례로 선다 (첫째: ${fx[0] || '없음'})`);

  console.log('[6] 대출 상품 판정');
  const L = await p.evaluate(() => { const o = {}; [...document.querySelectorAll('#tab-pmine .fq-li .badge')].forEach(b => { const n = b.parentNode.textContent.replace(b.textContent, '').trim(); o[n] = b.textContent.trim(); }); return o; });
  is(L['은행 주택담보대출'] === '맞는 상품', `은행 주담대 「맞는 상품」 (지금: ${L['은행 주택담보대출']})`);
  is(L['보금자리론'] === '조건 확인' && L['디딤돌대출'] === '조건 확인', `보금자리 · 디딤돌은 소득 · 자산 요건을 몰라 「조건 확인」 (지금: ${L['보금자리론']} · ${L['디딤돌대출']})`);
  is(L['버팀목 전세자금대출'] === '다른 용도', `집을 사려는 고객에게 전세자금대출은 「다른 용도」 (지금: ${L['버팀목 전세자금대출']})`);
  is(L['청년전용 버팀목 전세대출'] === '안 맞음' && L['신생아특례대출'] === '안 맞음', `청년(38세) · 신생아(막내 4세) 「안 맞음」`);
  await tab(p, 'realestate');
  const re = await p.evaluate(() => { const g = t => { const x = [...document.querySelectorAll('#tab-realestate .mb')].find(e => (e.querySelector('.ml') || {}).textContent && e.querySelector('.ml').textContent.indexOf(t) === 0); return x ? +x.querySelector('.mv').textContent.replace(/[^\d]/g, '') : null; };
    const card = [...document.querySelectorAll('#tab-realestate .loan-live-card')].find(c => /은행 주택담보대출/.test(c.innerText)); const m = card && card.innerText.match(/가능액 ([\d,]+)만원/);
    return { ltv: g('LTV 한도'), real: g('실질 가능액'), bank: m ? +m[1].replace(/,/g, '') : null }; });
  is(re.ltv > 0, `살 집이 있으면 LTV 한도를 살 집으로 잰다 — 0 이 아니다 (지금: ${re.ltv})`);
  is(re.real === re.bank, `실질 가능액과 은행 상품 가능액이 같은 답 (지금: ${re.real} · ${re.bank})`);

  console.log('[7] 메뉴');
  const mn = await p.evaluate(MENU => { const nm = s => [...document.querySelectorAll(s)].map(b => (b.querySelector('.rt-title') || b).textContent.trim());
    const more = [...document.querySelectorAll('.fst-more')].find(g => /더 정확히/.test((g.querySelector('.fst-more-go') || {}).textContent || ''));
    return { s1: nm('[data-step="1"] .report-tab'), ff: more ? [...more.querySelectorAll('.report-tab')].map(b => (b.querySelector('.rt-title') || b).textContent.trim()) : [] }; }, MENU);
  is(JSON.stringify(mn.s1) === JSON.stringify(STEP1), `STEP 1 = ${STEP1.join(' · ')} (지금: ${mn.s1.join(' · ')})`);
  is(JSON.stringify(mn.ff) === JSON.stringify(FF), `팩트파인딩 여섯 칸은 「더 정확히」 에 그대로 (지금: ${mn.ff.join(' · ')})`);
  is(!p.errs.length, `스크립트 오류 없음 ${p.errs.slice(0, 2).join(' / ')}`);
  await b.close(); srv.close();
  console.log(bad.length ? `\n✗ ${bad.length}개 실패` : '\n✓ 정보 먼저 → 6문항 → 맞춤 정리 — 다 섭니다');
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

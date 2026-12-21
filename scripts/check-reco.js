/* 🧩 보장분석 → 상품 추천 (판 X985 · 사장님 말씀 2026-12-16
   「고객의 나이를 입력하면 상품 + 약관 발췌 + 타당한 이유까지 한번에 만들고, 고객의 보장분석을 넣으면, 상품 추천프로그램까지 만들어」
   → 「APEX 앱 안으로 옮겨서 한장비교 금액도 받게 해줘 그리고 가독성이 떨어져 고객들도 보기 쉽도록 이해하도록 해줘야만해」)

   지키는 것 — 눈에 보이는 결과로 잽니다 (8번)
     [1] 앱 안에서 열린다 — 상품전략기 틀의 「🧩 보험추천」 단추 → app/insight-reco.html, 그 쪽에서 「← 상품전략기」
     [2] 나이만 넣어도 빈칸마다 카드가 선다 — 상품 · 이유 · 약관 원문(쪽) · 여쭐 말
     [3] 보장분석 글을 넣으면 있는 것은 빼고 빈칸만 — 「유사암 제외」 는 넣고 유사암은 빼고, 뇌졸중은 「좁은 진단」, 실손을 알아본다
     [4] 💰 한장비교 금액이 들어온다 — 한장비교 주소에서 온 것만 · 주소에 이름 · 생년월일 칸이 없다 · ret 은 우리 앱
     [5] 고객 화면에는 금액이 한 줄도 없다 — 「고객 제시 불가」 회사 자료 (설계사 화면에는 「고객에게 보여 주지 마세요」)
     [6] 상품 자료는 상품전략기 seed 를 읽는다 — 베껴 둔 상품 표가 없다 (5번) · 한장비교 조건은 상품전략기 ocPlan 과 같은 답
     [7] 서버를 안 부른다 — 이 쪽이 부르는 것은 seed 한 쪽뿐 (7번)
     [8] 👨‍👩‍👧 가족 한 장 · 설계 전후 (판 X986) · [1] 의 「🛡 보장분석」 분류판 줄 (판 X967 · 열어 보는 것은 check-ctgroup ④)
     [9] 오늘 약속 옆 「🧩 보험추천」 (판 X972) — 나이를 모르면 짐작하지 않고 나이 칸부터
     [10] 카드는 「이 칸」 것만 — 묶음 값에 꼬리표 · 한 줄은 그 담보 · 가장의 암 진단비는 바닥(비갱신) + 경제활동기(갱신) 두 줄 (판 X1032)
   node scripts/check-reco.js                       */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const FILE = process.env.RECO_FILE || path.join(ROOT, 'app/insight-reco.html');
const H = fs.readFileSync(FILE, 'utf8');
const APP = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
const INS = fs.readFileSync(path.join(ROOT, 'app/insight/index.html'), 'utf8');
let bad = 0;
const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };
console.log('🧩 보장분석 → 상품 추천 (판 X985)');

console.log('\n[1] 앱 안에서 열린다');
is(/<button class="ff-back" onclick="openReco\(\)"[^>]*>🧩 보험추천<\/button>/.test(APP), '상품전략기 틀 아래 띠에 「🧩 보험추천」');
is(/var RECO_URL='insight-reco\.html';/.test(APP) && /function openReco\(q\)\{var f=\$\('insightFrame'\)/.test(APP), 'openReco 가 같은 틀(insightFrame)에서 연다 — 한장비교가 돌려보내는 주소가 그대로');
is(/<a class="bk" href="insight\/index\.html">← 상품전략기<\/a>/.test(H), '「← 상품전략기」 로 돌아간다');
/* 🧩 판 X967 — 「🛡 보장분석」 분류판에도 한 줄 (사장님 말씀 2026-12-16 「보장분석 분류판에 넣어줘」) · 메뉴 줄은 안 늘린다 */
{ const an = (APP.match(/\n an_hub:\{band:1[\s\S]*?\]\}\]\},/) || [''])[0], tab = (APP.match(/\{id:'reco',[^}]*\}/) || [''])[0];
  /* 판 X1099 — 사장님 말씀 (2026-12-21) 「도구에서 그거(보장분석 컨설팅 자료) 외에는 다 안 보이게 해, 이 안에서도 충분해」 —
     🧩 줄은 분류판에서 걷고 컨설팅 자료 안 오른쪽 메뉴(ba-work.js)로 옮겼습니다. 길이 끊기지 않았는지를 잽니다 */
  const BW = fs.readFileSync(path.join(__dirname, '..', 'app/ba-work.js'), 'utf8');
  is(!/\{id:'reco',d:'/.test(an) && /baParentGo\(\\'reco\\'\)/.test(BW), '「🧩 보험추천 · 가족 한 장」 은 보장분석 컨설팅 자료 안 오른쪽 메뉴에서 열린다 (분류판에는 컨설팅 자료 한 줄)');
  is(/hide:true/.test(tab) && /ak:'상품전략기 /.test(tab), '메뉴 줄은 늘리지 않는다(hide) · 문은 상품전략기와 같은 열쇠');
  is(/if\(tab==='reco'\)\{[^]*?openReco\('\?from='\+\(RECO_FROM\|\|'an'\)\);[^]*?osFullMode\('insight-mode'\)/.test(APP), "go('reco') 가 같은 틀(insightFrame)에서 연다 — 한장비교 금액이 그대로 들어온다");
  /* 🧩 판 X972 — 오늘 약속 옆 「🧩 보험추천」 (사장님 말씀 2026-12-16 「오늘 만날 분 옆 빈칸 버튼 만들어 보험추천 이렇게 이름 지으면」) */
  const appt = (APP.match(/function hmTossAppt\(\)\{[\s\S]*?\n\}/) || [''])[0];
  is(/onclick="hmRecoGo\(\)"[^>]*>🧩 보험추천<\/button>/.test(appt) && /osTabAllowed\('reco'\)/.test(appt), '오늘 약속 카드에 「🧩 보험추천」 — 문이 막힌 분께는 안 선다');
  is(/function hmRecoGo\(\)\{RECO_FROM='home';go\('reco'\);\}/.test(APP), '보험추천은 어디서 왔는지(home)만 넘긴다 — 이름 · 연락처 · 나이를 주소에 안 싣는다');
  is(/to = fr === 'home' \? 'home' : 'an_hub'[\s\S]{0,200}'← 보장분석'[\s\S]{0,300}parent\.go\(to\)/.test(H), '보장분석에서 왔으면 「← 보장분석」 으로 돌아간다'); }
is(/<meta name="robots" content="noindex,nofollow">/.test(H) && /<link rel="stylesheet" href="ui\.css">/.test(H), 'noindex · ui.css');

console.log('\n[6] 상품 표를 베껴 두지 않는다');
const js = (H.match(/<script>([\s\S]*?)<\/script>/) || ['', ''])[1];
is(/const SEED_URL = 'insight\/index\.html';/.test(js) && /<script id="seed" type="application\\\/json">/.test(js), 'seed 는 상품전략기(insight/index.html)에서 그때그때 읽는다');
is(!/"why_good"|"talk_flow"|"premium_example"/.test(H), '쪽 안에 상품 자료(JSON)를 붙여 두지 않았다');
/* 한장비교 조건 — 상품전략기 ocPlan 과 같은 답인가 (상품 전부) */
const seed = JSON.parse((INS.match(/<script id="seed" type="application\/json">([\s\S]*?)<\/script>/) || [])[1] || '{"products":[]}');
const insSrc = (INS.match(/function ocType\(p\) \{[\s\S]*?\n\}\nfunction ocPlan\(p\) \{[\s\S]*?\n\}\n/) || [''])[0];
is(!!insSrc, '상품전략기에 ocType · ocPlan 이 있다');
const ctx = { D: seed }; vm.createContext(ctx);
try { vm.runInContext(insSrc + ';this.insPlan=ocPlan;', ctx); } catch (e) { is(false, '상품전략기 ocPlan 을 못 돌렸다 — ' + e.message); }
const recoSrc = (js.match(/function coType\(c\) \{[^\n]*\n/) || [''])[0] + (js.match(/function ocPlan\(p\) \{[\s\S]*?\n  return \{ kind, ptype, term[^\n]*\n/) || [''])[0];
const ctx2 = { D: seed }; vm.createContext(ctx2);
try { vm.runInContext(recoSrc + ';this.recoPlan=p=>ocPlan({raw:p});', ctx2); } catch (e) { is(false, '이 쪽 ocPlan 을 못 돌렸다 — ' + e.message); }
let diff = [];
if (ctx.insPlan && ctx2.recoPlan) for (const p of seed.products) { const a = ctx.insPlan(p), b = ctx2.recoPlan(p);
  const ka = a ? a.kind + '|' + a.ptype + '|' + a.term : '', kb = b ? b.kind + '|' + b.ptype + '|' + b.term : '';
  if (ka !== kb) diff.push(p.id + ' ' + ka + ' ≠ ' + kb); }
is(ctx.insPlan && ctx2.recoPlan && !diff.length, `한장비교 조건(손보/생보 · 유형 · 기간)이 상품전략기와 같다 — ${seed.products.length}개 ${diff.length ? '· 어긋남 ' + diff.slice(0, 3).join(' / ') : ''}`);

console.log('\n[7] 서버를 안 부른다');
const fetches = js.match(/fetch\(/g) || [];
is(fetches.length === 1 && /fetch\(SEED_URL\)/.test(js), 'fetch 는 seed 한 번뿐');
is(!/supabase|setInterval\(/.test(js), '서버 부름 · 되풀이 없음');
is(!/localStorage\.setItem\([^)]*(lines|txt|pdf)/i.test(js), '보장분석 글 · PDF 는 저장하지 않는다');

/* ── 브라우저로 — 눈에 보이는 결과 ── */
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript' };
const srv = http.createServer((q, s) => { const u = decodeURIComponent(q.url.split('?')[0]);
  const f = u === '/insight-reco.html' ? FILE : path.join(ROOT, 'app', u);
  fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); s.end(b); }); });
srv.listen(0, async () => {
  const port = srv.address().port; let chromium;
  try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 없음'); srv.close(); process.exit(1); }
  const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const seen = [];
  /* 바깥은 막는다 — 우리 쪽과 가짜 한장비교만 (check-netblock) */
  await c.route('**://**', r => { const h = new URL(r.request().url()).hostname;
    if (h === 'localhost' || h === '127.0.0.1' || h === 'apex-hb-onecompare.netlify.app') return r.fallback(); return r.abort(); });
  await c.route('https://apex-hb-onecompare.netlify.app/**', r => { const u = new URL(r.request().url()); seen.push(u);
    r.fulfill({ contentType: 'text/html', body: `<script>window.opener.postMessage({type:'apexOcResult',rid:${JSON.stringify(u.searchParams.get('rid'))},pt:'시험 플랜',n:7,A:{mine:{co:'시험',t:43210,miss:0,rk:2},best:{co:'가나다',t:9870,miss:0,rk:1}}},${JSON.stringify(u.searchParams.get('ret') || '*')})</script>` }); });
  const p = await c.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  try {
    await p.goto(`http://localhost:${port}/insight-reco.html`); await p.waitForSelector('.card', { timeout: 20000 });
    console.log('\n[2] 나이만 넣어도 빈칸마다 카드');
    const cards = await p.$$eval('.card', a => a.map(x => ({ pn: x.querySelector('.pn').textContent, why: !!x.querySelector('.why b'), say: !!x.querySelector('.say'), q: x.querySelectorAll('.q .w').length, oc: !!x.querySelector('[data-oc]') })));
    is(cards.length >= 6, `카드 ${cards.length}장 (40세 남 가장 · 보장분석 없음)`);
    is(cards.every(x => x.why && x.say), '카드마다 「빈칸 · 이유」 와 「이렇게 여쭙니다」');
    is(cards.filter(x => x.q > 0).length >= cards.length - 1, '약관 원문 줄에 쪽 · 조항이 붙는다');
    is(/오튼튼/.test(cards[0].pn), '1순위 첫 칸(항암 · 방사선)은 팀 우선 — 흥국 오튼튼');

    console.log('\n[3] 보장분석 — 있는 것은 빼고');
    await p.click('#src [data-v=txt]');
    await p.fill('#txt', '홍길동 800101-1234567\n암진단비(유사암제외) 2,000만원 12,300원\n유사암진단비 400만원\n뇌졸중진단비 1,000만원\n질병수술비 30만원\n상해수술비 30만원\n질병입원의료비(실손) 5,000만원\n간병인사용일당 10만원');
    await p.click('#parse'); await p.waitForTimeout(200);
    const lines = await p.$$eval('#lines tr', a => a.map(x => x.cells[1].textContent));
    is(lines.some(t => /유사암제외/.test(t)) && !lines.some(t => /^유사암진단비/.test(t)), '「유사암 제외」 는 넣고 유사암은 뺀다');
    is(!lines.some(t => /상해수술/.test(t)) && !lines.join('').includes('1234567'), '상해수술은 빼고 · 주민번호는 안 보인다');
    is(lines.some(t => /뇌졸중/.test(t) && /좁은 진단/.test(t)), '뇌졸중은 「좁은 진단」');
    is(/실손\(실비\)이 보장분석에 있습니다/.test(await p.textContent('#silson')), '실손을 알아본다');
    const gap = await p.$$eval('.cv1', a => a.map(x => x.textContent.replace(/\s+/g, ' ')));
    is(gap.some(t => /암 진단비/.test(t) && /6,000만 빔/.test(t)), '암 진단비 8천 중 2천 있음 → 6,000만 빔');

    console.log('\n[4] 💰 한장비교 금액');
    await p.click('#ocAllGo'); await p.waitForFunction(() => /받은 \d+개 합계/.test(document.getElementById('ocAll').textContent), null, { timeout: 30000 });
    const u = seen[0];
    is(!!u && u.searchParams.get('from') === 'insight' && /^reco\|/.test(u.searchParams.get('rid')) && u.searchParams.get('ret') === `http://localhost:${port}`, '조건 · rid(reco|…) · ret(우리 앱 주소)를 싣는다');
    is(!!u && ![...u.searchParams.keys()].some(k => /name|birth|nm|rrn|cust/.test(k)) && !/홍길동|800101/.test(u.href), '주소에 이름 · 생년월일 · 주민번호가 없다');
    is(/월 43,210원/.test(await p.textContent('#cards')), '받은 금액이 카드에 선다');
    await p.evaluate(() => window.postMessage({ type: 'apexOcResult', rid: 'reco|x', A: { mine: { t: 1 } } }, '*'));
    await p.waitForTimeout(200);
    is(!(await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('apexRecoOc') || '{}')).includes('reco|x'))), '한장비교 주소가 아닌 곳에서 온 금액은 안 받는다');
    is(/고객에게 보여 주지 마세요/.test(await p.textContent('#ocAll')), '설계사 화면에 「고객에게 보여 주지 마세요」');

    console.log('\n[5] 고객과 함께 보기');
    await p.click('#vwC'); await p.waitForTimeout(200);
    const cv = await p.textContent('#cv');
    is(!/\d[\d,]*원/.test(cv.replace(/\d[\d,]*만원/g, '')) && !/한장비교|43,210/.test(cv), '고객 화면에 월 보험료 · 한장비교 금액이 없다');
    is(/지금 보장, 한눈에/.test(cv) && /비어 있는 칸, 이렇게 채워요/.test(cv) && /심사 결과와 약관에 따릅니다/.test(cv), '쉬운 말 두 덩어리 + 「심사 결과와 약관에 따릅니다」');
    const fs1 = await p.$eval('#cv .cc h3', e => parseFloat(getComputedStyle(e).fontSize));
    is(fs1 >= 22, `고객 카드 제목 ${fs1}px — 크게`);
    const tags = await p.$$eval('#cv .cc', a => a.map(x => [x.querySelector('.tag') && x.querySelector('.tag').textContent, x.querySelector('h3').textContent]));
    is(tags.length > 0 && tags.every(([t, h]) => t), '고객 카드마다 칸 이름(쉬운 말)');
    /* 판 X990 — 사장님 말씀 2026-12-16 「고객과 함께보기부터 짧고 간결하게」 — 손대기 전 PC 4,854px · 폰 7,229px */
    const cs = await p.evaluate(() => { const cv = document.getElementById('cv');
      const names = [...cv.querySelectorAll('.cc .pr')].map(e => e.textContent.trim());
      return { h: cv.getBoundingClientRect().height, chips: cv.querySelectorAll('.cchip').length, rows: APEX_RECO && APEX_RECO.rows ? APEX_RECO.rows().length : -1,
        sum: cv.querySelectorAll('.csum b').length, names, dup: names.length - new Set(names).size,
        bars: cv.querySelectorAll('.cw1').length, clamp: [...cv.querySelectorAll('.ccards .cc>.one')].every(e => e.scrollHeight <= e.clientHeight + 2 || /clamp|-webkit-box/.test(getComputedStyle(e).display)),
        more: cv.querySelectorAll('.cc details.cmore').length }; });
    is(cs.h <= 2200, `★★ 고객 보기가 짧다 — PC ${Math.round(cs.h)}px (2,200 아래 · 손대기 전 4,854)`);
    is(cs.sum === 3 && cs.bars === 0, '한 줄 셈(비어 있어요 · 조금 모자라요 · 충분해요) — 막대 여덟 줄 대신');
    is(cs.chips > 0 && (cs.rows < 0 || cs.chips === cs.rows), `칸마다 칩 하나 — ${cs.chips}칸`);
    is(cs.dup === 0 && cs.names.length > 0, `★ 같은 상품 카드가 두 번 안 선다 — 상품 ${cs.names.length}장 (여러 칸은 한 장에 칸 이름을 모음)`);
    is(cs.more > 0, '긴 설명(받는 때 · 안 나오는 때)은 접힌 칸에 — 지우지 않고 접었다');
    is(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)), '옆으로 밀리지 않는다 (1280)');
    await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(200);
    is(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)), '옆으로 밀리지 않는다 (폰 390)');
    const mh = await p.evaluate(() => document.getElementById('cv').getBoundingClientRect().height);
    is(mh <= 3200, `★★ 폰에서도 짧다 — ${Math.round(mh)}px (3,200 아래 · 손대기 전 7,229)`);

    console.log('\n[8] 👨‍👩‍👧 가족 한 장 · 설계 전후 (판 X986)');
    await p.setViewportSize({ width: 1280, height: 900 });
    const ls0 = await p.evaluate(() => Object.keys(localStorage).sort().join(','));
    await p.click('#vwF'); await p.waitForSelector('#fv .fm.big', { timeout: 5000 });
    const fam = async pre => { await p.click(`[data-fp=${pre}]`); await p.waitForTimeout(150); return p.evaluate(() => { const P = APEX_RECO.famPlan(), F = APEX_RECO.F;
      const gap = F.live + F.loan, E = P.men.find(x => x.m.role === 'earn'), cd = E.R.find(r => r.k === 'cdiag');
      return { b: Math.floor(cd.cur / gap), a: Math.floor(E.A.cdiag / gap), add: P.add, room: P.room, over: P.items.some(i => i.over),
        kidsHosp: P.men.filter(x => x.m.role === 'kid').every(x => { const r = x.R.find(y => y.k === 'hosp'); return r && (r.cur >= r.tgt || P.items.some(i => i.x === x && i.r === r && i.in)); }),
        kids: P.men.filter(x => x.m.role === 'kid').length, firstBig: document.querySelector('#fv .frow.two .fm').classList.contains('big') }; }); };
    const A = await fam('a'), Bf = await fam('b'), Cf = await fam('c');
    is(A.firstBig, '가장 칸이 부부 줄 맨 앞 · 굵게(가장을 먼저)');
    is([A, Bf, Cf].every(x => x.a >= 12 && x.a > x.b), `가장이 아프면 생활비 — 세 가족 모두 설계 후 1년 이상 (${[A, Bf, Cf].map(x => x.b + '→' + x.a + '개월').join(' · ')})`);
    is([A, Bf, Cf].every(x => x.add <= x.room + 1e-9 || x.over), '예산을 넘으면 「가장 먼저」 표시가 붙은 것뿐 — 나머지는 「다음에」');
    is(A.kids === 2 && Bf.kids === 1 && A.kidsHosp && Bf.kidsHosp, '자녀 입원비가 빠지지 않는다 — 아이마다');
    await p.click('[data-fp=a]'); await p.click('[data-ph=before]'); await p.waitForTimeout(100);
    is(!(await p.$$eval('#fv .fv b', a => a.length)), '「지금」 에서는 설계 후 숫자가 안 보인다');
    await p.click('[data-ph=after]'); await p.waitForTimeout(100);
    is((await p.$$eval('#fv .fv b', a => a.length)) > 5, '「설계 후」 에서 채워지는 칸이 보인다');
    await p.check('#fCust'); await p.waitForTimeout(100);
    const ft = await p.textContent('#fv');
    is(!/\d[\d,]*원/.test(ft) && !/상담 흐름|여쭙니다/.test(ft), '고객 앞에서 — 보험료(원) · 화법이 안 보인다');
    await p.uncheck('#fCust'); await p.waitForTimeout(100);
    await p.click('.fprep>summary'); await p.fill('[data-fm=live]', '310'); await p.dispatchEvent('[data-fm=live]', 'change');
    is((await p.evaluate(() => Object.keys(localStorage).sort().join(','))) === ls0, '가족 · 지금 보장은 저장하지 않는다(이 화면 기억에만)');
    is(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)), '가족 한 장 — 옆으로 밀리지 않는다 (1280)');
    await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(200);
    is(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)), '가족 한 장 — 옆으로 밀리지 않는다 (폰 390)');

    console.log('\n[9] 🧩 오늘 약속에서 — 나이부터 (판 X972)');
    await p.setViewportSize({ width: 390, height: 800 });
    await p.goto(`http://localhost:${port}/insight-reco.html?from=home`); await p.waitForTimeout(1200);
    is((await p.textContent('.bar a.bk')).trim() === '← 오늘', '「← 오늘」 로 돌아간다');
    is(await p.isVisible('#ageHint') && !(await p.$$('.card')).length, '나이를 모르면 추천을 세우지 않는다 — 40세로 짐작하지 않는다');
    await p.fill('#age', '42'); await p.waitForTimeout(300);
    is((await p.$$('.card')).length >= 6 && !(await p.isVisible('#ageHint')), '나이를 넣으면 빈칸마다 카드가 선다');
    is(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)), '폰 390 — 옆으로 밀리지 않는다');

    /* 판 X1032 — 사장님 말씀 2026-12-18 「애초에 우리가 만드려고 했던거 잘되니」 → 손으로 눌러 보니 카드가 거짓말: 
       항암 1억 칸에 「약물 5천 + 뇌 4천 + 심장 4천」 묶음 값 75,290원 · 항암 칸의 「고객에게 한 줄」 이 뇌·심장 글 · 암 진단비 8천을 간편 갱신형 하나로 */
    console.log('\n[10] 카드는 「이 칸」 것만 — 보험료 · 한 줄 · 암 진단비 두 줄 (판 X1032)');
    await p.setViewportSize({ width: 1280, height: 900 });
    await p.goto(`http://localhost:${port}/insight-reco.html`); await p.waitForSelector('.card', { timeout: 20000 });
    await p.fill('#age', '45'); await p.click('#sex button[data-v="M"]'); await p.waitForTimeout(400);
    const K = await p.$$eval('#cards .card', a => a.map(c => ({ g: c.querySelector('.g').textContent, pn: c.querySelector('.pn').textContent,
      pf: (c.querySelector('.pf') || { textContent: '' }).textContent, one: (c.querySelector('.p1') || { textContent: '' }).textContent })));
    const ct = K.find(x => /항암약물 · 방사선/.test(x.g));
    is(!!ct && /75,290원/.test(ct.pf) && /뇌혈관[^]*함께 든 값/.test(ct.pf), '★ 항암 칸의 묶음 값(75,290원)에는 「뇌혈관 · 심장까지 함께 든 값」 이 붙는다');
    is(!!ct && !/뇌혈관|허혈|심장/.test(ct.one.replace(/고객에게 한 줄/, '')), '★ 항암 칸의 「고객에게 한 줄」 에 뇌 · 심장 글이 안 선다');
    is(!!ct && /항암|약물|방사선/.test(ct.one), '항암 칸의 한 줄은 항암 · 방사선 이야기');
    /* 보이는 값 바로 앞 글(.src)에 그 칸의 담보 말이 있어야 한다 — 걸개는 화면 글 (8번) */
    const KW = [[/항암약물 · 방사선/, /항암|약물|방사선/], [/비급여 암/, /비급여|하이클래스|비통치/], [/암 진단비/, /암.{0,10}진단|진단.{0,6}암|일반\s*암|5회\s*암|치\.?단\.?비/],
      [/간병인/, /간병/], [/뇌혈관/, /뇌/], [/허혈성 심장/, /심장|허혈|심근/], [/순환계/, /순환계|순통치|순주치/], [/수술비/, /수술/]];
    const SRC = await p.$$eval('#cards .card', a => a.map(c => [c.querySelector('.g').textContent, (c.querySelector('.pf .src') || { textContent: '' }).textContent, /설계서로/.test((c.querySelector('.pf') || { textContent: '' }).textContent)]));
    const badSrc = SRC.filter(([g, src, none]) => { if (none) return false; const kw = KW.find(([n]) => n.test(g)); return !kw || !kw[1].test(src.split('→')[0]); });
    is(SRC.length > 0 && !badSrc.length, `보험료 예시는 그 칸 담보 글 바로 뒤의 값만 — ${SRC.filter(x => !x[2]).length}칸 · 나머지는 「설계서로」` + (badSrc.length ? ' — 어긋남: ' + badSrc.map(x => x[0] + ' ← ' + x[1]).join(' / ') : ''));
    const base = K.find(x => /평생 바닥/.test(x.g)), top = K.find(x => /경제활동기 \(갱신형\)/.test(x.g));
    is(!!base && !!top && /3,000만 비어/.test(await p.textContent('#cards')) && /5,000만 비어/.test(await p.textContent('#cards')), '★ 가장의 암 진단비 8천 → 평생 바닥 3천(100세 · 비갱신) + 경제활동기 5천(갱신형) 두 줄');
    const CP = await p.evaluate(() => { const R = APEX_RECO, g = R.recoGaps(); const b = g.find(r => r.part === 'base'), t = g.find(r => r.part === 'top');
      const pb = b && R.cands(b)[0], pt = t && R.cands(t)[0]; return { b: pb && pb.full, t: pt && pt.full }; });
    is(!!CP.b && !/갱신/.test(CP.b.replace(/비갱신/g, '')) && /진단/.test(CP.b), `바닥 칸은 비갱신 · 진단비 상품 — ${CP.b && CP.b.slice(0, 40)}`);
    is(!!CP.t && /갱신/.test(CP.t), `경제활동기 칸은 갱신형 — ${CP.t && CP.t.slice(0, 40)}`);
    const G2 = await p.evaluate(() => APEX_RECO.recoGaps().map(r => r.k));
    is(G2.filter(k => k === 'cdiag').length === 2 && (await p.evaluate(() => APEX_RECO.rows().filter(r => r.k === 'cdiag').length)) === 1, '셈(rows · 가족 한 장)은 한 칸 그대로 — 카드에서만 둘');
    const sm = await p.textContent('#sum');
    is(/평생 바닥[^\n]*3,000만/.test(sm) && /경제활동기 \(갱신형\)[^\n]*5,000만/.test(sm) && /함께 든 값/.test(sm), '설계 요약에도 두 줄 · 묶음 값 표시');
    const pts = await p.evaluate(() => { const R = APEX_RECO; const all = R.cands({ k: 'cdiag', tgt: 3000, cur: 0, gap: 3000, part: 'base' }).concat(R.cands({ k: 'ctreat', tgt: 10000, cur: 0, gap: 10000 }));
      return all.flatMap(q => q.pts.map(x => x[2])); });
    is(!pts.includes(23760) && !pts.includes(20480), '「(타사 암진단비 2천 20,480~23,760원)」 괄호 안 남의 값을 이 상품 값으로 안 읽는다');
    is(!errs.length, '스크립트 오류 없음' + (errs.length ? ' — ' + errs[0] : ''));
  } catch (e) { is(false, '브라우저 시험이 멈췄다 — ' + e.message); }
  await b.close(); srv.close();
  console.log(bad ? `\n✗ ${bad}개 어긋남` : '\n✓ 모두 통과'); process.exit(bad ? 1 : 0);
});

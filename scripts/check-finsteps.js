#!/usr/bin/env node
/* ══════════════════════════════════════════════════════════════════
   check-finsteps — 재무설계 계산기가 「목표 → 진단 → 처방 → 실행」 네 단계로 서나 (판 X704)
   사장님 말씀 2026-12-01 「재무설계 계산기 안에 모든 내용을 재배치해야 하는데,
   전체적으로 재구성하고 만들어줘」.

   보는 것 (app/finance.html)
     [1] 순서표(FIN_STEPS)가 한 벌이고, 네 단계가 목표 · 진단 · 처방 · 실행 순서인가
     [2] 메뉴 칸이 <b>하나도 빠짐없이</b> 표에 들어 있나 — 표에 없는 칸은 「그 밖」 으로
         밀려나 순서에서 사라집니다. 표에 적힌 칸은 정말 있나(탭이면 tab-… 판까지)
     [3] 왼쪽 「▶ 상담 순서」 가 <b>따로 순서를 적지 않나</b> — 같은 순서가 두 벌이면
         한쪽만 고쳐집니다 (5번 · 전에는 PAIN 여섯 줄 · steps 다섯 줄이 따로 있었습니다)
     [4] 왼쪽 입력 칸이 「나와 목표 → 돈의 흐름 → 지키기·자산」 세 묶음으로 서나
         · 칸(id)이 하나도 안 사라졌나 (자리만 옮겼습니다)
     [5] (브라우저) 메뉴가 네 묶음으로 그려지고 「그 밖」 이 없나 · 보고서 맨 위에
         「STEP · 다음」 띠가 서고 「다음」 을 누르면 정말 다음 칸이 열리나 ·
         쉬운 상담이 보낸 추천이 메뉴에 「추천 n」 으로 붙나
     [6] (판 X705 · 사장님 말씀 「안에서, 복잡하고 어려운 내용들을 쉽게, 좋은 기능들은 보기쉽고
         편리하게 다듬어봐」) 화면마다 💡 한 줄 결론이 서고 입력을 따라가나 · 칸이 비면
         「모름」 으로 말하나(지어내지 않기 · 1번) · 긴 화면에 목차가 서고 접힌 카드도 펴고 가나 ·
         어려운 말 풀이가 한 표(FIN_TERMS)뿐이고 <b>숫자를 안 적나</b>(2번) · 세금 말은 「요건」 을
         붙이나 · 누르면 풀이가 화면 안에 뜨나 · 깊은 표는 접혀 있나 · 가만히 두면 안 도나(끝없이
         다시 그리지 않기)
   ⚠ 바깥을 한 번도 안 부릅니다.
   ══════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = process.cwd(), F = path.join(ROOT, 'app', 'finance.html');
const s = fs.readFileSync(F, 'utf8');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };

console.log('[1] 순서표 한 벌 · 네 단계');
const decl = s.match(/var FIN_STEPS=\[/g) || [];
is(decl.length === 1, `FIN_STEPS 가 ${decl.length}벌`);
const ks = [...s.matchAll(/\{n:(\d),k:'([^']+)'/g)].map(m => m[1] + m[2]);
/* 판 X822 — 사장님 말씀 (2026-12-11) 「고객 팩트파인딩은 가족구성원 소득 /지출 / 대출 / 생활비 / 등 큰 틀로 … 재무설계상담으로」 → STEP 1 이 「팩트파인딩」 */
/* 판 X828 — 사장님 말씀 (2026-12-12) 「처음에는 정보 전달 먼저 … 질문하는것들이 너무 많아」 → STEP 1 은 「시작」(정보 먼저 · 6문항 · 맞춤 정리). 팩트파인딩 여섯 칸은 네 단계 밖 「더 정확히」(FIN_MORE) */
is(ks.join(' ') === '1시작 2진단 3처방 4실행', '단계 순서 — ' + ks.join(' → '));
const tblStart = s.indexOf('var FIN_STEPS=['), tblEnd = s.indexOf('\n];', tblStart);
const moreStart = s.indexOf('var FIN_MORE={'), moreEnd = s.indexOf('\n', s.indexOf(']};', moreStart));
const tbl = s.slice(tblStart, tblEnd) + (moreStart > 0 ? s.slice(moreStart, moreEnd) : '');   /* 판 X828 — 「더 정확히」 묶음도 표입니다 */
const tblKeys = [...tbl.matchAll(/\{key:'(\w+)'/g)].map(m => m[1]);

console.log('[2] 메뉴 칸이 빠짐없이 표에');
const gs = s.indexOf('<div class="top-tab-grid">'), ge = s.indexOf('<!-- 1. 종합 대시보드 -->', gs);
const grid = s.slice(gs, ge > 0 ? ge : gs + 20000);
const keyOf = o => { const m = /switchTab\('(\w+)'/.exec(o); return m ? m[1] : /goConsult/.test(o) ? 'consult' : /apexPickTrack/.test(o) ? 'deck' : ''; };
const menu = [...grid.matchAll(/<button class="report-tab[^"]*" onclick="([^"]+)"/g)].map(m => keyOf(m[1]));
is(menu.length >= 11, `메뉴 칸 ${menu.length}개를 찾았다 (판 X664 보험 · X723 발표 덱 한 칸을 시켜서 뺌) (0개면 이 자가 아무것도 못 보는 것입니다)`);
const miss = menu.filter(k => !tblKeys.includes(k));
is(miss.length === 0, '표에 없는 메뉴 칸 — ' + (miss.join(', ') || '없음'));
const ghost = tblKeys.filter(k => !menu.includes(k));
is(ghost.length === 0, '표에만 있고 메뉴에 없는 칸 — ' + (ghost.join(', ') || '없음'));
const noPane = tblKeys.filter(k => !['consult', 'deck'].includes(k) && !s.includes(`id="tab-${k}"`));
is(noPane.length === 0, '표의 칸마다 보고서 판(tab-…)이 있다' + (noPane.length ? ' — 없음: ' + noPane.join(', ') : ''));
console.log('[6] 쉽게 · 보기 쉽게 (정적)');
const td = s.match(/var FIN_TERMS=\{/g) || [];
is(td.length === 1, `어려운 말 풀이표(FIN_TERMS)가 ${td.length}벌`);
const tt = s.slice(s.indexOf('var FIN_TERMS={'), s.indexOf('};', s.indexOf('var FIN_TERMS={')));
const defs = [...tt.matchAll(/'([^']+)':'([^']+)'/g)];
is(defs.length >= 25, `풀이 ${defs.length}개 (25 이상)`);
const withNum = defs.filter(d => /\d/.test(d[2])).map(d => d[1]);
is(withNum.length === 0, '풀이에 숫자(한도 · 나이 · %)를 안 적었다 (2번)' + (withNum.length ? ' — ' + withNum.join(', ') : ''));
const taxy = defs.filter(d => /^(비과세|세액공제|상속공제|ISA)$/.test(d[1]) && !/요건/.test(d[2])).map(d => d[1]);
is(taxy.length === 0, '세금 말 풀이에 「요건」 을 붙였다' + (taxy.length ? ' — 빠짐: ' + taxy.join(', ') : ''));
const needSay = tblKeys.filter(k => !['guide', 'deck'].includes(k));
const noSay = needSay.filter(k => !new RegExp(`\\{key:'${k}'[^\\n]*\\n?\\s*say:function`).test(tbl));
is(noSay.length === 0, '처방 · 진단 · 실행 칸마다 한 줄 결론(say)이 있다' + (noSay.length ? ' — 없음: ' + noSay.join(', ') : ''));
for (const [k, id] of [['pension', 's_target'], ['edufund', 'inh_youngest'], ['realestate', 'r_mortgage']]) {
  const seg = tbl.slice(tbl.indexOf(`{key:'${k}'`), tbl.indexOf('}},', tbl.indexOf(`{key:'${k}'`)));
  is(seg.includes(`finKn('${id}')`) || seg.includes(`'${id}'`), `「${k}」 결론이 비었을 때(${id})를 먼저 묻는다 — 0 으로 말하지 않기`);
}
is(/class="card fold"[^>]*>[^]*?8대 지출 항목별 컨설팅/.test(s.slice(s.indexOf('8-PILLAR EXPENSE CONSULTING') - 200, s.indexOf('8-PILLAR EXPENSE CONSULTING') + 200)), '8대 지출 컨설팅(1,100px)은 접혀 있다');
is(/card\('STEP 2 · GAP','하루가 만드는 차이', s2, '', 1\)/.test(s), '달러 네 걸음 STEP 2~4 는 접혀 있다');
for (const fn of ['ezOpen', 'wkOpen']) is(new RegExp(`function ${fn}\\(`).test(s), `STEP 1 의 ${fn} 이 정말 있다`);

console.log('[3] 왼쪽 「상담 순서」 가 같은 표를 읽나');
is(!/\{ id:'pension',\s+tab:'pension'/.test(s), '상담 순서에 통증 목록(PAIN)을 따로 적지 않았다');
is(!/\{ tab:'factcheck', t:'팩트체크'/.test(s), '상담 순서에 진단 칸을 따로 적지 않았다');
is(/var PAIN = stepOf\(3\)\.tabs/.test(s) && /stepOf\(2\)\.tabs/.test(s) && /stepOf\(4\)\.tabs\[0\]/.test(s), 'PAIN · 진단 · 마무리가 FIN_STEPS 에서 온다');

console.log('[4] 왼쪽 입력 칸 세 묶음');
const grp = [...s.matchAll(/<div class="sb-grp"><b>(\d)<\/b>([^<]+)</g)].map(m => m[1] + m[2]);
/* 판 X664 — 사장님 말씀 「재무설계 계산기에서 보험은 전부 빼버려」. 셋째 묶음 「지키기」(보험 입력)를 빼고 「자산 · 남길 것」 */
is(grp.length === 3 && /나와 목표/.test(grp[0]) && /돈의 흐름/.test(grp[1]) && /자산 · 남길 것/.test(grp[2]) && !/지키기|보장/.test(grp[2]), '묶음 — ' + grp.join(' · '));
is(!/<!-- 보험 대시보드 설정 -->|id="ins_[a-z_]+"/.test(s), '보험 입력 칸(ins_*)이 돌아오지 않았다(판 X664)');
const order = ['<!-- 기본 정보 -->', '<!-- 은퇴/연금 설정 -->', '<!-- 소득 -->', '<!-- 필수 지출 -->', '<!-- 선택 지출 -->', '<!-- 저축/투자 -->', '<!-- 부동산 설정 -->', '<!-- 💵 달러보험 (통합) -->', '<!-- 상속·증여 설정 -->'];
const pos = order.map(m => s.indexOf(m));
is(pos.every(x => x > 0) && pos.every((x, i) => !i || x > pos[i - 1]), '입력 칸 아홉 묶음이 그 순서로 선다');
const gp = [...s.matchAll(/<div class="sb-grp">/g)].map(m => m.index);
is(gp.length === 3 && gp[0] < pos[0] && pos[1] < gp[1] && gp[1] < pos[2] && pos[5] < gp[2] && gp[2] < pos[6], '묶음 머리가 제 칸들 앞에 선다');
const sb = s.slice(s.indexOf('<div class="sidebar">'), s.indexOf('<!-- /sb-scroll -->'));
const ids = (sb.match(/ id="[\w-]+"/g) || []).length;
is(ids >= 65, `왼쪽 입력 칸 id ${ids}개 — 보험 열넷만 빼고 안 지웠다(65 이상 · 판 X664)`);

(async () => {
  console.log('[5] 브라우저 — 그려지고 · 이어지고 · 추천이 붙나');
  let chromium; try { ({ chromium } = require('playwright')); } catch (e) { is(false, 'playwright 가 없습니다'); return done(); }
  const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
  const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); });
  await new Promise(r => srv.listen(0, r));
  const b = await chromium.launch(); const errs = [];
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => errs.push(e.message));
  await p.route('**://**', r => /^https?:\/\/127\.0\.0\.1[:/]/.test(r.request().url()) ? r.continue() : r.abort());
  await p.goto(`http://127.0.0.1:${srv.address().port}/app/finance.html`); await p.waitForTimeout(1500);
  const m = await p.evaluate(() => ({ grp: document.querySelectorAll('.top-tab-grid .fst-grp').length, etc: document.querySelectorAll('.fst-etc').length,
    loose: [...document.querySelectorAll('.top-tab-grid .report-tab')].filter(x => !x.closest('.fst-grp') && !x.closest('.fst-more')).length,
    tabs: document.querySelectorAll('.top-tab-grid .report-tab').length, acts: document.querySelectorAll('.fst-s1 .fst-act').length, s1: document.querySelectorAll('.fst-s1 .report-tab').length }));
  is(m.grp === 4 && m.etc === 0 && m.loose === 0, `메뉴 네 묶음 · 「그 밖」 ${m.etc} · 묶음 밖 칸 ${m.loose}`);
  is(m.s1 === 3 && m.acts === 0, `STEP 1 에 정보 먼저 · 6문항 · 맞춤 정리 세 칸 — ${m.s1}칸 · 창 단추 ${m.acts}개 (판 X828)`);
  is(await p.evaluate(() => { const c = document.getElementById('finEmptyCard'); const f = c && c.querySelector('.fe-b button'); return !!f && /pquick/.test(f.getAttribute('onclick') || ''); }),
     '숫자가 비었을 때 서는 안내의 <b>첫 단추가 「✍️ 내 상황 6문항」</b>이다 (질문은 여섯만 · 판 X828)');
  /* 숫자가 비면 보고서가 일부러 안 섭니다(1번) — 견본을 넣고 걷습니다 */
  await p.evaluate(() => { window.confirm = () => true; finSample(); }); await p.waitForTimeout(800);
  await p.evaluate(() => finStepBtn(finStepTabs()[0].key).click()); await p.waitForTimeout(400);   /* 판 X822 — 첫 칸(가족)부터 */
  const seen = [];
  for (let i = 0; i < 20; i++) {
    const cur = await p.evaluate(() => { const on = document.querySelector('.top-tab-grid .report-tab.on'); const bar = document.getElementById('fstBar'); const pane = document.querySelector('.tab-pane.on');
      return { k: finTabKey(on), bar: !!bar && bar.parentNode === pane && bar.style.display !== 'none', nx: bar && bar.querySelector('.fst-nav.go') ? bar.querySelector('.fst-nav.go').getAttribute('data-go') : null }; });
    seen.push(cur.k + (cur.bar ? '' : '(띠 없음)'));
    if (!cur.nx || cur.nx === 'deck') break;
    await p.click('#fstBar .fst-nav.go'); await p.waitForTimeout(450);
    const now = await p.evaluate(() => finTabKey(document.querySelector('.top-tab-grid .report-tab.on')));
    if (now !== cur.nx) { seen.push(`✗ ${cur.nx} 를 눌렀는데 ${now}`); break; }
  }
  const want = await p.evaluate(() => finStepTabs().map(x => x.key).filter(k => k !== 'deck'));
  is(seen.join(' ') === want.join(' '), '「다음」 만 눌러 진단 → 처방 → 실행을 다 건넌다 — ' + seen.join(' → '));
  await p.evaluate(() => finStepRecommend(['edufund', 'pension', 'nope']));
  const r = await p.evaluate(() => [...document.querySelectorAll('.fst-badge')].map(x => finTabKey(x.parentNode) + '=' + x.textContent).sort().join(' '));
  is(r === 'edufund=추천 1 pension=추천 2', '추천이 메뉴에 붙고 없는 칸은 버린다 — ' + r);
  is(await p.evaluate(() => apexFlow.state().pain) === 'edufund', '추천 1 이 왼쪽 상담 순서의 「아픈 곳」 으로 간다');
  /* 판 X723 — 사장님 말씀 「발표덱이라고 하지말고, 안에 내용을 메뉴에다가 풀어줘」.
     「▶️ 발표 덱」 한 칸 대신 그 안의 재무 트랙이 STEP 4 「보여 줄 자료」 로 메뉴에 풀려 서나 · 누르면 그 트랙이 열리나 */
  console.log('[5-2] 보여 줄 자료 — 덱 안의 내용이 메뉴에 풀려 섰나 (판 X723)');
  const sh = await p.evaluate(() => {
    const want = window.APEX_FP ? APEX_FP.chapters().map(c => String(c.i)) : [];   /* 판 X673 — 재무설계 10장의 바로 가기 */
    const got = [...document.querySelectorAll('.fst-s4 .fst-trk')].map(b => b.getAttribute('data-i'));
    const menuTxt = [...document.querySelectorAll('.top-tab-grid, .report-top-head')].map(e => e.innerText).join(' ');
    return { want: want.join(','), got: got.join(','), label: !!document.querySelector('.fst-s4 .fst-show-k'), deckWord: /발표\s*덱/.test(menuTxt), pick: !!document.querySelector('[onclick*="apexPickTrack"]') };
  });
  /* ★ 판 X822 — 결정이 뒤집혔습니다. 사장님 말씀 (2026-12-11) 「지금 보여주는 ppt나 이런게 전혀 와닿지가 않아서 도움이 안된다」 → 메뉴에서 뺐습니다(장 · finShow 는 그대로) */
  is(sh.want.split(',').length >= 4 && sh.got === '' && !sh.label, `메뉴에 「보여 줄 자료」 10장 칸이 없다 (판 X822) — 남은 ${sh.got || '0'}`);
  is(!sh.deckWord && !sh.pick, '메뉴 · 위 띠에 「발표 덱」 이라는 말과 그 한 칸(apexPickTrack)이 없다');
  await p.evaluate(() => finShow(APEX_FP.chapters()[2].i)); await p.waitForTimeout(900);   /* 메뉴 칸은 없고 여는 자는 그대로 */
  const fr = await p.evaluate(() => { const f = document.querySelector('#apexDeckModal iframe'); return f ? decodeURIComponent(f.src) : ''; });
  const want3 = await p.evaluate(() => APEX_FP.chapters()[2].i);
  is(/재무설계\/계산기\.html\?/.test(fr) && new RegExp('[?&]show=' + want3 + '(&|$)').test(fr), '셋째 바로 가기를 누르면 그 장이 바로 열린다(새 계산기의 보여 주기 · 판 X732)');
  await p.evaluate(() => { if (typeof apexCloseModal === 'function') apexCloseModal(); });
  console.log('[6] 쉽게 · 보기 쉽게 (브라우저)');
  await p.evaluate(() => finStepBtn('dashboard').click()); await p.waitForTimeout(600);
  const say1 = await p.evaluate(() => { const x = document.querySelector('#fstBar .fst-say'); return x ? x.textContent : ''; });
  is(/모자라요|남아요/.test(say1) && /\d/.test(say1), '대시보드에 💡 한 줄 결론이 선다 — ' + say1.trim());
  await p.evaluate(() => { const e = document.getElementById('s_food'); e.value = String((+e.value || 0) + 200); e.dispatchEvent(new Event('input', { bubbles: true })); }); await p.waitForTimeout(900);
  const say2 = await p.evaluate(() => { const x = document.querySelector('#fstBar .fst-say'); return x ? x.textContent : ''; });
  is(say2 && say2 !== say1, '입력을 바꾸면 결론도 따라온다 — ' + say2.trim());
  await p.evaluate(() => finStepBtn('total').click()); await p.waitForTimeout(800);
  const toc = await p.evaluate(() => [...document.querySelectorAll('#fstBar .fst-chip')].map(x => x.textContent));
  is(toc.length >= 6, `긴 화면(종합 재무설계)에 목차 ${toc.length}칸`);
  const opened = await p.evaluate(async () => { const c = [...document.querySelectorAll('#fstBar .fst-chip')].find(x => /하루가/.test(x.textContent)); if (!c) return null;
    c.click(); await new Promise(r => setTimeout(r, 400)); const card = [...document.querySelectorAll('.tab-pane.on .card.fold')].find(x => /하루가/.test(x.textContent)); return card ? card.classList.contains('open') : null; });
  is(opened === true, '목차로 접힌 카드에 가면 펴고 간다');
  await p.evaluate(() => finStepBtn('pension').click()); await p.waitForTimeout(800);
  const tip = await p.evaluate(async () => { const a = [...document.querySelectorAll('.tab-pane.on abbr.fin-term')].find(x => x.offsetParent); if (!a) return null;
    a.scrollIntoView({ block: 'center' }); await new Promise(r => setTimeout(r, 200)); a.click(); await new Promise(r => setTimeout(r, 100));
    const t = document.getElementById('finTermTip'), r = t.getBoundingClientRect(); return { k: a.getAttribute('data-t'), show: getComputedStyle(t).display !== 'none', inView: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth, txt: t.textContent }; });
  is(!!tip && tip.show && tip.inView, '어려운 말을 누르면 풀이가 화면 안에 뜬다 — ' + (tip ? tip.txt : '(그은 말 없음)'));
  const emptySay = await p.evaluate(async () => { const e = document.getElementById('s_target'), old = e.value; e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 700)); const x = document.querySelector('#fstBar .fst-say'); const t = x ? x.textContent : '';
    e.value = old; e.dispatchEvent(new Event('input', { bubbles: true })); await new Promise(r => setTimeout(r, 500)); return t; });
  is(/비어 있어요/.test(emptySay) && !/만원이 비어요/.test(emptySay), '목표 생활비를 지우면 결론이 「비어 있어요」 라고 말한다 — 0 으로 셈하지 않는다 (1번) — ' + emptySay.trim());
  const before = await p.evaluate(() => { window.__m = 0; new MutationObserver(() => window.__m++).observe(document.querySelector('.main'), { childList: true, subtree: true, attributes: true }); return 0; });
  await p.waitForTimeout(1500);
  is(await p.evaluate(() => window.__m) === 0, '가만히 두면 화면이 안 바뀐다 (다시 그리기가 끝없이 돌지 않는다)');
  is(errs.length === 0, '안 터졌다' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close(); srv.close(); done();
})().catch(e => { console.error(e); process.exit(1); });
function done(){
  if (bad.length) { console.error(`\n✗ check-finsteps — 고칠 자리 ${bad.length}곳`); process.exit(1); }
  console.log('\n✓ check-finsteps — 계산기가 목표 → 진단 → 처방 → 실행 네 단계로 서고, 순서표는 한 벌입니다');
}

/* check-nohugame — 노후 월급 짓기 게임 → 맞는 길 · 핸들링 카드 · 재무설계 보고서 (판 X758)

   사장님 말씀 (2026-12-06) 「질문으로 파고 들어가면서, 결과를 딱 어떻게 핸들링 할지 찾는 게임처럼」 → 「둘 다 이어서」 →
   「디자인을 일치하게 해서 통일감을 줘 <b>노후게임 이게 주로</b> 되도록 … 재무설계보고서로 상담자료로 … 구체적인 답변을
   유도하기 보단 <b>큰 틀에서</b>」.

   재는 것 (이름이 아니라 <b>눈에 보이는 결과</b>로 — CLAUDE.md 8번)
     [1] 같은 옷 — 게임 · 상담덱 · 새 계산기 · 옛 계산기가 모두 토스 옷(pb-toss)이고, 값은 pb-theme.css 한 곳
     [2] 지어내지 않는다 — 게임 안에 % · 세율 · 비과세 요건 · 보증 이율 같은 외운 숫자가 없다(2번) · 보고서에 「요건 충족 시」 · 「심사 결과에 따릅니다」 ·
         인쇄에 tnum 없음(4-1번) · 「모르겠어요」 는 「없어요」 와 다르게 그려진다(1번) · 「아직 모르겠어요」 를 고르면 금액이 어디에도 안 선다
     [3] 큰 틀 — 숫자를 적는 칸(input) 0 · 마음 지도 여섯 칸을 다 누르면 맞는 길이 선다
     [4] 같은 답 = 같은 길 — 지붕 다섯 칸 조합마다 길이 정해진 차례로 나온다(기초 → 받침 → 3층 → 정리 → 금액)
     [5] 핸들링 카드는 설계사 화면에만 — 고객 결과 · 보고서 · 카톡 글 · 인쇄에 안 나온다
     [6] 카톡 코드 왕복 — 보낸 글을 붙여 넣으면 같은 길 · 모르는 값은 버린다
     [7] 이어 가기 — 「숫자로 이어 보기」 를 누르면 새 계산기에 목표 · 은퇴 나이 · 걱정 · 점수가 그대로 서고, 10장(상담덱)도 그 값으로 선다
     [8] 문 — 새 계산기 1단계 맨 위에서 게임이 열린다(앱 메뉴의 첫 화면이 새 계산기 · 옛 계산기 위 띠는 신입 단추 열둘 때문에 안 늘림)
   ⚠ 바깥을 한 번도 안 부릅니다(file:// 만). */
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..');
const bad = [];
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad.push(m); };
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const NG = rd('app/재무설계/노후게임.html'), DK = rd('app/재무설계/상담덱.html'), NC = rd('app/재무설계/계산기.html'), FIN = rd('app/finance.html'), PB = rd('app/재무설계/pb-theme.css');

console.log('[1] 같은 옷 (정적)');
const toss = h => /<html[^>]*class="[^"]*\bpb-toss\b/.test(h);
/* 판 X831 — 사장님 말씀 (2026-12-12) 「전보다 디자인도 너무 허접해」 → 고르신 것 「디자인만 되돌리기」.
   옛 계산기(finance.html)만 토스 옷을 벗고 12-03 의 PB 옷(남색 · 금색)으로 돌아갔습니다. 나머지 셋은 그대로 토스입니다 */
is(toss(NG) && toss(DK) && toss(NC), '게임 · 상담덱 · 새 계산기가 모두 html class="pb-toss"');
is(!toss(FIN), '옛 계산기(finance.html)는 토스 옷을 벗었다 — 12-03 PB 옷(판 X831)');
is(/href="pb-theme\.css"/.test(NG) && PB.includes(':root.pb-toss{'), '게임 색은 pb-theme.css 의 토스 값 한 곳을 가리킨다(5번)');
is(!/prefers-color-scheme:\s*dark|data-theme="dark"/.test(NG), '밝은 화면 고정 — 어두운 옷 갈래가 없다');

console.log('[2] 외운 숫자 · 인쇄 (정적)');
const SCRIPT = NG.slice(NG.indexOf("<script>\n'use strict'"));
const bodyTxt = SCRIPT.replace(/\/\*[\s\S]*?\*\//g, '');
is(!/\d\s*%/.test(bodyTxt), '게임 글에 퍼센트(세율 · 수익률 · 보증 이율) 숫자가 없다');
is(!/비과세|단리|15\.4|세율|공제율/.test(bodyTxt), '비과세 · 단리 · 세율 같은 결론 · 외운 숫자 낱말이 없다(2번)');
is(/요건 충족 시/.test(bodyTxt) && /심사 결과에 따릅니다/.test(bodyTxt), '보고서에 「요건 충족 시」 · 「심사 결과에 따릅니다」');
const css = NG.slice(NG.indexOf('<style>'), NG.indexOf('</style>'));
is(!/tabular-nums|"tnum"/.test(css.replace(/@media screen\{[^}]*\{[^}]*\}\s*\}/g, '')), '숫자 폭 맞춤(tnum)은 @media screen 안에만(4-1번)');
is(!/<input\b/.test(NG), '[3] 숫자를 적는 칸이 없다 — 고르기만(큰 틀)');

(async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const errs = [];
  const open = async (url, vp) => { const p = await b.newPage({ viewport: vp || { width: 420, height: 880 } }); p.on('pageerror', e => errs.push(url.split('/').pop().slice(0, 40) + ': ' + e.message));
    await p.route('**://**', r => /^file:/.test(r.request().url()) ? r.continue() : r.abort()); await p.goto(url); await p.waitForTimeout(500); return p; };
  const G = 'file://' + path.join(ROOT, 'app/재무설계/노후게임.html');
  const scr = p => p.evaluate(() => document.getElementById('screen').innerText.replace(/\s+/g, ' '));
  /* 끝까지 한 판 — 지붕 다섯 칸(nps ret pen emerg ill) · 막는 것 · 정하는 법 */
  async function play(p, o){
    await p.click('#primary');
    await p.click(`[data-set=worry][data-v=${o.worry || 'kids'}]`); await p.click('#primary');
    await p.click(`[data-set=scene][data-v=${o.scene || 'kids'}]`); await p.click('#primary');
    await p.click(`[data-set=goal][data-v="${o.goal === null ? '' : (o.goal || 250)}"]`); await p.click(`[data-set=rage][data-v="${o.rage || 60}"]`); await p.click('#primary');
    await p.click('[data-quiz=q1][data-v="0"]'); await p.click('#primary');
    const R = o.roof || 'yyyyy'; const K = ['nps', 'ret', 'pen', 'emerg', 'ill'];
    for (let i = 0; i < 5; i++) await p.click(`[data-roof=${K[i]}][data-v=${R[i]}]`);
    if (o.score) await p.click(`[data-set=score][data-v="${o.score}"]`);
    await p.click('#primary'); await p.click('[data-quiz=q2][data-v="1"]'); await p.click('#primary');
    await p.click(`[data-set=block][data-v=${o.block || 'tight'}]`); await p.click('#primary');
    await p.click(`[data-set=decide][data-v=${o.decide || 'couple'}]`); await p.click('#primary');
  }

  console.log('[3] 큰 틀 — 여섯 칸을 다 누르면 길이 선다');
  const p = await open(G);
  const dis0 = await p.evaluate(() => { document.getElementById('primary').click(); return document.getElementById('primary').disabled; });
  is(dis0 === true, '고르기 전에는 「다음」 이 안 눌린다(빈 답으로 넘어가지 않음)');
  await p.goto(G); await p.waitForTimeout(300);
  await play(p, { roof: 'yynyy', score: 4 });
  const r1 = await scr(p);
  is(/다 열렸어요/.test(r1) && /「자녀에게 짐 되지 않는 월\s?250만원」/.test(r1), '마음 지도 6/6 · 고른 장면 + 고른 한 달로 맞는 길 제목이 선다 → ' + (r1.match(/「[^」]+」/) || [''])[0]);
  is(/3층을 올리는 집/.test(r1), '3층만 비면 「3층을 올리는 집」');

  console.log('[4] 같은 답 = 같은 길 (차례: 기초 → 받침 → 3층 → 정리 → 금액)');
  const T = await p.evaluate(() => { const N = NOHU, mk = (f, block) => ({ roof: { nps: f[0], ret: f[1], pen: f[2], emerg: f[3], ill: f[4] }, block });
    return { firm: N.typeOf(mk('yyyyy', 'tight')), tidy: N.typeOf(mk('yyyyy', 'mixed')), third: N.typeOf(mk('yynyy', 'mixed')), leakE: N.typeOf(mk('yyyny', 'tight')),
      leakI: N.typeOf(mk('yyyyu', 'tight')), baseN: N.typeOf(mk('uyyyy', 'tight')), base3: N.typeOf(mk('yuuuy', 'tight')), baseNo: N.typeOf(mk('nyyyy', 'tight')), leakVs3: N.typeOf(mk('yynny', 'tight')) }; });
  is(T.firm === 'firm' && T.tidy === 'tidy' && T.third === 'third', '다 있으면 금액 · 섞여 있으면 정리 · 3층이 비면 3층(정리보다 먼저) ' + JSON.stringify([T.firm, T.tidy, T.third]));
  is(T.leakE === 'leak' && T.leakI === 'leak' && T.leakVs3 === 'leak', '비상금 · 큰 병 보장이 없거나 모르면 받침부터(3층보다 먼저)');
  is(T.baseN === 'base' && T.base3 === 'base' && T.baseNo === 'base', '1층(국민연금)을 모르거나 없거나 · 모름이 셋이면 기초부터(제일 먼저)');

  console.log('[2] 「모르겠어요」 ≠ 「없어요」 · 모르는 금액은 안 선다');
  const svg = await p.evaluate(() => { const t = [...document.querySelectorAll('.house svg text')].map(x => x.textContent); return t.join('|'); });
  is(/3층 개인연금 · 없어요/.test(svg) && /1층 국민연금 · 있어요/.test(svg), '집 그림에 층마다 있어요 · 없어요가 글자로 선다');
  const p2 = await open(G); await play(p2, { roof: 'yuyyy', goal: null });
  const r2 = await scr(p2), svg2 = await p2.evaluate(() => [...document.querySelectorAll('.house svg text')].map(x => x.textContent).join('|'));
  const d2 = await p2.evaluate(() => { const u = [...document.querySelectorAll('.house svg rect')][1], n = 0; return { f: u.getAttribute('fill'), dash: u.getAttribute('stroke-dasharray') }; });
  is(/2층 퇴직연금 · 모르겠어요/.test(svg2) && d2.f !== '#FFFFFF' && d2.dash === '3 3', '「모르겠어요」 는 회색 점선 · 「없어요」(흰 바탕 · 빨간 점선)와 다르게 그린다(1번)');
  is(!/만원/.test(r2) && /「[^」]*노후」/.test(r2) && /한 달 목표 \?/.test(svg2), '「아직 모르겠어요」 면 금액이 어디에도 안 서고 제목은 「… 노후」');
  const cu2 = await p2.evaluate(() => NOHU.calcUrl());
  is(!/goal=/.test(cu2) && /rage=60/.test(cu2), '모르는 한 달은 계산기로도 안 넘긴다 → ' + cu2);
  await p2.click('#primary');
  const rp2 = await scr(p2);
  is(/아직 정하지 않음/.test(rp2) && /요건 충족 시/.test(rp2) && /심사 결과에 따릅니다/.test(rp2), '보고서: 모르는 것은 「아직 정하지 않음」 · 조건부 말 둘');

  console.log('[5] 핸들링 카드는 설계사 화면에만');
  const HD = /진짜 이유|나올 말|핸들링|보여 줄 장/;
  is(!HD.test(r1), '고객 결과 화면에 핸들링 글이 없다');
  await p.click('#primary'); const rp1 = await scr(p);
  is(/재무설계 보고서/.test(rp1) && /① 고객님이 하신 말/.test(rp1) && /④ 다음 만남에 가져오시면 좋은 것/.test(rp1) && !HD.test(rp1), '보고서(넷째 칸까지)에 핸들링 글이 없다');
  is(/고객님/.test(rp1) && !/홍길동/.test(rp1), '보고서에 이름을 적지 않는다(고객님 · 3번)');
  const share = await p.evaluate(() => NOHU.shareText());
  is(/#APEX6:/.test(share) && !HD.test(share) && !/자존감|안정이 동기/.test(share), '카톡 글에 코드는 있고 핸들링은 없다');
  await p.click('#rpBack'); await p.click('#plBtn');
  const hd = await p.evaluate(() => document.getElementById('handle') ? document.getElementById('handle').innerText.replace(/\s+/g, ' ') : '');
  is(/진짜 이유/.test(hd) && /자존감/.test(hd) && /가볍게/.test(hd) && /배우자 동석/.test(hd) && /왜 0점이 아니에요/.test(hd), '설계사 화면: 진짜 이유(자존감) · 막는 것(빠듯 → 가볍게) · 정하는 법(배우자 동석) · 점수 물음');
  await p.emulateMedia({ media: 'print' });
  const pv = await p.evaluate(() => getComputedStyle(document.getElementById('sheet')).display);
  is(pv === 'none', '인쇄에는 설계사 화면이 안 나온다');
  await p.emulateMedia({ media: 'screen' });

  console.log('[6] 카톡 코드 왕복');
  const p3 = await open(G); await p3.click('#plBtn');
  await p3.fill('#shIn', '고객이 보낸 글\n' + share); await p3.click('#shLoad');
  const rt = await p3.evaluate(() => ({ t: NOHU.typeOf(NOHU.A()), w: document.getElementById('wayT') && document.getElementById('wayT').innerText, hd: !!document.getElementById('handle') }));
  is(rt.t === 'third' && /자녀에게 짐 되지 않는/.test(rt.w || '') && rt.hd, '붙여 넣으면 같은 길 · 같은 제목 · 핸들링 카드가 선다');
  const junk = await p3.evaluate(() => { const e = o => btoa(unescape(encodeURIComponent(JSON.stringify(o))));
    const a = NOHU.fromCode('#APEX6:' + e({ v: 6, w: '<img onerror=x>', s: 'kids', g: 999, r: 61, f: 'yzq!y', sc: 77, b: 'tight', d: 'now', q: [9, 1] }));
    return a && { w: a.worry, s: a.scene, g: a.goal, r: a.rage, roof: a.roof, sc: a.score, q: a.quiz }; });
  is(junk && junk.w === null && junk.s === 'kids' && junk.g === undefined && junk.r === undefined && junk.sc === null && junk.roof.nps === 'y' && !junk.roof.ret && junk.q.q1 === undefined && junk.q.q2 === 1,
     '모르는 값(엉뚱한 걱정 · 999만원 · 77점 · 없는 칸)은 버리고 아는 값만 받는다');
  is((await p3.evaluate(() => NOHU.fromCode('그냥 글'))) === null, '코드가 없으면 아무것도 바꾸지 않는다');

  console.log('[7] 이어 가기 — 계산기 · 10장');
  const p4 = await open(G, { width: 1366, height: 900 }); await play(p4, { roof: 'yynyy', score: 4 });
  await Promise.all([p4.waitForNavigation(), p4.click('#toCalc')]); await p4.waitForTimeout(800);
  const nc = await p4.evaluate(() => ({ goal: S.v.goal, rage: S.v.rage, goals: S.goals.join(','), score: S.ask.score, age: S.v.age, u: location.pathname.split('/').pop() }));
  is(/계산기\.html$/.test(decodeURIComponent(nc.u)) && nc.goal === 250 && nc.rage === 60 && nc.goals === 'kids' && nc.score === 4, '새 계산기에 목표 250 · 은퇴 60 · 걱정(자녀) · 점수 4 가 그대로 선다 ' + JSON.stringify(nc));
  is(nc.age == null, '게임이 묻지 않은 값(나이)은 지어 넘기지 않는다 — 빈칸');
  const du = await p.evaluate(() => NOHU.deckUrl());
  const p5 = await open('file://' + path.join(ROOT, 'app/재무설계/') + du, { width: 1366, height: 900 });
  const dk = await p5.evaluate(() => ({ goal: ctx.goal, score: ctx.score, goals: ctx.goals, trk: S.trk, h: (document.querySelector('main h2') || {}).innerText || '' }));
  is(dk.goal === 250 && dk.score === 4 && dk.goals === 'kids' && dk.trk === 'fp', '10장(상담덱)도 그 값으로 선다 ' + JSON.stringify(dk));

  console.log('[8] 문');
  const p6 = await open('file://' + path.join(ROOT, 'app/재무설계/계산기.html'), { width: 1366, height: 900 });
  const door = await p6.evaluate(() => { const a = document.querySelector('.pane.on a.ng-go'); if (!a) return null; const r = a.getBoundingClientRect(); return { href: a.getAttribute('href'), top: r.top, vis: r.width > 0 && r.height > 0 }; });
  is(door && door.href === '노후게임.html' && door.vis && door.top < 900, '새 계산기 1단계 첫 화면에 게임 문이 보인다');
  /* 옛 계산기 위 띠에는 문을 안 답니다 — 빈 첫 화면 단추 열둘(check-rookie)을 넘기 때문. 앱 메뉴로 들어오면 첫 화면이 새 계산기(start=nc · check-ncdefault)라 이 문이 곧 첫 문입니다 */

  is(errs.length === 0, '화면 오류 0 ' + (errs.length ? JSON.stringify(errs.slice(0, 3)) : ''));
  await b.close();
  console.log(bad.length ? `\n✗ ${bad.length}개 어긋남` : '\n노후게임 점검 통과');
  process.exit(bad.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

/* ✍ 설계사에게 — 한 장, 한 글자 (판 X837)
   사장님 말씀 2026-12-11 「각 페이지의 한글자씩 따와서 설계사들에게 말을 전할수 있도록」.
   몸: app/재무설계/돈의전문가_한세트합본.html 의 Ⓗ 설계사에게 (GJX) — 원본 「돈의 길 최종 70장」 60~69장.

   ── 보는 것 (브라우저 · 실제로 열어 셉니다) ───────────────────────────
     [1] Ⓗ 아홉 장이 「마지막 질문」 바로 뒤 · 부록 앞에 선다 · 원본 말씨가 그대로(나중에요 한마디에 · 없음 · 끝까지 묻는 사람 ·
         당신은 어떤 설계사입니까 · 다섯 마디 · 설계사님께 · 구조 요청 · 그 한마디를 줍는 사람)
     [2] 원고지 — 칸마다 따온 장이 <b>정말 그 글자를 담고 있나</b>(자가 그 장의 화면 글을 따로 읽어 다시 봅니다) ·
         장 번호가 원고지 앞 장이고 마지막 장 → 첫 장으로만 내려간다 · 한 장에 한 글자 · 못 찾은 칸(—) 0 · 스무 글자
     [3] 들어오면 저절로 돈다 — 기다리면 스무 칸이 다 채워지고, 칸 아래에 장 번호가 선다
     [4] 인쇄에는 다 채워진 원고지가 나온다(숨김 0) · 둘째 문장은 따오지 않은 글이라고 대본에 밝힌다
   되돌려 볼 때: GJ_FILE 로 다른 파일을 물립니다 */
const { chromium } = require('playwright');
const path = require('path');
const FILE = process.env.GJ_FILE || 'app/재무설계/돈의전문가_한세트합본.html';
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 776 } });
  await ctx.route('**://**', r => r.request().url().startsWith('file:') ? r.continue() : r.abort());
  const pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + path.resolve(FILE)); await pg.waitForTimeout(700);

  console.log('[1] 아홉 장 · 원본 말씨');
  const S = await pg.evaluate(() => {
    const L = window.deckPages ? deckPages() : DECK.slides;
    return L.map((s, i) => ({ g: s.group || '', k: typeof s.kicker === 'function' ? s.kicker() : s.kicker, t: window.deckSlideText ? deckSlideText(s, i) : '' }));
  });
  const H = S.map((s, i) => s.g.indexOf('Ⓗ') === 0 ? i : -1).filter(i => i >= 0);
  const last = S.findIndex(s => s.k === '마지막 질문');
  is(H.length === 9 && H.every((x, n) => x === H[0] + n), 'Ⓗ 설계사에게 아홉 장이 한 줄로 선다 (' + H.length + '장)');
  is(last >= 0 && H[0] === last + 1 && S.slice(H[H.length - 1] + 1).every(s => /부록/.test(s.g)), '「마지막 질문」 바로 뒤 · 부록 앞');
  const HT = H.map(i => S[i].t).join(' ');
  const WORD = ['‘나중에요’ 한마디에', '그냥 돌아선 설계사입니다', '‘없음’이 됩니다', '끝까지 묻는 사람이 없어서', '당신은 어떤', '설계사입니까?',
    '이 다섯 마디만은', '숫자 앞의 침묵', '설계사님께', '미래의 저를 구해 주세요', '구조 요청입니다', '그 한마디를 줍는 사람', '그게 설계사입니다'];
  const lost = WORD.filter(w => HT.indexOf(w) < 0);
  is(!lost.length, '원본 말 ' + WORD.length + '마디가 화면에 그대로' + (lost.length ? ' — 빠짐: ' + lost.join(' · ') : ''));

  console.log('[2] 원고지 — 한 장, 한 글자');
  const wi = H.find(i => /한 장, 한 글자/.test(S[i].t));
  is(wi >= 0, '원고지 장이 있다');
  await pg.evaluate(i => { deckShow(i - 1); deckShow(i); }, wi); await pg.waitForTimeout(400);
  const cells = await pg.evaluate(() => [...document.querySelectorAll('#stage .gj-c')].filter(c => c.querySelector('i')).map(c => ({ ch: c.querySelector('.gj-ch').textContent, pg: c.querySelector('i').textContent })));
  const want = '보험은보장이아니라내삶을지키기위함입니다';
  is(cells.map(c => c.ch).join('') === want, '원고지 글자 = 「보험은 보장이 아니라, 내 삶을 지키기 위함입니다.」 스무 글자');
  const pgs = cells.map(c => +c.pg);
  is(cells.every(c => /^\d+$/.test(c.pg)), '못 찾은 칸(—) 0');
  is(pgs.every(p => p >= 1 && p <= wi), '장 번호가 모두 원고지 앞 장 (1 ~ ' + wi + ')');
  is(pgs.every((p, n) => !n || p < pgs[n - 1]), '마지막 장 → 첫 장으로만 내려간다 · 한 장에 한 글자');
  const wrong = cells.filter(c => /^\d+$/.test(c.pg) && S[+c.pg - 1].t.indexOf(c.ch) < 0);
  is(!wrong.length, '칸마다 그 장 화면 글에 그 글자가 정말 있다' + (wrong.length ? ' — 어긋남: ' + wrong.map(c => c.ch + '←' + c.pg).join(' · ') : ''));

  console.log('[3] 저절로 돈다');
  const before = await pg.evaluate(() => document.querySelectorAll('#stage .gj-ch.on').length);
  await pg.waitForTimeout(14500);
  const after = await pg.evaluate(() => ({ on: document.querySelectorAll('#stage .gj-ch.on').length, all: document.querySelectorAll('#stage .gj-ch').length,
    op: [...document.querySelectorAll('#stage .gj-ch')].filter(e => getComputedStyle(e).opacity !== '1').length }));
  is(before === 0, '들어온 순간에는 빈 원고지');
  is(after.on === after.all && after.all > 20 && after.op === 0, '기다리면 칸이 다 채워진다 (' + after.on + ' / ' + after.all + ')');

  console.log('[4] 인쇄 · 밝힘');
  await pg.evaluate(() => { window.print = () => {}; document.getElementById('bpr').click(); }); await pg.waitForTimeout(500);
  await pg.emulateMedia({ media: 'print' });
  const pr = await pg.evaluate(() => ({ n: document.querySelectorAll('#print .gj-ch').length, hid: [...document.querySelectorAll('#print .gj-ch,#print .gj-c i')].filter(e => getComputedStyle(e).opacity !== '1').length }));
  is(pr.n > 20 && pr.hid === 0, '인쇄에는 다 채워진 원고지 (숨김 ' + pr.hid + ')');
  await pg.emulateMedia({ media: 'screen' });
  const nt = await pg.evaluate(i => { deckShow(i); return document.getElementById('nbody').innerText; }, wi);
  is(/그대로 적었다/.test(nt) && /글자 출처/.test(nt), '대본에 글자 출처 · 둘째 문장은 따오지 않은 글이라고 밝힌다');
  is(!errs.length, '스크립트 오류 0' + (errs.length ? ' — ' + errs[0] : ''));
  await b.close();
  console.log(bad ? '\n✗ ' + bad + '곳 어긋남' : '\n✓ 설계사에게 — 한 장, 한 글자 · 원본 말 그대로 · 따온 글자가 정말 그 장에');
  process.exit(bad ? 1 : 0);
})();

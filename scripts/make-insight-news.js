#!/usr/bin/env node
/* make-insight-news.js — 상품전략기 상품을 정책·상품 뉴스 화면에서도 고르게 (판 X868)

   사장님 말씀 (2026-12-13) 「정책상품뉴스 + 상품전략기 뉴스를 하나로 만들수 있도록 해보자」
   → app/insight/index.html(5MB) 의 시드에서 「고객에게 보낼 한 장」 에 쓰는 글만 뽑아
     app/insight/news.js(가벼운 한 파일) 로 만든다. 정책·상품 뉴스의 「📦 상품 뉴스로」 가 눌릴 때만 싣는다.

   ★ 넘기는 것은 상품전략기 「📣 고객뉴스」(newsP) 가 넘기던 것과 같다 — 고객 화면 글(c_*) · 약관 근거 숫자.
     소식지라는 말이 든 숫자 줄은 뺀다(소식지는 고객 제시 금지). 보험료·시책·수수료 칸은 아예 없다.
     회사 이름(co)·상품 이름(nm)은 설계사가 고르는 목록에만 쓰고, 한 장 그림에는 넣지 않는다.
   ★ 매달 상품전략기를 갈아 끼우면 이것도 다시: node scripts/make-insight-news.js
     (check-insightnews 가 news.js 가 index.html 과 같은지 잰다 — 잊으면 CI 가 빨개진다)

   node scripts/make-insight-news.js          → app/insight/news.js 다시 쓰기
   node scripts/make-insight-news.js --check  → 다르면 1 로 끝남 */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const INS = path.join(ROOT, 'app/insight/index.html'), OUT = path.join(ROOT, 'app/insight/news.js'), OUT2 = path.join(ROOT, 'app/insight/terms.js');
/* 🧩 판 X961 — 「이분께 맞는 설계」 가 쓰는 약관 근거 · 거절 대답은 <b>따로 한 파일</b>(terms.js) — 그 창을 열 때만 싣는다.
   상품마다 지급 조건 다섯(언제부터 · 어디서 · 얼마·몇 번 · 갱신 · 안 주는 경우) 중 <b>쪽까지 확인된(vf.ok) 원문</b>만, 원문은 200자까지.
   상품전략기에 이미 나가 있는 발췌 그대로다 — 원수사 약관 PDF 를 옮기지 않는다. */
const TERM_KEYS = ['언제부터', '어디서', '얼마·몇 번', '갱신', '안 주는 경우'];
const CAT = { cancer: ['암·치료비', '🎗️'], health: ['건강·수술', '🩺'], brainheart: ['뇌·심장', '❤️'], simple: ['간편·유병자', '🫶'],
  care: ['간병·치매', '🤝'], life: ['종신·정기', '🏠'], annuity: ['연금·저축', '🌱'], dollar: ['달러보험', '💵'],
  driver: ['운전자·상해', '🚗'], kids: ['어린이·태아', '🧸'], etc: ['기타', '✨'] };
function seed() {
  const H = fs.readFileSync(INS, 'utf8');
  const a = H.indexOf('<script id="seed"'), s = H.indexOf('>', a) + 1, e = H.indexOf('</script>', s);
  return JSON.parse(H.slice(s, e));
}
function buildTerms() {
  const D = seed(), M = D.meta || {}, T = {};
  (D.products || []).filter(p => p.customer && p.customer.c_title).forEach(p => {
    const R = (p.terms && p.terms.pay_rules) || {};
    const tm = TERM_KEYS.filter(k => R[k] && R[k].quote && R[k].vf && R[k].vf.ok).map(k => [k, String(R[k].v || '').replace(/\s*\([^()]*소식지[^()]*\)/g, '').replace(/\s*[—,·]\s*[^—,·]*소식지[^—,·]*/g, '').trim(), String(R[k].quote).slice(0, 200), String(R[k].where || '')]);
    const ob = (p.objections || []).filter(o => o && o.q && o.a && !/소식지/.test(o.q + o.a)).slice(0, 2).map(o => ({ q: String(o.q), a: String(o.a) }));
    if (tm.some(r => /소식지/.test(r.join(' ')))) tm.splice(0, tm.length, ...tm.filter(r => !/소식지/.test(r.join(' '))));   /* 소식지는 고객 제시 금지 — 남은 말이 있으면 그 줄을 뺀다 */
    if (tm.length || ob.length) T[p.id] = { tm, ob };
  });
  return '/* 자동으로 만든 파일 — 고치지 마세요. node scripts/make-insight-news.js (판 X961 · 상품전략기 ' + (M.month || '') + ' 약관 근거) */\n' +
    'window.INW_TERMS = ' + JSON.stringify(T) + ';\n';
}
function build() {
  const D = seed(), M = D.meta || {}, CUR = M.month_key || '';
  /* 판 X892 — 이번 달 약관 판이 바뀐 상품(상품전략기 📅 와 같은 묶음) → 「이번 주 보낼 한 장 3개」 의 한 자리 */
  const VER = new Set([].concat(...(((D.editorial || {}).terms_changes) || []).map(g => g.ids || [])));
  const L = (D.products || []).filter(p => p.customer && p.customer.c_title).map(p => {
    const c = p.customer, k = CAT[p.category] ? p.category : 'etc', isNew = !p.month || p.month >= CUR;
    return { id: p.id, co: p.company || '', nm: p.name || '', cat: CAT[k][0], ic: CAT[k][1], kind: p.category || '',
      title: c.c_title || '', one: c.c_one || '', get: c.c_get || [], not: c.c_not || [], story: c.c_story || null, trust: c.c_trust || '',
      numbers: (c.c_numbers || []).filter(n => n && n.label && n.value && !/소식지/.test(n.label + n.value)).map(n => ({ label: n.label, value: n.value })),
      isNew, mlabel: M.month || '', month: p.month || CUR, ...(VER.has(p.id) ? { ver: true } : {}) };
  });
  L.sort((x, y) => (y.isNew - x.isNew) || (x.cat < y.cat ? -1 : x.cat > y.cat ? 1 : 0));
  return '/* 자동으로 만든 파일 — 고치지 마세요. node scripts/make-insight-news.js (판 X868 · 상품전략기 ' + (M.month || '') + ') */\n' +
    'window.INW_PRODUCTS = ' + JSON.stringify({ month: M.month || '', key: CUR, list: L }) + ';\n';
}
const txt = build(), txt2 = buildTerms();
if (process.argv.includes('--check')) {
  const old = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '', old2 = fs.existsSync(OUT2) ? fs.readFileSync(OUT2, 'utf8') : '';
  if (old !== txt) { console.log('✗ app/insight/news.js 가 상품전략기와 다릅니다 — node scripts/make-insight-news.js'); process.exit(1); }
  if (old2 !== txt2) { console.log('✗ app/insight/terms.js 가 상품전략기와 다릅니다 — node scripts/make-insight-news.js'); process.exit(1); }
  console.log('✓ news.js · terms.js 가 상품전략기와 같다'); process.exit(0);
}
fs.writeFileSync(OUT, txt);
fs.writeFileSync(OUT2, txt2);
console.log('✓ app/insight/news.js — ' + (txt.length / 1024).toFixed(0) + 'KB · terms.js — ' + (txt2.length / 1024).toFixed(0) + 'KB');

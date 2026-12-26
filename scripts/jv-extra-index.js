/* 🔎 <b>자비스가 찾는 「무거운 자료」 의 색인을 뽑는다</b> (판 X776)

   사장님 말씀 2026-12-07 — 「자비스가 이제 모든것까지 안에 있는 내용들을 활용해서 도와줄수 있는거지?」 → 「응 잘 풀어줘~!」.
   라이브 자비스에 물어보니 지난 한 달 새로 들어온 자료를 못 꺼냈습니다. 그중 둘은 <b>통째로 받기엔 너무 큽니다</b> —
     · 🧭 상품전략기 이달 쪽(app/insight/YYYY-MM.html) — 3MB. 상품 203 · 회사 33 의 글이 seed 에 들어 있습니다.
     · 🤝 지인 영업(app/jiin-grow.html) — 0.3MB 화면 안의 거절 응대 표(OBJS).
   폰에서 물을 때마다 그만큼 받게 하지 않고, 이 스크립트가 <b>찾을 글만</b> 추려 app/apex-jv-extra.js 로 둡니다(덱 색인과 같은 방식).
   ★ 그 파일은 <b>손으로 고치지 않습니다</b> — 원본(이달 쪽 · 지인 영업)을 고치거나 새 달 쪽이 들어오면 이것을 다시 돌립니다.
     check-jvextra 가 원본과 색인이 어긋나면 빨간불로 알려 줍니다(옛 글을 고객 앞에 안 내놓게 · 1번).
   ★ 글은 <b>원본 그대로</b> 옮깁니다 — 줄이기만 하고(길이 자름) 고치지 않습니다. 상품 글은 회사 소식지에서 온 것이라
     자비스가 「소식지 기준 · 설계서로 확인」 을 함께 붙입니다(1번 · 2번).

   쓰는 법
     node scripts/jv-extra-index.js     색인을 새로 씁니다
     (require 하면 build() · render() 만 내줍니다 — check-jvextra 가 씁니다)                                  */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'app', 'apex-jv-extra.js');
const cut = (s, n) => { s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

/* 🧭 상품전략기 — 가장 새 달 쪽의 seed */
function insight(){
  const dir = path.join(ROOT, 'app', 'insight');
  const files = fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}\.html$/.test(f)).sort();
  if (!files.length) return null;
  const f = files[files.length - 1], src = fs.readFileSync(path.join(dir, f), 'utf8');
  const m = /<script id="seed" type="application\/json">([\s\S]*?)<\/script>/.exec(src);
  if (!m) return null;
  const S = JSON.parse(m[1]);
  return {
    file: 'insight/' + f, month: (S.meta || {}).month || f.slice(0, 7), built: (S.meta || {}).built || '',
    products: (S.products || []).map(p => ({
      id: p.id, n: cut(p.short || p.name, 60), full: cut(p.name, 120), co: p.company || '', nw: p.is_new ? 1 : 0,
      cat: p.category || '', sub: (p.subcategories || []).join(' '),
      target: cut(p.target, 150), why: cut(p.why_good, 200),
      feat: (p.key_features || []).slice(0, 2).map(x => cut(x, 130)),
      flow: (p.talk_flow || []).slice(0, 3).map(x => cut(x, 170)),
      warn: (p.cautions || []).slice(0, 2).map(x => cut(x, 130))
    })),
    companies: (S.companies || []).map(c => ({ co: c.company, type: c.type || '', issues: (c.month_issues || []).slice(0, 4).map(x => cut(x, 220)) }))
  };
}
/* 📜 약관 질문 — 상품전략기 「📋 질문 10개 × 상품 한 장 표」 를 <b>상품전략기의 찾기 코드 그대로</b> 돌려 상품마다 질문당 첫 문장 (판 X834)
   사장님 말씀 2026-12-12 「다음 좋은 아이디어 또 제출해」 → ③ 「자비스, 메리츠 요양병원 돼?」 → 약관 문장 · 쪽.
   ★ 찾기 규칙을 여기서 다시 짜지 않습니다 — 이달 쪽 안의 askWords · askFind · whereOf 를 vm 으로 그대로 부릅니다(두 곳이 어긋나지 않게).
   ★ 문장은 약관 발췌 그대로(120자에서 자름) — 못 찾은 칸은 싣지 않고, 자비스는 「발췌에 없음 ≠ 보장 안 함」 을 붙입니다. */
function terms(){
  const dir = path.join(ROOT, 'app', 'insight');
  const files = fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}\.html$/.test(f)).sort();
  if (!files.length) return null;
  const src = fs.readFileSync(path.join(dir, files[files.length - 1]), 'utf8');
  const m = /<script id="seed" type="application\/json">([\s\S]*?)<\/script>/.exec(src);
  const a = src.indexOf('const QD_NUM'), b = src.indexOf('function askHTML(');
  const w = src.indexOf('function whereOf('), w2 = src.indexOf('\n}', w) + 2, pg = /\nconst pgcOf = [^\n]*/.exec(src);
  if (!m || a < 0 || b < 0 || w < 0 || !pg) return null;
  const D = JSON.parse(m[1]), ctx = { D, E: D.editorial || {}, esc: s => String(s) };
  vm.createContext(ctx);
  vm.runInContext(src.slice(a, b) + '\n' + src.slice(w, w2) + pg[0] + '\nthis.askWords=askWords;this.askFind=askFind;this.pgcOf=pgcOf;this.ASK_Q=ASK_Q;', ctx);
  const qs = ctx.ASK_Q.slice(), W = qs.map(q => ctx.askWords(q)), rows = {};
  (D.products || []).forEach(p => {
    if (!p.terms) return;
    /* 같은 문장이 여러 질문에 걸리면 한 번만 — [줄 이름, 문장, 쪽, [질문 번호…]] */
    const r = [], at = {};
    W.forEach((ws, i) => { const f = ctx.askFind(p, ws)[0]; if (!f) return; const q = cut(f.q, 120);
      if (at[q] != null) r[at[q]][3].push(i); else { at[q] = r.length; r.push([cut(f.k, 30), q, ctx.pgcOf(f.x) || '', [i]]); } });
    if (r.length) rows[p.id] = r;
  });
  return { qs, rows };
}
/* 🤝 지인 영업 — 거절 응대 표(OBJS) 그대로. {PREVS} 는 그 설계사의 이전 회사 이름 자리입니다 */
function jiin(){
  const src = fs.readFileSync(path.join(ROOT, 'app', 'jiin-grow.html'), 'utf8');
  const i = src.indexOf('const OBJS=['), j = src.indexOf('\n];', i);
  if (i < 0 || j < 0) return null;
  const L = (new Function('return ' + src.slice(i + 'const OBJS='.length, j + 2)))();
  const CAT = {}; const cm = /const OBJ_CAT=(\[[\s\S]*?\]);/.exec(src);
  if (cm) (new Function('return ' + cm[1]))().forEach(c => { CAT[c[0]] = c[1]; });
  return { file: 'jiin-grow.html', list: L.map(o => ({ cat: CAT[o.cat] || o.cat, q: o.q, why: o.why, ask: o.ask, a: o.a, b: o.b, c: o.c, back: o.back, no: o.no })) };
}
function build(){ return { insight: insight(), jiin: jiin(), terms: terms() }; }
function render(D){
  return '/* ⚠ <b>손으로 고치지 마십시오</b> — node scripts/jv-extra-index.js 가 원본에서 뽑습니다 (판 X776).\n' +
         '   원본: 상품전략기 이달 쪽(app/insight/YYYY-MM.html 의 seed) · 지인 영업(app/jiin-grow.html 의 OBJS).\n' +
         '   원본을 고쳤거나 새 달 쪽이 들어왔으면 그 명령을 다시 돌리십시오. 어긋나면 check-jvextra 가 빨간불을 켭니다.\n' +
         '   🤖 자비스 모드(app/apex-map.html)가 이것으로 상품 · 이달 소식 · 지인 영업 거절 응대를 찾습니다. */\n' +
         'window.JV_X = ' + JSON.stringify(D) + ';\n';
}
module.exports = { build, render, OUT };
if (require.main === module){
  const D = build();
  fs.writeFileSync(OUT, render(D));
  console.log('자비스 색인을 썼습니다 — 상품전략기 ' + (D.insight ? D.insight.month + ' 상품 ' + D.insight.products.length + ' · 회사 ' + D.insight.companies.length : '없음') +
              ' · 지인 영업 거절 ' + (D.jiin ? D.jiin.list.length : 0) + ' (' + Math.round(fs.statSync(OUT).size / 1024) + 'KB)');
}

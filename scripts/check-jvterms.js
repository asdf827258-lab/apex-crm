#!/usr/bin/env node
/* 📜 <b>자비스가 약관 질문에 약관 문장 · 쪽으로 답하나</b> (판 X834)

   사장님 말씀 2026-12-12 「다음 좋은 아이디어 또 제출해」 → ③ 「자비스, 메리츠 요양병원 돼?」 → 「응 순서대로 하는데…」
   ── 여기서 지키는 것 ─────────────────────────────────────────
     [1] 색인(JV_X.terms)은 상품전략기 이달 쪽의 찾기 코드 그대로 뽑은 것 — check-jvextra 가 한 글자 차이도 잡음
     [2] 「메리츠 요양병원 돼?」 → 메리츠 상품의 약관 문장 「…」 · 쪽 · 자비스가 읽을 한 줄
     [3] 회사·상품 이름 없이 흔한 말(「갱신되면 올라요?」)만으로는 안 선다 · 질문 말이 없으면 안 선다
     [4] 못 찾은 상품은 「발췌에 없음 — 약관 원문 · 설계서 확인」 (없다고 하지 않음)
     [5] ES5 (옛 폰) · 서버를 새로 안 부른다
   브라우저 없이 app/apex-map.html 의 그 블록만 vm 으로 돌립니다.                         */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0, n = 0;
const is = (ok, m) => { n++; console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);
const MAP = fs.readFileSync(path.join(ROOT, 'app/apex-map.html'), 'utf8');
const a = MAP.indexOf('var JV_TQ = ['), b = MAP.indexOf("JV_FIND.push(jvInsGate(jvNoteAt(jvInsNote, jvKnowSrc('insp',");
const BLK = a > 0 && b > a ? MAP.slice(a, b) : '';
const W = {}; (new Function('window', fs.readFileSync(path.join(ROOT, 'app/apex-jv-extra.js'), 'utf8')))(W);
const X = W.JV_X;

head('[1] 색인');
const T = X && X.terms;
is(!!T && T.qs.length === 10 && Object.keys(T.rows).length >= 50, '질문 ' + (T ? T.qs.length : 0) + '개 × 상품 ' + (T ? Object.keys(T.rows).length : 0) + '개');
const all = T ? [].concat.apply([], Object.keys(T.rows).map(k => T.rows[k])) : [];
is(all.length > 0 && all.every(r => r.length === 4 && r[1] && r[1].length <= 120 && Array.isArray(r[3]) && r[3].length), '줄마다 [줄 이름, 문장(120자까지), 쪽, 질문 번호들]');
is(all.filter(r => r[2]).length / Math.max(1, all.length) > 0.8, '대부분 쪽이 붙어 있다 (' + all.filter(r => r[2]).length + '/' + all.length + ')');
is(/function terms\(\)/.test(fs.readFileSync(path.join(ROOT, 'scripts/jv-extra-index.js'), 'utf8')) && /this\.askFind=askFind/.test(fs.readFileSync(path.join(ROOT, 'scripts/jv-extra-index.js'), 'utf8')), '상품전략기의 askFind 를 그대로 부른다(다시 짜지 않음)');

head('[2]~[4] 물음');
const ctx = { JV_FIND: [], X, jvIns: () => X.insight, jvA: k => (k === 'JV_X' ? X : null) };
vm.createContext(ctx); vm.runInContext(BLK, ctx);
const F = ctx.JV_FIND.find(f => f.k === 'insterms');
is(!!F && F.ext === 1 && F.know === 1, '자비스 찾기 목록에 「상품전략기 · 약관 질문」');
const ask = q => F ? F.find(q) : null;
const r1 = ask('메리츠 요양병원 돼?');
is(!!r1 && r1.rows.length > 0 && r1.rows.every(r => /메리츠/.test(r.t) || /못 찾은/.test(r.t)), '「메리츠 요양병원 돼?」 → 메리츠 상품만 (' + (r1 ? r1.rows.length : 0) + '줄)');
const hit = r1 && r1.rows.find(r => /^📜/.test(r.t));
is(!!hit && /요양병원/.test(hit.t) && /^「[^」]+」 — /.test(hit.s[0]) && /요양/.test(hit.s.join('')), '줄 = 「약관 문장」 — 줄 이름 · 쪽');
is(!!hit && /약관/.test(hit.say) && /「/.test(hit.say), '자비스가 읽을 한 줄 — 「○○ 약관(쪽)에 이렇게 적혀 있어요」');
is(!!r1 && /약관 원문과 설계서/.test(r1.note), '밑줄 — 약관 발췌 기준 · 원문과 설계서로 확인');
is(ask('갱신되면 올라요?') === null && ask('요양병원 돼?') === null, '회사·상품 이름 없이는 안 선다');
is(ask('메리츠 신상품 뭐 있어') === null && ask('메리츠') === null, '질문 말(요양병원·재발·갱신…)이 없으면 안 선다');
const r2 = ask('KB 간병 1년 안에 절반이야?');
is(!!r2 && r2.rows.some(r => /처음 1년은 깎여요/.test(r.t)), '「1년 안에 절반」 → 처음 1년은 깎여요?');
const r3 = ask('메리츠 상급종합병원에서만 줘?');
is(!!r3 && r3.rows.some(r => /어느 병원/.test(r.t)) && !r3.rows.some(r => /요양병원도/.test(r.t)), '「상급종합병원」 → 어느 병원 · 요양병원과 안 섞임');
is(/발췌에 없다고 보장을 안 하는 것은 아닙니다/.test(BLK), '못 찾은 상품은 「발췌에 없음」 으로 따로');

head('[5] 옛 폰');
const code = BLK.replace(/\/\*[\s\S]*?\*\//g, '');
is(!!BLK && !/=>/.test(code) && !/\blet\s|\bconst\s|`/.test(code), 'ES5 — 화살표·let·const·템플릿 글자 없음');
is(!/fetch\(|supabase|XMLHttpRequest|jvGet\(/.test(code), '서버를 새로 안 부른다(이미 받은 색인만)');

console.log(`\n${bad ? '✗' : '✓'} ${n - bad}/${n} 통과`);
process.exit(bad ? 1 : 0);

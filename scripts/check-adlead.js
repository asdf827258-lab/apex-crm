#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════
   리드 양식으로 들어온 사람이 새지 않나 · 광고세트 판이 정직한가

   사장님 결정 2026-11-29 — 「1번으로 가자, 리드형식으로 가자」.

   ★★ 여기서 제일 무서운 것은 <b>고객 실명과 연락처</b>입니다. 메타 양식은
      그걸 바로 받아 주고, 우리 서버가 그걸 표에 적습니다. 지금까지 광고
      쪽 표에는 실명이 한 글자도 없었는데, 이 판에서 처음으로 들어옵니다.
      그래서 <b>들어오는 자리는 하나</b>이고, <b>보는 사람은 배정을 맡는
      사람뿐</b>이며, <b>넘기고 나면 지웁니다</b> (CLAUDE.md 3번).
   ★★ 두 번째는 <b>지어내기</b>입니다. 양식 질문 이름은 회사마다 다릅니다.
      모르는 답을 연락처 칸에 넣으면 그 번호로 전화가 갑니다. 아는 칸만
      넣고 나머지는 통째로 answers 에 둡니다 (1번).
   ★ 세 번째는 <b>토큰 없이 0 을 적는 것</b>. 리드가 0건인 것과 못 물어본
      것은 다릅니다.
   ═══════════════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
let bad = 0, n = 0;
function ok(c, w) { n++; if (!c) { bad++; console.log('  ✗ ' + w); } }

const fn = fs.readFileSync(path.join(R, 'netlify/functions/ad-lead.js'), 'utf8');
const cron = fs.readFileSync(path.join(R, 'netlify/functions/ad-lead-cron.js'), 'utf8');
const toml = fs.readFileSync(path.join(R, 'netlify.toml'), 'utf8');
const page = fs.readFileSync(path.join(R, '광고성과.html'), 'utf8');
const js = (page.match(/<script>([\s\S]*)<\/script>/) || ['', ''])[1];
const sql = fs.readdirSync(R).filter((f) => /^migration_.*\.sql$/.test(f))
  .map((f) => fs.readFileSync(path.join(R, f), 'utf8')).join('\n');

/* ── 1. 열쇠가 코드에 샜나 (10번) ──────────────────────────────── */
console.log('\n[1] 열쇠를 코드에 적지 않았나');
ok(!/EAA[A-Za-z0-9]{20,}/.test(fn), '★★ 메타 토큰처럼 보이는 글자가 코드에 있습니다');
ok(/process\.env\.META_PAGE_TOKEN/.test(fn), '토큰을 환경변수에서 안 읽습니다');
ok(!/service_role.*ey[A-Za-z0-9]{20,}/.test(fn), '★★ 서버 열쇠가 코드에 박혀 있습니다');

/* ── 2. 토큰이 없으면 한 줄도 안 쓰나 (1번) ────────────────────── */
console.log('[2] 못 물어봤는데 0 을 적지 않나');
const noTok = fn.slice(fn.indexOf('if (!TOKEN)'), fn.indexOf('if (!TOKEN)') + 700);
ok(fn.indexOf('if (!TOKEN)') > 0, '토큰이 없을 때를 안 가립니다');
ok(/wrote:\s*0/.test(noTok), '★★ 토큰이 없는데도 무언가 적습니다');
ok(/다르므로|다릅니다/.test(noTok), '왜 안 적는지(0 과 모름은 다르다) 말하지 않습니다');
ok(/META_PAGE_TOKEN/.test(noTok) && /META_ADS_TOKEN/.test(noTok),
  '★ 광고 토큰과 페이지 토큰이 다르다는 것을 말하지 않습니다 — 그걸 모르면 안 됩니다');

/* ── 3. 열쇠 없이 부르면 재 보기만 하나 ────────────────────────── */
console.log('[3] 주소만 알면 남의 리드를 끌어오지 못하나');
ok(/const keyed = !!SECRET && qs\.key === SECRET/.test(fn),
  '★★ 열쇠 검사를 안 하거나, 열쇠가 없을 때 검사를 건너뜁니다');
ok(/const dry = !\(scheduled \|\| keyed\)/.test(fn),
  '★★ 예약도 열쇠도 아닌데 실제로 적습니다 — 주소를 아는 누구나 끌어옵니다');
const dryBlk = fn.slice(fn.indexOf('if (dry)'), fn.indexOf('if (dry)') + 800);
ok(/wrote:\s*0/.test(dryBlk), '★ 재 보기인데 적었다고 말합니다');
ok(/maskNm\(r\.full_name\)/.test(dryBlk),
  '★★ 재 보기 응답에 고객 실명을 그대로 돌려줍니다 (3번)');
ok(!/r\.phone\b(?!\s*\?)/.test(dryBlk) || /연락처:\s*r\.phone\s*\?/.test(dryBlk),
  '★★ 재 보기 응답에 연락처를 그대로 돌려줍니다 (3번)');

/* ── 4. 같은 리드를 두 번 받지 않나 (5-1번) ────────────────────── */
console.log('[4] 같은 리드를 두 번 받지 않나');
ok(/on_conflict=lead_id/.test(fn), '★★ lead_id 위로 upsert 하지 않습니다 — 같은 사람이 쌓입니다');
ok(/merge-duplicates/.test(fn), '겹친 줄을 덮어쓰지 않습니다');
ok(/if \(seen\[L\.id\]\) return;/.test(fn), '★ 한 번에 받은 묶음 안의 중복을 안 막습니다');

/* ── 5. 양식 답을 지어 넣지 않나 (1번) ─────────────────────────── */
console.log('[5] 모르는 답을 연락처 칸에 넣지 않나');
ok(/const F_PHONE = \[/.test(fn), '아는 칸 이름 목록이 없습니다');
ok(/if \(!known\[n\]\) extra\[x\.name\]/.test(fn),
  '★★ 모르는 답을 answers 에 안 담습니다 — 어딘가 엉뚱한 칸으로 들어갑니다');
const pickFn = (fn.match(/function pick\(fd, names\)[\s\S]*?\n}/) || [''])[0];
ok(pickFn !== '', 'pick 을 못 찾았습니다');
const pick = new Function('return (' + pickFn.replace(/^function pick/, 'function') + ')')();
/* ⚠️ <b>목록을 손으로 적어 재면 안 됩니다.</b> 2026-11-29 에 그렇게 두었더니
   F_PHONE 에 엉뚱한 질문 이름을 넣어도 이 자가 안 울었습니다 — 제가 쓴
   목록을 재고 코드의 목록은 안 보고 있었습니다 (8번).
   ★ <b>코드에 적힌 그 목록</b>을 떼어 와서 돌립니다. */
const fPhone = new Function('return ' +
  (fn.match(/const F_PHONE = (\[[^\]]*\]);/) || ['', '[]'])[1])();
ok(fPhone.length >= 2, 'F_PHONE 목록을 못 떼어 왔습니다');
const fd = [{ name: 'full_name', values: ['홍길동'] },
            { name: '궁금한 점', values: ['010-9999-9999'] },
            { name: '월 보험료', values: ['20만원'] }];
ok(pick(fd, fPhone) === null,
  '★★ 모르는 질문의 답을 연락처로 집어 옵니다 — 그 번호로 전화가 갑니다');
ok(pick([{ name: 'phone_number', values: ['010-1111-2222'] }], fPhone) === '010-1111-2222',
  '진짜 연락처 칸은 집어 와야 합니다');
ok(pick(fd, ['full_name']) === '홍길동', '아는 칸도 못 집어 옵니다');
ok(pick([{ name: 'phone_number', values: ['  '] }], ['phone_number']) === null,
  '빈 답을 값으로 봅니다');

/* ── 6. 가리는 자가 실제로 가리나 (3번) ────────────────────────── */
console.log('[6] 가린 이름이 진짜 가려지나');
const mkFn = (fn.match(/function maskNm\(n\)[\s\S]*?\n}/) || [''])[0];
ok(mkFn !== '', 'maskNm 을 못 찾았습니다');
const maskNm = new Function('return (' + mkFn.replace(/^function maskNm/, 'function') + ')')();
[['홍길동', '홍○동'], ['홍길동남', '홍○○남'], ['홍길', '홍○'], ['홍', '홍']]
  .forEach(([a, b]) => ok(maskNm(a) === b,
    '가리기가 틀립니다 — ' + a + ' → ' + maskNm(a) + ' (' + b + ' 이어야)'));

/* ── 7. 주민번호를 담지 않나 (3번) ─────────────────────────────── */
console.log('[7] 주민번호가 들어올 자리가 없나');
ok(!/rrn|주민/.test(fn.replace(/\/\*[\s\S]*?\*\//g, '')),
  '★★ 주민번호를 다루는 자리가 있습니다 — 그 번호는 기기 금고에만 둡니다');
const lm = sql.match(/create table if not exists public\.ad_leads \(([\s\S]*?)\n\);/);
ok(!!lm, '★ ad_leads 의 적힌 정의가 없습니다');
if (lm) {
  ok(!/rrn|jumin|ssn/i.test(lm[1]), '★★ ad_leads 에 주민번호 칸이 있습니다');
  const cols = new Set();
  lm[1].split('\n').forEach((l) => { const k = l.trim().match(/^([a-z_]+)\s/); if (k) cols.add(k[1]); });
  /* 8. 넣는 칸이 전부 적힌 칸인가 */
  const ins = (fn.match(/rows\.push\(\{[\s\S]*?\n          \}\);/) || [''])[0];
  ok(ins !== '', '★ 리드를 담는 자리를 못 찾았습니다');
  const used = [...ins.matchAll(/[{,]\s*([a-z_]+)\s*:/g)].map((x) => x[1]);
  ok(used.length >= 8, '★ 담는 칸을 못 읽었습니다 (' + used.length + '개)');
  used.forEach((c) => ok(cols.has(c),
    '★★ ad_leads 에 없는 칸 「' + c + '」 에 넣습니다 — 그 값만 조용히 빠집니다'));
}

/* ── 9. 누가 볼 수 있나 — 좁은가 (3번) ─────────────────────────── */
console.log('[9] 리드를 아무나 보지 못하나');
const pol = sql.slice(sql.indexOf('create policy ad_leads_read'),
                      sql.indexOf('create policy ad_leads_read') + 400);
ok(sql.indexOf('create policy ad_leads_read') > 0, '★ ad_leads 읽기 규칙이 없습니다');
ok(!/ad_leads_read[\s\S]{0,120}using \(true\)/.test(sql),
  '★★ 실명이 담긴 표를 로그인한 누구나 봅니다 — 배정 맡는 사람만 봐야 합니다 (3번)');
ok(/role in \('admin', 'master', 'branch_manager'\)/.test(pol),
  '★ 읽는 사람을 배정 맡는 역할로 좁히지 않았습니다');
ok(/enable row level security/.test(
   sql.slice(sql.indexOf('create table if not exists public.ad_leads'),
             sql.indexOf('create policy ad_leads_read'))),
  '★★ ad_leads 에 서버 규칙을 안 켰습니다');
ok(!/grant insert on public\.ad_leads to authenticated/.test(sql),
  '★ 브라우저가 리드 표에 직접 적을 수 있습니다 — 적는 쪽은 서버뿐이어야 합니다');

/* ── 10. 예약은 껍데기에 (6번 관례) ────────────────────────────── */
console.log('[10] 예약을 본체에 걸지 않았나');
ok(/\[functions\."ad-lead-cron"\]/.test(toml), '★ 리드 받아 오기 예약이 없습니다');
ok(!/\[functions\."ad-lead"\]/.test(toml),
  '★★ 본체에 예약을 걸었습니다 — Netlify 가 HTTP 로 못 부르게 막아 403 이 됩니다');
ok(/require\('\.\/ad-lead\.js'\)\.handler/.test(cron), '껍데기가 본체를 안 부릅니다');
ok(cron.length < 1200, '★ 껍데기에 일을 또 적었습니다 (5번)');

/* ── 11. 광고세트 판이 정직한가 ────────────────────────────────── */
console.log('[11] 광고세트 판이 없는 수를 지어내지 않나');
const sd = (js.match(/function setDraw\(rows\)[\s\S]*?\n}/) || [''])[0];
ok(sd !== '', 'setDraw 를 못 찾았습니다');
/* ⚠️ 글자가 어딘가 남아 있기만 하면 통과하던 알람이었습니다 — 줄세우는
   cpl 을 망가뜨려도 아래 칸의 같은 글귀를 보고 그냥 지났습니다 (8번).
   ★ <b>그 함수를 떼어 내 돌려 봅니다.</b> */
const cplFn = (sd.match(/const cpl = [^;]*;/) || [''])[0];
ok(cplFn !== '', '건당 비용을 세는 자리를 못 찾았습니다');
const cpl = new Function('return (' + cplFn.replace(/^const cpl = /, '').replace(/;$/, '') + ')')();
ok(!isFinite(cpl({ 지출: 0, 결과: 5 })),
  '★★ 광고비를 모르는데 건당 비용을 셉니다 — 「한 건 $0」 이 찍히고 예산을 올리게 됩니다');
ok(!isFinite(cpl({ 지출: 100, 결과: 0 })),
  '★★ 결과가 0 인데 나눕니다 — 무한대가 찍힙니다');
ok(cpl({ 지출: 100, 결과: 4 }) === 25, '건당 비용을 바르게 못 셉니다');
ok(/못 잼/.test(sd), '★★ 못 재는 칸을 「못 잼」 이라 안 적습니다');
const sr = (js.match(/function setRow\(o\)[\s\S]*?\n}/) || [''])[0];
ok(/읽음: null/.test(sr) && /카톡: null/.test(sr),
  '★★ 광고세트에 없는 읽음·카톡을 0 으로 넘깁니다 — 멀쩡한 세트에 「글이 안 읽힙니다」 가 붙습니다 (1번)');
ok(/callCell\(setRow\(o\)\)/.test(sd),
  '★ 광고세트가 판단 자를 안 부르거나 제 판단을 또 만듭니다 (5번)');
ok(/cpl\(a\[1\]\) - cpl\(b\[1\]\)/.test(sd),
  '★ 건당 비용 싼 순서로 안 세웁니다 — 어디에 몰아줄지가 안 보입니다');

/* ── 12. 「모름 ≠ 0」 을 판단 자가 지키나 ──────────────────────── */
console.log('[12] 판단 자가 없는 칸을 0 으로 읽지 않나');
const ac = (js.match(/function adCall\(o\)[\s\S]*?\n}/) || [''])[0];
ok(/has\("카톡"\) \? Number\(o\["카톡"\]\) : null/.test(ac),
  '★★ 없는 카톡을 0 으로 읽습니다 — 광고세트마다 「문 고치기」 가 붙습니다');
ok(/rd != null && rd \/ vis < CALL\.minRead/.test(ac),
  '★★ 없는 읽음을 0 으로 읽습니다 — 광고세트마다 「글 바꾸기」 가 붙습니다');

console.log('\n' + '─'.repeat(30));
if (bad) { console.log('✗ 리드 길 — ' + bad + '/' + n + ' 어긋남'); process.exit(1); }
console.log('✓ 리드 길 — ' + n + '가지 맞음');

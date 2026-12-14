/* 넘길 차례 — 문의가 설계사에게 가는 길이 새지 않나 (판 X603)
 *
 * 사장님 말씀 2026-11-29 「내 직원이 어떻게 체크해서 설계사들에게 넘겨주면 될까」
 *
 * ★ 재어 보니 넘기는 길은 <b>이미 잘 돌고 있었습니다</b> — 배정 DB(dbs) 2,310줄,
 *   설계사 31명, 최근 30일 307건. 그런데 광고 문의(ad_inquiries)는 <b>1줄</b>이고
 *   설계사에게 넘어간 것이 <b>0건</b>이었습니다. 길을 새로 만들 것이 아니라
 *   광고를 그 길에 올려 주는 일이었습니다 (5번).
 *
 * 이 자가 지키는 것 셋.
 *   ① <b>실명이 광고 표에 안 남는다</b> — ad_inquiries 에는 가린 이름만 (3번)
 *   ② <b>쓰는 순서</b> — dbs 에 먼저, 성공한 뒤에 문의를 닫는다. 거꾸로 하면
 *      넘긴 적 없는데 넘긴 것으로 남는다
 *   ③ <b>없는 이름을 지어내지 않는다</b> — 설계사 목록을 못 읽으면 넘기기를
 *      아예 안 세운다 (1번)
 *
 * 바깥 서버를 한 번도 안 부릅니다. 갈래는 fast.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
let bad = 0, n = 0;
function ok(c, w) { n++; if (!c) { bad++; console.log('  ✗ ' + w); } }

const page = fs.readFileSync(path.join(R, '광고성과.html'), 'utf8');
const rv = fs.readFileSync(path.join(R, 'netlify/functions/ad-review.js'), 'utf8');
const sql = fs.readdirSync(R).filter(f => /^migration_.*\.sql$/.test(f))
  .map(f => fs.readFileSync(path.join(R, f), 'utf8')).join('\n')
  + fs.readFileSync(path.join(R, 'supabase_schema.sql'), 'utf8');

/* ── 0. 칸이 서 있나 ─────────────────────────────────── */
ok(/id="hoCard"/.test(page), '「넘길 차례」 칸이 없습니다');
ok(/function hoLoad\(\)/.test(page) && /function hoSend\(/.test(page), 'hoLoad·hoSend 가 없습니다');
/* ⚠️ <b>글자 모양을 보지 말고 부르는지를 봅니다.</b> 2026-11-29 에 load() 가
   여러 부름을 Promise.all 로 묶자 「hoLoad();」 의 세미콜론이 사라져 이 자가
   빨간불을 켰습니다 — 화면은 멀쩡히 읽고 있었습니다 (8번 — 헛것). */
const loadFn = (page.match(/async function load\(\)[\s\S]*?\n}\n/) || [''])[0];
ok(loadFn !== '', 'load() 를 못 찾았습니다');
ok(/hoLoad\(\)/.test(loadFn), '화면을 열 때 「넘길 차례」 를 안 읽습니다');

const send = (page.match(/async function hoSend\(r\)[\s\S]*?\n}/) || [''])[0];
ok(send !== '', 'hoSend 를 못 찾았습니다');

/* ── 1. 실명이 광고 표에 남지 않나 (3번) ─────────────── */
/* ⚠️ <b>update 가 이제 둘입니다</b> — 메타 리드 줄을 닫는 것과 수기 문의
   줄을 닫는 것. 첫 번째만 보면 다른 쪽으로 실명이 새도 모릅니다. 둘 다 봅니다.
   ⚠️ 그리고 <b>지우는 것과 적는 것은 다릅니다.</b> 2026-11-29 에 리드 줄에서
   실명을 지우는 「phone: null」 을 이 자가 「적는다」 고 고발했습니다 —
   정반대입니다. 헛것을 잡는 점검은 안 잡는 점검보다 나쁩니다(8번).
   ★ <b>값을 넣는 것만</b> 잡습니다. null 로 지우는 것은 통과입니다. */
const upds = (send.match(/\.update\(\{[\s\S]*?\}\)/g) || []);
ok(upds.length >= 1, '들어온 줄을 닫는 update 를 못 찾았습니다');
upds.forEach((u, i) => {
  ok(!/customer_name\s*:(?!\s*null)/.test(u),
    '★★ update ' + (i + 1) + ' 이 광고 표에 실명을 적습니다 (3번)');
  ok(!/\bphone\s*:(?!\s*null)/.test(u),
    '★★ update ' + (i + 1) + ' 이 광고 표에 연락처를 적습니다 (3번)');
  ok(!/:\s*nm\b/.test(u),
    '★★ update ' + (i + 1) + ' 이 적은 이름을 그대로 광고 표에 넣습니다 (3번)');
  ok(/alias:\s*osMaskNm\(/.test(u),
    'update ' + (i + 1) + ' 이 가린 이름을 안 넣습니다 — alias 는 osMaskNm 을 지나야 합니다');
  ok(/stage:\s*["']배정["']/.test(u),
    'update ' + (i + 1) + ' 뒤에도 그 줄이 「넘길 차례」 에 남습니다');
});
/* ★ 리드 줄은 넘긴 뒤 실명·연락처를 <b>지워야</b> 합니다 — 두 곳에 남지 않게 */
const leadUpd = (send.match(/from\("ad_leads"\)\.update\(\{[\s\S]*?\}\)/) || [''])[0];
if (leadUpd) {
  ok(/full_name:\s*null/.test(leadUpd) && /phone:\s*null/.test(leadUpd),
    '★★ 넘긴 뒤에도 리드 줄에 실명·연락처가 그대로 남습니다 (3번)');
}

/* 가리는 자가 실제로 가리나 — 「홍길동」 으로만 잽니다 (CLAUDE.md 3번) */
const mk = (page.match(/function osMaskNm\(n\)[\s\S]*?\n}/) || [''])[0];
ok(mk !== '', 'osMaskNm 을 못 찾았습니다');
const osMaskNm = new Function('return (' + mk.replace(/^function osMaskNm/, 'function') + ')')();
[['홍길동', '홍○동'], ['홍길동남', '홍○○남'], ['홍길', '홍○'], ['홍', '홍'], ['', '']]
  .forEach(([a, b]) => ok(osMaskNm(a) === b,
    '이름 가리기가 틀립니다 — ' + JSON.stringify(a) + ' → ' + JSON.stringify(osMaskNm(a)) + ' (' + b + ' 이어야)'));
ok(osMaskNm('홍길동').indexOf('길') < 0, '★ 가린 이름에 가운데 글자가 그대로 남습니다');

/* ── 2. 쓰는 순서 ─────────────────────────────────────── */
const iDbs = send.indexOf('from("dbs")');
const iInq = send.indexOf('from("ad_inquiries")');
ok(iDbs > 0 && iInq > 0, 'dbs·ad_inquiries 두 곳에 쓰지 않습니다');
ok(iDbs < iInq,
  '★★ 문의를 먼저 닫고 배정을 나중에 합니다 — 배정이 실패하면 넘긴 적 없는데 넘긴 것으로 남습니다');
ok(/if \(e1\) throw e1;/.test(send), '배정이 실패해도 그냥 지나갑니다');
ok(/btn\.disabled = true/.test(send), '두 번 눌리면 두 번 배정됩니다');

/* ── 3. 지어내지 않나 (1번) ───────────────────────────── */
const html = (page.match(/function hoHtml\(rows\)[\s\S]*?\n}/) || [''])[0];
ok(/!HO_FP\.length/.test(html), '★ 설계사 목록이 비어도 넘기기를 세웁니다 — 아무나 배정될 수 있습니다');
ok(/지어내지 않습니다|안 세웠습니다/.test(html), '왜 못 세우는지 말하지 않습니다');
ok(/if \(!nm \|\| !fp\)/.test(send), '이름·설계사가 비어도 넘깁니다');
ok(/넘길 것이 없습니다/.test(html), '넘길 것이 없을 때 빈 칸만 섭니다');

/* ── 4. dbs 에 넣는 칸이 전부 있는 칸인가 ─────────────── */
const ins = (send.match(/from\("dbs"\)\.insert\(\[\{[\s\S]*?\}\]\)/) || [''])[0];
ok(ins !== '', 'dbs insert 를 못 찾았습니다');
const dbsCols = new Set();
const m = sql.match(/create table if not exists public\.dbs \(([\s\S]*?)\n\);/);
ok(!!m, 'dbs 의 적힌 정의를 못 찾았습니다');
if (m) m[1].split('\n').forEach(l => { const k = l.trim().match(/^([a-z_]+)\s/); if (k) dbsCols.add(k[1]); });
const used = [...ins.matchAll(/^\s*([a-z_]+):/gm)].map(x => x[1]);
ok(used.length >= 4, 'dbs 에 넣는 칸을 못 읽었습니다 (' + used.length + '개)');
used.forEach(c => ok(dbsCols.has(c), 'dbs 에 없는 칸 「' + c + '」 에 넣습니다 — 그 값만 조용히 빠집니다'));
ok(used.indexOf('assigned_to') >= 0 && used.indexOf('customer_name') >= 0,
  '받는 설계사나 고객 이름을 안 넣습니다');

/* ── 4-1. 설계사 목록이 부르는 칸도 있는 칸인가 ───────────
   ⚠️ 아무도 .select() 의 칸 목록을 안 봅니다. 2026-11-29 에 재어 보니
   없는 칸을 더 받아도 어느 점검도 안 울었습니다. profiles 의 active 를
   누가 지우면 <b>목록이 조용히 비고</b>, 그러면 ③ 규칙대로 넘기기 단추가
   아예 안 섭니다 — 직원은 왜 안 되는지 모릅니다(1번). */
const fpSel = (page.match(/from\("profiles"\)[\s\S]{0,200}?\.order\([^)]*\)/) || [''])[0];
ok(fpSel !== '', '설계사 목록을 받는 자리를 못 찾았습니다');
const pfCols = new Set();
const pm = sql.match(/create table if not exists public\.profiles \(([\s\S]*?)\n\);/);
ok(!!pm, 'profiles 의 적힌 정의를 못 찾았습니다');
if (pm) pm[1].split('\n').forEach(l => { const k = l.trim().match(/^([a-z_]+)\s/); if (k) pfCols.add(k[1]); });
const pfUsed = new Set();
((fpSel.match(/\.select\("([^"]*)"\)/) || ['', ''])[1] || '')
  .split(',').map(x => x.trim()).filter(Boolean).forEach(c => pfUsed.add(c));
[...fpSel.matchAll(/\.(?:eq|order)\(\s*"([a-z_]+)"/g)].forEach(x => pfUsed.add(x[1]));
ok(pfUsed.size >= 4, '설계사 목록이 부르는 칸을 못 읽었습니다 (' + pfUsed.size + '개)');
pfUsed.forEach(c => ok(pfCols.has(c),
  '★ profiles 에 없는 칸 「' + c + '」 을 부릅니다 — 목록이 조용히 비고 넘기기가 안 섭니다'));

/* ── 5. 저녁 점검이 묵은 문의를 짚나 ──────────────────── */
const RV = require(path.join(R, 'netlify/functions/ad-review.js'))._rules;
const F = { v7: 900, r7: 300, cta7: 40, v21: 2000, spend7: 400, inq: 2, places: [] };
const 묵음 = RV.judge(Object.assign({}, F, { stuck: 3, stuckOldest: '2026-11-20' }), [], '돌아감');
ok(/안 넘어갔습니다/.test(묵음), '★ 저녁 점검이 묵은 문의를 안 짚습니다');
ok(/2026-11-20/.test(묵음), '언제부터 묵었는지 안 말합니다');
ok(!/안 넘어갔습니다/.test(RV.judge(Object.assign({}, F, { stuck: 0 }), [], '돌아감')),
  '묵은 것이 없는데도 말합니다 (8번 — 헛것)');
ok(RV.asksOf([], Object.assign({}, F, { stuck: 3 }), '돌아감').some(x => /넘기기/.test(x)),
  '부탁 목록에 「넘기기」 가 없습니다');
ok(RV.asksOf([], Object.assign({}, F, { stuck: 0 }), '돌아감').every(x => !/넘기기/.test(x)),
  '묵은 것이 없는데 넘기라고 합니다');
ok(/stage=eq\.inq/.test(rv), '저녁 점검이 아직 안 넘어간 것만 세지 않습니다');

console.log(bad ? '\n✗ 넘길 차례 — ' + bad + '/' + n + ' 어긋남'
                : '✓ 넘길 차례 — ' + n + '가지 맞음');
process.exit(bad ? 1 : 0);

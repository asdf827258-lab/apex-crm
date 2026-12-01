#!/usr/bin/env node
/* 🏆 600클럽 · ☀️ 9:10 미팅 (판 X667 · 사장님 말씀 2026-12-01
   「아침 문화 미팅은 심플하게 TA할분 AP PC CS * CRM으로 확인후 아침 9시 10분 미팅 월-목 /
    매일 600클럽을 기록하는 캘린더도 만들어주고」 → 「CRM의 활용으로 연계해서 해줘」)

   브라우저 없이 글로만 봅니다 (fast). 지키는 것 —
   ① 점수표가 포스터 그대로인가 — TA 1 · 얼찍 3 · 초회상담 4 · 동행상담 10 · 계약체결 5 ·
      증권전달 3 · 소개 2 · SNS 5 · 지점원 면담 5 · 채용미팅 20 / 예외 10 · 36 · 36.
      600클럽 = 600P(지점장 800P) · 300클럽 = 300P(지점장 400P).
      한 칸이 바뀌면 팀 전체의 「달성 · 경고」 가 달라집니다.
   ② 점수표는 한 곳 — club600.html 의 C6_ACTS 뿐. 서버(migration) 에 점수 숫자가 없나 (5번).
   ③ 메뉴에서 열리나 — AR_CAT 에 club 한 줄 · arBodyHtml 이 c6Html 로 · c6Html 이
      /club600.html?v=APP_BUILD 를 띄우나(판 번호 없이 띄우면 옛 판이 남습니다).
   ④ 고객 이름이 안 새나 — 9:10 표가 dbs 에서 이름 · 전화 칸을 안 받나 (3번).
   ⑤ 서버를 되풀이해 안 부르나 — setInterval 이 없나 (7번).
   ⑥ 서버 문 — RLS 를 켜고, 읽기는 tp_can_read 하나로 묻고, anon 에서 거두고,
      SQL 에 -- 주석이 없나 (9번).
   ⑦ 흰색 고정 — data-theme="light" · color-scheme light.                         */
'use strict';
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(R, f), 'utf8');
let bad = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };

const page = read('club600.html');
const idx = read('app/index.html');
const sql = read('migration_90_club_days.sql');

/* ① ② 점수표 */
const WANT = { ta: 1, eol: 3, cho: 4, dong: 10, con: 5, pol: 3, intro: 2, sns: 5, face: 5, rec: 20, eh: 10, ef: 36, ev: 36 };
const got = {};
(page.match(/\{\s*k:\s*'(\w+)',\s*n:\s*'[^']*',\s*p:\s*(\d+)/g) || []).forEach(s => {
  const m = s.match(/k:\s*'(\w+)'[\s\S]*p:\s*(\d+)/); got[m[1]] = +m[2];
});
Object.keys(WANT).forEach(k => ok(got[k] === WANT[k], `점수 ${k} = ${WANT[k]}P (지금 ${got[k]})`));
ok(Object.keys(got).length === Object.keys(WANT).length, `점수 항목 수 ${Object.keys(WANT).length} (지금 ${Object.keys(got).length})`);
ok(/C6_GOAL\s*=\s*\{\s*300:\s*\{\s*tfa:\s*300,\s*bm:\s*400\s*\},\s*600:\s*\{\s*tfa:\s*600,\s*bm:\s*800\s*\}\s*\}/.test(page), '목표 300/400 · 600/800');
ok((page.match(/const C6_ACTS\s*=/g) || []).length === 1, '점수표 C6_ACTS 는 한 벌');
ok(!/\b(ta|eol|cho|dong)\b[^\n]*\b(1|3|4|10)\b[^\n]*p(oint)?s?/i.test(sql.replace(/\/\*[\s\S]*?\*\//g, '')), '서버(SQL)에는 점수 숫자가 없다');

/* ③ 메뉴 */
ok(/\['club','🏆','600클럽 · 9:10 미팅',[^\]]*'all'\]/.test(idx), 'AR_CAT 에 club 한 줄 (all)');
ok(/if\(cat==='club'\)return c6Html\(\);/.test(idx), 'arBodyHtml 이 club → c6Html');
ok(/function c6Html\(\)\{[\s\S]{0,600}?\/club600\.html\?v='\+encodeURIComponent\(v\)/.test(idx), 'c6Html 이 /club600.html?v=APP_BUILD 를 띄운다');
ok((idx.match(/function c6Html\(/g) || []).length === 1, 'c6Html 은 한 곳');

/* ④ 고객 이름 */
const dbsSel = (page.match(/from\('dbs'\)\.select\('([^']*)'\)/) || [])[1];
ok(dbsSel !== undefined, 'dbs 를 읽는 자리가 있다');
ok(dbsSel !== undefined && !/customer_name|phone|memo|region/.test(dbsSel), `dbs 에서 이름 · 전화 · 메모를 안 받는다 (${dbsSel})`);

/* ⑤ 되풀이 */
ok(!/setInterval\s*\(/.test(page), 'setInterval 이 없다');

/* ⑥ 서버 문 */
ok(/alter table public\.club_days enable row level security/.test(sql), 'RLS 켬');
ok(/for select to authenticated\s+using \(public\.tp_can_read\(member_id\)\)/.test(sql), '읽기는 tp_can_read 하나');
ok(/revoke all on public\.club_days from anon/.test(sql), 'anon 에서 거둠');
ok(/revoke all on function public\.club_days_guard\(\) from public, anon/.test(sql), '새 함수도 public · anon 에서 거둠');
ok(!/^\s*--/m.test(sql) && !/[^'\-]--\s/.test(sql.replace(/\/\*[\s\S]*?\*\//g, '')), 'SQL 에 -- 주석이 없다');

/* ⑦ 흰색 */
ok(/<html data-theme="light"/.test(page) && /<meta name="color-scheme" content="light"/.test(page), '흰색 고정');

console.log(bad ? `\n✗ ${bad}곳` : '\n✓ 600클럽 · 9:10 미팅 — 이상 없음');
process.exit(bad ? 1 : 0);

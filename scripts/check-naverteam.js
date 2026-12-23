#!/usr/bin/env node
/* 🟢👥 네이버 일정 — 팀원 이름이 든 줄은 그 팀원에게 · 아침 8시 · 30분 전 알람 (판 X1015)
 *
 * 사장님 말씀 (2026-12-17) 「내꺼 네이버캘린더에 있는 스케줄을 모두 불러와서 여기에도 연동시켜서
 *   각자 이름에 맞게 띄어줘야만해 … 각자 할일들을 알람을 미리 계속 띄어줘야만해」
 *   → 고르심 「제목에 이름 들면 그 팀원」.
 *
 * 브라우저 없음 · 진짜 서버 없음 — fetch 를 가짜로 바꿔 끼워 서버가 무엇을 읽고 무엇을 적는지만 봅니다.
 *
 * [1] 누구 것인가 (app/naver-rule.js 한 곳)
 *   ★★ 제목에 팀원 이름이 들면 그 팀원 몫 · 사장님 본인 · 쉬는 팀원은 안 셈
 *   ★★ 이름이 같은 팀원이 둘이면 <b>아무에게도 안 보냄</b>(누구 것인지 모르면 모른다고 · 1번)
 *   ★★ 두 글자 이름이 다른 낱말 안에 묻혀 있으면 안 셈(「이영」 ≠ 「이영업」) · 뒤에 님 · 팀장은 셈
 * [2] 알람 글
 *   ★★ 8시에만 「오늘 네이버 일정」 · 오늘 것이 없으면 안 보냄(「0건」 알람은 방해)
 *   ★★ 30분 전 — 깨어난 시각 +30 ~ +59분 것만(30분마다 깨므로 한 번만)
 *   ★★ 잠긴 화면 글은 가림(전화번호 · 「○○님」)
 * [3] 서버가 적는 자리 (scripts/naver-run.js shareTeam)
 *   ★★ 팀원 본인 칸(apex_user_kv · apex_naver_cal_v1 · src:'team')에 <b>자기 줄만</b>
 *   ★★ 팀원이 따로 적어 둔 칸(src 가 team 이 아님)은 안 덮음 · 몫이 없어진 팀원은 빈 목록으로 비움
 * [4] 알람을 보내는 자리 (scripts/push-core.js naverPush · promise-cron)
 *   ★★ 칸 주인 본인에게만 · 깨진 칸은 건너뜀(bad) · promise-cron 이 30분마다 부름 · netlify.toml 이 규칙 파일을 함수에 실어 보냄
 */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };

const V = require(path.join(ROOT, 'app/naver-rule.js'));
const OWN = '00000000-0000-0000-0000-00000000000a';
const PEOPLE = [{ id: OWN, name: '윤사장' }, { id: 'm1', name: '홍길동' }, { id: 'm2', name: '이영' }, { id: 'm3', name: '박하나' }, { id: 'm4', name: '박하나' },
  { id: 'm5', name: '최쉼', active: false }, { id: 'm6', name: '홍판서' }];
const D = '2026-12-18';
const ITEMS = [
  { d: D, hm: '10:00', t: '홍길동 교육 동행' }, { d: D, hm: '14:00', t: '이영업 회의' }, { d: D, hm: '15:00', t: '이영님 증권전달 010-1234-5678' },
  { d: D, hm: '16:00', t: '박하나 면담' }, { d: D, hm: '17:00', t: '윤사장 본사' }, { d: D, hm: '', t: '최쉼 휴가', ad: true }, { d: '2026-12-19', hm: '09:00', t: '홍길동 시험' }];

console.log('🟢👥 네이버 일정 — 이름별로 · 8시 · 30분 전 (판 X1015)');
console.log('\n[1] 누구 것인가');
const S = V.split(ITEMS, PEOPLE, OWN);
is((S.mine.m1 || []).map(x => x.t).join('|') === '홍길동 교육 동행|홍길동 시험', '홍길동 — 제목에 이름이 든 두 줄만(다른 날 것도)');
is((S.mine.m2 || []).map(x => x.t).join('|') === '이영님 증권전달 010-1234-5678', '두 글자 「이영」 — 「이영님」 은 셈 · 「이영업 회의」 는 안 셈');
is(!S.mine.m3 && !S.mine.m4 && S.dup.indexOf('박하나') >= 0, '이름이 같은 팀원 둘(박하나) — 아무에게도 안 보냄 · 겹친 이름으로 남김');
is(!S.mine[OWN] && !S.mine.m5 && !S.mine.m6, '사장님 본인 · 쉬는 팀원 · 이름이 안 든 팀원 — 몫 없음');
is(V.nameHit('홍판서팀장 미팅', '홍판서') && !V.nameHit('홍판서', '판서') && V.nameHit('이영 팀장', '이영'), '세 글자 이름은 붙어 있어도 · 두 글자는 띄어 있거나 님 · 팀장이 뒤에 붙을 때만');

console.log('\n[2] 알람 글');
const mine = S.mine.m2;
is(V.slotPush(ITEMS, 7, D) === null && V.slotPush(ITEMS, 12, D) === null, '8시가 아니면 아침 알람 없음');
const sp = V.slotPush(ITEMS, 8, D);
is(!!sp && /🟢 오늘 네이버 일정 6건/.test(sp.title) && /^종일 /.test(sp.body) && /외 2건/.test(sp.body) && sp.go === 'mycal', '8시 — 「🟢 오늘 네이버 일정 n건」 · 종일 먼저 · 넷까지 · 누르면 달력');
is(V.slotPush([{ d: '2026-12-19', hm: '09:00', t: '내일 일' }], 8, D) === null, '오늘 것이 없으면 안 보냄(「0건」 알람은 방해)');
is(/팀 네이버 일정/.test((V.slotPush(mine, 8, D, true) || {}).title || ''), '팀원 칸(src:team)이면 「팀 네이버 일정」 — 사장님 달력에서 온 것이라 밝힘');
const so = V.soonPush(ITEMS, D, 14 * 60 + 30);
is(!!so && so.title === '⏰ 15:00 이*님 증권전달 010-****-****', '30분 전 — 14:30 에 깨면 15:00 하나 · 이름 · 전화번호 가림 ← ' + (so && so.title));
is(V.soonPush(ITEMS, D, 14 * 60) === null && (V.soonPush(ITEMS, D, 15 * 60 + 30) || {}).n === 1, '창은 +30 ~ +59분 — 14:00 엔 없음(14:30~14:59 비어 있음) · 15:30 엔 16:00 하나');

(async () => {
  console.log('\n[3] 서버가 적는 자리 — 팀원 본인 칸에 자기 줄만');
  const writes = [];
  const KV0 = [{ user_id: 'm6', v: JSON.stringify({ ok: true, src: 'team', items: [{ d: D, hm: '', t: '지난 일정' }] }) },   /* 몫이 없어짐 → 비움 */
    { user_id: 'm2', v: JSON.stringify({ ok: true, items: [{ d: D, t: '내가 따로 둔 칸' }] }) }];                               /* 팀원 본인 것 → 안 덮음 */
  global.fetch = async (u, o) => {
    const url = String(u), m = (o && o.method) || 'GET';
    let body = '[]';
    if (/\/profiles\?/.test(url)) body = JSON.stringify(PEOPLE);
    else if (/apex_user_kv\?k=eq\.apex_naver_cal_v1/.test(url) && m === 'GET') body = JSON.stringify(KV0);
    else if (m === 'POST') { writes.push(JSON.parse(o.body)); body = ''; }
    return { ok: true, status: 200, text: async () => body };
  };
  const R = require(path.join(ROOT, 'scripts/naver-run.js'));
  const r = await R.shareTeam(OWN, ITEMS);
  const w = id => writes.filter(x => x.user_id === id)[0];
  const w1 = w('m1'), v1 = w1 && JSON.parse(w1.v);
  is(r.ok && !!w1 && w1.k === 'apex_naver_cal_v1' && v1.src === 'team' && v1.items.length === 2 && v1.items.every(x => /홍길동/.test(x.t)), '홍길동 칸 — 같은 칸 이름(apex_naver_cal_v1) · src:team · 자기 이름이 든 두 줄만');
  is(!w('m2') && r.kept === 1, '팀원이 따로 적어 둔 칸(src 가 team 이 아님)은 안 덮음');
  const w6 = w('m6');
  is(!!w6 && JSON.parse(w6.v).items.length === 0 && r.cleared === 1, '몫이 없어진 팀원(홍판서)은 빈 목록으로 비움 — 지난 줄이 안 남음');
  is(!w(OWN) && !w('m3') && !w('m4') && !w('m5'), '사장님 칸은 여기서 안 건드림 · 겹친 이름 · 쉬는 팀원 칸도 안 적음');
  const RUN = fs.readFileSync(path.join(ROOT, 'scripts/naver-run.js'), 'utf8');
  is(/out\.report\.team = await shareTeam\(owner, out\.items\)/.test(RUN) && /catch \(e\) \{ out\.report\.errs\.push\('팀원 몫을 못 적었어요'\)/.test(RUN),
    '30분 판(받기 뒤)마다 나눔 · 못 해도 사장님 동기화는 그대로 · 까닭만 남김(1번)');

  console.log('\n[4] 알람을 보내는 자리');
  const KV1 = [{ user_id: OWN, v: JSON.stringify({ ok: true, items: ITEMS }) }, { user_id: 'm1', v: JSON.stringify({ ok: true, src: 'team', items: S.mine.m1 }) },
    { user_id: 'm9', v: '{깨짐' }];
  global.fetch = async (u) => ({ ok: true, status: 200, text: async () => (/apex_user_kv\?k=eq\.apex_naver_cal_v1/.test(String(u)) ? JSON.stringify(KV1) : '[]') });
  const P = require(path.join(ROOT, 'scripts/push-core.js'));
  const a = await P.naverPush(8, { min: 0, today: D, dry: true });
  is(a.ok && a.people === 2 && a.bad === 1 && /팀 네이버 일정 1건/.test(a.out.get('m1')[0].title) && /네이버 일정 6건/.test(a.out.get(OWN)[0].title), '8시 — 사장님 · 홍길동 각자 자기 것만 · 깨진 칸은 건너뜀(bad 1)');
  const b = await P.naverPush(9, { min: 30, today: D, dry: true });
  is(b.ok && b.people === 2 && b.out.has(OWN) && /⏰ 10:00 홍길동 교육 동행/.test(b.out.get('m1')[0].title) && b.out.get('m1').length === 1,
    '9:30 판 — 10:00 일정 30분 전 알람이 그 줄을 가진 사람에게(사장님 · 홍길동)');
  const CR = fs.readFileSync(path.join(ROOT, 'netlify/functions/promise-cron.js'), 'utf8'), TOML = fs.readFileSync(path.join(ROOT, 'netlify.toml'), 'utf8');
  is(/n = await P\.naverPush\(h, \{ min: min \}\)/.test(CR) && /included_files = \[[^\]]*"app\/naver-rule\.js"/.test(TOML), 'promise-cron(30분마다)이 부름 · netlify.toml 이 naver-rule.js 를 함수에 실어 보냄');

  console.log(bad ? '\n✗ ' + bad + '건 어긋남' : '\n✓ 네이버 일정이 이름별로 나뉘고 · 8시 · 30분 전에 그 사람 폰에만 갑니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('  ✗ 터짐 — ' + (e && e.stack || e)); process.exit(1); });

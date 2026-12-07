/* ═══════════════════════════════════════════════════════════
   check-navercal.js — 🟢 <b>네이버 캘린더 ↔ 내 캘린더</b>가 말한 대로 도나 (판 X635)

   사업단장 말씀 (2026-11-29) — 「내꺼 캘린더에 입력하면 네이버캘린더가 뜨고,
   네이버캘린더 내꺼 내용이 내꺼 캘린더에 뜨도록」.

   ── 보는 것 (브라우저 · 네이버 없이 · 몇 초) ─────────────────────────
     [1] ★★ 네이버 글 읽기 — 한국 시각(TZID · UTC Z) · 종일 · 여러 날 · 매주 반복(BYDAY) · 빠진 날(EXDATE) ·
          바뀐 회차(RECURRENCE-ID) · 취소 · 우리가 넣은 apexcrm- 는 다시 안 들여옴
     [2] ★★ 네이버로 보내는 글 — 고객 이름 · 전화번호 가림 · 75바이트 접기 · 시각 있는 일 1시간 · 종일
     [3] ★★ 한 판 — 두 번째 판은 다시 안 받음 · 바뀐 것만 고침 · 없어진 것만 지움 · <b>남의 일정은 절대 안 지움</b> ·
          한 판에 MAX_WRITES 까지 · 달력이 없으면 지어내지 않고 까닭을 남김
     [4] ★  화면 — mcalItems 에 🟢 를 더함 · 「이번 달 통째로 넣기」 파일에는 안 담음 · 칸이 없으면 아무것도 안 더함
     [5] ★  이음 — 예약(10 · 40분) · 설정 전이면 아무것도 안 함 · 가리기를 못 읽으면 안 보냄 · 칸 이름이 apex_ 규칙 · 앱은 index.html 한 줄
     [6] ★★ 되돌림 — apexcrm- 거름을 빼면 · 가리기를 빼면 · 지우기 거름을 빼면 이 자가 웁니다 (8번)
   ═══════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const CORE = rd('scripts/naver-core.js'), FN = rd('netlify/functions/naver-sync.js'), UI = rd('app/naver-cal.js');
const RUN = rd('scripts/naver-run.js'), TFN = rd('netlify/functions/todo-naver.js');
const TOML = rd('netlify.toml'), IX = rd('app/index.html');
function coreOf(src) { const box = { module: { exports: {} }, require, Buffer, console }; vm.runInNewContext(src, box); return box.module.exports; }
const N = coreOf(CORE);
const M = require(path.join(ROOT, 'app/promise-rule.js'));
const T = '2026-11-30';

const ics = (body) => 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\n' + body + 'END:VCALENDAR\r\n';
const ev = (s) => 'BEGIN:VEVENT\r\n' + s + 'END:VEVENT\r\n';
/* ── [1] 읽기 ─────────────────────────────────────────────────── */
console.log('[1] 네이버 글 읽기');
const A = N.parseIcs(ics(ev('UID:a\r\nSUMMARY:치과 예약\\, 오후\r\nDTSTART;TZID=Asia/Seoul:20261201T143000\r\nDTEND;TZID=Asia/Seoul:20261201T153000\r\nBEGIN:VALARM\r\nTRIGGER:-PT10M\r\nDESCRIPTION:알람\r\nEND:VALARM\r\n')));
is(A.length === 1 && A[0].s.d === '2026-12-01' && A[0].s.hm === '14:30' && A[0].sum === '치과 예약, 오후', 'TZID 한국 시각 · 글 풀기(\\,) · 알람(VALARM) 은 건너뜀');
const B = N.parseIcs(ics(ev('UID:b\r\nSUMMARY:회의\r\nDTSTART:20261201T230000Z\r\n')));
is(B[0].s.d === '2026-12-02' && B[0].s.hm === '08:00', 'UTC(Z) 23:00 → 한국 다음 날 08:00');
const C = N.parseIcs(ics(ev('UID:c\r\nSUMMARY:휴가\r\nDTSTART;VALUE=DATE:20261202\r\nDTEND;VALUE=DATE:20261205\r\n')));
const Cx = N.expand(C, T, '2026-12-31');
is(Cx.length === 3 && Cx.every(x => x.ad) && Cx.map(x => x.d).join() === '2026-12-02,2026-12-03,2026-12-04', '여러 날 종일 — 끝 전날까지 사흘');
const W = N.parseIcs(ics(ev('UID:w\r\nSUMMARY:주간회의\r\nDTSTART;TZID=Asia/Seoul:20261201T090000\r\nRRULE:FREQ=WEEKLY;BYDAY=TU,TH;UNTIL=20261217T000000Z\r\nEXDATE;TZID=Asia/Seoul:20261208T090000\r\n') +
  ev('UID:w\r\nRECURRENCE-ID;TZID=Asia/Seoul:20261210T090000\r\nSUMMARY:주간회의(옮김)\r\nDTSTART;TZID=Asia/Seoul:20261210T150000\r\n')));
const Wx = N.expand(W, T, '2026-12-31');
is(Wx.map(x => x.d + ' ' + x.hm).join() === '2026-12-01 09:00,2026-12-03 09:00,2026-12-10 15:00,2026-12-15 09:00,2026-12-17 09:00',
  '매주 화·목 · 빠진 날(12/8) · 바뀐 회차(12/10 15시) · 끝(UNTIL) — ' + Wx.map(x => x.d.slice(5) + ' ' + x.hm).join(' / '));
const X = N.parseIcs(ics(ev('UID:x\r\nSUMMARY:취소됨\r\nSTATUS:CANCELLED\r\nDTSTART;VALUE=DATE:20261203\r\n') + ev('UID:apexcrm-my-1\r\nSUMMARY:우리가 넣은 것\r\nDTSTART;VALUE=DATE:20261203\r\n')));
is(N.expand(X, T, '2026-12-31').length === 0, '취소된 일정 · 우리가 넣은 apexcrm- 일정은 안 들여옴(겹침 방지)');
is(N.expand(N.parseIcs(ics(ev('UID:biseo-todo-1\r\nSUMMARY:📋 할 일 3\r\nDTSTART;VALUE=DATE:20261203\r\n') + ev('UID:biseo-ab12\r\nSUMMARY:☀️ 브리핑\r\nDTSTART;TZID=Asia/Seoul:20261203T080000\r\n') + ev('UID:human2\r\nSUMMARY:사람 일정\r\nDTSTART;VALUE=DATE:20261203\r\n'))), T, '2026-12-31').map(x => x.t).join() === '사람 일정', 'PC 카톡 비서 일정(biseo-)은 안 들여옴 — 할 일 · 브리핑은 비서 몫');
is(N.expand(N.parseIcs(ics(ev('UID:m\r\nSUMMARY:월급날\r\nDTSTART;VALUE=DATE:20260131\r\nRRULE:FREQ=MONTHLY\r\n'))), T, '2027-03-31').map(x => x.d).join() === '2026-12-31,2027-01-31,2027-03-31',
  '매달 31일 — 31일 없는 달(2월)은 건너뜀(지어내지 않음)');

/* ── [2] 보내는 글 ─────────────────────────────────────────────── */
console.log('[2] 네이버로 보내는 글');
const want = N.desiredFrom([{ id: 'p1', d: '2026-12-01', hm: '10:00', t: '홍길동님 청구서류 010-1234-5678' }, { id: 'p2', d: '2026-12-02', hm: '', t: '지점 회의' }, { id: 'p3', d: '2025-01-01', t: '오래된 것' }],
  [{ id: 'd1', name: '홍길순', region: '대전', appt: '2026-12-03T15:30:00+00:00' }, { id: 'd2', name: '임꺽정', appt: '2026-11-01T10:00:00' }], M, T);
const leaks = s => /홍길동|홍길순|임꺽정|1234-5678/.test(String(s));
is(want.length === 3 && want.every(w => w.uid.indexOf('apexcrm-') === 0), '창 안의 것만 세 줄(지난 약속 · 오래된 일정 빠짐) · uid 는 모두 apexcrm-');
is(!want.some(w => leaks(w.t)) && want[0].t.indexOf('홍*동님') >= 0 && want[2].t === '📌 약속 — 홍*순님 · 대전', '고객 이름 · 전화번호 가림 — ' + want.map(w => w.t).join(' / '));
is(want[2].hm === '15:30' && want[1].hm === '', '약속 시각은 CRM 화면과 같은 자(앞 16자) · 시각 없는 일정은 종일');
const I1 = N.buildIcs(want[0], Date.UTC(2026, 10, 29));
is(/DTSTART;TZID=Asia\/Seoul:20261201T100000\r\nDTEND;TZID=Asia\/Seoul:20261201T110000/.test(I1) && /UID:apexcrm-my-p1/.test(I1) && /BEGIN:VTIMEZONE/.test(I1), '시각 있는 일 — 한국 시각 1시간 · 시간대 함께');
is(/DTSTART;VALUE=DATE:20261202\r\nDTEND;VALUE=DATE:20261203/.test(N.buildIcs(want[1])), '종일 — 다음 날까지');
is(N.buildIcs({ uid: 'apexcrm-my-z', d: T, hm: '', t: '가'.repeat(60) }).split('\r\n').every(l => Buffer.byteLength(l) <= 75), '긴 줄은 75바이트로 접음(한글 중간에서 안 자름)');

/* ── [3] 한 판 (가짜 네이버) ─────────────────────────────────────── */
console.log('[3] 한 판 — 가짜 네이버');
function fakeNaver(opt) {
  opt = opt || {};
  const files = Object.assign({
    '/cal/me/home/a.ics': { e: '"1"', d: ics(ev('UID:a\r\nSUMMARY:치과\r\nDTSTART;TZID=Asia/Seoul:20261201T143000\r\n')) },
    '/cal/me/home/mine.ics': { e: '"9"', d: ics(ev('UID:mine\r\nSUMMARY:사람이 만든 일정\r\nDTSTART;VALUE=DATE:20261202\r\n')) }
  }, opt.files || {});
  const log = [];
  const resp = (h, inner) => '<d:response><d:href>' + h + '</d:href><d:propstat><d:prop>' + inner + '</d:prop></d:propstat></d:response>';
  const dav = async (method, url, body, depth) => {
    log.push(method + ' ' + url);
    if (method === 'PROPFIND' && url === '/') return { status: 207, text: '<d:multistatus xmlns:d="DAV:">' + resp('/', '<d:current-user-principal><d:href>/p/me/</d:href></d:current-user-principal>') + '</d:multistatus>' };
    if (method === 'PROPFIND' && url === '/p/me/') return { status: 207, text: '<d:multistatus xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:caldav">' + resp('/p/me/', '<c:calendar-home-set><d:href>/cal/me/</d:href></c:calendar-home-set>') + '</d:multistatus>' };
    if (method === 'PROPFIND' && url === '/cal/me/') return { status: 207, text: '<D:multistatus xmlns:D="DAV:" xmlns:C="urn:ietf:params:xml:ns:caldav">' +
      '<D:response><D:href>/cal/me/home/</D:href><D:propstat><D:prop><D:resourcetype><D:collection/><C:calendar/></D:resourcetype><D:displayname>개인 스케줄</D:displayname><C:supported-calendar-component-set><C:comp name="VEVENT"/></C:supported-calendar-component-set></D:prop></D:propstat></D:response>' +
      '<D:response><D:href>/cal/me/todo/</D:href><D:propstat><D:prop><D:resourcetype><C:calendar/></D:resourcetype><D:displayname>할 일</D:displayname><C:supported-calendar-component-set><C:comp name="VTODO"/></C:supported-calendar-component-set></D:prop></D:propstat></D:response></D:multistatus>' };
    if (method === 'PROPFIND' && url === '/cal/me/home/') return { status: 207, text: '<d:multistatus xmlns:d="DAV:">' + Object.keys(files).map(h => resp(h, '<d:getetag>' + files[h].e.replace(/"/g, '&quot;') + '</d:getetag>')).join('') + '</d:multistatus>' };
    if (method === 'REPORT') {
      const hs = (body.match(/<d:href>([^<]*)<\/d:href>/g) || []).map(x => x.replace(/<\/?d:href>/g, ''));
      return { status: 207, text: '<d:multistatus xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:caldav">' + hs.map(h => resp(h, '<d:getetag>' + files[h].e + '</d:getetag><c:calendar-data>' + files[h].d.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</c:calendar-data>')).join('') + '</d:multistatus>' };
    }
    if (method === 'PUT') { files[url] = { e: '"p"', d: body }; return { status: 201, text: '' }; }
    if (method === 'DELETE') { delete files[url]; return { status: 204, text: '' }; }
    return { status: 404, text: '' };
  };
  return { dav, log, files };
}
(async () => {
  const F = fakeNaver();
  const r1 = await N.syncOnce({ dav: F.dav, today: T, state: {}, plans: [], appts: [], M });
  is(r1.items.length === 2 && r1.report.changed === 2 && r1.items[0].t === '치과', '첫 판 — 두 개 받음 · 할 일(VTODO) 목록은 안 씀 · 엔티티(&quot;) 풀기');
  F.log.length = 0;
  const r2 = await N.syncOnce({ dav: F.dav, today: T, state: r1.state, plans: [], appts: [], M });
  is(r2.report.changed === 0 && !F.log.some(l => /^REPORT/.test(l)) && !F.log.some(l => / \/$/.test(l)), '두 번째 판 — 다시 안 받음 · 달력 찾기도 안 함(기억)');
  F.files['/cal/me/home/a.ics'] = { e: '"2"', d: ics(ev('UID:a\r\nSUMMARY:치과(옮김)\r\nDTSTART;TZID=Asia/Seoul:20261202T100000\r\n')) };
  delete F.files['/cal/me/home/mine.ics'];
  const r3 = await N.syncOnce({ dav: F.dav, today: T, state: r2.state, plans: [], appts: [], M });
  is(r3.report.changed === 1 && r3.items.length === 1 && r3.items[0].t === '치과(옮김)', '네이버에서 고친 것 · 지운 것이 다음 판에 그대로 따라옴');
  const P = [{ id: 'p1', d: '2026-12-01', hm: '10:00', t: '홍길동님 상담' }];
  const r4 = await N.syncOnce({ dav: F.dav, today: T, state: r3.state, plans: P, appts: [], M });
  const put = Object.keys(F.files).filter(h => h.indexOf('/apexcrm-') >= 0);
  is(r4.report.put === 1 && put.length === 1 && put[0] === '/cal/me/home/apexcrm-my-p1.ics' && !leaks(F.files[put[0]].d), '내 일정 → 네이버 「개인 스케줄」 에 apexcrm- 로 · 이름 가림');
  const r5 = await N.syncOnce({ dav: F.dav, today: T, state: r4.state, plans: P, appts: [], M });
  is(r5.report.put === 0 && r5.items.length === 1, '안 바뀌면 다시 안 씀 · 우리가 넣은 것은 다시 안 들여옴');
  const r6 = await N.syncOnce({ dav: F.dav, today: T, state: r5.state, plans: [{ id: 'p1', d: '2026-12-01', hm: '11:00', t: '홍길동님 상담' }], appts: [], M });
  is(r6.report.put === 1 && /T110000/.test(F.files['/cal/me/home/apexcrm-my-p1.ics'].d), 'CRM 에서 시각을 고치면 네이버도 고침');
  F.files['/cal/me/home/human.ics'] = { e: '"h"', d: ics(ev('UID:human\r\nSUMMARY:사람 일정\r\nDTSTART;VALUE=DATE:20261203\r\n')) };
  const st7 = JSON.parse(JSON.stringify(r6.state)); st7.push['human'] = { h: 'x' };      /* 기억이 깨져 남의 uid 가 섞여도 */
  const r7 = await N.syncOnce({ dav: F.dav, today: T, state: st7, plans: [], appts: [], M });
  is(r7.report.del === 1 && !F.files['/cal/me/home/apexcrm-my-p1.ics'] && !!F.files['/cal/me/home/human.ics'], 'CRM 에서 지우면 네이버에서도 지움 — <b>사람 일정은 기억이 깨져도 안 지움</b>');
  const many = Array.from({ length: 55 }, (_, i) => ({ id: 'm' + i, d: '2026-12-0' + (1 + (i % 9)), hm: '', t: '일정 ' + i }));
  const r8 = await N.syncOnce({ dav: F.dav, today: T, state: r7.state, plans: many, appts: [], M });
  is(r8.report.put === N.MAX_WRITES && r8.report.left === 55 - N.MAX_WRITES, '한 판에 ' + N.MAX_WRITES + '개까지 · 남은 ' + r8.report.left + '개는 다음 판');
  const r9 = await N.syncOnce({ dav: F.dav, today: T, state: { cals: { '다른 달력': '/cal/x/' } }, plans: P, appts: [], M, pull: ['없는 달력'], push: '없는 달력' });
  is(r9.report.errs.length >= 2 && r9.report.put === 0, '달력이 없으면 지어내지 않고 까닭을 남김 — ' + r9.report.errs[0]);
  const dl = N.client('id', 'pw', async () => ({ status: 401, text: async () => '' }));
  let e401 = ''; try { await dl('PROPFIND', '/'); } catch (e) { e401 = e.message; }
  is(/401/.test(e401) && !/pw/.test(e401), '비밀번호가 틀리면 401 이라고 말함(비밀번호 글자는 안 남김)');

  /* ── [3b] 📋 할 일 → 네이버 (사업단장 「폰으로 APEX 할 일에다가만 하면 되는거고?」) ── */
  console.log('[3b] 📋 할 일 → 네이버');
  const TD = [{ id: 'a1', text: '홍길순님 서류 010-1234-5678', cat: '업무지원', due: '2026-12-01', time: '15:00' },
    { id: 'b2', text: '끝낸 일', cat: '개인', due: '2026-12-02', time: '09:00', done: true }, { id: 'c3', text: '날짜 없는 일' },
    { id: 'd4', text: '시각 없는 할 일', cat: '행정', due: '2026-12-01' }];
  const G = fakeNaver();
  const tf = h => (G.files['/cal/me/home/' + h + '.ics'] || {}).d || '';
  const t1 = await N.syncOnce({ dav: G.dav, today: T, state: {}, plans: P, appts: [], todos: TD, M });
  is(t1.report.put === 3 && /SUMMARY:🤝 홍\*순님 서류 010-\*\*\*\*-\*\*\*\*/.test(tf('apexcrm-todo-a1')) && /T150000/.test(tf('apexcrm-todo-a1')) &&
    /SUMMARY:✓ 🏠 끝낸 일/.test(tf('apexcrm-todo-b2')) && !tf('apexcrm-todo-c3') && !tf('apexcrm-todo-d4') && !leaks(tf('apexcrm-todo-a1')),
    '시각 있는 할 일(= 일정)만 네이버로(시각 · 칸 그림 · 이름 · 전화 가림) · 끝낸 것은 ✓ · 날짜 없는 것 · 시각 없는 것은 안 보냄(비서 「할 일」 위젯 몫)');
  G.log.length = 0;
  const t2 = await N.syncOnce({ dav: G.dav, today: T, state: t1.state, plans: [], appts: [], todos: [Object.assign({}, TD[0], { done: true })], M, noPull: true, only: N.TODO_PRE });
  is(t2.report.put === 1 && t2.report.del === 1 && /SUMMARY:✓ 🤝/.test(tf('apexcrm-todo-a1')) && !tf('apexcrm-todo-b2') && !!tf('apexcrm-my-p1') &&
    !G.log.some(l => /^REPORT/.test(l) || /^PROPFIND \/cal\/me\/home\//.test(l)),
    '저장 직후 판 — 할 일만 ✓ 고치고 지움 · 내 일정은 안 건드림 · 네이버 목록은 안 받음(몇 초)');
  const t3 = await N.syncOnce({ dav: G.dav, today: T, state: t2.state, plans: [], appts: [], todos: null, M });
  is(!!tf('apexcrm-todo-a1') && t3.report.del === 1 && !tf('apexcrm-my-p1'), '할 일 칸을 못 읽은 판(null) — 할 일 일정은 안 지움(「못 읽음」 을 「없음」 으로 안 침)');
  G.files['/cal/me/home/chk.ics'] = { e: '"c"', d: ics(ev('UID:chk\r\nSUMMARY:✓ 김○○ 상담\r\nDTSTART;TZID=Asia/Seoul:20261201T100000\r\n')) };
  const t4 = await N.syncOnce({ dav: G.dav, today: T, state: t3.state, plans: [], appts: [], todos: null, M });
  const ck = t4.items.filter(x => x.u === 'chk')[0];
  is(ck && ck.dn === 1 && t4.items.filter(x => x.u === 'a').every(x => x.dn === 0) && t4.items.every(x => x.u.indexOf('apexcrm-') !== 0),
    '네이버에서 제목 앞에 ✓ 를 붙이면 끝냄(dn) · uid 도 함께 받음 · 우리가 넣은 할 일은 다시 안 들여옴');

  /* ── [3c] ✓ 돌려받기 (판 X636 · 사업단장 「네이버 일정 내가 완료하면 그것도 연동 되게 되어있나?」) ── */
  console.log('[3c] ✓ 돌려받기 — 네이버에서 ✓ → 할 일 끝냄');
  const H = fakeNaver();
  const hf = h => (H.files['/cal/me/home/' + h + '.ics'] || {});
  const TD2 = [{ id: 'q1', text: '상담 준비', cat: '업무지원', due: '2026-12-01', time: '10:00' }, { id: 'q2', text: '서류', cat: '행정', due: '2026-12-01', time: '11:00' }];
  const u1 = await N.syncOnce({ dav: H.dav, today: T, state: {}, plans: [], appts: [], todos: TD2, M });
  const u2 = await N.syncOnce({ dav: H.dav, today: T, state: u1.state, plans: [], appts: [], todos: TD2, M });
  is(u1.report.doneBack.length === 0 && u2.report.doneBack.length === 0 && u2.state.push['apexcrm-todo-q1'].e === '"p"', '넣은 판 · 다음 판 — ✓ 가 없으면 돌려받을 것 없음(지문만 적어 둠)');
  H.files['/cal/me/home/apexcrm-todo-q1.ics'] = { e: '"u"', d: hf('apexcrm-todo-q1').d.replace('SUMMARY:', 'SUMMARY:✓ ') };
  const u3 = await N.syncOnce({ dav: H.dav, today: T, state: u2.state, plans: [], appts: [], todos: TD2, M });
  is(u3.report.doneBack.join() === 'q1' && u3.report.put === 0 && /SUMMARY:✓ /.test(hf('apexcrm-todo-q1').d), '네이버에서 ✓ 붙인 할 일만 돌려받음(q1) · 이 판엔 안 덮어씀(사람이 붙인 ✓ 그대로)');
  const u4 = await N.syncOnce({ dav: H.dav, today: T, state: u3.state, plans: [], appts: [], todos: [Object.assign({}, TD2[0], { done: true }), TD2[1]], M });
  is(u4.report.doneBack.length === 0 && u4.report.put === 1 && /SUMMARY:✓ 🤝 상담 준비/.test(hf('apexcrm-todo-q1').d), '다음 판 — 끝낸 할 일은 다시 안 셈 · 서버 꼴(✓ 🤝 …)로 고쳐 씀');
  const u5 = await N.syncOnce({ dav: H.dav, today: T, state: u4.state, plans: [], appts: [], todos: TD2, M, noPull: true, only: N.TODO_PRE });
  is(u5.report.doneBack.length === 0, '저장 직후 판(noPull)은 돌려받기 안 함(몇 초)');
  /* 할 일 칸 고쳐 쓰기 — 가짜 장부로 naver-run.markDone */
  const DOC = { todos: [{ id: 'q1', text: '상담 준비', done: false }, { id: 'q2', text: '서류', done: false }, { id: 'q3', text: '이미', done: true, doneAt: '2026-11-01T09:00' }], inbox: [{ x: 1 }], nvDone: { 'chk@2026-12-01': '2026-12-01T10:00' } };
  let wrote = null;
  const RB = { module: { exports: {} }, require: (m) => m === './naver-core.js' ? N : require(m), process: { env: { SUPABASE_SERVICE_ROLE_KEY: 'k' } }, console,
    fetch: async (u, o) => { if (o && o.method === 'POST') { wrote = JSON.parse(JSON.parse(o.body).v); return { ok: true, status: 201, text: async () => '' }; }
      const body = JSON.stringify([{ v: JSON.stringify(DOC) }]); return { ok: true, status: 200, text: async () => body }; } };
  vm.runInNewContext(RUN, RB);
  const nDone = await RB.module.exports.markDone('00000000-0000-0000-0000-000000000000', ['q1', 'q3', 'zz']);
  is(nDone === 1 && wrote && wrote.todos[0].done === true && wrote.todos[0].doneFrom === 'naver' && wrote.todos[1].done === false && wrote.todos[2].doneAt === '2026-11-01T09:00' &&
    wrote.inbox.length === 1 && wrote.nvDone['chk@2026-12-01'], '할 일 칸 — 그 할 일만 끝냄 · 이미 끝낸 것 · 다른 칸(inbox · nvDone)은 그대로');

  /* ── [4] 화면 ──────────────────────────────────────────────── */
  console.log('[4] 화면');
  let reqs = 0;
  const W = { MCAL_KIND: { my: {} }, setInterval, clearInterval, Event: function (n) { this.type = n; },
    osClient: () => { reqs++; return { from() { reqs++; return {}; } }; } };
  const LIS = {}; W.addEventListener = (n, f) => { LIS[n] = f; }; W.dispatchEvent = (e) => { if (LIS[e.type]) LIS[e.type](e); };
  W.mcalItems = function () { return { '2026-12-01': [{ k: 'my', t: '내 것' }] }; };
  W.mcalMonthEvents = function () { const o = W.mcalItems(); return Object.keys(o).reduce((n, k) => n + o[k].length, 0); };
  W.window = W; vm.runInNewContext(UI, W);
  const NV = W.NAVER_CAL;
  is(!!W.MCAL_KIND.nv && W.mcalItems.__nv === 1 && /^var\(--t-/.test(W.MCAL_KIND.nv.c), 'MCAL_KIND.nv(🟢 · 색은 우리 색표 토큰 — check-mokgak) · mcalItems 를 감쌈(index.html 은 안 고침)');
  is(W.mcalItems()['2026-12-01'].length === 1 && NV.items().length === 0, '칸이 없으면(설정 전) 아무것도 안 더함');
  W.lastTab = 'mycal'; W.mcalItems(); W.lastTab = 'home'; W.mcalItems();
  is(reqs === 0 && !/from\('apex_user_kv'\)/.test(UI) && !/g\.go\s*=/.test(UI) && /APEX_KV_NAVER/.test(UI),
    '서버를 따로 안 부름 — apex-kv-sync 가 받은 줄을 건네받음(check-boot · check-calmonth 요청 수 그대로) · go() 는 안 감쌈(check-bamake)');
  const KVS = rd('app/apex-kv-sync.js');
  is(/window\.APEX_KV_NAVER=nv; window\.dispatchEvent\(new Event\('apex-kv-naver'\)\)/.test(KVS) && /\.neq\('k','apex_naver_sync_v1'\)/.test(KVS),
    'apex-kv-sync 가 apex_naver_cal_v1 줄을 건넴 · 서버 기억(apex_naver_sync_v1)은 앱으로 안 받음');
  W.APEX_KV_NAVER = { k: 'apex_naver_cal_v1', v: JSON.stringify({ at: '2026-11-30T01:00:00Z', ok: true, items: [{ d: '2026-12-01', hm: '14:30', t: '치과' }, { d: '2026-12-02', hm: '', t: '휴가', ad: true }, { d: 'x', t: '깨진 줄' }] }) };
  W.dispatchEvent(new W.Event('apex-kv-naver'));
  const o = W.mcalItems();
  is(o['2026-12-01'].length === 2 && o['2026-12-01'][1].k === 'nv' && o['2026-12-01'][1].s === '14:30 · 네이버' && o['2026-12-02'][0].s === '네이버 · 종일', '🟢 네이버 일정이 그날에 더해짐 · 깨진 줄은 버림');
  is(W.mcalMonthEvents() === 1, '「📆 이번 달 통째로 넣기」 파일에는 안 담음(네이버에 이미 있음)');
  is(/네이버 2개/.test(NV.status()), '상태 한 줄 — ' + NV.status());

  /* ── [5] 이음 ──────────────────────────────────────────────── */
  console.log('[5] 이음');
  is(/\[functions\."naver-sync"\]\s*\n\s*schedule = "10,40 \* \* \* \*"/.test(TOML), '예약 — 매시 10 · 40분(약속 알람 0 · 30분과 안 겹침)');
  is(/NAVER_CAL_ID[\s\S]*NAVER_CAL_PW[\s\S]*NAVER_CAL_OWNER/.test(RUN) && /설정 전/.test(RUN) && !/NAVER_CAL_PW\s*\|\|\s*'[^']+'/.test(RUN), '열쇠는 환경변수에만 · 없으면 아무것도 안 함(코드에 비밀번호 없음)');
  is(/promise-rule\.js/.test(RUN) && /가리기 없이는 안 보냄/.test(RUN), '가리기(promise-rule)를 못 읽으면 네이버로 안 보냄');
  is(/runSync\('full'/.test(FN) && /runSync\('todo'/.test(TFN), '30분 판 · 저장 즉시 판이 같은 길(naver-run.js runSync) 하나');
  is(/whoIs\(tok\)/.test(TFN) && /who\.uid !== c\.owner/.test(TFN) && /apex-hb-todo\.netlify\.app/.test(TFN) && !/Allow-Origin': '\*'/.test(TFN) && !/event\.body/.test(TFN),
    '저장 즉시 길 — 로그인 확인 · 설정한 그 사람만 · 할 일 앱 주소만(CORS) · 앱이 보낸 글은 안 씀(서버가 칸을 직접 읽음)');
  is(/^apex_[a-z0-9_\-]{1,80}$/.test(N.KV_ITEMS) && /^apex_[a-z0-9_\-]{1,80}$/.test(N.KV_STATE), '칸 이름이 apex_user_kv 규칙(^apex_…)에 맞음 — ' + N.KV_ITEMS + ' · ' + N.KV_STATE);
  is(/<script src="my-promise\.js"><\/script>\n<!--[^\n]*-->\n<script src="naver-cal\.js"><\/script>/.test(IX), 'index.html 은 script 한 줄(my-promise.js 다음)');
  is(/앞 판 목록은 그대로/.test(RUN) && /Object\.assign\(\{\}, prev/.test(RUN), '못 읽으면 앞 판 목록을 그대로 두고 까닭만 적음(빈 목록으로 안 덮음)');

  /* ── [6] 되돌림 ────────────────────────────────────────────── */
  console.log('[6] 되돌림 — 고장 내면 이 자가 우나');
  const N1 = coreOf(CORE.replace("e.uid.indexOf(UID_PRE) === 0 || e.uid.indexOf(SKIP_PRE) === 0", "e.uid.indexOf(SKIP_PRE) === 0"));
  is(N1.expand(X, T, '2026-12-31').length !== 0, 'apexcrm- 거름을 빼면 → 우리 일정이 다시 들어온다고 잡음');
  const w2 = N.desiredFrom([{ id: 'p1', d: '2026-12-01', t: '홍길동님 청구' }], [], { maskText: s => s, maskName: s => s }, T);
  is(leaks(w2[0].t), '가리기를 빼면 → 실명이 네이버로 간다고 잡음');
  const N4 = coreOf(CORE.replace('if (ev && doneMark(ev.sum) && openIds[id])', 'if (ev && openIds[id])'));
  const H4 = fakeNaver();
  const v1 = await N4.syncOnce({ dav: H4.dav, today: T, state: {}, plans: [], appts: [], todos: TD2, M });
  const v2 = await N4.syncOnce({ dav: H4.dav, today: T, state: v1.state, plans: [], appts: [], todos: TD2, M });
  is(v2.report.doneBack.length !== 0, '✓ 거름을 빼면 → ✓ 안 붙인 할 일까지 끝냄으로 돌려받는다고 잡음');
  const N3 = coreOf(CORE.replace("if (j.uid.indexOf(UID_PRE) !== 0) continue;", '').replace("if (wantBy[uid] || uid.indexOf(UID_PRE) !== 0 || !mine(uid)) return;", 'if (wantBy[uid]) return;'));
  const F3 = fakeNaver({ files: { '/cal/me/home/human.ics': { e: '"h"', d: ics(ev('UID:human\r\nSUMMARY:사람\r\nDTSTART;VALUE=DATE:20261203\r\n')) } } });
  await N3.syncOnce({ dav: F3.dav, today: T, state: { push: { human: { h: 'x' } } }, plans: [], appts: [], M });
  is(!F3.files['/cal/me/home/human.ics'], '지우기 거름을 빼면 → 사람 일정이 지워진다고 잡음');

  console.log(bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 네이버 캘린더 연동 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

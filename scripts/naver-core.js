/* ══ 🟢 네이버 캘린더 ↔ CRM 「내 캘린더」 — <b>서버가 주고받는 자리 한 곳</b> (판 X635) ══════
 *
 * 사업단장 말씀 (2026-11-29) — 「네이버캘린더와 연동시키는 방법이 없을까? 내꺼 캘린더에
 * 입력하면 네이버캘린더가 뜨고, 네이버캘린더 내꺼 내용이 내꺼 캘린더에 뜨도록」.
 * 이제까지는 「📆 이번 달 통째로 넣기」(.ics 파일 내려받기) 뿐이었습니다.
 *
 * netlify/functions/naver-sync.js 가 30분마다 부릅니다. PC 가 꺼져 있어도 돕니다.
 *
 *   CRM → 네이버   내 일정(my_plans) · 잡아 둔 약속(배정 DB · 통화 기록의 약속)을
 *                  네이버 「개인 스케줄」(NAVER_CAL_PUSH)에 uid apexcrm-… 로 넣고, 바뀌면 고치고, 없어지면 지웁니다.
 *                  ★ uid 가 apexcrm- 로 시작하는 일정만 고치고 지웁니다 — 사람이 만든 일정 · 카톡 비서(biseo-)
 *                    일정은 절대 안 건드립니다.
 *   네이버 → CRM   「개인 스케줄」(NAVER_CAL_PULL)을 읽어 apex_user_kv 「apex_naver_cal_v1」 에 적고,
 *                  앱(app/naver-cal.js)이 「내 캘린더」 에 🟢 로 함께 띄웁니다. apexcrm- 일정은 다시 안 들여옵니다(겹침 방지).
 *
 * ★ 열쇠는 Netlify 환경변수에만 (코드 · 로그 · 앱으로 안 나감):
 *     NAVER_CAL_ID     네이버 아이디
 *     NAVER_CAL_PW     네이버 「애플리케이션 비밀번호」(2단계 인증 → 앱 비밀번호 · 카톡 비서가 쓰는 것)
 *     NAVER_CAL_OWNER  CRM 사용자 id (이 사람의 내 일정 · 약속을 보내고, 이 사람 칸에 적음)
 *     NAVER_CAL_PUSH / NAVER_CAL_PULL  (선택) 달력 이름 · 기본 「개인 스케줄」 · PULL 은 쉼표로 여럿
 * ★ 고객 이름은 개인 네이버로 나가므로 <b>가운데 글자를 가립니다</b>(promise-rule.js MPR · 준법 — 실명 개인 저장 금지).
 * ★ 네이버는 날짜 범위 조회(time-range)를 무시합니다(2026-11-25 카톡 비서에서 확인) — 그래서 목록(etag)을 받아
 *   바뀐 것만 100개씩 multiget 하고, 받은 것은 apex_user_kv 「apex_naver_sync_v1」 에 남겨 다음 판엔 다시 안 받습니다.
 * ★ 못 읽으면 지어내지 않습니다 — 칸에 err 를 남기고 앞 판 목록을 그대로 둡니다 (1번).
 * ★ 예약 함수는 30초 안에 끝나야 합니다 — 쓰기는 한 판에 MAX_WRITES 까지, 남은 것은 다음 판(30분 뒤).
 */
'use strict';

const NAVER = 'https://caldav.calendar.naver.com';
const KV_ITEMS = 'apex_naver_cal_v1';      /* 앱이 읽는 칸 — 네이버 일정(가린 꼴 아님 · 본인 칸 · 본인만 읽음) */
const KV_STATE = 'apex_naver_sync_v1';     /* 서버 기억 — 받아 둔 일정 · 보낸 일정의 지문 */
const UID_PRE = 'apexcrm-';
/* PC 카톡 비서가 넣는 일정(「📋 할 일 n」 하루 한 장 · ☀️/🌙 브리핑 · 시각 있는 할 일)은 안 들여옴 — 「내 캘린더」 에는 군더더기
   (2026-11-29 카톡 비서 세션 요청 · 할 일은 비서 · CRM 약속·일정만 여기) */
const SKIP_PRE = 'biseo-';
const PAST_DAYS = 7, AHEAD_DAYS = 62;      /* 앞뒤 창 — 이 안의 것만 주고받음 */
const MAX_WRITES = 40;                     /* 한 판에 네이버에 쓰는 수 */
const DEFAULT_CAL = '개인 스케줄';

/* ── 날짜 (한국 시각) ─────────────────────────────────────────── */
function kstYmd(ms) { return new Date((ms == null ? Date.now() : ms) + 9 * 3600e3).toISOString().slice(0, 10); }
function addDays(ymd, n) { return new Date(Date.parse(ymd + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
function ymdCompact(ymd) { return ymd.replace(/-/g, ''); }
function dowOf(ymd) { return new Date(ymd + 'T00:00:00Z').getUTCDay(); }

/* ══ iCalendar 읽기 ═══════════════════════════════════════════════ */
function unfold(ics) { return String(ics || '').replace(/\r\n/g, '\n').replace(/\n[ \t]/g, ''); }
function unesc(v) { return String(v || '').replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1'); }
function propOf(line) {
  const i = line.indexOf(':'); if (i < 0) return null;
  const head = line.slice(0, i), value = line.slice(i + 1);
  const parts = head.split(';'), name = parts[0].toUpperCase(), params = {};
  parts.slice(1).forEach(p => { const j = p.indexOf('='); if (j > 0) params[p.slice(0, j).toUpperCase()] = p.slice(j + 1).replace(/^"|"$/g, ''); });
  return { name, params, value };
}
/* DTSTART 같은 값 → {d:'YYYY-MM-DD', hm:'HH:MM'|'', ad:true|false} (한국 시각) */
function dtOf(p) {
  if (!p) return null;
  const v = String(p.value || '').trim();
  if (p.params.VALUE === 'DATE' || /^\d{8}$/.test(v)) {
    if (!/^\d{8}/.test(v)) return null;
    return { d: v.slice(0, 4) + '-' + v.slice(4, 6) + '-' + v.slice(6, 8), hm: '', ad: true };
  }
  const m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})?(Z)?$/.exec(v);
  if (!m) return null;
  if (m[7]) {   /* UTC → 한국 */
    const ms = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) + 9 * 3600e3;
    const s = new Date(ms).toISOString();
    return { d: s.slice(0, 10), hm: s.slice(11, 16), ad: false };
  }
  /* TZID(Asia/Seoul) · 떠 있는 시각 — 그대로 한국 시각으로 봄 */
  return { d: m[1] + '-' + m[2] + '-' + m[3], hm: m[4] + ':' + m[5], ad: false };
}
/* 한 .ics → VEVENT 들 (알람 VALARM 은 건너뜀) */
function parseIcs(ics) {
  const out = [];
  let cur = null, depth = 0;
  unfold(ics).split('\n').forEach(raw => {
    const line = raw.replace(/\r$/, '');
    if (/^BEGIN:VEVENT$/i.test(line)) { cur = { exd: [] }; depth = 0; return; }
    if (!cur) return;
    if (/^BEGIN:/i.test(line)) { depth++; return; }
    if (/^END:VEVENT$/i.test(line)) { out.push(cur); cur = null; return; }
    if (/^END:/i.test(line)) { depth--; return; }
    if (depth > 0) return;
    const p = propOf(line); if (!p) return;
    if (p.name === 'UID') cur.uid = p.value.trim();
    else if (p.name === 'SUMMARY') cur.sum = unesc(p.value).trim();
    else if (p.name === 'DTSTART') cur.s = dtOf(p);
    else if (p.name === 'DTEND') cur.e = dtOf(p);
    else if (p.name === 'RRULE') cur.rr = p.value.trim();
    else if (p.name === 'RECURRENCE-ID') { const r = dtOf(p); if (r) cur.rid = r.d; }
    else if (p.name === 'EXDATE') p.value.split(',').forEach(x => { const r = dtOf({ params: p.params, value: x }); if (r) cur.exd.push(r.d); });
    else if (p.name === 'STATUS') cur.st = p.value.trim().toUpperCase();
  });
  return out.filter(e => e.s);
}
function rruleOf(s) {
  const o = {};
  String(s || '').split(';').forEach(kv => { const i = kv.indexOf('='); if (i > 0) o[kv.slice(0, i).toUpperCase()] = kv.slice(i + 1); });
  return o;
}
const WD = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };
/* 반복 일정 → 창 안의 날짜들. FREQ=DAILY·WEEKLY(BYDAY)·MONTHLY·YEARLY · INTERVAL · COUNT · UNTIL 만 —
   그 밖(BYSETPOS 등)은 첫 날만 세웁니다(지어내지 않음 · 1번). */
function occurrences(ev, from, to) {
  const s = ev.s.d;
  if (!ev.rr) return (s >= from && s <= to) ? [s] : [];
  const R = rruleOf(ev.rr), freq = R.FREQ, iv = Math.max(1, +R.INTERVAL || 1);
  const until = R.UNTIL ? (dtOf({ params: {}, value: R.UNTIL }) || {}).d : '';
  const count = +R.COUNT || 0;
  const days = R.BYDAY ? R.BYDAY.split(',').map(x => WD[x.replace(/^[+-]?\d+/, '')]).filter(x => x != null) : null;
  if (['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'].indexOf(freq) < 0 || R.BYSETPOS || (freq !== 'WEEKLY' && R.BYDAY)) return (s >= from && s <= to) ? [s] : [];
  const out = []; let n = 0;
  const push = d => { if (until && d > until) return false; n++; if (count && n > count) return false; if (d >= from && d <= to && ev.exd.indexOf(d) < 0) out.push(d); return true; };
  if (freq === 'DAILY') {
    for (let d = s, k = 0; k < 4000 && d <= to; d = addDays(d, iv), k++) if (!push(d)) break;
  } else if (freq === 'WEEKLY') {
    const want = days && days.length ? days : [dowOf(s)];
    const wk0 = addDays(s, -dowOf(s));
    outer: for (let w = wk0, k = 0; k < 600 && w <= to; w = addDays(w, 7 * iv), k++) {
      for (let i = 0; i < 7; i++) {
        const d = addDays(w, i);
        if (d < s || want.indexOf(i) < 0) continue;
        if (!push(d)) break outer;
      }
    }
  } else {
    const y0 = +s.slice(0, 4), m0 = +s.slice(5, 7), dd = s.slice(8, 10);
    for (let k = 0; k < 400; k++) {
      let y = y0, m = m0;
      if (freq === 'MONTHLY') { m = m0 + k * iv; y = y0 + Math.floor((m - 1) / 12); m = ((m - 1) % 12) + 1; }
      else y = y0 + k * iv;
      const d = y + '-' + ('0' + m).slice(-2) + '-' + dd;
      if (d > to) break;
      if (new Date(d + 'T00:00:00Z').toISOString().slice(0, 10) !== d) continue;   /* 31일 없는 달 · 2/29 — 건너뜀 */
      if (!push(d)) break;
    }
  }
  return out;
}
/* 네이버에서 제목 앞에 ✓ 를 붙이면 「끝냄」 — 네이버 일정에는 완료 칸이 없어서 이 한 글자로 받습니다 (2026-11-29 사업단장과 정함) */
function doneMark(sum) { return /^\s*(✓|✔|☑|\[완료\])/.test(String(sum || '')) ? 1 : 0; }
/* 받아 둔 VEVENT 들 → 창 안의 줄 [{d, hm, t, ad, u(uid), dn(✓ 끝냄)}] — 바뀐 회차(RECURRENCE-ID)는 원래 회차를 덮음 */
function expand(evs, from, to) {
  const over = {}, items = [];
  evs.forEach(e => { if (e.rid && e.uid) over[e.uid + '@' + e.rid] = 1; });
  evs.forEach(e => {
    if (!e.uid || e.uid.indexOf(UID_PRE) === 0 || e.uid.indexOf(SKIP_PRE) === 0 || e.st === 'CANCELLED') return;
    const ds = e.rid ? ((e.s.d >= from && e.s.d <= to) ? [e.s.d] : []) : occurrences(e, from, to);
    ds.forEach(d => {
      if (!e.rid && over[e.uid + '@' + d]) return;
      items.push({ d: d, hm: e.s.hm || '', t: (e.sum || '(제목 없음)').slice(0, 80), ad: !!e.s.ad, u: e.uid, dn: doneMark(e.sum) });
      /* 여러 날 종일 일정 — 끝 전날까지 (14일까지) */
      if (e.s.ad && e.e && e.e.ad && !e.rr) {
        for (let x = addDays(d, 1), k = 0; x < e.e.d && x <= to && k < 14; x = addDays(x, 1), k++)
          items.push({ d: x, hm: '', t: (e.sum || '(제목 없음)').slice(0, 80), ad: true, u: e.uid, dn: doneMark(e.sum) });
      }
    });
  });
  items.sort((a, b) => (a.d + (a.hm || '99')) < (b.d + (b.hm || '99')) ? -1 : 1);
  return items.slice(0, 600);
}

/* ══ iCalendar 쓰기 ═══════════════════════════════════════════════ */
const VTZ = 'BEGIN:VTIMEZONE\r\nTZID:Asia/Seoul\r\nBEGIN:STANDARD\r\nDTSTART:19700101T000000\r\n' +
  'TZOFFSETFROM:+0900\r\nTZOFFSETTO:+0900\r\nTZNAME:KST\r\nEND:STANDARD\r\nEND:VTIMEZONE\r\n';
function esc(s) { return String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
function fold(ics) {             /* 75바이트 접기 — 한글 중간에서 안 자름 */
  return ics.split('\r\n').map(line => {
    if (Buffer.byteLength(line) <= 75) return line;
    const out = []; let cur = '', first = true;
    for (const ch of line) {
      const lim = first ? 75 : 74;
      if (Buffer.byteLength(cur + ch) > lim) { out.push(first ? cur : ' ' + cur); cur = ch; first = false; }
      else cur += ch;
    }
    out.push(first ? cur : ' ' + cur);
    return out.join('\r\n');
  }).join('\r\n');
}
function buildIcs(ev, stampMs) {
  const st = new Date(stampMs || Date.now()).toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  let when;
  if (ev.hm) {
    const s = ymdCompact(ev.d) + 'T' + ev.hm.replace(':', '') + '00';
    const em = (+ev.hm.slice(0, 2)) * 60 + (+ev.hm.slice(3, 5)) + 60;
    const ed = em >= 1440 ? addDays(ev.d, 1) : ev.d, eh = em % 1440;
    const e = ymdCompact(ed) + 'T' + ('0' + Math.floor(eh / 60)).slice(-2) + ('0' + (eh % 60)).slice(-2) + '00';
    when = 'DTSTART;TZID=Asia/Seoul:' + s + '\r\nDTEND;TZID=Asia/Seoul:' + e + '\r\n';
  } else {
    when = 'DTSTART;VALUE=DATE:' + ymdCompact(ev.d) + '\r\nDTEND;VALUE=DATE:' + ymdCompact(addDays(ev.d, 1)) + '\r\n';
  }
  return fold('BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//APEX//crm-naver//KO\r\nCALSCALE:GREGORIAN\r\n' + VTZ +
    'BEGIN:VEVENT\r\nUID:' + ev.uid + '\r\nDTSTAMP:' + st + '\r\n' + when + 'SUMMARY:' + esc(ev.t) + '\r\n' +
    'DESCRIPTION:' + esc('APEX CRM 「내 캘린더」 에서 왔어요 — CRM 에서 고치면 여기도 바뀌어요') + '\r\n' +
    'END:VEVENT\r\nEND:VCALENDAR\r\n');
}
function hashOf(ev) { return [ev.d, ev.hm || '', ev.t].join('|'); }

/* CRM 쪽 → 네이버로 보낼 줄. 이름은 가린 꼴로만 (3번) */
function desiredFrom(plans, appts, M, today) {
  const from = addDays(today, -1), to = addDays(today, AHEAD_DAYS), out = [];
  const mask = s => (M && M.maskText) ? M.maskText(String(s || '')) : String(s || '').replace(/01[016789][-.\s]?\d{3,4}[-.\s]?\d{4}/g, '010-****-****');
  (plans || []).forEach(p => {
    const d = String(p.d || '').slice(0, 10);
    if (!p.id || !/^\d{4}-\d{2}-\d{2}$/.test(d) || d < from || d > to) return;
    const hm = /^\d{2}:\d{2}$/.test(String(p.hm || '')) ? p.hm : '';
    out.push({ uid: UID_PRE + 'my-' + p.id, d: d, hm: hm, t: ('✏️ ' + mask(p.t)).slice(0, 80) });
  });
  (appts || []).forEach(a => {
    const s = String(a.appt || ''), d = s.slice(0, 10), hm = s.slice(11, 16);
    if (!a.id || !/^\d{4}-\d{2}-\d{2}$/.test(d) || d < today || d > to) return;
    const nm = M && M.maskName ? M.maskName(String(a.name || '').replace(/님$/, '')) : '';
    out.push({ uid: UID_PRE + 'db-' + a.id, d: d, hm: /^\d{2}:\d{2}$/.test(hm) && hm !== '00:00' ? hm : '',
      t: ('📌 약속 — ' + (nm ? nm + '님' : '고객') + (a.region ? ' · ' + a.region : '')).slice(0, 80) });
  });
  return out;
}
/* 📋 할 일 앱(apex_user_kv apex_biseo_todos_v1) → 네이버 (2026-11-29 사업단장 「폰으로 APEX 할 일에다가만 하면 되는거고?」 — 네).
   날짜(due) 있는 할 일만 · 시각 있으면 그 시각 1시간 · 없으면 종일 · 끝낸 것은 제목 앞에 ✓ 를 붙여 창 안에서 남김.
   uid 는 apexcrm-todo-<할 일 id> — 이 자리만 고치고 지웁니다. 이름 · 전화번호는 가림 (3번). */
const TODO_PRE = UID_PRE + 'todo-';
const TODO_IC = { '업무지원': '🤝', '행정': '🗂', '개인': '🏠' };
function desiredTodos(todos, M, today) {
  const from = addDays(today, -PAST_DAYS), to = addDays(today, AHEAD_DAYS), out = [];
  const mask = s => (M && M.maskText) ? M.maskText(String(s || '')) : String(s || '').replace(/01[016789][-.\s]?\d{3,4}[-.\s]?\d{4}/g, '010-****-****');
  (Array.isArray(todos) ? todos : []).forEach(t => {
    const due = String((t && t.due) || '');
    if (!t || !t.id || !/^\d{4}-\d{2}-\d{2}$/.test(due) || due < from || due > to) return;
    const id = String(t.id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40); if (!id) return;
    const hm = /^\d{2}:\d{2}$/.test(String(t.time || '')) ? t.time : '';
    /* ★ 시각 있는 할 일(= 일정)만 — 시각 없는 할 일은 PC 비서가 네이버 「할 일」(VTODO · 폰 홈 화면 위젯)로 올리고 있어
         여기서 또 일정으로 넣으면 같은 일이 두 번 섭니다 (2026-11-29 카톡 비서 세션과 나눔: 할 일=비서 위젯 · 일정=서버) */
    if (!hm) return;
    out.push({ uid: TODO_PRE + id, d: due, hm: hm, t: ((t.done ? '✓ ' : '') + (TODO_IC[t.cat] || '📋') + ' ' + mask(t.text)).replace(/\s+/g, ' ').trim().slice(0, 80) });
  });
  return out;
}
/* 배정 DB + 통화 기록 → 약속 (앱 arDbCalc 와 같은 자: 둘 중 늦은 것) */
function apptsFrom(dbs, calls) {
  const by = {};
  (calls || []).forEach(c => { if (c && c.db_id && c.appointment_at && String(c.appointment_at) > (by[c.db_id] || '')) by[c.db_id] = String(c.appointment_at); });
  return (dbs || []).map(x => {
    let ap = String(x.next_appt || '');
    if ((by[x.id] || '') > ap) ap = by[x.id];
    return { id: x.id, name: x.customer_name || '', region: x.region || '', appt: ap };
  }).filter(a => a.appt);
}

/* ══ 네이버 CalDAV (fetch 를 받아 씀 — 점검이 가짜로 바꿔 끼움) ═══════════ */
function decodeXml(s) {
  return String(s || '').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&#x?([0-9a-fA-F]+);/g, (m, n) => String.fromCharCode(m[2] === 'x' ? parseInt(n, 16) : +n))
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}
function tag(xml, name) { const m = new RegExp('<(?:[\\w-]+:)?' + name + '\\b[^>]*>([\\s\\S]*?)</(?:[\\w-]+:)?' + name + '>').exec(xml || ''); return m ? m[1] : null; }
function responses(xml) { return String(xml || '').match(/<(?:[\w-]+:)?response\b[\s\S]*?<\/(?:[\w-]+:)?response>/g) || []; }
function client(id, pw, fetchFn, deadline) {
  const auth = 'Basic ' + Buffer.from(id + ':' + pw).toString('base64');
  return async function dav(method, url, body, depth, extra) {
    if (deadline && Date.now() > deadline) throw new Error('시간이 다 됐어요(30초) — 다음 판에 이어서 해요');
    const h = { Authorization: auth, 'Content-Type': 'application/xml; charset=utf-8' };
    if (depth != null) h.Depth = String(depth);
    Object.assign(h, extra || {});
    const r = await fetchFn(url.indexOf('http') === 0 ? url : NAVER + url, { method: method, headers: h, body: body });
    if (r.status === 401) throw new Error('네이버가 로그인을 거절했어요(401) — NAVER_CAL_ID · NAVER_CAL_PW(애플리케이션 비밀번호)를 확인해 주세요');
    return { status: r.status, text: await r.text() };
  };
}
async function discover(dav) {
  let r = await dav('PROPFIND', '/', '<?xml version="1.0"?><d:propfind xmlns:d="DAV:"><d:prop><d:current-user-principal/></d:prop></d:propfind>', 0);
  const pr = tag(tag(r.text, 'current-user-principal'), 'href');
  const home0 = '<?xml version="1.0"?><d:propfind xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:caldav"><d:prop><c:calendar-home-set/></d:prop></d:propfind>';
  let home = null;
  for (const p of [pr, '/.well-known/caldav'].filter(Boolean)) {
    r = await dav('PROPFIND', decodeXml(p).trim(), home0, 0);
    home = tag(tag(r.text, 'calendar-home-set'), 'href');
    if (home) break;
  }
  if (!home) throw new Error('로그인은 됐는데 캘린더 위치를 못 찾았어요(응답 ' + r.status + ')');
  r = await dav('PROPFIND', decodeXml(home).trim(), '<?xml version="1.0"?><d:propfind xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:caldav"><d:prop><d:resourcetype/><d:displayname/><c:supported-calendar-component-set/></d:prop></d:propfind>', 1);
  const cals = {};
  responses(r.text).forEach(x => {
    const rt = tag(x, 'resourcetype') || '';
    if (!/<(?:[\w-]+:)?calendar\s*\/?>/.test(rt)) return;
    const comps = tag(x, 'supported-calendar-component-set') || '';
    if (comps && !/VEVENT/.test(comps)) return;
    const href = decodeXml(tag(x, 'href') || '').trim(), nm = decodeXml(tag(x, 'displayname') || '').trim();
    if (href) cals[nm || href] = href;
  });
  return cals;
}

/* 한 판 — 받고(pull) · 보내고(push) · 칸에 적음. io = {dav, today, plans, appts, M, state} → {state, items, report} */
async function syncOnce(io) {
  const today = io.today || kstYmd(), st = io.state || {};
  st.cals = st.cals || null; st.pull = st.pull || {}; st.push = st.push || {};
  const rep = { pulled: 0, changed: 0, put: 0, del: 0, left: 0, errs: [] };
  if (!st.cals || !Object.keys(st.cals).length) st.cals = await discover(io.dav);
  const pullNames = io.pull && io.pull.length ? io.pull : [DEFAULT_CAL];
  const pushName = io.push || DEFAULT_CAL;
  if (!st.cals[pushName]) { st.cals = await discover(io.dav); }
  /* ① 네이버 → CRM — 할 일 앱이 저장 직후 부를 때(noPull)는 건너뜀(몇 초 안에 끝나게) */
  for (const nm of (io.noPull ? [] : pullNames)) {
    const url = st.cals[nm];
    if (!url) { rep.errs.push('네이버에 「' + nm + '」 달력이 없어요'); continue; }
    const r = await io.dav('PROPFIND', url, '<?xml version="1.0"?><d:propfind xmlns:d="DAV:"><d:prop><d:getetag/></d:prop></d:propfind>', 1);
    if (r.status >= 400) { rep.errs.push('「' + nm + '」 목록을 못 받았어요(' + r.status + ')'); continue; }
    const et = {};
    responses(r.text).forEach(x => { const h = decodeXml(tag(x, 'href') || '').trim(); if (/\.ics$/i.test(h)) et[h] = decodeXml(tag(x, 'getetag') || '').trim(); });
    const old = st.pull[nm] || {}, now = {};
    Object.keys(et).forEach(h => { if (old[h] && old[h].e === et[h]) now[h] = old[h]; });
    const need = Object.keys(et).filter(h => !now[h] && h.indexOf('/' + UID_PRE) < 0);
    for (let i = 0; i < need.length; i += 100) {
      const hs = need.slice(i, i + 100);
      const body = '<?xml version="1.0"?><c:calendar-multiget xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:caldav"><d:prop><d:getetag/><c:calendar-data/></d:prop>' +
        hs.map(h => '<d:href>' + h.replace(/&/g, '&amp;') + '</d:href>').join('') + '</c:calendar-multiget>';
      const m = await io.dav('REPORT', url, body, 1);
      responses(m.text).forEach(x => {
        const h = decodeXml(tag(x, 'href') || '').trim(), data = tag(x, 'calendar-data');
        if (!h || data == null) return;
        /* 창보다 오래된 한 번짜리 일정은 지문(etag)만 남김 — 다시 안 받되 기억은 가볍게 (7번) */
        const old0 = addDays(today, -PAST_DAYS - 1);
        now[h] = { e: decodeXml(tag(x, 'getetag') || '').trim() || et[h] || '',
          v: parseIcs(decodeXml(data)).filter(e => e.rr || e.s.d >= old0 || (e.e && e.e.d >= old0))
            .map(e => ({ uid: e.uid, sum: e.sum, s: e.s, e: e.e, rr: e.rr, rid: e.rid, exd: e.exd, st: e.st })) };
        rep.changed++;
      });
    }
    st.pull[nm] = now;
  }
  /* ①-b ✓ 돌려받기 (판 X636 · 사업단장 「네이버 일정 내가 완료하면 그것도 연동 되게 되어있나?」) —
     우리가 넣은 할 일 일정(apexcrm-todo-)에 네이버에서 제목 앞 ✓ 를 붙였으면 그 할 일을 「끝냄」 으로 돌려 줌(rep.doneBack).
     ★ 바뀐 것(etag)만 받음 · 이미 끝낸 할 일은 안 셈 · 사람이 만든 일정은 여기서 안 봄(그건 ③ dn 으로 앱 「📅 일정」 에만).
     ★ 이 판의 보내기는 앱의 옛 목록(안 끝냄)으로 하지만 글이 같으면 안 씀 — 사람이 붙인 ✓ 를 덮지 않음. 다음 판에 끝냄(✓)으로 고쳐 씀. */
  rep.doneBack = [];
  if (!io.noPull && st.cals[pushName]) {
    const purl = st.cals[pushName];
    const lr = await io.dav('PROPFIND', purl, '<?xml version="1.0"?><d:propfind xmlns:d="DAV:"><d:prop><d:getetag/></d:prop></d:propfind>', 1);
    if (lr.status < 400) {
      const look = [];
      responses(lr.text).forEach(x => {
        const h = decodeXml(tag(x, 'href') || '').trim(), mm = /\/(apexcrm-todo-[A-Za-z0-9_-]+)\.ics$/.exec(h);
        if (!mm || !st.push[mm[1]]) return;
        const e = decodeXml(tag(x, 'getetag') || '').trim();
        if (st.push[mm[1]].e !== e) look.push({ h: h, uid: mm[1], e: e });
      });
      const openIds = {};
      (Array.isArray(io.todos) ? io.todos : []).forEach(t => { if (t && t.id && !t.done) openIds[String(t.id).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40)] = 1; });
      for (let i = 0; i < look.length; i += 50) {
        const part = look.slice(i, i + 50);
        const body = '<?xml version="1.0"?><c:calendar-multiget xmlns:d="DAV:" xmlns:c="urn:ietf:params:xml:ns:caldav"><d:prop><d:getetag/><c:calendar-data/></d:prop>' +
          part.map(x => '<d:href>' + x.h.replace(/&/g, '&amp;') + '</d:href>').join('') + '</c:calendar-multiget>';
        const m = await io.dav('REPORT', purl, body, 1);
        responses(m.text).forEach(x => {
          const h = decodeXml(tag(x, 'href') || '').trim(), data = tag(x, 'calendar-data');
          const it = part.filter(p => p.h === h)[0];
          if (!it || data == null) return;
          const ev = parseIcs(decodeXml(data))[0];
          st.push[it.uid].e = decodeXml(tag(x, 'getetag') || '').trim() || it.e;
          const id = it.uid.slice(TODO_PRE.length);
          if (ev && doneMark(ev.sum) && openIds[id]) rep.doneBack.push(id);
        });
      }
    }
  }
  const from = addDays(today, -PAST_DAYS), to = addDays(today, AHEAD_DAYS), evs = [];
  pullNames.forEach(nm => Object.keys(st.pull[nm] || {}).forEach(h => (st.pull[nm][h].v || []).forEach(e => evs.push(e))));
  const items = expand(evs, from, to);
  rep.pulled = items.length;
  /* ② CRM → 네이버 — apexcrm- 만 쓰고 지움 */
  const mine = uid => !io.only || uid.indexOf(io.only) === 0;
  const keepTodo = io.todos == null;      /* 할 일 칸을 못 읽은 판 — 할 일 일정은 지우지 않음(못 읽은 것을 「없음」 으로 치지 않음 · 1번) */
  const want = desiredFrom(io.only ? [] : io.plans, io.only ? [] : io.appts, io.M, today).concat(desiredTodos(io.todos, io.M, today)).filter(w => mine(w.uid)), wantBy = {};
  want.forEach(w => { wantBy[w.uid] = w; });
  const base = st.cals[pushName];
  if (!base) rep.errs.push('네이버에 「' + pushName + '」 달력이 없어요 — 보내지 못했어요');
  else {
    const jobs = [];
    want.forEach(w => { if (!st.push[w.uid] || st.push[w.uid].h !== hashOf(w)) jobs.push({ k: 'put', w: w }); });
    Object.keys(st.push).forEach(uid => {
      if (wantBy[uid] || uid.indexOf(UID_PRE) !== 0 || !mine(uid)) return;
      if (keepTodo && uid.indexOf(TODO_PRE) === 0) return;
      jobs.push({ k: 'del', uid: uid });
    });
    rep.left = Math.max(0, jobs.length - MAX_WRITES);
    for (const j of jobs.slice(0, MAX_WRITES)) {
      try {
        if (j.k === 'put') {
          const r = await io.dav('PUT', base.replace(/\/?$/, '/') + j.w.uid + '.ics', buildIcs(j.w, io.now), null, { 'Content-Type': 'text/calendar; charset=utf-8' });
          if (r.status < 300) { st.push[j.w.uid] = { h: hashOf(j.w) }; rep.put++; } else rep.errs.push('넣기 ' + r.status);   /* e(지문)는 비움 — 다음 판 목록에서 새로 봄 */
        } else {
          if (j.uid.indexOf(UID_PRE) !== 0) continue;                         /* 남의 일정은 절대 안 지움 */
          const r = await io.dav('DELETE', base.replace(/\/?$/, '/') + j.uid + '.ics');
          if (r.status < 300 || r.status === 404) { delete st.push[j.uid]; rep.del++; } else rep.errs.push('지우기 ' + r.status);
        }
      } catch (e) { rep.errs.push(String(e && e.message || e).slice(0, 80)); break; }
    }
  }
  return { state: st, items: items, report: rep };
}

module.exports = {
  NAVER, KV_ITEMS, KV_STATE, UID_PRE, SKIP_PRE, PAST_DAYS, AHEAD_DAYS, MAX_WRITES, DEFAULT_CAL,
  kstYmd, addDays, parseIcs, occurrences, expand, buildIcs, hashOf, desiredFrom, apptsFrom, desiredTodos, doneMark, TODO_PRE,
  decodeXml, tag, responses, client, discover, syncOnce
};

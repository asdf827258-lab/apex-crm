/* ══ 🟢 네이버 캘린더 ↔ CRM 「내 캘린더」 · 📋 할 일 — <b>30분마다 깨어나는 자리</b> (판 X616) ══════
 *
 * netlify.toml 이 매시 10분 · 40분에 부릅니다(약속 알람 0 · 30분과 안 겹치게).
 * 하는 일은 scripts/naver-run.js runSync('full') 한 줄 — 받기(네이버 → 내 캘린더) + 보내기(내 일정 · 약속 · 할 일 → 네이버).
 * 「📋 APEX 할 일」 앱이 저장 직후 부르는 길(todo-naver.js)을 놓쳤어도 여기서 30분 안에 맞춥니다.
 *
 * ★ 설정 전이면 아무것도 안 합니다 — NAVER_CAL_ID · NAVER_CAL_PW · NAVER_CAL_OWNER 가 다 있어야 돕니다.
 * ★ 가리기 없이는 안 보냄 · 못 읽으면 앞 판 목록은 그대로 두고 까닭만 적음 — 몸은 naver-run.js 한 곳.
 * ★ 예약 전용 — Netlify 는 예약 함수를 HTTP 로 못 부르게 막습니다(403).
 */
const R = require('../../scripts/naver-run.js');
const JSON_HEAD = { 'Content-Type': 'application/json; charset=utf-8' };

exports.handler = async function () {
  const out = await R.runSync('full', Date.now());
  return { statusCode: 200, headers: JSON_HEAD, body: JSON.stringify(out) };
};

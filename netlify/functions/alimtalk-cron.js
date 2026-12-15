/* ══ 📣 알림톡 저절로 보내기 — <b>매일 저녁 6시</b> (판 X898) ════════════════════
 *
 * netlify.toml 이 UTC 09:00(= 한국 18:00)에 부릅니다. 하는 일은 A.run 한 줄뿐이고,
 * 누구에게 무엇을 보낼지는 scripts/alim-core.js 한 곳에 있습니다 (5번).
 *   · 켠 설계사(user_prefs kv.alim.on)의 고객 중 <b>내일 약속</b>인 분께 「내일 약속 안내」 한 통
 *   · 채널 번호 · 검수 통과한 틀 번호 · 솔라피 열쇠 · 보낸 장부 표 — 하나라도 없으면 <b>한 통도 안 보냄</b>
 *   · 같은 약속에 두 번 안 감(보낸 장부 alimtalk_sends 의 열쇠 한 줄)
 * ★ 예약 전용입니다 — Netlify 는 예약 함수를 HTTP 로 못 부르게 막습니다(403).
 */
const A = require('../../scripts/alim-core.js');

exports.handler = async function () {
  let r;
  try { r = await A.run({}); }
  catch (e) { r = { ok: false, sent: 0, reason: String((e && e.message) || e).slice(0, 200) }; }
  return { statusCode: 200, headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ok: r.ok, sent: r.sent, failed: r.failed, planned: r.planned, skipped: (r.skipped || []).length, reason: r.reason }) };
};

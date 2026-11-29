/* ══ 📋 할 일 앱이 저장하자마자 네이버로 — <b>몇 초 안에</b> (판 X616) ══════════════════
 *
 * 사업단장 말씀 (2026-11-29) — 「일정체크를 입력하면 그걸 읽어서 → 네이버캘린더 보내는 방식으로 실시간으로」 ·
 * 「핸드폰으로 APEX - 할일에다가만 하면 되는거고?」 — 네.
 *
 *   「📋 APEX 할 일」 앱(apex-hb-todo.netlify.app) 이 저장한 직후
 *     POST /.netlify/functions/todo-naver   Authorization: Bearer <그 사람의 로그인 토큰>
 *   → 할 일 칸(apex_biseo_todos_v1)을 서버가 다시 읽어 네이버 「개인 스케줄」(NAVER_CAL_PUSH)에 uid apexcrm-todo-… 로
 *     넣고 · 고치고(✓ 끝냄은 제목 앞 ✓) · 지웁니다. 받기(네이버 → CRM)는 안 함 — 그건 30분 판(naver-sync)이.
 *
 * ★ 앱이 보낸 글은 <b>안 믿습니다</b> — 몸이 없이 「불러만」 줍니다. 서버가 칸을 직접 읽습니다(가짜 할 일을 못 끼움).
 * ★ 로그인한 사람이 NAVER_CAL_OWNER 와 같을 때만 돕니다 — 네이버 열쇠는 그 한 사람 것.
 * ★ 할 일 앱 주소에서만 부를 수 있게 CORS 를 그 주소 하나로(그 밖은 막음).
 * ★ 할 일(apexcrm-todo-)만 고치고 지움 — 내 일정 · 약속 · 사람이 만든 일정 · 카톡 비서(biseo-) 일정은 안 건드림.
 */
const P = require('../../scripts/push-core.js');
const R = require('../../scripts/naver-run.js');

const ORIGINS = ['https://apex-hb-todo.netlify.app', 'https://apex-os-yunpro.netlify.app'];

exports.handler = async function (event) {
  const origin = (event.headers && (event.headers.origin || event.headers.Origin)) || '';
  const head = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': ORIGINS.indexOf(origin) >= 0 ? origin : ORIGINS[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'authorization, content-type',
    Vary: 'Origin'
  };
  const say = (code, o) => ({ statusCode: code, headers: head, body: JSON.stringify(o) });
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers: head, body: '' };
  if (event.httpMethod !== 'POST') return say(405, { ok: false, reason: 'POST 만 받아요' });
  if (origin && ORIGINS.indexOf(origin) < 0) return say(403, { ok: false, reason: '할 일 앱에서만 부를 수 있어요' });
  const c = R.cfg(), bad = R.notReady(c);
  if (bad) return say(200, { ok: false, reason: bad });
  const tok = String((event.headers && (event.headers.authorization || event.headers.Authorization)) || '').replace(/^Bearer\s+/i, '');
  if (!tok) return say(401, { ok: false, reason: '로그인이 필요해요' });
  const who = await P.whoIs(tok);
  if (!who.uid) return say(401, { ok: false, reason: '로그인을 확인하지 못했어요' + (who.msg ? ' — ' + who.msg : '') });
  if (who.uid !== c.owner) return say(200, { ok: false, reason: '네이버 연동은 아직 설정한 한 사람만 돼요' });
  const out = await R.runSync('todo', Date.now());
  return say(200, out);
};

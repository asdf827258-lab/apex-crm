/* ══ 폰 알람 — <b>봉하고 서명하는 자리 한 곳</b> ═══════════════════════
 *
 * 알람을 보내는 일은 <b>두 함수</b>가 나눠 합니다 —
 *   netlify/functions/push.js        앱이 부른다 (열쇠 주기 · 시험 보내기)
 *   netlify/functions/push-cron.js   Netlify 가 시각에 맞춰 부른다
 *
 * <b>왜 나눴나.</b> Netlify 는 예약(schedule)으로 등록한 함수를 <b>HTTP 로
 * 못 부르게</b> 막습니다 — 403 을 돌려줍니다. 처음에는 한 함수에 세 가지를
 * 다 넣었는데, 예약으로 올리는 순간 앱이 열쇠를 못 받아 <b>폰 알람이
 * 조용히 안 켜졌습니다.</b> 실제로 그렇게 배포됐고, 사장님이 알람을 켜셨는데
 * push_subs 가 0줄이었습니다.
 *
 * 나누면 <b>봉하는 법이 두 벌</b>이 되기 쉽습니다 (5번). 그래서 봉하기·
 * 서명·장부는 여기 <b>한 곳</b>에 두고 두 함수가 가리키기만 합니다.
 *
 * ★ 열쇠는 <b>환경변수나 push_keys 표</b>에만 둡니다 (10번) — 코드에 적지 않습니다.
 *   둘 다 있으면 환경변수가 먼저입니다. 표는 서버만 읽습니다.
 * ★ 고객 이름은 여기 오지 않습니다 (3번).
 */
const crypto = require('crypto');

const SB_URL = process.env.SUPABASE_URL || 'https://miakdhxtqofpndtlyzxa.supabase.co';
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
/* 「이 표가 누구 것인가」를 묻는 데는 <b>anon 열쇠면 됩니다</b> — 그게 원래 그
   열쇠가 하는 일이고, 브라우저가 늘 그렇게 씁니다(RLS 가 지킵니다 · 10번).
   ⚠ 2026-09-22. 여기서 <b>service_role 로 물었다가</b> 물렸습니다. 그 열쇠가
     거절당하자 Supabase 가 「Invalid API key」를 돌려줬고, 앱은 그것을
     <b>「사장님 로그인이 확인 안 됩니다」</b> 로 옮겨 적었습니다. 사장님은
     앱을 닫았다 열기를 되풀이하셨습니다 — 고칠 곳은 <b>서버 열쇠</b>였습니다.
     열쇠 하나가 틀렸다고 <b>엉뚱한 사람에게 허물을 돌리면</b> 영영 못 고칩니다 (1번).
   anon 이 없으면 옛날처럼 SB_KEY 로 묻되, <b>무엇으로 물었는지 말합니다</b>. */
const SB_ANON = process.env.SUPABASE_ANON_KEY || '';
/* ── 열쇠는 <b>두 곳</b>에서 올 수 있다 ──────────────────────────
   ① 환경변수 VAPID_* — 예전부터 쓰던 자리. <b>있으면 이것이 먼저</b>다.
   ② push_keys 표(서버만 읽는다) — 앱에서 만들어 저장한 것.

   ②를 만든 까닭: ①을 넣으려면 Netlify 화면에 들어가 세 줄을 손으로
   붙여 넣어야 한다. 설계사가 혼자 하기 어려운 자리라, 알람을 다 만들어
   놓고도 <b>켜지지 못한 채</b>로 있었다. 이제 앱에서 단추 하나로 끝난다.

   ★ 표에서 읽은 열쇠도 <b>앱으로는 안 나간다</b> — 나가는 것은 공개 열쇠
     하나뿐이다(그것은 원래 공개용이다). 비밀 열쇠는 여기서만 쓴다 (10번).
   ★ 한 번 읽으면 이 함수 안에 담아 둔다 — 알람 한 번에 수백 통을 보내는데
     줄마다 서버를 부르면 안 된다 (7번).                                */
const ENV_PUB     = process.env.VAPID_PUBLIC  || '';
const ENV_PRIV    = process.env.VAPID_PRIVATE || '';
const ENV_SUBJECT = process.env.VAPID_SUBJECT || '';
let KEYS = null;                 /* {pub,priv,subject,from} — 한 번만 읽는다 */
async function keys() {
  if (KEYS) return KEYS;
  if (ENV_PUB && ENV_PRIV && ENV_SUBJECT) {
    KEYS = { pub: ENV_PUB, priv: ENV_PRIV, subject: ENV_SUBJECT, from: 'env' };
    return KEYS;
  }
  /* 장부를 못 읽으면 <b>없다고</b> 한다 — 빈 열쇠로 보내는 시늉을 하지 않는다 (1번) */
  if (!SB_KEY) return { pub: ENV_PUB, priv: ENV_PRIV, subject: ENV_SUBJECT, from: 'env' };
  try {
    const r = await sb('push_keys?id=eq.default&select=pub,priv,subject&limit=1');
    const row = (r && r.json && r.json[0]) || null;
    if (row && row.pub && row.priv && row.subject) {
      KEYS = { pub: row.pub, priv: row.priv, subject: row.subject, from: 'db' };
      return KEYS;
    }
  } catch (e) { /* 못 읽으면 아래에서 「없다」 고 말한다 */ }
  return { pub: ENV_PUB, priv: ENV_PRIV, subject: ENV_SUBJECT, from: 'env' };
}
function keysForget() { KEYS = null; }   /* 새로 저장한 직후 다시 읽게 */

/* ── <b>이 표가 누구 것인가</b> ────────────────────────────────────
   돌려주는 것 — { uid, status, msg, by }
     uid 가 있으면 그 사람이다. 없으면 <b>왜 못 봤는지</b>를 그대로 담는다.
     by  는 <b>무엇으로 물었나</b> — 'anon' 이면 제대로, 'service' 면 임시.   */
async function whoIs(token) {
  const ak = SB_ANON || SB_KEY;
  const by = SB_ANON ? 'anon' : 'service';
  if (!ak) return { uid: '', status: 0, msg: '서버에 Supabase 열쇠가 없습니다', by: 'none' };
  try {
    const r = await fetch(SB_URL + '/auth/v1/user',
      { headers: { apikey: ak, Authorization: 'Bearer ' + String(token || '') } });
    const j = await r.json().catch(() => null);
    const uid = (j && j.id) || '';
    const msg = uid ? '' : String((j && (j.msg || j.message || j.error_description)) || '').slice(0, 90);
    return { uid: uid, status: r.status || 0, msg: msg, by: by };
  } catch (e) { return { uid: '', status: 0, msg: '서버에 닿지 못했습니다', by: by }; }
}
/* <b>「Invalid API key」는 사장님 탓이 아니다</b> — 서버가 내민 열쇠를 Supabase 가
   거절한 것이다. 이 한 줄이 있고 없고가 「앱을 껐다 켜세요」를 스무 번 하느냐
   마느냐를 가른다.                                                        */
function isKeyFault(d) {
  return /invalid api key/i.test(String((d && d.msg) || ''));
}

/* ── 🩺 <b>서버 열쇠가 성한가</b> ───────────────────────────────────
   ★ <b>열쇠 자체는 한 글자도 안 내보낸다</b> (10번). 내보내는 것은
     <b>모양</b>(무슨 꼴인지·몇 글자인지)과 <b>Supabase 의 대답</b>뿐이다.
   ★ JWT 의 가운데 토막(payload)은 서명이 아니라 <b>누구나 읽을 수 있는 자리</b>다.
     거기서 role 과 ref(어느 프로젝트 것인지)만 본다 — 열쇠가 <b>다른 프로젝트</b>
     것이어도 똑같이 「Invalid API key」가 나오기 때문에, 이 둘을 갈라야 한다. */
function keyShape(k) {
  const s = String(k || '');
  if (!s) return { kind: 'none', len: 0 };
  const out = { kind: 'other', len: s.length };
  if (/^sb_secret_/.test(s)) { out.kind = 'sb_secret'; return out; }
  if (/^sb_publishable_/.test(s)) { out.kind = 'sb_publishable'; return out; }
  const p = s.split('.');
  if (p.length === 3) {
    out.kind = 'jwt';
    try {
      const j = JSON.parse(Buffer.from(p[1].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'));
      out.role = String(j.role || '');
      out.ref = String(j.ref || '');
      out.refOk = !!(out.ref && SB_URL.indexOf(out.ref) >= 0);
    } catch (e) { /* 못 읽으면 모양만 말한다 */ }
  }
  return out;
}
async function keyDiag() {
  const d = { url: String(SB_URL).replace(/^https?:\/\//, ''),
              key: keyShape(SB_KEY), anon: !!SB_ANON, vapidEnv: !!(ENV_PUB && ENV_PRIV && ENV_SUBJECT) };
  if (!SB_KEY) { d.live = { status: 0, msg: 'SUPABASE_SERVICE_ROLE_KEY 가 아예 없습니다' }; return d; }
  try {
    const r = await fetch(SB_URL + '/rest/v1/push_keys?select=id&limit=1',
      { headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY } });
    const t = (await r.text()).slice(0, 120);
    let msg = '';
    if (!r.ok) { try { const j = JSON.parse(t); msg = String(j.message || j.msg || j.hint || t); }
                 catch (e) { msg = t; } }
    d.live = { status: r.status || 0, msg: msg };
  } catch (e) { d.live = { status: 0, msg: '서버에 닿지 못했습니다' }; }
  return d;
}

const JSON_HEAD = { 'Content-Type': 'application/json; charset=utf-8' };
const TABLE = 'push_subs';
const TTL = 12 * 3600;           /* 12시간 안에 못 가면 버린다 — 어제 알람은 뜻이 없다 */
const TEST_GAP_MS = 60000;       /* 시험 알람은 1분에 한 번 */
const MAX_PER_RUN = 500;

/* ── base64url ─────────────────────────────────────────────────── */
function b64u(buf) {
  return Buffer.from(buf).toString('base64')
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64u(s) {
  return Buffer.from(String(s).replace(/-/g, '+').replace(/_/g, '/'), 'base64');
}

/* ── HKDF (RFC 5869) — 필요한 길이가 32바이트 이하라 한 덩이면 된다 ── */
function hmac(key, data) { return crypto.createHmac('sha256', key).update(data).digest(); }
function hkdf(salt, ikm, info, len) {
  const prk = hmac(salt, ikm);
  return hmac(prk, Buffer.concat([info, Buffer.from([1])])).subarray(0, len);
}
function info(label) { return Buffer.from('Content-Encoding: ' + label + '\0', 'utf8'); }

/* ── 봉하기 (RFC 8291 · aes128gcm) ──────────────────────────────
   받는 폰만 열 수 있게 봉합니다. 애플·구글 서버도 <b>못 읽습니다</b>. */
function seal(plain, p256dh, auth) {
  const uaPub = unb64u(p256dh);            /* 65바이트 — 0x04 || x || y */
  const authS = unb64u(auth);              /* 16바이트 */
  if (uaPub.length !== 65 || authS.length !== 16) throw new Error('구독 열쇠 모양이 이상합니다');

  const ecdh = crypto.createECDH('prime256v1');
  ecdh.generateKeys();
  const asPub  = ecdh.getPublicKey();      /* 65바이트 */
  const shared = ecdh.computeSecret(uaPub);

  /* 둘만 아는 값에서 재료를 뽑는다 — 라벨은 RFC 가 정한 글자 그대로여야 한다 */
  const keyInfo = Buffer.concat([Buffer.from('WebPush: info\0', 'utf8'), uaPub, asPub]);
  const ikm = hkdf(authS, shared, keyInfo, 32);

  const salt  = crypto.randomBytes(16);
  const cek   = hkdf(salt, ikm, info('aes128gcm'), 16);
  const nonce = hkdf(salt, ikm, info('nonce'), 12);

  /* 마지막 덩이라는 표시(0x02)를 글 뒤에 붙인다 */
  const pt = Buffer.concat([Buffer.from(plain, 'utf8'), Buffer.from([2])]);
  const c = crypto.createCipheriv('aes-128-gcm', cek, nonce);
  const body = Buffer.concat([c.update(pt), c.final(), c.getAuthTag()]);

  const head = Buffer.alloc(5);
  head.writeUInt32BE(4096, 0);             /* 한 덩이 크기 */
  head.writeUInt8(asPub.length, 4);
  return Buffer.concat([salt, head, asPub, body]);
}

/* ── 우리가 보냈다는 서명 (RFC 8292 · VAPID) ──────────────────── */
function vapidKey(K) {
  const pub = unb64u(K.pub);
  if (pub.length !== 65) throw new Error('VAPID_PUBLIC 이 65바이트가 아닙니다');
  return crypto.createPrivateKey({ format: 'jwk', key: {
    kty: 'EC', crv: 'P-256',
    x: b64u(pub.subarray(1, 33)), y: b64u(pub.subarray(33, 65)),
    d: b64u(unb64u(K.priv))
  }});
}
function vapidAuth(endpoint, K) {
  const aud = new URL(endpoint).origin;
  const head = b64u(Buffer.from(JSON.stringify({ typ: 'JWT', alg: 'ES256' }), 'utf8'));
  const body = b64u(Buffer.from(JSON.stringify({
    aud: aud, exp: Math.floor(Date.now() / 1000) + TTL, sub: K.subject
  }), 'utf8'));
  /* 서명은 r||s 64바이트 그대로여야 한다 — DER 로 보내면 401 이 돌아온다 */
  const sig = crypto.sign('sha256', Buffer.from(head + '.' + body, 'utf8'),
    { key: vapidKey(K), dsaEncoding: 'ieee-p1363' });
  return 'vapid t=' + head + '.' + body + '.' + b64u(sig) + ', k=' + K.pub;
}

/* ── 한 폰에 한 번 ─────────────────────────────────────────────── */
async function sendOne(row, msg) {
  const body = seal(JSON.stringify(msg), row.p256dh, row.auth);
  const r = await fetch(row.endpoint, {
    method: 'POST',
    headers: {
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      'Content-Length': String(body.length),
      TTL: String(TTL),
      Authorization: vapidAuth(row.endpoint, await keys())
    },
    body: body
  });
  return { ok: r.ok, status: r.status, text: r.ok ? '' : (await r.text()).slice(0, 160) };
}

/* ── 서버 장부 ─────────────────────────────────────────────────── */
async function sb(path, opts) {
  const r = await fetch(SB_URL + '/rest/v1/' + path, Object.assign({
    headers: {
      apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY,
      'Content-Type': 'application/json', Prefer: 'return=representation'
    }
  }, opts || {}));
  const t = await r.text();
  return { ok: r.ok, status: r.status, text: t, json: (() => { try { return JSON.parse(t); } catch (e) { return null; } })() };
}
async function drop(endpoint) {
  await sb(TABLE + '?endpoint=eq.' + encodeURIComponent(endpoint), { method: 'DELETE' });
}
async function touch(endpoint, failed) {
  await sb(TABLE + '?endpoint=eq.' + encodeURIComponent(endpoint), {
    method: 'PATCH',
    body: JSON.stringify(failed ? { last_at: new Date().toISOString(), fail: failed }
                                : { last_at: new Date().toISOString(), fail: 0 })
  });
}

async function ready() {
  if (!SB_KEY) return '서버가 장부를 못 읽습니다 — SUPABASE_SERVICE_ROLE_KEY 가 없습니다.';
  const K = await keys();
  if (!K.pub || !K.priv) return '서버에 알람 열쇠가 아직 없습니다 — 앱의 「🔑 알람 켜기 마무리」 를 눌러 주세요.';
  if (!K.subject) return '서버에 보낼 곳 주소(mailto:)가 아직 없습니다.';
  return '';
}
/* ── <b>한 기기에 한 번</b> ────────────────────────────────────
   홈 화면에 아이콘을 여럿 담으면(달력·CRM·TFA·고객365일) 아이폰은 그것을
   <b>각각 다른 웹앱</b>으로 봅니다. 그래서 같은 폰인데 구독 줄이 여러 개
   생기고, 그대로 두면 아침에 <b>그 수만큼</b> 울립니다. 「0건 알람은
   방해」라고 해 놓고 중복으로 울리면 같은 잘못입니다.

   같은 사람(owner_id)·같은 기기(ua)는 <b>가장 최근에 켠 줄</b>에만 보냅니다.
   기기 이름(ua)이 비어 있으면 묶지 않습니다 — 모르는 것을 같은 것으로
   치면 <b>안 울려야 할 폰이 아니라 울려야 할 폰이 빠집니다</b> (1번). */
function onePerDevice(rows) {
  const by = new Map();
  for (const r of rows) {
    const k = (r.owner_id || '') + '\u0000' + (r.ua || ('@' + r.endpoint));
    const p = by.get(k);
    if (!p || String(r.created_at || '') > String(p.created_at || '')) by.set(k, r);
  }
  return Array.from(by.values());
}
function kstHour() {
  return new Date(Date.now() + 9 * 3600 * 1000).getUTCHours();
}
/* <b>건수를 말하지 않습니다</b> — 서버가 세려면 「어느 상태를 며칠 만에
   다시 볼지」 표를 서버에도 또 적어야 하고, 그러면 사장님이 기준을 고치셨을
   때 화면과 알람이 다른 말을 합니다 (1번·5번). */
function morning() {
  return { title: 'APEX YUN PRO', body: '오늘 챙길 분을 확인할 시간입니다.', go: '/app/index.html' };
}

/* ══ 그 시각에 <b>무슨 말을 보낼까</b> ═══════════════════════════════
   2026-09-25 · 사장님 말씀 「알람 하루 네 번」.
   ★ 시각과 문구는 <b>app/alm-slots.js 한 곳</b>에 있습니다 — 앱도 같은
     파일을 읽습니다 (5번). 여기 또 적으면 화면과 알람이 다른 말을 합니다.
   ★ <b>여기서도 아무것도 안 셉니다</b> (1번·5번). 「확인할 시간입니다」
     까지고, 건수는 앱을 열면 그 자리에서 셉니다.
   ★ 표에 없는 시각이면 <b>여태 쓰던 아침 말</b>을 그대로 씁니다 — 사장님이
     시각을 옮기셨을 때 <b>말없이 안 보내는 것</b>보다 낫습니다.        */
function slotMsg(h) {
  let S = null;
  try { S = require('../app/alm-slots.js'); } catch (e) { S = null; }
  const s = S && S.almSlotAt ? S.almSlotAt(h) : null;
  if (!s) return morning();
  return { title: 'APEX YUN PRO', body: s.body, go: '/app/index.html' };
}

/* ══ 17시 <b>예상업적</b>만은 서버도 셉니다 ═══════════════════════════
   ★ 위의 「여기서도 아무것도 안 셉니다」 는 <b>그대로</b>입니다. 그 까닭은
     「세려면 앱의 기준을 <b>서버에도 또 적어야</b> 한다」 였습니다. 업적은
     <b>그 까닭이 안 맞습니다</b> — 세는 규칙이 <b>apex-pex.js 한 파일</b>에
     있고 앱도 같은 파일을 부릅니다. 적는 글도 <b>alm-slots.js 한 함수</b>
     입니다. 그래서 베껴 적는 자리가 <b>한 곳도 없습니다</b> (5번).
   ★ <b>그 분 것만</b> 셉니다 (3번) — push_subs.owner_id 는 auth.uid() 가
     기본값인 NOT NULL uuid 이고, dbs.assigned_to 도 <b>같은 uuid</b> 입니다
     (칸 목록으로 확인했습니다). 남의 금액이 섞이면 안 됩니다.
   ★ <b>한 사람에 한 번만</b> 묻습니다 (7번) — 폰이 둘이어도 장부는 한 번
     읽습니다. 그리고 <b>17시 그 한 판에서만</b> 묻습니다.
   ★ <b>못 읽으면 숫자를 한 자도 안 적습니다</b> (1번) — 표의 글을 그대로
     보냅니다. 지어낸 숫자보다 없는 숫자가 낫습니다.
   ★ 이름·주민번호 같은 것은 <b>한 칸도 안 받아 옵니다</b> — 세는 데 필요한
     다섯 칸만 고릅니다 (3번).                                           */
const PEX_COLS = 'stage,expect_premium,contract_premium,closed_reason,contracted_at';
async function pexFor(ownerId, cache) {
  if (!ownerId) return null;
  if (cache && cache.has(ownerId)) return cache.get(ownerId);
  let out = null;
  try {
    const PEX = require('../apex-pex.js');
    const g = await sb('dbs?assigned_to=eq.' + encodeURIComponent(ownerId)
      + '&select=' + PEX_COLS + '&limit=2000');
    if (g.ok && Array.isArray(g.json)) {
      const rows = g.json.map(x => ({
        stage: x.stage, closed: ('' + (x.closed_reason || '')).trim(),
        expect: x.expect_premium, contract: x.contract_premium, cdate: x.contracted_at }));
      /* 「이번 달」 은 <b>한국 시각</b>으로 셉니다 — UTC 로 세면 매월 1일
         아침 9시 전까지 지난달로 잡힙니다.                               */
      const kst = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 7);
      out = PEX.sum(rows, kst);
    }
  } catch (e) { out = null; }
  if (cache) cache.set(ownerId, out);
  return out;
}
/* 그 폰에 보낼 글 — 슬롯이 <b>예상업적</b>이고 셀 수 있으면 숫자를 담고,
   아니면 slotMsg 가 주는 표의 글을 그대로 보냅니다.                      */
async function slotMsgFor(h, row, cache) {
  const base = slotMsg(h);
  let S = null;
  try { S = require('../app/alm-slots.js'); } catch (e) { S = null; }
  const slot = S && S.almSlotAt ? S.almSlotAt(h) : null;
  if (!slot || slot.k !== 'perf' || !S.almPerfLine) return base;
  const o = await pexFor(row && row.owner_id, cache);
  const line = o ? S.almPerfLine(o) : null;
  if (!line) return base;                    /* 못 셌거나 금액이 다 0 */
  return { title: line.title, body: line.body, go: base.go };
}

/* ══ 💬 <b>팀원 약속</b> — 지점장 · 대표에게 숫자와 내용 (판 X577) ═══════════
   사장님 말씀 (2026-11-26) 「숫자와 내용까지, 각 담당 지점장이 알람으로 보고 받게」.
   ★ 위의 「여기서도 아무것도 안 셉니다」 의 까닭은 「서버에도 또 적어야 한다」 였습니다.
     약속도 17시 예상업적과 <b>같은 예외</b>입니다 — 늦음 · 놓칠 뻔 · 이름 가리기 · 알람 글이
     <b>app/promise-rule.js 한 파일</b>(MPR)에 있고 앱도 같은 파일을 부릅니다. 여기서는
     사람을 모으고 보내기만 합니다. 베껴 적는 자리가 한 곳도 없습니다 (5번).
   ★ 받는 사람 —
       지점장 · 팀장 (role leader · branch_manager)  자기 팀(team_members) 사람 것만
       대표          (role admin · owner · master)    전부 + 팀마다 숫자
     표의 규칙(migration_85 의 tp_can_read)과 <b>같은 갈림</b>입니다 — 알람으로 못 보는 것을
     더 보내지 않습니다.
   ★ 시각은 MPR.PUSH_H(한국 시각) 한 판 — push_subs.hours 와 따로 갑니다. 지점장이
     다른 알람을 꺼 두었어도 이 보고는 갑니다(사장님이 시키신 보고라서).
   ★ 열린 약속이 0건인 사람에게는 <b>안 보냅니다</b> — 「0건」 알람은 방해입니다.
   ★ 고객 이름은 MPR 이 가린 꼴로만 나갑니다(잠긴 화면에 뜹니다 · 3번).
   ★ 못 읽으면 <b>한 통도 안 보냅니다</b> — 반만 센 수를 보내지 않습니다 (1번).
   ★ 서버 장부는 그 한 판에 <b>다섯 번</b>만 읽습니다(사람 · 팀 · 소속 · 약속 · 폰) (7번).
   ★★ 팀원 본인 알람도 여기서 같이 보냅니다(사업단장 「각자 팀원들에게도 … 수시적으로 안내」) —
     8시 ☀️ 오늘 챙길 약속 · 12 · 17시 📋 아직 남은 약속(남았을 때만) · ⏰ 시각 있는 약속 30분 전.
     부르는 곳은 netlify/functions/promise-cron.js 하나(30분마다). 글은 MPR.memberPush · soonPush.
   ★ 자비스 「챙기는 중」 의 다른 칸(노쇼 전날 · 증권 전달 · 소개 차례)은 <b>세지 않습니다</b> — 그 규칙은
     앱(home-v2 jvData)에만 있어 서버에 또 적으면 화면과 알람이 다른 말을 합니다(위 slotMsg 와 같은 까닭).  */
const TP_BOSS = ['admin', 'owner', 'master'];
const TP_LEAD = ['leader', 'branch_manager'];
async function promisePush(h, opt) {
  opt = opt || {};
  let R = null;
  try { R = require('../app/promise-rule.js'); } catch (e) { R = null; }
  if (!R) return { ok: false, reason: 'promise-rule.js 를 못 읽었습니다' };
  let A = null;
  if (opt.act) { try { A = require('../app/activity-rule.js'); } catch (e) { A = null; } }
  const min = opt.min === 30 ? 30 : 0;
  const team =(h === R.PUSH_H && min === 0) || !!opt.force;          /* 지점장 · 대표 아침 보고 */
  const mine = (R.MEM_H.indexOf(h) >= 0 && min === 0) || !!opt.force; /* 팀원 본인 8 · 12 · 17 */
  const today = opt.today || R.kstYmd();
  const nowMin = opt.nowMin != null ? opt.nowMin : h * 60 + min;     /* ⏰ 30분 전 — 매 판 */
  const COLS = 'member_id,team_id,text,who,due,time,created_at,status';
  /* 정각 보고가 없는 판은 <b>오늘 시각 있는 약속만</b> 읽습니다 — 30분마다 깨어나도 가볍게 (7번) */
  const pq = (team || mine)
    ? 'team_promises?status=eq.open&select=' + COLS + '&limit=5000'
    : 'team_promises?status=eq.open&due=eq.' + today + '&time=not.is.null&select=' + COLS + '&limit=2000';
  const need = [sb(pq)];
  if (team || mine) need.push(sb('profiles?select=id,name,role,active&limit=2000'));
  if (team) need.push(sb('teams?select=id,name&limit=500'), sb('team_members?select=team_id,member_id&limit=5000'));
  const got = await Promise.all(need);
  for (const x of got) {
    if (!x.ok || !Array.isArray(x.json)) return { ok: false, reason: '장부를 못 읽었습니다 — ' + String(x.text || '').slice(0, 120) };
  }
  const rows = got[0].json, pp = got[1] ? got[1].json : null;
  const off = new Set(), nm = {};
  (pp || []).forEach(p => { nm[p.id] = p.name || '팀원'; if (p.active === false) off.add(p.id); });
  const out = new Map();                       /* 받는 사람 → [글…] */
  const add = (id, m) => { if (!m || off.has(id)) return; (out.get(id) || out.set(id, []).get(id)).push(m); };
  /* ① 지점장 · 대표 — 팀 보고 (갈림은 migration_85 의 tp_can_read 와 같음) */
  const msgs = new Map();
  if (team) {
    const teams = {}, teamOf = {}, inTeam = {};
    got[2].json.forEach(t => { teams[t.id] = t.name || ''; });
    got[3].json.forEach(m => { (teamOf[m.member_id] = teamOf[m.member_id] || []).push(m.team_id); (inTeam[m.team_id] = inTeam[m.team_id] || []).push(m.member_id); });
    pp.forEach(p => {
      if (p.active === false) return;
      let L = null, all = false;
      if (TP_BOSS.indexOf(p.role) >= 0) { L = rows; all = true; }
      else if (TP_LEAD.indexOf(p.role) >= 0) {
        const ids = new Set();
        (teamOf[p.id] || []).forEach(t => (inTeam[t] || []).forEach(m => ids.add(m)));
        L = rows.filter(r => ids.has(r.member_id));
      }
      if (!L) return;
      let m = R.pushFor(L, nm, today, all ? { all: true, teams: teams } : {});
      /* 👥 활동 없는 팀원(판 X889) — activityRun 이 센 그대로 한 줄 더함 · 약속이 없어도 이 줄만으로 보냄 */
      const al = opt.act && opt.act[p.id] && A ? A.pushLine(opt.act[p.id]) : '';
      if (al && m) m = Object.assign({}, m, { body: m.body + '\n' + al });
      else if (al) m = { title: '☀️ 아침 조회 · 활동 없는 팀원', body: al, go: '/app/index.html', tag: R.TAG };
      if (m) { msgs.set(p.id, m); add(p.id, m); }
    });
  }
  /* ② 팀원 본인 — 자기 약속만 · 고객에게는 아무것도 안 감 */
  const by = {};
  rows.forEach(r => { (by[r.member_id] = by[r.member_id] || []).push(r); });
  let meN = 0, soonN = 0;
  Object.keys(by).forEach(id => {
    if (mine) { const m = R.memberPush(by[id], h, today); if (m && !off.has(id)) { meN++; add(id, m); } }
    const s = R.soonPush(by[id], today, nowMin); if (s && !off.has(id)) { soonN++; add(id, s); }
  });
  if (!out.size) return { ok: true, people: 0, sent: 0, rows: rows.length, team: team, mine: mine, min: min };
  if (opt.dry) return { ok: true, dry: true, people: out.size, rows: rows.length, msgs: msgs, out: out, meN: meN, soonN: soonN };
  const d = await deliver(out);
  if (!d.ok) return d;
  return { ok: true, people: out.size, rows: rows.length, team: msgs.size, me: meN, soon: soonN, sent: d.sent, gone: d.gone, failed: d.failed };
}

/* ── 받는 사람 → [글…] 을 <b>그 사람 폰에만</b> 보냅니다 (약속 · 할 일 두 알람이 같이 씀 · 5번) ── */
async function deliver(out) {
  const ids = Array.from(out.keys());
  if (!ids.length) return { ok: true, sent: 0, gone: 0, failed: 0 };
  const s = await sb(TABLE + '?owner_id=in.(' + ids.join(',') + ')&select=*&limit=' + MAX_PER_RUN);
  if (!s.ok || !Array.isArray(s.json)) return { ok: false, reason: '폰 장부를 못 읽었습니다' };
  let sent = 0, gone = 0, failed = 0;
  for (const row of onePerDevice(s.json)) {
    const L = out.get(row.owner_id); if (!L) continue;
    for (const m of L) {
      let r;
      try { r = await sendOne(row, { title: m.title, body: m.body, go: m.go, tag: m.tag }); }
      catch (e) { failed++; continue; }
      if (r.ok) { sent++; await touch(row.endpoint, 0); }
      else if (r.status === 404 || r.status === 410) { gone++; await drop(row.endpoint); break; }
      else { failed++; await touch(row.endpoint, (row.fail || 0) + 1); }
    }
  }
  return { ok: true, devices: s.json.length, sent: sent, gone: gone, failed: failed };
}

/* ══ 📋 <b>내 할 일</b> 알람 (판 X614 · 사업단장 2026-11-29 「어떻게 내게 스케줄을 관리하고 공유하고
   알림을 띄울지 해결해봐」) ═══════════════════════════════════════════════════
   「📋 APEX 할 일」 앱이 apex_user_kv 의 「apex_biseo_todos_v1」 칸에 적은 개인 할 일을 <b>CRM 서버가</b>
   울립니다 — 이제까지는 PC 카톡 비서가 보내서 PC 가 자면 안 왔습니다.
   ★ 그 칸이 있는 사람 <b>본인 폰에만</b>(push_subs.owner_id = 칸 주인). 지점장 · 대표 보고에는 안 넣습니다.
   ★ 칸은 service role 로만 읽습니다(이 파일의 sb · 서버 안). 앱으로는 아무것도 안 나갑니다.
   ★ 무엇을 언제 보낼지는 app/todo-rule.js(TDR) 한 곳 — 여기서는 세지 않습니다 (5번).
   ★ 칸 글이 깨졌으면 그 사람은 <b>건너뜁니다</b> — 숫자를 지어내지 않습니다 (1번). 몇 명 건너뛰었는지는 bad 로 남김.
   ★ 부르는 곳은 netlify/functions/promise-cron.js(30분마다) — 8 · 12 · 17시 정각 + 매 판 30분 전.   */
async function todoPush(h, opt) {
  opt = opt || {};
  let T = null;
  try { T = require('../app/todo-rule.js'); } catch (e) { T = null; }
  if (!T) return { ok: false, reason: 'todo-rule.js 를 못 읽었습니다' };
  const min = opt.min === 30 ? 30 : 0;
  const slot = (T.MEM_H.indexOf(h) >= 0 && min === 0) || !!opt.force;
  const today = opt.today || T.kstYmd();
  const nowMin = opt.nowMin != null ? opt.nowMin : h * 60 + min;
  const q = await sb('apex_user_kv?k=eq.' + encodeURIComponent(T.KEY) + '&select=user_id,v&limit=500');
  if (!q.ok || !Array.isArray(q.json)) return { ok: false, reason: '할 일 칸을 못 읽었습니다 — ' + String(q.text || '').slice(0, 120) };
  const out = new Map();
  let bad = 0, slotN = 0, soonN = 0;
  for (const r of q.json) {
    const d = T.parse(r.v);
    if (!d || !r.user_id) { bad++; continue; }
    const L = [];
    if (slot) { const m = T.slotPush(d.todos, opt.force ? T.MEM_H[0] : h, today); if (m) { slotN++; L.push(m); } }
    const s = T.soonPush(d.todos, today, nowMin); if (s) { soonN++; L.push(s); }
    if (L.length) out.set(r.user_id, L);
  }
  if (opt.dry) return { ok: true, dry: true, people: out.size, kv: q.json.length, bad: bad, slot: slotN, soon: soonN, out: out };
  if (!out.size) return { ok: true, people: 0, sent: 0, kv: q.json.length, bad: bad, slot: slot };
  const dl = await deliver(out);
  if (!dl.ok) return dl;
  return { ok: true, people: out.size, kv: q.json.length, bad: bad, slot: slotN, soon: soonN, devices: dl.devices, sent: dl.sent, gone: dl.gone, failed: dl.failed };
}

/* ══ 🟢 <b>네이버 일정</b> 알람 (판 X1015 · 사장님 말씀 2026-12-17 「각자 할일들을 알람을 미리 계속 띄어줘야만해」) ══
   네이버 줄이 적힌 칸(apex_naver_cal_v1)의 주인 <b>본인 폰에만</b> — 사장님은 사장님 네이버 전부, 팀원은 이름이 든 줄만
   (팀원 몫은 naver-run.js 가 나눠 적음). 아침 8시 「오늘 네이버 일정」 + 시각 있는 일정 30분 전 ⏰.
   ★ 무엇을 언제 보낼지는 app/naver-rule.js(NVR) 한 곳. 칸이 깨졌으면 그 사람은 건너뜀(bad · 1번).
   ★ 부르는 곳은 netlify/functions/promise-cron.js(30분마다). */
async function naverPush(h, opt) {
  opt = opt || {};
  let V = null;
  try { V = require('../app/naver-rule.js'); } catch (e) { V = null; }
  if (!V) return { ok: false, reason: 'naver-rule.js 를 못 읽었습니다' };
  const min = opt.min === 30 ? 30 : 0;
  const slot = (h === V.SLOT_H && min === 0) || !!opt.force;
  const today = opt.today || V.kstYmd();
  const nowMin = opt.nowMin != null ? opt.nowMin : h * 60 + min;
  const q = await sb('apex_user_kv?k=eq.' + encodeURIComponent(V.KEY) + '&select=user_id,v&limit=2000');
  if (!q.ok || !Array.isArray(q.json)) return { ok: false, reason: '네이버 칸을 못 읽었습니다 — ' + String(q.text || '').slice(0, 120) };
  const out = new Map();
  let bad = 0, slotN = 0, soonN = 0;
  for (const r of q.json) {
    const d = V.parse(r.v);
    if (!d || !r.user_id) { bad++; continue; }
    const L = [];
    if (slot) { const m = V.slotPush(d.items, V.SLOT_H, today, d.src === 'team'); if (m) { slotN++; L.push(m); } }
    const s = V.soonPush(d.items, today, nowMin); if (s) { soonN++; L.push(s); }
    if (L.length) out.set(r.user_id, L);
  }
  if (opt.dry) return { ok: true, dry: true, people: out.size, kv: q.json.length, bad: bad, slot: slotN, soon: soonN, out: out };
  if (!out.size) return { ok: true, people: 0, sent: 0, kv: q.json.length, bad: bad, slot: slot };
  const dl = await deliver(out);
  if (!dl.ok) return dl;
  return { ok: true, people: out.size, kv: q.json.length, bad: bad, slot: slotN, soon: soonN, devices: dl.devices, sent: dl.sent, gone: dl.gone, failed: dl.failed };
}

/* ↓ 👥 아래 활동량 덩이는 이 갈래(판 X889)가 넣은 것입니다 — main 의 🟢 네이버 일정(판 X1015)과
   같은 자리에 붙어 부딪혔으나 <b>서로 다른 새 덩이</b>라 둘 다 둡니다 (2026-12-23 · 받아 붙이며). */
/* ══ 👥 <b>활동 없는 팀원</b> → EM 본인 할 일 칸 (판 X889 · 사업단장 2026-12-04 「EM 한테도 이거 뜨게하고,
   애들 활동량도 체크해서 알릴수 있도록 해」) ═══════════════════════════════════════════════════
   promise-cron 8:00 판이 부릅니다(약속 알림보다 먼저). 세는 규칙은 app/activity-rule.js(ACT) 한 곳.
   ★ 칸에 쓰는 법 — <b>다시 읽고 · 얹고 · 「그 사이 안 바뀌었을 때만」 씁니다</b>(updated_at 이 읽은 그대로인 줄만 PATCH ·
     트리거 apex_kv_touch 가 저장마다 updated_at 을 바꿈). 그 사이 EM 이 체크했으면 0줄 → 다시 읽어 한 번 더.
     칸이 없던 EM 은 새로 만듭니다(이미 생겼으면 409 → 다시 읽어 얹음). EM 이 고친 것은 안 날아갑니다.
   ★ 넣을 줄이 없고 칸도 없으면 칸을 만들지 않습니다 · 칸 글이 깨졌으면 건너뜀(bad) — 지어내지 않음 (1번).
   ★ 돌려주는 act — {EM id: [묶음…]} — promisePush 가 아침 조회에 한 줄을 더할 때 씁니다(다시 안 셈 · 5번). */
async function activityRun(opt) {
  opt = opt || {};
  let A = null;
  try { A = require('../app/activity-rule.js'); } catch (e) { A = null; }
  if (!A) return { ok: false, reason: 'activity-rule.js 를 못 읽었습니다' };
  if (!SB_KEY && !opt.sb) return { ok: false, reason: '서버가 장부를 못 읽습니다 — SUPABASE_SERVICE_ROLE_KEY 가 없습니다.' };
  const q = opt.sb || sb;
  const today = opt.today || A.kstYmd();
  const nowMs = opt.nowMs != null ? opt.nowMs : Date.now();
  const since = new Date(nowMs - A.DAYS * 864e5).toISOString();
  const apFrom = new Date(Date.parse(today + 'T00:00:00+09:00')).toISOString();
  const got = await Promise.all([
    q('profiles?select=id,name,role,active&limit=2000'),
    q('teams?select=id,name&limit=500'),
    q('team_members?select=team_id,member_id&limit=5000'),
    q('calls?select=created_by,call_at,appointment_at&or=(call_at.gte.' + encodeURIComponent(since) + ',appointment_at.gte.' + encodeURIComponent(apFrom) + ')&limit=20000')
  ]);
  for (const x of got) {
    if (!x.ok || !Array.isArray(x.json)) return { ok: false, reason: '장부를 못 읽었습니다 — ' + String(x.text || '').slice(0, 120) };
  }
  const P = A.plan({ profiles: got[0].json, teams: got[1].json, members: got[2].json, calls: got[3].json, today: today, nowMs: nowMs });
  const act = {};
  P.rows.forEach(r => { (act[r.emId] = act[r.emId] || []).push(r); });
  let wrote = 0, same = 0, bad = 0, lost = 0;
  const lines = {};
  for (const id of Object.keys(act)) {
    const items = act[id].map(r => A.itemFor(r, today)).filter(Boolean);
    lines[id] = items.length;
    if (opt.dry) continue;
    let done = false;
    for (let tryN = 0; tryN < 3 && !done; tryN++) {
      const cur = await q('apex_user_kv?user_id=eq.' + id + '&k=eq.' + encodeURIComponent(A.KEY) + '&select=v,updated_at&limit=1');
      if (!cur.ok || !Array.isArray(cur.json)) { lost++; break; }
      const row = cur.json[0] || null;
      if (!row && !items.length) { same++; done = true; break; }
      const f = A.merge(row ? row.v : null, items);
      if (!f) { bad++; done = true; break; }
      const body = JSON.stringify(f);
      let w;
      if (row) {
        w = await q('apex_user_kv?user_id=eq.' + id + '&k=eq.' + encodeURIComponent(A.KEY) + '&updated_at=eq.' + encodeURIComponent(row.updated_at),
          { method: 'PATCH', body: JSON.stringify({ v: body }) });
        if (w.ok && Array.isArray(w.json) && w.json.length) { wrote++; done = true; }
      } else {
        w = await q('apex_user_kv', { method: 'POST', body: JSON.stringify({ user_id: id, k: A.KEY, v: body }) });
        if (w.ok) { wrote++; done = true; }
      }
    }
    if (!done) lost++;
  }
  return { ok: true, today: today, ems: Object.keys(act).length, lines: lines, wrote: wrote, same: same, bad: bad, lost: lost,
    skipped: P.skipped, act: act, dry: !!opt.dry };
}

/* 이 시각에 <b>깨워야 할 폰</b>을 고르는 조건.
   hours(새 칸)에 그 시각이 들어 있거나, 아직 준비 SQL 을 안 돌리셔서
   hours 가 비어 있으면 <b>옛 hour 한 칸</b>으로 고릅니다 — 칸이 생기기
   전에도 아침 알람이 그대로 옵니다 (조용히 망가지지 않습니다). */
function pickAt(h) {
  return 'or=(hours.cs.{' + h + '},and(hours.is.null,hour.eq.' + h + '))';
}

/* ══ 💳 구독 알림 — 결제 실패 · 자동 종료 · 만료 임박 (판 X633) ══════
   사장님 말씀 2026-11-29 「둘 다 만들어줘 구독 장부부터」 — 둘째가 이것입니다.

   ⚠ 왜 — 결제가 실패해도 <b>아무도 몰랐습니다.</b> 설정 화면을 열어 봐야 알고,
     고객은 자기 카드가 안 긁힌 것을 모른 채 쓰다가 기간이 끝나 닫혔습니다.
     구독 장사에서 가장 아픈 것이 <b>모르고 지나가는 실패</b>입니다.

   ★ <b>새 예약(크론)을 안 만들었습니다</b> (5번 · 7번). 자동결제 크론이 이미
     매일 새벽 도니, <b>그 자리에서</b> 알립니다 — 실패를 아는 곳이 그곳입니다.
   ★ 알림 틀(열쇠 · 봉하기 · 죽은 주소 지우기)은 <b>이 파일 것을 그대로</b>
     씁니다 — 베끼지 않습니다.
   ★ <b>D-7 과 D-1 에만</b> 보냅니다. 「7일 이내」 로 하면 이레 내리 같은 말을
     보냅니다. 두 날만 집으면 <b>기억해 둘 것이 없고</b> 안 쌓입니다 (1번).
   ★ 못 읽으면 <b>한 통도 안 보냅니다</b> — 지어낸 수를 폰에 띄우지 않습니다 (1번).
   ★ 대표에게는 <b>모아서 한 통</b>, 본인에게는 <b>자기 것만</b>.
   ⚠ 고객 자료는 한 줄도 안 나갑니다 — 구독하신 설계사(팀원) 이름뿐입니다 (3번). */
const BILL_BOSS = ['owner', 'admin', 'master'];
const BILL_DAYS = [7, 1];        /* 만료 며칠 전에 알리나 — 여기 하나 (5번) */

function billKstYmd(ms) {
  return new Date(ms + 9 * 3600 * 1000).toISOString().slice(0, 10);
}
/* 며칠 남았나 — 한국 날짜로 가릅니다 (앱의 osPlanLeftDays 와 같은 뜻) */
function billLeft(until, now) {
  try {
    const a = billKstYmd(Date.parse(until)), b = billKstYmd(now);
    if (!a || !b) return null;
    return Math.round((Date.parse(a + 'T00:00:00Z') - Date.parse(b + 'T00:00:00Z')) / 86400000);
  } catch (e) { return null; }
}
/* ev : charge-due 가 준 것 — [{kind:'fail'|'ended', member_id, fail_count, error}] */
async function billPush(ev, opt) {
  opt = opt || {};
  const bad = await ready();
  if (bad) return { ok: false, sent: 0, reason: bad };
  const now = opt.now || Date.now();

  const got = await Promise.all([
    sb('profiles?select=id,name,role,active,plan,plan_until&limit=2000'),
    sb(TABLE + '?select=*&limit=' + MAX_PER_RUN)
  ]);
  for (const x of got) {
    if (!x.ok || !Array.isArray(x.json)) return { ok: false, sent: 0, reason: '장부를 못 읽었습니다 — ' + String(x.text || '').slice(0, 120) };
  }
  const pp = got[0].json, subs = onePerDevice(got[1].json);
  const nm = {}, off = new Set(), boss = [];
  pp.forEach(x => {
    nm[x.id] = x.name || '팀원';
    if (x.active === false) off.add(x.id);
    else if (BILL_BOSS.indexOf(x.role) >= 0) boss.push(x.id);
  });

  /* ① 만기 임박 — D-7 · D-1 인 분만 */
  const soon = [];
  pp.forEach(x => {
    if (off.has(x.id) || BILL_BOSS.indexOf(x.role) >= 0) return;   /* 대표는 늘 열려 있습니다 */
    if (!x.plan_until) return;                                      /* 기간 없음 = 무기한 (1번) */
    const d = billLeft(x.plan_until, now);
    if (d != null && BILL_DAYS.indexOf(d) >= 0) soon.push({ id: x.id, days: d });
  });

  /* ② 사람마다 보낼 글
     ⚠ 판 X692 — 누르면 열 곳은 <b>go</b> 입니다(알람 일꾼 sw.js 가 읽는 이름). 예전에 url 로 적어 늘 홈이 열렸습니다 */
  const mine = new Map();
  const put = (id, m) => { if (!id || off.has(id)) return; (mine.get(id) || mine.set(id, []).get(id)).push(m); };
  (ev || []).forEach(e => {
    if (e.kind === 'fail')
      put(e.member_id, {
        title: '💳 카드 결제가 안 됐습니다',
        body: '남은 이용기간까지는 그대로 쓰실 수 있어요. 카드를 다시 걸어 주세요.'
            + (e.fail_count ? (' (' + e.fail_count + '번째)') : ''),
        tag: 'apex-bill-me', go: '/app/index.html#pricing'
      });
    else if (e.kind === 'ended')
      put(e.member_id, {
        title: '💳 자동결제가 끝났습니다',
        body: '카드 결제가 잇달아 안 돼 자동으로 종료했어요. 다시 등록하시면 이어집니다.',
        tag: 'apex-bill-me', go: '/app/index.html#pricing'
      });
  });
  soon.forEach(x => put(x.id, {
    title: '⏳ 구독이 ' + x.days + '일 뒤 끝납니다',
    body: x.days === 1 ? '내일까지입니다. 이어서 쓰시려면 결제해 주세요.' : '이어서 쓰시려면 미리 결제해 주세요.',
    tag: 'apex-bill-soon', go: '/app/index.html#pricing'
  }));

  /* ③ 대표 — 모아서 한 통. <b>아무 일도 없으면 안 보냅니다</b> (7번) */
  const nf = (ev || []).filter(e => e.kind === 'fail').length;
  const ne = (ev || []).filter(e => e.kind === 'ended').length;
  if (nf || ne || soon.length) {
    const bits = [];
    if (nf) bits.push('결제 실패 ' + nf + '명');
    if (ne) bits.push('자동 종료 ' + ne + '명');
    if (soon.length) bits.push('곧 끝남 ' + soon.length + '명');
    const who = (ev || []).filter(e => e.kind === 'fail' || e.kind === 'ended')
      .map(e => nm[e.member_id] || '팀원').slice(0, 4).join(' · ');
    boss.forEach(id => put(id, {
      title: '💳 구독에 챌 것이 있습니다',
      body: bits.join(' · ') + (who ? (' — ' + who) : ''),
      tag: 'apex-bill-boss', go: '/app/index.html#settings'
    }));
  }
  if (!mine.size) return { ok: true, sent: 0, reason: '알릴 것이 없습니다' };

  /* ④ 보냅니다 — 죽은 주소는 그 자리에서 지웁니다 (7번) */
  let sent = 0, failed = 0;
  for (const row of subs) {
    const L = mine.get(row.owner_id);
    if (!L || !L.length) continue;
    for (const m of L) {
      /* ⚠ 판 X692 — 한 기기에서 터져도(열쇠 모양·네트워크) <b>다음 기기로</b> 갑니다. 예전에는 하나가 터지면
         그 판의 남은 알림이 전부 안 나갔습니다. 몇 통 못 갔는지는 failed 로 남깁니다 (1번) */
      let r;
      try { r = await sendOne(row, m); } catch (e) { failed++; continue; }
      if (r.ok) { sent++; continue; }
      /* ⚠ drop 은 <b>주소(endpoint)</b>를 받습니다. 여기서 줄(row)을 통째로 넘겨 「endpoint=eq.[object Object]」 를
         지우려 했고, 죽은 주소가 장부에 남아 결제 알림마다 또 실패했습니다 (판 X692 · check-ledger2 [7]) */
      if (r.status === 404 || r.status === 410) { await drop(row.endpoint); break; }
    }
  }
  return { ok: true, sent: sent, failed: failed, fails: nf, ended: ne, soon: soon.length };
}

/* ══ 🤖 <b>클로드 세션이 끝났습니다</b> — 컴퓨터에만 (판 X692 · 사장님 말씀 2026-12-02
   「클로드 … 세션이 완료되면 나에게 알람이 고정되도록」 → 「컴퓨터에 알람 시스템을 만들어줘」) ══
   scripts/claude-done.js(클로드의 Stop 갈고리)가 push.js ?a=claude 로 부르면 여기서 보냅니다.
   ★ <b>컴퓨터에만</b> — 기기 이름(ua)에 폰·태블릿 표시가 있으면 안 보냅니다. ua 가 비어 무슨
     기기인지 모르면 <b>안 보내고 몇 대인지 셉니다</b>(unknown) — 폰일 수도 있습니다 (1번).
   ★ <b>대표 본인에게만</b>(profiles.role owner·master) — CLAUDE_NOTIFY_UID 가 있으면 그 한 사람.
   ★ 세션마다 딱지가 따로(claude-<세션>) — 세션 셋이 끝나면 석 장, 같은 세션이 또 끝나면 그 한 장이 바뀝니다.
   ★ <b>누르기 전까지 남습니다</b>(sticky → sw.js 의 requireInteraction).
   ★ 여는 주소는 claude.ai/code 뿐입니다 — 남이 보낸 주소를 알람에 실어 여는 일은 없습니다.
   ★ 고객 이름이 들어올 자리가 없습니다 — 받는 것은 저장소·갈래 이름과 세션 번호뿐 (3번).      */
const CLAUDE_DESK_NO = /Mobi|Android|iPhone|iPad|iPod/i;
function claudeIsDesk(ua) {
  ua = String(ua || '');
  if (!ua) return null;                       /* 모른다 — 지어 정하지 않는다 */
  return !CLAUDE_DESK_NO.test(ua);
}
function claudeNote(m) {
  m = m || {};
  const clean = (x, n) => String(x || '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, n);
  const sid = clean(m.sid, 64).replace(/[^A-Za-z0-9_-]/g, '');
  const where = clean(m.where, 80);
  const go = /^https:\/\/claude\.ai\/code(\/[A-Za-z0-9_\/-]*)?$/.test(String(m.go || '')) ? String(m.go) : 'https://claude.ai/code';
  return {
    title: '🤖 클로드 세션이 끝났습니다',
    body: (where ? where + ' — ' : '') + '다음 말씀을 기다립니다. 눌러서 여세요.',
    tag: 'claude-' + (sid || 'x'),
    go: go,
    sticky: true
  };
}
async function claudePush(m) {
  const bad = await ready();
  if (bad) return { ok: false, reason: bad };
  let ids = [];
  const one = String(process.env.CLAUDE_NOTIFY_UID || '').trim();
  if (one) ids = [one];
  else {
    const p = await sb('profiles?role=in.(owner,master)&select=id&limit=5');
    ids = (p.json || []).map(r => r.id).filter(Boolean);
  }
  if (!ids.length) return { ok: false, reason: '알람 받을 대표를 못 찾았습니다 — CLAUDE_NOTIFY_UID 를 넣어 주세요.' };
  const s = await sb(TABLE + '?owner_id=in.(' + ids.map(encodeURIComponent).join(',') + ')&select=*&limit=' + MAX_PER_RUN);
  if (!s.ok || !Array.isArray(s.json)) return { ok: false, reason: '기기 장부를 못 읽었습니다' };
  let unknown = 0, phones = 0;
  const desks = onePerDevice(s.json).filter(r => {
    const d = claudeIsDesk(r.ua);
    if (d === null) { unknown++; return false; }
    if (!d) { phones++; return false; }
    return true;
  });
  if (!desks.length) return { ok: false, sent: 0, phones: phones, unknown: unknown,
    reason: '알람을 켠 컴퓨터가 없습니다 — 컴퓨터 크롬에서 APEX 를 열어 「🔔 알람 켜기」 를 눌러 주세요.' };
  const note = claudeNote(m);
  let sent = 0, gone = 0, failed = 0;
  for (const row of desks) {
    let r;
    try { r = await sendOne(row, note); } catch (e) { failed++; continue; }
    if (r.ok) sent++;
    else if (r.status === 404 || r.status === 410) { gone++; await drop(row.endpoint); }
    else failed++;
  }
  return { ok: sent > 0, sent: sent, gone: gone, failed: failed, phones: phones, unknown: unknown };
}

/* ══ 💛 판 X1154 — <b>팀 챙김 알람</b> (사장님 말씀 2026-12-18 「APEX로 알람 띄울 수 있도록 하고, 도움 필요하다고 하면 각 리더와 내게 알람이 뜨도록」) ══
   앱(app/team-care.js)이 한마디를 담은 <b>바로 뒤</b>에 push?a=care 로 그 줄 id 하나만 보냅니다. 서버가 장부를 다시 읽어 확인합니다.
   · nudge — 보낸 사람이 그 줄의 from_user 이고 · 10분 안 · 받는 팀원의 팀장 · 지점장(같은 팀) 또는 대표 · 관리자 → 받는 팀원 폰
   · help  — 누른 사람이 그 줄의 to_user 이고 · 지금 「도와주세요」 · 10분 안 → 그 팀원의 팀장 · 지점장(팀 소속표) 폰.
             ★ 대표 · 관리자 · 마스터에게는 안 보냅니다(사장님 「알림은 할 일 앱 하나로」 — 카톡 비서가 할 일 앱으로 올림).
   ★ 누구에게 · 무슨 글 · 언제는 app/team-care.js 한 곳(RULE.careBad · canNudge · helpTo · pushNudge · pushHelp) — 여기서 또 안 적음 (5번).
   ★ 알람 글에 고객 이름 없음 · 새 표 없음(apex_todo_requests · profiles · team_members 읽기만). */
async function carePush(uid, b) {
  const bad = await ready();
  if (bad) return { ok: false, reason: bad };
  let C = null;
  try { C = require('../app/team-care.js'); } catch (e) { C = null; }
  if (!C || !C.careBad) return { ok: false, reason: 'team-care.js 를 못 읽었습니다' };
  const id = String((b && b.id) || ''), what = String((b && b.what) || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { ok: false, reason: '어느 한마디인지 안 적혀 있습니다' };
  const g = await sb('apex_todo_requests?id=eq.' + id + '&select=id,from_user,from_name,to_user,text,status,reply,kind,created_at,updated_at&limit=1');
  if (!g.ok || !Array.isArray(g.json)) return { ok: false, reason: '장부를 못 읽었습니다' };
  const row = g.json[0];
  const why = C.careBad(what, row, uid, Date.now());
  if (why) return { ok: false, reason: why };
  const out = new Map();
  if (what === 'nudge') {
    const ids = [uid, row.to_user].map(encodeURIComponent).join(',');
    const [p, t] = await Promise.all([sb('profiles?id=in.(' + ids + ')&select=id,role,active,team_id&limit=5'),
      sb('team_members?member_id=in.(' + ids + ')&select=team_id,member_id&limit=200')]);
    if (!p.ok || !t.ok || !Array.isArray(p.json) || !Array.isArray(t.json)) return { ok: false, reason: '팀 소속표를 못 읽었습니다' };
    const prof = {}; p.json.forEach(r => { prof[r.id] = r; });
    if (!C.canNudge(uid, row.to_user, prof, t.json)) return { ok: false, reason: '우리 팀원에게만 울릴 수 있습니다' };
    if (prof[row.to_user] && prof[row.to_user].active === false) return { ok: true, sent: 0, devices: 0, people: 0 };
    out.set(row.to_user, [C.pushNudge(row)]);
  } else {
    const mt = await sb('team_members?member_id=eq.' + encodeURIComponent(uid) + '&select=team_id&limit=50');
    if (!mt.ok || !Array.isArray(mt.json)) return { ok: false, reason: '팀 소속표를 못 읽었습니다' };
    const teams = mt.json.map(r => r.team_id).filter(Boolean);
    if (!teams.length) return { ok: true, sent: 0, people: 0, reason: '팀 소속표에 팀이 없습니다' };
    const tm = await sb('team_members?team_id=in.(' + teams.map(encodeURIComponent).join(',') + ')&select=team_id,member_id&limit=2000');
    if (!tm.ok || !Array.isArray(tm.json)) return { ok: false, reason: '팀 소속표를 못 읽었습니다' };
    const all = Array.from(new Set(tm.json.map(r => r.member_id).concat([uid]))).filter(Boolean);
    const p = await sb('profiles?id=in.(' + all.map(encodeURIComponent).join(',') + ')&select=id,name,role,active&limit=2000');
    if (!p.ok || !Array.isArray(p.json)) return { ok: false, reason: '사람 장부를 못 읽었습니다' };
    const prof = {}; p.json.forEach(r => { prof[r.id] = r; });
    const msg = C.pushHelp((prof[uid] || {}).name || '', uid);
    C.helpTo(uid, prof, tm.json).forEach(l => out.set(l, [msg]));
  }
  if (!out.size) return { ok: true, sent: 0, people: 0 };
  const d = await deliver(out);
  if (!d.ok) return d;
  return { ok: true, people: out.size, devices: d.devices, sent: d.sent, gone: d.gone, failed: d.failed };
}

module.exports = {
  JSON_HEAD, TABLE, TTL, TEST_GAP_MS, MAX_PER_RUN, SB_KEY, SB_ANON,
  whoIs, isKeyFault, keyDiag, keyShape,
  keys, keysForget,
  b64u, unb64u, seal, vapidAuth, sendOne, sb, drop, touch, ready, kstHour, morning, onePerDevice,
  slotMsg, pickAt, pexFor, slotMsgFor, PEX_COLS,
  promisePush, TP_BOSS, TP_LEAD, deliver, todoPush, naverPush, activityRun,
  billPush, billLeft, BILL_DAYS, BILL_BOSS,
  claudePush, claudeNote, claudeIsDesk,
  carePush
};

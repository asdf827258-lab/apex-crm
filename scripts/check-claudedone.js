/* ══ 🤖 클로드 세션이 끝나면 컴퓨터에 알람 — 지키는 자 (판 X685) ════════════════
   사장님 말씀 (2026-12-02) 「클로드 내가 돌리고 있는 세션이 완료되면 나에게 알람이
   고정되도록 하는 시스템을 해봐」 → 「컴퓨터에 알람 시스템을 만들어줘」.

   재는 것 (8번 — 결과를 잰다 · 진짜 서버로는 한 번도 안 나갑니다):
     [1] .claude/settings.json 의 Stop 갈고리가 claude-done.js 를 부르고, 그 파일이 git 에 실리나
         (.claude/ 는 통째로 막혀 있었습니다 — 안 실리면 다음 세션에 갈고리가 없습니다)
     [2] 갈고리가 <b>세션을 안 막나</b> — 보내기가 실패해도 0 으로 끝나고 아무것도 안 찍나
     [3] ★★ <b>대화 글이 한 글자도 안 나가나</b> (3번) — 대화에 「홍길동」 을 심고 보낸 것을 뒤집니다
     [4] 클라우드 세션이 아니면 <b>안 보내나</b> · 끄는 스위치가 듣나
     [5] ★★ 서버가 <b>열쇠 없이는 안 보내나</b> — 서버 열쇠가 없으면 없다고, 틀리면 401
     [6] ★★ <b>컴퓨터에만</b> 가나 — 폰 · 기기 모름에는 안 가고 몇 대인지 세나 (1번)
     [7] 알람이 <b>누르기 전까지 남나</b>(sticky → requireInteraction) · 세션마다 딱지가 따로인가
     [8] 여는 주소가 claude.ai/code 뿐인가 — 남이 보낸 주소를 싣지 않나                      */
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto'), os = require('os');
const ROOT = path.resolve(__dirname, '..');
let bad = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++; };

(async () => {
  /* [1] 갈고리가 서 있고 git 에 실리나 */
  console.log('[1] Stop 갈고리');
  let S = null;
  try { S = JSON.parse(fs.readFileSync(path.join(ROOT, '.claude/settings.json'), 'utf8')); } catch (e) { S = null; }
  const stop = (((S || {}).hooks || {}).Stop || []);
  const cmds = [].concat.apply([], stop.map(g => (g.hooks || []).map(h => String(h.command || ''))));
  ok(cmds.some(c => /scripts\/claude-done\.js/.test(c)), 'Stop 갈고리가 scripts/claude-done.js 를 부른다');
  let ign = '';
  try { ign = String(cp.execFileSync('git', ['check-ignore', '.claude/settings.json'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] })); } catch (e) { ign = ''; }
  ok(!ign.trim(), '.claude/settings.json 이 .gitignore 에 안 막힌다' + (ign.trim() ? ' — ' + ign.trim() : ''));
  let ignLocal = '';
  try { ignLocal = String(cp.execFileSync('git', ['check-ignore', '.claude/settings.local.json'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] })); } catch (e) { ignLocal = ''; }
  ok(!!ignLocal.trim(), '개인 설정(.claude/settings.local.json)은 여전히 막힌다 — 열쇠가 실리지 않게 (10번)');

  /* [2]~[4] 갈고리를 진짜로 돌려 curl 을 가짜로 받는다 */
  console.log('[2]~[4] 갈고리를 돌려 본다');
  const T = fs.mkdtempSync(path.join(os.tmpdir(), 'ccdone-'));
  const LOG = path.join(T, 'curl.log');
  const fake = path.join(T, 'curl');
  fs.writeFileSync(fake, '#!/bin/sh\nfor a in "$@"; do printf "%s\\n" "$a" >> "' + LOG + '"; done\necho "---" >> "' + LOG + '"\nexit ${FAKE_CURL_EXIT:-0}\n');
  fs.chmodSync(fake, 0o755);
  const tr = path.join(T, 'tr.jsonl');
  fs.writeFileSync(tr, JSON.stringify({ type: 'user', message: { content: '홍길동 고객님 보장분석 해줘 010-1234-5678' } }) + '\n');
  const hookIn = JSON.stringify({ session_id: 'abc-123', transcript_path: tr, cwd: ROOT, hook_event_name: 'Stop', last_assistant_message: '홍길동 님 정리 끝' });
  const run = (env) => {
    try { fs.unlinkSync(LOG); } catch (e) {}
    const e = Object.assign({}, process.env, { PATH: T + ':' + process.env.PATH }, env);
    delete e.CLAUDE_NOTIFY_TOKEN; if (env.CLAUDE_NOTIFY_TOKEN) e.CLAUDE_NOTIFY_TOKEN = env.CLAUDE_NOTIFY_TOKEN;
    ['CLAUDE_CODE_REMOTE', 'CLAUDE_NOTIFY_OFF', 'CLAUDE_NOTIFY_FORCE'].forEach(k => { if (!(k in env)) delete e[k]; });
    const r = cp.spawnSync('node', [path.join(ROOT, 'scripts/claude-done.js')], { input: hookIn, env: e, encoding: 'utf8', timeout: 15000 });
    let log = ''; try { log = fs.readFileSync(LOG, 'utf8'); } catch (x) { log = ''; }
    return { code: r.status, out: (r.stdout || '') + (r.stderr || ''), log: log };
  };
  const a = run({ CLAUDE_CODE_REMOTE: 'true', CLAUDE_CODE_REMOTE_SESSION_ID: 'cse_01ABCdef' });
  ok(a.code === 0 && !a.out, '[2] 0 으로 끝나고 아무것도 안 찍는다');
  ok(/push\?a=claude/.test(a.log), '[2] APEX 서버 ?a=claude 로 보낸다');
  ok(!/홍길동|010-1234/.test(a.log), '[3] ★★ 대화 글(고객 이름·번호)이 한 글자도 안 나간다');
  let sent = null;
  try { sent = JSON.parse(a.log.split('\n')[a.log.split('\n').indexOf('--data-binary') + 1]); } catch (e) { sent = null; }
  ok(!!sent && Object.keys(sent).sort().join(',') === 'go,sid,where', '[3] 보내는 칸은 sid · where · go 셋뿐이다');
  ok(!!sent && sent.go === 'https://claude.ai/code/session_01ABCdef', '[3] 누르면 그 세션 주소로 간다');
  ok(!/X-Claude-Notify-Token/i.test(a.log), '[2] 클라우드에서는 열쇠를 제 손으로 안 붙인다 — 관문이 붙인다 (10번)');
  const f = run({ CLAUDE_CODE_REMOTE: 'true', FAKE_CURL_EXIT: '7' });
  ok(f.code === 0 && !f.out, '[2] 보내기가 실패해도(curl 7) 0 으로 끝난다 — 세션을 안 막는다');
  const n = run({});
  ok(!n.log, '[4] 클라우드 세션이 아니면 안 보낸다');
  const off = run({ CLAUDE_CODE_REMOTE: 'true', CLAUDE_NOTIFY_OFF: '1' });
  ok(!off.log, '[4] CLAUDE_NOTIFY_OFF 이면 안 보낸다');
  const loc = run({ CLAUDE_NOTIFY_FORCE: '1', CLAUDE_NOTIFY_TOKEN: 'tok-local' });
  ok(/X-Claude-Notify-Token: tok-local/.test(loc.log), '[4] 컴퓨터에서 시험할 때만 환경변수 열쇠를 붙인다');

  /* [5]~[8] 서버 — fetch 를 갈아 끼운다 */
  console.log('[5]~[8] 서버');
  const vk = crypto.generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const b64u = (b) => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const jw = vk.privateKey.export({ format: 'jwk' });
  const pubRaw = Buffer.concat([Buffer.from([4]), Buffer.from(jw.x, 'base64'), Buffer.from(jw.y, 'base64')]);
  process.env.VAPID_PUBLIC = b64u(pubRaw);
  process.env.VAPID_PRIVATE = jw.d;
  process.env.VAPID_SUBJECT = 'mailto:test@example.com';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'x-test';
  const ck = crypto.createECDH('prime256v1'); ck.generateKeys();
  const sub = (ep, ua, owner) => ({ endpoint: ep, ua: ua, owner_id: owner || 'u-boss', p256dh: b64u(ck.getPublicKey()), auth: b64u(crypto.randomBytes(16)), created_at: '2026-12-01' });
  const SUBS = [
    sub('https://push.test/desk', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131'),
    sub('https://push.test/mac', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/131'),
    sub('https://push.test/phone', 'Mozilla/5.0 (Linux; Android 14) Chrome/131 Mobile'),
    sub('https://push.test/iphone', 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)'),
    sub('https://push.test/nua', '')
  ];
  const hits = [];
  let profQ = '';
  global.fetch = async (u, o) => {
    u = String(u);
    const J = (x) => ({ ok: true, status: 200, text: async () => JSON.stringify(x) });
    if (/\/rest\/v1\/profiles/.test(u)) { profQ = u; return J([{ id: 'u-boss' }]); }
    if (/\/rest\/v1\/push_subs/.test(u)) return J(SUBS);
    if (/push\.test/.test(u)) { hits.push(u); return { ok: true, status: 201, text: async () => '' }; }
    return { ok: false, status: 599, text: async () => 'unexpected ' + u };
  };
  delete require.cache[require.resolve('./push-core.js')];
  delete require.cache[require.resolve('../netlify/functions/push.js')];
  const H = require('../netlify/functions/push.js').handler;
  const P = require('./push-core.js');
  const call = async (tok, body) => {
    const r = await H({ httpMethod: 'POST', queryStringParameters: { a: 'claude' }, headers: tok ? { 'x-claude-notify-token': tok } : {}, body: JSON.stringify(body || {}) });
    let j = {}; try { j = JSON.parse(r.body); } catch (e) {}
    return { st: r.statusCode, j: j };
  };
  delete process.env.CLAUDE_NOTIFY_TOKEN;
  let r = await call('anything', { sid: 's1' });
  ok(r.j.ok === false && /CLAUDE_NOTIFY_TOKEN/.test(r.j.reason || '') && !hits.length, '[5] 서버 열쇠가 없으면 없다고 말하고 안 보낸다');
  process.env.CLAUDE_NOTIFY_TOKEN = 'right-token';
  r = await call('wrong-token', { sid: 's1' });
  ok(r.st === 401 && !hits.length, '[5] ★★ 열쇠가 틀리면 401 · 한 통도 안 보낸다');
  r = await call('', { sid: 's1' });
  ok(r.st === 401 && !hits.length, '[5] 열쇠가 없으면 401');
  ok(!/right-token/.test(JSON.stringify(r.j)), '[5] 서버 열쇠를 대답에 안 싣는다 (10번)');
  r = await call('right-token', { sid: 'sess-A', where: 'apex-crm · claude/x', go: 'https://claude.ai/code/session_01ABC' });
  ok(r.st === 200 && r.j.ok === true && r.j.sent === 2, '[6] 열쇠가 맞으면 보낸다 (보낸 수 ' + r.j.sent + ')');
  ok(hits.length === 2 && hits.every(u => /\/desk$|\/mac$/.test(u)), '[6] ★★ 컴퓨터 두 대에만 갔다 — 폰·아이폰·모르는 기기에는 안 갔다');
  ok(r.j.phones === 2 && r.j.unknown === 1, '[6] 안 보낸 폰(' + r.j.phones + ')·모르는 기기(' + r.j.unknown + ')를 센다 (1번)');
  ok(/role=in\.\(owner,master\)/.test(profQ), '[6] 대표(owner·master)에게만 — 팀원에게는 안 간다');
  const nt = P.claudeNote({ sid: 'sess-A', where: 'apex-crm · claude/x', go: 'https://claude.ai/code/session_01ABC' });
  ok(nt.sticky === true, '[7] 누르기 전까지 남는다(sticky)');
  ok(nt.tag === 'claude-sess-A' && P.claudeNote({ sid: 'sess-B' }).tag === 'claude-sess-B', '[7] 세션마다 딱지가 따로다 — 셋이 끝나면 석 장');
  const sw = fs.readFileSync(path.join(ROOT, 'app/sw.js'), 'utf8');
  ok(/requireInteraction:\s*!!d\.sticky/.test(sw), '[7] 알람 일꾼이 sticky 를 requireInteraction 으로 옮긴다');
  ok(P.claudeNote({ go: 'https://evil.test/x' }).go === 'https://claude.ai/code', '[8] 남의 주소는 버리고 claude.ai/code 로');
  ok(P.claudeNote({ go: 'https://claude.ai/code/session_01ABC' }).go === 'https://claude.ai/code/session_01ABC', '[8] 세션 주소는 그대로');
  ok(!/</.test(P.claudeNote({ where: '<img src=x>' }).body), '[8] 글에 꺾쇠가 안 남는다');
  hits.length = 0;
  SUBS.splice(0, 2);
  r = await call('right-token', { sid: 's2' });
  ok(r.j.ok === false && !hits.length && /컴퓨터가 없습니다/.test(r.j.reason || ''), '[6] 컴퓨터가 없으면 폰으로 돌리지 않고 없다고 말한다');

  try { fs.rmSync(T, { recursive: true, force: true }); } catch (e) {}
  console.log(bad ? '\n✗ ' + bad + '곳 어긋남' : '\n✓ 클로드 세션 끝 알람 — 전부 맞음');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

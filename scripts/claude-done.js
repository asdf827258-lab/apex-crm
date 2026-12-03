#!/usr/bin/env node
/* ══ 🤖 클로드 세션이 끝나면 <b>컴퓨터에 알람</b> (판 X692) ═══════════════════
   사장님 말씀 (2026-12-02) 「클로드 내가 돌리고 있는 세션이 완료되면 나에게 알람이
   고정되도록 하는 시스템을 해봐」 → 「컴퓨터에 알람 시스템을 만들어줘」.

   .claude/settings.json 의 Stop 갈고리가 이 파일을 부릅니다 — 클로드가 한 판을 끝내고
   사장님 말씀을 기다리게 되는 그 순간입니다. 여기서는 APEX 서버(push.js ?a=claude)에
   「끝났다」 한 마디만 보내고, 서버가 사장님 <b>컴퓨터</b>(폰 말고)에 알람을 띄웁니다.
   알람은 <b>누르기 전까지 화면에 남고</b>(requireInteraction), 누르면 그 세션이 열립니다.

   ★ <b>세션을 절대 막지 않습니다.</b> 무슨 일이 나도 0 으로 끝나고, 아무것도 안 찍습니다
     (찍으면 클로드가 그것을 읽습니다). 5초 안에 못 가면 버립니다.
   ★ <b>클라우드 세션에서만</b> 보냅니다(CLAUDE_CODE_REMOTE). 사장님 컴퓨터에서 직접 돌린
     클로드는 사장님이 이미 화면 앞에 계십니다.
   ★ <b>고객 이름이 한 글자도 안 나갑니다</b> (3번). 사장님이 적으신 말(대화)은 안 읽습니다 —
     거기에 「은선 님」 같은 실명이 있습니다. 보내는 것은 저장소·갈래(브랜치) 이름과
     세션 주소뿐입니다.
   ★ 열쇠는 <b>여기에 없습니다</b> (10번). 클라우드에서는 네트워크 관문이
     X-Claude-Notify-Token 머리를 붙여 줍니다(환경의 비밀 칸). 컴퓨터에서 직접 시험할
     때만 CLAUDE_NOTIFY_TOKEN 환경변수를 씁니다.
   ★ curl 로 보냅니다 — node 의 fetch 는 이 컨테이너의 관문(HTTPS_PROXY)을 안 탑니다.
   ★ 지키는 자: scripts/check-claudedone.js                                          */
'use strict';
const cp = require('child_process');

const URL_DEF = 'https://apex-os-yunpro.netlify.app/.netlify/functions/push?a=claude';

/* 세션 주소 — 환경이 준 번호(cse_…)를 사람이 여는 주소(session_…)로. 모르면 비운다 (1번) */
function claudeLink(env) {
  const id = String((env && env.CLAUDE_CODE_REMOTE_SESSION_ID) || '');
  const m = /^(?:cse|session)_([A-Za-z0-9]+)$/.exec(id);
  return m ? 'https://claude.ai/code/session_' + m[1] : '';
}

function git(args, cwd) {
  try {
    return String(cp.execFileSync('git', args, { cwd: cwd, timeout: 2000, stdio: ['ignore', 'pipe', 'ignore'] })).trim();
  } catch (e) { return ''; }
}

/* 보낼 글 — <b>대화 글은 안 씁니다</b>. 저장소 이름과 갈래만. */
function claudeMsg(hook, env, cwd) {
  const top = git(['rev-parse', '--show-toplevel'], cwd);
  const repo = top ? top.split('/').pop() : '';
  const br = git(['rev-parse', '--abbrev-ref', 'HEAD'], cwd);
  const sid = String((hook && hook.session_id) || (env && env.CLAUDE_CODE_SESSION_ID) || '');
  const link = claudeLink(env);
  return {
    sid: sid.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64),
    where: [repo, br].filter(Boolean).join(' · ').slice(0, 80),
    go: link
  };
}

function claudeSend(msg, env) {
  const url = (env && env.CLAUDE_NOTIFY_URL) || URL_DEF;
  const args = ['-sS', '-o', '/dev/null', '--max-time', '5', '-X', 'POST',
    '-H', 'Content-Type: application/json', '--data-binary', JSON.stringify(msg)];
  if (env && env.CLAUDE_NOTIFY_TOKEN) args.push('-H', 'X-Claude-Notify-Token: ' + env.CLAUDE_NOTIFY_TOKEN);
  args.push(url);
  try { cp.execFileSync('curl', args, { timeout: 7000, stdio: 'ignore' }); } catch (e) { /* 버린다 — 세션을 안 막는다 */ }
}

function main() {
  const env = process.env;
  if (!env.CLAUDE_CODE_REMOTE && !env.CLAUDE_NOTIFY_FORCE) return;   /* 컴퓨터에서 직접 돌린 클로드 */
  if (env.CLAUDE_NOTIFY_OFF) return;                                  /* 끄고 싶을 때 */
  let raw = '';
  try { raw = require('fs').readFileSync(0, 'utf8'); } catch (e) { raw = ''; }
  let hook = {};
  try { hook = JSON.parse(raw || '{}') || {}; } catch (e) { hook = {}; }
  claudeSend(claudeMsg(hook, env, hook.cwd || process.cwd()), env);
}

if (require.main === module) { try { main(); } catch (e) { /* 0 으로 끝낸다 */ } process.exit(0); }
module.exports = { claudeLink, claudeMsg, URL_DEF };

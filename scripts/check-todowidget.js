/* ═══════════════════════════════════════════════════════════
   check-todowidget.js — 🖥 <b>할 일 위젯이 CRM 로그인을 그대로 쓰나</b> (판 X672)

   사업단장 말씀 (2026-12-01) — 「이거 CRM에 연결하기로 했잖아」.
   따로 있던 위젯(apex-hb-todo.netlify.app/widget.html)은 주소가 달라 CRM 과 따로 로그인해야 했습니다.
   이제 app/todo-widget.html — CRM 과 같은 주소라 같은 로그인 표(sb-…-auth-token)를 읽습니다.

     [1] ★★ 같은 열쇠 — APEX_SB(url · anon 키)가 CRM 본체와 글자까지 같고, supabase-js 도 같은 판,
            createClient 에 저장 열쇠·저장소 설정을 따로 주지 않음(주면 CRM 세션을 못 읽음)
     [2] ★★ 로그인 창 없음 — 비밀번호 칸 · signInWithPassword 0 · signOut 0(같은 세션이라 CRM 까지 나감)
            세션이 없으면 「CRM 에서 먼저 로그인」(./) 만
     [3] ★  같은 칸 · 같은 저장 — apex_user_kv 「apex_biseo_todos_v1」 · 저장 직전 다시 읽고 얹어 upsert ·
            저장 뒤 같은 주소의 todo-naver(그 함수가 CRM 주소를 받아 줌) · 새 표(apex_todos) 안 씀
     [4] ★  서비스워커를 등록하지 않음(CRM sw.js 그대로)
     [5] ★  📋 내 할 일 메뉴의 열기 단추에 「🖥 할 일 위젯」
     [6] ★  되돌림 — 로그인 창을 다시 넣거나 저장 열쇠를 바꾸면 이 자가 웁니다 (8번)
   ═══════════════════════════════════════════════════════════ */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const IX = rd('app/index.html'), W = rd('app/todo-widget.html'), FN = rd('netlify/functions/todo-naver.js');

const sbOf = s => {
  const u = (s.match(/window\.APEX_SB = window\.APEX_SB \|\| \{\s*url: "([^"]+)",\s*key: "([^"]+)"/) || []);
  return { url: u[1] || '', key: u[2] || '' };
};
const libOf = s => (s.match(/<script src="(https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@[^"]+)"><\/script>/) || [])[1] || '';
const code = s => { const m = s.match(/<script>\n(?!window\.APEX_SB)([\s\S]*?)<\/script>\s*<\/body>/); return m ? m[1] : ''; };

function check(w, ix) {
  const r = {}, c = code(w), a = sbOf(w), b = sbOf(ix);
  r.sb = !!a.url && a.url === b.url && a.key === b.key;
  r.lib = !!libOf(w) && libOf(w) === libOf(ix);
  r.client = /createClient\(window\.APEX_SB\.url, window\.APEX_SB\.key\)/.test(c) && !/storageKey|storage\s*:|persistSession/.test(c);
  r.noform = !/type="password"|signInWithPassword|signUp\(/.test(w);
  r.noout = !/signOut\(/.test(w);
  r.crm = /const CRM = '\.\/';/.test(c) && /CRM 에서 먼저 로그인/.test(c) && /href="\$\{CRM\}"/.test(c);
  r.kv = /const KEY = 'apex_biseo_todos_v1'/.test(c) && (c.match(/from\('apex_user_kv'\)/g) || []).length >= 3 && !/apex_todos\b/.test(c);
  { const f = c.indexOf('async function flush()'), e = c.indexOf('\nlet PING_T', f), s = c.indexOf(".select('v')", f), u = c.indexOf('.upsert(', f), p = c.indexOf('pingNaver();', u);
    r.save = f > 0 && e > f && s > f && u > s && p > u && p < e; }
  r.ping = /fetch\('\/\.netlify\/functions\/todo-naver'/.test(c);
  r.nosw = !/serviceWorker/.test(w);
  r.links = /\{tab:'mytodo',[^\n]*links:\[\{t:'[^']+',u:TODO_SITE\},\{t:'🖥 [^']+',u:'todo-widget\.html'\}\]\}/.test(ix);
  try { new Function(c); r.syntax = !!c; } catch (e) { r.syntax = false; r.err = e.message; }
  return r;
}
const R = check(W, IX);
console.log('[1] 같은 열쇠 — CRM 세션을 그대로 읽나');
is(R.sb, 'APEX_SB(url · anon 키)가 app/index.html 과 글자까지 같음');
is(R.lib, 'supabase-js 판이 CRM 본체와 같음 (' + libOf(W) + ')');
is(R.client, 'createClient(APEX_SB.url, APEX_SB.key) — 저장 열쇠·저장소 설정을 따로 안 줌(기본 sb-…-auth-token)');
console.log('[2] 로그인 창 없음');
is(R.noform, '비밀번호 칸 · signInWithPassword 없음');
is(R.noout, 'signOut 없음 — 같은 세션이라 누르면 CRM 까지 로그아웃');
is(R.crm, '세션이 없으면 「CRM 에서 먼저 로그인」(./) 만');
console.log('[3] 같은 칸 · 같은 저장');
is(R.kv, "apex_user_kv 「apex_biseo_todos_v1」 · 새 표(apex_todos) 안 씀");
is(R.save, '저장 직전 다시 읽고(select) → 얹고 → upsert → 그 뒤 todo-naver');
is(R.ping && /'https:\/\/apex-os-yunpro\.netlify\.app'/.test(FN), '네이버 맞추기는 같은 주소의 todo-naver — 그 함수가 CRM 주소를 받아 줌');
console.log('[4] 서비스워커');
is(R.nosw, 'serviceWorker 등록 없음(CRM sw.js 그대로)');
console.log('[5] 메뉴');
is(R.links, "📋 내 할 일 열기 단추 옆에 「🖥 할 일 위젯」(todo-widget.html)");
is(R.syntax, 'todo-widget.html 스크립트 문법' + (R.err ? ' — ' + R.err : ''));
console.log('[6] 되돌림');
is(!check(W.replace('<button id="re">', '<input type="password"><button id="re">'), IX).noform, '로그인 칸을 다시 넣으면 → 잡음');
is(!check(W.replace('createClient(window.APEX_SB.url, window.APEX_SB.key)', "createClient(window.APEX_SB.url, window.APEX_SB.key, {auth:{storageKey:'apex-widget'}})"), IX).client, '저장 열쇠를 따로 주면 → 잡음');
is(!check(W.replace('pingNaver();\n    if (!QUEUE.length)', 'if (!QUEUE.length)'), IX).save, '저장 뒤 todo-naver 를 빼면 → 잡음');
console.log(bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 할 일 위젯 — 다 맞습니다');
process.exit(bad ? 1 : 0);

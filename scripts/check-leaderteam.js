/* check-leaderteam.js — 👥 지점장(leader)은 같은 팀원 고객을 고칠 수 있게 (판 X605 · migration_87)

   사장님 말씀 (2026-11-29) — 고객 한 경로 점검 뒤 「지점장은 팀원 고객을 한 창에서 고칠 수 있게」 → 「고칠 수 있게」 · 「바꿔」

   재는 것
     [1] migration_87 과 앱 안 「준비 SQL」(새 서버용)에 <b>같은 규칙 일곱</b>이 있다 — 한쪽만 고치면 새 서버와 라이브가 갈린다
     [2] ★★ 있던 규칙은 안 고치고 더하기만 — drop 은 새 이름(_leader_team · _meta_leader_*)뿐
     [3] ★★ 안 여는 것 — 계약 · 제안서 · 증권 파일 · 청구 규칙을 건드리지 않고, saved_reports 는 client_meta 만, 지우기(delete)는 안 더함
     [4] 팀원인지 = is_my_teammate 하나(읽기 규칙과 같은 자) · 통화를 남길 때는 「쓴 사람 = 나」 를 그대로 지킴
     [5] 앱(hdbCan)도 같은 뜻 — 역할 leader 이고 같은 팀일 때만, 팀을 모르면 안 엶
     [6] schema_version 은 그대로(표 · 칸이 안 생김)                                   */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const R = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);

const MIG = R('migration_87_leader_team.sql');
const IX = R('app/index.html');
const NAMES = ['dbs_update_leader_team', 'calls_insert_leader_team', 'calls_update_leader_team', 'clients_update_leader_team',
  'saved_reports_meta_leader_read', 'saved_reports_meta_leader_update', 'saved_reports_meta_leader_insert'];
const migCode = MIG.replace(/\/\*[\s\S]*?\*\//g, '');
/* 준비 SQL 은 JS 글줄 배열 — 판 X605 덩어리만 떼어 본다 */
const a = IX.indexOf('/* 👥 <b>지점장(leader)은 같은 팀원 고객을 고칠 수 있게</b> (판 X605');
const b = IX.indexOf("values ('schema_version', '48')", a);
const setup = a > 0 && b > a ? IX.slice(a, b).split('\n').map(l => { const m = /^\s*"(.*)",\s*$/.exec(l); return m ? JSON.parse('"' + m[1] + '"') : ''; }).join('\n') : '';
const setupCode = setup.replace(/\/\*[\s\S]*?\*\//g, '');
const norm = s => s.replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')').trim();

head('[1] 라이브(migration_87) · 새 서버(준비 SQL) 가 같은 일곱');
is(setup.length > 500, '준비 SQL 안에 판 X605 덩어리가 schema_version 줄 앞에 있다');
NAMES.forEach(n => {
  const pm = new RegExp('create policy ' + n + ' on public\\.\\w+ for \\w+ to authenticated[\\s\\S]*?;').exec(migCode);
  const ps = new RegExp('create policy ' + n + ' on public\\.\\w+ for \\w+ to authenticated[\\s\\S]*?;').exec(setupCode);
  is(pm && ps && norm(pm[0]) === norm(ps[0]), n + ' — 두 곳이 글자까지 같다');
});

head('[2] ★★ 더하기만 — 있던 규칙은 안 건드림');
const drops = (migCode + '\n' + setupCode).match(/drop policy if exists (\w+)/g) || [];
is(drops.length === 14 && drops.every(d => NAMES.indexOf(d.split(' ').pop()) >= 0), 'drop 은 새 이름 일곱(두 곳 = 열넷)뿐 — dbs_update · clients_update 등 있던 이름은 안 지움');
is(!/alter policy|drop table|alter table|revoke /i.test(migCode + setupCode), '규칙 고치기 · 표 바꾸기 · 권한 회수 없음');

head('[3] ★★ 안 여는 것');
is(!/on (public\.(policies|proposals|documents|claims|client_consents)|storage\.)/i.test(migCode + setupCode), '계약 · 제안서 · 증권 파일 · 청구 규칙은 안 건드림(2026-10-22 원칙)');
is((migCode.match(/create policy \w+ on public\.saved_reports/g) || []).length === 3 && (migCode.match(/kind = 'client_meta'/g) || []).length === 4, 'saved_reports 는 client_meta 갈래만(읽기 · 고치기 · 넣기)');
is(!/for delete/i.test(migCode + setupCode), '지우기(delete) 규칙은 안 더함');

head('[4] 팀원인지 = is_my_teammate 하나 · 통화는 쓴 사람 = 나');
is(!/is_team_viewer|is_leader\(\)|is_editor_all/.test(migCode) && (migCode.match(/is_my_teammate\(/g) || []).length >= 11, 'is_my_teammate(role = leader · 같은 팀) 하나로만 묻는다');
is(/calls_insert_leader_team[\s\S]*?with check \(created_by = auth\.uid\(\) and exists/.test(migCode), '팀원 DB 에 통화를 남겨도 「쓴 사람 = 나」');

head('[5] 앱도 같은 뜻');
const HC = IX.slice(IX.indexOf('function hdbCan(r){'), IX.indexOf('function hdbWhyNot('));
is(/if\(hdbEditAll\(\)\)return true;/.test(HC) && /return hdbLeadTeam\(r\.who\);/.test(HC) && /role!=='leader'/.test(HC) && /return !!\(t&&arTeamOf\(who\)===t\);/.test(HC), 'hdbCan — 본인 · 대표·본부장 · 같은 팀 지점장(팀을 모르면 안 엶)');
is(/같은 팀 지점장/.test(IX.slice(IX.indexOf('function hdbWhyNot('), IX.indexOf('function hdbStages('))), '못 고치는 까닭 글에도 「같은 팀 지점장」');

head('[6] schema_version 그대로');
is(!/schema_version/.test(migCode) && /var SETUP_VER=48;/.test(IX), '표 · 칸이 안 생겨 판 번호(48)는 그대로');

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 지점장 팀 고치기 규칙은 라이브 · 새 서버 · 앱이 같은 뜻이고, 안 여는 것은 그대로입니다');
process.exit(bad ? 1 : 0);

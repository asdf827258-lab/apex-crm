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

head('[7] 👥 팀원 고객 창 — 담당자 기록 한 줄(판 X612 · 사장님 말씀 「응 고쳐」)');
{
  /* cmLoadAll · cmLoadFor · cmSave 를 떼어 가짜 서버로 돌려 본다 — 진짜 서버 안 부름 */
  const vm = require('vm');
  const cut = (a0, b0) => { const i = IX.indexOf(a0), j = IX.indexOf(b0, i); return i > 0 && j > i ? IX.slice(i, j) : ''; };
  const src = cut('var CM_FIELDS=[', '/* ⚠⚠ <b>여기는 묶지 마십시오</b>') + cut('function cmLoadAll(then){', '/* ── 🗂 <b>갈래를 한 번에 적는다</b>');
  const ME = 'leader1', MATE = 'mate1';
  const DB = [{ id: 'r-me', advisor_id: ME, client_id: 'c-mine', content: { fam: [] } },
              { id: 'r-mate', advisor_id: MATE, client_id: 'c-mate', content: { fam: [{ n: '배우자' }] } }];
  const log = [];
  function Q(op, body) { this.op = op; this.body = body; this.f = {}; }
  Q.prototype.select = function () { return this; };
  Q.prototype.eq = function (k, v) { this.f[k] = v; return this; };
  Q.prototype.limit = function () { return this; };
  Q.prototype.then = function (ok) {
    log.push({ op: this.op, f: Object.assign({}, this.f), body: this.body });
    if (this.op === 'select') ok({ data: DB.filter(r => Object.keys(this.f).every(k => k === 'kind' || r[k] === this.f[k])) });
    else if (this.op === 'insert') { DB.push(Object.assign({ id: 'r-new' + DB.length }, this.body)); ok({ data: null }); }
    else ok({ data: null });
  };
  const sbx = {
    OS: { profile: { id: ME }, session: { user: { id: ME } } }, toast: () => 0,
    osClient: () => ({ from: () => ({ select() { return new Q('select'); }, insert(b) { return new Q('insert', b); }, update(b) { return new Q('update', b); } }) })
  };
  sbx.cmUid = () => ME;
  let ran = true;
  try { vm.createContext(sbx); vm.runInContext('var CM={meta:{}};var CM_KIND="client_meta";' + src, sbx); } catch (e) { ran = false; console.log('    ' + e.message); }
  is(ran && typeof sbx.cmLoadFor === 'function', 'cmLoadFor 가 있고 떼어 돌릴 수 있다');
  if (ran) {
    let got = null;
    sbx.cmLoadFor({ id: 'c-mate', advisor_id: MATE }, ok => { got = ok; });
    const m = sbx.CM.meta['c-mate'] || {};
    is(got === true && m._rid === 'r-mate' && m._own === MATE && (m.fam || []).length === 1, '팀원 고객 → 담당자 줄(가족 기록 포함)을 읽어 그 줄 번호 · 담당자를 쥔다');
    let mine = null; sbx.cmLoadFor({ id: 'c-mine', advisor_id: ME }, ok => { mine = ok; });
    is(mine === false && log.filter(x => x.op === 'select').length === 1, '내 고객은 서버를 안 부른다(cmLoadAll 이 이미 읽음)');
    sbx.cmLoadAll();
    is(sbx.CM.meta['c-mate'] && sbx.CM.meta['c-mate']._rid === 'r-mate' && sbx.CM.meta['c-mine']._rid === 'r-me', '내 줄을 다시 읽어도 팀원 고객 기록은 남는다(지우면 다음 저장이 둘째 줄을 만든다)');
    sbx.cmSave('c-mate', { story: 'x' });
    const up = log[log.length - 1];
    is(up.op === 'update' && up.f.id === 'r-mate', '팀원 고객 고치기 → 담당자 줄 그대로 고침(새 줄 안 만듦)');
    sbx.CM.meta['c-new'] = Object.assign(sbx.cmBlank(), { _own: MATE });
    sbx.cmSave('c-new', { story: 'y' });
    const ins = log.find(x => x.op === 'insert');
    is(ins && ins.body.advisor_id === MATE && sbx.CM.meta['c-new']._rid, '팀원 고객에 첫 기록 → 담당자 이름으로 넣고, 넣은 줄 번호를 받아 둔다');
    sbx.cmSave('c-mine2', { story: 'z' });
    const ins2 = log.filter(x => x.op === 'insert').pop();
    is(ins2 && ins2.body.advisor_id === ME, '내 고객 첫 기록은 예전처럼 내 이름으로');
  }
  is(/cmLoadFor\(cc,function\(ok\)\{ if\(ok&&typeof cnsRepaint==='function'\)cnsRepaint\(cc\.id\); \}\);/.test(cut('function cusGo(o){', 'function osBackToList(')), '고객 창(cusGo)을 열 때 한 번 · 다 읽으면 cnsRepaint 자리로 다시 그림');
}

console.log(bad ? ('\n✗ ' + bad + '건 어긋남') : '\n✓ 지점장 팀 고치기 규칙은 라이브 · 새 서버 · 앱이 같은 뜻이고, 안 여는 것은 그대로입니다');
process.exit(bad ? 1 : 0);

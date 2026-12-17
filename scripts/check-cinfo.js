/* 🧾 <b>청구 정보</b> — 주소 · 이메일 · 보험금 받을 계좌를 고객 창에 담는가 (판 X996)

   사장님 말씀 2026-12-17 「우리 CRM에 고객 정리 후, 주민번호 등 인적사항을 불러와서 남길수 있도록 하는게
   목표야」 · 「팩스는 빈칸으로 하고 청구 정보 칸부터 만들어」.

   여기서 못 박는 것:
     [1] 서류 탭 주민번호 밑에 「🧾 청구 정보」 가 선다 · 적고 담으면 다시 읽힌다.
     [2] 주소 · 이메일은 apex_cli_cinfo_<나> — <b>본인만 보는 서버 칸으로 기기끼리 나눈다</b>(APEX_KV 가 올림).
     [3] ★★ 계좌는 <b>주민번호 꾸러미</b>(apex_cli_rrn_ 'acct:'+id)에만 — <b>서버 · 기기 나눔으로 안 간다</b>.
     [4] ★★ 금고를 만들면 계좌도 금고로 옮겨지고 날글자가 사라진다 · 잠그면 「잠겨 있음」(「없음」 아님 · 1번).
     [5] 화면에는 계좌 끝 네 자리만 (3번).
     [6] 수집 · 이용 동의가 없다고 아는 분은 안 담는다.
     [7] 틀린 이메일 · 계좌번호는 안 담는다.
     [8] 「바로 팩스」 에는 안 들어간다고 화면이 말한다 (사장님 결정 「팩스는 빈칸으로」).
     [9] 서버 부름 0 — 담기가 서버 표를 부르지 않는다 (7번 · 주소 · 이메일은 APEX_KV 가 제 길로 올림).

   견본은 홍길동 · 번호는 지어낸 것입니다 (3번). */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = process.cwd();
const RV = +(process.env.CIN_RV || 0);   /* 되돌림 — 자가 정말 우는지 (8번) */
let SRC0 = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
if (RV === 1) SRC0 = SRC0.replace("cusSec('doc',cmRrnHtml(id)+cinHtml(id))", "cusSec('doc',cmRrnHtml(id))");
if (RV === 2) SRC0 = SRC0.replace("  if(v)o['acct:'+id]=v; else delete o['acct:'+id];\n  cmLSSet('apex_cli_rrn_'+cmWho(),o);", "  var o2=cinAll(); o2['acct:'+id]=v;\n  cmLSSet('apex_cli_cinfo_'+cmWho(),o2);");
if (RV === 3) SRC0 = SRC0.replace("  if(typeof vltOn==='function'&&vltOn()){ vltPut('acct:'+id,v,cb); return; }\n", "");
if (RV === 4) SRC0 = SRC0.replace("if(typeof vltOn==='function'&&vltOn()){ m=vltOf(); if(!m)return {locked:true}; s=m['acct:'+id]||''; }", "if(typeof vltOn==='function'&&vltOn()){ m=vltOf(); if(!m)return null; s=m['acct:'+id]||''; }");
if (RV === 5) SRC0 = SRC0.replace("(d?('끝 '+osEsc(d.slice(-4))):'번호 모름')", "(d?osEsc(a.no):'번호 모름')");
if (RV === 6) SRC0 = SRC0.replace("  if(typeof cnsLocked==='function'&&cnsLocked(id,'collect')){ toast('수집 · 이용 동의가 없어 담지 않습니다", "  if(false){ toast('");
if (RV === 7) SRC0 = SRC0.replace("  if(email&&!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email)){", "  if(false){");
if (RV === 8) SRC0 = SRC0.replace("'「📠 앱에서 바로 팩스」 에는 주민번호 · 계좌가 들어가지 않습니다.", "'");

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  if (p === '/app/index.html') { rs.writeHead(200, { 'Content-Type': MIME['.html'] }); rs.end(SRC0); return; }
  const f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

const SEED = (consent) => {
  try { localStorage.setItem('apex_login_ok', '1'); } catch (e) {}
  window.osLoadProfile = function () {}; window.osProfileApply = function () {};
  window.osShowLoginGate = function () {}; window.arLoad = function () {};
  window.osLoadClients = function () {}; window.cmLoadAll = function (cb) { CM.loaded = true; if (cb) cb(); };
  window.osCliInfoLoad = function () {}; window.osRepListLoad = function () {};
  window.setupDone = function () { return true; }; window.setupCanRun = function () { return true; };
  window.osTabAllowed = function () { return true; };
  window.WROTE = []; window.TOASTS = [];
  window.toast = function (t) { TOASTS.push('' + t); };
  window.confirm = function () { return true; }; window.alert = function () {};
  const chain = v => { const o = { then: function (f) { try { f(v); } catch (e) {} return o; }, catch: function () { return o; } };
    ['eq', 'neq', 'select', 'order', 'limit', 'in', 'gte', 'lte', 'is', 'not', 'or', 'filter', 'ilike', 'like', 'range'].forEach(k => { o[k] = function () { return o; }; });
    o.single = function () { return chain({ data: null }); }; o.maybeSingle = function () { return chain({ data: null }); };
    return o; };
  window.osClient = function () {
    return { from: function (tb) { return {
      select: function () { WROTE.push({ op: 'select', tb: tb });
        if (tb === 'client_consents') return chain({ data: consent.map(function (k) { return { kind: k, granted_at: '2026-10-01T00:00:00Z', revoked_at: null, method: '서면' }; }) });
        return chain({ data: [] }); },
      update: function (o) { WROTE.push({ op: 'update', tb: tb }); return chain({}); },
      insert: function (o) { WROTE.push({ op: 'insert', tb: tb }); return chain({}); },
      upsert: function (o) { WROTE.push({ op: 'upsert', tb: tb }); return chain({}); },
      delete: function () { WROTE.push({ op: 'delete', tb: tb }); return chain({}); }
    }; } };
  };
  OS.profile = { id: 'me', user_id: 'me', name: '홍길동', role: 'fp', team: 'A', active: true };
  OS.session = { user: { id: 'me' } };
  OSC.loaded = true; OSC.busy = false; OSC.err = ''; OSC.reps = [];
  AR.loaded = true; AR.busy = ''; AR.cliRows = []; AR.db = [];
  OSC.list = [{ id: 'c1', name: '홍길동', name_masked: '홍○○', advisor_id: 'me', stage: 'CS', created_at: '2026-10-01' }];
  CM.loaded = true; CM.meta = { c1: (function () { var m = cmBlank(); m._rid = 'r1'; return m; })() };
  try { osHideLoginGate(); } catch (e) {}
  osOpenClient('c1');
  try { cusTab('doc'); } catch (e) {}
};

(async () => {
  await new Promise(r => srv.listen(0, r));
  const PORT = srv.address().port;
  const b = await chromium.launch();
  const open = async (consent) => {
    const p = await b.newPage({ viewport: { width: 420, height: 900 } });
    const errs = []; p.on('pageerror', e => errs.push('' + (e && e.message)));
    /* 출발 점검(hxAuto)이 뒤에서 health_checks 를 적습니다 — 이 칸과 상관없는 부름이라 오늘은 이미 돈 것으로 둡니다 (check-push 와 같은 까닭 · 판 X952) */
    await p.addInitScript(() => { try { localStorage.setItem('apex_hx_day', '9999-12-31'); } catch (e) {} });
    await p.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
    await p.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof cmRrnOf === 'function' && typeof osOpenClient === 'function', { timeout: 60000 });
    await p.waitForTimeout(1500);
    await p.evaluate(SEED, consent);
    await p.waitForTimeout(1200);
    return { p, errs };
  };
  const ALL = ['collect', 'uid', 'sensitive', 'ad'];

  console.log('\n[1] 서류 탭에 선다 · 적고 담으면 다시 읽힌다');
  const { p, errs } = await open(ALL);
  const A = await p.evaluate(async () => {
    const t0 = (document.getElementById('cinCard') || {}).innerText || '';
    const srvW = () => WROTE.filter(x => x.op !== 'select' && x.tb !== 'apex_user_kv').length;   /* apex_user_kv 는 APEX_KV 가 제 길로 올리는 것 */
    const w0 = srvW();
    if (typeof cinEdit === 'function') cinEdit(1, 'c1');
    await new Promise(r => setTimeout(r, 300));
    const set = (k, v) => { const e = document.getElementById(k); if (e) e.value = v; return !!e; };
    const has = ['cinAddr', 'cinEmail', 'cinBank', 'cinNo', 'cinHolder'].map(k => set(k, { cinAddr: '서울시 중구 세종대로 110', cinEmail: 'hong@example.com', cinBank: '국민은행', cinNo: '123456-01-234567', cinHolder: '홍길동' }[k]));
    cinSave('c1');
    await new Promise(r => setTimeout(r, 400));
    const card = (document.getElementById('cinCard') || {}).innerText || '';
    const all = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); all.push([k, localStorage.getItem(k)]); }
    return { t0, has, card, ci: cinOf('c1'), acct: cinAcctOf('c1'), all, kv: window.APEX_KV ? [APEX_KV.kindOf('apex_cli_cinfo_me'), APEX_KV.kindOf('apex_cli_rrn_me')] : null,
             wrote: srvW() - w0, wl: WROTE.filter(x => x.op !== 'select').map(x => x.op + ':' + x.tb).join(','), toasts: TOASTS.slice(-2) };
  });
  is(/청구 정보/.test(A.t0) && /주소/.test(A.t0) && /이메일/.test(A.t0) && /보험금 받을 계좌/.test(A.t0), '  서류 탭에 「🧾 청구 정보」 — 주소 · 이메일 · 보험금 받을 계좌');
  is(A.has.every(Boolean), '  적기를 누르면 다섯 칸이 열린다');
  is(A.ci.addr === '서울시 중구 세종대로 110' && A.ci.email === 'hong@example.com' && A.acct && A.acct.bank === '국민은행' && A.acct.no === '123456-01-234567' && A.acct.holder === '홍길동', '  담은 것이 그대로 다시 읽힌다');

  console.log('\n[2] [3] 어디에 담기나 — 주소 · 이메일은 기기끼리, 계좌는 이 기기에만');
  const where = (needle) => A.all.filter(x => (x[1] || '').indexOf(needle) >= 0).map(x => x[0]);
  is(where('세종대로').join() === 'apex_cli_cinfo_me' && where('hong@example.com').join() === 'apex_cli_cinfo_me', '  주소 · 이메일은 apex_cli_cinfo_me 하나에 — ' + where('세종대로').join());
  is(where('123456-01-234567').join() === 'apex_cli_rrn_me' && where('국민은행').join() === 'apex_cli_rrn_me', '  ★★ 계좌는 주민번호 꾸러미(apex_cli_rrn_me)에만 — ' + where('123456-01-234567').join());
  is(A.kv && A.kv[0] === 'user' && A.kv[1] === '', '  APEX_KV — 주소 · 이메일은 기기끼리 나누고(' + (A.kv || [])[0] + ') · 계좌 꾸러미는 안 올린다(' + (A.kv || [])[1] + ')');
  is(A.wrote === 0, '  담기가 서버 표를 부르지 않는다 (7번) — ' + A.wrote + ' ' + A.wl);

  console.log('\n[5] [8] 화면 — 끝 네 자리만 · 바로 팩스에는 안 들어감');
  is(/끝 4567/.test(A.card) && A.card.indexOf('123456-01-234567') < 0, '  계좌는 끝 네 자리만 보인다 (3번)');
  is(/바로 팩스」 에는 주민번호 · 계좌가 들어가지 않습니다/.test(A.card), '  「바로 팩스」 에는 주민번호 · 계좌가 안 들어간다고 말한다');
  is(/계좌는 주민번호처럼 이 기기에만/.test(A.card.replace(/\s+/g, ' ')), '  계좌는 기기마다 다시 적어야 한다고 말한다 (1번)');

  console.log('\n[7] 틀린 이메일 · 계좌번호는 안 담는다');
  const B = await p.evaluate(async () => {
    cinEdit(1, 'c1'); await new Promise(r => setTimeout(r, 200));
    document.getElementById('cinEmail').value = 'hong-at-example'; cinSave('c1');
    const e1 = cinOf('c1').email;
    cinEdit(1, 'c1'); await new Promise(r => setTimeout(r, 200));
    document.getElementById('cinNo').value = '12a34'; cinSave('c1');
    return { e1, n1: (cinAcctOf('c1') || {}).no, t: TOASTS.slice(-2) };
  });
  is(B.e1 === 'hong@example.com', '  틀린 이메일이면 안 담는다');
  is(B.n1 === '123456-01-234567', '  틀린 계좌번호면 안 담는다');

  console.log('\n[4] ★★ 금고 — 계좌도 금고로 옮겨지고, 잠그면 「잠겨 있음」');
  const V = await p.evaluate(async () => {
    const made = await new Promise(ok => vltMake('금고비밀번호8자', (e) => ok(e || '')));
    const all = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); all.push(localStorage.getItem(k) || ''); }
    const raw = all.filter(x => x.indexOf('123456-01-234567') >= 0).length;
    const open1 = cinAcctOf('c1');
    vltLock();
    const lk = cinAcctOf('c1');
    cinEdit(0, 'c1'); await new Promise(r => setTimeout(r, 300));
    const card = (document.getElementById('cinCard') || {}).innerText || '';
    const back = await new Promise(ok => vltUnlock('금고비밀번호8자', () => ok(cinAcctOf('c1'))));
    /* 금고가 열린 채로 계좌를 고치면 금고로 */
    cinEdit(1, 'c1'); await new Promise(r => setTimeout(r, 200));
    document.getElementById('cinNo').value = '999-888-7777'; cinSave('c1');
    await new Promise(r => setTimeout(r, 600));
    const all2 = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); all2.push(localStorage.getItem(k) || ''); }
    return { made, raw, open1, lk, card, back, now: cinAcctOf('c1'), raw2: all2.filter(x => x.indexOf('999-888-7777') >= 0).length };
  });
  is(V.made === '' && V.raw === 0 && V.open1 && V.open1.no === '123456-01-234567', '  금고를 만들면 계좌도 옮겨지고 날글자가 저장소에서 사라진다');
  is(V.lk && V.lk.locked === true && /잠겨 있음/.test(V.card) && !/보험금 받을 계좌\s*모름/.test(V.card), '  잠그면 「잠겨 있음」 — 「모름」 이라고 하지 않는다 (1번) — ' + JSON.stringify(V.lk) + ' ' + V.card.replace(/\s+/g, ' ').slice(0, 160));
  is(V.back && V.back.no === '123456-01-234567', '  다시 열면 그대로');
  is(V.now && V.now.no === '999-888-7777' && V.raw2 === 0, '  금고가 열린 채로 고치면 금고로 들어간다 — 날글자 0');
  is(errs.length === 0, '  화면 오류 0 — ' + errs.slice(0, 2).join(' / '));
  await p.close();

  console.log('\n[6] 수집 · 이용 동의가 없다고 아는 분은 안 담는다');
  const Q = await open(['uid', 'sensitive', 'ad']);
  const C = await Q.p.evaluate(async () => {
    await new Promise(r => setTimeout(r, 400));
    cinEdit(1, 'c1'); await new Promise(r => setTimeout(r, 300));
    const card = (document.getElementById('cinCard') || {}).innerText || '';
    const inp = !!document.getElementById('cinAddr');
    /* 칸이 잠긴 뒤에 남은 단추로 불러도 */
    const e = document.createElement('input'); e.id = 'cinAddr'; e.value = '서울'; document.body.appendChild(e);
    cinSave('c1'); e.remove();
    return { card, inp, ci: cinOf('c1'), t: TOASTS.slice(-1)[0] || '' };
  });
  is(/동의가 없어 담지 않습니다/.test(C.card) && !C.inp, '  동의가 없으면 칸을 안 연다');
  is(C.ci.addr === '' && /동의가 없어/.test(C.t), '  남은 단추로 불러도 안 담는다');
  await Q.p.close();

  await b.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '곳 틀림' : '\n✓ 청구 정보 — 모두 맞음');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('  ✗ ' + e.message); process.exit(1); });

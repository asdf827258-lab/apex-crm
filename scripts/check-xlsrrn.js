/* 🔒 <b>엑셀의 주민번호 · 특징이 고객에게 붙는가</b> — 판 X1162

   사장님 말씀 (2026-12-24) — 「지금 고객등록해서, <b>고객주민번호랑 다 있는건데</b>, 고객 엑셀로
   등록하면 <b>아무것도 안뜬다</b> 정보들이 이 부분 읽어서 <b>주민번호까지 또는 특징까지</b> 모두
   정리할수 있도록 만들어줘」

   ── 재어 보니 둘이었습니다 ─────────────────────────────────────────
   ① 주민번호 머리글은 <b>잠겨</b> 있어(판 X135) 엑셀에 번호가 다 있어도 한 분도 안 들어갔습니다.
   ② 특징 · 직업 · 주소 같은 칸은 「머리글: 값」 줄로 고객 메모(household_notes)에 <b>잘 담기는데</b>,
      고객 창에는 그 메모를 보여 주는 자리가 <b>한 곳도 없었습니다.</b> 담기는데 안 보였습니다.

   ── 보는 것 ───────────────────────────────────────────────────────
     [1] ★★ 주민번호 칸이 <b>🔒 이 기기에만</b> 칸으로 잡히나 · 미리보기에 <b>숫자가 한 자도</b> 안 찍히나
     [2] ★★ 넣으면 — 서버로 나간 글에 <b>번호가 한 자도 없나</b>(사장님 규칙 「서버 호출 0번」) ·
         번호는 <b>이 기기</b>(apex_cli_rrn_)에 붙나 · 생년 · 성별이 비었으면 번호에서 읽어 채우나 ·
         특징 · 직업 · 주소는 메모 줄로 가나 · 맞지 않는 번호는 <b>안 담고</b> 몇 분인지 적나
     [3] ★★ <b>같은 엑셀을 다시</b> 넣으면 — 이미 계신 분께 <b>번호만</b> 채우나(새로 안 넣음 · 서버 안 부름) ·
         이미 적힌 번호는 <b>안 덮나</b>
     [4] ★★ 금고(apex_vault_v1)가 서 있으면 — 열려 있으면 <b>금고로</b>(날글자 자리엔 0) ·
         잠겨 있으면 <b>한 분도 안 담고</b> 그렇다고 적나 · 그 자리에서 열 칸이 서나
     [5] ★ 배정 DB 로 넣을 때는 <b>여전히 잠기나</b> — 팀이 함께 보는 표입니다
     [6] ★★ 고객 창 — 「📋 엑셀 · 메모에서 온 것」 에 특징 · 직업이 서나 · 주민번호는 <b>가린 꼴</b>만 ·
         사는 곳 · 생일이 엑셀 · 번호에서 채워지나 · 폰(390px)에서 안 새고 글씨 15px 이상인가

   ★ 사장님 진짜 서버는 읽지 않습니다. 견본은 홍길동 집안이고 번호는 <b>검산만 맞춘 지어낸 번호</b>입니다 (3번). */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const zlib = require('zlib');

const ROOT = process.cwd();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };
const srv = http.createServer((rq, rs) => {
  let p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  let f = path.join(ROOT, p);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

/* ── 진짜 zip 을 손으로 만듭니다 — 이것이 왕복 시험의 반쪽입니다 ── */
let CRC = null;
function crc32(b) {
  if (!CRC) { CRC = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; } }
  let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function zip(files) {
  const bufs = [], cd = []; let off = 0;
  for (const f of files) {
    const name = Buffer.from(f.name, 'utf8'), data = Buffer.from(f.data, 'utf8');
    const comp = f.store ? data : zlib.deflateRawSync(data), crc = crc32(data);
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0); lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(f.store ? 0 : 8, 8);
    lh.writeUInt32LE(crc, 14); lh.writeUInt32LE(comp.length, 18); lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(name.length, 26);
    bufs.push(lh, name, comp);
    const ce = Buffer.alloc(46);
    ce.writeUInt32LE(0x02014b50, 0); ce.writeUInt16LE(20, 4); ce.writeUInt16LE(20, 6);
    ce.writeUInt16LE(f.store ? 0 : 8, 10);
    ce.writeUInt32LE(crc, 16); ce.writeUInt32LE(comp.length, 20); ce.writeUInt32LE(data.length, 24);
    ce.writeUInt16LE(name.length, 28); ce.writeUInt32LE(off, 42);
    cd.push(ce, name);
    off += lh.length + name.length + comp.length;
  }
  const cdB = Buffer.concat(cd), eo = Buffer.alloc(22);
  eo.writeUInt32LE(0x06054b50, 0);
  eo.writeUInt16LE(files.length, 8); eo.writeUInt16LE(files.length, 10);
  eo.writeUInt32LE(cdB.length, 12); eo.writeUInt32LE(off, 16);
  return Buffer.concat([...bufs, cdB, eo]);
}

/* 견본 — 검산이 맞는 지어낸 번호 둘 · 안 맞는 하나 */
const R1 = '850312-1234565', R2 = '9205052345671', RBAD = '850312-1234567';
const D1 = R1.replace(/\D/g, ''), D2 = R2;
const HEAD = ['고객명', '주민등록번호', '휴대폰', '주소', '직업', '특징', '메모'];
const ROWS = [
  ['홍길동', R1, '010-1111-2222', '전남 순천시 조례동', '자영업 (식당)', '자녀 둘 · 실비만 있음', '첫 상담 전'],
  ['홍길순', R2, '010-3333-4444', '부산 해운대구', '간호사', '야간 근무 — 저녁 9시 뒤 연락', ''],
  ['홍말순', RBAD, '010-5555-6666', '', '', '번호 한 자리 틀림', '']
];
const SS = [];
const sx = (v) => { let i = SS.indexOf(v); if (i < 0) { SS.push(v); i = SS.length - 1; } return i; };
const COL = 'ABCDEFG';
let SHEET = '<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>';
[HEAD].concat(ROWS).forEach((r, ri) => {
  SHEET += '<row r="' + (ri + 1) + '">';
  r.forEach((v, ci) => { if (v !== '') SHEET += '<c r="' + COL[ci] + (ri + 1) + '" t="s"><v>' + sx(v) + '</v></c>'; });
  SHEET += '</row>';
});
SHEET += '</sheetData></worksheet>';
const WB = '<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
  'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="고객" sheetId="1" r:id="rId1"/></sheets></workbook>';
const RELS = '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
  '<Relationship Id="rId1" Target="worksheets/sheet1.xml"/></Relationships>';
const SST = () => '<?xml version="1.0" encoding="UTF-8"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
  SS.map(s => '<si><t>' + s + '</t></si>').join('') + '</sst>';
const XLSX = zip([
  { name: '[Content_Types].xml', data: '<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>', store: true },
  { name: 'xl/workbook.xml', data: WB },
  { name: 'xl/_rels/workbook.xml.rels', data: RELS },
  { name: 'xl/sharedStrings.xml', data: SST() },
  { name: 'xl/worksheets/sheet1.xml', data: SHEET }
]).toString('base64');
const NUM = new RegExp([D1, D2, '1234565', '2345671', '1234567'].join('|'));

(async () => {
  const src = fs.readFileSync('app/index.html', 'utf8');
  console.log('\n[0] 정적 — 서버로 갈 짐(CLI_EX)에 주민번호가 없다');
  const ex = (src.match(/var CLI_EX=\[[\s\S]*?\];/) || [''])[0];
  is(ex && !/rrn/.test(ex), 'CLI_EX 에 rrn 이 <b>없다</b> — cliRow 가 실을 길이 없다');
  is(/\{k:'rrn'[^\n]*cli:true/.test(src), 'rrn 칸은 <b>cli:true</b> — 배정 DB 로 넣을 때는 안 선다');
  is(src.indexOf("{k:'rrn'") > 0 && src.indexOf("{k:'rrn'") < src.indexOf("{k:'ph', t:'연락처'"),
     'rrn 칸이 연락처(ph) <b>앞</b>에 있다 — 「주민번호」 의 「번호」 를 연락처가 먼저 집지 않게');

  await new Promise(r => srv.listen(0, r));
  const PORT = srv.address().port;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 900 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
  /* 자동 점검 브라우저는 일부러 예전 고객 화면이라 새 화면을 켭니다(check-onepage 와 같은 자리) */
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_cus_v2', '1'); } catch (e) {} });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  await p.goto('http://127.0.0.1:' + PORT + '/app/index.html');
  await p.waitForTimeout(2500);
  await p.evaluate(() => document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove()));
  await p.evaluate(() => {
    window.__W = [];
    window.toast = function (m) { window.__T = m; };
    OS.session = { user: { id: 'me' } };
    OS.profile = { id: 'me', name: '홍길동', role: 'owner', active: true };
    window.osLoadClients = function () {};
    window.osAudit = function () {};
    window.cmLoadAll = function (cb) { if (cb) cb(); };
    window.hmPaint = function () {};
    OSC.loaded = true; OSC.busy = false; OSC.err = ''; OSC.list = [];
    window.osClient = function () {
      const mk = (t) => { const st = { t: t, op: '', pay: null, sel: false }; const a = {
        insert: function (q) { st.op = 'insert'; st.pay = q; return a; },
        update: function (q) { st.op = 'update'; st.pay = q; return a; },
        upsert: function (q) { st.op = 'upsert'; st.pay = q; return a; },
        'delete': function () { st.op = 'delete'; return a; },
        select: function () { st.sel = true; return a; },
        eq: function () { return a; }, order: function () { return a; }, limit: function () { return a; },
        range: function () { return a; }, single: function () { return a; },
        neq: function () { return a; }, in: function () { return a; }, gte: function () { return a; }, lte: function () { return a; },
        gt: function () { return a; }, lt: function () { return a; }, is: function () { return a; }, ilike: function () { return a; },
        or: function () { return a; }, not: function () { return a; }, match: function () { return a; }, filter: function () { return a; },
        contains: function () { return a; }, maybeSingle: function () { return a; },
        then: function (o, n) {
          if (!st.op) return Promise.resolve({ data: [], error: null }).then(o, n);
          window.__W.push({ t: st.t, op: st.op, pay: st.pay });
          if (window.__COLDOWN && st.t === 'clients')
            return Promise.resolve({ data: null, error: { message: "column clients.phone does not exist" } }).then(o, n);
          if (!st.sel) return Promise.resolve({ error: null }).then(o, n);
          const rows = [].concat(st.pay || []).map((x, i) => ({ id: x.id || ('srv-' + i), name_masked: x.name_masked }));
          return Promise.resolve({ data: rows, error: null }).then(o, n);
        } }; return a; };
      return { from: (t) => mk(t), rpc: () => Promise.resolve({ data: null, error: null }) };
    };
  });
  const feed = async () => {
    await p.evaluate((b64) => {
      const bin = atob(b64), u = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      cimpRead(new File([u], '고객명단.xlsx'));
    }, XLSX);
    await p.waitForTimeout(900);
  };
  const open = async (dest) => {
    await p.evaluate((d) => { OSC.loaded = true; OSC.busy = false; cimpOpen(d); cimpReset(); if (d) CIMP.dest = d; }, dest || '');
    await feed();
  };

  console.log('\n[1] 칸 맞추기 — 주민번호가 🔒 이 기기에만 칸으로');
  await open('');
  const M = await p.evaluate(() => {
    const H = CIMP.head, m = {}; H.forEach((h, j) => { m[h] = CIMP.map[j]; });
    const box = document.querySelector('.cimp-box');
    return { m, html: box ? box.innerHTML : '', txt: box ? box.innerText : '', step: CIMP.step, err: CIMP.err };
  });
  is(M.step === 'map', '칸 맞추기로 간다 (' + (M.err || '오류 없음') + ')');
  is(M.m['주민등록번호'] === 'rrn', '주민등록번호 → <b>rrn</b> (받음 ' + M.m['주민등록번호'] + ')');
  is(M.m['휴대폰'] === 'ph', '휴대폰은 그대로 연락처 (받음 ' + M.m['휴대폰'] + ')');
  is(M.m['특징'] === 'memo+' && M.m['직업'] === 'memo+' && M.m['주소'] === 'memo+',
     '특징 · 직업 · 주소는 <b>메모에 적어 두기</b> — ' + [M.m['특징'], M.m['직업'], M.m['주소']].join('|'));
  is(!NUM.test(M.html), '미리보기 화면에 <b>번호 숫자가 한 자도 없다</b>');
  is(/맞는 번호 · 1985년생 · 남/.test(M.txt), '「이렇게 읽습니다」 에 <b>뜻</b>만 적는다 — 1985년생 · 남');
  is(/주민번호는 이 기기에만 담습니다/.test(M.txt) && /서버 호출 0번/.test(M.txt), '「이 기기에만 · 서버 0번」 을 그 자리에서 말한다');

  console.log('\n[2] 넣기 — 서버엔 0자 · 이 기기엔 붙는다');
  await p.evaluate(() => { localStorage.removeItem('apex_cli_rrn_me'); window.__W = []; cimpGoSort(); });
  await p.waitForTimeout(200);
  const SV = await p.evaluate(() => ({ txt: (document.querySelector('.cimp-box') || {}).innerText || '', html: (document.querySelector('.cimp-box') || {}).innerHTML || '' }));
  is(!NUM.test(SV.html), '분류 화면에도 번호 숫자가 없다');
  await p.evaluate(() => cimpGo());
  await p.waitForTimeout(900);
  const G = await p.evaluate(() => {
    const rows = []; window.__W.forEach(w => { [].concat(w.pay || []).forEach(x => rows.push({ t: w.t, x })); });
    const box = document.querySelector('.cimp-box');
    return { rows, res: CIMP.res, step: CIMP.step, ls: localStorage.getItem('apex_cli_rrn_me') || '',
             all: JSON.stringify(window.__W), txt: box ? box.innerText : '', html: box ? box.innerHTML : '' };
  });
  const cli = G.rows.filter(r => r.t === 'clients').map(r => r.x);
  is(G.step === 'done' && cli.length === 3, '세 분이 들어갔다 (받음 ' + cli.length + ')');
  is(!NUM.test(G.all), '★★ 서버로 나간 글 <b>전부</b>에 번호가 한 자도 없다');
  is(cli.every(r => !('rrn' in r)), '고객 줄에 rrn 칸 자체가 없다');
  const L = JSON.parse(G.ls || '{}'), V = Object.keys(L).map(k => L[k]);
  is(V.indexOf(D1) >= 0 && V.indexOf(D2) >= 0, '★★ 번호 둘이 <b>이 기기</b>에 붙었다 (' + V.length + '분)');
  is(V.length === 2, '맞지 않는 번호는 <b>안 담았다</b> (담긴 수 ' + V.length + ')');
  const g1 = cli.find(r => r.phone === '010-1111-2222') || {}, g2 = cli.find(r => r.phone === '010-3333-4444') || {};
  is(g1.birth_year === 1985 && g1.gender === 'M', '홍길동 — 번호에서 <b>1985 · 남</b> (받음 ' + g1.birth_year + ' · ' + g1.gender + ')');
  is(g2.birth_year === 1992 && g2.gender === 'F', '홍길순 — 번호에서 <b>1992 · 여</b> (받음 ' + g2.birth_year + ' · ' + g2.gender + ')');
  const badRow = cli.find(r => r.phone === '010-5555-6666') || {};
  is(badRow.birth_year == null, '틀린 번호에서는 생년을 <b>안 지어 적는다</b> (받음 ' + badRow.birth_year + ')');
  is(/특징: 자녀 둘 · 실비만 있음/.test(g1.household_notes || '') && /직업: 자영업/.test(g1.household_notes || '') &&
     /주소: 전남 순천시 조례동/.test(g1.household_notes || ''), '특징 · 직업 · 주소가 메모 줄로 갔다');
  is(G.res && G.res.rrn === 2 && G.res.rrnBad === 1, '마친 화면 셈 — 담음 2 · 틀림 1 (받음 ' + (G.res && G.res.rrn) + ' · ' + (G.res && G.res.rrnBad) + ')');
  is(/주민번호를 이 기기에만 담음/.test(G.txt) && /맞지 않는 주민번호라 안 담음/.test(G.txt), '마친 화면이 <b>담음 · 안 담음</b>을 갈라 적는다');
  const idOf = {}; Object.keys(L).forEach(k => { idOf[L[k]] = k; });

  console.log('\n[3] 같은 엑셀을 다시 — 이미 계신 분께 번호만');
  await p.evaluate((ids) => {
    OSC.list = [{ id: ids[0], advisor_id: 'me', name_masked: '홍*동', phone: '010-1111-2222' },
                { id: ids[1], advisor_id: 'me', name_masked: '홍*순', phone: '010-3333-4444' }];
    localStorage.setItem('apex_cli_rrn_me', JSON.stringify({ [ids[1]]: '9001011234568' }));
    window.__W = [];
  }, [idOf[D1], idOf[D2]]);
  await open('');
  await p.evaluate(() => { CIMP.maybe = false; cimpGoSort(); });
  await p.waitForTimeout(200);
  const F0 = await p.evaluate(() => ({ txt: (document.querySelector('.cimp-box') || {}).innerText || '', rf: cimpRrnFill() }));
  is(F0.rf.put.length === 1 && F0.rf.keep === 1, '채울 분 1 · 다른 번호가 있어 그대로 둘 분 1 (받음 ' + F0.rf.put.length + ' · ' + F0.rf.keep + ')');
  is(/이미 계신 1분께는 주민번호만/.test(F0.txt) && /그대로 둡니다/.test(F0.txt), '분류 화면이 그렇게 말한다');
  await p.evaluate(() => { const S = CIMP.sort; S.ok = []; S.maybe = []; cimpPaint(); });
  const btn2 = await p.evaluate(() => { const b = [...document.querySelectorAll('.cimp-b1')].pop(); return { on: b && !b.disabled, t: b ? b.innerText : '' }; });
  is(btn2.on && /주민번호 채우기/.test(btn2.t), '새로 넣을 분이 0명이어도 단추가 <b>「주민번호 채우기」</b> 로 눌린다 — ' + btn2.t);
  await p.evaluate(() => cimpGo());
  await p.waitForTimeout(600);
  const F1 = await p.evaluate(() => ({ ls: JSON.parse(localStorage.getItem('apex_cli_rrn_me') || '{}'), w: window.__W.length, res: CIMP.res,
                                       txt: (document.querySelector('.cimp-box') || {}).innerText || '' }));
  is(F1.ls[idOf[D1]] === D1, '홍길동께 번호가 <b>채워졌다</b>');
  is(F1.ls[idOf[D2]] === '9001011234568', '홍길순의 <b>이미 적힌 번호는 그대로</b> — 안 덮는다 (1번)');
  is(F1.w === 0, '번호만 채울 때는 서버를 <b>한 번도 안 부른다</b> (받음 ' + F1.w + '번)');
  is(/1분.*주민번호를 채웁니다|주민번호를 채웁니다/.test(F1.txt), '마친 화면 머리글이 <b>그때 한 일</b>을 말한다');

  console.log('\n[4] 금고가 서 있으면');
  await p.evaluate(() => { localStorage.removeItem('apex_cli_rrn_me'); OSC.list = []; window.__W = []; });
  const mk = await p.evaluate(() => new Promise(r => vltMake('hong-test-pw-1', function (e) { r(e || ''); })));
  is(!mk || typeof mk === 'object', '견본 금고를 만들었다');
  await p.waitForTimeout(500);
  await p.evaluate(() => { if (!vltOpen()) return; vltLock(); });
  await open('');
  const VL = await p.evaluate(() => ({ txt: (document.querySelector('.cimp-box') || {}).innerText || '', pw: !!document.getElementById('cimpVltPw'), on: vltOn(), open: vltOpen() }));
  is(VL.on && !VL.open, '금고가 서 있고 잠겨 있다');
  is(/금고가 잠겨 있습니다/.test(VL.txt) && VL.pw, '칸 맞추기에 「잠겨 있다 · 먼저 여십시오」 와 <b>여는 칸</b>이 선다');
  await p.evaluate(() => { cimpGoSort(); cimpGo(); });
  await p.waitForTimeout(900);
  const VK = await p.evaluate(() => ({ res: CIMP.res, ls: localStorage.getItem('apex_cli_rrn_me'), txt: (document.querySelector('.cimp-box') || {}).innerText || '' }));
  is(VK.res && VK.res.rrnLock === 2 && !VK.res.rrn, '잠긴 채 넣으면 번호는 <b>한 분도 안 담고</b> 「못 담음 2」 (받음 ' + (VK.res && VK.res.rrnLock) + ')');
  is(!VK.ls, '날글자 자리(apex_cli_rrn_)에도 <b>안 샌다</b>');
  is(/금고가 잠겨 주민번호를 못 담음/.test(VK.txt), '마친 화면이 그렇게 말한다');
  await p.evaluate(() => new Promise(r => vltUnlock('hong-test-pw-1', function () { r(); })));
  await p.evaluate(() => { OSC.list = []; window.__W = []; });
  await open('');
  await p.evaluate(() => { cimpGoSort(); cimpGo(); });
  await p.waitForTimeout(1500);
  const VO = await p.evaluate(() => { const m = vltOf() || {}; return { res: CIMP.res, vals: Object.keys(m).map(k => m[k]), ls: localStorage.getItem('apex_cli_rrn_me') }; });
  is(VO.res && VO.res.rrn === 2, '열린 금고면 두 분을 담았다 (받음 ' + (VO.res && VO.res.rrn) + ')');
  is(VO.vals.indexOf(D1) >= 0 && VO.vals.indexOf(D2) >= 0, '★ 번호가 <b>금고 안</b>에 있다');
  is(!VO.ls, '금고가 서 있으면 날글자 자리엔 <b>0</b>');
  const vbox = await p.evaluate(() => localStorage.getItem('apex_vault_v1') || '');
  is(vbox && !NUM.test(vbox), '금고 상자를 열어 봐도 번호 숫자는 <b>안 보인다</b>(암호문)');

  console.log('\n[5] 배정 DB 로 넣을 때는 여전히 잠긴다');
  await open('db');
  const DB = await p.evaluate(() => { const m = {}; CIMP.head.forEach((h, j) => { m[h] = CIMP.map[j]; });
    return { m: m['주민등록번호'], lock: cimpLocked('주민등록번호'), html: (document.querySelector('.cimp-box') || {}).innerHTML || '' }; });
  is(DB.m === '' && DB.lock, '배정 DB — 주민번호 칸은 <b>잠김 · 안 가져옴</b> (받음 ' + JSON.stringify(DB.m) + ')');
  is(!NUM.test(DB.html), '배정 DB 미리보기에도 번호가 없다');
  await p.evaluate(() => { try { cimpClose(); } catch (e) {} });

  console.log('\n[6] 고객 창 — 엑셀 · 메모에서 온 것');
  const id1 = 'srv-x1';
  await p.evaluate(({ id, d }) => {
    const c = { id: id, advisor_id: 'me', name_masked: '홍*동', phone: '010-1111-2222', birth_year: 1985, gender: 'M',
      household_notes: '📁 엑셀에서 가져옴 (2026-12-24)\n첫 상담 전\n주소: 전남 순천시 조례동\n직업: 자영업 (식당)\n특징: 자녀 둘 · 실비만 있음' };
    OSC.list = [c];
    localStorage.setItem('apex_cli_real_me', JSON.stringify({ [id]: '홍길동' }));
    try { vltLock(); } catch (e) {}
    localStorage.removeItem('apex_vault_v1');
    localStorage.setItem('apex_cli_rrn_me', JSON.stringify({ [id]: d }));
    CM_BASE[id] = { by: 1985, gd: 'M' };
    window.osCliInfoLoad = function () {};
    cusGo({ cli: id });
  }, { id: id1, d: D1 });
  await p.waitForTimeout(1200);
  const SUM = await p.evaluate(() => { const d = document.querySelector('.cv2 details.fd[data-fd="deep"]'); return d ? d.querySelector('summary').innerText : ''; });
  is(/📋 엑셀 · 메모 4칸/.test(SUM), '접힌 「🔎 이분 자세히」 제목에도 <b>엑셀 · 메모 4칸</b>이 보인다 — ' + SUM.replace(/\s+/g, ' '));
  await p.evaluate(() => { const d = document.querySelector('.cv2 details.fd[data-fd="deep"]'); if (d) d.open = true; });
  await p.waitForTimeout(200);
  const CW = await p.evaluate(() => {
    const box = document.querySelector('.cv2') || document.body;
    const secs = [...box.querySelectorAll('.sec')].map(s => s.innerText);
    const nl = box.querySelector('.nlist');
    const kc = [...box.querySelectorAll('.kc')].map(k => k.innerText.replace(/\s+/g, ' '));
    const fs = nl ? [...nl.querySelectorAll('span,b')].map(e => parseFloat(getComputedStyle(e).fontSize)) : [];
    const over = nl ? nl.scrollWidth > nl.clientWidth + 1 : true;
    const r = nl ? nl.getBoundingClientRect() : null;
    return { secs, txt: nl ? nl.innerText : '', html: box.innerHTML, kc, fs, over, w: r ? Math.round(r.right) : 0, vw: innerWidth };
  });
  is(CW.secs.some(s => /엑셀 · 메모에서 온 것/.test(s)), '「📋 엑셀 · 메모에서 온 것」 칸이 선다');
  is(/특징\s*자녀 둘 · 실비만 있음/.test(CW.txt) && /직업\s*자영업/.test(CW.txt), '★★ 특징 · 직업이 <b>보인다</b>');
  is(/메모\s*첫 상담 전/.test(CW.txt), '이름 없는 메모 줄도 「메모」 로 보인다');
  is(!/엑셀에서 가져옴/.test(CW.txt), '도장 줄(📁 엑셀에서 가져옴)은 안 보인다 — 칸이 아니다');
  is(/🔒 주민번호\s*850312-1●+/.test(CW.txt), '주민번호는 <b>가린 꼴</b>로 선다 — ' + (CW.txt.match(/🔒 주민번호[^\n]*\n?[^\n]*/) || [''])[0].replace(/\s+/g, ' '));
  is(!new RegExp(D1 + '|234565').test(CW.html), '★★ 고객 창 어디에도 <b>번호 뒷자리</b>가 없다');
  is(CW.kc.some(k => /사는 곳 전남 순천시 조례동/.test(k)), '「사는 곳」 이 엑셀 주소로 채워진다');
  is(CW.kc.some(k => /생일 3월 12일/.test(k)), '「생일」 이 이 기기의 번호에서 읽힌다 (서버 안 부름)');
  is(!CW.over && CW.w <= CW.vw, '폰(390px)에서 옆으로 <b>안 샌다</b>');
  is(CW.fs.length && CW.fs.every(f => f >= 15), '글씨가 <b>15px 이상</b> — 가장 작은 ' + Math.min.apply(null, CW.fs) + 'px');

  const hard = errs.filter(e => !/osClient|supabase|fetch|net::|Failed to load/i.test(e));
  is(hard.length === 0, '화면 오류 없음 ' + (hard.length ? hard.slice(0, 3).join(' / ') : ''));
  await b.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 실패' : '\n✓ 엑셀의 주민번호 · 특징이 고객에게 붙습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

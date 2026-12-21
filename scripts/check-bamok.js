/* ══ 🪵 <b>보장분석 — 목각 테마 · 전·후 한눈에 표 · 엑셀 미리보기</b> (판 X745) ══════════

   사장님 말씀 2026-12-05 — 「보장분석 전&후 비교자료가 <b>너무 복잡해서 정말 보기 쉽게</b>,
   디자인을 새롭게 … <b>오늘에 있는 느낌으로 표</b>를 만들고 … <b>목각으로 테마를 새로</b> …
   <b>엑셀 다운로드 전 한번에 엑셀처럼 싹 볼수 있도록 띄어주는것</b>도 만들어줘」.

   ── 이 자가 지키는 것 (눈에 보이는 결과로 잽니다 · 8번) ──────────────
     [1] 처음 여는 분은 <b>목각</b>(밝은 판 #F2F4F6 · 파랑 #1A56DB) — 「🎨 테마」 로 돈의길에
         갔다가 돌아오고, 고른 것이 <b>다시 열어도</b> 남는다. 고객 화면(.show)은 안 바뀐다.
     [2] ④ 보여주기 맨 위에 <b>📋 전·후 한눈에</b>가 서고, 숫자 칸의 월 보험료·늘어나는 담보 수가
         <b>옆 칸 「지금 이 순간」 과 같은 수</b>다 — 한 화면에 두 답이 서면 안 됩니다 (0-1 · 5번).
     [3] 표 — 「바뀐 것만」 줄 수가 칩의 수와 같고, <b>안 적힌 칸은 「—」</b>(0 이 아님 · 1번),
         결과 칸은 <b>글자</b>로도 말한다(색만으로 나르지 않음).
     [4] 📊 엑셀 단추 → <b>미리보기가 먼저</b> 서고, 시트 탭 수 = 받을 파일의 시트 수,
         미리보기의 칸 값 = 받은 파일의 칸 값(<b>같은 XML</b> · 두 벌 아님) · 시트를 갈아도 선다.
     [5] 「📥 이대로 엑셀 받기」 로 <b>진짜 xlsx</b> 가 떨어진다.
     [6] 폰(390) — 한눈에 표가 화면 밖으로 안 밀린다 · 누르는 것은 44px.
     [7] 터진 것 0 · 바깥을 안 부른다.

   돌리기:  node scripts/check-bamok.js                                          */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const ROOT = process.cwd(), PORT = 9631;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = (t) => console.log('\n' + t);
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p).toLowerCase()] || 'application/octet-stream' }); s.end(d); });
});
/* 받은 xlsx(눌러 담지 않은 zip)에서 한 파일을 꺼냅니다 — ba-xl.js 가 stored 로 담습니다 */
function unzipOne(buf, name) {
  let i = 0;
  while (i < buf.length - 30 && buf.readUInt32LE(i) === 0x04034b50) {
    const csz = buf.readUInt32LE(i + 18), nl = buf.readUInt16LE(i + 26), xl = buf.readUInt16LE(i + 28);
    const nm = buf.slice(i + 30, i + 30 + nl).toString('utf8'), st = i + 30 + nl + xl;
    if (nm === name) return buf.slice(st, st + csz).toString('utf8');
    i = st + csz;
  }
  return null;
}

srv.listen(PORT, async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true }); await ctx.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  let out = 0; const errs = [];
  await ctx.route('**://**', (r) => {
    const u = r.request().url();
    if (u.indexOf('127.0.0.1:' + PORT) >= 0) return r.continue();
    if (/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(u)) return r.abort();  /* 글꼴만 — 세지 않습니다 */
    out++; return r.abort();
  });
  const pg = await ctx.newPage(); await pg.addInitScript(() => { window.BA_UI = 'pro'; });   /* 판 X746 — 이 자는 예전 네 걸음(자세히) 화면을 잽니다 · 작업대는 check-bawork */
  pg.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
  pg.on('dialog', (d) => d.accept());
  await pg.goto('http://127.0.0.1:' + PORT + '/app/ba.html', { waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(700);
  await pg.evaluate(() => { localStorage.clear(); window.confirm = () => true; doSample(); });
  await pg.reload({ waitUntil: 'domcontentloaded' });
  await pg.waitForTimeout(700);

  head('[1] 옷은 목각 한 벌 — 🎨 테마 단추 없음 (판 X745 → X826 · 2026-12-11 「너무 테마가 복잡해서 어렵다」)');
  /* 되돌림 — 테마 단추를 되살리거나 · 예전에 고른 돈의길(ba_theme_v1)을 다시 따르면 아래 줄이 웁니다 */
  const t0 = await pg.evaluate(() => ({ on: document.documentElement.classList.contains('bmk'),
    bg: getComputedStyle(document.body).backgroundColor,
    acc: getComputedStyle(document.documentElement).getPropertyValue('--e-ora').trim().toUpperCase(),
    btn: !!document.getElementById('bmkThemeBtn') || [].some.call(document.querySelectorAll('[onclick]'), (b) => /bmkThemeToggle/.test(b.getAttribute('onclick'))) }));
  is(t0.on, '처음 여는 분은 목각 (html.bmk)');
  is(t0.bg === 'rgb(242, 244, 246)', '판이 목각의 #F2F4F6 — ' + t0.bg);
  /* 판 X832 — 사장님 말씀 (2026-12-12) 「시그널플래너 … 글씨, 테마 등은 그대로 복사해서」 → 옷은 여전히 한 벌, 강조색 하나가
     목각 파랑 #1A56DB 에서 시그널 보라 #5025FF 로(docs/시그널판_시안.html 에 잰 자리). 파랑으로 되돌아가도 울립니다 */
  is(t0.acc === '#5025FF', '강조색이 시그널 보라 #5025FF (판 X832 · 예전 목각 파랑 #1A56DB) — ' + t0.acc);
  is(!t0.btn, '「🎨 테마」 단추가 <b>없다</b> — 옷은 한 벌');
  await pg.evaluate(() => localStorage.setItem('ba_theme_v1', 'gil'));
  await pg.reload({ waitUntil: 'domcontentloaded' }); await pg.waitForTimeout(600);
  is(await pg.evaluate(() => document.documentElement.classList.contains('bmk')), '예전에 이 기기에서 돈의길을 골라 두었어도 목각으로 연다');
  const showAcc = await pg.evaluate(() => { const d = document.createElement('div'); d.className = 'show'; document.body.appendChild(d);
    const v = getComputedStyle(d).getPropertyValue('--e-ora').trim().toUpperCase(); d.remove(); return v; });
  is(showAcc === '#3182F6', '고객 화면(.show)은 제 색 그대로 — ' + showAcc);

  head('[2] ④ 맨 위 전·후 한눈에 — 옆 칸과 같은 수');
  await pg.evaluate(() => bsGo(4)); await pg.waitForTimeout(500);
  const k = await pg.evaluate(() => {
    const c = document.querySelector('#bsMain .bs-sec[data-s="4"] #bmkCmp');
    const sec = document.querySelector('#bsMain .bs-sec[data-s="4"]');
    const first = sec && sec.firstElementChild;
    const tiles = c ? [].map.call(c.querySelectorAll('.bmk-kpi .k'), (x) => ({ v: x.querySelector('b').textContent.trim(), l: x.querySelector('.lb').textContent.trim() })) : [];
    const side = document.getElementById('sideBox').innerText;
    const P = premCalc(), D = diff(calc());
    return { has: !!c, first: first && first.id, vis: c ? c.getBoundingClientRect().height > 100 : false, tiles,
      side, feeB: fee(P.monB), feeA: fee(P.monA), gain: D.gain.length, loss: D.loss.length };
  });
  is(k.has && k.vis, '④ 에 📋 전·후 한눈에가 섰다');
  is(k.first === 'bmkCmp', '④ 의 <b>맨 위</b>다');
  const tile = (re) => (k.tiles.find((x) => re.test(x.l)) || {}).v || '';
  is(tile(/보험료 · 지금/) === k.feeB && k.side.indexOf(k.feeB) >= 0, '월 보험료 · 지금 ' + tile(/보험료 · 지금/) + ' = 옆 칸 ' + k.feeB);
  is(tile(/보험료 · 바꾸면/) === k.feeA && k.side.indexOf(k.feeA) >= 0, '월 보험료 · 바꾸면 ' + tile(/보험료 · 바꾸면/) + ' = 옆 칸 ' + k.feeA);
  is(parseInt(tile(/늘어나는/), 10) === k.gain && new RegExp('늘어나는 담보\\s*' + k.gain + '건').test(k.side),
    '늘어나는 담보 ' + tile(/늘어나는/) + ' = 옆 칸 ' + k.gain + '건');
  is(parseInt(tile(/줄어드는/), 10) === k.loss, '줄어드는 담보 ' + tile(/줄어드는/) + ' = diff ' + k.loss);

  head('[3] 표 — 줄 수 · 빈 칸 · 결과 글자');
  const t = await pg.evaluate(() => {
    const c = document.getElementById('bmkCmp');
    const chip = [].find.call(c.querySelectorAll('.bmk-chips button'), (x) => /바뀐 것만/.test(x.textContent));
    const rows = [].filter.call(c.querySelectorAll('.bmk-t tbody tr'), (r) => !r.classList.contains('bmk-gp') && !r.classList.contains('bmk-pm') && r.querySelector('.bmk-p'));
    const zeroB = rows.filter((r) => r.querySelector('.bmk-p.nw')).map((r) => r.querySelector('td.b').textContent.trim());
    const pills = rows.map((r) => r.querySelector('.bmk-p').textContent.trim());
    return { n: rows.length, chipN: chip ? parseInt(chip.querySelector('em').textContent, 10) : -1, zeroB, pills };
  });
  is(t.n > 0 && t.n === t.chipN, '「바뀐 것만」 줄 ' + t.n + ' = 칩의 수 ' + t.chipN);
  is(t.zeroB.length > 0 && t.zeroB.every((v) => v === '—'), '새로 생긴 담보의 「지금」 칸은 「—」(안 적힘 · 0 아님) — ' + t.zeroB.slice(0, 3).join(' '));
  is(t.pills.every((p) => /늘어남|새로|줄어듦|빠짐|그대로/.test(p)), '결과 칸이 <b>글자</b>로도 말한다 — ' + t.pills.slice(0, 3).join(' / '));
  await pg.evaluate(() => bmkCmpF('emp')); await pg.waitForTimeout(200);
  const all = await pg.evaluate(() => ({ n: [].filter.call(document.querySelectorAll('#bmkCmp .bmk-t tbody tr'), (r) => r.querySelector('.bmk-p')).length,
    std: STD.reduce((s, g) => s + g.rows.length, 0) }));
  is(all.n === all.std, '「빈 담보까지」 는 표준 담보 ' + all.std + '줄 전부 — ' + all.n);
  await pg.evaluate(() => bmkCmpF('chg'));

  head('[4] 📊 엑셀 단추 → 미리보기가 먼저 · 받을 파일 그대로');
  await pg.click('#baGrp button[onclick="baXlGo(0)"]');
  await pg.waitForSelector('#bmkXl #bmkGrid', { timeout: 15000 }).catch(() => {});
  const x = await pg.evaluate(() => {
    const o = BA_XL.build({ real: false });
    const tabs = document.querySelectorAll('#bmkXlTabs button').length;
    const cells = [].filter.call(document.querySelectorAll('#bmkGrid td[data-r]'), (td) => td.textContent.trim() !== '');
    const e6 = document.querySelector('#bmkGrid td[data-r="E6"]');
    return { tabs, sheets: o.sheets.length, cells: cells.length, e6: e6 ? e6.textContent.trim() : null,
      a1: (document.querySelector('#bmkGrid td[data-r="A1"]') || {}).textContent || '',
      /* 글이 <b>눈에 보이게</b> 옆 칸으로 넘치나 — 글자를 세지 않고 A1 오른쪽 30px 을 눌러 봅니다.
         옆 띠 칸이 위에 앉으면(빈 칸도 넘치게 두면) 거기는 B1 이 잡힙니다 (8번 · 보이는 결과로) */
      a1hit: (function () { var td = document.querySelector('#bmkGrid td[data-r="A1"]'); if (!td) return false;
        var r = td.getBoundingClientRect(), h = document.elementFromPoint(r.right + 30, r.top + r.height / 2);
        return !!h && (h === td || td.contains(h)); })(),
      letters: document.querySelectorAll('#bmkGrid .ch').length, nums: document.querySelectorAll('#bmkGrid .rh').length };
  });
  is(!!(await pg.$('#bmkXl')), '누르면 <b>미리보기</b>가 먼저 선다 (바로 안 떨어짐)');
  is(x.tabs === x.sheets && x.tabs >= 6, '아래 시트 탭 ' + x.tabs + '장 = 받을 파일의 시트 ' + x.sheets + '장');
  is(x.letters > 5 && x.nums > 20, '엑셀처럼 — 위 A B C 머리 ' + x.letters + ' · 왼쪽 줄 번호 ' + x.nums);
  is(x.cells > 100, '칸이 채워져 섰다 — 값 있는 칸 ' + x.cells);
  is(/보장분석 전 · 후/.test(x.a1) && x.a1hit, '1행 제목이 <b>옆 칸까지 보이게</b> 넘친다(안 잘림) — 「' + x.a1.trim().slice(0, 24) + '…」');
  await pg.evaluate(() => bmkXlTab(6)); await pg.waitForTimeout(200);
  const x6 = await pg.evaluate(() => ({ on: (document.querySelector('#bmkXlTabs button.on') || {}).textContent,
    n: [].filter.call(document.querySelectorAll('#bmkGrid td[data-r]'), (td) => td.textContent.trim()).length }));
  is(x6.n > 10, '시트를 갈아도 선다 — 「' + x6.on + '」 값 칸 ' + x6.n);
  await pg.evaluate(() => bmkXlTab(0));

  head('[5] 「📥 이대로 엑셀 받기」 → 진짜 파일 · 미리보기와 같은 칸');
  const dl = pg.waitForEvent('download', { timeout: 30000 });
  await pg.click('#bmkXlDl');
  const d = await dl.catch(() => null);
  let buf = null;
  if (d) { const f = path.join(os.tmpdir(), 'bamok-' + Date.now() + '.xlsx'); await d.saveAs(f); buf = fs.readFileSync(f); fs.unlinkSync(f); }
  is(!!buf && buf[0] === 0x50 && buf[1] === 0x4B && buf.length > 100000, '진짜 xlsx 가 떨어졌다 — ' + (buf ? Math.round(buf.length / 1024) + 'KB' : '없음'));
  const s1 = buf ? unzipOne(buf, 'xl/worksheets/sheet1.xml') : '';
  const m = s1 && s1.match(/<c r="E6"[^>]*><v>([^<]+)<\/v>/);
  const fileE6 = m ? Math.round(+m[1]).toLocaleString('ko-KR') : null;
  is(fileE6 !== null && fileE6 === x.e6, '받은 파일 E6 ' + fileE6 + ' = 미리보기 E6 ' + x.e6 + ' (같은 XML · 두 벌 아님)');
  await pg.keyboard.press('Escape');
  is(!(await pg.$('#bmkXl')), 'Esc 로 닫힌다');

  head('[6] 폰 390 — 표가 밖으로 안 밀린다 · 44px');
  await pg.setViewportSize({ width: 390, height: 844 }); await pg.waitForTimeout(300);
  await pg.evaluate(() => { bsGo(4); }); await pg.waitForTimeout(400);
  const ph = await pg.evaluate(() => {
    const c = document.getElementById('bmkCmp'), tw = c.querySelector('.bmk-tw');
    const small = [].filter.call(c.querySelectorAll('button'), (x) => x.getBoundingClientRect().height < 44 && x.offsetParent);
    return { sw: document.documentElement.scrollWidth, tw: tw.scrollWidth, cw: tw.clientWidth, small: small.map((x) => x.textContent.trim()).slice(0, 4) };
  });
  is(ph.sw <= 392, '화면이 옆으로 안 밀린다 — ' + ph.sw + 'px');
  is(ph.tw <= ph.cw + 2, '표가 제 칸 안에 든다 — ' + ph.tw + ' / ' + ph.cw);
  is(ph.small.length === 0, '누르는 것 44px 아래 0 ' + (ph.small.length ? '⟨' + ph.small.join(' / ') + '⟩' : ''));

  head('[7] 터진 것 · 바깥');
  if (errs.length) errs.slice(0, 4).forEach((e) => console.log('      · ' + e));
  is(errs.length === 0, '터진 것 0');
  is(out === 0, '바깥 부름 0 — ' + out);

  await b.close(); srv.close();
  console.log(bad ? ('\n✗ ' + bad + '가지가 어긋났습니다') : '\n✓ 목각 · 전·후 한눈에 · 엑셀 미리보기 — 다 섭니다');
  process.exit(bad ? 1 : 0);
});

/* ══ ▶ 계산기 메뉴마다 그 주제 발표덱으로 바로 들어간다 (판 X889) ══════════

   사장님 말씀 (2026-12-14) — <b>「이제 발표덱을 각각의 계산기 메뉴로 만들어서
   들어갈수 있도록 하자」</b>.

   이 자가 지키는 것 (눈에 보이는 결과로 잽니다 — 8번)
     [1] 덱이 있는 화면(연금 · 투자 컨설팅 · 투자 포트폴리오 · 부동산·대출 · 교육자금 · 상속·증여 — 판 X890)에서
         화면 맨 위에 그 화면의 덱 문이 <b>보이고</b>, 그 트랙 이름이 적힌다
     [2] 그 문을 누르면 <b>그 트랙</b> 덱이 발표 모드로 열린다 (track=… · present=1)
     [3] 덱이 없는 화면(대시보드 · 보험 · 현금흐름 …)에는 문이 <b>안 선다</b> — 없는 덱을
         지어 세우지 않는다 (1번). apexTrack() 은 모르는 화면도 연금으로 돌려주므로 그것을 쓰면 여기서 운다
     [4] 그림을 새로 그려도(연금·교육자금은 innerHTML 을 통째로 갑니다) 문이 안 지워진다
     [5] 메뉴 칸 수는 그대로다 — 메뉴 층을 더 만들지 않았다 (사장님은 이중 메뉴를 싫어하십니다)
   ★ 화면 → 트랙은 APEX_TRACK_OF 한 곳에서 읽습니다 — 여기 또 적지 않고 페이지에서 묻습니다 (5번).
   ★ 되돌려 보았습니다 (8번) — 판 X889 바로 전 finance.html 을 넣으면 [1] · [2] · [4] 가 웁니다.
   ⚠ 바깥을 한 번도 안 부릅니다. ⚠ 덱 속은 안 봅니다(check-calcfirst · check-trackc 의 몫). */

const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = process.cwd();
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
               '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); return rs.end(); }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  rs.end(fs.readFileSync(f));
});

let bad = 0;
const is = (ok, msg) => { if (!ok) bad++; console.log('  ' + (ok ? '✓' : '✗') + '   ' + msg); };

/* 누르는 메뉴 칸 — onclick 글로 찾습니다. 걸개는 여기 한 곳 (8번) */
const WITH = [['연금', "switchTab('pension'"], ['투자 컨설팅', 'goConsult('], ['투자 포트폴리오', "switchTab('invest'"],
              ['부동산·대출', "switchTab('realestate'"], ['교육자금', "switchTab('edufund'"], ['상속·증여', "switchTab('inherit'"]];
const WITHOUT = [['종합 대시보드', "switchTab('dashboard'"], ['보험', "switchTab('insurance'"],
                 ['현금흐름', "switchTab('cashflow'"], ['상담 가이드', "switchTab('guide'"]];

(async () => {
  await new Promise(r => srv.listen(0, r));
  const PORT = srv.address().port;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(String(e).slice(0, 130)));
  await p.goto('http://127.0.0.1:' + PORT + '/app/finance.html', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await p.waitForTimeout(4000);
  const tabsBefore = await p.evaluate(() => document.querySelectorAll('.top-tab-grid .report-tab').length);

  const go = async (sel) => {
    await p.evaluate(() => { const m = document.getElementById('apexDeckModal'); if (m) m.remove(); document.body.style.overflow = ''; });
    await p.evaluate((s) => { const t = [...document.querySelectorAll('.top-tab-grid .report-tab')].find(x => (x.getAttribute('onclick') || '').indexOf(s) >= 0); if (t) t.click(); }, sel);
    await p.waitForTimeout(700);
  };
  /* 지금 보이는 「발표덱 열기」 단추 — 클래스가 아니라 <b>보이는 글</b>로 찾습니다 */
  const door = () => p.evaluate(() => {
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(e).visibility !== 'hidden'; };
    const btn = [...document.querySelectorAll('button')].filter(vis).find(x => /발표덱 열기/.test(x.innerText || ''));
    const k = (window.APEX_TRACK_OF || {})[String((document.querySelector('.tab-pane.on') || {}).id || '').replace(/^tab-/, '')];
    const nm = k && window.APEX_TRACK && window.APEX_TRACK.name[k];
    const r = btn ? btn.getBoundingClientRect() : null;
    return { has: !!btn, txt: btn ? btn.innerText.trim() : '', want: nm || '', k: k || '', top: r ? Math.round(r.top) : -1 };
  });

  console.log('\n[1] 덱이 있는 화면마다 그 덱 문이 보인다 · [2] 누르면 그 트랙이 발표 모드로');
  for (const [nm, sel] of WITH) {
    await go(sel);
    const d = await door();
    is(d.has && d.want && d.txt.indexOf(d.want) >= 0 && d.top >= 0 && d.top < 900,
       nm + ' — 「' + d.txt + '」' + (d.want ? '' : ' (APEX_TRACK_OF 에 없음)') + ' · 화면 위에서 ' + d.top + 'px');
    if (d.has) {
      await p.evaluate(() => [...document.querySelectorAll('button')].find(x => /발표덱 열기/.test(x.innerText || '') && x.offsetWidth).click());
      await p.waitForTimeout(400);
      const src = await p.evaluate(() => { const f = document.getElementById('apexDeckFrame'); return f ? f.getAttribute('src') : ''; });
      is(src.indexOf('track=' + d.k) >= 0 && src.indexOf('present=1') >= 0, '   눌러서 ' + d.want + ' 덱 (track=' + d.k + ' · present=1)');
    }
  }

  console.log('\n[3] 덱이 없는 화면에는 문이 안 선다');
  for (const [nm, sel] of WITHOUT) { await go(sel); const d = await door(); is(!d.has, nm + (d.has ? ' — 문이 섰음: ' + d.txt : ' — 문 없음')); }

  console.log('\n[4] 그림을 새로 그려도 문이 남는다');
  await go("switchTab('pension'");
  await p.evaluate(() => { try { switchTab('pension'); } catch (e) {} try { if (typeof renderPensionSim === 'function') renderPensionSim(); } catch (e) {} });
  await p.waitForTimeout(500);
  is((await door()).has, '연금 화면을 다시 그린 뒤에도 문이 있다');
  await go("switchTab('edufund'");
  await p.evaluate(() => { try { renderEduFund(); } catch (e) {} });
  await p.waitForTimeout(500);
  is((await door()).has, '교육자금 화면을 다시 그린 뒤에도 문이 있다');

  console.log('\n[5] 메뉴 층을 더 만들지 않았다');
  const tabsAfter = await p.evaluate(() => document.querySelectorAll('.top-tab-grid .report-tab').length);
  is(tabsAfter === tabsBefore, '메뉴 칸 ' + tabsAfter + '개 그대로');
  is(errs.length === 0, '페이지 에러 없음' + (errs.length ? ' — ' + errs.slice(0, 3).join(' | ') : ''));

  await b.close(); srv.close();
  console.log('\n' + '─'.repeat(30));
  if (bad) { console.log('✗ ' + bad + '가지 빨간불 — 계산기 메뉴에서 그 발표덱으로 바로 못 갑니다'); process.exit(1); }
  console.log('✓ 덱이 있는 계산기 화면마다 그 발표덱으로 바로 들어갑니다');
})().catch(e => { console.error(e); process.exit(1); });

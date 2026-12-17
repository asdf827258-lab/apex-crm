/* 🖨 <b>증권전달 속지 — 종이가 화면 그대로 나오나 · 가족간병 장</b> (판 X992)

   사장님 말씀 (2026-12-17) — 「증권전달 인쇄 잘되었으면 하고, 가족간병 안내도 넣어줘」.

   ── 손대기 전에 진짜로 뽑아 보니 ───────────────────────────────────
     ★★ 16쪽 <b>전부</b> 테두리(.apfr)가 글자 위를 가로질렀습니다. 인쇄에서만 쪽 여백 10mm 를
        두고 장 안쪽 여백을 0 으로 지웠는데, 테두리는 장 가장자리에서 7mm 안쪽에 그려집니다.
        그래서 글이 테두리 <b>밖까지</b> 나가고, 짧은 장은 테두리가 쪽 중간에서 끊겼습니다.
     ★★ 종이 폭(794px)이 「@media (max-width:1200px){.stage{padding:20px 10px 60px}}」 에 걸려
        위 20px 이 첫 장 꼬리를 둘째 쪽으로 밀고, 아래 60px 이 빈 쪽을 하나 더 만들었습니다
        (장 16 → 종이 18쪽). 화면에서는 안 보입니다 — <b>뽑아서 세야</b> 보입니다 (4-1번).

   ── 여기서 재는 것 ──────────────────────────────────────────────
     [1] ★★ 인쇄 꼴에서 고객용 장마다 <b>글이 테두리 안에</b> 선다 (테두리를 넘는 글 0)
     [2] ★★ 진짜 PDF 로 뽑아 <b>켜진 장 수 = 쪽 수</b> (빈 쪽 · 쪼개진 쪽 없음)
     [3] ★  뽑은 PDF 의 글을 다시 읽을 수 있다 — 보험사 번호의 숫자가 살아 있다 (4-1번)
     [4] ★★ 가족간병 장(s20)이 서고, 조건부로 말하고, <b>숫자를 지어 적지 않는다</b> (1번 · 2번)
     [5] ★  s20 이 s19 바로 뒤 — s16 의 「다음 장」 이 s19 를 가리키므로 사이에 끼지 않는다
     [6] ★★ 폰(390px)에서 장이 <b>화면 오른쪽으로 잘리지 않는다</b> · 위 띠 글자가 한 줄로 선다
            — 사장님 「증권전달 테두리에 짤리는 부분들이 많아서」(같은 날). 종이 폭 794px 를
            폰에 그대로 세워 오른쪽 절반이 잘렸고, 위 띠 단추가 한 글자씩 세로로 꺾였습니다.
     [7] ★  말투가 <b>사람이 쓴 편지</b>처럼 — 사장님 「글씨 말투가 사람이 쓴 편지처럼 알려주도록」
            (판 X994). 장마다 첫 줄(.sh-lead)이 고객께 말을 겁니다 — 「~요」 로 맺는 장이 절반 넘고,
            묻는 말(?)이 셋 넘고, 편지 장에 손글씨 한 줄이 섭니다. 예전 지시문투(「~하세요. ~가 전부입니다」
            · 「저에게 전화.」 처럼 끊긴 말)가 되살아나면 웁니다.

   ⚠ 되돌려 보았습니다 (8번) —
     · 인쇄 .sheet 에 padding:0 을 되살리면 → [1] 이 웁니다 (테두리 넘는 글 수백 곳)
     · .stage 의 !important 를 빼면 → [2] 가 웁니다 (17장 → 19쪽)
     · s20 에 「하루 5만원」 을 적으면 → [4] 가 웁니다
     · sheetFit() 을 빈 함수로 두면 → [6] 이 웁니다 (장 오른쪽 끝이 화면 밖)
     · 위 띠 단추의 white-space:nowrap 을 빼면 → [6] 이 웁니다 (단추 6개가 세로로 꺾임)
     · 첫 줄의 물음표를 다 지우면 → [7] 이 웁니다 · 손글씨 꼴을 빼면 → [7] 이 웁니다                                       */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.resolve(__dirname, '..', 'app');
const FILE = path.join(ROOT, '증권전달', 'index.html');
const PORT = 8937;
let 실패 = 0;
const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) 실패++; };

const src = fs.readFileSync(FILE, 'utf8');

(async () => {
  const srv = http.createServer((q, r) => {
    const p = decodeURIComponent(q.url.split('?')[0]);
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    const ext = path.extname(f);
    r.writeHead(200, { 'content-type': ({ '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' })[ext] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(r);
  }).listen(PORT);

  const br = await chromium.launch();
  const p = await br.newPage({ viewport: { width: 1280, height: 900 } });
  const 터짐 = [];
  p.on('pageerror', e => 터짐.push(String(e).slice(0, 140)));
  /* 바깥을 막습니다 — 이 저장소의 꼴은 '**://**' 입니다 (check-netblock 이 그 글자를 봅니다) */
  await p.route('**://**', r => (/^http:\/\/127\.0\.0\.1:/.test(r.request().url()) ? r.continue() : r.abort()));
  await p.goto('http://127.0.0.1:' + PORT + '/' + encodeURI('증권전달/index.html'), { waitUntil: 'load' });
  await p.waitForTimeout(900);

  /* 앱이 하는 그대로 — 속지 화면을 켜고 .printing 을 겁니다 */
  await p.evaluate(() => {
    showView('view-print'); markFirst();
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('printing', v.id === 'view-print'));
  });
  await p.emulateMedia({ media: 'print' });
  await p.waitForTimeout(300);

  console.log('[1] 인쇄 꼴에서 글이 테두리 안에 서나');
  const r1 = await p.evaluate(() => {
    const out = { 장: 0, 틀없음: [], 넘: [] };
    document.querySelectorAll('.sheet:not(.off)').forEach(sh => {
      if (!/^(ins|let|mag)$/.test(sh.dataset.kind || '')) return;
      if (sh.classList.contains('cover-sheet')) return;      /* 표지는 사진이 장 전체를 덮는 꼴 */
      out.장++;
      const fr = sh.querySelector(':scope > .apfr');
      if (!fr) { out.틀없음.push(sh.id); return; }
      const b = fr.getBoundingClientRect();
      const w = document.createTreeWalker(sh, NodeFilter.SHOW_TEXT);
      let n, cnt = 0, ex = '';
      while ((n = w.nextNode())) {
        const t = n.textContent.replace(/\s+/g, '');
        if (!t) continue;
        const el = n.parentElement;
        if (!el || el.closest('.apfr,.aprib,svg')) continue;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden') continue;
        const rg = document.createRange(); rg.selectNodeContents(n);
        const rs = [...rg.getClientRects()].filter(x => x.width > 0 && x.height > 0);
        for (const x of rs) {
          /* 3px 는 테두리 두께 — 선 위에 걸친 것까지만 봐 줍니다 */
          if (x.left < b.left - 3 || x.right > b.right + 3 || x.top < b.top - 3 || x.bottom > b.bottom + 3) {
            cnt++; if (!ex) ex = t.slice(0, 14); break;
          }
        }
      }
      if (cnt) out.넘.push(sh.id + ' ' + cnt + '곳(「' + ex + '」)');
    });
    return out;
  });
  ok(r1.장 >= 15, '테두리를 두른 고객용 장 ' + r1.장 + '개를 잰다');
  ok(r1.틀없음.length === 0, '테두리가 없는 고객용 장 ' + r1.틀없음.length + (r1.틀없음.length ? ' ← ' + r1.틀없음.join(', ') : ''));
  ok(r1.넘.length === 0, '테두리 밖으로 나간 글이 있는 장 ' + r1.넘.length + '개'
     + (r1.넘.length ? '\n      ✗ ' + r1.넘.slice(0, 6).join('\n      ✗ ') : ''));

  console.log('[2] 진짜로 뽑아 쪽을 센다 (4-1번)');
  const 켠장 = await p.evaluate(() => document.querySelectorAll('.sheet:not(.off)').length);
  const pdf = await p.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true });
  const 쪽수 = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  ok(쪽수 === 켠장, '켜진 장 ' + 켠장 + '개 → 인쇄 ' + 쪽수 + '쪽'
     + (쪽수 === 켠장 ? ' — 한 장이 한 쪽' : ' ← 빈 쪽이 끼었거나 장이 쪼개졌습니다'));

  console.log('[3] 뽑은 종이를 다시 읽을 수 있나 (4-1번)');
  /* 글자를 뽑는 바깥 도구를 안 부릅니다 — 인쇄 꼴의 글에 숫자가 서 있고 tnum 이 꺼져 있는지 봅니다 */
  const r3 = await p.evaluate(() => {
    const s11 = document.getElementById('s11');
    const t = s11 ? s11.innerText : '';
    let tnum = 0;
    document.querySelectorAll('.sheet:not(.off) *').forEach(e => {
      const c = getComputedStyle(e);
      if (/tnum/.test(c.fontFeatureSettings || '') || /tabular-nums/.test(c.fontVariantNumeric || '')) tnum++;
    });
    return { 번호: (t.match(/1[0-9]{3}-[0-9]{4}/g) || []).length, tnum };
  });
  ok(r3.번호 >= 20, '보험사 연락처 장에 전화번호 ' + r3.번호 + '개가 숫자로 선다');
  ok(r3.tnum === 0, '인쇄 꼴에서 tnum 이 켜진 자리 ' + r3.tnum + '곳 (켜면 숫자가 PDF 에서 사라집니다)');
  await p.emulateMedia({ media: 'screen' });

  console.log('[4] 가족간병 장 (판 X992)');
  const m = /<div class="sheet" data-kind="ins" id="s20">([\s\S]*?)<div class="sh-foot" id="v_foot20">/.exec(src);
  const 장글 = m ? m[1] : '';
  const 말 = 장글.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  ok(!!m, '가족간병 장(s20)이 있다');
  ok(/가족이 간병하실 때/.test(말), '제목이 「가족이 간병하실 때」 다');
  ok(/약관과 보험회사의 심사 결과/.test(말), '「약관과 보험회사의 심사 결과」 에 따른다고 밝힌다 (2번)');
  ok(/계약마다 다릅니다/.test(말), '가족 간병이 되는지는 계약마다 다르다고 밝힌다 (1번)');
  ok(/주민등록번호는 안/.test(말), '주민등록번호를 받지 않는다고 적는다 (3번)');
  ok(!/[0-9]/.test(말), '숫자를 하나도 적지 않는다 — 하루 얼마 · 며칠 · 몇 살은 계약마다 다릅니다 (1번)'
     + (/[0-9]/.test(말) ? ' ← 「' + (말.match(/.{0,8}[0-9].{0,8}/) || [''])[0] + '」' : ''));
  ok(!/반드시|무조건|틀림없이|확실히|비과세|보험료|가입하세요/.test(말), '장담하거나 권유하지 않는다');
  const 이름 = await p.evaluate(() => {
    const c = document.querySelector('.chip input[data-s="s20"]');
    return { 칩: !!c, 켜짐: !!(c && c.checked), 사진: typeof jgphIds === 'function' && jgphIds().indexOf('s20') >= 0,
             꼬리: !!(document.getElementById('v_foot20') || {}).textContent };
  });
  ok(이름.칩 && 이름.켜짐, '인쇄 고르기에 「가족간병」 칩이 켜진 채로 선다');
  ok(이름.사진, '장면 사진을 고를 수 있는 장 목록에 든다 (jgphIds)');
  ok(이름.꼬리, '법정 꼬리글이 찍힌다 (v_foot20)');

  console.log('[5] 차례 — s16 → s19 → s20');
  const 차례 = await p.evaluate(() => [...document.querySelectorAll('.sheet')].map(s => s.id));
  const i16 = 차례.indexOf('s16'), i19 = 차례.indexOf('s19'), i20 = 차례.indexOf('s20');
  ok(i19 === i16 + 1, 's19(가족 점검)가 s16(간병인) 바로 뒤 — 「다음 장에 적어 주시면」 이 참이다');
  ok(i20 === i19 + 1, 's20(가족간병)이 s19 바로 뒤 — 「앞 장 표에」 가 참이다');

  console.log('[7] 말투 — 사람이 쓴 편지처럼');
  {
    await p.emulateMedia({ media: 'screen' });
    const r7 = await p.evaluate(() => {
      const 첫줄 = [...document.querySelectorAll('#view-print .sheet:not(.off) .sh-lead')].map(e => e.innerText.trim());
      /* 「~세요」 는 시키는 말이라 세지 않습니다 — 「~해요 · ~돼요 · ~어요」 처럼 말을 거는 끝만 */
      const 요 = 첫줄.filter(t => /(?<!세)요[.?!]/.test(t)).length;
      const 물음 = [...document.querySelectorAll('#view-print .sheet:not(.off)')]
        .map(s => (s.querySelector('.sh-lead,.lt-body') || {}).innerText || '').filter(t => /\?/.test(t)).length;
      const 글 = [...document.querySelectorAll('#view-print .sheet:not(.off)')].map(s => s.innerText).join('\n');
      const 끊김 = (글.match(/먼저 저에게 전화\.|카카오톡으로\.|하실 일은 이 세 가지가 전부/g) || []);
      const ps = document.querySelector('#s6 .lt-ps');
      const 손 = ps ? /Nanum Pen/.test(getComputedStyle(ps).fontFamily) && ps.innerText.trim().length > 4 : false;
      return { 첫줄수: 첫줄.length, 요, 물음, 끊김, 손 };
    });
    ok(r7.첫줄수 >= 8 && r7.요 * 2 > r7.첫줄수, '장 첫 줄 ' + r7.첫줄수 + '개 중 「~요」 로 말을 거는 것 ' + r7.요 + '개 (절반 넘게)');
    ok(r7.물음 >= 3, '고객께 묻는 말(?)로 여는 장 ' + r7.물음 + '개 (셋 넘게)');
    ok(r7.끊김.length === 0, '끊긴 지시문투 ' + r7.끊김.length + (r7.끊김.length ? ' ← ' + r7.끊김.join(', ') : ''));
    ok(r7.손, '편지 장(s6)에 손글씨 한 줄이 선다');
    await p.emulateMedia({ media: 'print' });
  }

  console.log('[6] 폰 화면 — 장이 화면 안에 · 위 띠가 한 줄');
  {
    const q = await br.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    q.on('pageerror', e => 터짐.push('폰: ' + String(e).slice(0, 140)));
    await q.route('**://**', r => (/^http:\/\/127\.0\.0\.1:/.test(r.request().url()) ? r.continue() : r.abort()));
    await q.goto('http://127.0.0.1:' + PORT + '/' + encodeURI('증권전달/index.html'), { waitUntil: 'load' });
    await q.waitForTimeout(700);
    await q.evaluate(() => showView('view-print'));
    await q.waitForTimeout(200);
    const r6 = await q.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const 밖 = [...document.querySelectorAll('#view-print .sheet:not(.off)')]
        .filter(s => { const b = s.getBoundingClientRect(); return b.right > vw + 1 || b.left < -1; }).map(s => s.id);
      const 꺾임 = [...document.querySelectorAll('.topnav button')]
        /* 단추 높이는 52px 로 묶여 있어 꺾여도 키가 안 큽니다 — <b>글자 줄 수</b>로 잽니다 */
        .filter(b => { if (!b.offsetParent) return false; const g = document.createRange(); g.selectNodeContents(b);
          return new Set([...g.getClientRects()].map(x => Math.round(x.top))).size > 1; }).map(b => b.textContent.trim());
      return { vw, 밖, 꺾임, 문서폭: document.documentElement.scrollWidth };
    });
    ok(r6.밖.length === 0, '폰 화면 밖으로 잘린 장 ' + r6.밖.length + (r6.밖.length ? ' ← ' + r6.밖.slice(0, 4).join(', ') : ''));
    ok(r6.문서폭 <= r6.vw + 1, '폰에서 옆으로 밀리는 폭 없음 (문서 ' + r6.문서폭 + ' / 화면 ' + r6.vw + ')');
    ok(r6.꺾임.length === 0, '위 띠 단추가 세로로 꺾인 것 ' + r6.꺾임.length + (r6.꺾임.length ? ' ← ' + r6.꺾임.join(', ') : ''));
    /* 폰에서 맞춘 줄임이 종이에는 안 따라간다 — 인쇄 꼴에서 장은 다시 A4 그대로 */
    await q.emulateMedia({ media: 'print' });
    const 폭 = await q.evaluate(() => Math.round(document.querySelector('#s16').getBoundingClientRect().width));
    ok(폭 >= 790 && 폭 <= 798, '폰에서 눌러도 종이는 A4 폭 그대로 (' + 폭 + 'px)');
    await q.close();
  }

  console.log('[끝] 조용한가');
  ok(터짐.length === 0, '터진 자리 ' + 터짐.length + (터짐.length ? ' ← ' + 터짐[0] : ''));

  await br.close(); srv.close();
  console.log('──────────────────────────────');
  if (실패) { console.log('✗ ' + 실패 + '가지 빨간불'); process.exit(1); }
  console.log('증권전달 인쇄 점검 통과 — 종이가 화면 그대로, 가족간병 장까지 섭니다.');
})();

/* ✅ check-follow2 — 「따라만 가면 고객 한 명 한 명 제대로 관리되나」 (판 X1087 → X1102 · 번호 겹쳐 밀림)
 *
 * 사장님 말씀 (2026-12-20) 「따라만 가면 고객 한명 한명 제대로 관리 되도록해」
 *
 * ⚠ 이 자가 왜 또 있나 — check-follow1 은 cmTouchAdd(...) 를 <b>직접 불러</b> 재었습니다.
 *   그래서 「적으면 600클럽이 오른다」 는 초록이었는데, <b>화면에서 누르는 길이 끊겨</b> 있었습니다.
 *   실제로 눌러 보니 따라가기가 <b>첫 분에서 멈췄습니다</b>. 이 자는 함수를 안 부릅니다 —
 *   <b>화면이 주는 단추만</b> 누르고, 화면에 찍힌 글자만 읽습니다 (CLAUDE.md 8번).
 *
 * 재는 것 — 여덟 분을 「따라만」 가서
 *   ① 여덟 분이 다 넘어가나 (「✅ 이분 끝」 이 죽은 단추가 아닌가)
 *   ② 「오늘 볼 분 N분」 이 줄지 않나 (챙긴 분이 사라지지 않나)
 *   ③ 번호가 1 → 8 로 차나
 *   ④ 600클럽 점수가 1 → 8 로 <b>저절로</b> 오르나 (손으로 다시 안 그려도)
 *   ⑤ 창에 「오늘 이분께 무엇을 하나」 한 줄이 서나
 *   ⑥ 다 돌면 「다 보셨습니다」 라고 하나
 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' };

/* 옛이야기 이름만 — 실제 고객 이름 금지 (CLAUDE.md 3번) */
const NM = ['홍길동', '홍길순', '임꺽정', '변학도', '심청', '춘향', '방자', '향단'];

const SEED = (NM) => {
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x => x.remove());
  ['osLoadProfile', 'osProfileApply', 'osShowLoginGate', 'arLoad', 'chkLoad'].forEach(k => { window[k] = function () {}; });
  window.osLoadClients = function () {}; window.setupDone = () => true; window.setupCanRun = () => true; window.setupShow = () => false;
  window.osTabAllowed = () => true; window.cmLoadAll = function (cb) { if (cb) cb(); }; window.toast = function () {};
  localStorage.setItem('apex_home_v2', '1');
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', user_id: 'me', name: '홍판서', role: 'owner', user_role: 'owner', team: 'A', active: true };
  /* 서버는 한 번도 안 부릅니다 — 사장님 진짜 서버를 점검이 읽지 않습니다 */
  window.osClient = function () {
    const mk = function (t) {
      const a = {};
      ['select', 'eq', 'order', 'limit', 'in', 'is', 'neq', 'not', 'gte', 'lte', 'single', 'range', 'or', 'filter'].forEach(k => { a[k] = function () { return a; }; });
      ['insert', 'upsert', 'update', 'delete'].forEach(k => { a[k] = function () { return a; }; });
      a.then = function (f, g) { return Promise.resolve({ data: [], error: null }).then(f, g); };
      return a;
    };
    return { from: t => mk(t), rpc: () => Promise.resolve({ data: null, error: null }), storage: { from: () => ({ upload: () => Promise.resolve({}), remove: () => Promise.resolve({}) }) } };
  };
  CM.loaded = true; OSC.loaded = true; OSC.busy = false; OSC.err = '';
  OSC.list = NM.map((n, i) => ({ id: 'c' + (i + 1), advisor_id: 'me', name_masked: n[0] + '*' + n[n.length - 1], phone: '010-1111-' + (1000 + i), consent_status: 'none', created_at: '2026-09-0' + ((i % 9) + 1) }));
  try { OSC.list.forEach((r, i) => cmRealSet(r.id, NM[i])); cmRecentAdd(OSC.list[0]); } catch (e) {}
  AR.loaded = true; AR.calls = []; AR.db = []; AR.cliRows = [];
  go('home');
};

const out = [];
const ok = (name, pass, info) => { out.push({ name: name, pass: !!pass, info: info === undefined ? '' : String(info) }); };

(async () => {
  const srv = http.createServer((rq, rs) => {
    const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
    const f = path.join(ROOT, p);
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
    rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' });
    fs.createReadStream(f).pipe(rs);
  });
  await new Promise(r => srv.listen(0, r));
  const port = srv.address().port;

  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1200 } });
  /* 바깥은 한 번도 안 나갑니다 */
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + port) >= 0 ? r.continue() : r.abort());
  const pg = await ctx.newPage();
  const errs = [];
  pg.on('pageerror', e => errs.push(String(e).slice(0, 120)));

  try {
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForTimeout(2500);
    await pg.evaluate(SEED, NM);
    await pg.waitForTimeout(2500);

    /* 첫 분을 엽니다 — 오늘 카드 이름을 누르는 것과 같은 길 */
    await pg.evaluate(() => { try { cusGo({ cli: 'c1' }); } catch (e) {} });
    await pg.waitForTimeout(1800);

    /* 화면에 찍힌 것만 읽습니다 */
    const look = () => pg.evaluate((WHO) => {
      const ov = document.getElementById('cusOver');
      if (!ov) return { no: 1 };
      const all = (ov.innerText || '').replace(/\s+/g, ' ');
      const hv = ((document.querySelector('.hv2') || {}).innerText || '').replace(/\s+/g, ' ');
      const T = s => { const e = ov.querySelector(s); return e ? (e.innerText || '').replace(/\s+/g, ' ').trim() : ''; };
      const btn = [...ov.querySelectorAll('button,a')].map(x => (x.innerText || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
      const bar = ((document.querySelector('#cusQ .cusq-n') || {}).innerText || '').replace(/\s+/g, ' ').trim();
      return {
        할일: T('#cusQT') || T('#cusTodo'),
        띠: bar,
        전체: (bar.match(/(\d+)분 중/) || [])[1] || '',
        번째: (bar.match(/중 (\d+)번째/) || [])[1] || '',
        점수: (hv.match(/(\d+) \/ 30P/) || [])[1] || '',
        끝단추: btn.find(t => /이분 끝/.test(t)) || '',
        기록칸: /기록 한 칸/.test(all),
        /* ★ 「지금 누구인가」 는 <b>창에 실제로 보이는 이름 글자</b>로 읽습니다 (8번).
           처음엔 「○○ 님」 꼴을 정규식으로 집었는데 창에 있던 <b>「부모님」</b> 을 이름으로 집었습니다 —
           자가 틀린 것이지 앱이 틀린 것이 아니었습니다. 클래스 이름(.cov-nm)을 걸개로 삼지 않으려고
           견본 여덟 이름 중 <b>창 머리에 보이는 것</b>을 찾습니다. 아래 띠(「다음 분 ○○」)는 뺍니다. */
        누구: (function () {
          var bar = document.getElementById('cusQ');
          var t = ov.innerText || '';
          if (bar && bar.innerText) t = t.split(bar.innerText).join(' ');
          t = t.replace(/\s+/g, ' ').slice(0, 160);
          for (var j = 0; j < WHO.length; j++) if (t.indexOf(WHO[j]) >= 0) return WHO[j];
          return '';
        })()
      };
    }, NM);

    /* 따라만 갑니다 — 화면이 주는 단추만 누릅니다. 함수는 한 번도 안 부릅니다. */
    const follow = () => pg.evaluate(() => {
      const ov = document.getElementById('cusOver');
      if (!ov) return 0;
      const res = [...ov.querySelectorAll('button')].find(x => /통화됐어요/.test(x.innerText));
      if (!res) return 0;
      res.click();
      const sv = [...ov.querySelectorAll('button')].find(x => /^남기기/.test((x.innerText || '').trim()));
      if (!sv) return 0;
      sv.click();
      return 1;
    });
    const fin = () => pg.evaluate(() => {
      const x = [...document.querySelectorAll('#cusQ button')].find(e => /이분 끝/.test(e.innerText));
      if (!x) return 0;
      x.click();
      return 1;
    });

    const rows = [];
    let stopped = '';
    for (let i = 0; i < NM.length; i++) {
      const a = await look();
      if (a.no) { stopped = (i + 1) + '번째에서 창이 사라짐'; break; }
      if (!a.기록칸) { stopped = (i + 1) + '번째에 「기록 한 칸」 이 없음'; break; }
      const f = await follow();
      await pg.waitForTimeout(1500);
      const after = await look();
      rows.push({ i: i + 1, 누구: a.누구, 할일: a.할일, 남김: f, 전체: after.전체, 번째: after.번째, 점수: after.점수, 끝단추: after.끝단추 });
      if (i < NM.length - 1) {
        if (!await fin()) { stopped = (i + 1) + '번째에 「이분 끝」 단추가 없음'; break; }
        await pg.waitForTimeout(1700);
      }
    }
    const last = await pg.evaluate(() => {
      const x = [...document.querySelectorAll('#cusQ button')].find(e => /이분 끝/.test(e.innerText));
      if (x) x.click();
      return 1;
    });
    await pg.waitForTimeout(1700);
    const end = await pg.evaluate(() => ({
      띠: ((document.querySelector('#cusQ') || {}).innerText || '').replace(/\s+/g, ' ').trim().slice(0, 60),
      점수: ((((document.querySelector('.hv2') || {}).innerText || '').replace(/\s+/g, ' ').match(/(\d+) \/ 30P/)) || [])[1] || ''
    }));

    /* ───────── 재기 ───────── */

    /* ① 여덟 분이 다 넘어가나 — 「✅ 이분 끝」 이 죽은 단추가 아닌가 */
    const who = rows.map(r => r.누구);
    ok('① 여덟 분을 따라만 가서 여덟 분이 다 나옴 (죽은 단추 아님)',
      !stopped && rows.length === NM.length && new Set(who).size === NM.length,
      stopped || (rows.length + '분 · 서로 다른 분 ' + new Set(who).size + ' · ' + who.join('→')));

    /* ①b 띠가 「다음 분 ○○」 이라고 <b>약속한 그 분</b>이 정말 오나 — 화면이 거짓말하지 않나 (1번) */
    var promised = 0, kept = 0;
    for (var j = 0; j < rows.length - 1; j++) {
      var m = String(rows[j].끝단추 || '').match(/다음 분\s+(\S+)/);
      if (!m) continue;
      promised++;
      if (rows[j + 1].누구 && m[1].indexOf(rows[j + 1].누구) === 0) kept++;
    }
    ok('①b 띠가 「다음 분 ○○」 이라 약속한 그 분이 정말 옴',
      promised === NM.length - 1 && kept === promised,
      '약속 ' + promised + '번 · 지킴 ' + kept + '번');

    /* ② 「오늘 볼 분 N분」 이 줄지 않나 — 챙긴 분이 사라지지 않나 */
    const tots = rows.map(r => r.전체).filter(Boolean);
    ok('② 챙긴 분이 사라지지 않음 — 「오늘 볼 분 N분」 이 끝까지 그대로',
      tots.length === NM.length && tots.every(t => t === String(NM.length)),
      '전체 수: ' + tots.join(' '));

    /* ③ 번호가 1 → 8 로 차나 */
    const nth = rows.map(r => +r.번째 || 0);
    ok('③ 「몇 번째」 가 1 → ' + NM.length + ' 로 참',
      nth.length === NM.length && nth.every((v, j) => v === j + 1),
      '번째: ' + nth.join(' '));

    /* ④ 600클럽 점수가 저절로 오르나 — 손으로 다시 안 그려도 */
    const ps = rows.map(r => +r.점수 || 0);
    ok('④ 적을 때마다 600클럽 점수가 <b>저절로</b> 오름 (다시 그리기 없이)',
      ps.length === NM.length && ps.every((v, j) => v === j + 1),
      '점수: ' + ps.join(' '));

    /* ⑤ 「오늘 이분께 무엇을 하나」 한 줄이 서나 */
    const todo = rows.filter(r => r.할일 && r.할일.length > 6);
    ok('⑤ 창에 「오늘 이분께 무엇을 하나」 한 줄이 여덟 분 모두 섬',
      todo.length === NM.length,
      todo.length + '/' + NM.length + ' · 첫 줄: ' + ((rows[0] || {}).할일 || '(없음)').slice(0, 44));

    /* ⑥ 다 돌면 「다 보셨습니다」 */
    ok('⑥ 다 돌면 「다 보셨습니다」 라고 함',
      /다 보셨습니다/.test(end.띠), end.띠);

    /* ⑦ 끝난 뒤에도 점수가 여덟 분치 그대로 */
    ok('⑦ 다 돌고 나서도 점수가 ' + NM.length + ' 그대로',
      String(end.점수) === String(NM.length), '끝 점수 ' + end.점수);

    /* ───── 둘째 바퀴 — 「다음엔 언제?」 창의 「정하기 · 다음 분 →」 길 ─────
       ⚠ 사장님은 적고 나면 <b>눈앞을 덮은 그 창</b>의 단추를 누르십니다. 위 바퀴는 그 창을 지나쳐
         뒤의 띠를 눌렀습니다 — 그래서 이 길이 끊긴 것을 한동안 못 봤습니다.
         재어 보니 「다음 분 →」 이라 적힌 단추를 눌러도 <b>홍길동 자리에 홍길동</b> 그대로였습니다.
       ★ 안 재는 길은 또 끊깁니다 (8번). */
    /* ★ 첫 바퀴의 끝 표시(localStorage)를 물려받으면 둘째 바퀴에 챙길 분이 없습니다 — 비우고 새로 엽니다 */
    await pg.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
    await pg.goto('http://127.0.0.1:' + port + '/app/index.html', { waitUntil: 'domcontentloaded' });
    await pg.waitForFunction(() => typeof window.OS !== 'undefined' && typeof window.go === 'function', { timeout: 120000 });
    await pg.waitForTimeout(2500);
    await pg.evaluate(SEED, NM);
    await pg.waitForTimeout(2500);
    await pg.evaluate(() => { try { cusGo({ cli: 'c1' }); } catch (e) {} });
    await pg.waitForTimeout(1800);

    const w2 = [];
    let dlgSeen = 0, dlgSaid = 0; const lab = [];
    for (let i = 0; i < NM.length; i++) {
      const a = await look();
      if (a.no) break;
      await pg.evaluate(() => {
        const ov = document.getElementById('cusOver');
        if (!ov) return;
        const r = [...ov.querySelectorAll('button')].find(x => /통화됐어요/.test(x.innerText));
        if (r) r.click();
        const sv = [...ov.querySelectorAll('button')].find(x => /^남기기/.test((x.innerText || '').trim()));
        if (sv) sv.click();
      });
      await pg.waitForTimeout(1500);
      const d = await pg.evaluate(() => {
        const vis = [...document.querySelectorAll('button')].filter(x => x.offsetParent);
        /* ★ 마지막 분은 「· 오늘 끝 🎉」 이므로 <b>「로 정하기」</b> 로 찾습니다 — 글자가 아니라
           「그 단추를 누르면 따라가기가 이어지나」 를 재는 자입니다 (8번). 글자 자체는 ⑫ 가 봅니다. */
        const nx = vis.find(x => /로 정하기/.test(x.innerText || ''));
        const seen = /다음엔 언제/.test(document.body.innerText || '');
        const any = vis.find(x => /로 정하기/.test(x.innerText || ''));
        const label = any ? (any.innerText || '').replace(/\s+/g, ' ').trim() : '';
        if (!nx) return { seen: seen, said: 0, label: label };
        nx.click();
        return { seen: seen, said: 1, label: label };
      });
      if (d.seen) dlgSeen++;
      if (d.said) dlgSaid++;
      if (d.label) lab.push(d.label);
      await pg.waitForTimeout(1800);
      const b2 = await look();
      w2.push({ 전: a.누구, 후: b2.no ? '' : b2.누구, 번째: b2.no ? '' : b2.번째 });
      if (i < NM.length - 1 && (b2.no || b2.누구 === a.누구)) break;
    }
    const moved = w2.filter((r, j) => j < NM.length - 1 && r.후 && r.후 !== r.전).length;

    ok('⑨ 적으면 「다음엔 언제?」 창이 뜸',
      dlgSeen === NM.length, dlgSeen + '/' + NM.length + '번 떴습니다');

    ok('⑩ 그 창의 단추가 <b>정말 다음 분으로</b> 감 (화면이 한 말이 거짓이 아님)',
      dlgSaid === NM.length && moved === NM.length - 1,
      '단추 ' + dlgSaid + '번 · 넘어감 ' + moved + '/' + (NM.length - 1) + ' · ' + w2.map(r => r.전 + '→' + (r.후 || '?')).join(' '));

    ok('⑪ 그 길로만 가도 여덟 분이 다 나옴',
      w2.length === NM.length && new Set(w2.map(r => r.전)).size === NM.length,
      w2.map(r => r.전).join('→'));

    /* ⑫ 마지막 분이면 「다음 분 →」 이라 적지 않는다 — 없는 다음을 있다고 하지 않습니다 (1번) */
    const midOk = lab.slice(0, NM.length - 1).every(t => /다음 분 →/.test(t));
    const endLab = lab[NM.length - 1] || '';
    ok('⑫ 마지막 분에서는 「다음 분 →」 이라 적지 않음 (없는 다음을 있다 하지 않음)',
      midOk && !!endLab && !/다음 분 →/.test(endLab),
      '앞 ' + (NM.length - 1) + '장 다음분 ' + (midOk ? 'O' : 'X') + ' · 마지막 「' + endLab + '」');

    /* ⑧ 터진 데 없음 */
    const bad = errs.filter(e => !/ERR_FAILED|ERR_ABORTED|ERR_BLOCKED|Failed to fetch|NetworkError/.test(e));
    ok('⑧ 따라가는 동안 터진 데 없음', bad.length === 0, bad.slice(0, 2).join(' | '));
  } catch (e) {
    ok('⛔ 재다가 터졌습니다', false, String(e).slice(0, 200));
  }

  await b.close();
  srv.close();

  const nope = out.filter(x => !x.pass);
  out.forEach(x => console.log((x.pass ? '  ✓ ' : '  ✗ ') + x.name + (x.pass ? (x.info ? '  — ' + x.info : '') : '  ← ' + x.info)));
  console.log(nope.length ? '\ncheck-follow2: ' + nope.length + '개 틀림' : '\ncheck-follow2: ' + out.length + '개 다 맞음');
  process.exit(nope.length ? 1 : 0);
})();

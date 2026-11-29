/* 🔬 <b>본체(메인세션)를 재어 본다</b> — 길잡이 · 점검 아님

   사장님 말씀 (2026-11-29) —
     「자 그럼 <b>다른 세션에서 계속 메인세션을 분석</b>할 수 있도록 만들어」

   ★ <b>「메인세션」 은 본체 앱(app/index.html) 입니다</b> — 사장님이 X134 · X161 ·
     X180 · X209 에서 쓰신 뜻 그대로(계산기·덱이 아니라 본체).

   ── 왜 만들었나 ─────────────────────────────────────────────────────
   2026-11-29 에 구독 5,000명 시뮬레이션(판 X601 · docs/구독_5000명_시뮬레이션.md)을
   쓰면서 본체를 열 몇 가지로 재었습니다. 그런데 <b>재는 데 쓴 것이 전부 그 세션의
   임시 파일</b>이라 세션이 끝나면 사라졌습니다 — 다음 세션은 처음부터 다시 만들어야
   했습니다. <b>그래서 남는 자로 옮겼습니다.</b>

   ── 쓰는 법 ─────────────────────────────────────────────────────────
     node scripts/scan.js              전부 재고 보여 줍니다 (브라우저 · 2~3분)
     node scripts/scan.js --fast       브라우저 없는 것만 (몇 초)
     node scripts/scan.js --save       재고 docs/본체눈금.tsv 에 한 줄 보탭니다
     node scripts/scan.js --live       라이브 전송량 + <b>결제 열쇠가 꽂혔나</b> (바깥을 <b>두 번</b>)

   ── 이 자가 재는 것 ─────────────────────────────────────────────────
     ① 받는 양    — 날것 · 눌러서(gzip) · 최근 7일 판 수(판마다 다시 받습니다)
     ② 넓이       — 메뉴에 선 화면 수 · HTML 화면 파일 수
     ③ 서버       — 한 번 열 때 표를 몇 번 · 몇 가지 · 가만히 두면 몇 번
     ④ 첫 화면    — 로그인 전에 보이는 누를 것 · 길이
     ⑤ 오늘 화면  — 길이 · 누를 것 · 15px 아래 글자 · 🗜 짧게 · 🔎 크게 를 켰을 때
     ⑥ 돈         — 요금제 화면 · 플랜 · 빌링 서버 함수 · 크론 · 열쇠가 코드에 샜나
     ⑦ 대장       — 말씀 몇 가지 · 됨 · 반만 · 안됨 · 보류 · 점검 몇 가지

   ── 지키는 규칙 ─────────────────────────────────────────────────────
   ★ <b>점검이 아닙니다</b> — checks.tsv 에 넣지 않습니다. 이 수는 <b>바뀌는 것이
     정상</b>이라 빨간불을 켜면 헛것을 잡는 자가 됩니다 (CLAUDE.md 8번).
     길이·글씨는 check-phonefit, 되풀이 부름은 check-egress, 결제는 check-nopay 가
     이미 빨간불을 켭니다 — 여기서 또 세지 않습니다 (5번).
   ★ <b>사장님 진짜 서버를 안 부릅니다</b> — 가짜 client 로 「몇 번 부르려 했나」 만
     셉니다. <code>--live</code> 를 주실 때만 라이브를 <b>두 번</b> 부릅니다(전송량 · 결제 열쇠).
     ⛔ 둘 다 <b>읽기만</b> 합니다 — charge-due 는 절대 안 부릅니다(진짜 결제가 납니다).
   ★ <b>모르는 것은 모른다고 적습니다</b> (1번) — 재다 실패하면 그 칸은 「?」 입니다.

   ── 아직 못 재는 것 (다음 세션이 이어서 할 자리) ──────────────────────
   ⚠ <b>바이트</b>. 지금 재는 것은 「표를 몇 번 읽나」 이지 <b>「몇 바이트 받나」</b> 가
     아닙니다. 구독 요금을 셈하려면 바이트가 있어야 합니다 —
     check-egress 머리글의 식 그대로 <b>한 번에 몇 바이트 × 하루 몇 번 × 몇 사람</b>.
     가짜 client 가 빈 배열을 돌려주므로 여기서는 잴 수 없고, <b>진짜 줄을 흉내 낸
     답을 돌려주도록</b> 고쳐야 잽니다. 그것이 다음 한 걸음입니다.                */
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib'), cp = require('child_process');
const ROOT = process.cwd();
const ARG = process.argv.slice(2);
const FAST = ARG.indexOf('--fast') >= 0, SAVE = ARG.indexOf('--save') >= 0, LIVE = ARG.indexOf('--live') >= 0;
const PORT = 9415, HIST = path.join(ROOT, 'docs/본체눈금.tsv');
const LIVE_URL = 'https://apex-os-yunpro.netlify.app/app/index.html';

const 읽기 = (f) => { try { return fs.readFileSync(path.join(ROOT, f), 'utf8'); } catch (e) { return ''; } };
const 쉘 = (c) => { try { return String(cp.execSync(c, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] })).trim(); } catch (e) { return ''; } };
const KB = (n) => Math.round(n / 1024);
const R = {};                                   /* 잰 것이 모이는 곳 */
const 칸 = (k, v) => { R[k] = v; };

/* ── ① 받는 양 ─────────────────────────────────────────────────── */
function 받는양() {
  const b = (() => { try { return fs.readFileSync(path.join(ROOT, 'app/index.html')); } catch (e) { return null; } })();
  칸('날것KB', b ? KB(b.length) : '?');
  칸('눌러서KB', b ? KB(zlib.gzipSync(b).length) : '?');
  const n = 쉘('git log --oneline --since="7 days ago" origin/main 2>/dev/null | wc -l');
  칸('판7일', n ? +n : '?');
}
/* ── ② 넓이 ────────────────────────────────────────────────────── */
function 넓이() {
  const t = (읽기('app/index.html').match(/var TABS=\[[\s\S]*?\n\];/) || [''])[0];
  칸('화면수', t ? new Set((t.match(/id:\s*'([^']+)'/g) || [])).size : '?');
  const h = 쉘('ls app/*.html app/상담자료/*.html 2>/dev/null | wc -l');
  칸('HTML파일', h ? +h : '?');
  const ix = 읽기('app/index.html');
  칸('서버표자리', (ix.match(/\.from\('/g) || []).length);
  칸('되풀이', (ix.match(/setInterval\(/g) || []).length);
  const fn = 쉘('ls netlify/functions/*.js 2>/dev/null | wc -l');
  칸('서버함수', fn ? +fn : '?');
}
/* ── ⑥ 돈 ──────────────────────────────────────────────────────────
   ⚠ <b>제가 여기서 크게 틀렸습니다 (2026-11-29).</b> 처음에는 <code>check-nopay</code> 가
     「결제가 없다」 고 초록이길래 <b>「본체에 돈 받을 길이 0」 이라고 사장님께 말씀드렸습니다.</b>
     그런데 그 자가 보는 것은 <code>app/saju-mbti.html</code> · <code>site-me</code> ·
     <code>site-saju</code> <b>세 파일뿐</b>입니다. 본체에는 요금제 화면 · 플랜 셋 ·
     토스 빌링 서버 함수 둘이 <b>이미 다 들어 있습니다.</b>
   ★ 배운 것 — <b>자의 초록을 그 자의 테두리 밖까지 끌어다 쓰지 않습니다.</b>
     「무엇을 보는 자인가」 를 먼저 읽습니다 (CLAUDE.md 8번).
   ★ 그래서 여기서는 남의 자의 답이 아니라 <b>본체를 직접</b> 봅니다.             */
function 돈() {
  const ix = 읽기('app/index.html');
  const s = ix.replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '');
  const plans = (ix.match(/var TOSS_PLANS=\[[\s\S]*?\n\];/) || [''])[0];
  칸('요금제화면', /id:'pricing'/.test(ix) ? '있음' : '없음');
  칸('플랜', (plans.match(/\{id:'/g) || []).length);
  칸('값', (plans.match(/month:(\d+)/g) || []).map(x => Math.round(+x.slice(6) / 1000) + '천').join('/') || '?');
  칸('빌링서버함수', ['toss-billing.js', 'toss-confirm.js'].filter(f => fs.existsSync(path.join(ROOT, 'netlify/functions', f))).length);
  /* ⚠ 2026-11-29 — 여기서도 제가 <b>헛것을 잡았습니다</b>. 처음에 netlify.toml 의
       <code>schedule = "0 21 28-31..."</code> 을 보았는데 그것은 <b>invest-monthly</b> 이고
       자동결제가 아닙니다. 「있음」 이라고 적힌 그 줄은 <b>거짓</b>이었습니다.
       자동결제 크론은 <b>GitHub Actions</b> 에 있습니다. 이름이 아니라 <b>charge-due 를
       부르는가</b> 로 봅니다 — 파일 이름이 바뀌어도 안 틀립니다. */
  const cron = 읽기('.github/workflows/billing-cron.yml');
  칸('자동결제크론', (/charge-due/.test(cron) && /cron: *"/.test(cron))
    ? ('있음 ' + ((cron.match(/cron: *"([^"]+)"/) || [])[1] || '')) : '없음');
  /* ★ 열쇠는 <b>코드에 없어야 정상</b>입니다 (CLAUDE.md 10번) — 있으면 그것이 사고입니다.
     ⚠ 처음에 <code>/live_ck_|test_sk_/</code> 로만 보았더니 <b>헛것을 잡았습니다</b> —
       화면에 「test_ck_… 또는 live_ck_…」 라고 <b>모양을 적어 둔 안내 글</b>을 열쇠로
       읽었습니다. 헛것을 잡는 자는 안 잡는 자보다 나쁩니다 (8번). 그래서 <b>뒤에 진짜
       글자가 열두 자 넘게 붙은 것</b>만 봅니다. */
  const 열쇠꼴 = /(live|test)_(ck|sk)_[A-Za-z0-9]{12,}/;
  칸('열쇠가코드에', 열쇠꼴.test(s) ? '⚠ 있음 — 당장 빼십시오' : '없음(정상)');
  칸('돈받을준비', (/id:'pricing'/.test(ix) && (plans.match(/\{id:'/g) || []).length >= 1) ? '코드 ✓ · 토스 계약·열쇠 2개 남음' : '?');
}
/* ── ⑦ 대장 ────────────────────────────────────────────────────── */
function 대장() {
  /* ⚠ 처음에 <code>.slice(1)</code> 로 머리글만 빼고 셌더니 <b>601</b> 이 나왔습니다 —
     audit 은 598 입니다. 대장 맨 위에 설명 줄이 더 있어서였습니다. 번호가 붙은 줄만 셉니다. */
  const rows = 읽기('docs/말씀대장.tsv').split('\n').filter(Boolean)
    .map(l => l.split('\t')).filter(r => /^[A-Z]*[0-9]+$/.test((r[0] || '').trim()));
  const c = (s) => rows.filter(r => (r[4] || '').trim() === s).length;
  칸('말씀', rows.length); 칸('됨', c('됨')); 칸('반만', c('반만')); 칸('안됨', c('안됨')); 칸('보류', c('보류'));
  칸('점검', 읽기('scripts/checks.tsv').split('\n').filter(l => /\tnode |\tpython/.test(l)).length);
  const b = (읽기('app/index.html').match(/var APP_BUILD='([^']*)'/) || [])[1] || '?';
  칸('판', b);
}
/* ── ③④⑤ 브라우저가 있어야 재는 것 ──────────────────────────────── */
async function 브라우저() {
  const { chromium } = require('playwright');
  const http = require('http'), url = require('url');
  const MIME = { '.html': 'text/html;charset=utf-8', '.js': 'text/javascript;charset=utf-8',
    '.css': 'text/css;charset=utf-8', '.json': 'application/json;charset=utf-8', '.svg': 'image/svg+xml',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
  const srv = http.createServer((rq, rs) => {
    const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
    let f = path.join(ROOT, p);
    if (!fs.existsSync(f)) { const g = path.join(ROOT, 'app', p); if (fs.existsSync(g)) f = g; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { rs.writeHead(404); rs.end('no'); return; }
    rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(rs);
  });
  await new Promise((r) => srv.listen(PORT, r));
  const br = await chromium.launch({ args: ['--no-sandbox'] });

  /* 가짜 supabase — 「몇 번 부르려 했나」 만 셉니다 (사장님 서버는 안 부릅니다) */
  const STUB = () => {
    window.__SB = { from: {}, rpc: {} };
    const chain = () => { const o = {};
      ['select','eq','neq','in','is','gt','gte','lt','lte','order','limit','range','single','maybeSingle',
       'or','not','filter','match','ilike','contains','overlaps','csv','insert','update','upsert','delete',
       'returns','abortSignal','throwOnError'].forEach(k => o[k] = function () { return o; });
      o.then = (res) => Promise.resolve({ data: [], error: null }).then(res);
      o.catch = () => o; return o; };
    window.supabase = { createClient: () => ({
      from: (t) => { window.__SB.from[t] = (window.__SB.from[t] || 0) + 1; return chain(); },
      rpc: (n) => { window.__SB.rpc[n] = (window.__SB.rpc[n] || 0) + 1; return chain(); },
      auth: { getSession: () => Promise.resolve({ data: { session: { user: { id: 'u1', email: 'a@b.c' } } }, error: null }),
              getUser: () => Promise.resolve({ data: { user: { id: 'u1', email: 'a@b.c' } }, error: null }),
              onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
              signOut: () => Promise.resolve({}) },
      channel: () => ({ on() { return this; }, subscribe() { return this; } }), removeChannel() {} }) };
    window.fetch = () => Promise.reject(new Error('끊음'));
  };
  const 열기 = async (init) => {
    const ctx = await br.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(STUB);
    if (init) await ctx.addInitScript(init);
    await ctx.route('**://**', (r) => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0 ? r.continue() : r.abort());
    const pg = await ctx.newPage();
    await pg.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded', timeout: 60000 });
    return { ctx, pg };
  };
  const 보임 = `((x)=>{const r=x.getBoundingClientRect();const c=getComputedStyle(x);
    return r.width>0&&r.height>0&&c.display!=='none'&&c.visibility!=='hidden';})`;

  /* ③ 서버를 몇 번 · ④ 첫 화면 */
  {
    const { ctx, pg } = await 열기(null);
    await pg.waitForTimeout(9000);
    const A = await pg.evaluate(`(()=>{const o=JSON.parse(JSON.stringify(window.__SB));
      const vv=${보임}; const b=Array.from(document.querySelectorAll('button,a[href],[onclick]')).filter(vv);
      const p=document.getElementById('dynPane')||document.body;
      return {from:o.from, 누를것:b.length, 키:Math.round(p.scrollHeight)};})()`);
    const f = Object.values(A.from); 칸('열때표', f.reduce((a, b) => a + b, 0)); 칸('표종류', f.length);
    칸('첫화면누를것', A.누를것); 칸('첫화면px', A.키);
    await pg.evaluate('window.__SB={from:{},rpc:{}}');
    process.stdout.write('   (가만히 45초 두고 다시 셉니다…)\n');
    await pg.waitForTimeout(45000);
    const B = await pg.evaluate('Object.values(window.__SB.from).reduce((a,b)=>a+b,0)');
    칸('가만히45초', B);
    await ctx.close();
  }
  /* ⑤ 오늘 화면 — check-phonefit 의 씨를 <b>그 파일에서 뽑아</b> 씁니다 (5번) */
  {
    const PF = 읽기('scripts/check-phonefit.js');
    const a0 = PF.indexOf('const SEED'), q0 = PF.indexOf('`', a0), e0 = PF.indexOf('`;', q0 + 1);
    const SEED = (a0 >= 0 && e0 > q0) ? PF.slice(q0 + 1, e0) : '';
    if (!SEED) { 칸('오늘px', '?'); 칸('오늘누를것', '?'); 칸('작은글자', '?'); 칸('짧게px', '?'); 칸('짧게누를것', '?'); 칸('크게작은글자', '?'); }
    else {
      const { ctx, pg } = await 열기(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
      await pg.waitForTimeout(3400);
      const O = await pg.evaluate(`(async (seed)=>{
        (0,eval)(seed);
        const d=(n)=>new Date(Date.now()+n*86400000).toISOString().slice(0,10), td=d(0);
        window.AR=window.AR||{}; AR.loaded=true; AR.busy=false; AR.cliRows=[];
        AR.db=[{id:'p1',who:'u1',name:'홍길동가',region:'순천',src:'일반',stage:'AP',appt:d(-3)+'T10:00',n:1,days:9},
               {id:'p2',who:'u1',name:'홍길동나',region:'순천',src:'일반',stage:'PC',appt:d(-1)+'T14:00',n:1,days:9},
               {id:'p3',who:'u1',name:'홍길동다',region:'순천',src:'일반',stage:'AP',appt:d(1)+'T11:00',n:1,days:9},
               {id:'p4',who:'u1',name:'홍길동라',region:'순천',src:'일반',stage:'계약완료',appt:'',n:1,days:20},
               {id:'p5',who:'u1',name:'홍길동마',region:'순천',src:'일반',stage:'AP',appt:td+'T16:00',n:1,days:2}];
        try{ go('home'); }catch(e){}
        await new Promise(r=>setTimeout(r,2400));
        try{ HOME_V2.paint(); }catch(e){}
        await new Promise(r=>setTimeout(r,1200));
        const vv=${보임};
        const zf=(x)=>{let z=1,n=x;while(n&&n!==document.body){const v=parseFloat(getComputedStyle(n).zoom||'1');if(v&&v!==1)z*=v;n=n.parentElement;}return z;};
        const 재기=()=>{ const root=document.getElementById('hv2'); if(!root) return null;
          const tx=Array.from(root.querySelectorAll('*')).filter(x=>vv(x)&&x.children.length===0&&(x.textContent||'').trim());
          const tp=Array.from(root.querySelectorAll('button,a[href],[onclick]')).filter(vv);
          return { px:Math.round((document.getElementById('dynPane')||{scrollHeight:0}).scrollHeight),
                   누를것:tp.length,
                   작은:tx.filter(x=>parseFloat(getComputedStyle(x).fontSize)*zf(x)<15).length }; };
        const 그냥=재기();
        let 짧게=null, 크게=null;
        try{ const b=document.getElementById('hmShortBtn'); if(b){ b.click(); await new Promise(r=>setTimeout(r,800)); 짧게=재기(); b.click(); await new Promise(r=>setTimeout(r,800)); } }catch(e){}
        try{ const b=Array.from(document.querySelectorAll('#hv2 .top button')).filter(x=>/글씨/.test(x.textContent||''))[0];
             if(b){ b.click(); await new Promise(r=>setTimeout(r,800)); 크게=재기(); b.click(); await new Promise(r=>setTimeout(r,600)); } }catch(e){}
        return { 그냥, 짧게, 크게 };
      })(${JSON.stringify(SEED)})`);
      const g = O.그냥 || {}, s = O.짧게 || {}, k = O.크게 || {};
      칸('오늘px', g.px == null ? '?' : g.px); 칸('오늘누를것', g.누를것 == null ? '?' : g.누를것);
      칸('작은글자', g.작은 == null ? '?' : g.작은);
      칸('짧게px', s.px == null ? '?' : s.px); 칸('짧게누를것', s.누를것 == null ? '?' : s.누를것);
      칸('크게작은글자', k.작은 == null ? '?' : k.작은);
      await ctx.close();
    }
  }
  await br.close(); srv.close();
}
/* ── 라이브 전송량 (--live 일 때만 · 바깥을 한 번) ─────────────────── */
function 라이브() {
  const o = 쉘('curl -s --max-time 60 -o /dev/null -H "Accept-Encoding: gzip, br" -w "%{size_download}" ' + JSON.stringify(LIVE_URL));
  칸('라이브받은KB', o ? KB(+o) : '?');
  결제열쇠();
}
/* ── 결제 열쇠가 <b>실제로</b> 꽂혀 있나 (--live 일 때만) ──────────────
   사장님 말씀 (2026-11-29) 「토스 자동결제 전에 하려고 돈 주고 신청 했는데 확인해줄래」.
   코드가 다 있어도 <b>Netlify 환경변수가 비어 있으면 한 푼도 안 들어옵니다.</b>
   그런데 열쇠는 코드에 없는 것이 정상이라(10번) 저장소만 봐서는 알 수 없습니다.
   ★ 그래서 <b>라이브에 물어봅니다</b> — 그 자리에서 함수가 제 입으로 답합니다 (1번).

   ⛔ <b>charge-due 는 절대 안 부릅니다</b> — 진짜 카드에 돈이 긁힙니다.
   ★ 대신 <code>{"action":"issue"}</code> 를 <b>빈손으로</b> 보냅니다. 함수가 보는 차례가
     ① TOSS_SECRET_KEY 없으면 500 ② SUPABASE_SERVICE_ROLE_KEY 없으면 500
     ③ 둘 다 있으면 비로소 400 「필수 값 누락」 이라서, <b>토스를 부르기도 전에 · 표를
     건드리기도 전에</b> 되돌아옵니다. 결제도 안 되고 줄도 안 생깁니다.
   ★ 열쇠 값은 안 받아 적습니다 — <b>꽂혔나 안 꽂혔나</b>만 봅니다. */
function 결제열쇠() {
  /* ⚠ LIVE_URL 은 <b>화면</b> 주소(/app/index.html)입니다 — 뒤에 /api 를 그대로 붙이면
       엉뚱한 곳을 물어 「모름」 이 나옵니다(제가 처음에 그랬습니다). <b>뿌리만</b> 뗍니다. */
  const 뿌리 = (LIVE_URL.match(/^https?:\/\/[^/]+/) || [''])[0];
  const r = 쉘('curl -s --max-time 30 -X POST ' + JSON.stringify(뿌리 + '/api/toss-billing') +
    ' -H "Content-Type: application/json" -d ' + JSON.stringify('{"action":"issue"}'));
  const 답 = String(r || '');
  칸('결제열쇠',
    /필수 값 누락/.test(답) ? '됨 — 열쇠 둘 다 꽂혔습니다'
    : /TOSS_SECRET_KEY/.test(답) ? '안 됨 — Netlify 에 TOSS_SECRET_KEY 가 없습니다'
    : /SUPABASE_SERVICE_ROLE_KEY/.test(답) ? '안 됨 — Netlify 에 SUPABASE_SERVICE_ROLE_KEY 가 없습니다'
    : 답 ? '모름 — 라이브가 딴 말을 합니다' : '모름 — 라이브에 못 닿았습니다');
}

/* ── 적기 ──────────────────────────────────────────────────────── */
const COLS = ['날짜','판','날것KB','눌러서KB','라이브받은KB','판7일','화면수','HTML파일','서버표자리','서버함수','되풀이',
  '열때표','표종류','가만히45초','첫화면누를것','첫화면px','오늘px','오늘누를것','작은글자','짧게px','짧게누를것','크게작은글자',
  '요금제화면','플랜','값','빌링서버함수','자동결제크론','열쇠가코드에','결제열쇠','돈받을준비','점검','말씀','됨','반만','안됨','보류'];

/* ★ 칸이 늘면 <b>줄머리도 한 벌 더</b> 붙습니다 (아래 남기기). 그래서 「마지막 줄에
     맞는 줄머리」 는 <b>맨 위</b>가 아니라 <b>그 줄 바로 앞의 마지막 줄머리</b>입니다.
   ⚠ 2026-11-29 — 처음에 L[0] 만 보았습니다. 칸을 하나 끼우자 지난 줄과 <b>한 칸씩
     밀려</b> 엉뚱한 수를 견주게 됩니다. 어긋난 자리는 조용해서 더 위험합니다 (1번). */
function 줄머리앞(L, i) {
  for (let k = i - 1; k >= 0; k--) if ((L[k].split('\t')[0] || '') === '날짜') return L[k].split('\t');
  return null;
}
function 보이기() {
  const 지난 = (() => { try {
    const L = fs.readFileSync(HIST, 'utf8').split('\n').filter(Boolean);
    if (L.length < 2) return null;
    const h = 줄머리앞(L, L.length - 1); if (!h) return null;
    const v = L[L.length - 1].split('\t'), o = {};
    h.forEach((k, i) => o[k] = v[i]); return o;
  } catch (e) { return null; } })();
  const 줄 = (k, 단위) => {
    const now = R[k] == null ? '?' : R[k];
    let d = '';
    if (지난 && 지난[k] != null && 지난[k] !== '' && 지난[k] !== '?' && now !== '?' && !isNaN(+지난[k]) && !isNaN(+now)) {
      const n = +now - +지난[k];
      if (n) d = '   (' + (n > 0 ? '+' : '') + n + ' · 지난번 ' + 지난[k] + ')';
    }
    console.log('    ' + k.padEnd(14) + String(now).padStart(7) + (단위 || '') + d);
  };
  console.log('\n🔬 본체(메인세션)를 재어 봤습니다 — ' + R.날짜 + ' · 판 ' + R.판);
  if (지난) console.log('   지난번 잰 날 ' + 지난.날짜 + ' (판 ' + 지난.판 + ') 과 견줍니다');
  else console.log('   ⚠ 지난 기록이 없습니다 — 이번이 처음입니다');
  console.log('\n  ① 받는 양 — 판이 바뀌면 모든 기기가 다시 받습니다');
  줄('날것KB', 'KB'); 줄('눌러서KB', 'KB'); if (LIVE) 줄('라이브받은KB', 'KB'); 줄('판7일', '판/7일');
  console.log('\n  ② 넓이 — 40~50대가 마주하는 것');
  줄('화면수', '개'); 줄('HTML파일', '개'); 줄('서버표자리', '곳'); 줄('서버함수', '개'); 줄('되풀이', '곳');
  if (!FAST) {
    console.log('\n  ③ 서버 — 한 번 열 때 / 가만히 둘 때 (가짜 client 로 셈 · 진짜 서버 안 부름)');
    줄('열때표', '번'); 줄('표종류', '가지'); 줄('가만히45초', '번');
    console.log('\n  ④ 첫 화면 — 로그인 전');
    줄('첫화면누를것', '개'); 줄('첫화면px', 'px');
    console.log('\n  ⑤ 오늘 화면 (폰 390px · 고객 5분)');
    줄('오늘px', 'px'); 줄('오늘누를것', '개'); 줄('작은글자', '덩이');
    줄('짧게px', 'px'); 줄('짧게누를것', '개'); 줄('크게작은글자', '덩이');
  }
  console.log('\n  ⑥ 돈 — 구독은 <b>코드가 이미 다 되어 있습니다</b>');
  줄('요금제화면'); 줄('플랜', '개'); 줄('값', '원/월'); 줄('빌링서버함수', '개');
  줄('자동결제크론'); 줄('열쇠가코드에'); if (LIVE) 줄('결제열쇠'); 줄('돈받을준비');
  console.log('\n  ⑦ 대장 · 점검');
  줄('점검', '가지'); 줄('말씀', '가지'); 줄('됨', ''); 줄('반만', ''); 줄('안됨', ''); 줄('보류', '');
  console.log('\n  ⚠ 아직 못 재는 것 — <b>바이트</b>. 「몇 번」 은 재지만 「몇 바이트」 는 못 잽니다.');
  console.log('     가짜 client 가 빈 배열을 돌려주기 때문입니다. 구독 요금을 셈하려면 그것이 있어야 합니다');
  console.log('     (check-egress 머리글의 식 — 한 번에 몇 바이트 × 하루 몇 번 × 몇 사람).');
  console.log('\n  이 수가 무엇을 뜻하는지는 docs/구독_5000명_시뮬레이션.md 를 보십시오.');
  if (!SAVE) console.log('  남기시려면  node scripts/scan.js --save');
}
function 남기기() {
  /* ★ 칸이 늘거나 줄면 <b>줄머리를 한 벌 더</b> 붙입니다 — 옛 줄은 옛 줄머리로 그대로
       읽히고, 새 줄은 새 줄머리로 읽힙니다. 옛 줄을 고쳐 쓰지 않습니다(그것은 역사입니다).
     ⚠ 그냥 붙이면 <b>조용히 한 칸씩 밀립니다</b> — 다음 세션이 엉뚱한 수를 견줍니다. */
  let head = '';
  const 지금머리 = COLS.join('\t');
  if (!fs.existsSync(HIST)) head = 지금머리 + '\n';
  else {
    const L = fs.readFileSync(HIST, 'utf8').split('\n').filter(Boolean);
    const h = L.filter(l => (l.split('\t')[0] || '') === '날짜').pop();
    if (h !== 지금머리) {
      head = 지금머리 + '\n';
      console.log('  · 칸이 바뀌어 줄머리를 한 벌 더 붙였습니다 (옛 줄은 옛 줄머리로 그대로 읽힙니다)');
    }
  }
  const line = COLS.map(k => (R[k] == null ? '' : String(R[k]))).join('\t') + '\n';
  fs.appendFileSync(HIST, head + line, 'utf8');
  console.log('  ✓ docs/본체눈금.tsv 에 한 줄 보탰습니다 (이제 다음 세션이 견줄 수 있습니다)');
}

(async () => {
  칸('날짜', new Date().toISOString().slice(0, 10));
  받는양(); 넓이(); 돈(); 대장();
  if (LIVE) 라이브();
  if (!FAST) { try { await 브라우저(); } catch (e) { console.log('  ⚠ 브라우저로 재다 멈췄습니다 — ' + (e && e.message)); } }
  보이기();
  if (SAVE) 남기기();
})();

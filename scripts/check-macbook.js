/* 🍎 맥북에서도 된다 — 사진(HEIC) · 회사 시상 틀 · 키노트 (판 X1098)

   사장님 말씀 2026-12-21 「근데 이게 맥북에서 안된다. 이것도 해결해보자」 —
   고르신 것: 「사진이 안 열림」 · 「PPT가 키노트에서 깨짐」 · 「화면·단추가 안 뜸」.

   사파리와 같은 엔진(WebKit)으로 배너 · 시상식 · 회사 시상 점검을 그대로 다 돌려 보니 모두 통과했습니다 —
   깨지는 것은 엔진이 아니라 **맥에서만 오는 것** 셋이었습니다.
     [1] ★★ 아이폰·맥 사진(HEIC) — 크롬은 못 엽니다. 고르는 순간 이 기기 안에서 JPG 로 풀어 엽니다
         (배너 한 명 · 배너 여러 명 · 시상식 사진 — 셋 다 heic-fix.js 한 길) · 보통 사진은 한 바이트도 안 바뀌고
         풀개(2MB)도 안 부릅니다 · 사진이 서버로 안 나갑니다
     [2] ★★ 회사 시상 틀이 속이 다 보이는 키로 늘어난다 — 틀 안에서 따로 굴러가면 맥(스크롤 막대가 숨은)에서
         아래 「PPT 만들기」 단추가 없는 것처럼 보였습니다
     [3] ★★ 🍎 키노트용 — 키노트가 못 읽는 화려한 장 넘김(p14·p15) · 자동 등장 효과를 빼고 · 글꼴은 맥 기본 고딕 ·
         맥에서 열면 저절로 켜진다 · 영상 소리는 AAC 아니면 빼고 말한다(키노트는 Opus 를 못 튼다) · 끄면 PowerPoint 판은 예전 그대로
   ⚠ 되돌려 본 것: heicOne 이 늘 원본을 내게 하면 [1] · awhFit 을 비우면 [2] · opts.mac 을 안 보면 [3] ·
     AAC_ONLY 를 늘 false 로 두면 [3] 의 영상 소리(빠른 길 · 녹화기 길 둘 다)가 빨간불입니다.  */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.cwd(), PORT = 9289;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const sec = (t) => console.log('\n' + t);
const MT = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8', '.css':'text/css',
             '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp', '.svg':'image/svg+xml' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(ROOT)) { s.writeHead(404); s.end(); return; }
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});
const HEIC = fs.readFileSync(path.join(ROOT, 'scripts/fixtures/heic-sample.heic'));   /* 그린 견본 (실제 얼굴 없음) */
const STUB = `
window.supabase={createClient:function(){
 var mk=function(){var a={};['select','eq','gte','lte','is','neq','in','not','order','limit','single','range','insert','update','upsert','delete','maybeSingle','or','ilike','like','match','filter','contains','overlaps','textSearch','csv','returns']
   .forEach(function(k){a[k]=function(){return a}});
   a.then=function(res){return Promise.resolve({data:[],error:null}).then(res)};return a};
 return {from:mk,rpc:function(){return Promise.resolve({data:null,error:null})},
  channel:function(){var c={on:function(){return c},subscribe:function(){return c}};return c},removeChannel:function(){},
  storage:{from:function(){return {upload:function(){return Promise.resolve({data:null,error:null})},getPublicUrl:function(){return {data:{publicUrl:''}}}}}},
  auth:{getSession:function(){return Promise.resolve({data:{session:{user:{id:'chk',email:'chk@test'}}}})},
   getUser:function(){return Promise.resolve({data:{user:{id:'chk'}}})},
   onAuthStateChange:function(){return {data:{subscription:{unsubscribe:function(){}}}}},
   signOut:function(){return Promise.resolve({})}}};}};
`;
async function open(br, url, opt){
  const ctx = await br.newContext(Object.assign({ viewport: { width: 1100, height: 1400 } }, opt || {}));
  const pg = await ctx.newPage(), errs = [], reqs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await ctx.route('**://**', (rt) => { const u = rt.request().url(); reqs.push({ m: rt.request().method(), u });
    if (/^(blob|data):/.test(u) || u.startsWith('http://127.0.0.1:' + PORT)) return rt.continue();
    return /index\.html/.test(url) ? rt.fulfill({ status: 200, contentType: 'application/javascript', body: '' }) : rt.abort(); });
  await pg.addInitScript(() => { try { localStorage.setItem('apex_banner_tour_v1', '{"one":1,"many":1}'); localStorage.setItem('apex_awards_tour_v1', '{"one":1,"many":1}'); } catch (e) {} });
  if (opt && opt.init) await pg.addInitScript(opt.init);
  await pg.goto('http://127.0.0.1:' + PORT + url, { waitUntil: 'domcontentloaded', timeout: 90000 });
  return { ctx, pg, errs, reqs };
}

(async () => {
  await new Promise(r => srv.listen(PORT, r));
  const br = await chromium.launch();
  const png = await (async () => { const t = await open(br, '/app/banner.html'); await t.pg.waitForTimeout(400);
    const b = Buffer.from(await t.pg.evaluate(() => { const c = document.createElement('canvas'); c.width = 600; c.height = 900; const x = c.getContext('2d');
      x.fillStyle = '#c4c4cc'; x.fillRect(0, 0, 600, 900); x.fillStyle = '#23212a'; x.fillRect(0, 700, 600, 200);
      x.fillStyle = '#5a3424'; x.beginPath(); x.ellipse(300, 380, 200, 250, 0, 0, 7); x.fill(); x.fillStyle = 'rgb(236,206,190)'; x.beginPath(); x.ellipse(300, 430, 140, 180, 0, 0, 7); x.fill();
      return c.toDataURL('image/png').split(',')[1]; }), 'base64'); await t.ctx.close(); return b; })();

  sec('[1] ★★ 아이폰·맥 사진(HEIC)');
  {
    const t = await open(br, '/app/banner.html'); const pg = t.pg;
    await pg.waitForFunction(() => typeof heicOne === 'function', null, { timeout: 20000 });
    const nat = await pg.evaluate(() => new Promise(ok => { const im = new Image(); im.onload = () => ok(true); im.onerror = () => ok(false); im.src = 'data:image/heic;base64,AAAA'; }));
    is(nat === false, '이 크롬은 HEIC 를 스스로 못 연다 (맥·PC 크롬과 같은 처지에서 잰다)');
    /* 보통 사진 — 손대지 않고 풀개도 안 부른다 */
    await pg.setInputFiles('#file', { name: 'plain.png', mimeType: 'image/png', buffer: png });
    await pg.waitForFunction(() => !!bnState.src, null, { timeout: 30000 });
    const same = await pg.evaluate(async () => { const f = document.getElementById('file').files[0]; return (await heicOne(f)) === f; });
    is(same && !t.reqs.some(r => /libheif/.test(r.u)), '보통 사진(PNG)은 그대로 · 풀개(libheif)를 안 부른다');
    /* 한 명 */
    await pg.evaluate(() => { bnState.src = null; bnState.heic = false; });   /* 앞의 PNG 가 남아 헛초록이 되지 않게 */
    await pg.setInputFiles('#file', { name: '홍길동.heic', mimeType: 'image/heic', buffer: HEIC });
    await pg.waitForFunction(() => bnState.heic === true && !!bnState.src, null, { timeout: 60000 }).catch(() => {});
    await pg.waitForTimeout(1500);
    const one = await pg.evaluate(() => ({ heic: bnState.heic, w: bnState.src && bnState.src.naturalWidth, h: bnState.src && bnState.src.naturalHeight, msg: document.getElementById('msg').textContent }));
    is(one.heic === true && one.w === 600 && one.h === 900, '한 명 — HEIC 가 열린다 (' + one.w + '×' + one.h + ')');
    is(/HEIC/.test(one.msg), '그렇게 했다고 말한다 — ' + one.msg.slice(0, 60));
    await pg.fill('#weeks', '100'); await pg.fill('#name', '홍길동'); await pg.waitForTimeout(800);
    await pg.click('#make'); await pg.waitForFunction(() => /완성|못/.test(document.getElementById('msg').textContent), null, { timeout: 90000 });
    is(/완성/.test(await pg.evaluate(() => document.getElementById('msg').textContent)), '한 명 — HEIC 사진으로 배너가 완성된다');
    /* 여러 명 */
    await pg.click('#tabs button[data-v=many]'); await pg.waitForTimeout(200);
    await pg.setInputFiles('#bnbPh', [{ name: '홍길동.HEIC', mimeType: '', buffer: HEIC }, { name: '홍길순.png', mimeType: 'image/png', buffer: png }]);
    await pg.waitForFunction(() => bnb.files.length === 2, null, { timeout: 60000 }).catch(() => {});
    const many = await pg.evaluate(() => ({ f: bnb.files.map(f => f.name + '|' + f.type + '|' + f.size), msg: document.getElementById('bnbMsg').textContent }));
    is(many.f.length === 2 && /^홍길동\.jpg\|image\/jpeg\|/.test(many.f[0]), '여러 명 — 종류가 비어도 파일 첫머리로 알아보고 JPG 로 · 이름(성함)은 그대로 — ' + many.f[0]);
    is(many.f[1] === '홍길순.png|image/png|' + png.length, '여러 명 — 보통 사진은 그대로 (' + many.f[1] + ')');
    is(/HEIC\) 1장/.test(many.msg), '몇 장을 풀었는지 말한다 — ' + many.msg);
    /* 바깥으로 가는 것은 글꼴(Pretendard · 구글 글꼴)뿐이어야 — 그것도 받기(GET)만 */
    const sent = t.reqs.filter(r => r.m !== 'GET' || !r.u.startsWith('http://127.0.0.1') && !/^(blob|data):/.test(r.u) && !/pretendard|fonts\.(googleapis|gstatic)\.com/.test(r.u));
    is(sent.length === 0, '★ 사진이 서버로 안 나간다 — 바깥·GET 아닌 요청 ' + sent.length + ' ' + sent.map(r => r.m + ' ' + r.u.slice(0, 80)).join(' '));
    is(t.errs.length === 0, '화면 오류 0 — ' + t.errs.join(' | '));
    await t.ctx.close();
    /* 시상식 */
    const a = await open(br, '/app/awards.html');
    await a.pg.waitForFunction(() => typeof heicFix === 'function' && typeof awdPaint === 'function', null, { timeout: 20000 });
    await a.pg.setInputFiles('#awdPh', [{ name: '홍길동.heic', mimeType: 'image/heic', buffer: HEIC }]);
    await a.pg.waitForFunction(() => awd.files.length === 1, null, { timeout: 60000 }).catch(() => {});
    const aw = await a.pg.evaluate(() => awd.files.map(f => f.name + '|' + f.type));
    is(aw[0] === '홍길동.jpg|image/jpeg', '시상식 사진 — HEIC 가 JPG 로 (' + aw[0] + ')');
    await a.ctx.close();
  }

  sec('[2] ★★ 회사 시상 틀이 속까지 다 보인다');
  {
    const t = await open(br, '/app/index.html#home', { viewport: { width: 1440, height: 900 }, init: STUB }); const page = t.pg;
    await page.waitForFunction(() => typeof go === 'function' && typeof renderAwardHubPage === 'function', null, { timeout: 60000 });
    await page.waitForTimeout(1500);
  await page.addStyleTag({ content: '#arBriefOvl,#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#mcPop,.mcal-pop{display:none!important}' });
  await page.evaluate(() => {
    document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide,#arBriefOvl,#mcPop').forEach(x => x.remove());
    OS.session = { user: { id: 'chk', email: 'chk@test' } };
    window.toast = function () {};
  });

    await page.evaluate(() => go('award_hub'));
    await page.waitForFunction(() => { const f = document.querySelector('#dynPane iframe[data-awh=awards]'); return f && f.contentDocument && f.contentDocument.getElementById('awdGo'); }, null, { timeout: 60000 });
    await page.waitForTimeout(2500);
    const fit = await page.evaluate(() => { const f = document.querySelector('#dynPane iframe[data-awh=awards]'), d = f.contentDocument;
      const go = d.getElementById('awdGo').getBoundingClientRect();
      return { fh: f.offsetHeight, sh: d.documentElement.scrollHeight, ih: innerHeight, lazy: f.getAttribute('loading'), goBottom: Math.round(go.bottom), innerScroll: d.documentElement.scrollHeight - d.documentElement.clientHeight }; });
    is(fit.fh >= fit.sh - 4 && fit.fh > fit.ih, '틀 키 ' + fit.fh + 'px ≥ 속 키 ' + fit.sh + 'px — 틀 안에서 따로 안 굴러간다 (창 ' + fit.ih + 'px)');
    is(fit.innerScroll <= 4 && fit.goBottom <= fit.fh, '「PPT 만들기」 단추가 틀 안에 다 들어 있다 — 바깥만 내리면 보인다');
    is(fit.lazy == null, '게으른 틀(loading=lazy)이 아니다 — 사파리가 늦게 여는 일 없음');
    await page.evaluate(() => { const b = document.querySelector('#dynPane .awh-b[data-awh=banner]'); b && b.click(); });
    await page.waitForFunction(() => { const f = document.querySelector('#dynPane iframe[data-awh=banner]'); return f && f.contentDocument && f.contentDocument.getElementById('make'); }, null, { timeout: 60000 });
    await page.waitForTimeout(2500);
    const fb = await page.evaluate(() => { const f = document.querySelector('#dynPane iframe[data-awh=banner]'), d = f.contentDocument; return { fh: f.offsetHeight, sh: d.documentElement.scrollHeight, ih: innerHeight }; });
    is(fb.fh >= fb.sh - 4 && fb.fh > fb.ih, '배너 틀도 — ' + fb.fh + 'px ≥ ' + fb.sh + 'px');
    await t.ctx.close();
  }

  sec('[3] ★★ 🍎 키노트용');
  {
    const t = await open(br, '/app/awards.html'); const pg = t.pg;
    await pg.waitForFunction(() => typeof AWD === 'object' && typeof awdData === 'function', null, { timeout: 30000 });
    is(await pg.evaluate(() => document.getElementById('awdMac').checked === false), '맥이 아니면 「키노트용」 이 꺼져 있다');
    await pg.evaluate(() => document.getElementById('awdDemo').click()); await pg.waitForTimeout(600);
    const r = await pg.evaluate(async () => {
      const out = {};
      for (const mac of [false, true]) {
        const res = await AWD.build(awdData(), { theme: awd.theme, mac, video: false, fx: { open: false, tier: false, close: false, anim: true, trans: true } });
        const z = await JSZip.loadAsync(res.blob), names = Object.keys(z.files).filter(n => /slides\/slide\d+\.xml$/.test(n));
        const o = { slides: names.length, fancy: 0, anim: 0, malgun: 0, apple: 0 };
        for (const n of names) { const x = await z.file(n).async('string');
          o.fancy += (x.match(/p1[45]:(prstTrans|glitter|flash)|mc:AlternateContent/g) || []).length; o.anim += (x.match(/<p:anim/g) || []).length;
          o.malgun += (x.match(/맑은 고딕/g) || []).length; o.apple += (x.match(/Apple SD Gothic Neo/g) || []).length; }
        o.themeMalgun = /맑은 고딕/.test(await z.file('ppt/theme/theme1.xml').async('string'));
        out[mac ? 'mac' : 'win'] = o;
      }
      return out;
    });
    is(r.win.fancy > 0 && r.win.anim > 0 && r.win.malgun > 0, 'PowerPoint 판은 그대로 — 화려한 넘김 ' + r.win.fancy + ' · 등장 효과 ' + r.win.anim + ' · 맑은 고딕');
    is(r.mac.fancy === 0 && r.mac.anim === 0, '키노트 판 — 화려한 넘김 0 · 자동 등장 효과 0 (' + JSON.stringify(r.mac) + ')');
    is(r.mac.malgun === 0 && !r.mac.themeMalgun && r.mac.apple > 0, '키노트 판 — 글꼴은 맥 기본 고딕 · 맑은 고딕 0');
    is(r.mac.slides === r.win.slides, '장 수는 같다 — 빠지는 사람 없음 (' + r.mac.slides + '장)');
    /* 영상 소리 — 키노트는 Opus 가 든 MP4 를 못 튼다. 이 크롬(리눅스)은 AAC 를 못 만들어 Opus 로 굽는 처지라 딱 그 자리를 잰다 */
    const au = await pg.evaluate(async () => {
      const one = async (mac) => { const res = await AWD.build(awdData(), { theme: awd.theme, mac, video: false, fx: { open: true, tier: false, close: false, anim: false, trans: false } });
        const z = await JSZip.loadAsync(res.blob), mp = Object.keys(z.files).filter(n => /\.mp4$/.test(n));
        let opus = 0, aac = 0; for (const n of mp) { const u = await z.file(n).async('uint8array'), t = new TextDecoder('latin1').decode(u.subarray(0, Math.min(u.length, 4096)));
          if (/Opus|dOps/.test(t)) opus++; if (/mp4a/.test(t)) aac++; }
        return { mp4: mp.length, opus, aac, warns: (res.warns || []).join(' ') }; };
      return { win: await one(false), mac: await one(true) };
    });
    is(au.mac.mp4 >= 1 && au.mac.opus === 0, '키노트 판 영상에 Opus 소리가 없다 — AAC 거나 소리 없이 (' + JSON.stringify(au.mac).slice(0, 120) + ')');
    is(au.mac.aac > 0 || /키노트가 틀 수 있게/.test(au.mac.warns), '소리를 뺐으면 그렇다고 말한다 (지어내지 않는다)');
    await t.ctx.close();
    /* 빠른 길(WebCodecs)이 없는 브라우저 — 녹화기(MediaRecorder)로 굽는 길도 같은지. 크롬 녹화기는 MP4 에도 Opus 를 넣습니다 (CI 에서 그렇게 잡혔습니다) */
    const rc = await open(br, '/app/awards.html', { init: () => { try { delete window.VideoEncoder; window.VideoEncoder = undefined; } catch (e) {} } });
    await rc.pg.waitForFunction(() => typeof AWD === 'object' && typeof awdData === 'function', null, { timeout: 30000 });
    await rc.pg.evaluate(() => document.getElementById('awdDemo').click()); await rc.pg.waitForTimeout(600);
    const ar = await rc.pg.evaluate(async () => {
      const res = await AWD.build(awdData(), { theme: awd.theme, mac: true, video: false, fx: { open: true, tier: false, close: false, anim: false, trans: false } });
      const z = await JSZip.loadAsync(res.blob), mp = Object.keys(z.files).filter(n => /\.(mp4|webm)$/.test(n));
      let opus = 0; for (const n of mp) { const u = await z.file(n).async('uint8array'), t = new TextDecoder('latin1').decode(u); if (/Opus|dOps|A_OPUS/.test(t)) opus++; }
      return { media: mp.length, opus, warns: (res.warns || []).join(' ') };
    });
    is(ar.media >= 1 && ar.opus === 0, '녹화기로 굽는 길에서도 키노트 판 영상에 Opus 가 없다 (' + JSON.stringify(ar).slice(0, 120) + ')');
    await rc.ctx.close();
    is(t.errs.length === 0, '화면 오류 0 — ' + t.errs.join(' | '));
    const m = await open(br, '/app/awards.html', { init: () => { Object.defineProperty(navigator, 'platform', { get: () => 'MacIntel' }); } });
    await m.pg.waitForFunction(() => typeof awdData === 'function', null, { timeout: 30000 });
    is(await m.pg.evaluate(() => document.getElementById('awdMac').checked === true), '맥에서 열면 「키노트용」 이 저절로 켜진다');
    await m.ctx.close();
  }

  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 틀림' : '\n✓ 맥북 — 모두 맞음');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

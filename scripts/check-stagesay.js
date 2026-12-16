/* check-stagesay.js — 🗣 앱 전체가 <b>PC · CS 를 한 뜻으로</b> 말하는가 (판 X858)

   사장님 말씀 (2026-12-12) 「pc가 청약 / cs는 고객관리 야」 → 「증권전달 소개 고객관리가 cs야」
   → 「응 나머지 화면도 새뜻으로 받아, 그리고 점검해 / 가장 중요한건 기존에 기능들을 깔끔하게 정리해서 활용하는게 목적이야」.

   예전엔 앱 안이 「PC = 제안 · CS = 청약」 이었습니다. 고객 창 단계 띠(판 X857)만 새 뜻으로 읽고
   홈 600클럽 · 화법 · 도구 화면 · 고객 단계 여섯 칸은 옛 뜻이라, <b>한 앱이 두 말</b>을 했습니다 (0-1번).
   칸 뜻은 이제 APEX_STAGE.pos · posOf <b>한 곳</b>이고, 화면은 그것을 읽거나 그 말 그대로 적습니다 (5번).

   ★ 판 X950 — 사장님 말씀 (2026-12-15) 「PC는 제안&청약 -> 증권전달 -> CS(관리,청구)」. 제안이 AP 에서 PC 로 옮겨 갑니다.
     이제 옛 뜻은 「AP 만남·제안」 · 「청약 PC」(제안 없이) · 「CS 청약」 입니다. 「PC 제안」 은 새 뜻이라 옛 말에서 뺐습니다.

   재는 것 (폰 390×844 · 견본 서버는 check-crmsave 의 것 · 가짜 이름)
     [1] ★★ 뜻 표(posOf) — TA · AP 그대로 · PC = 청약 · 옛 「CS」(계약 전) = PC 칸 · 계약완료 · 증권전달 · 소개완료 = CS
     [2] ★★ 홈 📊 영업활동 PC 시트 = 「청약」 · 이견본(PC) + 박견본(옛 CS) 두 분 / CS 시트 = 증권 · 소개 · 관리 · 두 분
     [3] ★ 홈 영업 한 바퀴 「청약 PC」 칸 시트에 옛 CS 분이 같이 선다 · 「제안」 만 따로 선 칸이 없다
     [4] ★ 고객 창 단계 띠 — 옛 CS 분은 PC 칸 · 증권전달 분은 CS 칸이 켜진다
     [5] ★ 화법 시트 칩 — 「청약」 은 PC · 「만남·제안」 은 AP · 「📄 제안」 · 「✍️ 청약 = CS」 칩이 없다
     [6] 고객 단계 여섯 칸(CUS_V2.STG) — 청약 칸 = PC(옛 CS 포함) · 관리 칸 = CS
     [7] 도구 화면 길 칸 이름(SHORT) · 홈 「뭐가 필요할까요」(NEED) 가 POS 의 말과 같다 — 정적
     [9] ★ 홈 📇 한 장 띠 칩(HM_FLOW · hmFlowN) = POS 넷 · 옛 CS(계약 전)는 청약 PC 칩 · 화법 한 권 장 이름(정적) — 판 X873
     [8] ★ 그린 화면 어디에도 옛 뜻 글(「PC 제안」 · 「CS 청약」 · 「지금 제안」)이 없다 · 콘솔 에러 0건 */
const { chromium } = require('playwright');
const CLK = require('./lib-clock.js');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const head = t => console.log('\n' + t);
/* 옛 뜻 글 — 「옛 뜻」 이라 밝힌 줄은 뺍니다 */
/* 판 X873 — 이름이 앞에 오는 꼴(「📄 제안 PC」 · 「✍️ 청약 CS」)도 옛 뜻입니다. 홈 📇 한 장 띠가 그 꼴이라 이 자가 못 봤습니다 */
const OLD_SAY = /AP\s*[(·:=—-]?\s*(만남\s*·?\s*)?제안|만남\s?·\s?제안|CS\s*[(·:=—-]?\s*청약|제안\s?AP\b|청약\s?CS\b|(?<![·\s])\s?청약\s?PC\b|지금 청약 중/;   /* 판 X950 새 옛말 */
const oldIn = t => String(t || '').split('\n').filter(l => OLD_SAY.test(l) && !/옛 뜻|옛 청약|옛 「/.test(l));

/* ── 견본 서버 — check-crmsave.js 의 STUB 을 그대로 떼어 옵니다 ── */
const CS = fs.readFileSync(path.join(__dirname, 'check-crmsave.js'), 'utf8');
const i0 = CS.indexOf('const STUB = `'), i1 = CS.indexOf('})();`;', i0);
let STUB = i0 > 0 && i1 > i0 ? CS.slice(i0 + 14, i1 + 5) : '';
is(STUB.length > 500, 'check-crmsave.js 의 견본 서버(STUB)를 읽었다');
/* 견본 서버의 eq 는 첫 줄에 그 칸이 있어야 거릅니다 — 이어지지 않은 분도 client_id 칸(null)을 둡니다 */
const SEVEN = "dbs:[Object.assign(D('d1','홍길동','TA'),{client_id:null}),D('d2','홍길순','미접촉'),D('d3','김견본','AP'),Object.assign(D('d4','이견본','PC'),{client_id:'c1'})," +
  "Object.assign(D('d5','박견본','CS'),{client_id:'c2'}),Object.assign(D('d6','최견본','증권전달'),{contracted_at:'2026-11-25T00:00:00Z',client_id:'c3'}),Object.assign(D('d7','정견본','소개완료'),{contracted_at:'2026-08-02T00:00:00Z'})]";   /* 이번 달 계약이 아닌 분 — PC 시트 「이번 달 계약」 줄에 안 섬 */
const OLD5 = "dbs:[D('d1','홍길동','TA'),D('d2','홍길순','미접촉'),D('d3','김견본','AP')]";
is(STUB.indexOf(OLD5) > 0, '견본 서버의 배정 DB 줄 자리를 찾았다');
STUB = STUB.replace(OLD5, SEVEN);
const OLDC = "clients:[]};";
is(STUB.indexOf(OLDC) > 0, '견본 서버의 고객 365일 자리를 찾았다');
/* 고객 창(단계 띠)은 고객 365일과 이어진 분에게 섭니다 — 띠를 잴 두 분(d5 · d6)도 잇습니다 */
const CL = (id, nm) => "{id:'" + id + "',advisor_id:'u1',name_masked:'" + nm + "',consent_status:'none',created_at:'2026-09-03T00:00:00Z'}";
STUB = STUB.replace(OLDC, 'clients:[' + [CL('c1', '이*본'), CL('c2', '박*본'), CL('c3', '최*본')].join(',') + ']};');

const hardErr = e => e.filter(x => !/favicon|net::ERR|Failed to load resource|ERR_BLOCKED|ERR_FAILED/i.test(x));

(async () => {
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    let f = path.join(ROOT, u === '/' ? 'index.html' : u);
    if (f.startsWith(ROOT) && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': (MIME[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' });
    fs.createReadStream(f).pipe(res);
  }).listen(0);
  const BASE = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();
  const ctx = await browser.newContext(CLK.ctxOpt({ viewport: { width: 390, height: 844 }, hasTouch: true }));
  await CLK.pin(ctx, 8);
  await ctx.addInitScript(() => { try { localStorage.setItem('apex_home_v2', '1'); } catch (e) {} });
  await ctx.route('**://**', r => {
    const u = r.request().url();
    if (/supabase-js/.test(u)) return r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
    if (u.indexOf(BASE) === 0) return r.continue();
    return r.abort();
  });
  const page = await ctx.newPage(), errs = [];
  page.on('pageerror', e => errs.push(String(e && e.message || e)));
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(BASE + '/app/?go=home');
  await page.waitForFunction(() => window.AR && AR.loaded && (AR.db || []).length >= 7 && document.querySelector('.hv2') && window.HOME_V2 && window.APEX_STAGE, null, { timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(600);
  await page.addStyleTag({ content: '#arBriefOvl,#mcPop{display:none!important}' });
  const SEEN = [];   /* [8] 그린 글 모음 */
  const sheetTxt = async () => { const t = await page.evaluate(() => { const e = document.getElementById('hv2Sheet'); return e ? e.innerText : ''; }); SEEN.push(t); return t; };
  const closeSheet = () => page.evaluate(() => { try { HOME_V2.close(); } catch (e) {} });

  head('[1] 뜻 표 — APEX_STAGE.posOf 한 곳');
  const P = await page.evaluate(() => {
    const A = window.APEX_STAGE, o = {};
    [['미접촉', ''], ['부재', ''], ['TA', ''], ['AP', ''], ['PC', ''], ['CS', ''], ['CS', '2026-11-01'], ['계약완료', '2026-11-01'], ['증권전달', '2026-11-01'], ['소개완료', '2026-11-01']]
      .forEach(([s, c]) => { const p = A.posOf(s, c) || {}; o[s + (c ? '+계약' : '')] = p.k + (p.old ? '(옛)' : ''); });
    o.ab = (A.pos || []).map(p => p.k + ':' + p.ab).join(' ');
    return o;
  });
  is(P['미접촉'] === 'TA' && P['부재'] === 'TA' && P.TA === 'TA' && P.AP === 'AP', 'TA · AP 는 그대로 (미접촉 · 부재 → TA 칸)');
  is(P.PC === 'PC', 'PC = 제안 · 청약 칸');
  is(P.CS === 'PC(옛)', '옛 뜻 「CS」(계약 전 · 청약 중) → PC 칸 · 옛 뜻이라 밝힘');
  is(P['계약완료+계약'] === 'CS' && P['증권전달+계약'] === 'CS' && P['소개완료+계약'] === 'CS', '계약완료 · 증권전달 · 소개완료 = CS(고객관리)');
  is(/PC:제안·청약/.test(P.ab) && /CS:관리·청구/.test(P.ab) && /AP:만남·보장분석/.test(P.ab), 'POS 말 — AP 만남·보장분석 · PC 제안·청약 · CS 관리·청구 (' + P.ab + ')');

  head('[2] 홈 📊 영업활동 시트');
  await page.evaluate(() => HOME_V2.act('pc')); await page.waitForTimeout(300);
  let t = await sheetTxt();
  is(/PC — 지금 제안·청약 중 2명/.test(t), 'PC 시트 머리 = 「지금 제안·청약 중 2명」 (' + (t.split('\n')[0] || '').slice(0, 40) + ')');
  is(/이견본/.test(t) && /박견본/.test(t) && !/최견본|정견본|김견본/.test(t), 'PC 시트 = PC 이견본 + 옛 CS 박견본 · 계약 뒤 · AP 분은 없음');
  await closeSheet();
  await page.evaluate(() => HOME_V2.act('cs')); await page.waitForTimeout(300);
  t = await sheetTxt();
  is(/CS — 증권전달 · 관리 · 청구 2명/.test(t), 'CS 시트 머리 = 「증권전달 · 관리 · 청구 2명」');
  is(/최견본/.test(t) && /정견본/.test(t) && !/박견본|이견본/.test(t), 'CS 시트 = 증권전달 최견본 + 소개완료 정견본 · 청약 중인 분은 없음');
  await closeSheet();

  head('[3] 홈 영업 한 바퀴 칸');
  const RI = await page.evaluate(() => { const o = {}; for (let i = 0; i < 8; i++) { try { HOME_V2.stage(i); } catch (e) { break; } const e = document.getElementById('hv2Sheet'), s = e ? e.innerText : ''; o[i] = s.split('\n').slice(0, 30).join('\n'); try { HOME_V2.close(); } catch (e) {} } return o; });
  const iPc = Object.keys(RI).find(k => /청약/.test(RI[k].split('\n').slice(0, 3).join(' ')));
  is(!!iPc && /박견본/.test(RI[iPc]) && /이견본/.test(RI[iPc]), '「청약」 칸 시트에 PC 분과 옛 CS 분이 같이 선다');
  is(!Object.values(RI).some(s => /^\S*\s*제안\s*$/m.test(s.split('\n').slice(0, 3).join('\n')) && !/만남/.test(s.split('\n').slice(0, 3).join(' '))), '「제안」 만 따로 선 칸이 없다(제안·청약 = PC 한 칸)');
  Object.values(RI).forEach(s => SEEN.push(s));

  head('[4] 고객 창 단계 띠');
  const band = async id => {
    await page.evaluate(() => { try { cusOverClose(); } catch (e) {} }); await page.waitForTimeout(200);
    await page.evaluate(i => cusGo({ db: i }), id);
    await page.waitForFunction(() => document.querySelector('#cusOver.on #cusWin .cusb'), null, { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(200);
    return page.evaluate(() => { const c = document.querySelector('#cusWin .cusb-p.cur'); const w = document.getElementById('cusWin'); return { cur: c ? c.innerText.replace(/\s+/g, ' ').trim() : '', all: w ? w.innerText : '' }; });
  };
  let B = await band('d5');
  is(/^PC/.test(B.cur), '옛 CS 박견본 → PC 칸이 켜짐 (' + B.cur + ')');
  SEEN.push(B.all);
  B = await band('d6');
  is(/^CS/.test(B.cur), '증권전달 최견본 → CS 칸이 켜짐 (' + B.cur + ')');
  SEEN.push(B.all);
  await page.evaluate(() => { try { cusOverClose(); } catch (e) {} });

  head('[5] 화법 시트 칩');
  await page.evaluate(() => HOME_V2.talk('pc')); await page.waitForTimeout(300);
  const chips = await page.evaluate(() => [...document.querySelectorAll('.tseg button')].map(b => b.innerText.trim()));
  is(chips.some(c => /제안·청약/.test(c)) && chips.some(c => /만남·보장분석/.test(c)), '칩에 「만남·보장분석」 · 「제안·청약」 (' + chips.join(' | ') + ')');
  is(!chips.some(c => /📄 제안/.test(c)) && chips.filter(c => /청약/.test(c)).length === 1, '「📄 제안」 칩이 없고 청약 칩은 하나');
  const talkPc = await page.evaluate(() => (window.HOME_V2 && HOME_V2.talk) ? document.querySelector('.tseg button.on') && document.querySelector('.tseg button.on').innerText : '');
  is(/제안·청약/.test(talkPc || ''), 'pc 칩 = 제안·청약 (' + talkPc + ')');
  SEEN.push(await sheetTxt());
  await closeSheet();

  head('[6] 고객 단계 여섯 칸(CUS_V2.STG)');
  const G = await page.evaluate(() => { const S = (window.CUS_V2 && CUS_V2.STG) || []; const f = st => { const i = CUS_V2.stgI(st); return i < 0 ? '' : S[i].t + '/' + S[i].ab; }; return { PC: f('PC'), CS: f('CS'), dl: f('증권전달'), AP: f('AP') }; });
  is(G.PC === '청약/PC' && G.CS === '청약/PC', '청약 칸 = PC · 옛 CS 도 그 칸 (' + G.PC + ' · ' + G.CS + ')');
  is(G.dl === '관리/CS', '관리 칸 = CS (' + G.dl + ')');

  head('[7] 길 칸 이름 · 뭐가 필요할까요 — POS 의 말과 같은가 (정적)');
  const TG = fs.readFileSync(path.join(ROOT, 'app/tools-guide.js'), 'utf8'), HV = fs.readFileSync(path.join(ROOT, 'app/home-v2.js'), 'utf8');
  const mS = TG.match(/var SHORT = (\{[^}]*\})/), mN = HV.match(/var NEED = (\[[^;]*\]);/);
  const SHORT = mS ? Function('return ' + mS[1])() : {}, NEED = mN ? Function('return ' + mN[1])() : [];
  const pk = await page.evaluate(L => L.map(s => (window.APEX_STAGE.posOf(s, s === '계약완료' ? '2026-11-01' : '') || {}).k), Object.keys(SHORT));
  const shortOk = Object.keys(SHORT).every((s, i) => s === '미접촉' || (pk[i] && SHORT[s].indexOf(pk[i] + ' ') === 0));
  is(Object.keys(SHORT).length >= 4 && shortOk && !('CS' in SHORT && /청약/.test(SHORT.CS) === false && SHORT.CS), '도구 화면 길 칸 이름이 POS 칸으로 시작 (' + JSON.stringify(SHORT) + ')');
  is(!Object.values(SHORT).some(v => OLD_SAY.test(v)), '도구 화면 길 칸에 「PC 제안」 · 「CS 청약」 이 없다');
  const POSAB = await page.evaluate(() => { const o = {}; (APEX_STAGE.pos || []).forEach(p => { o[p.k] = p.ab; }); return o; });
  is(NEED.length === 4 && NEED.every(n => POSAB[n[0]] && (n[1] === POSAB[n[0]])), '홈 「뭐가 필요할까요」 네 칸 이름 = POS 말 (' + NEED.map(n => n.join(' ')).join(' · ') + ')');

  head('[9] 홈 📇 한 장 띠 칩 · 화법 한 권 장 이름 (판 X873)');
  const hb = await page.evaluate(() => { try { const F = hmFlowN(null), P = {}; (AR.db || []).forEach(r => { const k = APEX_STAGE.posOf(r.stage || '미접촉', !!r.cAt).k; if (k && ['미접촉', '부재', '거절'].indexOf(r.stage || '미접촉') < 0) P[k] = (P[k] || 0) + 1; });
    const d = document.createElement('div'); d.innerHTML = hmBandHtml(); const chips = Array.prototype.map.call(d.querySelectorAll('.hm-flow .t-chip'), b => b.textContent.replace(/\s+/g, ' ').trim());
    return { F, P, chips, txt: d.textContent }; } catch (e) { return { err: String(e) }; } });
  is(!hb.err && hb.F && hb.F.c.PC === hb.P.PC && (hb.P.PC || 0) >= 2, '띠 셈(hmFlowN)이 posOf 와 같다 — 청약 PC ' + (hb.F && hb.F.c.PC) + '분(이견본 PC + 박견본 옛 CS) · ' + (hb.err || ''));
  const want = await page.evaluate(() => APEX_STAGE.pos.map(p => p.ab + ' ' + p.k));
  is(hb.chips && hb.chips.length >= 4 && want.every((w, i) => hb.chips[i] && hb.chips[i].indexOf(w) >= 0), '띠 칩 넷 = POS 말 그대로 — ' + (hb.chips || []).join(' · '));
  is(hb.chips && !hb.chips.some(c => OLD_SAY.test(c)), '띠 칩에 「제안 PC」 · 「청약 CS」 가 없다');
  if (hb.txt) SEEN.push(hb.txt);
  const TB = fs.readFileSync(path.join(ROOT, 'app/talkbook.html'), 'utf8');
  const chBlock = (TB.match(/var CH=\[([\s\S]*?)\n\];/) || [])[1] || '';
  const chs = [...chBlock.matchAll(/\{k:'(\w+)',e:'[^']*',t:'([^']*)'[^\n]*?st:\[([^\]]*)\]/g)].map(m => ({ k: m[1], t: m[2], st: m[3] }));
  const chOf = k => chs.find(c => c.k === k) || {};
  is(chs.length >= 6 && /^PC — 청약/.test(chOf('cs').t) && /'PC'/.test(chOf('cs').st) && /^CS — 증권전달 · 관리 · 청구/.test(chOf('after').t) && /^PC — 제안/.test(chOf('pc').t) && /'PC'/.test(chOf('pc').st),
    '화법 한 권 장 이름 · 목표 열쇠가 새 뜻 — ' + chs.map(c => c.t).join(' · '));
  is(!chs.some(c => OLD_SAY.test(c.t)), '화법 한 권 장 이름에 옛 뜻 글이 없다');

  head('[8] 그린 화면에 옛 뜻 글이 없다');
  SEEN.push(await page.evaluate(() => document.body.innerText));
  const olds = [].concat(...SEEN.map(oldIn));
  is(olds.length === 0, '옛 뜻 글 0줄' + (olds.length ? ' — ' + olds.slice(0, 3).map(s => s.slice(0, 60)).join(' / ') : ''));
  const he = hardErr(errs);
  is(he.length === 0, '콘솔 에러 0건' + (he.length ? ' — ' + he.slice(0, 2).join(' / ').slice(0, 200) : ''));

  await browser.close(); server.close();
  console.log(bad ? `\n✗ ${bad}개 어긋남` : '\n✓ check-stagesay 통과');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });

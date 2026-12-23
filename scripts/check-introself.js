#!/usr/bin/env node
/* ════════════════════════════════════════════════════════════════
   check-introself.js — 2번 장 자기소개는 <b>각자 자기 것만</b> 서나 (판 X1087)

   사장님 말씀 (2026-12-20) 「2번장 자기소개 수정은 모두 각자 개별로 수정할수 있도록 만들어」.

   재어 보니 — 한 컴퓨터·태블릿을 같이 쓰면 소개가 섞였습니다.
     · 앱이 보내 주는 소개(로그인한 그 사람 것)를 받을 때 <b>빈 칸을 건너뛰어</b>,
       같은 기기에 남은 동료의 사진 · 자격 · 경력 · 한 줄 소개 · 영문 이름 · 소속이 내 표지에 그대로 남았습니다.
     · 상담자료가 그 값을 기기 공용 칸(s6_profile)에 다시 적어 다음 사람에게 또 물려주었습니다.
     · 혼자 열렸을 때는 이 기기에 남은 <b>모든 사람의 칸을 한데 섞어</b> 표지를 지었습니다.

   이 자는 —
     [1] 앞사람(홍길동)이 이 기기에 소개를 남긴 뒤 김견본이 들어오면, 김견본 표지에 홍길동 값이 하나도 없나
     [2] 한 화면에서 사람이 바뀌어도(홍길동 → 김견본) 앞사람 값이 안 남나 · 「왜 저에게」 장도
     [3] 상담자료가 받은 소개를 기기 공용 칸에 다시 적지 않나
     [4] 혼자 열렸을 때 가장 최근에 적은 한 사람 것만 서나(섞지 않나)
     [5] 홍길동 자기 것은 그대로 다 서나 — 헛것을 막지 않는다 (8번)
   ════════════════════════════════════════════════════════════════ */
'use strict';
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const ROOT = path.join(__dirname, '..');
const MAIN = '/app/상담자료/' + encodeURIComponent('메인 상담자료.html');
const MT = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };

let fails = 0;
const head = t => console.log('\n' + t);
const is = (ok, msg) => { console.log((ok ? '  ✓ ' : '  ✗ ') + msg); if (!ok) fails++; };

const PH = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="50"><rect width="40" height="50" fill="#a33"/></svg>');
/* 앞사람 — 자기 칸을 다 채워 둔 사람. 표지에서 찾을 글자는 모두 「앞」 으로 시작해 헷갈리지 않게 */
const A = { name: '홍길동', title: '보장분석 전문가', org: '앞소속지점', motto: '앞사람 한 줄 소개', license: '앞자격', career: '앞경력 9년',
  tags: '앞태그', team: 'TEAM APPLE', nameEn: 'APPLE HONG', phone: '010-0000-0001', closing: '앞사람 맺음 말', photo: PH,
  wdTitle: '앞사람 제목', wdKick: '앞사람 머리', at: 1000 };
/* 지금 사람 — 이름 · 직함만 적었다 */
const B = { name: '김견본', title: '신입 컨설턴트', at: 2000 };
const LEAK = ['앞사람', '앞자격', '앞경력', '앞태그', 'TEAM APPLE', 'APPLE HONG', '앞소속', '010-0000-0001'];

const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(ROOT)) { s.writeHead(403); s.end(); return; }
  fs.readFile(p, (e, d) => {
    if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p).toLowerCase()] || 'application/octet-stream' }); s.end(d);
  });
});

srv.listen(0, async () => {
  const BASE = 'http://127.0.0.1:' + srv.address().port;
  const b = await chromium.launch();
  const errs = [];
  const open = async seed => {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.route('**://**', rt => rt.request().url().startsWith(BASE) ? rt.continue() : rt.abort());
    if (seed) await ctx.addInitScript(sd => {
      try { if (!sessionStorage.getItem('__seed')) { for (const k in sd) localStorage.setItem(k, JSON.stringify(sd[k])); sessionStorage.setItem('__seed', '1'); } } catch (e) {}
    }, seed);
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + MAIN, { waitUntil: 'load' }); await p.waitForTimeout(1200);
    return { ctx, p };
  };
  const send = async (p, d) => { await p.evaluate(x => window.postMessage({ t: 'apex:intro', data: x }, location.origin), d);
    await p.evaluate(x => window.postMessage({ t: 'apex:whatwedo', data: x }, location.origin), d); await p.waitForTimeout(900); };
  /* 소개가 서는 자리 셋 — 2번 장 · 맨 아래 띠 · 「왜 저에게」 장 */
  const read = p => p.evaluate(() => {
    const s1 = document.getElementById('s1'), bar = document.getElementById('apexDeckBar'), wd = document.getElementById('s1b');
    const txt = [s1 && s1.innerText, bar && bar.innerText, wd && wd.textContent].join(' | ');
    return { txt, name: (s1.querySelector('.as-name') || {}).textContent || '', photo: !!s1.querySelector('.apex-star-wrap .as-photo img[src^="data:"]'),
      hero: (document.getElementById('s1HeroPhoto') || {}).getAttribute ? document.getElementById('s1HeroPhoto').getAttribute('src') || '' : '',
      shared: localStorage.getItem('s6_profile') || '' };
  });

  head('[1] ★  앞사람이 이 기기에 소개를 남긴 뒤 다른 사람이 들어오면 — 앞사람 값이 하나도 안 서나');
  {
    const { ctx, p } = await open({ apex_intro_userA: A });
    await send(p, B);
    const r = await read(p), hit = LEAK.filter(x => r.txt.includes(x));
    is(r.name === '김견본', '표지 이름 = ' + (r.name || '(없음)'));
    is(!hit.length, hit.length ? '앞사람 값이 섞임: ' + hit.join(' · ') : '앞사람 글자 0');
    is(!r.photo && !/^data:/.test(r.hero), r.photo || /^data:/.test(r.hero) ? '앞사람 사진이 내 표지에 섬' : '앞사람 사진 안 섬');
    await ctx.close();
  }

  head('[2] ★  한 화면에서 사람이 바뀌어도(홍길동 → 김견본) 앞사람 값이 안 남나');
  {
    const { ctx, p } = await open(null);
    await send(p, A);
    const r0 = await read(p);
    is(r0.name === '홍길동' && r0.photo && r0.txt.includes('앞자격') && r0.txt.includes('앞사람 제목'), '[5] 홍길동 자기 것은 다 섬 — 이름 · 사진 · 자격 · 「왜 저에게」 제목');
    await send(p, B);
    const r = await read(p), hit = LEAK.filter(x => r.txt.includes(x));
    is(r.name === '김견본' && !hit.length && !r.photo, '바뀐 뒤 ' + (hit.length ? '남은 앞사람 값: ' + hit.join(' · ') : '앞사람 값 0') + (r.photo ? ' · 사진 남음' : ''));
    head('[3] ★  상담자료가 받은 소개를 기기 공용 칸(s6_profile)에 다시 적지 않나');
    is(!/홍길동|김견본|앞사람/.test(r.shared), r.shared ? '공용 칸에 적힘: ' + r.shared.slice(0, 60) : '공용 칸에 안 적음');
    await ctx.close();
  }

  head('[4] ★  혼자 열렸을 때(앱 밖) — 가장 최근에 적은 한 사람 것만 서나 · 섞지 않나');
  {
    const { ctx, p } = await open({ apex_intro_userA: A, apex_intro_userB: B });
    await p.waitForTimeout(600);
    const r = await read(p), hit = LEAK.filter(x => r.txt.includes(x));
    is(r.name === '김견본' && !hit.length && !r.photo, '이름 ' + (r.name || '(없음)') + (hit.length ? ' · 섞인 앞사람 값: ' + hit.join(' · ') : ' · 앞사람 값 0'));
    await ctx.close();
  }

  head('[6] 페이지 오류');
  is(!errs.length, errs.length ? errs.slice(0, 3).join(' | ') : '없음');

  await b.close(); srv.close();
  console.log('\n──────────────────────────────');
  console.log(fails ? '✗ ' + fails + '군데 — 한 기기를 같이 쓰면 남의 소개가 내 장에 섞입니다' : '✓ 자기소개는 각자 자기 것만 섭니다 (판 X1087)');
  process.exit(fails ? 1 : 0);
});

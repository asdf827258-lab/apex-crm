#!/usr/bin/env node
/* 공감 도구 점검 — 설계사에게 쥐여 주는 작은 HTML 한 장이 지켜야 할 것.
   사장님 말씀 (2026-12-09) 「릴스영상 + html 또는 프로그램으로 만든 설계사에게 도움이 될만한것 … 힘든 부분들을 공유하고 공감」.

   node daily-one/tools/check.js <도구.html> [--no-browser]

   보는 것
   ① 메타 — <script type="application/json" id="meta">{date,key,title,feel,numbers:[{v,url}]}</script>
   ② 밖으로 아무것도 안 보낸다 — fetch · XHR · WebSocket · sendBeacon · form action · 바깥 script/iframe/img 금지.
      바깥은 Pretendard 글꼴 한 줄만. 적은 것은 그 폰(localStorage 「apex」 로 시작하는 키)에만 (CLAUDE.md 3번)
   ③ 글 — lint.js 의 checkText 그대로 (단정 금지 · 비과세 조건부 · 숫자는 meta.numbers 에 원문 주소와 함께 · 실명 경고)
      바깥 링크는 meta.numbers 의 url 만
   ④ 브라우저 — 360·390 폭, 밝게·어둡게. 오류 0 · 옆으로 넘침 0 · 단추를 하나씩 눌러도 오류 0 */
'use strict';
const fs = require('fs');
const path = require('path');
const { checkText } = require('../lint');

const FONT = 'https://cdn.jsdelivr.net/npm/pretendard@';

function staticCheck(src) {
  const err = [], warn = [];
  const mm = src.match(/<script type="application\/json" id="meta">([\s\S]*?)<\/script>/);
  let meta = null;
  if (!mm) err.push('meta 가 없습니다 — <script type="application/json" id="meta"> (date·key·title·feel·numbers)');
  else {
    try { meta = JSON.parse(mm[1]); } catch (e) { err.push('meta 가 JSON 이 아닙니다: ' + e.message); }
  }
  if (meta) {
    ['date', 'key', 'title', 'feel'].forEach(k => { if (!meta[k]) err.push('meta.' + k + ' 가 비었습니다'); });
    if (meta.date && !/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) err.push('meta.date 는 2026-12-09 꼴로');
    if (meta.key && !/^hard:[a-z0-9-]+$/.test(meta.key)) err.push('meta.key 는 hard:영문-이름 (hard.json 의 키)');
    (meta.numbers || []).forEach((n, i) => { if (!n.v || !/^https:\/\//.test(n.url || '')) err.push('meta.numbers[' + i + '] 는 v 와 https 원문 주소가 함께'); });
  }
  const nums = (meta && meta.numbers) || [];
  const code = src.replace(/<script type="application\/json"[\s\S]*?<\/script>/g, '');

  /* ② 밖으로 */
  const OUT = [[/\bfetch\s*\(/, 'fetch'], [/XMLHttpRequest/, 'XMLHttpRequest'], [/WebSocket/, 'WebSocket'], [/sendBeacon/, 'sendBeacon'],
    [/<form[^>]*\baction\s*=/i, 'form action'], [/<iframe/i, 'iframe'], [/<script[^>]+\bsrc\s*=/i, '바깥 script'],
    [/<img[^>]+src\s*=\s*["']?https?:/i, '바깥 그림'], [/import\s*\(/, 'import()'], [/\beval\s*\(|new Function\s*\(/, 'eval']];
  OUT.forEach(([re, nm]) => { if (re.test(code)) err.push('「' + nm + '」 — 도구는 밖으로 아무것도 보내지 않습니다 (적은 것은 그 폰에만)'); });
  (code.match(/<link[^>]+href\s*=\s*["']([^"']+)["']/gi) || []).forEach(l => {
    const u = l.match(/href\s*=\s*["']([^"']+)["']/i)[1];
    if (/^https?:/.test(u) && u.indexOf(FONT) !== 0) err.push('바깥 link 「' + u + '」 — 글꼴(Pretendard)만 됩니다');
  });
  (code.match(/localStorage\.(?:get|set|remove)Item\(\s*([^,)]+)/g) || []).forEach(c => {
    const arg = c.replace(/^[^(]+\(\s*/, '');
    if (!/^['"`]apex/.test(arg)) err.push('localStorage 키 「' + arg + '」 — 「apex…:」 로 시작하게 (다른 도구와 안 섞이게)');
  });
  const urls = nums.map(n => n.url);
  (code.match(/<a[^>]+href\s*=\s*["'](https?:[^"']+)["']/gi) || []).forEach(a => {
    const u = a.match(/href\s*=\s*["'](https?:[^"']+)["']/i)[1];
    if (urls.indexOf(u) < 0) err.push('바깥 링크 「' + u + '」 — meta.numbers 의 원문 주소만 걸 수 있습니다');
  });

  /* ③ 글 — 눈에 보이는 글 + 스크립트 안의 한글 문자열 */
  const body = code.replace(/<style[\s\S]*?<\/style>/gi, '');
  const scripts = (body.match(/<script[\s\S]*?<\/script>/gi) || []).join('\n');
  const visible = body.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<a[^>]*>[\s\S]*?<\/a>/gi, ' ')
    .replace(/<[^>]+>/g, '\n').replace(/&nbsp;/g, ' ').split(/\n+/).map(s => s.trim()).filter(s => /[가-힣]/.test(s));
  const strs = [];
  scripts.replace(/(['"`])((?:\\.|(?!\1)[^\\\n])*[가-힣](?:\\.|(?!\1)[^\\\n])*)\1/g, (m, q, t) => { strs.push(t.replace(/<[^>]+>/g, ' ')); return m; });
  visible.concat(strs).forEach((t, i) => checkText('글[' + i + '] 「' + t.slice(0, 18) + '…」', t, null, nums, err, warn));
  return { err, warn, meta };
}

async function browserCheck(file) {
  const { chromium } = require('playwright');
  const b = await chromium.launch();
  const err = [];
  try {
    for (const scheme of ['light', 'dark']) {
      for (const w of [360, 390]) {
        const ctx = await b.newContext({ viewport: { width: w, height: 800 }, colorScheme: scheme });
        await ctx.route(/^https?:/, r => (r.request().url().indexOf(FONT) === 0 ? r.continue() : r.abort()));
        const p = await ctx.newPage();
        const bad = [];
        p.on('pageerror', e => bad.push(e.message));
        p.on('console', m => { if (m.type() === 'error' && !/pretendard|net::ERR/i.test(m.text())) bad.push(m.text()); });
        await p.goto('file://' + path.resolve(file));
        await p.waitForTimeout(300);
        const btns = await p.$$('button:visible, [role=button]:visible');
        for (const bt of btns.slice(0, 40)) { try { await bt.click({ timeout: 800 }); } catch (e) { /* 가려진 단추는 건너뜀 */ } }
        await p.waitForTimeout(200);
        const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (over > 1) err.push(scheme + ' ' + w + 'px: 옆으로 ' + over + 'px 넘칩니다');
        bad.forEach(m => err.push(scheme + ' ' + w + 'px: 오류 — ' + m));
        await ctx.close();
      }
    }
  } finally { await b.close(); }
  return err;
}

module.exports = { staticCheck, browserCheck };

if (require.main === module) {
  const file = process.argv[2];
  if (!file || !fs.existsSync(file)) { console.error('쓰는 법: node daily-one/tools/check.js <도구.html> [--no-browser]'); process.exit(2); }
  const r = staticCheck(fs.readFileSync(file, 'utf8'));
  (async () => {
    if (!process.argv.includes('--no-browser')) r.err.push(...await browserCheck(file));
    r.warn.forEach(w => console.log('⚠ ' + w));
    r.err.forEach(e => console.log('✗ ' + e));
    console.log(r.err.length ? '✗ ' + r.err.length + '건 — 고치고 다시' : '✓ 도구 점검 통과 — ' + (r.meta && r.meta.title));
    process.exit(r.err.length ? 1 : 0);
  })().catch(e => { console.error(e); process.exit(1); });
}

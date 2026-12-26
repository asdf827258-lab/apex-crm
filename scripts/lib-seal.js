/* lib-seal.js — 점검이 <b>바깥을 못 보게</b> 막는 자 (판 X1210)

   사장님 규칙 — 「점검이 사장님 진짜 서버를 읽지 않는다」 · CLAUDE.md 7번 「서버를 아껴 쓴다」.

   왜 — 브라우저를 띄우는 점검 580개 중 <b>114개가 바깥을 안 막고</b> 있었습니다. 그 가운데
   다섯은 진짜 주소(miakdhxtqofpndtlyzxa.supabase.co · netlify.app)를 글에 쥐고 있습니다.
   점검 한 판이 745가지라, 한 번 새면 무료 한도를 그대로 깎습니다(실제로 세 배 넘겨 로그인까지
   막힌 적이 있습니다).

   ★ 막는 곳은 <b>여기 하나</b>입니다 (5번) — 점검 114개를 하나씩 고치지 않습니다.
     `run-checks.js` 가 점검을 띄울 때 `node --require scripts/lib-seal.js` 로 먼저 읽힙니다.

   어떻게 — 둘입니다.
     ① APEX_SEAL=block (CI 기본) : 브라우저를 <b>죽은 대리서버</b>로 띄웁니다. 127.0.0.1 · localhost
        만 지나가고 나머지는 연결 자체가 안 됩니다. 점검이 제 route 를 뒤에 걸어도 <b>못 뚫습니다</b>
        (route 는 그물보다 앞이지만, fulfill 은 바깥을 안 건드리므로 견본 세우기는 그대로 됩니다).
     ② APEX_SEAL=log : 아무것도 막지 않고 <b>어디를 부르는지 적기만</b> 합니다 — 막기 전에 재려고.

   ⚠ 빠져나가는 길 (8번 「예외는 코드에 한 줄 적어」) — 점검 파일 안에
      「바깥봄OK」 이라 적은 주석 한 줄을 두면 그 점검만 바깥을 봅니다.
      왜 봐야 하는지도 그 줄에 적으십시오 — 까닭 없는 줄은 check-seal 이 웁니다.
*/
'use strict';
var fs = require('fs'), path = require('path');
var MODE = String(process.env.APEX_SEAL || '').toLowerCase();
if (MODE !== 'block' && MODE !== 'log') return;

/* 지금 도는 점검이 빠져나가기로 적어 두었나 */
var who = '';
try { who = process.argv[1] || ''; } catch (e) {}
var FREE = [], WHY = '';
/* ★ 빠져나가는 길은 <b>그 주소만</b> 엽니다 — 「바깥봄OK: a.com b.com — 까닭」.
   주소를 안 적으면 아무 것도 안 열립니다 — 「둘 다 받는다」 와 「아무거나 받는다」 는 다릅니다 (8번).
   사장님 서버(*.supabase.co · *.netlify.app)는 적어도 안 열립니다 — 그것이 이 자의 기본값입니다. */
var NEVER = /(^|\.)(supabase\.co|netlify\.app)$/i;
/* ★ 두 번째 길 — <b>route 를 아예 걸지 말 것</b>. 한 가지 점검(check-uiprint)은 인쇄 창을
   about:blank 로 여는데, 그 칸에 route 를 걸면 <b>하위 파일이 안 내려와</b> 멀정한 것이 깨집니다
   (그 자 머리글에 이미 적혀 있습니다). 그런 자는 「막지말기: 까닭」 을 적어 빠집니다.
   ⚠ 빠졌다고 끝이 아닙니다 — check-seal 이 그 자를 <b>직접 돌려</b> 사장님 서버를
   부르는지 재어 봅니다. 부르면 빨간불입니다 (8번). */
var SKIP = false, SKIPWHY = '';
/* ★ <b>열어 두는 주소는 여기 한 곩입니다</b> (5번) — 앱이 제 입으로 불러 쓰는
   <b>라이브러리·글꼴</b>뿐입니다. 사장님 자료가 없고 사장님 한도를 깎지 않습니다.
   왜 여는가 — 제안서·PDF 를 다루는 자 열여섯은 <b>pdf.js 가 있어야</b> 「뽑아 낸 PDF 를
   다시 읽는」 왜복 시험을 합니다 (CLAUDE.md 4-1번). 파일 열여섯에 예외를 흔뿌리면
   나중에 어느 것이 왜 열려 있는지 아무도 모릅니다.
   ⚠ 여기에 <b>사장님 서버를 적을 수 없습니다</b> — NEVER 가 먼저 걸러냅니다. check-seal 이 봅니다. */
var LIB = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'unpkg.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];


try {
  if (who && fs.existsSync(who)) {
    var src = fs.readFileSync(who, 'utf8');
    var sk = src.match(/막지말기\s*:?\s*([^\n*]*)/);
    if (sk) { SKIP = true; SKIPWHY = (sk[1] || '').trim(); }
    var m = src.match(/바깥봄OK\s*:?\s*([^\n*]*)/);
    if (m) {
      WHY = (m[1] || '').trim();
      (WHY.split(/[\s,]+/) || []).forEach(function (t) {
        if (/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/i.test(t) && !NEVER.test(t)) FREE.push(t);
      });
    }
  }
} catch (e) {}

var LOCAL = /^(127\.0\.0\.1|localhost|\[::1\]|0\.0\.0\.0)$/;
function hostOf(u) { try { return new URL(u).hostname; } catch (e) { return ''; } }
function isLocal(u) { var h = hostOf(u); return !h || LOCAL.test(h); }

/* ★ <b>부르려 한 것</b>과 <b>진짜 닿은 것</b>을 따로 적습니다 — 둘을 섞으면
   「이름 풀이가 끊겨 못 닿았다」 와 「닿았다」 를 못 가릅니다 (1번 · 모름과 0 을 가른다). */
var seen = Object.create(null), got = Object.create(null);
function note(u) {
  var h = hostOf(u); if (!h || LOCAL.test(h)) return;
  if (!seen[h]) { seen[h] = 0; }
  seen[h]++;
}
function reach(u) {
  var h = hostOf(u); if (!h || LOCAL.test(h)) return;
  if (!got[h]) { got[h] = 0; }
  got[h]++;
}
process.on('exit', function () {
  var ks = Object.keys(seen); if (!ks.length) return;
  var gs = Object.keys(got);
  var line = path.basename(who) + '\t' + ks.map(function (k) { return k + '(' + seen[k] + ')'; }).join(' ')
           + '\t' + (gs.length ? gs.map(function (k) { return k + '(' + got[k] + ')'; }).join(' ') : '-');
  if (process.env.APEX_SEAL_OUT) { try { fs.appendFileSync(process.env.APEX_SEAL_OUT, line + '\n'); } catch (e) {} }
  else { try { process.stderr.write('[seal] ' + line + '\n'); } catch (e) {} }
});

/* ★ playwright 를 <b>지금</b> 읽지 않습니다 — 브라우저 안 띄우는 점검 165개까지 매번 읽으면
   그만큼 느려집니다. 점검이 <b>제 입으로 require('playwright') 할 때</b> 그자리에서 붙입니다. */
var Module = require('module'), _load = Module._load;
var dressed = new WeakSet();
Module._load = function (req, parent, isMain) {
  var m = _load.apply(this, arguments);
  try {
    if ((req === 'playwright' || req === 'playwright-core' || req === '@playwright/test') && m && !dressed.has(m)) {
      dressed.add(m); dress(m);
    }
  } catch (e) {}
  return m;
};

function dress(pw) {
  /* ★ 여기서 막습니다 — <b>대리서버를 건드리지 않습니다</b>.
     처음에는 죽은 대리서버로 띄웠는데, 그러면 이 컨테이너의 진짜 대리서버까지 덮어 버려
     열어 준 주소도 TLS 에서 막혔습니다(ERR_CERT_AUTHORITY_INVALID). 그래서 <b>그물 위</b>에서
     막습니다 — Playwright 의 route 로, 막을 것은 abort, 보낼 것은 fallback 으로 점검 제 손에 넘깁니다.
     ★ 점검이 제 route 를 뒤에 걸면 그쪽이 앞섭니다. 그래서 <b>점검이 route 를 걸 때마다 제 자를 그 위에
       다시 얹습니다</b> — 그래야 뚫리지 않습니다. */
  function ok(u) {
    if (!u) return true;
    if (/^(data|blob|about|file|chrome|chrome-extension|devtools):/i.test(u)) return true;
    var h = hostOf(u);
    if (!h || LOCAL.test(h)) return true;
    if (NEVER.test(h)) return false;           /* 사장님 서버는 적어 두어도 안 열립니다 */
    var all = LIB.concat(FREE);
    for (var i = 0; i < all.length; i++) {
      var f = all[i];
      if (h === f || h.slice(-(f.length + 1)) === '.' + f) return true;
    }
    return false;
  }

  /* ★ <b>막을 때는 끊지 않고 빈 응답을 돌려줍니다.</b> 바깥으로는 한 바이트도 안 나가지만,
     끊으면 <b>앱이 다시 부릅니다</b> — 그 되부르기가 check-cusrrn 의 「주민번호를 담고 지우는 동안
     바깥으로 나간 요청이 없다」 창 안으로 들어와, 멀정한 자가 새는 것처럼 보였습니다 (8번).
     ⚠ 빈 목록([])은 「0건」 이지 「모름」 이 아닙니다 (1번) — 그게 중한 자는 제 손으로
     견본 서버를 세우고, 그쪽이 앞서므로 이 빈 응답은 그 자에겐 닿지 않습니다. */
  function deny(r) {
    try {
      return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' });
    } catch (e) {
      try { return r.abort('blockedbyclient'); } catch (e2) { try { return r.abort(); } catch (e3) {} }
    }
  }

  function arm(obj) {
    if (SKIP) return Promise.resolve(obj);
    if (!obj || typeof obj.route !== 'function' || obj.__sealArmed === 'x') return Promise.resolve(obj);
    var raw = obj.__sealRaw || (obj.__sealRaw = obj.route.bind(obj));
    function put() {
      return raw('**://**', function (r) {
        var u = ''; try { u = r.request().url(); } catch (e) {}
        try { note(u); } catch (e) {}
        if (MODE !== 'block' || ok(u)) { try { return r.fallback(); } catch (e) { try { return r.continue(); } catch (e2) {} return; } }
        /* ★ 막을 주소인데 <b>점검이 제 route 를 걸어 두었으면</b> 바로 끊지 않습니다 —
           가짜 서버를 세우는 길(fulfill)까지 끊으면 멀쩡한 점검이 깨집니다 (8번 「헛것을 잡지 않는다」).
           대신 그 자리에서 <b>바깥으로 내보내는 길(continue)만</b> 끊습니다. */
        /* ★ 쌓 자가 칸 자보다 앞서는데, 점검은 보통 <b>칸</b>에만 route 를 걑니다.
           그래서 둘을 함께 셌니다 — 안 그러면 쌓 쪽에서 먼저 끊겨 견본이 안 서졌습니다. */
        var others = (obj.__sealOthers || 0);
        try { var cx = (typeof obj.context === 'function') ? obj.context() : null; if (cx && cx.__sealOthers) others += cx.__sealOthers; } catch (e) {}
        if (others > 0) {
          try {
            var c0 = r.continue.bind(r);
            r.continue = function () { try { return deny(r); } catch (e) { return c0.apply(null, arguments); } };
            void c0;
          } catch (e) {}
          try { return r.fallback(); } catch (e) {}
        }
        return deny(r);
      });
    }
    if (!obj.__sealWrapped) {
      obj.__sealWrapped = true;
      obj.__sealOthers = 0;
      obj.route = function () {
        var args = arguments;
        obj.__sealOthers++;
        return Promise.resolve(raw.apply(null, args)).then(function (v) {
          /* 점검이 건 route 위에 제 자를 다시 얹습니다 */
          return put().then(function () { return v; }, function () { return v; });
        });
      };
    }
    return put().then(function () { return obj; }, function () { return obj; });
  }

  /* ★ route 를 안 거는 자(막지말기)를 위한 길 — <b>브라우저 속 주소 막기</b>(CDP Network.setBlockedURLs).
     이름 풀이로는 못 막습니다 — 이 컨테이너는 대리서버를 지나므로 <b>이름을 대리서버가 풉니다</b>.
     route 가 아니므로 about:blank 창의 하위 파일을 흔들지 않습니다. 사장님 서버만 적습니다. */
  function cdpBlock(pg) {
    if (MODE !== 'block') return;
    /* ★ <b>route 를 안 거는 자(막지말기)에게만</b> 겁니다. 모두에게 걸었더니 점검이 제 손으로
       세우던 가짜 응답(fulfill)까지 끊겨, 앱이 다시 부르기를 되풀이해 check-boot 의
       「홈 처음 25번」 이 318번이 됐습니다 — 멀쩡한 자를 깨뜨리는 것입니다 (8번). */
    if (!SKIP) return;
    try {
      var c = pg.context && pg.context();
      if (!c || typeof c.newCDPSession !== 'function') return;
      c.newCDPSession(pg).then(function (sess) {
        return sess.send('Network.enable').then(function () {
          return sess.send('Network.setBlockedURLs', { urls: ['*supabase.co/*', '*supabase.co', '*netlify.app/*', '*netlify.app'] });
        });
      }).catch(function () {});
    } catch (e) {}
  }

  function watch(ctx) {
    try { ctx.on('page', function (pg) { cdpBlock(pg); if (!SKIP) arm(pg); }); } catch (e) {}
    try { ctx.on('request', function (rq) { try { note(rq.url()); } catch (e) {} }); } catch (e) {}
    /* 응답이 실제로 온 것만 「닿았다」 로 적습니다 */
    try { ctx.on('response', function (rs) { try { if (rs.status()) reach(rs.url()); } catch (e) {} }); } catch (e) {}
    try {
      var np = ctx.newPage;
      if (typeof np === 'function' && !ctx.__sealNP) {
        ctx.__sealNP = true;
        ctx.newPage = function () { return np.apply(ctx, arguments).then(function (pg) { cdpBlock(pg); return arm(pg).then(function () { return pg; }); }); };
      }
    } catch (e) {}
    return arm(ctx).then(function () { return ctx; });
  }

  function hook(b) {
    try { b.on('request', function () {}); } catch (e) {}
    try {
      var nc = b.newContext;
      if (typeof nc === 'function' && !b.__sealNC) {
        b.__sealNC = true;
        b.newContext = function () { return nc.apply(b, arguments).then(function (c) { return watch(c).then(function () { return c; }); }); };
      }
      var np = b.newPage;
      if (typeof np === 'function' && !b.__sealNP) {
        b.__sealNP = true;
        b.newPage = function () { return np.apply(b, arguments).then(function (pg) {
          try { var c = pg.context && pg.context(); if (c) watch(c); } catch (e) {}
          cdpBlock(pg);
          return arm(pg).then(function () { return pg; }); }); };
      }
    } catch (e) {}
    return b;
  }

  /* ★ 둘째 겹 — <b>이름 풀이에서 사장님 서버를 끊습니다</b>. route 를 안 거는 자(막지말기)에게도
     이것은 걸립니다. 브라우저가 띄워질 때 박히므로 점검이 route 로도, fulfill 로도 못 되돌립니다.
     ⚠ 여기 적는 것은 <b>사장님 서버뿐</b>입니다 — 바깥 라이브러리까지 여기서 끊으면
     「바깥봄OK」 로 열어 준 주소도 같이 죽습니다 (8번 「헛것을 잡지 않는다」). */
  function noDns(opts) {
    if (MODE !== 'block') return opts;
    opts = Object.assign({}, opts || {});
    var a = (opts.args || []).slice();
    if (!a.some(function (x) { return /--host-resolver-rules/.test(String(x)); })) {
      a.push('--host-resolver-rules=MAP *.supabase.co ~NOTFOUND,MAP *.netlify.app ~NOTFOUND');
    }
    opts.args = a;
    return opts;
  }

  ['chromium', 'firefox', 'webkit'].forEach(function (name) {
    var bt = pw[name]; if (!bt || typeof bt.launch !== 'function') return;
    var launch = bt.launch.bind(bt), persist = bt.launchPersistentContext ? bt.launchPersistentContext.bind(bt) : null;
    bt.launch = function (opts) { return launch(noDns(opts)).then(hook); };
    if (persist) bt.launchPersistentContext = function (dir, opts) { return persist(dir, noDns(opts)).then(function (c) { return watch(c).then(function () { return c; }); }); };
  });
}

if (MODE === 'block' && FREE.length && process.env.APEX_SEAL_VERBOSE) {
  try { process.stderr.write('[seal] ' + path.basename(who) + ' 는 바깥봄OK — ' + FREE.join(' ') + ' · ' + (WHY || '까닭 안 적힘') + '\n'); } catch (e) {}
}

/* ═══ 표 한 줄이 몇 바이트인가 — 셈하는 곳은 여기 하나입니다 (5번 · 판 X1220) ═══

   사장님 말씀 (2026-11-29) 「다른 세션에서 계속 메인세션을 분석할 수 있도록 만들어」.

   scan.js 가 제 입으로 <b>「아직 못 재는 것: 바이트」</b> 라고 적어 두었습니다 —
   「표를 몇 번 읽나」 는 재는데 「몇 바이트 받나」 를 못 재, 구독 요금을 셈할 수
   없었습니다(docs/구독_5000명_시뮬레이션.md). 가짜 client 가 빈 배열을 돌려주기
   때문입니다. 그래서 <b>고른 칸</b>만 적어 두고, <b>진짜 너비</b>와 곱합니다.

   너비는 docs/표한줄바이트.tsv — 사장님 표에서 재어 적어 둔 것입니다.

   ⚠ 지어내지 않습니다 (1번) — 너비를 모르는 표·칸은 <b>셈에 안 넣고 모른다고 적습니다</b>.
   ⚠ 압축 전입니다. 오가는 길에서는 gzip 으로 줄어듭니다 — 특히 JSON 의 칸 이름.
   ⚠ 코드가 건 <b>줄 상한</b>(limit·range) 기준입니다. 진짜 줄 수는 사람마다 다릅니다.

   쓰는 곳 — scripts/scan.js (③ 서버) · scripts/check-bytes.js (기준선 지키기)       */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const TSV = path.join(ROOT, 'docs', '표한줄바이트.tsv');

/* 가짜 supabase — <b>부른 수 · 고른 칸 · 줄 상한</b>을 적습니다. 서버는 안 부릅니다. */
const STUB = () => {
  window.__SB = { from: {}, rpc: {}, q: [] };
  const chain = (t) => { const o = {}, me = { t: t, cols: '', rows: 0, kinds: [] };
    ['neq','is','gt','gte','lt','lte','order','single','maybeSingle',
     'or','not','filter','match','ilike','contains','overlaps','csv','insert','update','upsert','delete',
     'returns','abortSignal','throwOnError'].forEach(k => o[k] = function () { return o; });
    /* ★ <b>어느 갈래를 골랐나</b>도 적습니다 (판 X1220).
       saved_reports.content 은 갈래마다 두께가 크게 다릅니다 —
       client_meta 304B · ai_report 1,867B · bojang 18,435B. 갈래를 모르고
       평균(1,099B)으로 셀었더니 1,000줄짜리 한 자리가 <b>세 배로 부풀어</b>
       있었습니다. 부풀리지 않습니다 (1번). */
    o.eq = function (c, v) { if (c === 'kind' && typeof v === 'string') me.kinds = [v]; return o; };
    o['in'] = function (c, v) { if (c === 'kind' && v && v.length) me.kinds = [].slice.call(v); return o; };
    o.select = function (c) { if (typeof c === 'string') me.cols = c; return o; };
    o.limit = function (n) { me.rows = Math.max(me.rows, +n || 0); return o; };
    o.range = function (a, b) { me.rows = Math.max(me.rows, (+b || 0) - (+a || 0) + 1); return o; };
    o.then = (res) => { try { window.__SB.q.push({ t: me.t, cols: me.cols, rows: me.rows, kinds: me.kinds }); } catch (e) {}
      return Promise.resolve({ data: [], error: null }).then(res); };
    o.catch = () => o; return o; };
  window.supabase = { createClient: () => ({
    from: (t) => { window.__SB.from[t] = (window.__SB.from[t] || 0) + 1; return chain(t); },
    rpc: (n) => { window.__SB.rpc[n] = (window.__SB.rpc[n] || 0) + 1; return chain('rpc:' + n); },
    auth: { getSession: () => Promise.resolve({ data: { session: { user: { id: 'u1', email: 'a@b.c' } } }, error: null }),
            getUser: () => Promise.resolve({ data: { user: { id: 'u1', email: 'a@b.c' } }, error: null }),
            onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
            signOut: () => Promise.resolve({}) },
    channel: () => ({ on() { return this; }, subscribe() { return this; } }), removeChannel() {} }) };
  window.fetch = () => Promise.reject(new Error('끊음'));
};

function widths() {
  if (!fs.existsSync(TSV)) return null;
  const m = {};
  fs.readFileSync(TSV, 'utf8').split('\n').forEach((L) => {
    if (!L || L.charAt(0) === '#') return;
    const p = L.split('\t'); if (p.length < 3) return;
    (m[p[0]] = m[p[0]] || {})[p[1]] = +p[2] || 0;
  });
  return m;
}

/* 한 줄 몇 바이트 — 모르면 <b>null</b>(모름). 0 과 다릅니다 (1번) */
/* kinds 를 주면 content 는 <b>그 갈래의 너비</b>로 재고, 여럿이면 제일 넓은 것으로 재어
   상한을 지킵니다. 갈래를 모르거나 재어 둔 갈래가 없으면 평균을 씁니다. */
function rowBytes(W, t, cols, kinds) {
  const w = W && W[t]; if (!w) return null;
  const 너비 = (k) => {
    if (k !== 'content' || !kinds || !kinds.length) return w[k];
    let best = null;
    kinds.forEach((kd) => { const v = w['content@' + kd]; if (v != null && (best == null || v > best)) best = v; });
    return best != null ? best : w[k];
  };
  if (!cols || cols === '*') return w['*'] != null ? w['*'] : null;
  let sum = 0, miss = 0;
  String(cols).split(',').forEach((c) => {
    const raw = c.trim().replace(/\(.*\)/, '');
    if (!raw) return;
    /* ★ 알아볼 수 없는 글자는 <b>조용히 버리지 않습니다</b> — 버렸더니 모르는 칸이
       0바이트로 셀여 「다 알고 있다」 고 거짓말을 했습니다 (1번). */
    const k = raw.replace(/[^A-Za-z0-9_]/g, '');
    if (!k || w[k] == null) { miss++; return; }
    sum += 너비(k);
  });
  return miss ? null : sum;
}

function calc(q) {
  const W = widths();
  let tot = 0, 모름 = 0; const 자리 = [], 모름표 = {};
  (q || []).forEach((x) => {
    const per = rowBytes(W, x.t, x.cols, x.kinds);
    if (per == null) { 모름++; 모름표[x.t] = (모름표[x.t] || 0) + 1; return; }
    const n = x.rows > 0 ? x.rows : 1;
    tot += per * n; 자리.push({ t: x.t, n: n, b: per * n, k: (x.kinds || []).join('+') });
  });
  자리.sort((a, b) => b.b - a.b);
  return { bytes: tot, kb: Math.round(tot / 1024), 모름: 모름,
           모름표: Object.keys(모름표).sort((a, b) => 모름표[b] - 모름표[a]),
           큰자리: 자리.slice(0, 4).map((z) => z.t + (z.k ? '(' + z.k + ')' : '') + ' ' + z.n + '줄 ' + Math.round(z.b / 1024) + 'KB'),
           전부: 자리 };
}

module.exports = { STUB, widths, rowBytes, calc, TSV };

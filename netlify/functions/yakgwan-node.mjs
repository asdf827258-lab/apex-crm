/*
 * 🧭 상품전략기 「🔎 약관 분석」 — Node 에서만 열리는 공시실 중계 (판 X613 · 사장님 말씀 「못 읽는 회사들은 어떻게 읽을지 계획을 짜고 구성해봐」)
 * ════════════════════════════════════════════════════════════════════════
 *   POST /api/yakgwan-node   {action:'companies'}              → {slugs:[…]}
 *                            {action:'find', slug, q}          → {items:[{title,period,ref}]}
 *                            {action:'pdf',  slug, ref}        → 약관 PDF 를 그대로 흘려보냄(저장 안 함)
 *   Authorization: Bearer <CRM 로그인 토큰>  — 로그인한 팀원만.
 *
 * ── 왜 따로 있나 ─────────────────────────────────────────────────────
 * 26곳은 Supabase 서버 함수 insight-yakgwan(Deno · 서울)이 연다. 그런데 몇 곳은 거기서 안 열린다
 * (2026-11-10 시험): DB생명은 TLS 인사를 Deno(rustls)가 거절하고, AIG손보는 서울 클라우드에서 목록이 40초 넘게 안 온다.
 * 둘 다 Node 에선 된다(사장님 PC 에서 2026-11-29 다시 확인 — DB생명 3.6MB · AIG 9.4MB). 그래서 Node 인 여기서 연다.
 * 어댑터 코드는 app/insight-adapters-node.js 한 곳(사장님 PC edge/bundle.mjs 가 만든다 · 화면 규격은 insight-yakgwan 과 같다).
 *
 * ── 지켜야 할 선 ──────────────────────────────────────────────────────
 * · 공개 공시실 약관만. 로그인·CAPTCHA·웹 방화벽·봇 차단을 넘지 않는다(한화손보·메리츠는 그래서 여기 없다 — 사람이 받아 「PDF 고르기」).
 * · 원수사 약관을 서버에 두지 않는다(CLAUDE.md 9번) — 받는 대로 화면으로 흘려보내기만 한다.
 * · 어댑터가 부르는 호스트 밖으로는 안 나간다(열린 중계가 되지 않게).
 */
import A from '../../app/insight-adapters-node.js';

const SB_URL = process.env.SUPABASE_URL || 'https://miakdhxtqofpndtlyzxa.supabase.co';
const SB_KEY = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_KEY || '';
const J = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

async function who(req) {
  const tok = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  const key = req.headers.get('apikey') || SB_KEY;
  if (!tok || !key) return null;
  try {
    const r = await fetch(SB_URL + '/auth/v1/user', { headers: { apikey: key, Authorization: 'Bearer ' + tok } });
    if (!r.ok) return null;
    const u = await r.json(); return u && u.id ? u : null;
  } catch (e) { return null; }
}

// 미리보기 배포(deploy-preview-N--…)에서만 — 로그인 없이 「이 서버에서 그 공시실이 열리나」 만 잰다(목록 수 · PDF 크기만, 본문은 안 줌)
async function probe(url) {
  const slug = url.searchParams.get('probe'), q = url.searchParams.get('q') || '';
  const a = A[slug]; if (!a) return J(404, { error: '없는 회사', slugs: Object.keys(A) });
  const t0 = Date.now(); const out = { slug, q };
  try {
    const items = await a.find(q); out.find = items.length; out.ms_find = Date.now() - t0; out.first = items[0] ? items[0].title + ' | ' + items[0].period : '';
    if (items[0]) { const r = await a.pdf(items[0].ref); const b = new Uint8Array(await r.arrayBuffer()); out.pdf = { status: r.status, mb: +(b.length / 1048576).toFixed(1), head: String.fromCharCode(...b.slice(0, 5)) }; }
  } catch (e) { out.error = String(e && e.message || e); }
  out.ms = Date.now() - t0;
  return J(200, out);
}

export default async (req) => {
  const url = new URL(req.url);
  if (req.method === 'GET' && url.searchParams.get('probe') && /^deploy-preview-\d+--/.test(url.hostname)) return probe(url);
  if (req.method !== 'POST') return J(405, { error: 'POST 만' });
  const me = await who(req);
  if (!me) return J(401, { error: '로그인이 필요해요' });
  let b = {}; try { b = await req.json(); } catch (e) { return J(400, { error: '요청 형식' }); }
  if (b.action === 'companies') return J(200, { slugs: Object.keys(A) });
  const a = A[b.slug]; if (!a) return J(404, { error: '이 중계에 없는 회사예요' });
  try {
    if (b.action === 'find') {
      const items = await a.find(String(b.q || '').slice(0, 120));
      return J(200, { items: (items || []).slice(0, 30) });
    }
    if (b.action === 'pdf') {
      const r = await a.pdf(b.ref || {});
      const h = new URL(r.url || 'http://x/').hostname;
      if (r.url && !(a.hosts || []).includes(h)) return J(400, { error: '허용 밖 주소' });
      if (!r.ok) return J(502, { error: '공시실 ' + r.status });
      const hd = { 'content-type': 'application/pdf', 'cache-control': 'no-store' };
      const len = r.headers.get('content-length'); if (len) hd['content-length'] = len;
      return new Response(r.body, { status: 200, headers: hd });
    }
  } catch (e) { return J(502, { error: '공시실을 못 열었어요 — ' + String(e && e.message || e).slice(0, 160) }); }
  return J(400, { error: '모르는 action' });
};

export const config = { path: '/api/yakgwan-node' };

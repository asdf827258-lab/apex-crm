/* ════════════════════════════════════════════════════════════════════════
   메타 리드 양식에서 들어온 사람을 받아 온다

   사장님 결정 2026-11-29 — 「1번으로 가자, 리드형식으로 가자」.

   ⚠️ 왜 바꾸나. 지금은 광고 → 랜딩 → 카톡 단추 → 직원 수기, <b>문이 넷</b>
      이고 그중 카톡 단추가 잠겨 있습니다(30일에 1번). 리드 양식은 인스타
      안에서 이름·연락처를 바로 받아 <b>문이 하나</b>입니다.

   하는 일은 하나뿐입니다 — 메타에 물어 ad_leads 에 upsert.
   넘기는 것은 사람이 합니다(광고성과 화면 「넘길 차례」). 아무에게나
   꽂지 않습니다 (1번).

   ── 지어내지 않기 위해 둔 문지기 (ad-spend.js 와 같은 넷) ──────────────

   ① <b>토큰이 없으면 한 줄도 안 씁니다.</b> 리드가 0건인 것과 못 물어본
      것은 다릅니다 — 0 으로 적으면 화면이 「아무도 안 왔다」 로 읽습니다.
   ② <b>양식 이름을 지어내지 않습니다.</b> 메타가 주는 field_data 의
      name 을 그대로 쓰고, 못 알아본 답은 answers 에 통째로 담습니다.
      이름·연락처 칸에 엉뚱한 답을 넣느니 비워 둡니다.
   ③ <b>같은 리드를 두 번 받지 않습니다.</b> 메타의 lead_id 위로 upsert
      합니다 — 며칠을 다시 받아도 덮어쓰기만 됩니다 (5-1번).
   ⑤ <b>열쇠 없이 주소로 부르면 한 줄도 안 씁니다 — 「재 보기」 로 돕니다.</b>
      예약 실행과 CRON_SECRET 을 쥔 호출만 실제로 적습니다. 리드에는
      고객 실명과 연락처가 들어 있어, 이 문이 제일 중요합니다.

   ⛔ <b>주민등록번호는 양식에서 받지 않습니다.</b> 받아도 안 적습니다 —
      그 번호는 기기 안 금고에만 둡니다 (CLAUDE.md 3번).
   ★ 적는 자리는 migration_89_ad_lead.sql 에 적혀 있습니다. 칸 이름을
     여기서 짐작하지 않았습니다.

   ── 사장님 손이 가야 하는 것 ─────────────────────────────────────────

   META_PAGE_TOKEN  (필수) 페이지 토큰. <b>leads_retrieval</b> 권한이
                    있어야 합니다 — 광고 토큰(META_ADS_TOKEN)과 <b>다릅니다</b>.
                    광고를 읽는 권한으로는 리드를 못 꺼냅니다.
   META_PAGE_ID     (선택) 안 넣으면 토큰에게 「네가 어느 페이지냐」 묻고
                    <b>하나뿐일 때만</b> 그것을 씁니다. 여럿이면 지어
                    고르지 않고 목록을 돌려 드립니다 (1번).
   SUPABASE_SERVICE_ROLE_KEY (필수 · 이미 있습니다)
   CRON_SECRET      (선택) 없어도 새지 않습니다 — 「재 보기만」 으로 돕니다.

   ★ <b>이 저장소는 공개입니다.</b> 토큰도 페이지 번호도 코드에 적지
     않습니다. 환경변수만이 그 값을 둘 자리입니다 (10번).
   ════════════════════════════════════════════════════════════════════════ */

const SB_URL = process.env.SUPABASE_URL || 'https://miakdhxtqofpndtlyzxa.supabase.co';
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const TOKEN  = process.env.META_PAGE_TOKEN || '';
const PAGE   = process.env.META_PAGE_ID || '';
const VER    = process.env.META_API_VER || 'v23.0';
const SECRET = process.env.CRON_SECRET || '';

const DAYS_DEFAULT = 7;
const DAYS_MAX = 90;
const PAGE_MAX = 20;   /* 한 번에 넘길 쪽 수 — 끝없이 돌지 않게 (7번) */

async function graph(path, params) {
  const q = new URLSearchParams(Object.assign({ access_token: TOKEN }, params || {}));
  const r = await fetch('https://graph.facebook.com/' + VER + '/' + path + '?' + q.toString());
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.error) {
    const m = (j && j.error && (j.error.message || j.error.type)) || ('HTTP ' + r.status);
    throw new Error('메타 ' + path.split('/').pop() + ': ' + String(m).slice(0, 200));
  }
  return j;
}

async function sb(path, opts) {
  const r = await fetch(SB_URL + '/rest/v1/' + path, Object.assign({
    headers: {
      apikey: SB_KEY,
      Authorization: 'Bearer ' + SB_KEY,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates'
    }
  }, opts || {}));
  const t = await r.text();
  if (!r.ok) throw new Error(path.split('?')[0] + ' → ' + r.status + ' ' + t.slice(0, 160));
  return t ? JSON.parse(t) : null;
}

/* ── 양식의 답을 우리 칸으로 ──────────────────────────────────────────
   ⚠️ 메타의 기본 칸 이름만 믿고 가져옵니다. 회사가 만든 질문은 이름을
     알 수 없으므로 <b>answers 에 통째로</b> 담고, 이름·연락처 칸에는
     넣지 않습니다 — 엉뚱한 답이 연락처로 들어가면 전화가 안 갑니다 (1번). */
const F_NAME  = ['full_name', 'name', '이름', '성명'];
const F_PHONE = ['phone_number', 'phone', '연락처', '전화번호'];
const F_MAIL  = ['email', '이메일'];
const F_AREA  = ['city', 'state', 'province', '지역', '거주지역'];

function pick(fd, names) {
  for (let i = 0; i < fd.length; i++) {
    const n = String(fd[i].name || '').toLowerCase().trim();
    if (names.indexOf(n) >= 0) {
      const v = (fd[i].values || [])[0];
      if (v != null && String(v).trim()) return String(v).trim();
    }
  }
  return null;
}

/* 성·이름이 따로 오는 양식도 있습니다 */
function nameOf(fd) {
  const one = pick(fd, F_NAME);
  if (one) return one;
  const last = pick(fd, ['last_name']), first = pick(fd, ['first_name']);
  if (last || first) return [last, first].filter(Boolean).join('');
  return null;
}

/* ── 가린 이름 — 화면·대장에 남는 쪽 (CLAUDE.md 3번) ───────────────── */
function maskNm(n) {
  const s = String(n == null ? '' : n).trim();
  if (s.length < 2) return s;
  if (s.length === 2) return s[0] + '○';
  return s[0] + new Array(s.length - 1).join('○') + s[s.length - 1];
}

/* 광고 이름에서 소재 네 자리 — ad-spend.js 와 같은 규칙입니다 (5번) */
function codeOf(s) {
  const m = String(s || '').match(/\b(\d{4})\b/);
  return m ? m[1] : '';
}

exports.handler = async (event) => {
  const started = Date.now();
  const log = [];

  if (!SB_KEY) {
    return { statusCode: 200, body: JSON.stringify({
      ok: false, reason: 'SUPABASE_SERVICE_ROLE_KEY 환경변수가 없습니다.' }) };
  }
  /* ① 토큰이 없으면 한 줄도 안 씁니다 */
  if (!TOKEN) {
    return { statusCode: 200, body: JSON.stringify({
      ok: false, wrote: 0,
      reason: 'META_PAGE_TOKEN 이 없습니다. 리드가 0건인 것과 못 물어본 것은 ' +
              '다르므로 한 줄도 적지 않았습니다.',
      다음: '페이지 토큰(leads_retrieval 권한)을 Netlify 환경변수에 넣으십시오. ' +
            '광고 토큰(META_ADS_TOKEN)으로는 리드를 못 꺼냅니다.' }) };
  }

  const qs = (event && event.queryStringParameters) || {};
  const scheduled = !!(event && (event.headers || {})['x-nf-event'] === 'schedule') ||
                    !!(event && event.body && String(event.body).indexOf('next_run') >= 0);
  /* ⑤ 열쇠 없이 주소로 부르면 재 보기만 */
  const keyed = !!SECRET && qs.key === SECRET;
  const dry = !(scheduled || keyed);

  let days = parseInt(qs.days, 10);
  if (!(days > 0)) days = DAYS_DEFAULT;
  if (days > DAYS_MAX) days = DAYS_MAX;
  const since = Math.floor(Date.now() / 1000) - days * 86400;

  try {
    /* 어느 페이지인가 — 하나뿐일 때만 지어 고르지 않습니다 */
    let pageId = PAGE;
    if (!pageId) {
      const me = await graph('me/accounts', { fields: 'id,name', limit: 25 });
      const list = (me && me.data) || [];
      if (list.length !== 1) {
        return { statusCode: 200, body: JSON.stringify({
          ok: false, wrote: 0,
          reason: '볼 수 있는 페이지가 ' + list.length + '개입니다. 어느 것인지 ' +
                  '지어 고르지 않았습니다.',
          페이지: list.map((p) => ({ id: p.id, name: p.name })),
          다음: 'META_PAGE_ID 환경변수에 쓸 페이지 번호를 넣으십시오.' }) };
      }
      pageId = list[0].id;
      log.push('페이지를 토큰에게 물었습니다 — ' + (list[0].name || pageId));
    }

    /* 양식 목록 */
    const forms = [];
    let fj = await graph(pageId + '/leadgen_forms', { fields: 'id,name,status', limit: 50 });
    for (let g = 0; g < PAGE_MAX; g++) {
      ((fj && fj.data) || []).forEach((f) => forms.push(f));
      const nx = fj && fj.paging && fj.paging.next;
      if (!nx) break;
      const rr = await fetch(nx);
      fj = await rr.json().catch(() => null);
      if (!fj || fj.error) break;
    }
    log.push('양식 ' + forms.length + '개');
    if (!forms.length) {
      return { statusCode: 200, body: JSON.stringify({
        ok: true, wrote: 0, dry: dry, log: log,
        reason: '이 페이지에 리드 양식이 없습니다. 메타에서 양식을 먼저 만드십시오.' }) };
    }

    /* 양식마다 리드 */
    const rows = [];
    const seen = {};
    for (let i = 0; i < forms.length; i++) {
      const f = forms[i];
      let lj;
      try {
        lj = await graph(f.id + '/leads', {
          fields: 'id,created_time,field_data,ad_id,ad_name,adset_id,adset_name,campaign_name,platform',
          limit: 100,
          filtering: JSON.stringify([{ field: 'time_created', operator: 'GREATER_THAN', value: since }])
        });
      } catch (e) {
        log.push('양식 ' + (f.name || f.id) + ' — ' + e.message);
        continue;
      }
      for (let g = 0; g < PAGE_MAX; g++) {
        ((lj && lj.data) || []).forEach((L) => {
          /* ③ 한 묶음 안의 중복도 막습니다 (5-1번) */
          if (seen[L.id]) return;
          seen[L.id] = 1;
          const fd = L.field_data || [];
          const known = {};
          [].concat(F_NAME, F_PHONE, F_MAIL, F_AREA, ['first_name', 'last_name'])
            .forEach((k) => { known[k] = 1; });
          const extra = {};
          fd.forEach((x) => {
            const n = String(x.name || '').toLowerCase().trim();
            if (!known[n]) extra[x.name] = (x.values || [])[0] || null;
          });
          rows.push({
            lead_id: L.id,
            at: L.created_time || new Date().toISOString(),
            form_id: f.id,
            form_name: f.name || '',
            adset_id: L.adset_id || '',
            adset_name: L.adset_name || '',
            campaign: L.campaign_name || '',
            creative_code: codeOf(L.ad_name),
            full_name: nameOf(fd),
            phone: pick(fd, F_PHONE),
            email: pick(fd, F_MAIL),
            region: pick(fd, F_AREA),
            answers: Object.keys(extra).length ? extra : null
          });
        });
        const nx = lj && lj.paging && lj.paging.next;
        if (!nx) break;
        const rr = await fetch(nx);
        lj = await rr.json().catch(() => null);
        if (!lj || lj.error) break;
      }
    }

    log.push('리드 ' + rows.length + '건 (최근 ' + days + '일)');

    if (dry) {
      return { statusCode: 200, body: JSON.stringify({
        ok: true, dry: true, wrote: 0, would: rows.length, log: log,
        reason: '열쇠 없이 불렀습니다 — 재 보기만 했습니다. 한 줄도 안 적었습니다.',
        맛보기: rows.slice(0, 3).map((r) => ({
          at: r.at, 양식: r.form_name, 세트: r.adset_name,
          이름: maskNm(r.full_name), 연락처: r.phone ? '있음' : '없음' })),
        초: ((Date.now() - started) / 1000).toFixed(1) }) };
    }

    /* ③ lead_id 위로 upsert — 며칠을 다시 받아도 덮어쓰기만 됩니다 */
    let wrote = 0;
    for (let i = 0; i < rows.length; i += 100) {
      const part = rows.slice(i, i + 100);
      await sb('ad_leads?on_conflict=lead_id', {
        method: 'POST',
        headers: {
          apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify(part)
      });
      wrote += part.length;
    }

    return { statusCode: 200, body: JSON.stringify({
      ok: true, dry: false, wrote: wrote, log: log,
      초: ((Date.now() - started) / 1000).toFixed(1) }) };
  } catch (e) {
    return { statusCode: 200, body: JSON.stringify({
      ok: false, wrote: 0, error: String(e.message || e), log: log }) };
  }
};

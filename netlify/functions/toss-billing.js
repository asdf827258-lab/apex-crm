/* @toss: 토스페이먼츠 */   /* ★ 기계가 읽는 <b>이름표</b>입니다 (S09 · check-namerule).
   글로 찾으면 제 설명에 속습니다 — 이 파일 머리글에 「토스페이먼츠도 아니고」 라고
   적어 둔 것을 자가 「토스페이먼츠다」 로 읽었습니다. 그래서 <b>이름표 한 줄</b>로
   답합니다. 「오늘 몇 분인가」 를 data-ask 로 다는 것과 같은 결입니다 (0-1번). */
/*
 * APEX YUN PRO — 토스페이먼츠 자동결제(빌링) — Netlify Functions
 * ─────────────────────────────────────────────────────────────────────────
 * 흐름:
 *  1) 앱에서 카드 등록(requestBillingAuth) → 성공 시 authKey/customerKey 수신
 *  2) 이 함수 action:'issue' → 토스에 빌링키 발급 요청 → 첫 결제 즉시 승인
 *     → subscriptions/payments 기록 + profiles.plan/plan_until 자동 부여
 *  3) 매월(또는 매년) action:'charge-due' (크론)로 만기 도래분 자동 결제
 *  4) action:'cancel' → 자동결제 해지(이용기간은 유지)
 *
 * 필요한 Netlify 환경변수 (Site settings → Environment variables):
 *   TOSS_SECRET_KEY            = 토스 시크릿 키(test_sk_… / live_sk_…)   ← 필수·비밀
 *   SUPABASE_SERVICE_ROLE_KEY  = Supabase → API → service_role 키        ← 필수·비밀
 *   SUPABASE_URL               = (선택) 기본값 내장
 *   CRON_SECRET                = (선택) charge-due 호출 보호용 임의 문자열
 *
 * ⚠️ 시크릿·service_role 키는 반드시 환경변수에만 두세요(앱/브라우저 금지).
 * ⚠️ 빌링키는 서버(service_role)만 접근 가능한 컬럼에 저장됩니다.
 */

const TOSS_ISSUE_URL = "https://api.tosspayments.com/v1/billing/authorizations/issue";
const TOSS_CHARGE_URL = "https://api.tosspayments.com/v1/billing/"; // + billingKey
const DEFAULT_SUPABASE_URL = "https://miakdhxtqofpndtlyzxa.supabase.co";

const PLANS = {
  basic: { name: "베이직", month: 26500, year: 265000 },
  pro: { name: "프로", month: 49900, year: 499000 },
  team: { name: "팀·프리미엄", month: 119000, year: 1190000 },
};

function json(statusCode, body, cors) {
  return { statusCode, headers: cors, body: JSON.stringify(body) };
}

/* ★ 판 X291 — 다음 결제일은 <b>_period.js 한 곳</b>이 셉니다 (5번).
   여기 있던 셈(setMonth)은 없는 날을 다음 달로 넘겨, 31일에 시작한 구독이
   1/31 → 3/3 → 4/3 … 으로 <b>영영 밀렸습니다.</b> 사장님 말씀 「처음 날짜를
   기억」 그대로, 이제 <b>처음 날(started_at)</b> 을 기준으로 셉니다 —
   31일이 없는 달에만 말일로 내려갔다가 <b>다음 달에 31일로 돌아옵니다.</b> */
const { addPeriod, anchorOf } = require("./_period.js");

async function sb(path, opts, url, key) {
  const res = await fetch(url + "/rest/v1/" + path, {
    ...opts,
    headers: {
      apikey: key,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      Prefer: (opts && opts.prefer) || "return=representation",
      ...((opts && opts.headers) || {}),
    },
  });
  const txt = await res.text();
  let data = null;
  try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
  if (!res.ok) {
    const err = new Error((data && data.message) || txt || "supabase error");
    err.status = res.status;
    throw err;
  }
  return data;
}

async function tossCall(url, secret, payload, idempotencyKey) {
  const auth = Buffer.from(secret + ":").toString("base64");
  const headers = { Authorization: "Basic " + auth, "Content-Type": "application/json" };
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
  const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(payload) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || "toss error");
    err.code = data.code;
    err.status = res.status;
    throw err;
  }
  return data;
}

/** 한 건 결제 + 기록 + 등급 부여 */
/* ★ 「몇 번까지 다시 긁나」 를 아는 곳은 여기 하나다 (5번) */
const FAIL_MAX = 3;
async function chargeOne(sub, ctx) {
  const { secret, SUPA, SKEY } = ctx;
  const plan = PLANS[sub.plan] || PLANS.basic;
  const cycle = sub.cycle === "year" ? "year" : "month";
  const amount = sub.amount || plan[cycle];
  const orderId = "APEXB-" + sub.plan + "-" + (cycle === "year" ? "Y" : "M") + "-" + Date.now();

  let paid, failReason = null;
  try {
    paid = await tossCall(
      TOSS_CHARGE_URL + encodeURIComponent(sub.billing_key),
      secret,
      {
        customerKey: sub.customer_key,
        amount,
        orderId,
        orderName: "APEX YUN PRO " + plan.name + " (" + (cycle === "year" ? "연간" : "월간") + ")",
      },
      orderId
    );
  } catch (e) {
    failReason = (e && e.message) || "결제 실패";
  }

  const now = new Date();
  await sb("payments", {
    method: "POST",
    body: JSON.stringify({
      member_id: sub.member_id,
      subscription_id: sub.id || null,
      order_id: orderId,
      amount,
      plan: sub.plan,
      cycle,
      status: failReason ? "failed" : "paid",
      fail_reason: failReason,
      payment_key: paid && paid.paymentKey ? paid.paymentKey : null,
      paid_at: now.toISOString(),
    }),
    prefer: "return=minimal",
  }, SUPA, SKEY).catch(() => {});

  /* ★★ 실패를 세고, 세 번이면 <b>정말로 끝냅니다</b> (판 X611)
       사장님 말씀 2026-11-29 「그 기간이 지나면 자동으로 종료되고 관리되도록」.
     ⚠ 전에는 status 만 past_due 로 바꾸고 next_billing_at 을 <b>그대로</b> 두었습니다.
       고르는 조건이 status in (active,past_due) and next_billing_at <= now 라서
       <b>카드가 죽은 고객을 매일 밤 영원히 다시 긁었고</b>, 그 구독은 <b>영원히
       past_due</b> 로 남았습니다 — 자동으로 종료되지 않았습니다.
     ★ 이제 ⓐ 다음 시도를 <b>하루 뒤</b>로 미루고(하루 한 번만) ⓑ 횟수를 세어
       ⓒ 세 번이면 status=canceled 로 <b>끝냅니다.</b>
     ★ plan_until(이용기간)은 <b>안 건드립니다</b> — 이미 낸 몫은 끝까지 쓰시게 합니다.
       기간이 지나면 앱이 스스로 닫습니다(osMyTier → osPlanExpired).
     ⚠ fail_count 칸은 migration_88 로 생깁니다. <b>칸이 아직 없을 때도 돌아야</b>
       하므로(1번), 줄에 그 칸이 보일 때만 같이 보냅니다 — 없는 칸을 보내면
       PATCH 가 통째로 실패해 status 조차 안 바뀝니다. */
  if (failReason) {
    const hasFC = Object.prototype.hasOwnProperty.call(sub, "fail_count");
    const fc = (Number(sub.fail_count) || 0) + 1;
    const give = hasFC && fc >= FAIL_MAX;
    const body = give
      ? { status: "canceled", last_error: failReason + " · " + FAIL_MAX + "번 잇달아 실패해 자동 종료했습니다", updated_at: now.toISOString() }
      : { status: "past_due", last_error: failReason, next_billing_at: new Date(now.getTime() + 86400000).toISOString(), updated_at: now.toISOString() };
    if (hasFC) body.fail_count = fc;
    if (give && Object.prototype.hasOwnProperty.call(sub, "ended_at")) body.ended_at = now.toISOString();
    await sb("subscriptions?id=eq." + sub.id, {
      method: "PATCH",
      body: JSON.stringify(body),
      prefer: "return=minimal",
    }, SUPA, SKEY).catch(() => {});
    return { ok: false, error: failReason, fail_count: hasFC ? fc : null, ended: !!give };
  }

  /* 처음 날은 <b>started_at</b> 에서 옵니다 — 칸을 새로 안 뒀습니다 (판 X291) */
  const next = addPeriod(now, cycle, anchorOf(sub, now.getTime()));
  await sb("subscriptions?id=eq." + sub.id, {
    method: "PATCH",
    body: JSON.stringify({
      status: "active",
      last_paid_at: now.toISOString(),
      next_billing_at: next.toISOString(),
      last_error: null,
      /* ★ 성공하면 <b>횟수를 0 으로</b> 되돌립니다. 안 되돌리면 몇 달 뒤 한 번
           실패했을 때 「세 번째」 로 셈해 멀쩡한 구독을 끝내 버립니다. */
      ...(Object.prototype.hasOwnProperty.call(sub, "fail_count") ? { fail_count: 0 } : {}),
      updated_at: now.toISOString(),
    }),
    prefer: "return=minimal",
  }, SUPA, SKEY).catch(() => {});

  await sb("profiles?id=eq." + sub.member_id, {
    method: "PATCH",
    body: JSON.stringify({ plan: sub.plan, status: "approved", plan_until: next.toISOString() }),
    prefer: "return=minimal",
  }, SUPA, SKEY).catch(() => {});

  return { ok: true, amount, next_billing_at: next.toISOString() };
}

exports.handler = async function (event) {
  const cors = {
    "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Cron-Secret",
    "Content-Type": "application/json",
  };
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers: cors, body: "" };
  if (event.httpMethod !== "POST") return json(405, { error: "POST only" }, cors);

  const secret = process.env.TOSS_SECRET_KEY;
  const SKEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const SUPA = process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL;

  if (!secret) return json(500, { error: "결제 서버 미설정", hint: "Netlify 환경변수 TOSS_SECRET_KEY 를 등록하세요." }, cors);
  if (!SKEY) return json(500, { error: "결제 서버 미설정", hint: "Netlify 환경변수 SUPABASE_SERVICE_ROLE_KEY 를 등록하세요." }, cors);

  let body = {};
  try { body = JSON.parse(event.body || "{}"); } catch (e) { return json(400, { error: "잘못된 요청" }, cors); }

  const ctx = { secret, SUPA, SKEY };
  const action = body.action || "issue";

  try {
    /* ── 1) 빌링키 발급 + 첫 결제 ── */
    if (action === "issue") {
      const { authKey, customerKey, memberId } = body;
      if (!authKey || !customerKey || !memberId) return json(400, { error: "필수 값 누락" }, cors);

      const planId = PLANS[body.plan] ? body.plan : "basic";
      const cycle = body.cycle === "year" ? "year" : "month";
      const amount = PLANS[planId][cycle];

      const issued = await tossCall(TOSS_ISSUE_URL, secret, { authKey, customerKey });
      const billingKey = issued.billingKey;
      if (!billingKey) return json(502, { error: "빌링키 발급 실패" }, cors);

      const now = new Date();
      const rows = await sb("subscriptions", {
        method: "POST",
        body: JSON.stringify({
          member_id: memberId,
          customer_key: customerKey,
          billing_key: billingKey,
          plan: planId,
          cycle,
          amount,
          status: "active",
          card_company: (issued.card && issued.card.company) || null,
          card_number: (issued.card && issued.card.number) || null,
          started_at: now.toISOString(),
          next_billing_at: now.toISOString(),
          updated_at: now.toISOString(),
        }),
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
      }, SUPA, SKEY);

      const sub = Array.isArray(rows) ? rows[0] : rows;
      const charged = await chargeOne(
        { ...sub, member_id: memberId, billing_key: billingKey, customer_key: customerKey, plan: planId, cycle, amount },
        ctx
      );
      if (!charged.ok) return json(402, { error: charged.error }, cors);
      return json(200, { ok: true, plan: planId, cycle, amount, next_billing_at: charged.next_billing_at }, cors);
    }

    /* ── 2) 만기 도래분 자동 결제 (크론) ── */
    if (action === "charge-due") {
      const cronSecret = process.env.CRON_SECRET;
      if (cronSecret) {
        const got = (event.headers && (event.headers["x-cron-secret"] || event.headers["X-Cron-Secret"])) || body.cronSecret;
        if (got !== cronSecret) return json(401, { error: "unauthorized" }, cors);
      }
      const nowIso = new Date().toISOString();
      const due = await sb(
        "subscriptions?status=in.(active,past_due)&next_billing_at=lte." + encodeURIComponent(nowIso) + "&select=*",
        { method: "GET" }, SUPA, SKEY
      );
      const results = [], events = [];
      for (const sub of due || []) {
        const r = await chargeOne(sub, ctx);
        results.push({ member_id: sub.member_id, ok: r.ok, error: r.error || null });
        /* ★ 실패·종료를 <b>아는 곳에서</b> 알립니다 — 새 예약을 안 만듭니다 (5번 · 7번) */
        if (!r.ok) events.push({
          kind: r.ended ? "ended" : "fail",
          member_id: sub.member_id,
          fail_count: r.fail_count || null,
          error: r.error || null,
        });
      }
      /* ★★ 알림이 터져도 <b>결제는 멀쩡해야</b> 합니다 — 돈 긁는 일이 폰 알람보다
           먼저입니다. 그래서 통째로 감싸고, 안 되면 그 까닭만 답에 적습니다 (1번).
         ★ 만기 임박(D-7 · D-1)은 billPush 가 스스로 훑습니다 — 여기서 또 세지
           않습니다 (5번). 그래서 결제가 0건인 날에도 한 번은 부릅니다. */
      let push = null;
      try {
        const PC = require("../../scripts/push-core.js");
        push = await PC.billPush(events);
      } catch (e) { push = { ok: false, reason: (e && e.message) || "알림을 못 보냈습니다" }; }
      return json(200, { ok: true, charged: results.length, results, push }, cors);
    }

    /* ── 3) 자동결제 해지 ── */
    if (action === "cancel") {
      const { memberId } = body;
      if (!memberId) return json(400, { error: "필수 값 누락" }, cors);
      await sb("subscriptions?member_id=eq." + memberId, {
        method: "PATCH",
        body: JSON.stringify({ status: "canceled", updated_at: new Date().toISOString() }),
        prefer: "return=minimal",
      }, SUPA, SKEY);
      return json(200, { ok: true }, cors);
    }

    return json(400, { error: "알 수 없는 요청" }, cors);
  } catch (e) {
    return json(e.status && e.status >= 400 && e.status < 500 ? 400 : 502, {
      error: (e && e.message) || "서버 오류",
      code: (e && e.code) || null,
    }, cors);
  }
};

/* ═════════════════════════════════════════════════════════════════════
   리드 양식으로 간다 — 메타 안에서 바로 받은 사람이 머무는 자리

   사장님 결정 2026-11-29 — 「1번으로 가자, 리드형식으로 가자」.

   ⚠️ 왜 새 자리가 필요한가 — <b>배정 DB(dbs)의 assigned_to 는 NOT NULL</b>
      입니다. 설계사를 정하지 않은 줄은 거기 앉을 수 없습니다. 그렇다고
      들어오자마자 아무에게나 꽂으면 안 됩니다(1번). 그래서 <b>사람이
      설계사를 고를 때까지</b> 머무는 자리를 하나 둡니다.

   ★★ 이 표에는 <b>실명과 연락처가 담깁니다.</b> 메타 양식이 그걸 받아
      주기 때문입니다. 그래서 서버 규칙을 dbs 보다 <b>좁게</b> 둡니다 —
      배정을 맡는 admin · master · branch_manager 만 봅니다. 설계사
      본인(member)은 <b>자기에게 배정된 뒤</b> dbs 에서 봅니다 (3번).
   ★ 넘기고 나면 이 줄에는 <b>가린 이름(alias)만 남기고</b> 실명·연락처를
      지웁니다. 실명이 두 곳에 영원히 남지 않게 합니다 (3번·5번).
   ⛔ 주민등록번호는 어느 칸에도 없습니다. 양식에서 받지 않습니다.

   ★ 적는 쪽은 서버(service_role)뿐입니다 — 브라우저가 이 표에 쓰지
     않습니다. 사람이 하는 일은 <b>넘기기</b> 하나입니다.
   ═════════════════════════════════════════════════════════════════════ */

/* ── 1. 광고세트 한 줄 — 이름 · 상태 · 예산 ──────────────────────────
   ⚠️ ad_spend 는 세트를 <b>이름</b>으로만 담고 있었습니다. 이름은 사장님이
     바꾸면 그날로 다른 세트가 됩니다. 그래서 <b>번호(adset_id)</b>를 둡니다. */
create table if not exists public.ad_sets (
  adset_id        text primary key,
  name            text not null default '',
  campaign        text not null default '',
  status          text not null default '',   /* ACTIVE · PAUSED … 메타가 주는 그대로 */
  daily_budget    numeric,                    /* 메타는 센트로 줍니다 — 받는 쪽에서 나눕니다 */
  lifetime_budget numeric,
  currency        text,
  updated_at      timestamptz not null default now()
);

alter table public.ad_sets enable row level security;
drop policy if exists ad_sets_read on public.ad_sets;
create policy ad_sets_read on public.ad_sets for select to authenticated using (true);
grant select on public.ad_sets to authenticated;

/* ── 2. ad_spend 에 「결과」 와 세트 번호 ─────────────────────────────
   메타 insights 의 actions 에서 lead 를 셉니다. 리드 양식 광고에서
   <b>결과</b> 열이 바로 이것입니다. */
alter table public.ad_spend add column if not exists leads    bigint not null default 0;
alter table public.ad_spend add column if not exists adset_id text   not null default '';

/* ── 3. 들어온 리드가 머무는 자리 ───────────────────────────────────── */
create table if not exists public.ad_leads (
  id          bigserial primary key,
  lead_id     text not null unique,        /* 메타가 준 번호 — 두 번 받지 않습니다 (5-1번) */
  at          timestamptz not null default now(),
  form_id     text,
  form_name   text,
  adset_id    text,
  adset_name  text,
  campaign    text,
  creative_code text,
  full_name   text,                        /* ★ 넘긴 뒤 비웁니다 */
  phone       text,                        /* ★ 넘긴 뒤 비웁니다 */
  email       text,                        /* ★ 넘긴 뒤 비웁니다 */
  region      text,
  answers     jsonb,                       /* 양식의 나머지 답 — 진성을 거르는 질문들 */
  stage       text not null default 'new', /* new · 배정 · 버림 */
  alias       text,                        /* 넘긴 뒤 남는 가린 이름 */
  dbs_id      uuid,                        /* 어느 배정 줄로 갔나 */
  note        text,
  updated_at  timestamptz not null default now()
);

create index if not exists ad_leads_stage_idx on public.ad_leads (stage, at);

alter table public.ad_leads enable row level security;

/* 읽기·고치기 — 배정을 맡는 사람만. 설계사 본인은 배정된 뒤 dbs 에서 봅니다 (3번) */
drop policy if exists ad_leads_read on public.ad_leads;
create policy ad_leads_read on public.ad_leads for select to authenticated
  using (exists (select 1 from public.profiles p
                 where p.id = auth.uid()
                   and p.role in ('admin', 'master', 'branch_manager')));

drop policy if exists ad_leads_upd on public.ad_leads;
create policy ad_leads_upd on public.ad_leads for update to authenticated
  using (exists (select 1 from public.profiles p
                 where p.id = auth.uid()
                   and p.role in ('admin', 'master', 'branch_manager')));

/* 적는 쪽은 서버뿐입니다 — 브라우저는 이 표에 insert 하지 않습니다 */
grant select, update on public.ad_leads to authenticated;

/* ── 4. 광고세트 판이 읽는 뷰 ───────────────────────────────────────
   ⚠️ security_invoker 로 둡니다 — 뷰가 주인 권한으로 돌면 RLS 를 넘습니다. */
drop view if exists public.ad_v_adset;
create view public.ad_v_adset
with (security_invoker = on) as
select
  s.d                                   as d,
  coalesce(nullif(s.adset_id, ''), s.adset) as "세트",
  coalesce(nullif(a.name, ''), s.adset) as "세트이름",
  coalesce(nullif(a.campaign, ''), s.campaign) as "캠페인",
  a.status                              as "상태",
  case when a.daily_budget is not null then a.daily_budget / 100.0 end as "하루예산",
  sum(s.spend)::numeric(12,2)           as "지출",
  sum(s.impressions)                    as "노출",
  sum(s.clicks)                         as "클릭",
  sum(s.leads)                          as "결과"
from public.ad_spend s
left join public.ad_sets a
  on a.adset_id = nullif(s.adset_id, '')
group by s.d, s.adset_id, s.adset, a.name, s.campaign, a.campaign, a.status, a.daily_budget;

grant select on public.ad_v_adset to authenticated;

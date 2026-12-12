/* ========================================================== */
/* 신입 4주 교과서 — 교육생 한 사람의 육성관리표 한 줄 (판 X838) */
/* ·························································· */
/* 사장님 말씀 2026-12-12 「엑셀처럼 한눈에 보이는 채점표」 · 「관리자가 같이 봐야 함」. */
/* 화면은 app/sinip.html — 과제 44개 점수 · 확인일 · 피드백 · 역량 · 준법 · 주간 체크인 · */
/* 월간 피드백 · 30·60·90일을 data(jsonb) 한 칸에 담는다. 고객 정보는 없다(교육생 이름 · 점수 · 메모뿐). */
/* */
/* ⚠ 표 이름을 bohum_* · academy_* 로 하지 않는다 — 보험 마스터 아카데미(bohum_progress)와 */
/*   CRM(academy_progress)이 이미 쓰고 있다(2026-08-27 에 실제로 부딪힌 자리). */
/* */
/* 읽기   : 만든 사람 본인 + 팀을 보는 역할(is_team_viewer — 본부장 · 지점장 · 교육매니저 …) */
/* 넣기   : 자기 이름으로만 (owner_id = auth.uid()) */
/* 고치기 : 만든 사람 본인 + 팀을 보는 역할 (관리자가 교육생이 적은 줄에 점수를 매길 수 있게) */
/* 지우기 : 만든 사람 본인 + 관리자(is_admin) */
/* anon(로그인 안 한 사람)에게는 아무것도 열지 않는다. */
/* ========================================================== */
set search_path = public;

create table if not exists public.sinip_card(
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null default auth.uid(),
  trainee     text not null default '',
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now(),
  created_at  timestamptz not null default now()
);

create unique index if not exists sinip_card_owner_trainee on public.sinip_card(owner_id, trainee);
create index if not exists sinip_card_updated on public.sinip_card(updated_at desc);

alter table public.sinip_card enable row level security;

drop policy if exists sc_r on public.sinip_card;
drop policy if exists sc_w on public.sinip_card;
drop policy if exists sc_u on public.sinip_card;
drop policy if exists sc_d on public.sinip_card;

create policy sc_r on public.sinip_card
  for select to authenticated
  using (owner_id = auth.uid() or public.is_team_viewer());

create policy sc_w on public.sinip_card
  for insert to authenticated
  with check (owner_id = auth.uid());

create policy sc_u on public.sinip_card
  for update to authenticated
  using (owner_id = auth.uid() or public.is_team_viewer())
  with check (owner_id = auth.uid() or public.is_team_viewer());

create policy sc_d on public.sinip_card
  for delete to authenticated
  using (owner_id = auth.uid() or public.is_admin());

/* 돌린 뒤 확인 — 정책 넷이 나오고, 익명(anon)에 열린 것은 없어야 정상 */
select polname as 정책, polcmd as 종류 from pg_policy where polrelid = 'public.sinip_card'::regclass order by 1;

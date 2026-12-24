/* migration_94 — A+World 업적(사람별 최신 한 줄)을 팀 아침 점검에서 보게 (판 X1154)

   왜: 사업단장 말씀 (2026-12-24) 「핸드폰으로 효율적으로 확인할수 있는 방법과 crm까지 정리되는 방법」 → 「응, CRM도」.
       A+World 업적은 단장님 PC 비서가 읽어 단장님 칸(apex_user_kv)에만 담아 지점장은 못 읽습니다.
   무엇: 새 표 하나 — 사람마다 가장 최근에 읽은 숫자 한 줄(건수 · 환산 · 지난번보다 늘어난 것 · 읽은 날짜). 고객 정보 없음.
   누가 읽나: 대표 · 관리자(admin · owner) 전체 / 팀장(leader)은 팀 소속표(team_members)로 같은 팀 /
             지점장(branch_manager)은 같은 팀 — 팀 소속표에 없는 분은 직원 정보 팀(profiles.team_id)으로. 팀원 · 마스터는 못 읽음.
   누가 쓰나: 대표 · 관리자만(PC 비서가 단장님 로그인으로).
   ✅ 운영 DB 적용: 2026-12-24 (사업단장 「응, CRM도」) — 역할 여덟 분으로 시험: 단장 35 · 권병윤 8 · 이동엽 15 · 나머지 팀장 · 마스터 · 팀원 0줄 */
create table if not exists public.aworld_perf(
  owner_id   uuid primary key references public.profiles(id) on delete cascade,
  branch     text not null default '',
  cnt        integer not null default 0,
  hw         integer not null default 0,
  up_cnt     integer not null default 0,
  up_hw      integer not null default 0,
  asof       date not null,
  prev       date,
  updated_at timestamptz not null default now()
);
alter table public.aworld_perf enable row level security;
revoke all on table public.aworld_perf from public, anon, authenticated;
grant select, insert, update, delete on table public.aworld_perf to authenticated;

create or replace function public.can_see_aworld(target uuid)
returns boolean language sql stable security definer set search_path to 'public', 'pg_temp'
as $function$
  select exists(select 1 from public.profiles me
                 where me.id = auth.uid() and coalesce(me.active, true) and me.role in ('admin','owner'))
  or exists(select 1 from public.profiles me
              join public.team_members mine on mine.member_id = me.id
              join public.team_members his  on his.team_id = mine.team_id
             where me.id = auth.uid() and coalesce(me.active, true)
               and me.role in ('leader','branch_manager') and his.member_id = target)
  or exists(select 1 from public.profiles me
              join public.team_members mine on mine.member_id = me.id
              join public.profiles p on p.team_id = mine.team_id
             where me.id = auth.uid() and coalesce(me.active, true) and me.role = 'branch_manager' and p.id = target
               and not exists(select 1 from public.team_members x where x.member_id = target));
$function$;
revoke all on function public.can_see_aworld(uuid) from public, anon;
grant execute on function public.can_see_aworld(uuid) to authenticated;

drop policy if exists aworld_perf_read   on public.aworld_perf;
drop policy if exists aworld_perf_insert on public.aworld_perf;
drop policy if exists aworld_perf_update on public.aworld_perf;
drop policy if exists aworld_perf_delete on public.aworld_perf;
create policy aworld_perf_read   on public.aworld_perf for select to authenticated using (public.can_see_aworld(owner_id));
create policy aworld_perf_insert on public.aworld_perf for insert to authenticated with check (public.is_admin());
create policy aworld_perf_update on public.aworld_perf for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy aworld_perf_delete on public.aworld_perf for delete to authenticated using (public.is_admin());

/* migration_92 — 받은 한마디(apex_todo_requests) 지점장 보기 = 팀 소속표(team_members)도 (판 X1026)

   왜: apex_req_i_lead 는 profiles.team_id 로만 「우리 팀」 을 갈랐습니다. 그런데 팀 소속표(team_members)와
       크게 다릅니다(2026-12-18 기준: 소속표 건우TEAM · 상빈TEAM · 세빈TEAM · 현준TEAM 은 직원 정보 team_id 가 0명,
       팀장 넷의 직원 정보 팀은 「APEX 직할」 · 「상승지점」). CRM 팀원 실적 권한(is_my_teammate)은 소속표를 씁니다.
       그래서 「☀ 오늘의 한 걸음」 지점장 칸(소속표로 가름)이 단장님 PC 가 팀원에게 보낸 한마디를 못 보고 「아직 0」 으로 셉니다.
   무엇: 예전 조건(같은 profiles.team_id)은 그대로 두고, 「같은 team_members 팀」 을 더합니다(넓히기만 · 좁히지 않음).
         역할은 그대로 leader · branch_manager, admin · owner 는 전체.
   ⚠ 운영 DB 적용은 사업단장 확인 뒤에만.
*/
create or replace function public.apex_req_i_lead(target uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public', 'pg_temp'
as $function$
  select exists (
    select 1 from public.profiles me join public.profiles p on p.team_id = me.team_id
    where me.id = auth.uid() and coalesce(me.active, true) and me.role in ('leader','branch_manager')
      and me.team_id is not null and p.id = target
  ) or exists (
    select 1 from public.profiles me
      join public.team_members mine on mine.member_id = me.id
      join public.team_members his on his.team_id = mine.team_id
    where me.id = auth.uid() and coalesce(me.active, true) and me.role in ('leader','branch_manager')
      and his.member_id = target
  ) or exists (select 1 from public.profiles me where me.id = auth.uid() and me.role in ('admin','owner'));
$function$;

revoke all on function public.apex_req_i_lead(uuid) from public, anon;
grant execute on function public.apex_req_i_lead(uuid) to authenticated;

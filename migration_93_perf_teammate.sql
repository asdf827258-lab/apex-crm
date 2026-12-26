/* migration_93 — 팀장(leader)이 우리 팀원 이번 달 실적(monthly_perf)을 읽게 (판 X1033 · 📊 팀 관리판)

   왜: can_see_perf 의 팀장 조건은 teams.leader_id = 나 인데, 2026-12-18 기준 teams.leader_id 가 <b>모두 비어</b> 있습니다.
       그래서 팀장 계정으로 monthly_perf 를 읽으면 0줄입니다(이동엽 계정으로 시험 · 되돌림).
       팀 관리판의 「계약 건 · 보험료 / 목표」 가 팀장에게 늘 「—」 로 섭니다.
   무엇: 예전 조건은 그대로 두고 is_my_teammate(target) — 팀 소속표(team_members)로 같은 팀 · role leader — 를 더합니다(넓히기만).
         지점장(branch_manager)은 예전부터 전체를 봅니다(바꾸지 않음).
   ⚠ 운영 DB 적용은 사업단장 확인 뒤에만.
*/
create or replace function public.can_see_perf(target uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $function$
  select
    target = auth.uid()
    or exists(select 1 from public.profiles p
               where p.id = auth.uid()
                 and p.role in ('admin','owner','master','hq','branch_manager'))
    or exists(select 1 from public.teams t
                join public.team_members tm on tm.team_id = t.id
               where t.leader_id = auth.uid() and tm.member_id = target)
    or public.is_my_teammate(target);
$function$;

revoke all on function public.can_see_perf(uuid) from public, anon;
grant execute on function public.can_see_perf(uuid) to authenticated;

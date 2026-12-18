/* migration_92_concept.sql — 배정 DB 줄에 「컨셉」 칸 하나 (판 X1036)

   사장님 말씀 (2026-12-18) 「PC 누르면, 컨셉 + 목표업적 입력하는 칸을 … 같이 터치하고 관리할 수 있도록」
   → 「컨셉」 을 어디에 적을까요? 에 「배정 DB에 칸 새로 (추천)」 을 고르셨습니다.

   ★ 목표업적은 새 칸이 아닙니다 — 이미 있는 expect_premium(목표 계약금액 · 원)에 적습니다.
   ★ 컨셉은 「이분께 무엇으로 제안하나」 한 마디입니다(보장 정리 · 치료비 통장 · 연금 · 노후 …).
     팀이 함께 보는 표라 <b>고객 실명 · 주민번호 같은 것을 적는 칸이 아닙니다</b> — 앱은 고르는 말 일곱과
     짧은 직접 적기(40자)만 보냅니다.
   ★ 읽기 · 쓰기 규칙은 그대로입니다 — 읽기는 dbs 의 지금 규칙, 쓰기는 진행 칸 고치는 문(pipeline_save) 하나.
     그 문에 concept 한 줄만 보탭니다. 나머지 줄은 지금 서버에 걸린 그대로 옮겼습니다(target_premium 포함). */

alter table public.dbs add column if not exists concept text;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'dbs_concept_len') then
    alter table public.dbs add constraint dbs_concept_len check (concept is null or char_length(concept) <= 40);
  end if;
end $$;

create or replace function public.pipeline_save(p_id uuid, p jsonb)
returns void
language plpgsql
security definer
set search_path to 'public'
as $function$
declare owner_id uuid;
begin
  select assigned_to into owner_id from public.dbs where id = p_id;
  if owner_id is null then
    raise exception '없는 건입니다';
  end if;
  if not public.pipeline_can_edit(owner_id) then
    raise exception '내 팀이 아닌 건은 고칠 수 없습니다';
  end if;

  update public.dbs set
    region           = case when p ? 'region'           then nullif(p->>'region','')                              else region end,
    customer_name    = case when p ? 'customer_name'    then coalesce(nullif(p->>'customer_name',''),customer_name) else customer_name end,
    source           = case when p ? 'source'           then coalesce(nullif(p->>'source',''),source)             else source end,
    assigned_date    = case when p ? 'assigned_date'    then coalesce(nullif(p->>'assigned_date','')::date,assigned_date) else assigned_date end,
    stage            = case when p ? 'stage'            then coalesce(nullif(p->>'stage',''),stage)               else stage end,
    next_appt        = case when p ? 'next_appt'        then nullif(p->>'next_appt','')::timestamptz              else next_appt end,
    target_premium   = case when p ? 'target_premium'   then nullif(p->>'target_premium','')::integer             else target_premium end,
    expect_premium   = case when p ? 'expect_premium'   then nullif(p->>'expect_premium','')::integer             else expect_premium end,
    contract_premium = case when p ? 'contract_premium' then nullif(p->>'contract_premium','')::integer           else contract_premium end,
    family_intro     = case when p ? 'family_intro'     then nullif(p->>'family_intro','')                        else family_intro end,
    intro_count      = case when p ? 'intro_count'      then nullif(p->>'intro_count','')::integer                else intro_count end,
    closed_reason    = case when p ? 'closed_reason'    then nullif(p->>'closed_reason','')                       else closed_reason end,
    memo             = case when p ? 'memo'             then nullif(p->>'memo','')                                else memo end,
    contracted_at    = case when p ? 'contracted_at'    then nullif(p->>'contracted_at','')::timestamptz          else contracted_at end,
    policy_sent_at   = case when p ? 'policy_sent_at'   then nullif(p->>'policy_sent_at','')::timestamptz         else policy_sent_at end,
    concept          = case when p ? 'concept'          then nullif(left(p->>'concept',40),'')                    else concept end,
    updated_at       = now(),
    updated_by       = auth.uid()
  where id = p_id;
end
$function$;

revoke all on function public.pipeline_save(uuid, jsonb) from public, anon;
grant execute on function public.pipeline_save(uuid, jsonb) to authenticated;

/* ════════════════════════════════════════════════════════════════════
   ⏳ <b>만료되면 서버도 막습니다</b> — 핵심 표 둘만 (판 X615 · migration_89)
   사장님 말씀 2026-11-29 「2번으로 하고 sql도 돌려줘」
   (제가 드린 셋 중 ② — 「돈 받는 핵심 표 몇 개에만 · 대표·관리자는 늘 열어 둠」)

   ⚠ 왜 — 그때까지 서버 규칙은 구독 만료를 <b>전혀 안 봤습니다.</b> 앱 화면만
     닫히고(osMyTier → osPlanExpired), 누가 API 를 직접 부르면 <b>데이터가
     그대로 나왔습니다.</b> 돈 받는 서비스에서 이것은 구멍입니다.

   ★★ <b>있던 규칙을 한 자도 안 고칩니다</b> (CLAUDE.md 6번).
     clients · dbs 의 기존 규칙 열셋은 전부 PERMISSIVE(OR 로 합쳐짐)입니다.
     그래서 <b>RESTRICTIVE 를 하나씩 더합니다</b> — RESTRICTIVE 는 AND 로
     붙으므로, 기존 규칙을 건드리지 않고 「그 위에 한 겹」 만 씌웁니다.
     되돌릴 때는 <b>그 둘만 지우면</b> 예전과 글자 하나까지 같아집니다.

   ★ 켜기 전에 재어 봤습니다 (2026-11-29) — 회원 45명 중
     관리자 5명 늘 열림 · 기간 없음 40명 늘 열림 · 기간 지난 사람 <b>0명</b>.
     즉 <b>지금 켜도 막히는 사람이 없습니다.</b> 가장 안전한 때에 켭니다.

   ★ 여는 조건 셋 (plan_ok) — 하나라도 맞으면 열립니다
     ⑴ 대표·관리자·마스터 — <b>늘</b> 열립니다 (사장님이 못 보는 사고를 막습니다)
     ⑵ plan_until 이 <b>비어 있으면</b> 열립니다 — 「기간 없음 = 무기한」 이고
        「오늘 끝남」 이 아닙니다. 앱의 osPlanExpired 와 <b>같은 뜻</b>입니다 (5번).
     ⑶ plan_until 이 <b>아직 안 지났으면</b> 열립니다

   ⚠ service_role 은 RLS 를 지나지 않습니다 — 자동결제 크론 · 서버 함수 ·
     백업은 <b>그대로</b> 돕니다.

   ⚠ <b>이 판이 덮는 것은 둘뿐입니다</b> — clients(개인 고객) · dbs(배정 DB).
     calls · saved_reports 등은 <b>아직 안 막습니다.</b> 적게 켜고 재어 본 뒤
     사장님께 여쭙고 넓힙니다. 모르는 것을 다 켜는 것이 더 위험합니다.

   되돌리기 — 이 두 줄이면 예전으로 돌아갑니다:
     drop policy if exists plan_gate_clients on public.clients;
     drop policy if exists plan_gate_dbs     on public.dbs;
   ════════════════════════════════════════════════════════════════════ */

create or replace function public.plan_ok()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((
    select (p.role in ('admin','owner','master'))
        or (p.plan_until is null)
        or (p.plan_until >= now())
      from public.profiles p
     where p.id = auth.uid()
  ), false)
$$;

comment on function public.plan_ok() is
  '구독이 살아 있나. 대표·관리자는 늘 참. plan_until 이 비면 무기한이라 참. 지났으면 거짓. 앱의 osPlanExpired 와 같은 뜻 (판 X615)';

/* ⚠ 로그인 안 한 사람(anon)에게서는 거둬들입니다 — SECURITY DEFINER 라
     그냥 두면 누구나 부를 수 있습니다 (migration_86 에서 배운 자리). */
revoke all on function public.plan_ok() from public;
revoke all on function public.plan_ok() from anon;
grant execute on function public.plan_ok() to authenticated;

drop policy if exists plan_gate_clients on public.clients;
create policy plan_gate_clients on public.clients
  as restrictive for all to authenticated
  using (public.plan_ok())
  with check (public.plan_ok());

drop policy if exists plan_gate_dbs on public.dbs;
create policy plan_gate_dbs on public.dbs
  as restrictive for all to authenticated
  using (public.plan_ok())
  with check (public.plan_ok());

notify pgrst, 'reload schema';

/* ============================================================ */
/* 👥 지점장(leader) — 같은 팀원의 고객을 고칠 수 있게 (판 X605) */
/* ············································································ */
/* 사장님 말씀 (2026-11-29) — 고객 한 경로 점검 뒤                          */
/*   「지점장은 팀원 고객을 한 창에서 고칠 수 있게」 → 「고칠 수 있게」 · 「바꿔」 */
/*                                                                        */
/* ── 재어 본 것 (라이브 · 읽기만 · 2026-11-29) ─────────────────── */
/* ① 지점장(role = leader) 5명. 지금 서버가 막는 자리:                    */
/*    dbs_update   = is_editor_all() or 본인        → 팀원 배정 DB 못 고침  */
/*    calls_insert = 본인이 쓰고 · 내 배정 DB        → 팀원 DB 에 통화 못 남김 */
/*    calls_update = is_editor_all() or 내 배정 DB  → 팀원 통화 못 고침     */
/*    clients_update = 본인 or is_editor_all()      → 팀원 고객 365일 못 고침 */
/*    saved_reports(client_meta) 읽기 · 쓰기 = 본인만 → 가족 · 연락 · 생일 기록 */
/*      을 읽지도 못함                                                       */
/* ② 이미 지점장에게 열린 자리 — 어긋나 있었다:                            */
/*    pipeline_save → pipeline_can_edit = 같은 팀 leader 허용(목표 계약금액 등) */
/*    DB 통합 CRM canEditDb = 지점장에게 「수정」 단추를 보여 줌(저장은 서버가 막음) */
/*    dbs_delete_own · dbs/calls/clients 읽기 = 이미 팀 허용                  */
/*                                                                        */
/* ── 바꾸는 것 — 있던 규칙은 한 자도 안 고치고 「지점장 · 같은 팀」 규칙을 */
/*    따로 더한다 (permissive 규칙은 OR 로 합쳐짐 · 되돌리기 = 아래 drop 일곱) */
/*    팀원인지 = public.is_my_teammate(uuid) 하나 — role = 'leader' 이고      */
/*    같은 팀(team_members)일 때만 참. 읽기 규칙이 쓰는 그 자.               */
/*                                                                        */
/* ── 안 바꾸는 것 (2026-10-22 사장님 원칙 그대로) ────────────────── */
/*    계약(policies) · 가입제안서(proposals) · 증권 파일(documents · coverage-docs) */
/*      = 담당자 본인만 · 청구(claims) = 본인 · 관리자 · 주민번호 = 기기에만   */
/*    saved_reports 는 client_meta 한 갈래만 연다 — ba_state · fullreport_state */
/*      · finance · ai_report 등은 그대로 본인만.                            */
/*    지우기(delete)는 더 열지 않는다.                                        */
/*                                                                        */
/* ★ schema_version 은 안 건드린다 — 표도 칸도 안 생기고 규칙만 더한다.    */
/* ★ 앱 안 「준비 SQL」(새 서버용)에도 같은 줄이 있다 — 둘을 같이 고친다.   */
/* ============================================================ */

drop policy if exists dbs_update_leader_team on public.dbs;
create policy dbs_update_leader_team on public.dbs for update to authenticated
  using (public.is_my_teammate(assigned_to))
  with check (public.is_my_teammate(assigned_to));

drop policy if exists calls_insert_leader_team on public.calls;
create policy calls_insert_leader_team on public.calls for insert to authenticated
  with check (created_by = auth.uid() and exists (
    select 1 from public.dbs d where d.id = calls.db_id and public.is_my_teammate(d.assigned_to)));

drop policy if exists calls_update_leader_team on public.calls;
create policy calls_update_leader_team on public.calls for update to authenticated
  using (exists (select 1 from public.dbs d where d.id = calls.db_id and public.is_my_teammate(d.assigned_to)))
  with check (exists (select 1 from public.dbs d where d.id = calls.db_id and public.is_my_teammate(d.assigned_to)));

drop policy if exists clients_update_leader_team on public.clients;
create policy clients_update_leader_team on public.clients for update to authenticated
  using (public.is_my_teammate(advisor_id))
  with check (public.is_my_teammate(advisor_id));

drop policy if exists saved_reports_meta_leader_read on public.saved_reports;
create policy saved_reports_meta_leader_read on public.saved_reports for select to authenticated
  using (kind = 'client_meta' and public.is_my_teammate(advisor_id));

drop policy if exists saved_reports_meta_leader_update on public.saved_reports;
create policy saved_reports_meta_leader_update on public.saved_reports for update to authenticated
  using (kind = 'client_meta' and public.is_my_teammate(advisor_id))
  with check (kind = 'client_meta' and public.is_my_teammate(advisor_id));

drop policy if exists saved_reports_meta_leader_insert on public.saved_reports;
create policy saved_reports_meta_leader_insert on public.saved_reports for insert to authenticated
  with check (kind = 'client_meta' and public.is_my_teammate(advisor_id));

notify pgrst, 'reload schema';

/* 확인 — 일곱 줄이 서야 한다 */
select tablename, policyname, cmd from pg_policies
 where schemaname = 'public' and policyname like '%leader_team' or (schemaname = 'public' and policyname like 'saved_reports_meta_leader%')
 order by tablename, policyname;

/* ========================================================== */
/* 🎣 미끼 레이더 — 「📌 팀에 올리기」 한 줄 (판 X896)        */
/* ·························································· */
/* 사장님 말씀 2026-12-14 「미끼뉴스는 대표전용 아니어도 되고, 미끼레이더를 흩어지지 않게 */
/* 간단하게 정보를 모으는 곳으로 하나로」. 팀원 누구나 기사 제목·주소·출처·날짜·올린 사람 */
/* 이름을 app_config 의 mikki_picks 한 줄(JSON 목록)에 올린다. 고객 정보는 없다.           */
/* */
/* app_config 는 대표·관리자만 쓴다(app_config_write). 팀원에게는 db_sources 한 줄만 열려  */
/* 있었다(migration_37). 같은 방식으로 mikki_picks 한 줄만 더 연다.                         */
/*   넣기   : 로그인한 사람 — key = 'mikki_picks' 일 때만                                   */
/*   고치기 : 로그인한 사람 — using 과 with check 둘 다 key = 'mikki_picks'                 */
/*            (둘 다 걸어야 다른 줄을 mikki_picks 로 바꿔치기할 수 없다)                   */
/*   지우기 : 열지 않는다(대표·관리자만 — 원래 정책 그대로)                                  */
/*   읽기   : 원래대로(app_config_select — 로그인한 사람 모두)                               */
/* anon(로그인 안 한 사람)에게는 아무것도 열지 않는다.                                     */
/* ========================================================== */
set search_path = public;

drop policy if exists app_config_mikki_insert on public.app_config;
create policy app_config_mikki_insert on public.app_config for insert to authenticated
with check (key = 'mikki_picks');

drop policy if exists app_config_mikki_update on public.app_config;
create policy app_config_mikki_update on public.app_config for update to authenticated
using (key = 'mikki_picks')
with check (key = 'mikki_picks');

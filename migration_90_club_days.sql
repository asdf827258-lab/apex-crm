/* 🏆 600클럽 하루 기록 — 판 (말씀대장 참고)
   (사장님 말씀 2026-12-01 「매일 600클럽을 기록하는 캘린더도 만들어주고」 →
    「CRM의 활용으로 연계해서 해줘」)

   ── 무엇을 담나 ─────────────────────────────────────────────────
   한 사람의 하루 활동 개수(TA 몇 통, 얼찍 몇 건 …). 점수는 담지 않습니다 —
   점수표는 화면(club600.html 의 C6_ACTS) <b>한 곳</b>에만 있습니다.
   서버에도 적으면 두 벌이 되어 언젠가 어긋납니다 (5번).
   ★ 고객 이름·전화는 칸이 없습니다. 개수만 담습니다 (3번).

   ── 누가 보나 ───────────────────────────────────────────────────
     본인            읽기 · 쓰기 · 고치기 · 지우기
     지점장 · 팀장   자기 팀 사람 것 읽기만
     대표            전부 읽기만
   ★ 「읽어도 되나」 는 이미 있는 tp_can_read(member) 를 그대로 부릅니다 —
     팀원 약속(team_promises)과 같은 문입니다. 묻는 곳을 둘로 만들지 않습니다 (5번).

   ── 언제 적나 ───────────────────────────────────────────────────
   600클럽은 「매일 인증」 이 규칙입니다. 지난 기록을 몰아서 채우면 규칙이
   무너지므로 <b>오늘과 어제</b>만 적고 고칩니다(어젯밤 깜빡한 것은 아침에).
   휴무 표시(활동 없이 off)만은 앞으로 60일까지 미리 적을 수 있습니다.
   날짜는 한국 시간으로 봅니다.

   되돌리려면:
     drop table if exists public.club_days;
     drop function if exists public.club_days_guard();                      */

create table if not exists public.club_days (
  member_id   uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day         date not null,
  club        smallint not null default 600 check (club in (300, 600)),
  counts      jsonb not null default '{}'::jsonb
              check (jsonb_typeof(counts) = 'object' and pg_column_size(counts) < 2000),
  off         boolean not null default false,
  updated_at  timestamptz not null default now(),
  primary key (member_id, day)
);
create index if not exists club_days_day_idx on public.club_days(day);

create or replace function public.club_days_guard()
returns trigger
language plpgsql security definer set search_path = public as $fn$
declare
  today date := (now() at time zone 'Asia/Seoul')::date;
  k text; v jsonb; n int := 0;
begin
  new.member_id := auth.uid();
  new.updated_at := now();
  for k, v in select * from jsonb_each(new.counts) loop
    n := n + 1;
    if jsonb_typeof(v) <> 'number' or (v::text)::numeric <> floor((v::text)::numeric)
       or (v::text)::numeric < 0 or (v::text)::numeric > 300 then
      raise exception 'club_days: 개수는 0~300 사이 정수입니다 (%)', k;
    end if;
  end loop;
  if n > 30 then raise exception 'club_days: 항목이 너무 많습니다'; end if;
  if n = 0 and new.off then
    if new.day < today - 1 or new.day > today + 60 then
      raise exception 'club_days: 휴무는 어제부터 60일 뒤까지 적습니다';
    end if;
  elsif new.day < today - 1 or new.day > today then
    raise exception 'club_days: 오늘과 어제만 적습니다';
  end if;
  return new;
end;
$fn$;
revoke all on function public.club_days_guard() from public, anon;
/* 트리거로만 돕니다 — 로그인한 사람이 rpc 로 부를 일이 없어 거둡니다
   (EXECUTE 는 트리거를 만들 때만 보므로 거둬도 트리거는 돕니다 · 실제로 넣어 보고 확인) */
revoke all on function public.club_days_guard() from authenticated;

drop trigger if exists club_days_guard on public.club_days;
create trigger club_days_guard before insert or update on public.club_days
  for each row execute function public.club_days_guard();

alter table public.club_days enable row level security;

drop policy if exists club_days_read on public.club_days;
create policy club_days_read on public.club_days for select to authenticated
  using (public.tp_can_read(member_id));
drop policy if exists club_days_ins on public.club_days;
create policy club_days_ins on public.club_days for insert to authenticated
  with check (member_id = auth.uid());
drop policy if exists club_days_upd on public.club_days;
create policy club_days_upd on public.club_days for update to authenticated
  using (member_id = auth.uid()) with check (member_id = auth.uid());
drop policy if exists club_days_del on public.club_days;
create policy club_days_del on public.club_days for delete to authenticated
  using (member_id = auth.uid() and day >= (now() at time zone 'Asia/Seoul')::date - 1);

revoke all on public.club_days from anon, public;
grant select, insert, update, delete on public.club_days to authenticated;

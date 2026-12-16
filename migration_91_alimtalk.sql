/* ============================================================ */
/* 📣 알림톡 보낸 장부 — alimtalk_sends (판 X898)                  */
/* ············································································ */
/* 사장님 말씀 (2026-12-14) 「알림톡 자동발송 서버도 만들어줘」.        */
/*                                                                        */
/* 저녁 6시 예약 함수(alimtalk-cron)가 「내일 약속 안내」 를 보내기     */
/* 전에 한 줄씩 먼저 적고(claim), 보낸 뒤 결과(sent · fail)를 고친다.    */
/* 같은 고객 · 같은 틀 · 같은 약속 시각은 한 줄뿐(unique) — 두 번 안 감. */
/* 이 표가 없으면 서버는 한 통도 안 보낸다(두 번 갈 수 있어서).         */
/*                                                                        */
/* 담는 것: 설계사 · 배정 줄 번호 · 틀 · 약속 시각 · 결과뿐.             */
/* 고객 이름 · 전화번호 · 보낸 글은 담지 않는다 (CLAUDE.md 3번).         */
/*                                                                        */
/* 읽기 : 설계사 본인 줄만 (오늘 몇 통 갔나 — 600클럽 화면)              */
/* 쓰기 : 아무도 못 씀 — 서버(service_role)만 적는다                    */
/* ============================================================ */
set search_path = public;

create table if not exists public.alimtalk_sends(
  id         uuid primary key default gen_random_uuid(),
  owner_id   uuid not null,
  db_id      uuid not null,
  kind       text not null,
  appt_at    timestamptz not null,
  status     text not null default 'claim',
  note       text not null default '',
  created_at timestamptz not null default now()
);

create unique index if not exists alimtalk_sends_once on public.alimtalk_sends(db_id, kind, appt_at);
create index if not exists alimtalk_sends_owner_day on public.alimtalk_sends(owner_id, created_at desc);

alter table public.alimtalk_sends enable row level security;

drop policy if exists alimtalk_sends_own_select on public.alimtalk_sends;
create policy alimtalk_sends_own_select on public.alimtalk_sends
  for select to authenticated using (owner_id = auth.uid());

revoke all on public.alimtalk_sends from anon, authenticated;
grant select on public.alimtalk_sends to authenticated;

notify pgrst, 'reload schema';

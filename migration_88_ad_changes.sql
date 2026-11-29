/* ─────────────────────────────────────────────────────────────────
   판 X612 · 광고에서 「무엇을 바꿨나」 를 남기는 표

   사장님 말씀 2026-11-29 — 「진짜 광고 전문가가 쓰는 기기처럼 전체
   재구성하고 재관리 해봐」.

   ⚠️ 지금까지 화면은 <b>수를 보여 주기만</b> 했습니다. 광고 관리는
   「바꾸고 → 기다리고 → 읽고 → 또 바꾸는」 일인데, <b>바꾼 기록이
   어디에도 안 남아</b> 무엇이 효과였는지 아무도 못 셉니다. 그래서
   같은 소재를 두 번 끄고, 올렸던 예산을 왜 올렸는지 잊습니다.

   ★ 이 표가 있으면 화면이 <b>바꾼 날 앞 7일과 뒤 7일</b>을 견줘
     「그 바꿈이 통했나」 를 대신 말해 줍니다. 날짜별 수는 이미
     ad_v_board 로 받아 두므로 서버를 더 부르지 않습니다 (7번).

   ⚠️ 효과는 <b>단정하지 않습니다</b>. 앞뒤 7일이 다 안 찼으면
     「아직 못 잼」 이라고 적습니다 (1번 — 지어내지 않습니다).
   ───────────────────────────────────────────────────────────────── */

create table if not exists public.ad_changes (
  id         bigserial primary key,
  at         timestamptz not null default now(),
  kind       text not null,     /* 소재 · 예산 · 랜딩 · 타깃 · 끄기 · 켜기 */
  target     text,              /* 무엇을 — 소재 코드 · 랜딩 key · 캠페인 이름 */
  act        text not null,     /* 어떻게 — 「하루 $20 → $35」 처럼 */
  why        text,              /* 왜 — 뒤에 읽을 사람을 위해 */
  by_uid     uuid default auth.uid(),
  note       text
);

create index if not exists ad_changes_at_idx on public.ad_changes (at desc);

alter table public.ad_changes enable row level security;

/* 읽기 — 로그인한 사람은 다 봅니다. 팀이 같은 판을 보아야 하니까요.
   고객 정보가 아니라 <b>우리가 한 일</b>의 기록이라 가릴 것이 없습니다 (3번). */
drop policy if exists ad_changes_read on public.ad_changes;
create policy ad_changes_read on public.ad_changes
  for select to authenticated using (true);

/* 적기 — 로그인한 사람이 적습니다. by_uid 는 기본값으로 본인이 박힙니다. */
drop policy if exists ad_changes_write on public.ad_changes;
create policy ad_changes_write on public.ad_changes
  for insert to authenticated with check (true);

/* 고치기·지우기는 안 엽니다 — 기록을 뒤에서 고치면 기록이 아닙니다.
   잘못 적었으면 한 줄 더 적어 바로잡습니다. */

grant select, insert on public.ad_changes to authenticated;
grant usage, select on sequence public.ad_changes_id_seq to authenticated;

/* ════════════════════════════════════════════════════════════════════
   구독이 <b>정말로 끝나게</b> 합니다 (판 X611)
   사장님 말씀 2026-11-29 「결제 구독해서, 그 기간이 지나면, 자동으로
   종료되고 관리되도록 만들고 나서 토스페이먼츠 기능을 넣어야 할거 같은데」

   ⚠ 재어 보니 자동결제가 실패하면 status 가 past_due 로만 바뀌고
     next_billing_at 은 <b>그대로</b>였습니다. charge-due 가 고르는 조건이
     status in (active, past_due) and next_billing_at <= now 라서,
     카드가 죽은 고객을 <b>매일 밤 영원히</b> 다시 긁습니다. 실패 횟수를
     세는 칸도 없어서 그 구독은 <b>영원히 past_due</b> 로 남습니다 —
     자동으로 종료되지 않았습니다.

   ★ 칸 둘만 더합니다. 있던 칸은 한 자도 안 고칩니다.
     · fail_count — 잇달아 실패한 횟수. 성공하면 0 으로 돌아갑니다.
     · ended_at   — 자동으로 끝낸 시각. 사람이 해지한 것과 가릅니다.

   ★ plan_until(이용기간)은 <b>여기서 안 건드립니다.</b> 이미 낸 몫은
     끝까지 쓰시게 합니다 — 결제가 실패했다고 그날 바로 닫지 않습니다.

   되돌리기 — alter table public.subscriptions drop column if exists fail_count,
              drop column if exists ended_at;
   ════════════════════════════════════════════════════════════════════ */

alter table public.subscriptions add column if not exists fail_count int default 0;
alter table public.subscriptions add column if not exists ended_at timestamptz;

comment on column public.subscriptions.fail_count is
  '잇달아 실패한 자동결제 횟수. 성공하면 0. 3 이 되면 status=canceled 로 자동 종료한다.';
comment on column public.subscriptions.ended_at is
  '자동으로 끝낸 시각(결제 3번 실패). 사람이 해지한 것은 비어 있다.';

/* 이미 past_due 로 남아 있던 줄은 횟수를 0 에서 시작합니다 —
   지난 실패를 지어내지 않습니다 (CLAUDE.md 1번). */
update public.subscriptions set fail_count = 0 where fail_count is null;

notify pgrst, 'reload schema';

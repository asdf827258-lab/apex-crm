/*
 * APEX YUN PRO — 판 X1136 · 광고 신청 한 장(apply.html)이 쓰는 칸 세 개
 * ─────────────────────────────────────────────────────────────────────
 * 사장님 말씀 (2026-12-21) 「내가 광고돌렸던 것들을 토대로 랜딩페이지를
 * 제작해서 고객이 선택해서 신청할수 있도록 만들고 싶어」.
 *
 * 메타 리드 양식은 메타가 동의를 받아 두므로 ad_leads 에 동의 칸이 없었다.
 * 우리 한 장에서 직접 받으면 그 동의는 <b>우리가</b> 받는다 — 받았다는
 * 사실을 줄에 남기지 않으면 나중에 물었을 때 답할 자료가 없다.
 *
 * 세 칸만 보탠다. 표를 새로 만들지 않는다 — 들어오는 길이 둘(메타 양식 ·
 * 우리 한 장)이어도 리드가 머무는 자리는 하나여야 「넘길 차례」가 한 곳에
 * 선다 (CLAUDE.md 5번).
 */

alter table public.ad_leads add column if not exists consent    boolean not null default false;
alter table public.ad_leads add column if not exists consent_at timestamptz;
alter table public.ad_leads add column if not exists ip_hash    text;

/* 한 자리에서 쏟아지는 장난 제출을 세기 위한 것이다. 주소 원본은 담지 않고
   소금을 섞은 해시만 남긴다 — 누가 어디서 왔는지 알려는 게 아니라
   한 시간에 몇 번 넣었는지만 세기 위해서다 (recruits.ip_hash 와 같은 꼴). */
create index if not exists ad_leads_ip_idx on public.ad_leads (ip_hash, at desc);

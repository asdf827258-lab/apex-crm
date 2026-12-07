# 🎬 오늘의 한 개

사장님 말씀 (2026-12-07) 「그동안 내가 만든 것들을 통해서 아이디어나, 공유, 설계사들에게
도움이 되는 것들을 **매일 한 개** 만들고, **노션에 그 사용법**이나 방법을 적고, **릴스까지**
만들어 주는 프로그램을 만들어」.

매일 아침 예약 세션이 [`RUN.md`](RUN.md) 를 따라 돕니다. 결과는 노션 표
**「🎬 오늘의 한 개 — 설계사 도움 자료」** (08. 윤시현 프로젝트·시스템 아래) 에 한 줄씩 쌓입니다.

| 파일 | 하는 일 |
|---|---|
| `catalog.js` | 후보 뽑기 — 화면(`docs/화면목록.json`) · 상담자료(`app/상담자료` · `app/재무설계` · `app/insight`) · 새 판(git log). **손으로 적은 목록 없음** |
| `pick.js` | 오늘 것 고르기 — 도움 → 아이디어 → 공유 순으로 돌고, 노션에 이미 있는 「키」 는 건너뜀 |
| `shot.js` | 진짜 화면을 폰 크기로 찍기 — 가짜 서버는 `scripts/smoke.js` 의 STUB 을 그대로 읽어 씀 |
| `lint.js` | 글 규칙 — 지어낸 금액 · 세금 결론 · 단정 · 실명 · 길이 · 「질문 없는 고객 멘트」 |
| `reel.html` · `reel.js` | 릴스 — 토스 옷(밝은 바탕·흰 카드·블루) · 1080×1920 · 30fps · 약 30초 · 소리 없음 |
| `page.js` | 노션 본문 — 매일 같은 모양: 한 줄 → 릴스 → 언제 → 이렇게 → 고객 앞 한마디 → 지킬 것 → 어디에 → 캡션 |
| `example.json` | 첫날 견본 (인생 자산 곡선) |

## 손으로 한 번 돌리기

```bash
export NODE_PATH=/opt/node22/lib/node_modules PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers
node daily-one/pick.js                                   # 오늘 무엇?
node daily-one/shot.js --screen mikki /tmp/x/shot.png    # 화면 찍기
node daily-one/lint.js daily-one/example.json            # 글 검사
node daily-one/reel.js daily-one/example.json /tmp/x     # 릴스 (그림 shot 은 json 옆 경로)
```

## 사람이 하는 것

- 노션에서 「초안」 을 보고 → **「확인함」** 으로 바꿉니다.
- 영상을 내려받아 인스타 릴스로 올리고(음악은 거기서) → **「릴스 올림」**.
- 특정 주제를 시키고 싶으면 예약 세션에 「내일은 `screen:mikki`」 처럼 키를 주면 됩니다.

⚠ 이 폴더는 **점검이 아닙니다** — `checks.tsv` 에 넣지 않습니다. `lint.js` 는 그날 글만 봅니다.

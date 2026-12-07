# 오늘의 한 개 — 매일 도는 차례 (예약 세션이 이 파일을 따라 합니다)

APEX 로 만든 것들 가운데 **하루에 하나**를 골라, 설계사에게 도움 되는
① 노션 사용법 페이지 ② 릴스 영상(1080×1920 · 약 30초)을 만듭니다.
**저장소에는 아무것도 커밋하지 않습니다** — 결과는 노션에만 쌓입니다.

| 무엇 | 어디 |
|---|---|
| 노션 표 | `🎬 오늘의 한 개 — 설계사 도움 자료` · data source `collection://42f20c36-b1e3-810d-820b-000b316afe45` |
| 견본 글 | `daily-one/example.json` (2026-12-07 · 인생 자산 곡선) |
| 작업 폴더 | 세션의 scratchpad (아래 `$S`) — 저장소 안에 만들지 않습니다 |

```bash
export NODE_PATH=/opt/node22/lib/node_modules PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers
S=<scratchpad>; mkdir -p $S/out
```

---

## 1. 이미 한 것 받기 — 같은 것을 두 번 올리지 않는다 (CLAUDE.md 5-1)

노션 표를 SQL 로 읽습니다.

```sql
SELECT "키", "date:날짜:start" FROM "collection://42f20c36-b1e3-810d-820b-000b316afe45"
```

- **오늘(KST) 날짜 줄이 이미 있으면 거기서 멈춥니다.** 「오늘 것은 이미 있습니다」 한 줄과 링크만 남깁니다.
- 「키」 를 한 줄에 하나씩 `$S/done.txt` 에 적습니다.

## 2. 고르기

```bash
node daily-one/pick.js --done $S/done.txt > $S/pick.json
```

갈래는 날마다 돕니다 — **도움**(화면 하나) → **아이디어**(상담자료 하나) → **공유**(새로 나온 판).
사람이 정해 준 것이 있으면 `--key <키>` 로 그것을 씁니다.

## 3. 근거 읽기 — 지어내지 않는다 (CLAUDE.md 1번)

글에 들어가는 **모든 말은 이 단계에서 읽은 것에서만** 나옵니다.

| 갈래 | 읽을 것 | 찍을 것 |
|---|---|---|
| 도움 `screen:<id>` | `app/index.html` 에서 그 화면을 그리는 자리(`'<id>'` 로 찾기) · 화면에 찍히는 글 · `docs/사용가이드_설계사용.md` 에 그 화면이 있으면 그것 | `node daily-one/shot.js --screen <id> $S/shot.png` |
| 아이디어 `deck:<파일>` | 그 파일의 글(태그 벗겨서) · 단계 대본 · `app/index.html` 에서 그 파일을 부르는 자리(앱 어디서 여는지) | `node daily-one/shot.js --file <파일> [--taps n] $S/shot.png` — 탭해서 넘기는 자료는 핵심 장까지 넘겨서 |
| 공유 `release:Xnnn` | `git show <sha> --stat` · 커밋 쪽지 · `docs/말씀대장.tsv` 의 그 판 줄 · 바뀐 화면의 글 | 바뀐 화면이 분명하면 `--screen` 으로 |

- 찍은 그림은 **반드시 눈으로 봅니다**(Read). 빈 화면 · 로그인 문 · 오류 · 「데이터 없음」 뿐이면 **넣지 않습니다** (`shot` 칸을 지움 → 영상은 큰 그림 카드로 섭니다).
- 실제 고객 이름이 찍혔으면 넣지 않습니다. (가짜 서버라 찍힐 길은 없지만, 봤다면 버립니다.)

## 4. 글 쓰기 — `$S/today.json`

`daily-one/example.json` 과 **같은 칸**을 씁니다.

| 칸 | 무엇 | 길이 |
|---|---|---|
| `hook` | 첫 3초 — 설계사가 「어, 나 얘기네」 하는 한 줄. `**강조**` 는 블루 | 40자 |
| `problem` | 이럴 때 있으시죠? | 70자 |
| `steps` | **꼭 셋** — `t` 제목 · `d` 설명 | 16자 · 42자 |
| `say` | 고객 앞 한마디 — **묻듯이, 다정하게** | 72자 |
| `cta` | 마지막 장 | 36자 |
| `caution` | 영상 아래 작은 글 | |
| `caption` · `hashtags` | 인스타 캡션 · 해시태그 열 개 안쪽 | |
| `usage` | 노션 본문 — `when` · `where` · `how[]`(단계, 실제 단추 이름 그대로) · `talk[]` · `caution` | |
| `numbers` | 글에 **금액**이 나오면 하나하나 `{v, from}` — 어느 파일 몇째 줄인지 | |
| `source` | 근거 파일 | |

지킬 것 (`lint.js` 가 기계로도 봅니다 — 걸리면 영상을 안 만듭니다)

- **세금**: 「비과세」 는 「요건 충족 시」 와 함께. 「비과세 상품입니다」 같은 결론 금지. 한도·나이·개월 수를 적지 않습니다 (CLAUDE.md 2번).
- **보험료·보장**을 말하면 caution 에 「**심사 결과에 따릅니다**」.
- **단정 금지**: 무조건 · 반드시 나옵니다 · 보장됩니다 · 손해 없습니다.
- **이름**: 견본은 「홍길동」 만.
- **고객에게 하는 말**(`say` · `usage.talk`)은 설명이 아니라 **질문을 섞은 다정한 말** — 「~해 보실래요?」 「~어디쯤이세요?」.
- **짧게**. 릴스는 한 장에 한 생각. 다 알려 주려 하지 말고 「써 보고 싶게」 만 합니다. 자세한 것은 노션에.
- 화면에 없는 기능을 말하지 않습니다. 단추 이름은 **화면에 찍힌 그대로**.

```bash
node daily-one/lint.js $S/today.json
```

## 5. 릴스 만들기

```bash
node daily-one/reel.js $S/today.json $S/out      # 1분쯤 — <날짜>_reel.mp4 · <날짜>_cover.png
for t in 2 6 11 18 23 28; do ffmpeg -loglevel error -y -ss $t -i $S/out/*_reel.mp4 -frames:v 1 -vf scale=360:-1 $S/f$t.png; done
```

- 「칸을 넘친 장면」 경고가 뜨면 글을 줄이고 다시 만듭니다.
- 프레임 몇 장을 **눈으로 봅니다**. 글자가 깨졌거나(□) 겹쳤으면 고칩니다.

## 6. 노션에 올리기

1. `notion-create-file-upload` 두 번 — `<날짜>_reel.mp4` 는 **`content_type: "video/mp4"`** 를 꼭 줍니다(안 주면 `application/mp4` 로 잡혀 올리기가 거절됩니다), `<날짜>_cover.png` 는 그대로.
2. 받은 주소로 올립니다. 열쇠는 **파일로** 넘기고 바로 지웁니다 (로그에 남기지 않습니다).
   ```bash
   printf 'authorization: Bearer <받은 값>\n' > $S/h.txt
   curl -sS -X POST -H @$S/h.txt -F "file=@$S/out/<날짜>_reel.mp4;type=video/mp4" <upload_url>; rm -f $S/h.txt
   ```
3. 본문을 만듭니다 — 받은 `suggested_markdown` 둘을 넘깁니다.
   ```bash
   node daily-one/page.js $S/today.json '<video source="file-upload://…" />' '<image source="file-upload://…" />' > $S/page.md
   ```
4. `notion-create-pages` — parent `data_source_id: 42f20c36-b1e3-810d-820b-000b316afe45`, icon 은 글의 `icon`.
   - 제목: 짧은 화면 이름 — 한 줄 요지
   - `date:날짜:start` 오늘 · `갈래` · **`상태: 초안`** (사람이 보고 「확인함」 으로 바꿉니다)
   - `화면` · `키`(pick 의 key 그대로) · `캡션`(첫 두 문장) · `릴스`: `[{type:"file_upload", file_upload:{id:<영상 id>}}]`
   - content: `$S/page.md`

## 7. 끝맺음

- 한 줄로 남깁니다: 오늘 무엇을 · 노션 링크 · 걸린 것이 있었으면 무엇이.
- **영상이 안 만들어졌으면** 페이지는 그대로 만들되(`릴스 첨부 전` 으로 섭니다) 왜 안 됐는지 페이지 맨 위 callout 에 적습니다. 숨기지 않습니다.
- 저장소에 커밋·푸시하지 않습니다. 인스타그램에 올리지 않습니다 — 올리는 것은 사람이 합니다.

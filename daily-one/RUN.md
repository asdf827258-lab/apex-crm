# 오늘의 한 개 — 매일 도는 차례 (예약 세션이 이 파일을 따라 합니다)

사장님 말씀 (2026-12-07) — 「내 crm을 **오픈 안 하고** 여기서 좋은 기능을 **감칠맛 나게만** 만들어서,
또는 **정보 전달**, 설계사들이 **관심 있어 할 만한 것**들을 분석해서, **인스타 · 유튜브**에 홍보하고 싶어」.

하루에 **영상 한 편**(1080×1920 · 20~40초 · 인스타 릴스 = 유튜브 쇼츠 같은 파일)과
**올리는 사람용 노션 페이지**(인스타 캡션 · 유튜브 제목·설명 · 근거)를 만들고,
설계사가 **직접 써 보는 「오늘의 한 조각」**(카드 세 장짜리 연습 페이지 · 같은 링크에 쌓임)을 하나 보탭니다.

사장님 말씀 (2026-12-07, 이어서) 「설계사한테 **도움이 되는 것들**은 왜 안 만들어? **조금씩 써 보게끔** 해 주고 싶은데」.
**올리는 것은 사람이 합니다.** 저장소에는 아무것도 커밋하지 않습니다.

| 무엇 | 어디 |
|---|---|
| 노션 표 | `🎬 오늘의 한 개` · data source `collection://42f20c36-b1e3-810d-820b-000b316afe45` |
| 견본 | `daily-one/examples/teaser.json`(맛보기) · `daily-one/examples/info.json`(정보) |
| 이름·DM 말 | `daily-one/brand.json` — 여기 한 곳만 |
| 작업 폴더 | 세션의 scratchpad (아래 `$S`) — 저장소 안에 만들지 않습니다 |

```bash
export NODE_PATH=/opt/node22/lib/node_modules PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers
S=<scratchpad>; mkdir -p $S/out
```

## 세 가지 약속 — 이것을 어기면 안 올리느니만 못합니다

1. **CRM 을 열지 않는다.** 보여 주는 것은 「결과」 와 「느낌」 뿐 — 메뉴 이름 · 누르는 순서 · 주소 · 화면 전체를
   보여 주지 않습니다. 화면 그림은 언제나 흐리게, 또렷한 곳은 **한 칸만**(그림의 35% 안쪽).
2. **지어내지 않는다.** 통계·금액은 **기관 원문 또는 원문을 인용한 기사를 직접 열어** 확인한 것만.
   검색 요약을 믿지 않습니다 — 2026-12-07 에 검색 요약은 「53.9%」 라 했고 기사 원문은 「51.4%」 였습니다.
   확인 못 한 숫자는 빼고, 숫자 없이 만듭니다.
3. **세금은 조건부 · 보장은 심사 결과** (CLAUDE.md 2번). 상품·회사를 권하지 않습니다 — 설계사에게 하는 이야기입니다.

---

## 1. 이미 한 것 받기 — 같은 것을 두 번 올리지 않는다 (CLAUDE.md 5-1)

```sql
SELECT "키", "date:날짜:start" FROM "collection://42f20c36-b1e3-810d-820b-000b316afe45"
```

- **오늘(KST) 날짜 줄이 이미 있으면 멈춥니다.** 「오늘 것은 이미 있습니다」 + 링크만.
- 「키」 를 한 줄에 하나씩 `$S/done.txt` 에.

## 2. 고르기

```bash
node daily-one/pick.js --done $S/done.txt > $S/pick.json
```

| 갈래 | 재료 | 만드는 것 |
|---|---|---|
| 🔒 **맛보기** | 화면(`screen:`) · 새 판(`release:`) | 「이게 된다고?」 — 결과만. 흐린 화면 한 칸. 끝은 DM |
| 📊 **정보** | 상담자료(`deck:`) 의 **주제**를 실마리로 | 설계사가 궁금해할 사실 — 기관 통계 1~2개, 출처를 영상에 |
| 💬 **화법** | 화법 책의 장(`talk:`) | ✗ 이렇게 말하면 → ✓ 이렇게 바꾸면 (질문을 섞어 다정하게) |
| 📰 **트렌드** | 없음 — 그날 찾습니다 | 이번 주 설계사 업계 소식 하나를 설계사 눈으로 |

- 고른 것이 홍보거리가 안 되면(점검·자 고침·관리자 화면·빈 화면 등) 그 키를 `$S/done.txt` 에 보태고 다시 고릅니다.
- **트렌드**는 이렇게 찾습니다 — 「보험설계사」 「GA」 「보험업계 제도」 「금융감독원 보험」 으로 지난 7일 기사를 찾고,
  설계사의 **소득 · 일 · 고객 · 제도 변화** 에 닿는 것 하나를 고릅니다. 키는 `news:<기관-주제-날짜>` 로 짓습니다.
  ⚠ 기사 본문을 **직접 열어** 숫자와 날짜를 옮깁니다. 확인 못 한 날짜는 적지 않습니다 (CLAUDE.md 9번).
- 사람이 정해 준 것이 있으면 `--key <키>`.

## 3. 재료 읽기

| 갈래 | 읽을 것 | 그림 |
|---|---|---|
| 맛보기 | `app/index.html` 에서 그 화면을 그리는 자리 · 화면에 찍힌 글 / 판이면 `git show <sha>` · `docs/말씀대장.tsv` 그 판 줄 | `node daily-one/shot.js --screen <id> $S/shot.png` → **눈으로 봅니다**(Read). 빈 화면·로그인 문·오류면 그림 없이 |
| 정보 | 그 자료의 글(태그 벗겨서) — 주제와, 자료가 이미 인용한 기관 이름을 실마리로. **숫자는 자료에서 베끼지 말고 기관 원문에서 다시 확인** | 없음 (stat 장면) |
| 화법 | 그 장의 글 — 상황 · 피할 말 · 바꿀 말 | 없음 |
| 트렌드 | 기사 원문 · 가능하면 기관 보도자료 | 없음 |

## 4. 글 쓰기 — `$S/today.json`

`daily-one/examples/*.json` 과 같은 칸을 씁니다. 장면은 4~8개, **첫 장면 hook · 마지막 cta**.

| 장면 | 쓰임 | 칸 |
|---|---|---|
| `hook` | 첫 3초 — 넘기던 손이 멈추는 한 줄 (질문 · 반전 · 숫자) | `text` 40자 · `emoji` |
| `card` | 공감 · 짧은 말 | `label` · `text` 80자 |
| `stat` | 큰 숫자 하나 (세어 올라감) | `label` · `big` · `unit` · `text` · **`from` 필수** |
| `shot` | 🔒 흐린 화면 + 또렷한 한 칸 | `title` · `img`(json 옆 경로) · `spot:[x,y,w,h]` 비율 |
| `list` | 1~3 줄 | `label` · `items:[{t,d}]` |
| `say` | 고객 앞 한마디 | `text` — **질문을 섞어 다정하게** |
| `compare` | ✗ → ✓ | `bad` · `good` |
| `cta` | 끝 — `brand.json` 의 DM 말 | `text` · `sub` · `note`(출처·심사 안내) |

그리고 `caption`(인스타) · `hashtags`(열 개 안쪽) · `youtube:{title(60자·#Shorts), description, tags}` ·
`numbers:[{v, from, url}]`(**영상·캡션·설명에 나온 통계·금액 전부**) · `source` · `why`(왜 이 주제가 설계사에게 먹히는지 두세 줄).

글맛 — 「감칠맛」:
- **다 알려 주지 않습니다.** 궁금하게 끝냅니다. 「어떻게?」 는 DM 으로.
- 한 장면 한 생각. 문장은 짧게, 강조(`**…**`)는 장면마다 하나.
- 설계사가 「내 얘기네」 할 자리부터 — 미루는 연락, 거절, 소득, 정착, 고객 질문.

```bash
node daily-one/lint.js $S/today.json     # 걸리면 고칩니다 — 영상은 lint 를 지나야 만들어집니다
```

## 5. 영상 만들기

```bash
node daily-one/reel.js $S/today.json $S/out      # 1분쯤 — <날짜>_reel.mp4 · <날짜>_cover.png
for t in 2 6 10 14 18 22; do ffmpeg -loglevel error -y -ss $t -i $S/out/*_reel.mp4 -frames:v 1 -vf scale=360:-1 $S/f$t.png; done
```

프레임을 **눈으로 봅니다** — 글자 깨짐(□) · 겹침 · 흐린 화면 속 또렷한 칸이 엉뚱한 곳이면 고쳐서 다시.

## 6. 노션에 올리기

1. `notion-create-file-upload` 두 번 — 영상은 **`content_type: "video/mp4"`** 를 꼭(안 주면 `application/mp4` 로 잡혀 거절), 표지는 그대로.
2. 받은 주소로 올립니다. 열쇠는 **파일로** 넘기고 바로 지웁니다.
   ```bash
   printf 'authorization: Bearer <받은 값>\n' > $S/h.txt
   curl -sS -X POST -H @$S/h.txt -F "file=@$S/out/<날짜>_reel.mp4;type=video/mp4" <upload_url>; rm -f $S/h.txt
   ```
3. `node daily-one/page.js $S/today.json '<video …/>' '<image …/>' > $S/page.md`
4. `notion-create-pages` — parent `data_source_id: 42f20c36-b1e3-810d-820b-000b316afe45`, icon 은 글의 `icon`.
   - `제목`: 글의 `title` · `date:날짜:start` 오늘 · `갈래` · **`상태: 초안`** · `화면`: 재료 이름 · `키`
   - `캡션`: 캡션 첫 문장 · `유튜브 제목` · `릴스`: `[{type:"file_upload", file_upload:{id:<영상 id>}}]`
   - content: `$S/page.md`

## 6-1. 오늘의 한 조각 — 설계사 손에 쥐여 주는 것

영상은 보여 주기만 합니다. 이것은 **써 보게** 합니다 — 하루 카드 세 장(누르면 뒤집힘 · 내 말투로 적기 · 「익혔어요」 ·
「하나 더」) + 상담 전 체크 세 줄. **링크는 하나**(`brand.json` 의 `piece.url`)이고, 지난 조각은 아래에 쌓입니다.

1. 지난 페이지 받기 — `read_artifact` (slug = `brand.json` 의 `piece.slug`) 로 HTML 을 받아 `$S/piece_old.html` 에 **그대로** 적고,
   그 결과의 version 을 적어 둡니다.
2. 고르기 — 영상과 **따로** 고릅니다(화법·정보만).
   ```bash
   node daily-one/piece.js --keys $S/piece_old.html > $S/piece_done.txt
   node daily-one/pick.js --only 화법,정보 --done $S/piece_done.txt > $S/piece_pick.json
   ```
3. 재료를 읽고 `$S/piece.json` 을 씁니다 — 꼴은 `daily-one/examples/piece.json`.
   - `swaps` 5~11장 (하루 세 장씩 보이고, 「하나 더」 로 더). `bad` = 피할 말 · `good` = 바꾼 말(**질문 꼴**, 아니면 `statement:true`) · `why` 한두 줄.
   - 화법이면 그 장의 「이렇게 말하지 않고 → 이렇게」 를 **옮깁니다.** 정보면 `askBad:"고객이 이렇게 물으면"` ·
     `askGood:"이렇게 답해 보기"` 로 바꿔 「고객 질문 → 설계사 답」 카드로 씁니다.
   - **자료에 없는 말을 지어내지 않습니다.** 세금 한도 · 나이 · 개월 숫자는 빼고 「요건」 으로 (CLAUDE.md 2번).
   - `checks` 세 줄(오늘 상담 전에 해 볼 것) · `lines`(지킬 선) · `source`(어느 자료에서 옮겼고 무엇을 다듬었는지).
4. 만들고 보기
   ```bash
   mkdir -p $S/piece && node daily-one/piece.js $S/piece.json $S/piece/index.html --from $S/piece_old.html
   ```
   걸리면 고칩니다. `--from` 이 어제 조각을 그대로 안고 옵니다 — **빠뜨리면 지난 조각이 사라집니다.**
5. 다시 펴내기 — `list_files` 로 파일 이름을 본 뒤 `publish_files`(slug · base_version = 1번의 version ·
   files `[{as:"index.html", path:"$S/piece/index.html"}]`). 링크 공유 범위가 `public` 이면 `shared_live:"public"` 도.
   충돌이 나면 1번부터 다시.
6. 노션 페이지(6번)의 맨 아래에 한 줄 — `🧩 오늘의 한 조각: <제목> — <piece.url>`.
   ⚠ artifact 도구가 없는 날은 1~5 를 건너뛰고, 끝맺음에 「한 조각 못 펴냄 — 도구 없음」 이라고 적습니다.

## 7. 끝맺음

- 한 줄: 오늘 무엇을 · 노션 링크 · 한 조각 제목 · 걸린 것.
- 영상이 안 만들어졌으면 페이지는 만들되(「영상 첨부 전」) 왜 안 됐는지 맨 위에 적습니다.
- 커밋·푸시하지 않습니다. 인스타·유튜브에 올리지 않습니다.

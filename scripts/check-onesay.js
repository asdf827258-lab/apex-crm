/* ══════════════════════════════════════════════════════════════════
   check-onesay.js — <b>한 물음에는 한 답.</b> 화면이 스스로 모순되지 않나.

   사장님 말씀 (2026-09-24) — 「오늘 누구를 대할까 를 <b>세 곳이 따로</b>
   답합니다. … 「몇 분 남았나」 가 <b>한 곳에서만</b> 나옵니다」

   ── 왜 점검 218가지가 다 초록인데 이 일이 났나 ─────────────────────
   점검은 저마다 <b>자기가 지키려고 만든 것</b>만 봅니다. 「카드가 잘 서나」
   「미션이 잘 서나」 는 각각 초록인데, <b>둘을 나란히 놓고 견주는 자</b>가
   없었습니다. 2026-09-25 에 손으로 재어 보니 한 화면에 이렇게 있었습니다 —
     · 퀘스트 띠   「오늘 <b>3분</b> 중 1번째」
     · 아침 미션   「오늘 관리 <b>0/1명</b>」
     · 카드의 1번  홍길동A(AP)  ↔  미션 ①의 1번  홍길동B(TA)
   <b>틀린 값은 아닙니다</b> — 세는 것이 서로 다릅니다. 그런데 화면에 그렇게
   안 적혀 있어서, 사장님 눈에는 같은 물음에 두 답입니다.

   ── 어떻게 잡나 ───────────────────────────────────────────────────
   숫자를 적는 자리가 <b>제 입으로</b> 무슨 물음에 답하는지 말하게 합니다
   (<code>data-ask</code>). 그러면 기계가 견줄 수 있습니다 —
     [1] 「오늘 N분/명/개」 라고 적으면서 <b>이름표를 안 단</b> 자리
     [2] 대장(ASK)에 없는 <b>낯선 이름표</b>
     [3] <b>같은 이름표끼리 수가 다른</b> 자리  ← 진짜 버그
     [4] <b>다른 이름표가 다른 수</b>를 말하는데, 무엇을 세는지 화면에 안
         적힌 자리 (사장님이 못 가리는 자리)
     [5] 미션에 뜬 분이 <b>오늘 큐 밖</b>에서 온 것 (지어낸 사람)
     [6] 「1번」 이 두 곳에서 <b>다른 사람</b>

   ★ <b>기준선은 줄이라고만 있습니다.</b> [4][6] 은 오늘 어긋난 자리가
     있어 그 수를 적어 둡니다 — <b>늘면 빨간불</b>이고, 줄이면 기준선도 같이
     내려 주십시오. 「지금 이만큼 어긋나 있다」 를 <b>숫자로 남기는 것</b>이
     이 점검이 하는 일입니다 (8번).
   ══════════════════════════════════════════════════════════════════ */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), url = require('url');
const ROOT = process.cwd(), PORT = 8941;
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json' };
const srv = http.createServer((rq, rs) => {
  const p = decodeURIComponent(url.parse(rq.url).pathname.split('?')[0]);
  if (p.indexOf('/.netlify/functions/') === 0) {
    rs.writeHead(200, { 'Content-Type': 'application/json' });
    rs.end(JSON.stringify({ key: null, why: '없음', from: 'env', has: false })); return;
  }
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { rs.writeHead(404); rs.end('no'); return; }
  rs.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(rs);
});
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };

/* ── 물음 대장 ────────────────────────────────────────────────────
   이름표를 하나 새로 쓰려면 <b>여기에 먼저</b> 적습니다. 그래야 「아무 이름이나
   붙여서 견주기를 피하는」 일이 안 생깁니다.
     뜻   — 무엇을 세는가 (사람 말로)
     구별 — 그 물음이 <b>다른 물음과 다르다</b>는 것을 화면에서 알아볼 낱말.
            으뜸 물음(오늘 볼 분 전부)에는 없습니다 — 그것이 기본이라서. */
const ASK = {
  '오늘몇분':        { 뜻: '오늘 볼 분 전부 (hmLeft·hmCount)', 구별: null },
  /* 2026-12-14 (판 X884) — 메뉴 「🏆 고객관리 [600클럽]」 화면 머리의 두 수. 홈 「오늘의 미션」 머리(🏆 N / 30P · M명)와 <b>같은 자</b>입니다 —
     점수는 c6Data().p / goal, 사람 수는 c6Pool().rows 길이(home-v2.js). 오늘 볼 분(할 일 건수)과 다른 물음이라 이름표를 따로 둡니다. */
  /* 2026-12-22 (판 X1120) — 🙋 비서 화면 「따라가기」 머리에도 같은 수가 섭니다(app/biseo-follow.js).
     세는 곳은 여전히 c6Data() 한 곳이고, 따라가기는 <b>그 수를 보여 줄 뿐</b> 따로 세지 않습니다. */
  '오늘600':         { 뜻: '오늘 600클럽 활동량 점수 / 목표 (home-v2 c6Data · 비서 · 따라가기)', 구별: ['P'] },
  '걸분600':         { 뜻: '600클럽 맞춤 오늘 걸 분 사람 수 (home-v2 c6Pool rows)', 구별: ['걸 분', '걸분'] },
  /* 2026-12-16 (판 X979) — 600클럽 화면 맨 위 「🎓 오늘 교육」 의 참석 수 / 오늘 교육 수 (home-v2 c6EdHtml · 10P 는 C6_ACT.edu 한 곳) */
  '교육600':         { 뜻: '오늘 교육 참석 수 / 오늘 적힌 교육 수 (home-v2 c6EdHtml)', 구별: ['참석'] },
  /* 2026-12-06 (판 X750) — 👥 고객 명단 하나(다음 연락일 차례)의 묶음 머리글. <b>사람 수</b>이고 홈 「오늘 볼 분」(할 일 건수 ·
     달력 · 마디까지)과 다른 물음입니다. 세는 곳은 cus-v2 의 grpOf 하나 — 오늘 = 다음 연락일이 오늘이거나 홈 오늘 목록(cliFToday)에
     든 분, 밀림 = 다음 연락일이 지난 분. 홈에는 안 섭니다. */
  '명단오늘분':      { 뜻: '고객 명단 「오늘 연락할 분」 사람 수 (cus-v2 grpOf · cliFToday)', 구별: ['연락할', '명단'] },
  '명단밀린분':      { 뜻: '고객 명단 「밀림」 — 다음 연락일이 지난 분 (cus-v2 grpOf · nxOf)', 구별: ['밀림', '밀린'] },
  /* 2026-10-31 (판 X284) — 📇 <b>한 장 띠</b> 머리의 「고객 N분」. 오늘 볼 분이 아니라
     <b>맡은 배정 DB 전부</b>입니다(미접촉·계약완료까지). 세는 곳은 arStageN().tot
     하나이고, 누구 것인지는 hwhoFor 가 정합니다 — 상담현황 카드와 같은 자입니다. */
  /* 2026-10-31 (판 X287) — 「지금 할 것」 테두리 안 🕗 칸의 「약속이 지난 분 N분」.
     세는 곳은 arApptPast 하나(AP·PC·CS 중 약속 날이 오늘 전) · 📇 띠의 🕗 칸과 같은 자 */
  /* 2026-10-31 (판 X289) — 「지금 할 것」 테두리 안 💬 칸의 「소개 여쭐 차례 N분」.
     증권전달 단계 전부(hmReferRows) — arStageN 의 증권전달 칸과 같은 수입니다 */
  '소개여쭐분':       { 뜻: '증권전달 단계인 분 (hmReferRows 길이 = arStageN 증권전달 · hwhoFor)', 구별: ['소개', '여쭐'] },
  '약속지난분':       { 뜻: '약속 날이 지난 AP·PC·CS (arApptPast 길이 · hwhoFor)', 구별: ['지난', '지남'] },
  '맡은고객몇분':     { 뜻: '맡은 배정 DB 전부 (arStageN.tot · hwhoFor)', 구별: ['고객', '연락부터'] },
  /* 2026-10-13 (판 X97) — 🚗 동선 카드가 「약속 없는 날」 에 적는 수입니다.
     <b>오늘 볼 분과 다른 물음</b>입니다 — 지역이 적힌 내 담당 가운데 아직
     만나야 할 분(AP·PC·CS·증권전달) 전부이고, 오늘 걸 분이 아닙니다.
     ⚠ 처음에는 지역마다 수를 적었는데(순천시 5분 · 여수시 3분) 이름표를
       달 수 없었습니다 — 한 이름표에 수가 둘이면 [3] 이 「갈렸다」 고 봅니다.
       그래서 <b>합계 하나</b>만 적고 지역 이름은 글로 둡니다. */
  '묶이는동네몇분':   { 뜻: '지역이 적힌 내 담당 중 만나야 할 분 전부 (hmRtRgTop 합계)', 구별: ['묶', '동네', '지역'] },
  /* 2026-10-20 (판 X142) — 약속이 없는 날 🚗 동선 카드가 <b>한 동네를 권하며</b>
     적는 수입니다. 위 「묶이는동네몇분」 과 <b>다른 물음</b>입니다 — 그쪽은 동네
     둘의 합계이고, 이쪽은 <b>권해 드린 그 한 동네</b>에 만나야 할 분입니다.
     세는 곳은 hmRtMeet 하나이고, 같은 화면 두 자리(권한 줄 · 「가시는 김에」)가
     이 이름표를 함께 답니다 — 갈리면 [3] 에서 그대로 빨간불입니다.        */
  '권한동네몇분':     { 뜻: '권해 드린 한 동네에 만나야 할 분 (hmRtMeet 길이)', 구별: ['만나야', '권', '동네', '김에'] },
  /* 2026-10-20 (판 X142) — <b>약속이 있는 날</b>의 같은 자리입니다. 동네를
     「권해 드린」 것이 아니라 <b>약속이 그 동네</b>라 다른 물음입니다 —
     그래서 이름표를 갈라 둡니다. 고르는 곳은 hmRtHtml 의 mAsk 하나입니다. */
  '약속동네만나야할분': { 뜻: '오늘 약속이 있는 지역에 만나야 할 분 (hmRtMeet 길이)', 구별: ['만나야', '지역', '김에'] },
  /* 2026-10-20 (판 X142) — 같은 🚗 카드의 <b>한 줄 위</b> 수입니다. 위 둘과
     <b>또 다른 물음</b>입니다 — 단계로 고른 「만나야 할 분」 이 아니라
     <b>오늘 연락 주기가 돌아온 분</b>(arTouch) 가운데 그 동네 분입니다.
     그래서 「5분」 바로 아래 「8명」 이 서는 것이 맞습니다. 전에는 약속이
     없는 날엔 이 줄이 아예 안 떠서 이름표가 없어도 걸리지 않았습니다. */
  '동네오늘걸분':     { 뜻: '그 동네에서 오늘 연락 주기가 돌아온 분 (hmRtNear 길이)', 구별: ['걸', '동네', '지역'] },
  '전화로약속잡을분': { 뜻: '전화로 약속 잡을 분만 (HM_MS_POOL 단계)', 구별: ['전화', '약속', 'TA', '미접촉'] },
  /* 2026-10-02 — 위 띠의 🔔 칩과 곁기둥 「알람」 카드가 <b>같은 수</b>를 적습니다.
     세는 곳은 almLeftToday() 하나이고, 이름표가 같아 갈리면 그 자리에서 빨간불입니다. */
  '오늘남은알람':     { 뜻: '오늘 아직 안 지난 알람 번수 (almLeftToday)', 구별: null },
  /* 2026-10-02 — 🔥 칩과 「이번 주」 카드가 <b>같은 수</b>를 적습니다.
     세는 곳은 actStreak() 하나입니다 (토·일을 건너뛴 평일 연속 수). */
  /* 2026-10-02 · 사장님 말씀 「토·일도 가동으로 세줘」 — 달력 그대로입니다 */
  '연속가동일':       { 뜻: '연속으로 가동한 날 수 (actStreak · 토·일도 셈)', 구별: null },
  /* 2026-10-02 — 목각 「이번 주」 칸의 세 수 가운데 <b>셀 수 있는 둘</b>.
     세는 곳은 DAYRANK.actRange 하나이고, 줄은 hmActRows 한 곳에서 모읍니다.
     주의 첫날은 mcalWkStart(월요일) 한 곳이 압니다 — 바로 아래 주간 격자와
     <b>같은 주</b>여야 합니다. 세 번째(예상업적)는 못 세므로 이름표가 없습니다. */
  '이번주전화':       { 뜻: '이번 주(월~오늘) 전화 기록 건수 (hmWkAct)', 구별: null },
  '이번주만남':       { 뜻: '이번 주(월~오늘) 만남 기록 건수 (hmWkAct)', 구별: null },
  /* 2026-10-02 — 목각의 「보낼 말 보기」 칸. 세는 곳은 mstDueList 하나이고,
     고객 365일의 「📆 계약 마디 접점」 과 <b>같은 자</b>가 셉니다.
     ⚠ 「이번 달 것 전부」 입니다 — 오늘 것이나 지난 것만이 아닙니다. */
  '이번달마디':       { 뜻: '이번 달에 날이 든 계약 마디 건수 (mstDueList.mon · 보낸 것까지)', 구별: null },
  /* 2026-10-02 — 사장님 말씀 「보낸 뒤에 답도 적을 수 있게 만들어줘」.
     보낸 마디 가운데 <b>답을 아직 안 적은 것</b>의 수입니다. 홈의 「💌 이번 달
     고객 관리」 와 고객 365일의 「💬 보냈습니다」 토막이 <b>같은 수</b>를
     적습니다 — 세는 곳은 mstDueList.ansNo 하나입니다.
     ⚠ 「답이 없었다」 는 <b>적은 것</b>이라 이 수에서 빠집니다. 안 적은 것만
       셉니다 — 모르는 것과 없는 것은 다릅니다 (1번). */
  '답적을마디':       { 뜻: '보낸 마디 가운데 답을 아직 안 적은 건수 (mstDueList.ansNo)', 구별: null },
  /* 2026-10-02 — 사장님 말씀 「예상업적을 셀 수 있도록 스스로 매일 볼 수 있도록
     해. 지난달 업적과 이번달 예상업적 - 현재업적」. 세는 곳은 <b>apex-pex.js</b>
     하나이고 「DB · 업적관리」 도 같은 파일을 부릅니다.
     ⚠ 단위는 <b>원</b>입니다 (4번) — dbs.expect_premium 이 원입니다.
     ⚠ 셋은 <b>다른 물음</b>이라 서로 달라야 맞습니다. 이름이 갈려 있어야
       자가 「같은 수인가」 를 엉뚱하게 묻지 않습니다. */
  '이번달업적':       { 뜻: '이번 달에 체결한 건의 업적(원) — 보류·무산 뺌 (pexSum.now)', 구별: null },
  '지난달업적':       { 뜻: '지난달에 체결한 건의 업적(원) (pexSum.last)', 구별: null },
  '진행중예상업적':   { 뜻: '아직 체결 안 된 건의 예상업적 합(원) (pexSum.live)', 구별: null },
  /* 2026-10-09 — 🌙 <b>저녁 한 장</b>(hmNight*)이 적는 수입니다. 사장님이
     지도에서 고르신 ㉠ — 「하루가 끝났을 때 오늘 몇 분에게 · 무엇을 · 그래서
     무엇이 남았나」. 세는 곳은 <b>hmMsCare() 하나</b>이고, 저녁 칸은 그것을
     부르기만 합니다 — 여기서 다시 세지 않습니다 (5번).
     ⚠ 위 「오늘몇분」 과 <b>다른 물음</b>입니다 — 그것은 분모이고 이것은
       그 중 <b>오늘 정말 닿은</b> 분의 수입니다(체크가 아니라 기록 last 로 셈).
       화면에 그렇다고 적혀 있지 않으면 사장님 눈에는 두 답이라,
       「닿은」 을 구별로 둡니다. */
  '오늘닿은분':       { 뜻: '오늘 정말 닿은 분의 수 — 체크가 아니라 기록(last) (hmMsCare.done)',
                       구별: ['닿', '기록', '대한'] },
  /* 2026-10-21 (판 X150) — 홈 맨 위 「✅ 오늘 할 일」 칸의 <b>꼬리 한 줄</b>이
     적는 수입니다. 위 「오늘몇분」 과 <b>다른 물음</b>입니다 — 그쪽은 오늘
     전부(분모)이고 이쪽은 <b>이 칸에 아직 안 보여 준 나머지</b>입니다.
     홈은 4.2화면이 끝이라 줄을 HM_NXS 줄까지만 세우고, 못 보여 준 수를
     이 한 줄이 말합니다 (1번 — 안 적으면 보여 준 것이 전부인 줄 아십니다). */
  '맨위에안보인분':   { 뜻: '맨 위 칸이 아직 안 보여 준 나머지 (hmLeft − 보여 준 줄 수)',
                       구별: ['더', '차례', '올라'] },
  /* 2026-10-22 (판 X153) — 🔁 <b>돌아가기 한 줄</b>이 적는 수입니다. 사장님
     말씀 「그 터치가 끝난다면 다른 지역으로 돌아가면서」. 위 「권한동네몇분」
     과 <b>다른 물음</b>입니다 — 그쪽은 그 동네에서 <b>만나야 할 분</b>
     (hmRtMeet · 오늘 약속 잡힌 분은 뺌)이고, 이쪽은 그 동네 전체에서
     <b>오늘 아직 안 닿은 분</b>(hmRtRgRound.left)입니다. 같은 동네라도
     수가 다를 수 있고, 다른 것이 맞습니다. */
  '권한동네남은분':   { 뜻: '권한 동네에서 오늘 아직 안 닿은 분 (hmRtRgRound.left)',
                       구별: ['남았', '닿', '넘어'] },
  /* ⏰ 판 X426 (말씀 X04) — 홈의 「코앞에 온 만기·갱신」 접이 머리.
     세는 곳은 baxRows() 하나이고 baxSoon 이 거르기만 합니다 (5번). */
  '코앞만기몇분':     { 뜻: '납입·갱신이 이번 달·다음 달인 분 + 보장이 올해 끝나는 분 (baxSoon.n)',
                       구별: ['만기', '갱신', '이번 달'] }
};
/* ⚠ 2026-09-25 현재 어긋나 있는 자리 — <b>늘면 빨간불</b>입니다.
   [4] 1곳 — 「오늘 관리 0/1명」 이 무엇을 세는지 화면에 안 적혀 있습니다.
   [6] 1곳 — 카드의 1번(AP)과 미션 ①의 1번(TA)이 다른 사람입니다.
   둘 다 <b>셈이 아니라 말</b>의 문제라 고치면 기준선을 0 으로 내리십시오. */
/* 2026-10-09 · 안가려짐 <b>1 → 0</b> — 아침 미션 머리의 「오늘 관리 0/1명」 을
   「<b>약속 잡을 분</b> 0/1명」 으로 고쳤습니다. 그 줄에는 이름표
   전화로약속잡을분 이 달려 있는데, 글에 그 물음을 가려 주는 낱말이 하나도
   없어 <b>무엇을 세는지 화면에 안 적혀</b> 있었습니다. 바로 위 인사가 「오늘
   3개예요」 라고 적는데 여기는 1 이니, 사장님 눈에는 같은 물음에 두 답이었습니다.
   ★ <b>셈은 한 자도 안 건드렸습니다</b> — 수는 그대로이고 말만 고쳤습니다.
     「셈이 아니라 말의 문제」 라고 이 자가 지난번에 적어 둔 그대로입니다. */
const BASE = { 이름표없음: 0, 낯선이름표: 0, 안가려짐: 0, 다른1번: 1 };

const SEED = `
 document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(x=>x.remove());
 OS.session={user:{id:'me'}};
 OS.profile={id:'me',name:'홍길동',role:'master',active:true,plan:'vip',team_id:'t1'};
 window.osLoadProfile=function(){};window.osProfileApply=function(){};window.osShowLoginGate=function(){};
 window.arLoad=function(){};window.osLoadClients=function(){};window.cmLoadAll=function(cb){if(cb)cb();};
 window.toast=function(){};window.setupShow=function(){return false;};window.osIsOwner=function(){return true;};
 GB.loaded=true;GB.teams=[{id:'t1',name:'1팀'}];GB.teamOf={me:'t1'};GB.rows=[{id:'me',name:'홍길동'}];
 var _e={};window.arRowOf=function(i){return i==='me'?{id:'me',name:'홍길동',sc:_e,raw:_e}:null;};
 OS_NTC={list:[],loaded:true,busy:false,err:'',max:12,posting:false,at:Date.now(),sig:null};
 OS_NOTICE=null;window.osNoticeLoad=function(){};window.osNoticeLocalGet=function(){return null;};
 AR.rep={};AR.loaded=true;AR.busy='';AR.err='';AR.cliRows=[];AR.calls=[];
 /* 단계를 <b>섞어</b> 둡니다 — 카드 큐(전부)와 미션 풀(전화 자리)이
    갈리는 판이라야 이 점검이 할 일이 있습니다 */
 AR.db=[{id:'d1',who:'me',name:'홍길동A',region:'순천',src:'일반',stage:'AP',days:3,n:2,res:'상담',cAt:'',pAt:''},
        {id:'d2',who:'me',name:'홍길동B',region:'광양',src:'개척',stage:'TA',days:9,n:1,res:'부재',cAt:'',pAt:''},
        {id:'d3',who:'me',name:'홍길동C',region:'여수',src:'일반',stage:'PC',days:6,n:3,res:'상담',cAt:'',pAt:''}];
 CM.loaded=true;CM.who={me:'홍길동'};CM.meta={};
 OSC.loaded=true;OSC.busy=false;OSC.err='';OSC.list=[];
 try{['apex_hm_qdone_v1','apex_hm_skip_v1','apex_hm_fold_v1','apex_newslive'].forEach(function(k){localStorage.removeItem(k);});}catch(e){}
 if(typeof NLIVE!=='undefined'){NLIVE.items=[];NLIVE.at='';}
 HWHO.id='';CM.pick='';CM.picked=true;go('home');`;

(async () => {
  await new Promise(r => srv.listen(PORT, r));
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 430, height: 932 } });
  await ctx.route('**://**', r => r.request().url().indexOf('127.0.0.1:' + PORT) >= 0
    ? r.continue() : r.abort());
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 140)));
  await page.goto('http://127.0.0.1:' + PORT + '/app/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2800);
  await page.evaluate(SEED);
  await page.waitForTimeout(1600);

  const R = await page.evaluate(() => {
    const pane = document.getElementById('dynPane');
    /* 「오늘 … N분/명/개」 라고 적는 자리를 다 찾는다 */
    const RE = /(\d+)\s*(분|명|개)(?![월일])/;
    const said = [];
    const walk = document.createTreeWalker(pane, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = walk.nextNode())) {
      const e = n.parentElement;
      if (!e || !e.offsetParent) continue;
      /* 그 자리가 <b>오늘</b> 이야기를 하고 있나 — 한 칸 위 글까지 본다 */
      const near = ((e.closest('[data-ask]') || e.parentElement || e).textContent || '').replace(/\s+/g, ' ');
      const t = (n.nodeValue || '').replace(/\s+/g, ' ');
      if (!RE.test(t)) continue;
      if (!/오늘/.test(near)) continue;
      /* 이름표는 <b>제 자리나 위쪽</b> 어디에 있어도 된다 */
      const holder = e.closest('[data-ask]');
      const ns = (near.match(/(\d+)\s*(?:분|명|개)/g) || []).map(s => parseInt(s, 10));
      said.push({
        글: near.trim().slice(0, 48),
        ask: holder ? holder.getAttribute('data-ask') : '',
        수: ns.length ? ns[ns.length - 1] : parseInt((t.match(RE) || [])[1], 10)
      });
    }
    /* 「1번이 누구인가」 */
    const card = ((pane.querySelector('.hm-now .hm-now-m .m b') || {}).textContent || '').replace(/님$/, '').trim();
    const host = document.getElementById('hmMsHost');
    const msNames = ((host && host.textContent) || '').match(/홍길동[A-Z]/g) || [];
    let queue = [];
    try { queue = hmLeft().list.map(z => z.t || ''); } catch (e) {}
    let two = {};
    try { two = { hmLeft: hmLeft().all, hmCount: (hmCount() || {}).total }; } catch (e) {}
    return { said, card, msNames, queue, two };
  });

  /* 같은 글이 여러 text node 로 쪼개져 두 번 잡히는 것을 접는다 */
  const seen = {}, said = [];
  R.said.forEach(s => { const k = s.ask + '|' + s.글; if (!seen[k]) { seen[k] = 1; said.push(s); } });

  console.log('\n[0] 홈이 <b>「오늘 …」 숫자</b>를 적는 자리');
  said.forEach(s => console.log('      ' + (s.ask ? ('[' + s.ask + '] ') : '[이름표 없음] ') + s.수 + ' ← 「' + s.글 + '」'));
  is(said.length > 0, '  적는 자리를 찾았다 — ' + said.length + '곳');

  console.log('\n[1] 숫자를 적으면 <b>무엇을 세는지 스스로 말한다</b> (data-ask)');
  const 없음 = said.filter(s => !s.ask);
  is(없음.length <= BASE.이름표없음,
    '  이름표 없이 적는 자리 ' + 없음.length + '곳 — 기준선 ' + BASE.이름표없음 +
    (없음.length ? (' ← ' + 없음.map(s => '「' + s.글.slice(0, 26) + '」').join(' · ')) : ''));

  console.log('\n[2] 이름표는 <b>물음 대장에 있는 것</b>만 쓴다');
  const 낯선 = said.filter(s => s.ask && !ASK[s.ask]);
  is(낯선.length <= BASE.낯선이름표,
    '  대장에 없는 이름표 ' + 낯선.length + '가지 — 기준선 ' + BASE.낯선이름표 +
    (낯선.length ? (' ← ' + [...new Set(낯선.map(s => s.ask))].join(' · ')) : ''));

  console.log('\n[3] <b>같은 이름표끼리 수가 같다</b> — 여기가 갈리면 진짜 버그다');
  const by = {};
  said.forEach(s => { if (!s.ask) return; (by[s.ask] = by[s.ask] || []).push(s); });
  Object.keys(by).forEach(k => {
    const ns = [...new Set(by[k].map(s => s.수))];
    is(ns.length === 1,
      '  [' + k + '] ' + by[k].length + '곳이 모두 <b>' + ns.join(' / ') + '</b> 라고 말한다' +
      (ns.length > 1 ? ' ← 갈렸다. ' + (ASK[k] ? ASK[k].뜻 : '') : ''));
  });

  console.log('\n[4] <b>다른 물음이면 그렇다고 화면에 적혀 있다</b>');
  const nums = [...new Set(Object.keys(by).map(k => by[k][0].수))];
  let 안가려짐 = 0;
  Object.keys(by).forEach(k => {
    const d = ASK[k] && ASK[k].구별;
    if (!d) return;                      /* 으뜸 물음은 가릴 것이 없다 */
    const 글 = by[k].map(s => s.글).join(' ');
    const ok = d.some(w => 글.indexOf(w) >= 0);
    if (!ok) 안가려짐++;
    console.log('      [' + k + '] ' + (ok ? '가려진다' : '<b>안 가려진다</b>') +
      ' — 「' + by[k][0].글.slice(0, 34) + '」 (' + ASK[k].뜻 + ')');
  });
  is(nums.length <= 1 || 안가려짐 <= BASE.안가려짐,
    '  다른 수를 말하면서 <b>무엇을 세는지 안 적은</b> 자리 ' + 안가려짐 + '곳 — 기준선 ' + BASE.안가려짐 +
    (nums.length > 1 ? (' · 화면에 선 수 ' + nums.join(' / ')) : ' · 수가 하나뿐이라 헷갈릴 일이 없다'));

  console.log('\n[5] 미션에 뜬 분은 <b>오늘 큐에서</b> 나온다 — 따로 고르지 않는다 (5번)');
  let 밖 = R.msNames.filter(nm => R.queue.indexOf(nm) < 0);
  is(밖.length === 0,
    '  큐 밖에서 온 분 ' + 밖.length + '명' + (밖.length ? (' ← ' + 밖.join(' · ')) : '') +
    ' · 큐 ' + R.queue.join(' → '));
  /* ⚠ 위 한 줄만으로는 <b>거저 통과합니다</b> — 미션이 제 손으로 고르더라도
     그 분들이 큐에도 있으면 아무 말이 없습니다. 실제로 되돌려 보고 알았습니다.
     그래서 <b>한 분을 끝내 놓고</b> 봅니다. 끝낸 분은 큐에서 빠지므로,
     미션이 큐를 안 보고 있으면 <b>그 분이 ① 에 그대로 남아</b> 걸립니다 (8번). */
  const F = await page.evaluate(async () => {
    const before = ((document.getElementById('hmMsHost') || {}).textContent || '').match(/홍길동[A-Z]/g) || [];
    /* <b>미션에 떠 있는 분</b>을 끝냅니다 — 큐에만 있고 미션에 없는 분을
       끝내면 「빠졌다」 가 저절로 참이라 자가 헛집습니다 (8번). */
    const L = hmLeft().list;
    const who = L.filter(z => before.indexOf(z.t) >= 0)[0] || L[0] || {};
    hmQfin(who.key);
    await new Promise(r => setTimeout(r, 500));
    const after = ((document.getElementById('hmMsHost') || {}).textContent || '').match(/홍길동[A-Z]/g) || [];
    let q = []; try { q = hmLeft().list.map(z => z.t || ''); } catch (e) {}
    return { 끝낸분: who.t || '', before, after, 큐: q };
  });
  const 남음 = F.끝낸분 && F.after.indexOf(F.끝낸분) >= 0;
  const 밖2 = F.after.filter(nm => F.큐.indexOf(nm) < 0);
  is(!남음 && 밖2.length === 0,
    '  <b>「' + (F.끝낸분 || '?') + '」 을 끝내니</b> 미션 ① 에서도 빠진다 — ' +
    '미션 ' + (F.before.join('·') || '없음') + ' → ' + (F.after.join('·') || '없음') +
    ' · 큐 ' + (F.큐.join('·') || '없음') +
    (남음 ? ' ← <b>끝냈는데 남아 있습니다</b>' : '') +
    (밖2.length ? (' ← 큐 밖: ' + 밖2.join('·')) : ''));

  console.log('\n[6] <b>「1번」 이 두 곳에서 같은 사람인가</b>');
  const 다름 = (R.card && R.msNames.length && R.card !== R.msNames[0]) ? 1 : 0;
  is(다름 <= BASE.다른1번,
    '  카드의 1번 「' + (R.card || '없음') + '」 · 미션 ①의 1번 「' + (R.msNames[0] || '없음') + '」 — ' +
    (다름 ? '<b>다릅니다</b>' : '같습니다') + ' · 기준선 ' + BASE.다른1번);

  console.log('\n[7] 「오늘 몇 분」 을 <b>두 함수가 세는데</b> 값이 같은가 (5번)');
  is(R.two.hmLeft === R.two.hmCount,
    '  hmLeft() ' + R.two.hmLeft + ' · hmCount() ' + R.two.hmCount +
    (R.two.hmLeft === R.two.hmCount ? ' — 같다' : ' ← <b>갈렸다.</b> 한 곳만 남기십시오'));

  console.log('\n[8] 콘솔');
  is(errs.length === 0, '  터진 곳이 없다' + (errs.length ? (' ← ' + errs.slice(0, 3).join(' | ')) : ''));

  /* ══ [9] <b>목표와 실제를 글로 가른다</b> (H17) ═════════════════════
     2026-10-04 · 사장님 말씀 H17 「오늘 누구를 대할까 를 한 곳만 답하게」 의
     남은 자리. 한 화면에 <b>「전화 열 통」</b>(하루 목표)과 <b>「오늘 볼 분
     1분」</b>(hmLeft 가 센 실제)이 나란히 서서, 같은 물음에 두 답이 있는 것처럼
     보였습니다. <b>물음이 둘이었습니다</b> — 셈이 아니라 말을 고쳤습니다.
     ★ 위 [1]~[4] 는 이 자리를 <b>못 봅니다</b> — 「열」 은 한글 숫자라
       (\d+)(분|명|개) 에 안 걸리고, 「통」·「건」 도 안 걸립니다. 그래서
       <b>글로</b> 봅니다.
     ★ <b>박아 둔 사람 수</b>도 같이 봅니다 — 체크판 d2 에 「5명 중 2명」 이
       박혀 있었고(이 수가 5 였던 때의 글), 바로 아래 주석이 「여기 또 적으면
       다른 숫자를 말하게 됩니다」 라고 경고해 둔 그 자리였습니다 (5번).   */
  console.log('\n[9] <b>목표와 실제를 글로 가른다</b> (H17) — 「열 통」 은 목표, 「1분」 은 센 수');
  const fs9 = require('fs'), path9 = require('path');
  const IDX9 = fs9.readFileSync(path9.join(process.cwd(), 'app/index.html'), 'utf8');
  const 토막 = (a, b) => { const i = IDX9.indexOf(a); if (i < 0) return ''; const j = IDX9.indexOf(b, i);
    return j < 0 ? IDX9.slice(i, i + 4000) : IDX9.slice(i, j); };
  const MS9 = 토막('var HM_MS=[', '\n];');
  const CK9 = 토막('var CK_ITEMS={', "\n    ['d6'");
  /* 목표 수(msKo·msN)를 쓰는 줄마다 「목표」 가 적혀 있나 */
  const 목표줄 = (blk) => blk.split('\n').filter(l => /msKo\(\)|msN\(\)/.test(l) && !/^\s*(\/\*|\*)/.test(l));
  const 안밝힌 = [].concat(목표줄(MS9), 목표줄(CK9)).filter(l => l.indexOf('목표') < 0);
  is(안밝힌.length === 0,
    '  목표 수를 적는 줄 ' + (목표줄(MS9).length + 목표줄(CK9).length) + '곳이 다 <b>「목표」 라고 적는다</b>'
    + (안밝힌.length ? ('\n      ✗ ' + 안밝힌.map(l => l.trim().slice(0, 58)).join('\n      ✗ ')) : ''));
  /* 실제로 센 수를 적는 카드는 <b>「오늘 볼 분」</b> 이라고 적나 */
  is(/data-ask="오늘몇분">오늘 볼 분/.test(IDX9),
    '  센 수를 적는 카드는 <b>「오늘 볼 분」</b> 이라고 적는다 — 목표와 한눈에 갈립니다');
  /* 사람 수를 <b>박아 둔</b> 자리가 없나 — 한 곳(HM_MS_N)에서만 옵니다 */
  const 박음 = [].concat(MS9.split('\n'), CK9.split('\n'))
    .filter(l => !/^\s*(\/\*|\*)/.test(l) && /'[^']*\d+\s*(명|분|통|건)/.test(l));
  is(박음.length === 0,
    '  사람 수를 <b>박아 둔 자리가 없다</b> — 전부 HM_MS_N 한 곳에서 옵니다 (5번)'
    + (박음.length ? ('\n      ✗ ' + 박음.map(l => l.trim().slice(0, 58)).join('\n      ✗ ')) : ''));

  console.log('\n──────────────────────────────');
  console.log(bad ? ('✗ ' + bad + '개 — 한 화면이 스스로 다른 말을 합니다')
                  : '✓ 한 물음에 한 답입니다 (어긋난 자리는 기준선 안쪽).');
  await browser.close(); srv.close();
  process.exit(bad ? 1 : 0);
})();

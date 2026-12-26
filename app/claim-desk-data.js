/* 📮 회사별 보험금 청구 받는 길 — 한 곳 (app/apex-claim-send.js 가 읽습니다 · 점검 scripts/check-clsend.js)
   사장님 말씀 2026-12-14 「회사별 청구접수내용을 모두 파악하고, 보낼수 있도록 만들어야지」.
   ★ 값마다 src(읽은 주소) · trust(공식 | 2차) 가 붙습니다. 지어 적은 값은 없습니다 (CLAUDE.md 1번).
   ★ 번호 · 주소는 바뀝니다 — 고칠 때는 이 파일 하나만 고칩니다 (5번). gaps 는 「확인 못 한 단서」 — 보낼 번호로 쓰지 않습니다.
   ★ side:true 인 팩스는 개인 보험금 청구용이 아닌 번호(단체 · 재물 · 분할 등)입니다 — 「보낼 번호」 로 고르지 않습니다. */
window.CLAIM_DESK={
 "checked": "2026-12-14",
 "how": "2026-12-14 각 회사 공식 홈페이지 · 청구서 PDF · 앱스토어 설명을 먼저 읽었습니다. 많은 회사 홈페이지가 해외 접속을 막아, 검색엔진 색인으로만 본 값과 모음 사이트 값은 「2차」 로 적었습니다(한 번 더 확인). 공식으로 확인 못 한 단서는 gaps 에만 두고 화면의 「보낼 번호」 로 쓰지 않습니다.",
 "list": [
  {
   "name": "삼성생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "모니모(삼성금융통합앱) 생명 화재 카드 증권 — 앱스토어 판매자 Samsungcard Co., Ltd. / 설명: '삼성생명 · 삼성화재 보험금 청구', '(선택) 사진 - 보험금 청구 시 서류 이미지 등록'",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id379577046",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.samsunglife.com/individual/cs/guide/MDP-CURDO010110M",
    "src": "https://www.samsunglife.com/individual/cs/guide/MDP-CURDO010110M",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "부산광역시 중구 부산우체국 사서함 189호 삼성생명 사고 보험금 접수 담당(우편번호 48931) — 단, 수익자가 회사인 경우 접수불가",
    "src": "https://www.samsunglife.com/individual/cs/guide/MDP-CURDO010110M",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.samsunglife.com/dcms/upload/2025/03/07/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C(%EA%B0%9C%EC%9D%B8)_20250307.pdf",
    "src": "https://www.samsunglife.com/dcms/upload/2025/03/07/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C(%EA%B0%9C%EC%9D%B8)_20250307.pdf",
    "trust": "공식"
   },
   "call": {
    "no": "1588-3114",
    "src": "https://www.samsunglife.com/individual/cs/guide/MDP-CURDO010110M",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "사고보험금 상담센터(1577-4118) · 고객센터(1588-3114)",
     "src": "https://www.samsunglife.com/individual/cs/guide/MDP-CURDO010110M",
     "trust": "공식"
    },
    {
     "t": "보험금 청구 사유에 해당하는 구비서류를 준비한 후 가까운 삼성생명 플라자 또는 지점을 방문하시거나 담당 컨설턴트, 우편, 팩스, 인터넷을 통해 접수하실 수 있습니다.",
     "src": "https://www.samsunglife.com/individual/cs/guide/MDP-CURDO010110M",
     "trust": "공식"
    },
    {
     "t": "팩스, 인터넷 접수 — 청구금액이 1,000만원 이하일 때 접수 가능 (장해: 단, 피보험자와 상해시수익자가 서로 다른 경우 접수불가)",
     "src": "https://www.samsunglife.com/individual/cs/guide/MDP-CURDO010110M",
     "trust": "공식"
    },
    {
     "t": "※ 모바일, 홈페이지, FAX 등 사본접수 가능대상 - 청구금액 1,000만원 이하 (실손은 금액제한 없음) - 단, 장해/진단은 피보험자 = 상해시 수익자 계약, 사망은 사망시 수익자 지정계약에 한함",
     "src": "https://www.samsunglife.com/e_mail/pdf/benefit/benefit-guide.pdf",
     "trust": "공식"
    },
    {
     "t": "정액통원(암/재해/특정상병)은 FAX 접수, 복사본 가능 · 실손통원(외래,처방) FAX접수 및 복사본 가능",
     "src": "https://www.samsunglife.com/e_mail/pdf/benefit/benefit-guide.pdf",
     "trust": "공식"
    },
    {
     "t": "담당 컨설턴트 방문 접수 — 담당 컨설턴트가 없는 경우, '상담컨설턴트 방문접수 서비스'에 대해 문의해 보세요. (문의 : 사고보험금 상담센터 1577-4118)",
     "src": "https://www.samsunglife.com/individual/cs/guide/MDP-CURDO010110M",
     "trust": "공식"
    },
    {
     "t": "우편, 팩스, 인터넷, 모바일 접수의 경우 접수제한사유가 있을 수 있으니 청구 사유별 세부내용을 확인하시기 바랍니다.",
     "src": "https://www.samsunglife.com/individual/cs/guide/MDP-CURDO010110M",
     "trust": "공식"
    }
   ],
   "gaps": "팩스 번호: 읽은 공식 안내(청구사유별안내 화면·보험금 지급절차 안내 PDF·청구서 PDF) 어디에도 팩스 '번호'는 없음 — 팩스 접수가 된다는 말만 있음 → null. samsunglife.com 은 자바스크립트 화면이라 본문을 그 화면의 JS 묶음(https://www.samsunglife.com/assets/js/view_pc_individual_cs_guide.aa9f8d92.js)에서 풀어 읽었음(src 는 화면 주소로 적음). 이메일 청구: '이메일상담'만 있고 이메일 청구 접수 안내는 없음. 카카오 청구: 공식 근거 못 찾음. 실손24 참여: 확인 못 함. 예전 '삼성생명 모바일 창구' iOS 앱(id416962263)은 지금 한국 앱스토어에서 404 — 그래서 앱은 모니모로 적음(삼성생명 자체 앱의 현재 여부는 미확인). 미확인 단서: 검색 색인에 pcyber.samsunglife.com 사망보험금 안내가 '우편, FAX, 인터넷 접수 불가'로 나오나 그 페이지는 열리지 않았고(417) 청구사유별안내 표(사망 칸에도 팩스 ○)와 어긋남 — 사망보험금은 1577-4118 확인 필요."
  },
  {
   "name": "한화생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "한화생명 (앱스토어 판매자 HANWHALIFE CORPORATION) — 설명: '[보험금 신청] 영수증 사진만으로 보험금을 빠르게 신청하고 진행상황을 확인할 수 있어요.'",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id1448335675",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.hanwhalife.com",
    "src": "https://image.kebhana.com/cont/download/insdocument/provide/L01B14101_agree.pdf",
    "trust": "공식"
   },
   "kakao": null,
   "post": null,
   "form": null,
   "call": {
    "no": "1588-6363",
    "src": "https://image.kebhana.com/cont/download/insdocument/provide/L01B14101_agree.pdf",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "가까운 지점·고객센터를 방문하거나, 담당FP/우편/인터넷/모바일/FAX 등을 통하여 접수하실 수 있습니다. 인터넷/모바일/FAX 접수는 가능 금액 등 제한이 있을 수 있으니 청구 유형별로 세부내역을 확인하시기 바랍니다. (한화생명 스마트V상해보험 약관 가이드북, 하나은행 게시본)",
     "src": "https://image.kebhana.com/cont/download/insdocument/provide/L01B14101_agree.pdf",
     "trust": "공식"
    },
    {
     "t": "청구 유형별 표: 지점ㆍ고객센터 방문/우편 = 사망·장해·진단·입원/통원/수술·실손 모두 ● / 인터넷·모바일/FAX = 입원/통원/수술·실손만 ●",
     "src": "https://image.kebhana.com/cont/download/insdocument/provide/L01B14101_agree.pdf",
     "trust": "공식"
    }
   ],
   "gaps": "www.hanwhalife.com · m.hanwhalife.com 은 이 환경에서 연결이 끊기고(해외 차단 추정), direct.hanwhalife.com 은 'Request Rejected' — 공식 청구 안내 화면을 직접 못 읽음. 그래서 팩스·우편·양식·금액 한도는 null. 미확인 단서(검색 색인 발췌, 사용 전 반드시 원문 확인): ① 청구절차 화면(https://www.hanwhalife.com/static/main/myPage/insurance/accident/MY_INAP000_P10000.htm)에 'FAX: 콜센터 상담(계약관계자 본인 유선확인)후 안내 받은 Fax 번호로 구비서류 송부' — 고정 팩스번호가 아니라 통화 후 안내받는 방식으로 보임. ② 팩스 한도가 화면마다 '100만원 이하'와 '1,000만원 이하'로 어긋나고, 다른 화면엔 '실손보험 전(全)건 및 정액보험 청구금액 100만원 이하는 사본으로 청구 가능'. ③ 우편 주소 '[04513] 서울시 중구 세종대로 39, 서울상공회의소 6층 한화생명 사고보험금 우편청구 심사담당자' — 원문 미열람. ④ FP플래너(FP대리청구) 경로 언급. 카카오 청구: 근거 못 찾음. 실손24: 미확인."
  },
  {
   "name": "교보생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "교보생명 - 오늘도 교보로부터 (앱스토어 판매자 Kyobo life Insurance Co.,LTD.) — 설명: '타사의 보험까지 모바일 사진으로 쉽게 청구 할 수 있어요', '카메라, 사진 : … 사고보험금 신청 서비스 … 서류 촬영, 저장된 서류 사진 등록'",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id1642268866",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.kyobo.com",
    "src": "https://image.kebhana.com/cont/download/insdocument/provide/L05184367_agree.pdf",
    "trust": "공식"
   },
   "kakao": null,
   "post": null,
   "form": null,
   "call": {
    "no": "1588-1001",
    "src": "https://image.kebhana.com/cont/download/insdocument/provide/L05184367_agree.pdf",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "교보생명 콜센터 1588-1001 평일 09:00~18:00 · 전국 고객PLAZA 평일 09:00~15:30 (교보변액연금보험(무배당)[B] 약관, 하나은행 게시본)",
     "src": "https://image.kebhana.com/cont/download/insdocument/provide/L05184367_agree.pdf",
     "trust": "공식"
    },
    {
     "t": "실손: 진단서, 진료비계산서, 진료비세부내역서 (합산 10만원 이하 청구 시 진단병명확인 서류 생략가능. 단, 산부인과, 항문외과, 비뇨기과, 피부과 예외)",
     "src": "https://image.kebhana.com/cont/download/insdocument/provide/L05184367_agree.pdf",
     "trust": "공식"
    }
   ],
   "gaps": "kyobo.com · kyobo.co.kr · news.kyobo.com 이 해외 접속을 막음(GEO-403, '해외에서도 평일 09:00~15:30 한국시간에는 업무 처리 가능'이라고 적힘) — 조사 시각이 한국시간 18시대라 못 읽음. 한국시간 평일 낮에 다시 열면 읽을 수 있음. 미확인 단서(검색 색인 발췌, 원문 미열람): ① '보험금 전용 고객센터(1588-1810)를 통해 팩스번호 부여 후 청구' / '콜센터 또는 담당 컨설턴트 소속 지점으로 연락하여 받으신 FAX번호로 서류를 전송' — 고정 팩스번호 아님. ② 팩스 청구 500만원 이하(원본발급 절차 동의 시 사본으로 1천만원까지라는 문구도 있음), 옛 화면엔 100만원 이하. ③ 18:00 이후 전송 서류는 다음 영업일 접수. ④ 우편: '서울시 영등포구 영등포로 96 교보생명빌딩 6층 교보생명 사고보험금 우편청구 담당자'(사망보험금은 우편 불가). ⑤ 02-721-3842 는 민원용 팩스로 보험금 청구용 아님. 청구 화면 후보: https://www.kyobo.com/dgt/web/dti/insurance/accInq/intro · 필요서류 https://www.kyobo.com/dgt/web/customer/support/need-papers/list. 카카오 청구·실손24: 미확인."
  },
  {
   "name": "신한라이프",
   "g": "life",
   "aka": [
    "신한생명",
    "오렌지라이프",
    "신한라이프생명"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "신한 SOL라이프 - 신한라이프 대표플랫폼 (앱스토어 판매자 SHINHAN LIFE INSURANCE CORPORATION) — 설명: '보험금청구: 보험금 청구, 보험금 예상조회 등', '필요서류 첨부, 사진촬영 등'",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id431560955",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.shinhanlife.co.kr/hp/cdhf0020t01.do",
    "src": "https://www.shinhanlife.co.kr/hp/cdhf0020t01.do",
    "trust": "공식"
   },
   "kakao": {
    "name": "시니어 간편톡 청구 서비스(알림톡) — '피보험자와 수익자가 동일한 계약을 보유중인 65세 이상의 고객이 알림톡에서 … 치료 서류를 사진으로 촬영해 전송하면 전담 직원이 고객에게 직접 연락' (디지털타임스 2025-12-03 기사)",
    "src": "https://www.dt.co.kr/article/12032944",
    "trust": "2차"
   },
   "post": {
    "addr": "(구)신한생명: (우편번호 04535) 서울특별시 중구 소공로 70 서울중앙우체국 사서함 160호 신한라이프 보험금접수 담당자 앞 (택배발송불가) / (구)오렌지라이프: (우편번호 04535) 서울특별시 중구 소공로 70 서울중앙우체국 사서함 50호 신한라이프 보험금접수 담당자 앞 (택배발송불가)",
    "src": "https://www.shinhanlife.co.kr/bizxpress/cdh/cdhf/ps/pa/dc/__etc/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%ED%95%84%EC%88%98%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EB%A5%BC%EC%9C%84%ED%95%9C%EC%83%81%EC%84%B8%EB%8F%99%EC%9D%98%EC%84%9C.pdf",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.shinhanlife.co.kr/bizxpress/cdh/cdhf/ps/pa/dc/__etc/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%ED%95%84%EC%88%98%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EB%A5%BC%EC%9C%84%ED%95%9C%EC%83%81%EC%84%B8%EB%8F%99%EC%9D%98%EC%84%9C.pdf",
    "src": "https://www.shinhanlife.co.kr/bizxpress/cdh/cdhf/ps/pa/dc/__etc/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%ED%95%84%EC%88%98%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EB%A5%BC%EC%9C%84%ED%95%9C%EC%83%81%EC%84%B8%EB%8F%99%EC%9D%98%EC%84%9C.pdf",
    "trust": "공식"
   },
   "call": {
    "no": "1588-5580",
    "src": "https://www.shinhanlife.co.kr/hp/cdhf0020t02.do",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "신한라이프 온(On) 콜센터 1588-5580 (해외 82-2-2131-3000) · 보험금 문의 단축번호 0",
     "src": "https://www.shinhanlife.co.kr/hp/cdhf0020t02.do",
     "trust": "공식"
    },
    {
     "t": "ARS 1588-5580 → 사고보험금 4 + 서비스번호: 보험금 직접 접수 1 · 보험금청구 가상팩스번호 발급 2 · 보험금청구서 양식 발송 3 (고정 팩스번호 대신 가상팩스번호를 발급받는 방식)",
     "src": "https://www.shinhanlife.co.kr/hp/cdhf0040p.pv",
     "trust": "공식"
    },
    {
     "t": "서비스 채널별 접수안내: 사이버창구 · 신한 SOL라이프 앱 · FAX · 우편 · 방문/담당FC · 콜센터",
     "src": "https://www.shinhanlife.co.kr/hp/cdhf0020t01.do",
     "trust": "공식"
    },
    {
     "t": "(3,000만원 이하 보험금 청구건의 경우 관련 제출 서류는 사본으로 제출 가능합니다.) · 3.000만원 이하 보험금 청구시 관련 제출서류는 사본으로 제출 할 수 있으나, 심사 중 필요시 원본을 제출해야 합니다.",
     "src": "https://www.shinhanlife.co.kr/hp/cdhf0020t02.do",
     "trust": "공식"
    },
    {
     "t": "청구서 양식(CLM-02-2107) 안내문: '제출방법 : 지점/창구/고객플라자 방문, 우편, 사이버창구(FAX/파일접수), 고객센터(FAX), 모바일, FC방문' · '500만원 이하 보험금 청구시, 관련 제출서류는 사본으로 제출이 가능합니다.' — 홈페이지 현행 안내(3,000만원)와 금액이 다름",
     "src": "https://www.shinhanlife.co.kr/bizxpress/cdh/cdhf/ps/pa/dc/__etc/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%ED%95%84%EC%88%98%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EB%A5%BC%EC%9C%84%ED%95%9C%EC%83%81%EC%84%B8%EB%8F%99%EC%9D%98%EC%84%9C.pdf",
     "trust": "공식"
    },
    {
     "t": "실손 간편청구 안내 : 수납금액 합계 5만원 이하는 병명 확인서류(진단서, 진료확인서 등)없이 상기 병명 기재만으로 청구 가능합니다.",
     "src": "https://www.shinhanlife.co.kr/bizxpress/cdh/cdhf/ps/pa/dc/__etc/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%ED%95%84%EC%88%98%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EB%A5%BC%EC%9C%84%ED%95%9C%EC%83%81%EC%84%B8%EB%8F%99%EC%9D%98%EC%84%9C.pdf",
     "trust": "공식"
    },
    {
     "t": "실손보험금 접수 대행 서비스: 실손의료비를 보장해주는 보험을 2개 이상 다수 회사에 가입한 경우 … 고객님의 서류를 다른 보험회사로 전송하여 보험금 접수를 대행해주는 제도 (단, 실손의료비 보험금 청구시에만 해당)",
     "src": "https://www.shinhanlife.co.kr/hp/cdhf0020t02.do",
     "trust": "공식"
    },
    {
     "t": "청구서 접수란에 'FC명 / FC코드' 기재칸과 접수방법 '내방 · 우편 · FC · 팩스 · 인터넷 · 모바일' 선택칸이 있음",
     "src": "https://www.shinhanlife.co.kr/bizxpress/cdh/cdhf/ps/pa/dc/__etc/%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%ED%95%84%EC%88%98%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EB%A5%BC%EC%9C%84%ED%95%9C%EC%83%81%EC%84%B8%EB%8F%99%EC%9D%98%EC%84%9C.pdf",
     "trust": "공식"
    },
    {
     "t": "'서류 없는 보험금 청구 서비스'(2026년 4월 도입): 신한SOL라이프 앱에서 간편 인증 후 건강보험심사평가원 진료 내역을 조회해 청구 (한국경제 2026-05-19 기사)",
     "src": "https://www.hankyung.com/article/2026051955221",
     "trust": "2차"
    }
   ],
   "gaps": "고정 팩스번호는 공개 안 됨 — ARS 4+2 로 '가상팩스번호'를 그때그때 발급받는 방식이라 fax 는 비움. 접수안내 화면의 채널별 본문(FAX·우편 탭 등)은 암호화된 CMS 호출로 불러와 읽지 못함. 우편 주소는 청구서 양식 PDF(양식번호 CLM-02-2107, (구)신한생명/(구)오렌지라이프 구분 표기)에서 읽었음 — 현행인지 홈페이지 본문으로는 확인 못 함. 카카오(시니어 간편톡)는 신문 기사(2차)뿐 — 신한금융그룹 사이트(shinhangroup.com) 안내는 503 으로 못 읽음; 검색 색인에는 그 안내에 '3,000만 원 이하의 보험금은 신한 SOL라이프 앱으로도 청구' 문구가 있으나 미열람. 이메일 청구·실손24 참여: 미확인."
  },
  {
   "name": "NH농협생명",
   "g": "life",
   "aka": [
    "농협생명"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "02-6971-6040",
     "for": "사고보험금 (NH농협생명 약관 '보험금 청구절차 및 서류' 접수처 표 · e-심플한NH재해보험 판매월 2026.01 · 하나은행 게시본) · 2026.11.3 개정 보험금 청구서에 「FAX접수 : 02-6971-6040 (청구금액 200만원 초과시 불가)」",
     "src": "https://image.kebhana.com/cont/download/insdocument/provide/L42B13101M_agree.pdf",
     "trust": "공식"
    },
    {
     "no": "02-6971-6060",
     "for": "분할보험금 — 사고보험금용 아님 (같은 표)",
     "src": "https://image.kebhana.com/cont/download/insdocument/provide/L42B13101M_agree.pdf",
     "trust": "공식",
     "side": true
    }
   ],
   "email": [],
   "app": {
    "name": "NH농협생명 (앱스토어 판매자 NongHyup Life Insurance) — 설명: '사고보험금청구 및 조회', '카메라 : 사고보험금 청구 시 구비서류를 촬영', '사진 : 사진에서 이미지 가져오기'",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id731207448",
    "trust": "공식"
   },
   "web": {
    "url": "http://www.nhlife.co.kr",
    "src": "https://image.kebhana.com/cont/download/insdocument/provide/L42B13101M_agree.pdf",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "서울특별시 마포구 마포대로 89, 서울마포우체국 사서함 13호 NH농협생명 지급심사정보입력팀(미래) (우 04156)",
    "src": "https://image.kebhana.com/cont/download/insdocument/provide/L42B13101M_agree.pdf",
    "trust": "공식"
   },
   "form": null,
   "call": {
    "no": "1544-4000",
    "src": "https://image.kebhana.com/cont/download/insdocument/provide/L42B13101M_agree.pdf",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "방문: 전국 농축협 지점, NH농협은행 지점, NH농협생명 지점",
     "src": "https://image.kebhana.com/cont/download/insdocument/provide/L42B13101M_agree.pdf",
     "trust": "공식"
    },
    {
     "t": "홈페이지: http://www.nhlife.co.kr > 고객센터 > 보험가이드 > 사고보험금 청구 · ※ 문의 : NH농협생명 내맘같은 고객센터 1544-4000",
     "src": "https://image.kebhana.com/cont/download/insdocument/provide/L42B13101M_agree.pdf",
     "trust": "공식"
    },
    {
     "t": "보험금 청구 전에 보험회사에 제출서류를 확인하시기 바랍니다.",
     "src": "https://image.kebhana.com/cont/download/insdocument/provide/L42B13101M_agree.pdf",
     "trust": "공식"
    }
   ],
   "gaps": "팩스·우편·전화는 NH농협생명 자체 약관(하나은행이 판매사로 게시한 PDF, 판매월 2026.01)에서 직접 읽었음. 같은 표가 L42B12111M(효밍아웃NH부모님안전보험) PDF 에도 똑같이 있음. 다만 nhlife.co.kr · m.nhlife.co.kr 은 이 환경에서 연결이 끊겨(해외 차단 추정) 홈페이지 현행 안내와 대조하지 못함. 미확인 단서(검색 색인, 원문 미열람 — m.nhlife.co.kr/mo/cm/30/20/MOCM3020P00 '청구 절차 안내'): ① 'FAX 청구 방법: 담당 FC 또는 콜센터 Fax번호로 구비서류 송부' ② 'FAX 접수: 청구금액 합계가 200만원 이하의 경우에만 접수 가능' ③ 우편은 금액제한 없음·등기우편 권장 ④ 사망보험금은 팩스·우편 접수불가 ⑤ 사고보험금 콜센터 1833-4100. 청구서 양식 주소·카카오 청구·이메일·실손24: 미확인.",
   "faxMax": {
    "man": 200,
    "under": 0,
    "q": "2026.11.3 개정 보험금 청구서 「FAX접수 : 02-6971-6040 (청구금액 200만원 초과시 불가)」",
    "src": "https://image.kebhana.com/cont/download/insdocument/provide/L42B13101M_agree.pdf",
    "trust": "공식"
   }
  },
  {
   "name": "미래에셋생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "미래에셋생명 M-LIFE (앱스토어 판매자 Mirae Asset Life Insurance Co., Ltd.) — 설명: '보험금 청구 등', '카메라: … 사고보험금 청구 시 구비서류 촬영 또는 갤러리에서 이미지 가져오기'",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id689949261",
    "trust": "공식"
   },
   "web": null,
   "kakao": null,
   "post": null,
   "form": null,
   "call": {
    "no": "1588-0220",
    "src": "https://life.miraeasset.com/index.do",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "홈페이지 공지: 2026년 10월 25일 사이버 침해사고로 개인(신용)정보 유출 — 로그인 시 강화된 인증 적용, M-LIFE 운영시간 한시 조정(평일 09:00~22:00, 주말 09:00~18:00), 고객센터(1588-0220) 평일 09:00~18:00",
     "src": "https://life.miraeasset.com/index.do",
     "trust": "공식"
    },
    {
     "t": "해외에서는 M-LIFE 접속이 일시적으로 제한 — 업무 처리가 필요한 해외 고객은 이메일 malife@miraeasset.com 으로 연락 (보험금 청구 전용 이메일이라는 안내는 아님)",
     "src": "https://life.miraeasset.com/index.do",
     "trust": "공식"
    }
   ],
   "gaps": "life.miraeasset.com 은 해외 접속에 위 공지 화면만 돌려줌(어느 주소를 열어도 같은 화면) — 청구 안내·청구서 PDF 를 직접 못 읽음. 팩스번호는 검색으로도 못 찾음. 미확인 단서(검색 색인 발췌 — 청구서 PDF https://life.miraeasset.com/namo/cmmnUploaderFullFileDown.do?pathType=asisCmmnBbsPath&fileName=UEFJQkVnUERmeTMwVWJnUzJPYk5aQ0ZkU3lhb0JReVRZSG1aR2pWUnhMUT0&orgFileName=UEFJQkVnUERmeTMwVWJnUzJPYk5aQ0ZkU3lhb0JReVRZSG1aR2pWUnhMUT0): ① '접수방법 : 홈페이지, 모바일, 팩스, 우편, 디지털라운지 방문 접수 가능' ② 팩스는 500만원 이하, 홈페이지·모바일·우편·방문은 금액 제한 없음 ③ '사망보험금 청구는 직접 방문 또는 우편으로만 가능' ④ 우편 접수처: 서울 영등포구 양평동5가 우림라이온스밸리 A동 1107호 프라임손해사정 미래에셋생명팀(07207) — 손해사정 위탁사 주소라 반드시 1588-0220 확인. 카카오 청구: 2020년 '카톡 채팅상담' 기사뿐(현재 운영 미확인). 실손24: 미확인."
  },
  {
   "name": "동양생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "동양생명 모바일 (앱스토어 판매자 Tong Yang Life Insurance Co., Ltd.) — 설명: '보험금 청구 : 사고보험금 청구, 실손보험금 청구, 보험금 예상조회 등', '카메라 : 필요서류, 사진촬영 등'",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id6743102604",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.myangel.co.kr",
    "src": "https://image.kebhana.com/cont/download/insdocument/provide/L74014315_agree.pdf",
    "trust": "공식"
   },
   "kakao": null,
   "post": null,
   "form": null,
   "call": {
    "no": "1577-1004",
    "src": "https://image.kebhana.com/cont/download/insdocument/provide/L74014315_agree.pdf",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "기타 문의사항은 당사 홈페이지(www.myangel.co.kr), 동양생명 콜센터(1577-1004)로 문의 (무배당 엔젤하이브리드연금보험 약관, 하나은행 게시본)",
     "src": "https://image.kebhana.com/cont/download/insdocument/provide/L74014315_agree.pdf",
     "trust": "공식"
    }
   ],
   "gaps": "myangel.co.kr (www·모바일·online) 은 이 환경에서 연결이 끊겨(해외 차단 추정) 청구 안내를 직접 못 읽음. 미확인 단서(검색 색인 발췌 — https://www.myangel.co.kr/customer/service/propose/WE_CR_PS_04_05_00.jsp '보험금 접수방법 안내'): ① 팩스 접수는 100만원 이하 청구건(실손은 수납금액 기준) ② 팩스번호는 '동양생명 콜센터(1577-1004)'로 문의 — 고정번호 공개 안 된 것으로 보임 ③ 실손 우편 접수처 '충북 청주시 상당구 상당로 126 수협은행 덕일빌딩 5층 동양생명 실손보험금 접수처', 정액 우편 주소는 출처마다 달라 미확정 ④ 원본 제출 원칙. 2차 미열람: 한국경제 2026-04-22 '동양생명, 실손24 인앱 서비스 출시' — 동양생명 모바일 앱 안 실손24 청구·제3자 대리청구·카카오톡 기반 모바일 팩스(서류 제출) 도입 예정이라는 요지(기사 410 으로 원문 못 읽음). 카카오 청구·이메일: 미확인."
  },
  {
   "name": "흥국생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "050-4571-8400",
     "for": "⚠ 2026.01.02 개정 보험금 청구서에는 고정 번호 없이 「팩스 : ☎1588-2288 → 9번 → 3번 → 2번」 으로 적혀 있어 이 번호는 옛 번호일 수 있음 — 쓰기 전에 콜센터 확인. (옛 기록) 보험금 청구 — 당사지급기준 30만원 미만 시 팩스접수 가능, 팩스이용시간 평일 09:00~17:00 (보험금 청구서 PDF 하단 문구) [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.heungkuklife.co.kr/jsps/cyber/file/request_accept.pdf",
     "trust": "2차"
    }
   ],
   "email": [],
   "app": {
    "name": "흥국생명 모바일",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id1442160112",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.heungkuklife.co.kr/cyber/accident/Accident_File_Info.do",
    "src": "https://www.heungkuklife.co.kr/cyber/accident/Accident_File_Info.do",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(07254) 서울시 영등포구 버드나루로 2길7 (영등포동2가) 2층 흥국생명 사고접수센터 — 등기우편 · 2026.01.02 개정 보험금 청구서에 찍힌 주소",
    "src": "https://www.heungkuklife.co.kr",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.heungkuklife.co.kr/jsps/cyber/file/request_accept.pdf",
    "src": "https://www.heungkuklife.co.kr/jsps/cyber/file/request_accept.pdf",
    "trust": "공식"
   },
   "call": {
    "no": "1588-2288",
    "src": "https://www.heungkuklife.co.kr/",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "앱 소개: \"보험금 본인 청구, 대리 청구가 가능해요!\" / 카메라 권한: \"보험금 청구, 계약 변경, 보험금 지급 등 증빙서류 제출 시 촬영 파일 업로드\"",
     "src": "https://apps.apple.com/kr/app/id1442160112",
     "trust": "공식"
    },
    {
     "t": "주의: 050-4571-8609 는 보험금 청구용이 아니라 전자금융거래 피해접수(피해보상 전담파트)용 팩스번호 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.heungkuklife.co.kr/front/service/damage.do",
     "trust": "2차"
    },
    {
     "t": "고객센터(금융플라자) 방문 시 사고보험금 접수 가능 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.heungkuklife.co.kr/front/help/branch_prazaList.do?type_code=P",
     "trust": "2차"
    },
    {
     "t": "콜센터 1588-2288 은 생명보험협회 회원사 안내(상담)에도 동일하게 표기",
     "src": "https://www.klia.or.kr/klia/company/member/list.do",
     "trust": "공식"
    }
   ],
   "gaps": "판 X1056 — 2026.01.02 개정 청구서(사장님이 받아 주신 회사 양식)는 팩스를 1588-2288 → 9 → 3 → 2 로 안내 — 고정 팩스 번호가 없어 비워 둠. 우편 주소는 그 양식에서 공식으로. 아래는 그 전 기록: 흥국생명 홈페이지 전체가 2026-10-07부터 해외 IP 차단(차단 안내문 확인) — 청구서 PDF·구비서류 안내 페이지를 직접 열지 못하고 검색엔진 색인 발췌로만 팩스번호·금액 기준을 확인(두 번의 검색에서 동일 번호·조건). PDF의 작성 시점 미확인이라 현행 여부는 콜센터 확인 필요. 우편 접수 주소·이메일·카카오 청구 여부·실손24·설계사 대행 접수 조건은 확인 못 함. 일부 약관·제3자 자료에 콜센터 1588-2286 표기가 있으나 공식 차단 안내문·앱·협회는 1588-2288.",
   "vfax": {
    "tel": "1588-2288",
    "keys": "9번 → 3번 → 2번",
    "for": "2026.01.02 개정 보험금 청구서 바닥 「팩스 : ☎1588-2288 → 9번 → 3번 → 2번」 (사장님이 받아 주신 회사 양식 · 판 X1057)",
    "src": "https://www.heungkuklife.co.kr",
    "trust": "공식"
   }
  },
  {
   "name": "KB라이프",
   "g": "life",
   "aka": [
    "KB라이프생명",
    "KB생명",
    "푸르덴셜생명"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "02-6220-9912",
     "for": "(구)KB생명 계약 보험금 청구 — 청구금액 100만원 이하 (단, 사망, 장해, 진단 청구 제외). (구)푸르덴셜생명 계약은 담당 라이프파트너 소속 Agency를 통해 FAX번호 확인 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
     "trust": "2차"
    }
   ],
   "email": [],
   "app": {
    "name": "KB라이프생명",
    "photo": null,
    "src": "https://apps.apple.com/kr/app/id511711198",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
    "src": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "서울시 강남구 강남대로 298 KB라이프생명 고객플라자 보험금접수 담당자 앞 ((구)KB생명 항목 표기 — 같은 페이지 다른 항목은 '…KB라이프생명 보금심사 담당부서 앞'으로 표기, 등기우편 권장, 우편번호 미확인) [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
    "src": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
    "trust": "2차"
   },
   "form": {
    "url": "https://www.kblife.co.kr/api/archive/archives/download-for-guide/fileDown/sago_report1.do",
    "src": "https://www.kblife.co.kr/api/archive/archives/download-for-guide/fileDown/sago_report1.do",
    "trust": "공식"
   },
   "call": {
    "no": "1588-3374",
    "src": "https://www.kblife.co.kr/",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "디지털(앱·홈페이지 사이버센터) 접수: 청구금액 3,000만원 이하, 사망·장해 청구 제외, 청구서 작성 없이 신청 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
     "trust": "2차"
    },
    {
     "t": "우편 접수: 청구금액 제한 없음, 수익자 신분증 앞면 사본과 구비서류 동봉 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
     "trust": "2차"
    },
    {
     "t": "라이프파트너 또는 담당설계사 접수: 청구금액 제한 없음 (단, 300만원 초과의 경우 원본만 가능) [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
     "trust": "2차"
    },
    {
     "t": "보험금 대리 청구(모바일): 수익자를 대신해 제3자가 신청·동의를 거쳐 접수하는 서비스 / 실손의료비 청구서류 접수대행 서비스(2개 이상 회사 실손 가입 시) 있음 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
     "trust": "2차"
    },
    {
     "t": "알림톡은 심사결과 손해사정서 교부 대상 안내용 — 카카오로 청구 접수한다는 안내는 확인 못 함 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
     "trust": "2차"
    },
    {
     "t": "고객센터 보험금 전담상담: 1588-3374 단축번호 5번 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
     "trust": "2차"
    },
    {
     "t": "2023-01-01 이후 가입자는 상품에 따라 접수센터가 다를 수 있어 계약회사를 먼저 확인하라는 안내 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.kblife.co.kr/customer-center/benefitClaimMethod.do",
     "trust": "2차"
    },
    {
     "t": "앱 접근권한: \"카메라 : 서류접수 시 사진 촬영\", \"사진 : 서류접수 시 사진 첨부\" (청구 전용이라고 명시하지는 않음)",
     "src": "https://apps.apple.com/kr/app/id511711198",
     "trust": "공식"
    }
   ],
   "gaps": "kblife.co.kr 전체가 해외 IP에서 '서비스 이용 안내'(지역 제한) 페이지로 바뀜 — 청구 안내·청구서 PDF를 직접 열지 못하고 검색엔진 색인 발췌로만 확인. 우편 수신 부서명이 항목마다 달리 표기되고 우편번호 미확인. 이메일 청구·카카오 청구·실손24 참여 여부 미확인. 앱 photo 는 청구 화면에서 사진 업로드가 된다는 명시가 없어 null."
  },
  {
   "name": "메트라이프생명",
   "g": "life",
   "aka": [
    "메트라이프"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "MetLife One (메트라이프생명)",
    "photo": null,
    "src": "https://apps.apple.com/kr/app/id1234737021",
    "trust": "공식"
   },
   "web": {
    "url": "https://cyber.metlife.co.kr/claim/billNotice",
    "src": "https://www.metlife.co.kr/",
    "trust": "공식"
   },
   "kakao": null,
   "post": null,
   "form": {
    "url": "https://cyber.metlife.co.kr/claim/requiredDocumentNotice",
    "src": "https://www.metlife.co.kr/",
    "trust": "공식"
   },
   "call": {
    "no": "1588-9600 / 080-260-9600(수신자부담) / 해외 82-2-2017-6700",
    "src": "https://www.metlife.co.kr/customer-service/contact-us/call-center-and-ars/",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "팩스는 고정 번호가 아니라 콜센터(1588-9600)를 통하여 웹팩스번호를 부여받은 후 접수 가능. 팩스접수는 청구액(지급액) 100만원까지 가능, 사망·장해·진단 보험금 청구는 불가 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://cyber.metlife.co.kr/data/channel/common/attachingFiles/304",
     "trust": "2차"
    },
    {
     "t": "보험금 모바일(URL) 서류등록: 콜센터(1588-9600) 또는 지점으로 모바일 URL을 요청 → 일부 청구정보 입력 후 '병원서류'를 촬영하여 신청 (보험금 청구서 및 동의서 양식 첨부 불필요) — 2023-01-12 개선",
     "src": "https://www.metlife.co.kr/customer-protection/financial-consumer-protection-case/",
     "trust": "공식"
    },
    {
     "t": "MetLife One(사이버/모바일창구)에서 예상보험금 조회 후 입력 정보로 보험금 청구까지 신청 가능 (2023-01)",
     "src": "https://www.metlife.co.kr/customer-protection/financial-consumer-protection-case/",
     "trust": "공식"
    },
    {
     "t": "정액보험금 간편청구: 레몬헬스케어 '청구의 신' 앱에서 증빙서류 제출 없이 청구 (2021-04 시작 안내, 사망 제외) — 현행 운영 여부 미확인",
     "src": "https://www.metlife.co.kr/customer-protection/financial-consumer-protection-case/",
     "trust": "공식"
    },
    {
     "t": "과거 안내(2015-01 클레임센터 오픈 소개): \"50만원 미만의 소액보험금에 대해서는 팩스(02-3469-9428) 또는 인터넷 접수(사이버창구)가 가능\" — 2015년 기사형 소개라 현행 번호로 쓰지 말 것",
     "src": "https://www.metlife.co.kr/customer-protection/financial-consumer-protection-case/",
     "trust": "공식"
    },
    {
     "t": "콜센터 페이지의 FAX 02-2015-4901 · callcenter@metlife.co.kr 는 '장애인 서비스' 항목 연락처 — 보험금 청구 접수처로 안내된 것이 아님",
     "src": "https://www.metlife.co.kr/customer-service/contact-us/call-center-and-ars/",
     "trust": "공식"
    },
    {
     "t": "콜센터 상담사 연결 메뉴 '4. 보험금 청구 관련 상담'",
     "src": "https://www.metlife.co.kr/customer-service/contact-us/call-center-and-ars/",
     "trust": "공식"
    }
   ],
   "gaps": "cyber.metlife.co.kr(청구절차 안내·보험금청구·서식) 와 brand.metlife.co.kr(FAQ)가 해외 IP에서 접속 제한 오류 페이지로 넘어가 직접 열지 못함 — 웹팩스·100만원 조건은 검색엔진 색인 발췌로만 확인. 현행 고정 청구 팩스번호·우편 주소·이메일 청구·카카오 청구·실손24 참여 확인 못 함. form URL 은 홈페이지 메뉴의 '보험금' 구비서류 링크로, 내용(PDF 여부)은 열어 보지 못함. 앱 등록정보는 '보험금 접수절차 안내/필요서류 안내/예상보험금 조회'와 카메라 '문서촬영'만 적혀 있어 앱 내 사진 청구 여부는 null.",
   "vfax": {
    "tel": "1588-9600",
    "keys": "콜센터에서 웹팩스번호 받기",
    "for": "메트라이프 보험금 청구서 안내 — 「콜센터 1588-9600 을 통하여 웹팩스번호를 부여받은 후 접수가 가능합니다」. 팩스 접수는 청구액(지급액) 100만원까지 · 사망 · 장해 · 진단보험금은 불가 (판 X1062 · 사장님이 받아 주신 회사 양식)",
    "src": "https://www.metlife.co.kr",
    "trust": "공식"
   }
  },
  {
   "name": "푸본현대생명",
   "g": "life",
   "aka": [
    "현대라이프"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0505-106-0311",
     "for": "보험금 청구 FAX — 푸본현대생명 보험금 청구서에 찍힌 번호. 양식에 「100만원 이하의 보험금 청구 시 FAX 로 청구/접수 가능 · 우편 및 FAX 접수는 당사 도착일을 접수일로」 (사장님이 받아 주신 회사 양식)",
     "src": "https://www.fubonhyundai.com",
     "trust": "공식"
    }
   ],
   "email": [],
   "app": null,
   "web": null,
   "kakao": null,
   "post": {
    "addr": "(07327) 서울시 영등포구 여의나루로 57 푸본현대생명 보험금팀 — 등기우편 · 보험금 청구서에 찍힌 주소",
    "src": "https://www.fubonhyundai.com",
    "trust": "공식"
   },
   "form": null,
   "call": {
    "no": "1577-3311",
    "src": "https://www.klia.or.kr/klia/company/member/list.do",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "생명보험협회 회원사 안내: 주소 서울특별시 영등포구 여의나루로57 푸본현대생명(여의도동) — 본사 주소이며 보험금 우편 접수처로 안내된 것은 아님",
     "src": "https://www.klia.or.kr/klia/company/member/list.do",
     "trust": "공식"
    }
   ],
   "gaps": "판 X1056 — 팩스 · 우편은 사장님이 받아 주신 회사 청구서에서 공식으로 옮김. 아래는 그 전 기록: fubonhyundai.com 이 이 환경에서 접속 불가(curl 연결 리셋, WebFetch 503)이고 검색엔진 색인에도 청구 안내 페이지가 잡히지 않음. 공식 앱도 App Store 검색에서 찾지 못함. 검색 결과에 '100만원 이하 팩스 0505-106-0311 / 여의나루로 57 우편 접수처'라고 적은 개인 블로그(brunch.co.kr/@todayfather/274)가 있으나 해당 블로그는 '약관 위배로 접근 제한' 상태라 원문·작성일을 읽지 못해 값으로 넣지 않음. 팩스·이메일·앱·청구 페이지·청구서·우편 주소 모두 미확인.",
   "faxMax": {
    "man": 100,
    "under": 0,
    "q": "보험금 청구서 「100만원 이하의 보험금 청구 시 FAX 로 청구/접수 가능」",
    "src": "https://www.fubonhyundai.com",
    "trust": "공식"
   }
  },
  {
   "name": "DB생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0505-129-3134",
     "for": "사고보험금 청구 전용 (홈페이지: '보험금 신청 전용') — 200만원 초과 시 원본서류를 우편 또는 방문으로 제출, 16시까지 접수분 당일 처리",
     "src": "https://www.idblife.com/assets/Guide_Accident_B.pdf",
     "trust": "공식"
    }
   ],
   "email": [],
   "app": {
    "name": "DB생명 모바일창구",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id579512503",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.idblife.com/support/guide/acbf_clm",
    "src": "https://www.idblife.com/support/guide/acbf_clm",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(04799) 서울시 성동구 아차산로 17길 48 SK V1 401호, DB생명 보험금 접수 담당자",
    "src": "https://www.idblife.com/assets/Guide_Accident_B.pdf",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.idblife.com/assets/Guide_Accident_B.pdf",
    "src": "https://www.idblife.com/support/guide/acbf_clm_doc",
    "trust": "공식"
   },
   "call": {
    "no": "1588-3131 (보험금 접수 문의: 2번 → 0번)",
    "src": "https://www.idblife.com/support/guide/acbf_clm",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "인터넷·모바일: 최대 2,000만원까지 신청 가능, 2,000만원 초과 시 원본서류를 우편 또는 방문 제출",
     "src": "https://www.idblife.com/support/guide/acbf_clm",
     "trust": "공식"
    },
    {
     "t": "원본서류를 직접 촬영해야 하며, 사본 혹은 FAX 문서를 출력하여 재촬영하는 경우 FAX 신청 기준과 동일하게 최대 200만원까지 청구 가능",
     "src": "https://www.idblife.com/support/guide/acbf_clm",
     "trust": "공식"
    },
    {
     "t": "수익자에 한해 신청 가능 (피보험자와 수익자가 다른 경우에도 별도 개인신용정보처리 동의로 모바일 신청 가능)",
     "src": "https://www.idblife.com/support/guide/acbf_clm",
     "trust": "공식"
    },
    {
     "t": "모바일/홈페이지/팩스 접수는 16시까지 접수된 건만 당일 처리, 이후는 익일(영업일) 처리. 우편은 등기 권장. 방문 이용시간 09:30~16:30",
     "src": "https://www.idblife.com/assets/Guide_Accident_B.pdf",
     "trust": "공식"
    },
    {
     "t": "청구서 회사확인란 접수창구에 'FP · 지점 · 우편 · 팩스' 구분이 있고, 'FP(모집인)안내' 신청란이 있음",
     "src": "https://www.idblife.com/assets/Guide_Accident_B.pdf",
     "trust": "공식"
    },
    {
     "t": "카카오 알림톡은 보험계약 유지·관리 정보성 메시지 수신용(청구서의 진행과정·지급내역 안내 '신청(알림톡)') — 카카오로 청구를 접수한다는 안내는 없음",
     "src": "https://www.idblife.com/support/convenience/kakao",
     "trust": "공식"
    },
    {
     "t": "홈페이지 메인에 '실손24 실손청구 EVENT' 배너(silson24.or.kr 연결)",
     "src": "https://www.idblife.com/",
     "trust": "공식"
    },
    {
     "t": "앱: 사고보험금 청구 시 서류 촬영·사진 선택 기능, 최근 업데이트로 보험금 청구 시 pdf 파일 업로드 추가",
     "src": "https://apps.apple.com/kr/app/id579512503",
     "trust": "공식"
    }
   ],
   "gaps": "홈페이지 HTML은 WebFetch(요약 모델 경유)로 읽어 두 번 대조했고, 팩스·주소는 공식 청구서 PDF(보험금청구서_20260317)를 직접 텍스트 추출해 일치 확인. 이메일 청구 없음(이메일상담 메뉴만 존재). 실손24 참여는 배너만 확인.",
   "faxMax": {
    "man": 200,
    "under": 0,
    "q": "홈페이지 사고보험금 안내 「200만원 초과 시 원본서류를 우편 또는 방문으로 제출」",
    "src": "https://www.idblife.com/assets/Guide_Accident_B.pdf",
    "trust": "공식"
   }
  },
  {
   "name": "iM라이프",
   "g": "life",
   "aka": [
    "iM라이프생명",
    "DGB생명"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0505-083-5420",
     "for": "보험금청구금액 합계 50만원 이하인 경우 fax 또는 e-mail 접수 가능 (인터넷고객창구 사고보험금 청구 화면 안내) [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.imlifeins.co.kr/IAC/Iac030M01.do",
     "trust": "2차"
    }
   ],
   "email": [
    {
     "addr": "dgbfn@dgbfn.com",
     "for": "보험금청구금액 합계 50만원 이하 청구 (팩스와 같은 안내문, 구 DGB생명 도메인) [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.imlifeins.co.kr/IAC/Iac030M01.do",
     "trust": "2차"
    }
   ],
   "app": {
    "name": "iM라이프 모바일고객창구",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id1417024199",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.imlifeins.co.kr/BB/BB_D010.do",
    "src": "https://www.imlifeins.co.kr/BB/BB_D010.do",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(07261) 서울특별시 영등포구 양산로 91 리드원지식산업센터 3층 310호 iM라이프생명보험 보험금 접수센터 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
    "src": "https://www.imlifeins.co.kr/BB/BB_D010.do",
    "trust": "2차"
   },
   "form": {
    "url": "https://www.imlifeins.co.kr/BB/BB_D030.do",
    "src": "https://www.imlifeins.co.kr/BB/BB_D030.do",
    "trust": "공식"
   },
   "call": {
    "no": "1588-4770",
    "src": "https://www.klia.or.kr/klia/company/member/list.do",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "사고보험금청구 서류안내 페이지: \"FAX : 청구금액 300만원 이하에 한함\" — 인터넷고객창구의 '50만원 이하' 안내와 기준이 다름(어느 쪽이 현행인지 미확인) [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.imlifeins.co.kr/BB/BB_D010.do",
     "trust": "2차"
    },
    {
     "t": "홈페이지·모바일 청구는 청구금액 1천만원 이하에 한함 / 인터넷 사고보험금 청구는 사망 외 합계 1000만원 이하, 청구서류 파일 첨부 필수 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.imlifeins.co.kr/BB/BB_D010.do",
     "trust": "2차"
    },
    {
     "t": "앱: \"모바일고객창구에서는 피보험자와 수익자가 모두 동일할 경우, 100만원 이하 청구금액에 대하여 신청할 수 있습니다.\" / 카메라: \"KYC, 사고보험금 청구 시 첨부파일을 촬영하기 위해 사용\"",
     "src": "https://apps.apple.com/kr/app/id1417024199",
     "trust": "공식"
    },
    {
     "t": "주의: 0505-083-5511 은 보험범죄 신고용 팩스 — 보험금 청구용 아님 [검색엔진 색인 발췌로 확인 — 원문 페이지는 해외 IP 차단으로 직접 열람 못 함]",
     "src": "https://www.imlifeins.co.kr/BB/BB_C020.do",
     "trust": "2차"
    }
   ],
   "gaps": "imlifeins.co.kr 이 이 환경에서 접속 불가(curl 연결 리셋, WebFetch 503) — 모든 홈페이지 값은 검색엔진 색인 발췌로만 확인(여러 검색에서 같은 번호·주소). 팩스 허용 금액이 페이지마다 50만원/300만원으로 다르고, 이메일이 구 DGB 도메인이라 현행 여부는 콜센터 확인 필요. 카카오 청구·실손24·설계사 대행 접수 조건 미확인."
  },
  {
   "name": "AIA생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "02-2021-4540",
     "for": "보험금 청구 (개인보험금 청구서 하단 '팩스번호' — 홈페이지 개인보험금 청구 안내의 '우편, 팩스, 방문 신청' 채널)",
     "src": "https://www.aia.co.kr/content/dam/kr-wise/ko/docs/customer/forms/claims/AIA_kr_Form001_202611.pdf.coredownload.inline.pdf",
     "trust": "공식"
    }
   ],
   "email": [],
   "app": {
    "name": "AIA생명 (AIA+)",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id6476132801",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.aia.co.kr/ko/customer-support/customer-guide/insurance-guide/personal-insurance.html",
    "src": "https://www.aia.co.kr/ko/customer-support/customer-guide/insurance-guide/personal-insurance.html",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(04511) 서울시 중구 통일로 2길 16 (순화동 216) AIA타워 25층 AIA생명 보험금팀 (등기우편)",
    "src": "https://www.aia.co.kr/content/dam/kr-wise/ko/docs/customer/forms/claims/AIA_kr_Form001_202611.pdf.coredownload.inline.pdf",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.aia.co.kr/content/dam/kr-wise/ko/docs/customer/forms/claims/AIA_kr_Form001_202611.pdf.coredownload.inline.pdf",
    "src": "https://www.aia.co.kr/ko/customer-support/customer-guide/forms/claims.html",
    "trust": "공식"
   },
   "call": {
    "no": "1588-9898 (평일 09:00~18:00)",
    "src": "https://www.aia.co.kr/content/dam/kr-wise/ko/docs/customer/forms/claims/AIA_kr_Form001_202611.pdf.coredownload.inline.pdf",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "\"지점접수 또는 담당 MP(모집인)에게 보험금 청구를 위임하시는 경우 보험금 지급내용이 담당 MP에게 안내 될 수 있습니다.\"",
     "src": "https://www.aia.co.kr/content/dam/kr-wise/ko/docs/customer/forms/claims/AIA_kr_Form001_202611.pdf.coredownload.inline.pdf",
     "trust": "공식"
    },
    {
     "t": "AIA+ 접수 시 보험금청구서·개인(신용)정보처리동의서 제외, 재해 입증서류는 입원/수술/골절 시 제외",
     "src": "https://www.aia.co.kr/ko/customer-support/customer-guide/insurance-guide/personal-insurance.html",
     "trust": "공식"
    },
    {
     "t": "온라인 청구 가능, 단 필요에 따라 병원 서류 및 사고 사실 확인서류 원본 제출을 요청할 수 있음. 택배 및 착불 발송은 접수 안 됨",
     "src": "https://www.aia.co.kr/ko/customer-support/customer-guide/insurance-guide/insurance-payment-procedure.html",
     "trust": "공식"
    },
    {
     "t": "대리인 청구 시: 위임장(인감날인 必), 보험금 청구권자의 인감증명서(또는 본인서명사실 확인서), 개인정보처리동의서",
     "src": "https://www.aia.co.kr/ko/customer-support/customer-guide/insurance-guide/insurance-payment-procedure.html",
     "trust": "공식"
    },
    {
     "t": "실손 통원: 3만원 이하 병원영수증 / 3만원초과 10만원미만 병원영수증, 처방전(질병분류코드 기재)로 갈음",
     "src": "https://www.aia.co.kr/ko/customer-support/customer-guide/insurance-guide/personal-insurance.html",
     "trust": "공식"
    },
    {
     "t": "홈페이지 메인 배너 '실손24 앱으로 간편 청구하세요'(silson24.or.kr 연결)",
     "src": "https://www.aia.co.kr/ko.html",
     "trust": "공식"
    },
    {
     "t": "앱: \"보험금 청구 서류, 신분증 촬영 등 이미지 등록을 위해 카메라 및 앨범 접근권한을 허용해주세요\", 직전 지급 건과 동일하면 간편 재청구",
     "src": "https://apps.apple.com/kr/app/id6476132801",
     "trust": "공식"
    },
    {
     "t": "재심사 청구: 전화 02-2128-1508 / 우편 [04511] …AIA 타워 25층 AIA생명 보험금팀 스캔센터",
     "src": "https://www.aia.co.kr/ko/customer-support/customer-guide/insurance-guide/insurance-payment-procedure.html",
     "trust": "공식"
    }
   ],
   "gaps": "사본·팩스 청구 가능 금액 기준은 홈페이지·청구서에서 찾지 못함. 이메일 청구·카카오 청구 안내 없음. 앱 상호는 App Store 표기 'AIA생명', 홈페이지 표기 'AIA+'."
  },
  {
   "name": "라이나생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "02-6944-1200",
     "for": "사고보험금 청구 (직접방문이 어려운 경우 팩스 접수 · 청구금액 500만원 이하만)",
     "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
     "trust": "공식"
    }
   ],
   "email": [],
   "app": {
    "name": "라이나생명 모바일",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id6446927821",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
    "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(03156) 서울특별시 종로구 삼봉로 48 (청진동 188) 라이나타워 보험금심사팀",
    "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.lina.co.kr/cms/upload/upload/cms/wss/insrmoney_doc/1/A0124.pdf",
    "src": "https://www.lina.co.kr/customer/required",
    "trust": "공식"
   },
   "call": {
    "no": "1588-0058",
    "src": "https://www.lina.co.kr/cms/upload/upload/cms/wss/insrmoney_doc/1/A0124.pdf",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "팩스: 「직접방문이 어려운 경우 아래 팩스번호로 접수 가능합니다. ※청구금액이 500만원 이하인 경우에만 청구 가능」",
     "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
     "trust": "공식"
    },
    {
     "t": "서류 Upload 청구(PC·모바일 WEB·모바일 APP): 「청구금액이 500만원 이하인 경우에만 청구 가능합니다. (단, 청구사유 '치과치료'의 경우에는 청구금액 제한없이 청구 가능)」",
     "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
     "trust": "공식"
    },
    {
     "t": "인터넷 청구 접수 기준: 「PC · 모바일을 통한 보험금 청구는 해당 계약의 수익자가 접수하실 수 있습니다. 단, 수익자와 피보험자가 상이한 계약의 경우 피보험자의 동의를 받아 청구 가능합니다. (피보험자의 휴대전화로 '개인(신용)정보처리 동의서' 알림톡 또는 문자가 발송…)」",
     "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
     "trust": "공식"
    },
    {
     "t": "서류 ZERO 청구: 「라이나와 제휴된 병원이라면, 병원 서류 발급없이 … 청구할 수 있습니다. 단, 치과치료 · 입원 · 수술 · 통원 · 골절진단 보장에 대하여 수익자와 피보험자가 동일한 내국인 계약만」 · 치과치료 청구는 '메디홈' 플랫폼에서 진행",
     "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
     "trust": "공식"
    },
    {
     "t": "직접방문: 서울특별시 종로구 삼봉로 48 (청진동 188) 라이나타워 2층 고객라운지 · 영업시간 평일 09:00~16:30",
     "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
     "trust": "공식"
    },
    {
     "t": "우편: 「일반우편의 경우 분실 우려가 있으니 등기우편을 이용바랍니다.」 청구서 PDF에는 「(우) 03156 … 라이나타워 ㈜라이나생명 보험금심사담당자 앞」 으로 적혀 있음",
     "src": "https://www.lina.co.kr/cms/upload/upload/cms/wss/insrmoney_doc/1/A0124.pdf",
     "trust": "공식"
    },
    {
     "t": "「2021년 6월 1일 이전의 (구)보험금청구서 양식 접수 시, 보험금 심사 불가능하며 반송 처리 될 수 있습니다.」",
     "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
     "trust": "공식"
    },
    {
     "t": "지급: 최종서류 접수완료일로부터 3영업일 이내(현장심사 필요 시 10영업일 이내)",
     "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
     "trust": "공식"
    },
    {
     "t": "생명보험협회 회원사 안내에도 상담 1588-0058 로 같음",
     "src": "https://www.klia.or.kr/klia/company/member/list.do",
     "trust": "공식"
    }
   ],
   "gaps": "이메일 청구·카카오톡 청구 채널은 공식 청구안내 페이지에 없음(카카오 알림톡은 피보험자 동의서 발송용으로만 언급). 우편 탭 화면에도 '500만원 이하' 문구가 함께 떠 있었으나 업로드 탭 문구가 남아 보인 것인지 불분명해 우편 조건으로 적지 않음. 설계사 대행 접수·실손24 참여 여부는 공식 페이지에서 확인 못 함.",
   "faxMax": {
    "man": 500,
    "under": 0,
    "q": "홈페이지 「※청구금액이 500만원 이하인 경우에만 청구 가능」",
    "src": "https://www.lina.co.kr/cyber/accident-insurance/accident-insurance-info",
    "trust": "공식"
   }
  },
  {
   "name": "처브라이프생명",
   "g": "life",
   "aka": [
    "처브라이프",
    "에이스생명"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "02-3480-7801",
     "for": "보험금 청구 FAX 접수 — 처브라이프 보험금 청구서에 「Fax : 02-3480-7801」 로 찍힌 번호 (사장님이 받아 주신 회사 양식). 「지급 금액 300만원 이하」 는 검색 색인 발췌에서 본 조건이라 양식에서는 확인 못 함",
     "src": "https://www.chubblife.co.kr/front/ctmcenter/insurance/list.do",
     "trust": "공식"
    }
   ],
   "email": [],
   "app": null,
   "web": {
    "url": "https://www.chubblife.co.kr/front/ctmcenter/insurance/list.do",
    "src": "https://www.chubblife.co.kr/front/ctmcenter/insurance/list.do",
    "trust": "2차"
   },
   "kakao": null,
   "post": {
    "addr": "(06162) 서울특별시 강남구 테헤란로 401, 11층 (삼성동, 남경센타) 처브라이프생명보험주식회사 보험금 담당자 앞 — 보험금 청구서에 찍힌 주소",
    "src": "https://www.chubblife.co.kr/front/ctmcenter/insurance/list.do",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.chubblife.co.kr/resources/upload_file/2022/06/10/20220610000000000_1.pdf",
    "src": "https://www.chubblife.co.kr/resources/upload_file/2022/06/10/20220610000000000_1.pdf",
    "trust": "2차"
   },
   "call": {
    "no": "1599-4600",
    "src": "https://www.chubblife.co.kr/",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "2026-04 안내장: 「예외적으로 FAX 접수 시는 300만 원까지, 홈페이지 사이버 고객센터로 접수하실 경우 1,000만 원까지 사본 제출 가능합니다」 · 「상담전화 : 1599-4600 ▶ Fax : 02-3480-7801」 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.chubblife.co.kr/resources/upload_file/2026/04/01/20260401000000000_1.pdf",
     "trust": "2차"
    },
    {
     "t": "2023-10 안내장에는 사이버 고객센터 사본 제출 한도가 500만원으로 적혀 있었음(2026-04 판에서 1,000만원으로 바뀐 것으로 보임) (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.chubblife.co.kr/resources/upload_file/2023/10/05/20231005000000000_1.pdf",
     "trust": "2차"
    },
    {
     "t": "접수안내 페이지에 080-730-5555 번호도 함께 보인다는 색인 발췌가 있음 — 용도 미확인 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.chubblife.co.kr/front/ctmcenter/insurance/list.do",
     "trust": "2차"
    },
    {
     "t": "공식 홈페이지는 2026-11-06 18시부터 해외 IP 접속을 제한한다고 공지(고객센터 1599-4600, 평일 09~18시)",
     "src": "https://www.chubblife.co.kr/",
     "trust": "공식"
    }
   ],
   "gaps": "판 X1056 — 팩스 · 우편은 사장님이 받아 주신 회사 청구서에서 공식으로 옮김. 아래는 그 전 기록: chubblife.co.kr 전체가 해외 IP 차단(2026-11-06~)이라 청구안내 페이지·PDF 원문을 직접 열지 못함 — 팩스·우편·양식 값은 공식 URL의 검색엔진 색인 발췌로만 확인해 2차로 표시. 같은 검색에서 나온 02-2127-2308·1566-5800 은 처브(라이나)손해보험 번호이고 02-2107-4700 은 용도 미확인이라 넣지 않음. 처브라이프 전용 청구 앱은 App Store·Google Play에서 찾지 못함. 이메일·카카오 청구 확인 못 함.",
   "faxMax": {
    "man": 300,
    "under": 0,
    "q": "2026-04 안내장 「예외적으로 FAX 접수 시는 300만 원까지」 — 검색엔진 색인 발췌로만 확인",
    "src": "https://www.chubblife.co.kr/front/ctmcenter/insurance/list.do",
    "trust": "2차"
   }
  },
  {
   "name": "ABL생명",
   "g": "life",
   "aka": [
    "알리안츠생명"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "02-3299-5544",
     "for": "사고보험금 FAX 접수 (피보험자별 지급총액 100만원 이하 · 수익자가 고객확인 대상이면 불가) (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가) — 2026.04 청구서에도 「팩스 이용 가능 (100만원 이하 · 모바일 보험금청구FAX 300만원 이하)」 만 있고 번호는 안 찍혀 있어 그대로 「확인 전」",
     "src": "https://www.abllife.co.kr/st/custDesk/insSrvcGudn/acdtInsmClamGudn/acdtInsmClamGudn1?page=index",
     "trust": "2차"
    }
   ],
   "email": [],
   "app": {
    "name": "ABL(에이비엘)생명 모바일센터",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id1364833587",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.abllife.co.kr/st/custDesk/insSrvcGudn/acdtInsmClamGudn/acdtInsmClamGudn1?page=index",
    "src": "https://www.abllife.co.kr/st/custDesk/insSrvcGudn/acdtInsmClamGudn/acdtInsmClamGudn1?page=index",
    "trust": "2차"
   },
   "kakao": {
    "name": "카카오톡 챗봇 보험금청구 (채널 이름은 원문 미확인) (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
    "src": "https://www.abllife.co.kr/cms//adm/attach/attach03/attach032/attach0322/attach03223/%EC%82%AC%EA%B3%A0%EC%9C%A0%ED%98%95%EB%B3%84%EA%B5%AC%EB%B9%84%EC%84%9C%EB%A5%98%EC%95%88%EB%82%B4.pdf",
    "trust": "2차"
   },
   "post": {
    "addr": "(03116) 서울시 종로구 종로 400, 8층(숭인동) ABL생명 사고보험금 담당자 — 등기 · 사고보험금 청구서에 찍힌 주소 (판 X1062)",
    "src": "https://www.abllife.co.kr/cms/adm/attach/attach03/attach032/attach0322/attach03223/%EC%82%AC%EA%B3%A0%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C20260410.pdf",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.abllife.co.kr/cms/adm/attach/attach03/attach032/attach0322/attach03223/%EC%82%AC%EA%B3%A0%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C20260410.pdf",
    "src": "https://www.abllife.co.kr/cms/adm/attach/attach03/attach032/attach0322/attach03223/%EC%82%AC%EA%B3%A0%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C20260410.pdf",
    "trust": "2차"
   },
   "call": {
    "no": "1588-6500",
    "src": "https://www.abllife.co.kr/",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "앱 설명: 「피보험자와 수익자가 동일한 경우 사고보험금 청구가 가능합니다. 피보험자와 수익자가 상이할 경우 '보험금 청구 FAX'로 접수하실 수 있습니다.」 · 사진/카메라 권한은 사고보험금 접수 시 문서 첨부·촬영용",
     "src": "https://apps.apple.com/kr/app/id1364833587",
     "trust": "공식"
    },
    {
     "t": "「피보험자별 지급총액 100만원 이하 보험금 청구시 사본으로 청구 가능하며 팩스 이용 가능합니다. 단, 모바일을 이용한 보험금청구FAX는 300만원 이하 이용 가능합니다.」 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.abllife.co.kr/cms//adm/attach/attach03/attach032/attach0322/attach03223/%EC%82%AC%EA%B3%A0%EC%9C%A0%ED%98%95%EB%B3%84%EA%B5%AC%EB%B9%84%EC%84%9C%EB%A5%98%EC%95%88%EB%82%B4.pdf",
     "trust": "2차"
    },
    {
     "t": "「사이버/모바일/A-Tab/화상모바일/카카오톡 챗봇 보험금청구시 사본접수 가능합니다. (단, 사망 제외)」 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.abllife.co.kr/cms//adm/attach/attach03/attach032/attach0322/attach03223/%EC%82%AC%EA%B3%A0%EC%9C%A0%ED%98%95%EB%B3%84%EA%B5%AC%EB%B9%84%EC%84%9C%EB%A5%98%EC%95%88%EB%82%B4.pdf",
     "trust": "2차"
    },
    {
     "t": "모바일/카카오챗봇의 「본인인증없이 보험금청구FAX 접수하기」 로 300만원 이하 접수 가능하다는 색인 발췌 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.abllife.co.kr/st/custDesk/insSrvcGudn/acdtInsmClamGudn/acdtInsmClamGudn1?page=index",
     "trust": "2차"
    },
    {
     "t": "사고보험금 접수센터 ☎1588-4404 (구비서류 안내장) (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.abllife.co.kr/cms//adm/attach/attach03/attach032/attach0322/attach03223/%EC%82%AC%EA%B3%A0%EC%9C%A0%ED%98%95%EB%B3%84%EA%B5%AC%EB%B9%84%EC%84%9C%EB%A5%98%EC%95%88%EB%82%B4.pdf",
     "trust": "2차"
    },
    {
     "t": "청구서 양식에는 다른 주소 「서울시 영등포구 의사당대로 147 (여의도동, ABL타워) ABL생명 클레임부 (07332)」 도 나온다는 색인 발췌 — 우편 주소 어느 쪽이 현행인지 확인 필요 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.abllife.co.kr/cms/adm/attach/attach03/attach032/attach0322/attach03223/%EC%82%AC%EA%B3%A0%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C20260410.pdf",
     "trust": "2차"
    },
    {
     "t": "공식 홈페이지는 해외 접속을 한시적으로 제한 중이며 콜센터 1588-6500(해외 82-1588-6500) 안내",
     "src": "https://www.abllife.co.kr/",
     "trust": "공식"
    }
   ],
   "gaps": "abllife.co.kr 전체(PDF 포함)가 해외 접속 차단이라 원문을 직접 열지 못함 — 팩스·우편·카카오·양식 값은 공식 URL의 검색엔진 색인 발췌로만 확인해 2차로 표시. 우편 주소 두 곳(종로 400 사고보험금 담당자 / 여의도 ABL타워 클레임부)이 엇갈림. 카카오 챗봇 채널 정확한 이름·이메일 접수 여부·설계사 대행 여부 확인 못 함."
  },
  {
   "name": "KDB생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "KDB생명 모바일창구",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id580393677",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.kdblife.co.kr/scrId/IISAI005M01P.do",
    "src": "https://www.kdblife.co.kr/scrId/IISAI005M01P.do",
    "trust": "2차"
   },
   "kakao": null,
   "post": null,
   "form": {
    "url": "https://www.kdblife.co.kr/scrId/ICSPB010M01M.do",
    "src": "https://www.kdblife.co.kr/scrId/ICSPB010M01M.do",
    "trust": "2차"
   },
   "call": {
    "no": "1588-4040",
    "src": "https://www.kdblife.co.kr/",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "앱 설명: 「사고 보험금 청구 및 심사, 지급 내역 조회 (피보험자와 수익자가 달라도 모바일로 신청 가능)」 · 카메라·사진앨범 권한은 「사고보험금 청구 시, 구비서류 촬영」 용",
     "src": "https://apps.apple.com/kr/app/id580393677",
     "trust": "공식"
    },
    {
     "t": "제출방법: 「지점/금융프라자 방문, 우편, 콜센터(팩스), 인터넷(파일첨부 또는 우편), 모바일(파일첨부), 설계사 방문」 — 팩스는 콜센터 경로로 안내, 번호는 색인 발췌에 없음 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.kdblife.co.kr/scrId/IISAI005M01P.do",
     "trust": "2차"
    },
    {
     "t": "사본 접수 기준이 페이지마다 다르게 색인됨: 「청구금액 1천만원 이하까지는 사본 접수 가능」 / 「청구금액이 100만원 이하까지는 사본 접수 가능」 — 현행 기준 미확인 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.kdblife.co.kr/ajax.do?scrId=HCSCT001M01M",
     "trust": "2차"
    },
    {
     "t": "공식 홈페이지는 해외 IP 접속 제한 중(고객센터 1588-4040, 평일 09:00~18:00)",
     "src": "https://www.kdblife.co.kr/",
     "trust": "공식"
    }
   ],
   "gaps": "kdblife.co.kr 전체가 해외 IP 차단이라 청구안내·서식 페이지를 직접 열지 못함. 팩스 번호는 공식·2차 어디에서도 찾지 못해 비움(검색에 나온 '보험금 청구 팩스번호' 글은 DB생명 것이라 쓰지 않음). 색인에 나온 「서울시 용산구 한강대로 372 KDB생명타워 KDB생명 보험금 민원센터 (04323)」 는 민원 안내 문맥이라 청구 우편 주소로 넣지 않음. 이메일·카카오 청구 확인 못 함."
  },
  {
   "name": "하나생명",
   "g": "life",
   "aka": [],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "02-3709-8628",
     "for": "⚠ 하나생명 보험금 청구서에는 「팩스 접수 : 가상팩스번호 발급 후 서류 FAX 전송 (고객센터 1577-1112, 4번 사고보험금) · 모바일/인터넷/팩스접수는 청구금액 500만원 이하(사망 제외)」 — 이 고정 번호는 쓰기 전에 콜센터 확인. (옛 기록) 사고보험금 전용 팩스 (수술/입원/통원/골절급여금 안내 페이지 기재 · 사망·장해·진단은 팩스 불가) (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.hanalife.co.kr/csc/accidentGuideRenew/accidentReason_4.do",
     "trust": "2차"
    }
   ],
   "email": [],
   "app": {
    "name": "하나원큐 라이프-하나생명",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id1468237732",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.hanalife.co.kr/csc/accidentGuideRenew/accidentReceipt_1.do",
    "src": "https://www.hanalife.co.kr/csc/accidentGuideRenew/accidentReceipt_1.do",
    "trust": "2차"
   },
   "kakao": null,
   "post": {
    "addr": "(07261) 서울특별시 영등포구 양산로 91 리드원센터 201호 하나생명 보험금 접수 담당 — 등기우편 · 보험금 청구서에 찍힌 주소",
    "src": "https://www.hanalife.co.kr/csc/accidentGuideRenew/accidentReceipt_4.do",
    "trust": "공식"
   },
   "form": {
    "url": "https://hanalife.co.kr/csc/accidentGuideRenew/accidentPaymentDocument.do",
    "src": "https://hanalife.co.kr/csc/accidentGuideRenew/accidentPaymentDocument.do",
    "trust": "2차"
   },
   "call": {
    "no": "1577-1112",
    "src": "https://apps.apple.com/kr/app/id1468237732",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "앱 권한 설명: 「카메라(필수) : 사고보험금 접수, 증빙서류 업로드 시 카메라로 찍거나, 갤러리에서 업로드」",
     "src": "https://apps.apple.com/kr/app/id1468237732",
     "trust": "공식"
    },
    {
     "t": "팩스 접수 페이지: 「가상팩스번호 발급 후 서류 FAX 전송 (고객센터 1577-1112, 4번 사고보험금)」 — 고정번호(02-3709-8628)와 다른 방식이 함께 색인됨 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.hanalife.co.kr/csc/accidentGuideRenew/accidentReceipt_3.do",
     "trust": "2차"
    },
    {
     "t": "금액 기준이 페이지마다 다름: 인터넷접수 「청구금액 500만원 이하의 접수건은 가능합니다」 / 팩스 「사망, 장해, 진단 급부 및 청구금액 300만원 초과 접수 제외」 / 옛 안내 「계약자,피보험자,수익자가 동일한 경우로 보험금 청구금액 100만원까지」 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.hanalife.co.kr/csc/accidentGuideRenew/accidentReceipt_1.do",
     "trust": "2차"
    },
    {
     "t": "인터넷 접수: 「계약자 및 피보험자, 수익자가 동일한 경우에만 접수 가능합니다」 · 장해·진단·사망은 인터넷·모바일·팩스 접수 불가 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.hanalife.co.kr/csc/accidentGuideRenew/accidentReceipt_1.do",
     "trust": "2차"
    },
    {
     "t": "우편 주소가 엇갈림: 다른 안내 페이지에는 「(우.04538) 서울특별시 중구 을지로 66, 사고보험금 접수 담당자 앞」 (검색엔진 색인 발췌로만 확인 — 이 환경에서 원문 직접 열람 불가)",
     "src": "https://www.hanalife.co.kr/csc/accidentInsuranceGuide/accidentInsuranceGuide.do",
     "trust": "2차"
    },
    {
     "t": "생명보험협회 회원사 안내: 하나생명 상담 1577-1112",
     "src": "https://www.klia.or.kr/klia/company/member/list.do",
     "trust": "공식"
    }
   ],
   "gaps": "판 X1056 — 청구서(사장님이 받아 주신 회사 양식)는 팩스를 「가상팩스번호 발급(1577-1112, 4번)」 으로 안내 — 고정 번호는 확인 전. 우편 주소는 양식과 같아 공식으로. 아래는 그 전 기록: hanalife.co.kr 은 이 환경에서 연결 자체가 안 됨(타 보험사들과 같은 해외 접속 차단으로 추정) — 팩스·우편·금액 기준은 공식 URL의 검색엔진 색인 발췌로만 확인해 2차로 표시. 공식 페이지끼리 팩스 방식(고정번호 vs 가상팩스), 금액 한도(100/300/500만원), 우편 주소(양산로 91 / 을지로 66)가 서로 다름 — 현행 기준 미확인. 이메일·카카오 청구 확인 못 함.",
   "vfax": {
    "tel": "1577-1112",
    "keys": "4번 (사고보험금)",
    "for": "보험금 청구서 「팩스 접수 : 가상팩스번호 발급 후 서류 FAX 전송 (고객센터 1577-1112, 4번 사고보험금)」 · 모바일/인터넷/팩스접수는 청구금액 500만원 이하(사망 제외) (사장님이 받아 주신 회사 양식 · 판 X1057)",
    "src": "https://www.hanalife.co.kr",
    "trust": "공식"
   }
  },
  {
   "name": "BNP파리바카디프생명",
   "g": "life",
   "aka": [
    "BNP파리바카디프",
    "카디프생명",
    "카디프"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "02-3788-8939",
     "for": "보험금 청구 서류접수 (청구보험금 100만원 이하만 · 사망·장해·진단건은 금액 상관없이 불가)",
     "src": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
     "trust": "공식"
    }
   ],
   "email": [
    {
     "addr": "dl.cardif@cardif.co.kr",
     "for": "보험금 청구 서류접수 (청구보험금 100만원 이하만 · 사망·장해·진단건은 금액 상관없이 불가)",
     "src": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
     "trust": "공식"
    }
   ],
   "app": {
    "name": "MY카디프 모바일",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/id1156029113",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
    "src": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(04637) 서울특별시 영등포구 국회대로 612 7층, 11층 BNP파리바 카디프생명 보험금 담당자 앞",
    "src": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.cardif.co.kr/cmsHtml/customer-center/HCWGI001M/(9-01)%20%EB%B3%B4%ED%97%98%EA%B8%88%20%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%EC%83%81%EC%84%B8%20%EB%8F%99%EC%9D%98%EC%84%9C_v3.0.pdf",
    "src": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
    "trust": "공식"
   },
   "call": {
    "no": "1688-1118",
    "src": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "인터넷: 「MY카디프 > 보험금 청구 메뉴에서 보험금 청구 신청 및 서류접수 가능 · 인터넷 접수는 청구보험금 100만원 이하 건만 해당되며, 사망 · 장해 · 진단건은 금액에 상관없이 접수 불가」",
     "src": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
     "trust": "공식"
    },
    {
     "t": "「서류접수 방법 중 진단건은 암, 심근경색, 뇌출혈(뇌경색) 진단이 해당됩니다.」",
     "src": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
     "trust": "공식"
    },
    {
     "t": "팩스·이메일도 인터넷과 같은 조건(100만원 이하, 사망·장해·진단 불가)",
     "src": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
     "trust": "공식"
    },
    {
     "t": "우편번호가 엇갈림: 청구안내 페이지는 (04637), 보험금 청구서 PDF 하단은 「[07258] 서울특별시 영등포구 국회대로 612 코레일유통본사빌딩 11층 Tel) 02-1688-1118 Fax) 02-3788-8939」",
     "src": "https://www.cardif.co.kr/cmsHtml/customer-center/HCWGI001M/(9-01)%20%EB%B3%B4%ED%97%98%EA%B8%88%20%EC%B2%AD%EA%B5%AC%EC%84%9C%20%EB%B0%8F%20%EC%83%81%EC%84%B8%20%EB%8F%99%EC%9D%98%EC%84%9C_v3.0.pdf",
     "trust": "공식"
    },
    {
     "t": "앱 권한: 「카메라, 사진앨범 - 보험금 청구와 사고보험금 접수 시, 서류를 촬영하고 업로드하기 위해 사용」",
     "src": "https://apps.apple.com/kr/app/id1156029113",
     "trust": "공식"
    }
   ],
   "gaps": "홈페이지 하단에 카카오톡 채널 링크(pf.kakao.com)는 있으나 그 채널로 청구할 수 있다는 문구는 없어 kakao 는 비움. 설계사 대행 접수·실손24 참여 언급은 청구안내 페이지에 없음.",
   "faxMax": {
    "man": 100,
    "under": 0,
    "q": "홈페이지 「청구보험금 100만원 이하만 · 사망·장해·진단건은 금액 상관없이 불가」",
    "src": "https://www.cardif.co.kr/customer-center/hcwgi001.do",
    "trust": "공식"
   }
  },
  {
   "name": "IBK연금보험",
   "g": "life",
   "aka": [
    "IBK연금"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "02-2270-1577",
     "for": "⚠ IBK연금보험 「사망보험금 신청서」 바닥에 「팩스번호안내」 로 찍힌 번호 — 일반(사고) 보험금 청구도 이 번호로 받는지는 확인 전이라 보낼 번호로 쓰지 않음. 고객센터에 확인하신 뒤 「✔ 확인했어요」",
     "src": "https://www.ibki.co.kr",
     "trust": "2차"
    }
   ],
   "email": [],
   "app": {
    "name": "IBK연금 스마트창구",
    "photo": null,
    "src": "https://apps.apple.com/kr/app/id1469504107",
    "trust": "공식"
   },
   "web": null,
   "kakao": null,
   "post": {
    "addr": "서울특별시 중구 칠패로 37 HSBC빌딩 19층 IBK연금보험 고객서비스팀 지급담당자 (우)100-161 — 「사망보험금 신청서」 에 찍힌 우편발송 주소 (우편번호가 옛 여섯 자리)",
    "src": "https://www.ibki.co.kr",
    "trust": "공식"
   },
   "form": null,
   "call": {
    "no": "1577-4117",
    "src": "https://www.ibki.co.kr/",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "앱 설명 주요 서비스에 「보험금 청구」 와 「구비서류 미리보기 및 신청」 이 있음 — 사진 촬영·업로드 청구 여부는 설명에 없음",
     "src": "https://apps.apple.com/kr/app/id1469504107",
     "trust": "공식"
    },
    {
     "t": "생명보험협회 회원사 안내에는 IBK연금보험 대표·상담 번호가 02-2270-1600 으로 적혀 있음 (홈페이지 차단 화면은 콜센터 1577-4117)",
     "src": "https://www.klia.or.kr/klia/company/member/list.do",
     "trust": "공식"
    },
    {
     "t": "공식 홈페이지(ibki.co.kr)는 해외 IP 접근 제한 중",
     "src": "https://www.ibki.co.kr/",
     "trust": "공식"
    }
   ],
   "gaps": "판 X1056 — 받아 주신 파일은 일반 청구서가 아니라 사망보험금 신청서 — 거기 찍힌 팩스는 「확인 전」 으로, 우편 주소는 그 양식 기준으로 적음. 아래는 그 전 기록: ibki.co.kr 전체가 해외 IP 차단이고(www.ibkannuity.co.kr 은 존재하지 않는 주소), 검색엔진 색인에도 청구안내 페이지가 잡히지 않아 팩스·우편·양식·웹 청구안내 주소를 하나도 확인하지 못함. 연금 전문사라 사고보험금 청구 안내 자체가 적은 것으로 보임 — 국내망에서 ibki.co.kr 고객센터 메뉴를 직접 확인해야 함."
  },
  {
   "name": "삼성화재",
   "g": "nl",
   "aka": [
    "삼성화재해상"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "삼성화재 앱 (청구서 표기 ‘삼성화재APP’ — QR코드로 내려받아 보상청구 가능)",
    "photo": true,
    "src": "https://www.samsungfire.com/download/claim/claim_new.pdf",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.samsungfire.com/v2/html/claim/01/C_010_010_001.html",
    "src": "https://www.samsungfire.com/v2/html/claim/01/C_010_010_001.html",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(07275) 서울시 영등포구 영등포로5길 19 동아프라임밸리 504호 삼성화재 장기보험접수팀",
    "src": "https://www.samsungfire.com/download/claim/claim_new.pdf",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.samsungfire.com/download/claim/claim_new.pdf",
    "src": "https://www.samsungfire.com/download/claim/claim_new.pdf",
    "trust": "공식"
   },
   "call": {
    "no": "1588-5114 (질병, 상해 및 화재보험금 청구 / ARS 착신 후 5번)",
    "src": "https://www.samsungfire.com/download/claim/claim_new.pdf",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "질병/상해 보험금 청구 페이지: 「서류는 준비하셨나요? 사진을 촬영하여 간편하게 청구하세요!」",
     "src": "https://www.samsungfire.com/v2/html/claim/01/C_010_010_001.html",
     "trust": "공식"
    },
    {
     "t": "「건당 200만원을 초과하는 실손의료비 외 담보의 경우, 서류 원본이 필요하며 우편 또는 방문 청구만 가능합니다.」 접수방법 표: 홈페이지 — 실손의료비 금액 제한 없음 / 실손의료비 외 담보 200만원까지, 우편·방문 — 금액 제한 없음 (팩스 접수는 표에 없음)",
     "src": "https://www.samsungfire.com/v2/html/tip/M3_05_001_001.html",
     "trust": "공식"
    },
    {
     "t": "실손24: 「실손24 참여병원에서 2024년 10월 25일 이후 진료를 받았다면, 서류 제출 없이 보험금을 청구할 수 있습니다. ※ 실손24 콜센터 1811-3000」",
     "src": "https://www.samsungfire.com/v2/html/claim/01/C_010_010_001.html",
     "trust": "공식"
    },
    {
     "t": "「보험금 청구 시 인감증명서가 필요한 경우 … 인터넷에서 발급받은 인감증명서는 인정되지 않습니다. 주민센터에서 발급받은 인감증명서를 준비해 주세요.」 / 「보험금은 사고발생일로부터 3년 이내에 청구할 수 있습니다.」",
     "src": "https://www.samsungfire.com/v2/html/tip/M3_05_001_001.html",
     "trust": "공식"
    },
    {
     "t": "설계사 관련: 청구서 확인사항에 개인(신용)정보 처리 가능 ‘업무수탁자’로 「청구 계약의 보험모집인(보험설계사·보험대리점 등)」이 포함됨. 「보상담당자는 서류 접수된 이후에 정해지며, 당사 홈페이지나 담당 RC에게 문의하시어 확인하실 수 있습니다.」 (설계사 대행 접수 자체에 대한 문구는 못 찾음)",
     "src": "https://www.samsungfire.com/download/claim/claim_new.pdf",
     "trust": "공식"
    },
    {
     "t": "실손 중복가입 시 「접수대행신청서를 작성하시면 타 보험사에 접수대행이 가능합니다.」 (손해보험협회 보험금 청구서류 접수대행 서비스)",
     "src": "https://www.samsungfire.com/download/claim/claim_new.pdf",
     "trust": "공식"
    }
   ],
   "gaps": "팩스: 공식 청구 안내(홈페이지 접수방법 표·청구서 PDF)에 팩스 접수 경로가 없어 비워 둠. 2차 연락처 모음(dazabi.com)에 '보험금 청구 팩스 0505-162-0872'(그 사이트 자체 표기 '실무 확인 팩스', 공식 대조 아님)가, 다른 검색 결과에는 '보상팩스 0505-162-0777'이 있어 서로 어긋남 — 공식 확인 전 사용 금지. 「기타 보험금 청구 방법」 팝업은 스크립트로만 열려 내용을 읽지 못함. 이메일·카카오톡 청구 안내는 찾지 못함. 앱스토어에서 청구용 ‘삼성화재’ 앱(id409967827)은 현재 조회되지 않아(404) 앱 정보는 공식 청구서 PDF·청구 페이지 문구로만 적음. 청구서 PDF는 공식 도메인의 /download/claim/claim_new.pdf (PDF 메타 생성 2026-04)이며, 이를 연결하는 안내 페이지는 확인 못 함."
  },
  {
   "name": "현대해상",
   "g": "nl",
   "aka": [
    "현대해상화재"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0507-774-6060",
     "for": "보험금 청구 팩스 — 현대해상 보험금청구서(질병 · 상해, 발행 2026.04.27) 1쪽 「팩스접수」 에 찍힌 번호. 그 양식에 「모바일/홈페이지/팩스 접수는 청구액 1,000만원 이하에 한함」 (판 X1055 · 사장님이 받아 주신 회사 양식)",
     "src": "https://www.hi.co.kr",
     "trust": "공식"
    }
   ],
   "email": [],
   "app": {
    "name": "현대해상 모바일 앱 (보상: 질병상해 보험금청구, 단체보험 보험금청구, 보험금청구 필요서류)",
    "photo": null,
    "src": "https://apps.apple.com/kr/app/%ED%98%84%EB%8C%80%ED%95%B4%EC%83%81-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EC%95%B1/id1614585856",
    "trust": "공식"
   },
   "web": null,
   "kakao": null,
   "post": {
    "addr": "우)07298 서울시 영등포구 문래로 28길 25 세미콜론문래 S타워 8층, 현대해상 장기보험 사고접수담당(우편접수 限 가능) — 보험금청구서(발행 2026.04.27) 1쪽 「우편접수」",
    "src": "https://www.hi.co.kr",
    "trust": "공식"
   },
   "form": null,
   "call": {
    "no": "1588-5656",
    "src": "https://spot.wooribank.com/pot/Dream?withyou=ISBAC0107",
    "trust": "2차"
   },
   "notes": [],
   "gaps": "판 X1055 — 팩스 번호와 우편 주소는 사장님이 받아 주신 회사 청구서 1쪽에서 공식으로 옮김. 아래는 그 전 기록: 현대해상 공식 사이트(www.hi.co.kr, m.hi.co.kr)가 이 환경에서 연결 거부(curl·브라우저·WebFetch 모두 실패)되어 청구 안내 페이지·청구서·우편주소·사본 청구 한도·카카오 채널을 하나도 공식으로 확인하지 못함. 콜센터 번호는 우리은행 제휴보험사 안내 페이지(2차) 기준. 앱스토어 설명에는 사진 촬영 청구 여부가 명시되지 않아 photo=null. 2차 블로그에 '팩스 1,000만원 이하' 언급이 있었으나 원문을 열지 못해 미기재.",
   "faxMax": {
    "man": 1000,
    "under": 0,
    "q": "보험금청구서(2026.04.27) 「모바일/홈페이지/팩스 접수는 청구액 1,000만원 이하에 한함」",
    "src": "https://www.hi.co.kr",
    "trust": "공식"
   }
  },
  {
   "name": "DB손해보험",
   "g": "nl",
   "aka": [
    "DB손보",
    "동부화재"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "DB손해보험 (보상: 보험금청구접수, 추가서류제출, 보상처리내역조회, 보험금청구필요서류안내)",
    "photo": null,
    "src": "https://apps.apple.com/kr/app/db%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98/id430297602",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.idbins.com/FWCLAV1079.do",
    "src": "https://www.idbins.com/FWCLAV1079.do",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(우)54966 전북 전주시 완산구 서원로 99 전주우체국 사서함 15호 DB손해보험 사고접수팀 (등기우편접수)",
    "src": "https://www.idbins.com/pc/bizxpress/ct/dc/FWCUSV1301.shtm",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/DB%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%5B%EC%9E%A5%EA%B8%B0%EB%B3%B4%EC%83%81%5D%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%28%ED%91%9C%EC%A4%80%29_7P%2020260729.pdf",
    "src": "https://www.idbins.com/pc/bizxpress/ct/dc/FWCUSV1301.shtm",
    "trust": "공식"
   },
   "call": {
    "no": "1588-0100 (고객상담센터, 상담가능시간 평일 오전 9시~오후 6시)",
    "src": "https://www.idbins.com/pc/bizxpress/ask/ia/FWCLAV1123.shtm",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "홈페이지 보험금청구: 「해당 서비스는 계약자 및 피보험자 본인 (피보험자가 미성년자인 자녀일 경우 친권자)만 이용할 수 있으며, 200만원 이하 건만 신청할 수 있습니다.」",
     "src": "https://www.idbins.com/FWCLAV1079.do",
     "trust": "공식"
    },
    {
     "t": "「보험금 청구는 사본 제출이 가능하나, 다음과 같은 경우에는 청구서류 원본을 제출해야 합니다. - 200만원 초과 청구건 - 사망, 후유장해, 진단비(뇌질환, 심질환, 암, 골절, 화상) 청구건」",
     "src": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/DB%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%5B%EC%9E%A5%EA%B8%B0%EB%B3%B4%EC%83%81%5D%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%28%ED%91%9C%EC%A4%80%29_7P%2020260729.pdf",
     "trust": "공식"
    },
    {
     "t": "청구서류 접수방법: 「스마트폰 어플(db손해보험스마트존/m.idbins.com) 또는 홈페이지(www.idbins.com)」 / 「우편접수 : 54966 … 전주우체국 사서함 15호 DB손해보험 사고접수팀」 — 팩스 경로는 적혀 있지 않음",
     "src": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/DB%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%5B%EC%9E%A5%EA%B8%B0%EB%B3%B4%EC%83%81%5D%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%28%ED%91%9C%EC%A4%80%29_7P%2020260729.pdf",
     "trust": "공식"
    },
    {
     "t": "보험금 지급절차: 「청구서류 안내(홈페이지, 우편, 방문) > 청구서류접수(홈페이지, 우편, 방문)」",
     "src": "https://www.idbins.com/pc/bizxpress/ask/ia/FWCLAV1123.shtm",
     "trust": "공식"
    },
    {
     "t": "설계사 관련: 청구서 1쪽 보상안내 칸에 「보험모집인 문자안내 □ 예 □ 아니오」 선택란이 있음 (대행 접수 문구는 없음)",
     "src": "https://www.idbins.com/pcweb/bizxpress/ct/dc/__etc/DB%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%5B%EC%9E%A5%EA%B8%B0%EB%B3%B4%EC%83%81%5D%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C%28%ED%91%9C%EC%A4%80%29_7P%2020260729.pdf",
     "trust": "공식"
    },
    {
     "t": "실손24: 메인 화면 배너 「실손24 통해 보험금 청구하세요!」",
     "src": "https://www.idbins.com/main.do",
     "trust": "공식"
    },
    {
     "t": "비례보상: 「고객님이 원할 경우 보험금청구를 위해 다른 보험회사에 제출하는 청구관련 구비서류를 대신 제출해 드립니다.」",
     "src": "https://www.idbins.com/pc/bizxpress/ask/ia/FWCLAV1123.shtm",
     "trust": "공식"
    }
   ],
   "gaps": "팩스: 공식 안내(유의사항·필요서류·청구서 PDF)에 팩스 접수 경로가 없어 비워 둠. 2차 모음(dazabi.com)에 '보험금 청구 팩스 0505-181-4862'(그 사이트 표기 '실무 확인 팩스', 공식 대조 아님)가 있으나 공식 확인 전 사용 금지. 이메일·카카오톡 청구는 공식 안내에서 못 찾음(카카오 알림톡은 담당자 지정 통보용으로만 언급). 앱스토어 설명의 카메라 권한은 블랙박스·주행거리용만 적혀 있어 앱 사진청구 여부는 photo=null (홈페이지 청구는 구비서류 제출 단계가 있음)."
  },
  {
   "name": "KB손해보험",
   "g": "nl",
   "aka": [
    "KB손보",
    "LIG손해보험"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0505-136-6500",
     "for": "장기보험 보험금 청구 팩스 접수 — KB손해보험 보험금 청구서 안내 쪽 「팩스접수 : 장기보험 0505-136-6500」 에 찍힌 번호 (판 X1062 · 사장님이 받아 주신 회사 양식). 그 양식에 「100만원 미만건만 접수 가능」",
     "src": "https://www.kbinsure.co.kr",
     "trust": "공식"
    },
    {
     "no": "0505-136-6600",
     "for": "단체보험 보험금 청구 팩스 — 같은 양식 「단체보험 0505-136-6600」 (개인 장기보험은 위 6500번)",
     "src": "https://www.kbinsure.co.kr",
     "trust": "공식",
     "side": true
    },
    {
     "no": "0505-136-6700",
     "for": "재물·배상 보험금 청구 팩스",
     "src": "https://dazabi.com/Content/insu_link/insu_callcenter.php",
     "trust": "2차",
     "side": true
    }
   ],
   "email": [],
   "app": {
    "name": "KB손해보험 공식앱 (대표+다이렉트 통합) — 보험금청구(쉬운 보험금청구, 편리한 청구서류 관리)",
    "photo": null,
    "src": "https://apps.apple.com/kr/app/kb%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%EA%B3%B5%EC%8B%9D%EC%95%B1-%EB%8C%80%ED%91%9C-%EB%8B%A4%EC%9D%B4%EB%A0%89%ED%8A%B8-%ED%86%B5%ED%95%A9/id1445130863",
    "trust": "공식"
   },
   "web": null,
   "kakao": null,
   "post": {
    "addr": "(04027) 서울시 마포구 양화로 19 (합정동) KB손해보험 합정빌딩 19층 인보험사고접수센터 (우편접수만 가능) — 보험금 청구서 안내 쪽에 찍힌 주소",
    "src": "https://www.kbinsure.co.kr",
    "trust": "공식"
   },
   "form": null,
   "call": {
    "no": "1544-0114 (대표콜센터: 계약관리, 사고접수, 보상)",
    "src": "https://apps.apple.com/kr/app/kb%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%EA%B3%B5%EC%8B%9D%EC%95%B1-%EB%8C%80%ED%91%9C-%EB%8B%A4%EC%9D%B4%EB%A0%89%ED%8A%B8-%ED%86%B5%ED%95%A9/id1445130863",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "「팩스는 100만원 이하만 접수. 100만원 초과는 PC·모바일 이미지 또는 우편·방문 원본 제출. 5천만원 이상·사망·위임 청구는 우편·방문 원본 제출.」 (이즈보험 보험사 연락처 모음 페이지, 2026-12-14 열람. 페이지에 기사 날짜 없음)",
     "src": "https://dazabi.com/Content/insu_link/insu_callcenter.php",
     "trust": "2차"
    }
   ],
   "gaps": "KB손해보험 공식 사이트(www.kbinsure.co.kr, m.kbinsure.co.kr)가 이 환경에서 연결 거부, WebFetch는 503이라 청구 안내·팩스 번호 원문·우편주소·청구서 다운로드·카카오 채널을 공식으로 확인하지 못함. 팩스 3개는 2차 모음(dazabi.com) 기준이며 장기 상해/질병 0505-136-6500만 검색 색인의 공식 페이지 요약과 일치. 앱 사진청구 여부는 앱스토어 설명에 명시 없음(photo=null).",
   "faxMax": {
    "man": 100,
    "under": 1,
    "q": "보험금 청구서 안내 쪽 「100만원 미만건만 접수 가능」",
    "src": "https://www.kbinsure.co.kr",
    "trust": "공식"
   }
  },
  {
   "name": "메리츠화재",
   "g": "nl",
   "aka": [
    "메리츠",
    "메리츠화재해상"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0505-021-3400",
     "for": "보험금 청구 팩스 (모음 사이트 표기 '실무 확인 팩스'; 2026-08-23 블로그도 같은 번호 — 공식 대조 아님)",
     "src": "https://www.lifeinformations.com/2026/08/meritz-real-insurance-claim-documents.html",
     "trust": "2차"
    },
    {
     "no": "0505-021-3500",
     "for": "보험금 청구 팩스 (위와 같은 출처, 공식 대조 아님)",
     "src": "https://www.lifeinformations.com/2026/08/meritz-real-insurance-claim-documents.html",
     "trust": "2차"
    }
   ],
   "email": [],
   "app": {
    "name": "메리츠화재 공식 앱 — 「장기보험금 청구: 스마트폰 카메라로 청구서류를 촬영하여 바로 접수하실 수 있습니다.」",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/%EB%A9%94%EB%A6%AC%EC%B8%A0%ED%99%94%EC%9E%AC-%EA%B3%B5%EC%8B%9D-%EC%95%B1/id886095123",
    "trust": "공식"
   },
   "web": null,
   "kakao": null,
   "post": {
    "addr": "(14623) 경기도 부천시 원미구 송내대로 80번지 메리츠화재빌딩 6층 사고접수팀 (블로그 2026-08-23 게시)",
    "src": "https://www.lifeinformations.com/2026/08/meritz-real-insurance-claim-documents.html",
    "trust": "2차"
   },
   "form": null,
   "call": {
    "no": "1566-7711 (보상처리 문의 오전9시~오후6시)",
    "src": "https://cmdown.meritzfire.com/manager/cm/document/meritzfire_claim_prop.pdf",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "(블로그 2026-08-23) 「팩스 상단에 피보험자 성명과 연락처를 반드시 기재해야 합니다.」 / 모바일 앱·홈페이지 접수 「청구금액 500만 원 이하 건까지 가능」, 「원본 서류 제출이 필요한 500만 원 초과 고액 청구건 등은 우편으로 접수」",
     "src": "https://www.lifeinformations.com/2026/08/meritz-real-insurance-claim-documents.html",
     "trust": "2차"
    },
    {
     "t": "공식 청구서(재물/배상책임용) 안내: 「사고접수 완료시 보상처리 담당자의 성명과 연락처를 SMS 또는 카카오톡으로 안내드립니다.」 (카카오톡은 안내용, 청구 접수 경로 아님)",
     "src": "https://cmdown.meritzfire.com/manager/cm/document/meritzfire_claim_prop.pdf",
     "trust": "공식"
    }
   ],
   "gaps": "메리츠화재 공식 사이트(www.meritzfire.com)가 자동화 브라우저 접근을 봇 차단 페이지로 돌려 보내 청구 안내 페이지·장기(질병/상해) 청구서·공식 팩스·우편주소를 공식으로 확인하지 못함(차단 우회는 하지 않음). 공식 도메인에서 읽은 청구서는 재물/배상책임용(cmdown.meritzfire.com/…/meritzfire_claim_prop.pdf)뿐이라 장기 청구서 form=null. 그 PDF의 우편주소 (06232) 강남대로 382 메리츠화재빌딩 24층은 '소비자보호파트(재심사 청구)'용이라 청구 우편주소로 적지 않음. 사본/앱 청구 한도는 2차 자료끼리 100만원 vs 500만원으로 어긋남."
  },
  {
   "name": "한화손해보험",
   "g": "nl",
   "aka": [
    "한화손보"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0502-779-1004",
     "for": "보험금 청구(보상) 팩스 (모음 사이트 표기 '실무 확인 팩스' — 공식 대조 아님, 다른 출처로 교차 확인 못 함)",
     "src": "https://dazabi.com/Content/insu_link/insu_callcenter.php",
     "trust": "2차"
    }
   ],
   "email": [],
   "app": {
    "name": "한화손보 모바일 앱 — 질병/상해 및 재물/배상책임 보험금청구 접수, 카메라 권한 「보험금청구 등 증빙자료 촬영」",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/%ED%95%9C%ED%99%94%EC%86%90%EB%B3%B4-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EC%95%B1/id959889713",
    "trust": "공식"
   },
   "web": null,
   "kakao": null,
   "post": null,
   "form": null,
   "call": {
    "no": "1566-8000 (고객상담센터: 계약관리, 사고접수, 보상)",
    "src": "https://apps.apple.com/kr/app/%ED%95%9C%ED%99%94%EC%86%90%EB%B3%B4-%EB%AA%A8%EB%B0%94%EC%9D%BC-%EC%95%B1/id959889713",
    "trust": "공식"
   },
   "notes": [],
   "gaps": "한화손해보험 공식 사이트(www.hwgeneralins.com)는 정적 HTML에 메뉴가 없고 브라우저로 열면 '개발자도구 사용을 차단' 대화상자 뒤 로딩이 멈춰 청구 안내·팩스·우편주소·청구서·사본 한도를 공식으로 확인하지 못함(차단 우회는 하지 않음). 경기도 기후보험 안내문의 팩스 0502-779-0570은 그 단체상품 전용이라 적지 않음. 팩스 번호는 2차 1곳뿐."
  },
  {
   "name": "NH농협손해보험",
   "g": "nl",
   "aka": [
    "농협손해보험",
    "NH손해보험"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0505-060-7000",
     "for": "일반 보험금 청구 팩스 (모음 사이트 기준, 공식 대조 날짜 표기 없음)",
     "src": "https://dazabi.com/Content/insu_link/insu_callcenter.php",
     "trust": "2차"
    },
    {
     "no": "0505-060-4100",
     "for": "농협 임직원 단체 (모음 사이트 기준)",
     "src": "https://dazabi.com/Content/insu_link/insu_callcenter.php",
     "trust": "2차",
     "side": true
    },
    {
     "no": "0505-060-4099",
     "for": "일반·공무원 단체 (모음 사이트 기준)",
     "src": "https://dazabi.com/Content/insu_link/insu_callcenter.php",
     "trust": "2차",
     "side": true
    },
    {
     "no": "0505-060-4095",
     "for": "지자체 시민안전 (모음 사이트 기준)",
     "src": "https://dazabi.com/Content/insu_link/insu_callcenter.php",
     "trust": "2차",
     "side": true
    }
   ],
   "email": [],
   "app": {
    "name": "NH농협손해보험 (앱 설명: 내 계약 확인부터 보험금청구, 보장분석, 다이렉트 가입까지)",
    "photo": null,
    "src": "https://apps.apple.com/kr/app/nh%EB%86%8D%ED%98%91%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98/id833430023",
    "trust": "공식"
   },
   "web": null,
   "kakao": null,
   "post": null,
   "form": null,
   "call": {
    "no": "1644-9000 (헤아림고객센터)",
    "src": "https://m.nhfire.co.kr/",
    "trust": "공식"
   },
   "notes": [],
   "gaps": "NH농협손해보험 공식 사이트(www.nhfire.co.kr)와 그 PDF(청구서작성예시_V04.pdf, 단체실손-개인실손 연계제도 안내.pdf)가 'Request Blocked'(400)로 막혀 청구 안내·청구서·우편주소·사본 한도를 공식으로 확인하지 못함. m.nhfire.co.kr 정적 HTML에서는 고객센터 번호와 메뉴명(보험금청구·청구서류안내·보상가이드·'증명서 팩스 발송 신청')만 확인. 검색 요약에 공식 PDF 문구로 '홈페이지 또는 모바일 … 청구금액 100만원 이하 건에 한하여 접수', 'NH농협영업점에 제출'이 나오나 원문을 열지 못해 notes에 넣지 않음. 검색에 나오는 02-6971-6040/6060은 NH농협생명 번호라 제외. 팩스는 모두 2차."
  },
  {
   "name": "흥국화재",
   "g": "nl",
   "aka": [
    "흥국화재해상"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "흥국화재",
    "photo": null,
    "src": "https://apps.apple.com/kr/app/%ED%9D%A5%EA%B5%AD%ED%99%94%EC%9E%AC/id1039745756",
    "trust": "공식"
   },
   "web": null,
   "kakao": null,
   "post": null,
   "form": null,
   "call": null,
   "notes": [
    {
     "t": "앱 설명 [주요기능]에 '보험금 청구'가 있음(사진 첨부 가능 여부는 설명에 없음). Google Play 판(kr.co.hkfire.cyber)도 같은 문구, 업데이트 2026. 12. 4.",
     "src": "https://play.google.com/store/apps/details?id=kr.co.hkfire.cyber&hl=ko&gl=KR",
     "trust": "공식"
    }
   ],
   "gaps": "공식 홈페이지(www.heungkukfire.co.kr, m./direct. 포함)가 해외 IP 접속을 끊어(curl 연결 리셋, WebFetch 503) 청구 안내·팩스·우편·양식·고객센터 번호를 하나도 직접 읽지 못함. 검색에도 공식 원문은 안 잡힘. 블로그(tilnote, 2025-07-27)가 대표번호 1588-5656을 적었으나 같은 글이 참고문헌을 '(가상 출처)'로 표기해 믿을 수 없어 쓰지 않음. 손해보험협회(knia.or.kr)도 접속 불가. 국내 IP에서 흥국화재 고객센터 > 보험금청구 안내 페이지를 다시 확인해야 함."
  },
  {
   "name": "롯데손해보험",
   "g": "nl",
   "aka": [
    "롯데손보"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0507-333-9999",
     "for": "보험금 청구 팩스 — 롯데손해보험 보험금 청구서 1쪽 「홈페이지 · 팩스접수」 에 찍힌 번호 (판 X1055 · 사장님이 받아 주신 회사 양식)",
     "src": "https://www.lotteins.co.kr",
     "trust": "공식"
    }
   ],
   "email": [],
   "app": {
    "name": "롯데손해보험 홈페이지(공식) (Android 표기: 롯데손해보험(공식))",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/%EB%A1%AF%EB%8D%B0%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%ED%99%88%ED%8E%98%EC%9D%B4%EC%A7%80-%EA%B3%B5%EC%8B%9D/id1329492205",
    "trust": "공식"
   },
   "web": null,
   "kakao": null,
   "post": {
    "addr": "(04315) 서울시 용산구 원효로90길 11 용산더프라임빌딩 업무동 20층 롯데손해보험 장기사고접수파트 — 보험금 청구서 1쪽 「우편접수」",
    "src": "https://www.lotteins.co.kr",
    "trust": "공식"
   },
   "form": null,
   "call": {
    "no": "1588-3344",
    "src": "https://play.google.com/store/apps/details?id=kr.co.lotteins.LOTTEINS&hl=ko&gl=KR",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "앱 권한 안내: '사진 : 장기사고접수, 특약사진, 퇴직연금 등' (iOS) / '카메라 : 자동차 특약사진, 장기사고접수, 퇴직연금 지급/해지' (Android). 사진 청구 가능(photo:true)은 이 권한 문구에 근거한 것이며 금액 한도는 안 적혀 있음.",
     "src": "https://apps.apple.com/kr/app/%EB%A1%AF%EB%8D%B0%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%ED%99%88%ED%8E%98%EC%9D%B4%EC%A7%80-%EA%B3%B5%EC%8B%9D/id1329492205",
     "trust": "공식"
    },
    {
     "t": "call 1588-3344 는 Play 앱 권한 안내의 '전화 : 보이는 ARS(1588-3344)' 표기에서 가져옴(대표번호라는 명시는 없음).",
     "src": "https://play.google.com/store/apps/details?id=kr.co.lotteins.LOTTEINS&hl=ko&gl=KR",
     "trust": "공식"
    },
    {
     "t": "뉴스핌 2022-01-19 「롯데손해보험, '모바일 보험금 청구 시스템' 전 종목 확대」: '화재·책임·상해 등 일반상품·법인고객 모두 사용가능', '공식앱 또는 모바일홈페이지 메인 화면의 보험금 청구 메뉴에 접속해 안내를 받을 수 있다.' (2022년 기사라 지금도 같은지 미확인)",
     "src": "https://newspim.com/news/view/20220119000724",
     "trust": "2차"
    }
   ],
   "gaps": "판 X1055 — 팩스 번호와 우편 주소는 사장님이 받아 주신 회사 청구서 1쪽에서 공식으로 옮김. 아래는 그 전 기록: 공식 홈페이지(www/m/direct.lotteins.co.kr)가 해외 IP를 막아(연결 실패, WebFetch 503) 팩스·이메일·우편·청구서 양식·청구 금액 조건을 읽지 못함. 검색에도 공식 원문 없음, 블로그(postype 2026-03-13)는 번호를 하나도 적지 않음. 국내 IP에서 롯데손보 고객센터 > 보험금청구 안내를 다시 확인해야 함."
  },
  {
   "name": "예별손해보험",
   "g": "nl",
   "aka": [
    "MG손해보험",
    "MG손보"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0505-088-1646",
     "for": "(0505-088-1646 ~ 0505-088-1649 중 아무것이나) 장기보험 청구 접수센터 — 질병/상해보험 보험금 팩스 청구, 실손의료비 등 청구액 300만원 미만 건 (청구서류 접수확인 T.1599-8598)",
     "src": "https://www.yebyeol.co.kr/RW031010DM.scp?menuId=MN0501020",
     "trust": "공식"
    }
   ],
   "email": [],
   "app": null,
   "web": {
    "url": "https://www.yebyeol.co.kr/RW021010DM.scp?menuId=MN0501010",
    "src": "https://www.yebyeol.co.kr/RW021010DM.scp?menuId=MN0501010",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(07294) 서울특별시 영등포구 문래북로 56 하스오토메이션코리아빌딩 6층 예별손해보험㈜ 장기보험금접수센터(등기접수) — 청구서류 접수확인 T.1599-8598",
    "src": "https://www.yebyeol.co.kr/RW031010DM.scp?menuId=MN0501020",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.yebyeol.co.kr/webdocs/resources/files/rw031010dm/inbohum_chunggu.pdf",
    "src": "https://www.yebyeol.co.kr/RW031010DM.scp?menuId=MN0501020",
    "trust": "공식"
   },
   "call": {
    "no": "1588-5959",
    "src": "https://www.yebyeol.co.kr/HO011010DM.scp",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "보험금 청구 접수방법 표: 인터넷(홈페이지,모바일웹) 청구금액 300만원 미만 / 팩스 FAX 0505-088-1646~9, 청구금액 300만원 미만 건, '1~2일 이내에 접수완료 안내 문자(SMS)를 보내드립니다.' / 우편 청구금액 제한없음 '(단, 300만원이상 청구시 원본서류 접수 필수)', '가급적 등기우편을 이용' / 방문 청구금액 제한없음(단, 300만원 이상 청구시 원본 서류 접수 필수).",
     "src": "https://www.yebyeol.co.kr/RW021010DM.scp?menuId=MN0501010",
     "trust": "공식"
    },
    {
     "t": "'재물, 배상책임보험은 인터넷으로 청구하실 수 없습니다.'",
     "src": "https://www.yebyeol.co.kr/RW021010DM.scp?menuId=MN0501010",
     "trust": "공식"
    },
    {
     "t": "보상센터 찾기 페이지: '질병/상해보험 보험금 팩스 청구는 아래 [장기보험 청구 접수 센터]로 접수해 주시기 바랍니다.' F. 0505-088-1646 ~ 9 (청구서류 접수 확인 : 1599-8598). 지역 고객지원센터별 팩스도 따로 있으나 질병/상해 청구는 위 센터로 보내라고 안내.",
     "src": "https://www.yebyeol.co.kr/CS081300DM.scp?menuId=MN0706007",
     "trust": "공식"
    },
    {
     "t": "실손 중복가입 시 '청구대행 신청서'를 첨부하면 타사 서류 접수를 대행. 신청서 PDF: https://www.yebyeol.co.kr/webdocs/resources/files/rw031010dm/chunggu_deheng_sin.pdf (양식 안 문구는 아직 '당사(MG손해보험)'로 적혀 있음)",
     "src": "https://www.yebyeol.co.kr/RW031010DM.scp?menuId=MN0501020",
     "trust": "공식"
    },
    {
     "t": "이메일 접수: 페이지 소스에 '이메일 접수는 현재 시스템 점검 중 입니다.' 항목이 있으나 주석(<!-- -->) 처리돼 화면에 안 보임 → 이메일 청구 없음으로 봄.",
     "src": "https://www.yebyeol.co.kr/RW021010DM.scp?menuId=MN0501010",
     "trust": "공식"
    },
    {
     "t": "금융위원회 2025-09-03 보도자료: 'MG손보 보험계약의 보험금 지급 등 모든 업무는 ’25.9.4일 예별손보의 업무 개시와 함께, 예별손보에서 중단 없이 정상적으로 수행된다.' / '보험계약자들에게 대표이사 명의의 안내문을 발송하여 … 보험료 수납 및 보험금 청구 절차 등을 상세히 알리고' / 계약 조건 변경 없이 이전.",
     "src": "https://fsc.go.kr/no010101/85232",
     "trust": "공식"
    },
    {
     "t": "SBS Biz 2026-10-07: 예금보험공사가 OK금융그룹과 예별손해보험 주식매매계약서를 체결. 대주주 변경 승인 등 절차가 끝나야 매각 종결 — 청구 창구가 다시 바뀔 수 있음.",
     "src": "https://biz.sbs.co.kr/amp/article/20000338805",
     "trust": "2차"
    },
    {
     "t": "홈페이지 패밀리사이트에 카카오 채널 'MG카카오플러스'(https://pf.kakao.com/_AFhnu) 링크만 있고, 카카오로 청구된다는 안내는 없음.",
     "src": "https://www.yebyeol.co.kr/HO011010DM.scp",
     "trust": "공식"
    }
   ],
   "gaps": "MG손해보험 계약은 2025-09-04 예별손해보험으로 이전됨(금융위 공식). 현재 청구 창구는 www.yebyeol.co.kr(해외에서도 열림)에서 직접 확인. 모바일 앱: 홈페이지·App Store에서 예별 공식 앱을 찾지 못함(iTunes 검색에서 '예별손해보험' 검색이 오류로 반복 실패) → null. 온라인 청구 페이지(OL071010DM)는 로그인 화면이라 첨부 용량·형식 값이 비어 있었음. 실손24 참여 여부는 이 사이트에서 못 찾음.",
   "faxMax": {
    "man": 300,
    "under": 1,
    "q": "홈페이지 접수방법 표 「팩스 … 청구금액 300만원 미만 건」",
    "src": "https://www.yebyeol.co.kr/RW031010DM.scp?menuId=MN0501020",
    "trust": "공식"
   }
  },
  {
   "name": "AIG손해보험",
   "g": "nl",
   "aka": [
    "AIG손보"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "02-2011-4607",
     "for": "운전자/재물/배상책임보험 보상(손해사정부) — 2016-01-12 게시 안내 페이지와 상해질병보험 보험금신청서(운전자) 양식 머리글('보상과 … Fax: 02-2011-4607')에 적힘. 2026년 최신 청구 안내(DPWMS403)와 최신 신청서(5002.PDF)에는 팩스 번호가 없음 → 보내기 전 1544-2792 확인 권장",
     "src": "https://www.aig.co.kr/wm/content.html?contentId=DPWMS410&menuId=MS410",
     "trust": "공식",
     "side": true
    }
   ],
   "email": [],
   "app": null,
   "web": {
    "url": "https://www.aig.co.kr/wm/content.html?contentId=DPWMS403&menuId=MS403",
    "src": "https://www.aig.co.kr/wm/content.html?contentId=DPWMS403&menuId=MS403",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(07326) 서울시 영등포구 국제금융로 10 국제금융센터 Two IFC 26층 AIG손해보험 보상본부",
    "src": "https://www.aig.co.kr/wm/content.html?contentId=DPWMS403&menuId=MS403",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.aig.co.kr/downLoadFiles.do?fileId=17220&fileSeq=1&fileType=CT&fileGb=&viewType=",
    "src": "https://www.aig.co.kr/wm/content.html?contentId=DPWMS406&menuId=MS406",
    "trust": "공식"
   },
   "call": {
    "no": "1544-2792 (전화가입) / 1644-9002 (영업점 및 설계사 가입), 평일 09:00~18:00",
    "src": "https://www.aig.co.kr/wm/content.html?contentId=DPWMS403&menuId=MS403",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "온라인 사고접수: '온라인 접수는 피보험자 본인의 계약에 한해 가능합니다. 사고일로부터 3년 이내, 청구금액 1,000만원 이하인 경우 온라인 접수가 가능합니다. 증빙서류를 파일로 등록할 수 없는 경우 등기우편으로 접수해주세요. 1,000만원 초과 청구 및 지정대리청구인 관련 건은 고객센터(1544-2792)로 문의해주세요.' (게시 2026-10-15)",
     "src": "https://www.aig.co.kr/wm/content.html?contentId=DPWMS403&menuId=MS403",
     "trust": "공식"
    },
    {
     "t": "보험금청구 화면: '고객님께서 가입하신 보험이 계약자와 피보험자가 다른 경우, 피보험자만 인터넷 보험금 청구가 가능합니다.' / '1,000만원 이하 보험금 청구 건에 한하여 홈페이지, 모바일, 팩스 접수 가능하며, 보험금 심사과정에서 원본 및 추가서류를 요청드릴 수 있습니다.' (2026-05-11 개선판)",
     "src": "https://www.aig.co.kr/wt/dpwtm025.html?menuId=MS216",
     "trust": "공식"
    },
    {
     "t": "'실손보험 가입자 중 실손24 연계병원에서 2024년10월25일 이후 수납하셨다면, 종이 서류 없이 실손24를 통해 청구가 가능합니다. (문의) 보험개발원 콜센터 1811-3000'",
     "src": "https://www.aig.co.kr/wm/content.html?contentId=DPWMS403&menuId=MS403",
     "trust": "공식"
    },
    {
     "t": "여행자보험 구비서류: 원본필수서류 = 보험금 신청서, 개인(신용)정보 동의서, 치료비 영수증, 약대 영수증, 합의서, 위임장, 제적등본, 인감증명서 / 사본가능서류 = 그 외 모든 서류. '분실 위험이 있으니 반드시 등기 우편으로 보내주시기 바랍니다.'",
     "src": "https://www.aig.co.kr/wm/content.html?contentId=DPWMS411&menuId=MS406",
     "trust": "공식"
    },
    {
     "t": "최신 보험금 신청서(5002.PDF) 안내문: '관련서류를 구비하신 후 등기 우편으로 발송하여 주시면 접수 후 신속하게 처리하여 드리겠습니다.' (팩스 언급 없음). 예전 양식(fileId 8614·1493)에는 '등기 우편 또는 100만원 이하 서류는 팩스로 발송' 문구가 있었음.",
     "src": "https://www.aig.co.kr/downLoadFiles.do?fileId=17220&fileSeq=1&fileType=CT&fileGb=&viewType=",
     "trust": "공식"
    },
    {
     "t": "상해질병보험 보험금신청서(운전자) 양식 머리글: 'AIG 손해보험 보상과 주소: (우) 07326 서울특별시 영등포구 국제금융로 10 국제금융센터 Two IFC 26층 AIG손해보험 주식회사 Tel: 1544-2792 Fax: 02-2011-4607'",
     "src": "https://www.aig.co.kr/downLoadFiles.do?fileId=1493&fileSeq=1&fileType=CT&fileGb=&viewType=",
     "trust": "공식"
    },
    {
     "t": "실손 중복가입 시 '접수대행 신청서를 작성하시면 타사에 접수 대행이 가능합니다.'",
     "src": "https://www.aig.co.kr/wm/content.html?contentId=DPWMS404&menuId=MS404",
     "trust": "공식"
    }
   ],
   "gaps": "사이트 본문 일부는 JS로 불러와(content.html → /bomservice.do, txCode DPWMS011) 그 응답을 읽음. 앱: 2017-03-24 게시 안내에 'AIG스마트창구' 앱이 나오지만 한국 App Store 검색에서 AIG손해보험 앱을 찾지 못해 null. 카카오: 푸터에 카카오톡 플러스친구(http://plus.kakao.com/home/m2k4iq72) 링크만 있고 청구 접수 안내 없음, 헤더의 '카카오 상담' 링크는 주석 처리됨 → null. 이메일 청구 안내 없음."
  },
  {
   "name": "하나손해보험",
   "g": "nl",
   "aka": [
    "하나손보",
    "더케이손해보험"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [
    {
     "addr": "hanaclaim@hanafn.com",
     "for": "「E-Mail 접수는 보험금청구서 작성 후 필요서류와 함께 hanaclaim@hanafn.com으로 보내주세요.」(장기·상해/건강 보험금 청구)",
     "src": "https://www.hanainsure.co.kr/w/claim/healthReward/rewardProcedure",
     "trust": "공식"
    }
   ],
   "app": {
    "name": "하나손해보험 공식앱(원큐손보) / 하나 원데이보험 공식앱 — 원데이 앱/웹 [전체메뉴>보상청구>보험금청구]",
    "photo": null,
    "src": "https://day.hanainsure.co.kr/p/reward/procedure",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.hanainsure.co.kr/w/claim/healthReward/rewardProcedure",
    "src": "https://www.hanainsure.co.kr/w/claim/healthReward/rewardProcedure",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(03137) 서울 종로구 창경궁로 117(하나손해보험빌딩, 인의동) 6층 장기일반 보상접수센터 (등기우편)",
    "src": "https://www.hanainsure.co.kr/w/claim/healthReward/rewardProcedure",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.hanainsure.co.kr/download?a=healthRewardGuide1_1",
    "src": "https://www.hanainsure.co.kr/download?a=healthRewardGuide1_1",
    "trust": "공식"
   },
   "call": {
    "no": "1566-3000 (대표 상담 번호)",
    "src": "https://play.google.com/store/apps/details?id=educar.hybrid.android&hl=ko&gl=KR",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "공식앱 '하나손해보험 공식앱 (원큐손보)' 설명의 [주요 기능]에는 보험금 청구가 없음(보험료 계산·가입, 계약 조회·변경, 증명서 발급, 마일리지·차량 사진 등록). 권한 안내에 '카메라(선택) : 마일리지 사진 등록 및 서류 촬영 시'만 있음. [문의 안내] 1. 대표 상담 번호: 1566-3000 2. 인터넷 고객 지원: 1644-7725",
     "src": "https://apps.apple.com/kr/app/%ED%95%98%EB%82%98%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%EA%B3%B5%EC%8B%9D%EC%95%B1-%EC%9B%90%ED%81%90%EC%86%90%EB%B3%B4/id610264615",
     "trust": "공식"
    },
    {
     "t": "사명: 더케이손해보험은 2020년 하나금융지주가 한국교직원공제회로부터 지분 70%를 인수해 2020-06-01 하나손해보험으로 사명을 바꿔 출범(교직원공제회는 30% 보유 주주로 남음). 옛 더케이손보 계약 청구는 하나손해보험으로.",
     "src": "https://pwc.com/kr/ko/deal/credential/credential_grp_200530.html",
     "trust": "2차"
    },
    {
     "t": "접수 방법: 원데이 모바일 앱/웹 서비스 [전체메뉴>보상청구>보험금청구], FAX, 우편 또는 전국보상센터.",
     "src": "https://day.hanainsure.co.kr/p/reward/procedure",
     "trust": "공식"
    },
    {
     "t": "홈페이지 또는 모바일로 청구할 경우 보험금청구서·개인(신용)정보처리동의서를 별도로 제출할 필요 없음. 청구서류가 접수되면 보상담당자가 지정되어 문자로 안내.",
     "src": "https://www.hanainsure.co.kr/download?a=healthRewardGuide1_1",
     "trust": "공식"
    },
    {
     "t": "⚠ 팩스 0505-152-0699 는 보상처리절차 페이지에서 소비자보호팀 「재심사 요청」용으로 나온 번호입니다. 보험금 청구 접수용 팩스 번호는 공식 문구로 확인하지 못해 fax 칸에 넣지 않았습니다.",
     "src": "https://www.hanainsure.co.kr/w/claim/healthReward/rewardProcedure",
     "trust": "공식"
    },
    {
     "t": "콜센터 1566-3000 / 1644-3000. App Store 공식앱 설명엔 대표 상담 번호 1566-3000, 인터넷 고객지원 1644-7725.",
     "src": "https://apps.apple.com/kr/app/%ED%95%98%EB%82%98%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%EA%B3%B5%EC%8B%9D%EC%95%B1-%EC%9B%90%ED%81%90%EC%86%90%EB%B3%B4/id610264615",
     "trust": "공식"
    },
    {
     "t": "청구서류는 사고발생일로부터 3년 이내 접수하지 않으면 청구권 소멸.",
     "src": "https://www.hanainsure.co.kr/w/claim/healthReward/rewardProcedure",
     "trust": "공식"
    },
    {
     "t": "실손24: 실손24 FAQ 참여 보험사 목록 [손해보험]에 하나손해보험이 있음.",
     "src": "https://www.silson24.or.kr/claim/web/custSupp/custSuppFAQ",
     "trust": "공식"
    },
    {
     "t": "(다른 출처의 call) 1566-3000",
     "src": "https://apps.apple.com/kr/app/%ED%95%98%EB%82%98%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%EA%B3%B5%EC%8B%9D%EC%95%B1-%EC%9B%90%ED%81%90%EC%86%90%EB%B3%B4/id610264615",
     "trust": "공식"
    }
   ],
   "gaps": "공식 홈페이지(www/m.hanainsure.co.kr)와 그 아래 PDF(/download/...)가 해외 IP를 해외안내 페이지(noti.hanainsu.co.kr)로 돌려 보내 직접 못 읽음. 검색 엔진 요약에는 하나손보 '안전보험' 보험금 청구서(https://www.hanainsure.co.kr/download/43f4938d33)에 팩스 0505-152-0698, 이메일 hanaclaim@hanafn.com, 전화 1566-3000(ARS 7번→1번)이 적혀 있다고 나오나, 원문을 열지 못했고 '안전보험'(지자체 단체보험 계열) 양식이라 장기·실손 청구에도 같은지 알 수 없어 값으로 넣지 않음. 국내 IP에서 하나손보 고객센터 > 보험금청구 안내 확인 필요. / hanainsure.co.kr 는 해외 IP를 「해외접속 제한안내」로 돌려보내 직접 읽지 못했습니다. 홈페이지 값(이메일·우편·접수방법·청구서)은 검색 색인 발췌, App Store 설명(1566-3000)만 직접 읽었습니다. 우편 주소 층이 자료마다 다름: 보상접수센터는 6층, 청구서 양식 속 소비자보호팀은 7층 — 발송 전 1566-3000 확인 권장. 청구 접수용 팩스 번호는 찾지 못함. 앱 사진 첨부 여부 명시 문구 없음(photo=null). 사명 변경은 공식 보도자료를 직접 열지 못해 PwC 실적 페이지·언론(뉴데일리 2020-06-15 등) 기준 2차입니다."
  },
  {
   "name": "라이나손해보험",
   "g": "nl",
   "aka": [
    "처브손해보험",
    "에이스손해보험",
    "에이스아메리칸화재해상보험"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": null,
   "web": {
    "url": "https://www.chubb.com/kr-kr/claims/individual-insurance-payment.html",
    "src": "https://www.chubb.com/kr-kr/claims/individual-insurance-payment.html",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(03187) 서울시 종로구 종로 6 광화문우체국 사서함 386 (서린동) — 보험금 청구 서류접수센터 (등기우편)",
    "src": "https://www.chubb.com/kr-kr/claims/individual-insurance-payment.html",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.chubb.com/content/dam/chubb-sites/chubb-com/kr-kr/claims/individual-insurance/documents/pdf/claims-form-personal-insurance-202603.pdf",
    "src": "https://www.chubb.com/kr-kr/claims/individual-insurance.html",
    "trust": "공식"
   },
   "call": {
    "no": "1566-5800 (상담가능시간 09:00~18:00)",
    "src": "https://www.chubb.com/kr-kr/claims/individual-insurance-payment.html",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "공식 사이트는 chubb.com/kr-kr 이고 문의 페이지 표기 법인명은 '에이스아메리칸화재해상보험주식회사(라이나손해보험)'.",
     "src": "https://www.chubb.com/kr-kr/contact-us.html",
     "trust": "공식"
    },
    {
     "t": "'일반보험과 치아보험의 보험금 청구서류 접수센터가 통합되었습니다.' / '보험금 청구서류 안내장을 참조하셔서 관련 서류를 구비하신 후 등기우편으로 발송하여 주시면 접수 후 신속히 처리하여 드리겠습니다.'",
     "src": "https://www.chubb.com/kr-kr/claims/individual-insurance-payment.html",
     "trust": "공식"
    },
    {
     "t": "디지털 보험금청구: 'PC 또는 모바일로 언제 어디서나 쉽게 보험금 청구가 가능합니다.' (링크 대상: ec.aceinsurance.co.kr 로그인 / m.acedirect.co.kr 고객센터)",
     "src": "https://www.chubb.com/kr-kr/claims/claims-resources.html",
     "trust": "공식"
    },
    {
     "t": "실손 청구대행: '최초 청구하는 회사에서 보험금 청구 대행서비스 신청서(홈페이지에서 다운로드)를 작성하여 접수' — '모든 서류가 원본으로 접수되어야 하며 실손 의료비 담보에 한하여 제공'.",
     "src": "https://www.chubb.com/kr-kr/claims/individual-insurance-payment.html",
     "trust": "공식"
    },
    {
     "t": "청구서 등 양식 목록(인보험 청구서·재물/배상 청구서·펫보험 청구서·위임장·실손 신속지급/접수대행 신청서 등) 다운로드 페이지",
     "src": "https://www.chubb.com/kr-kr/claims/individual-insurance.html",
     "trust": "공식"
    }
   ],
   "gaps": "청구용 팩스·이메일 안내를 찾지 못함(접수는 사서함 등기우편 + 온라인). 검색 요약에 나온 팩스 02-6913-8384는 '보험범죄신고' 창구라서 청구 팩스로 쓰면 안 됨(이 원문은 직접 열어 보지 않음). contact-us 의 Inquiries.KR@chubb.com 은 일반 문의용이라 청구 이메일로 넣지 않음. 한국 App Store에서 라이나손해보험 앱을 찾지 못함(라이나생명 앱만 있음). 카카오 청구 안내 없음. 실손24 참여 여부 미확인."
  },
  {
   "name": "AXA손해보험",
   "g": "nl",
   "aka": [
    "악사손해보험",
    "AXA다이렉트"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [
    {
     "addr": "axaclaims@axa.co.kr",
     "for": "'사고접수 및 보상 문의' — 해외 IP 접속자에게 보여 주는 'AXA손해보험 해외 상담 채널 안내'에 적힌 주소. 청구서류를 이메일로 받는다는 문구는 없음",
     "src": "https://www.axa.co.kr",
     "trust": "공식"
    }
   ],
   "app": {
    "name": "AXA손해보험 공식앱",
    "photo": null,
    "src": "https://apps.apple.com/kr/app/axa%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%EA%B3%B5%EC%8B%9D%EC%95%B1/id510916749",
    "trust": "공식"
   },
   "web": null,
   "kakao": null,
   "post": null,
   "form": null,
   "call": null,
   "notes": [
    {
     "t": "공식앱 설명: '사고접수 및 사고 처리과정 조회' (가입 상품은 자동차·운전자·해외여행자보험 중심). 사진 등록은 '마일리지, 블랙박스 특약 가입 시'로만 적혀 있어 사진 청구 여부는 모름. '[모바일 앱 서비스 관련 문의] 전화번호 : 1566-9635 ※ 운영시간 : 평일 9시 ~ 18시'",
     "src": "https://apps.apple.com/kr/app/axa%EC%86%90%ED%95%B4%EB%B3%B4%ED%97%98-%EA%B3%B5%EC%8B%9D%EC%95%B1/id510916749",
     "trust": "공식"
    },
    {
     "t": "해외 상담 채널 안내에 'AXA손해보험 카카오톡 채널 https://pf.kakao.com/_gyVxhZ' 가 있으나 카카오로 청구된다는 문구는 없음.",
     "src": "https://www.axa.co.kr",
     "trust": "공식"
    }
   ],
   "gaps": "www.axa.co.kr / m.axa.co.kr 은 해외 IP에 '해외 상담 채널 안내' 한 장만 보여 주고 PDF까지 막아 청구 안내·팩스·우편·양식을 못 읽음. 그 안내의 '대표 고객센터' 번호가 화면 글자는 '+82 31 8002 8000', 링크(tel:)는 '+82318002800'으로 서로 달라 call 은 null 로 둠. 블로그(postype)는 1566-1566·1566-2266을 적었으나 출처가 블로그뿐이라 쓰지 않음. 국내 IP에서 확인 필요.",
   "vfax": {
    "tel": "1566-2266",
    "keys": "사고접수 후 문자로 받기",
    "for": "AXA손해보험 보험금 청구서 안내 — 「FAX 서류접수 : 사고접수 후 문자 메시지를 통해 전달받은 가상 FAX번호 사용」 (먼저 1566-2266 · 앱 · 홈페이지로 사고접수) (판 X1062 · 사장님이 받아 주신 회사 양식)",
    "src": "https://www.axa.co.kr",
    "trust": "공식"
   }
  },
  {
   "name": "캐롯손해보험",
   "g": "nl",
   "aka": [
    "캐롯"
   ],
   "checked": "2026-12-14",
   "fax": [
    {
     "no": "0303-3136-0300",
     "for": "앱/홈페이지 접수가 어렵거나 전산장애로 불가능할 때 보험금청구서+증빙서류를 보내는 곳 ([서류 보내실 곳])",
     "src": "https://carrot.hwgeneralins.com/desktop/reward/claim/guide/",
     "trust": "공식"
    }
   ],
   "email": [
    {
     "addr": "carrot@hanwha.com",
     "for": "앱/홈페이지 접수가 어렵거나 전산장애로 불가능할 때 보험금청구서+증빙서류 송부 ([서류 보내실 곳])",
     "src": "https://carrot.hwgeneralins.com/desktop/reward/claim/guide/",
     "trust": "공식"
    }
   ],
   "app": {
    "name": "한화손보 캐롯",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/%ED%95%9C%ED%99%94%EC%86%90%EB%B3%B4-%EC%BA%90%EB%A1%AF/id1485833206",
    "trust": "공식"
   },
   "web": {
    "url": "https://carrot.hwgeneralins.com/desktop/reward/claim/guide/",
    "src": "https://carrot.hwgeneralins.com/desktop/reward/claim/guide/",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "서울시 중구 을지로2가 파인에비뉴B동 한화손보 일반손해사정파트 (페이지에 우편번호 표기 없음)",
    "src": "https://carrot.hwgeneralins.com/desktop/reward/claim/guide/",
    "trust": "공식"
   },
   "form": {
    "url": "https://carrot.hwgeneralins.com/cdn/dis/doc/pdf/form/0_%ED%95%9C%ED%99%94%EC%86%90%EB%B3%B4%EC%88%98%EC%A0%95_%EB%B3%B4%ED%97%98%EA%B8%88%EC%B2%AD%EA%B5%AC%EC%84%9C.pdf",
    "src": "https://carrot.hwgeneralins.com/desktop/reward/claim/guide/?page=DownloadFormTemplate",
    "trust": "공식"
   },
   "call": {
    "no": "1566-0300 (고객센터 접수확인 및 문의)",
    "src": "https://carrot.hwgeneralins.com/desktop/reward/claim/guide/",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "'직접 접수가 어려우시거나, 전산장애 등으로 인해 한화손보 캐롯앱/홈페이지를 통한 접수가 불가능한 경우 아래 보험금청구서를 다운로드 및 작성하신 후 증빙서류와 함께 고객센터에 보내주세요. 보내주신 서류 확인 후 직접 접수를 진행해드립니다.' → 팩스·이메일·우편은 보조 창구, 기본은 앱/홈페이지.",
     "src": "https://carrot.hwgeneralins.com/desktop/reward/claim/guide/",
     "trust": "공식"
    },
    {
     "t": "구비서류: '※ 모바일/PC로 접수할 경우 제출 생략' — 통장사본, 청구인 신분증 사본(앞면), 보험금 청구서 및 개인신용정보처리동의서.",
     "src": "https://carrot.hwgeneralins.com/desktop/reward/claim/guide/",
     "trust": "공식"
    },
    {
     "t": "앱 설명: '사고접수에서 보험금 청구까지 누구나 편하게 할 수 있어요.' / '카메라 : … 보험금 청구 서류 촬영 …' / '고객센터 : 카카오톡 상담, 게시판 상담, 자주 하는 질문' (카카오는 상담 채널로만 적힘, 청구 접수 문구 없음). 판매자 표기는 아직 CARROT INSURANCE CO.,LTD.",
     "src": "https://apps.apple.com/kr/app/%ED%95%9C%ED%99%94%EC%86%90%EB%B3%B4-%EC%BA%90%EB%A1%AF/id1485833206",
     "trust": "공식"
    },
    {
     "t": "뉴데일리 2025-10-01: '한화손보는 1일 캐롯손보를 공식 합병했다.' 옛 www.carrotins.com 은 carrot.hwgeneralins.com 으로 넘어감.",
     "src": "https://biz.newdaily.co.kr/site/data/html/2025/10/01/2025100100245.amp.html",
     "trust": "2차"
    },
    {
     "t": "판 X1059 — 캐롯은 이제 「한화손보 캐롯」: 홈페이지 바닥이 「한화손해보험 주식회사」, 「양식 다운로드 → 보험금 청구서」 파일 이름이 「한화손보수정_보험금청구서」 이고 첫 장이 한화손해보험 청구서와 똑같음 (2026-12-19 확인)",
     "src": "https://carrot.hwgeneralins.com/desktop/reward/claim/guide/?page=DownloadFormTemplate",
     "trust": "공식"
    }
   ],
   "gaps": "캐롯 청구 안내 페이지는 화면을 JS로 그려서, 팩스·이메일·우편·전화 문구는 그 페이지가 불러오는 JS 묶음(https://carrot.hwgeneralins.com/_next/static/chunks/32817-60bce00c9f25309d.js)에서 읽음. 보험금청구서 PDF 직링크는 JS 안의 PDF_LINK 표에 있는데 찾지 못해 form 은 '양식 다운로드' 가 있는 안내 페이지로 둠. 캐롯 상품은 운전자·여행·펫·홈 등 미니/일반보험이 중심이라 '장기보험 청구' 전용 창구는 따로 없음. 한화손해보험 본체(장기) 청구 창구와 같은지는 확인 안 함. 사본 청구 금액 한도·실손24 참여 여부는 못 찾음."
  },
  {
   "name": "우체국보험",
   "g": "coop",
   "aka": [
    "우체국"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "우체국보험 (ePost, App Store id1288387246)",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/%EC%9A%B0%EC%B2%B4%EA%B5%AD%EB%B3%B4%ED%97%98/id1288387246",
    "trust": "공식"
   },
   "web": {
    "url": "https://m.epostlife.go.kr/PYIMIM0001.do",
    "src": "https://m.epostlife.go.kr/PYIMIM0001.do",
    "trust": "공식"
   },
   "kakao": null,
   "post": null,
   "form": {
    "url": "https://www.epostlife.go.kr/PYIMRD0002.do",
    "src": "https://www.epostlife.go.kr/PYIMRD0002.do",
    "trust": "공식"
   },
   "call": {
    "no": "1599-0100",
    "src": "https://www.epostlife.go.kr/IPCCIP0000.do",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "App Store 공식 설명: 「지급 - 보험금청구, 지급신청, 지급과정조회, 예상보험금 조회 등 지급관련 서비스를 모바일을 통해 진행」. 앱 설정 화면 권한 안내에 「보험금 청구 등 제출 서류 촬영을 위한 카메라 사용」·「비대면 서류제출을 위한 사진파일 첨부」가 있음(앱 설정 화면 문구는 검색 색인으로 읽음: https://m.epostlife.go.kr/HMDMDM0001.do).",
     "src": "https://apps.apple.com/kr/app/%EC%9A%B0%EC%B2%B4%EA%B5%AD%EB%B3%B4%ED%97%98/id1288387246",
     "trust": "2차"
    },
    {
     "t": "FAX 접수: 고정 번호 없음. 「고객센터(1599-0100)에서 본인인증 후 안내받은 FAX번호로 구비서류 송부」, 청구금액당 100만원 이하. 「정당 청구권자에 한하여 FAX번호 발급이 가능」, 팩스번호는 유효기간 내에만 이용 가능(지나면 가상 팩스번호 재발급). 청구서 미작성·구비서류 누락 시 접수 불가.",
     "src": "https://m.epostlife.go.kr/PYIMIM0001.do",
     "trust": "공식"
    },
    {
     "t": "모바일·인터넷 접수: 접수자가 수익자와 피보험자 모두에 해당하는 경우(수익자≠피보험자면 피보험자 동의절차 필수), 총 청구금액 1,000만원 이하.",
     "src": "https://m.epostlife.go.kr/PYIMIM0001.do",
     "trust": "공식"
    },
    {
     "t": "우체국 창구 방문 접수 가능: 신분증·구비서류 지참, 09:00~16:30. 건당 청구금액 1,000만원 초과·사망·피보험자가 태아인 경우는 방문 접수.",
     "src": "https://m.epostlife.go.kr/PYIMIM0001.do",
     "trust": "공식"
    },
    {
     "t": "서류는 원본 원칙, 1,000만원 이하 청구 시 사본 제출 가능(진위 확인 필요 시 원본 요청 가능). 접수일로부터 3영업일 이내 지급 원칙(조사 필요 시 10영업일). 지급사유 발생일로부터 3년 내 미접수 시 청구권 소멸.",
     "src": "https://m.epostlife.go.kr/PYIMIM0001.do",
     "trust": "공식"
    },
    {
     "t": "우편 접수는 우체국금융개발원 지급센터(등기)로 보내며, 경인·전북 지급센터 업무는 2025-06-30부로 종료됐다는 공지가 같은 페이지에 있음. 지역별 배정이 페이지 판본마다 달라 주소를 확정하지 않음 — post 칸을 비움.",
     "src": "https://m.epostlife.go.kr/PYIMIM0001.do",
     "trust": "공식"
    },
    {
     "t": "대리 청구 시 위임장 필요, 우체국이 제공하는 서식(보험금청구서·위임장) 사용, 수익자 명의 계좌 필수 기재.",
     "src": "https://www.epostlife.go.kr/PYIMRD0002.do",
     "trust": "공식"
    },
    {
     "t": "실손24 참여: 실손24 FAQ의 참여 보험사 목록에 「[공제사] 우체국보험」이 있음.",
     "src": "https://www.silson24.or.kr/claim/web/custSupp/custSuppFAQ",
     "trust": "공식"
    },
    {
     "t": "고객센터 1599-0100 평일 09:00~18:00(은행휴무일 제외), 해외 82-42-336-6898.",
     "src": "https://www.epostlife.go.kr/IPCCIP0000.do",
     "trust": "공식"
    }
   ],
   "gaps": "epostlife.go.kr·m.epostlife.go.kr 는 이 환경(해외 IP)에서 직접 접속이 막혀(연결 끊김/503) 페이지를 직접 열지 못했습니다. app 을 뺀 모든 값은 공식 페이지의 검색엔진 색인 발췌로 읽었습니다 — 화면에 올리기 전에 국내 IP에서 한 번 눈으로 대조하십시오. 특히 FAX 기준 금액은 색인 세 번 중 두 번이 「100만원 이하」, 한 번은 「1,000만원 이하」로 읽혀 100만원으로 적었습니다(1,000만원은 모바일·사본 기준으로 보임). 고정 팩스번호·이메일 청구 주소·카카오 청구 채널은 공식 페이지에서 찾지 못했습니다. 우편 주소(지급센터)는 판본마다 달라 적지 않았습니다."
  },
  {
   "name": "수협공제",
   "g": "coop",
   "aka": [
    "Sh수협보험",
    "수협"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "수협 파트너뱅크 (수협은행 앱, 공제금 모바일뱅킹 청구)",
    "photo": null,
    "src": "https://ins.suhyup.co.kr/MWACPI0110.do",
    "trust": "공식"
   },
   "web": {
    "url": "https://ins.suhyup.co.kr/MWACPI0110.do",
    "src": "https://ins.suhyup.co.kr/MWACPI0110.do",
    "trust": "공식"
   },
   "kakao": null,
   "post": null,
   "form": {
    "url": "https://ins.suhyup.co.kr/MWACPI0200.do",
    "src": "https://ins.suhyup.co.kr/MWACPI0200.do",
    "trust": "공식"
   },
   "call": {
    "no": "1588-4119",
    "src": "https://ins.suhyup.co.kr/MWACPI0110.do",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "청구 유형: 모바일 뱅킹 청구 · 인터넷 뱅킹 청구 · 이메일/팩스 청구 · 영업점 방문 청구. 「공제금 청구서를 작성하지 않고, 온라인으로 간편하게 공제금을 청구할 수 있습니다.」",
     "src": "https://ins.suhyup.co.kr/MWACPI0110.do",
     "trust": "공식"
    },
    {
     "t": "온라인 접수 가능: ① 계약자와 피공제자가 동일하고 총액 500만원 이하 ② 피공제자와 수익자가 동일하고 총액 500만원 이하 ③ 부모가 자녀 공제금을 대리 청구 — 부모가 계약자·수익자이고 피공제자가 만 19세 미만, 총액 500만원 이하 ④ 실손의료비는 본인부담금 총액 500만원 이하(통원은 금액 제한 없음).",
     "src": "https://ins.suhyup.co.kr/MWACPI0110.do",
     "trust": "공식"
    },
    {
     "t": "이메일/FAX: 고정 번호·주소 없음. 「수협공제 고객지원센터(☎1588-4119) 문의, 청구방법 선택 > 안내된 가상 FAX 번호 또는 이메일 주소 확인」 후 전송. 이메일은 청구서류를 휴대폰 사진촬영 또는 이미지스캔. 청구 금액 합계 500만원 이하만 접수. 공제금 청구서·개인정보 동의서·수익자 신분증·수익자 통장사본 포함.",
     "src": "https://suhyup-bank.com/ib20/mnu/PBM02120",
     "trust": "공식"
    },
    {
     "t": "500만원 초과 시 청구서류(원본) 지참 후 가까운 수협 영업점 내방. 고액 공제금(사망·장해·진단 등)은 비대면 청구 불가. 사본 접수 가능: 정액 500만원 이하, 실손의료비 실제 부담액 총액 500만원 이하(통원은 금액 제한 없음).",
     "src": "https://suhyup-bank.com/ib20/mnu/PBM02120",
     "trust": "공식"
    },
    {
     "t": "공제사고 발생일로부터 3년 이내 청구. KYC 대상 고객은 영업점 내방을 요청할 수 있음.",
     "src": "https://suhyup-bank.com/ib20/mnu/PBM02120",
     "trust": "공식"
    },
    {
     "t": "카카오톡 청구: 2020-05-16 공지에 「카카오톡 플러스 친구 \"sh수협보험 보험금 청구\"」로 사진 전송하는 방법이 있었으나, 현재 공제금 청구 안내 페이지(ins.suhyup.co.kr · suhyup-bank.com)에는 카카오톡 청구가 없음 — 지금 운영되는지 확인 못 해 kakao 칸은 비움.",
     "src": "https://www.suhyup-bank.com/ib20/mnu/PBM00672?num=1379&boardGroup=2&boardTable=1",
     "trust": "공식"
    },
    {
     "t": "실손24: 실손24 FAQ 참여 보험사 목록의 공제사 항목에는 우체국보험만 있고 수협은 없음.",
     "src": "https://www.silson24.or.kr/claim/web/custSupp/custSuppFAQ",
     "trust": "공식"
    }
   ],
   "gaps": "ins.suhyup.co.kr·suhyup-bank.com 은 직접 열어 읽었습니다(실손24 FAQ 만 검색 색인). 팩스·이메일은 「가상 번호/주소를 고객센터가 건별 안내」라 고정값이 없습니다. 우편 청구 주소는 안내에 없습니다(방문 청구만). 앱에서 사진 촬영 첨부가 되는지는 문구가 없어 photo=null. 청구서 PDF 직접 주소는 자바스크립트(openPdf)로만 열려 다운로드 페이지 주소를 적었습니다."
  },
  {
   "name": "신협공제",
   "g": "coop",
   "aka": [
    "신협"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "신협 온뱅크 (신협ON뱅크 > 공제 > 사고공제금)",
    "photo": null,
    "src": "https://openbank.cu.co.kr/PVI_ISR020100_00.act",
    "trust": "공식"
   },
   "web": {
    "url": "https://openbank.cu.co.kr/PVI_ISR020100_00.act",
    "src": "https://openbank.cu.co.kr/PVI_ISR020100_00.act",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(35209) 대전광역시 서구 한밭대로 745 신협중앙회 17층 고객지원센터 보상지원 담당자 (구비서류 등기우편 발송, 금액 제한 없이 모든 담보 청구가능)",
    "src": "https://openbank.cu.co.kr/PVI_ISR020100_00.act",
    "trust": "공식"
   },
   "form": {
    "url": "https://openbank.cu.co.kr/PVI_ISR020100_01.act",
    "src": "https://openbank.cu.co.kr/PVI_ISR020100_01.act",
    "trust": "공식"
   },
   "call": {
    "no": "1544-3030",
    "src": "https://www.cu.co.kr/cu/main.do",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "접수방법 3가지: 방문(구비서류 지참 후 조합 내방, 금액 제한 없음) · 모바일(신협ON뱅크 > 공제 > 사고공제금, 365일 24시간) · 우편(등기, 금액 제한 없음).",
     "src": "https://openbank.cu.co.kr/PVI_ISR020100_00.act",
     "trust": "공식"
    },
    {
     "t": "모바일 접수 대상: 1) 보상대상자(피공제자)가 본인(피공제자·수익자 동일) 또는 미성년 자녀(계약자 또는 수익자가 로그인한 부모) 2) 본인 부담 총액 또는 청구 금액 500만원 이하 3) 청구사유: 입원, 통원, 수술, 기타, 실손의료비.",
     "src": "https://openbank.cu.co.kr/PVI_ISR020100_00.act",
     "trust": "공식"
    },
    {
     "t": "「※ 팩스, 사본 접수 가능 대상(사망/장해/진단 제외) - 본인부담총액(또는 청구금액) 100만원이하」 — 단 같은 사이트에 팩스 번호는 적혀 있지 않음.",
     "src": "https://openbank.cu.co.kr/PVI_ISR020100_01.act",
     "trust": "공식"
    },
    {
     "t": "같은 페이지 하단 유의사항: 「사고공제금 접수 및 해약환급금, 만기공제금, 연금, 배당금, 축하금(분할공제금)은 방문 또는 우편으로만 신청할 수 있습니다.」 — 위의 모바일 접수 안내와 문구가 어긋남(원문 그대로).",
     "src": "https://openbank.cu.co.kr/PVI_ISR020100_00.act",
     "trust": "공식"
    },
    {
     "t": "공통서류: 공제금 청구서 및 개인(신용)정보처리동의서, 청구인 신분증 사본, 통장사본(수익자 본인 내방·본인 계좌송금 시 제외). 「공제금청구는 수익자가 작성 및 청구해야 함」. 대리인 청구: 위임장(본인서명사실확인서상 서명 또는 인감도장 날인), 인감증명서 또는 본인서명사실확인서, 대리인 신분증, 청구권자의 개인정보처리동의서. 공제금청구서·작성예시·위임장 PDF 다운로드가 이 페이지에 있음.",
     "src": "https://openbank.cu.co.kr/PVI_ISR020100_01.act",
     "trust": "공식"
    },
    {
     "t": "치료(실손) 청구: 본인부담금 30만원 이하는 청구서에 병명만 기재(진단서 대체), 30만원 초과는 병명확인서류 제출(응급의학과·한방과·치과 제외).",
     "src": "https://openbank.cu.co.kr/PVI_ISR020104_01.act",
     "trust": "공식"
    },
    {
     "t": "공제금 청구권은 3년간 행사하지 않으면 소멸시효 완성.",
     "src": "https://openbank.cu.co.kr/PVI_ISR020100_00.act",
     "trust": "공식"
    },
    {
     "t": "App Store 신협 온뱅크 설명: 「공제서비스: 비대면으로 간편하게 공제서비스를 이용해보세요.」 카메라(선택) 권한 용도에 「서류 제출」이 있으나 공제금 청구 사진 첨부라고 명시되진 않음.",
     "src": "https://apps.apple.com/kr/app/%EC%8B%A0%ED%98%91-%EC%98%A8%EB%B1%85%ED%81%AC/id1484456647",
     "trust": "공식"
    },
    {
     "t": "실손24: 실손24 FAQ 참여 보험사 목록의 공제사 항목에는 우체국보험만 있고 신협은 없음.",
     "src": "https://www.silson24.or.kr/claim/web/custSupp/custSuppFAQ",
     "trust": "공식"
    }
   ],
   "gaps": "openbank.cu.co.kr·cu.co.kr 는 직접 열어 읽었습니다(실손24 FAQ 만 검색 색인). 팩스 접수 대상(100만원 이하)은 적혀 있지만 팩스 번호는 어디에도 없어 fax 는 비웠습니다 — 신협중앙회 민원 팩스(042-720-1470, 민원 접수용)를 청구용으로 쓰지 마십시오. 이메일·카카오 청구 경로는 찾지 못했습니다. 모바일 청구 시 사진 첨부 여부 명시 문구 없음(photo=null)."
  },
  {
   "name": "MG새마을금고공제",
   "g": "coop",
   "aka": [
    "새마을금고공제",
    "새마을금고"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "MG새마을금고보험",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/mg%EC%83%88%EB%A7%88%EC%9D%84%EA%B8%88%EA%B3%A0%EB%B3%B4%ED%97%98/id6447343224",
    "trust": "공식"
   },
   "web": {
    "url": "https://insu.kfcc.co.kr/ics/cybIcsChargeProcessinfo.do",
    "src": "https://insu.kfcc.co.kr/ics/cybIcsChargeProcessinfo.do",
    "trust": "공식"
   },
   "kakao": null,
   "post": null,
   "form": {
    "url": "https://insu.kfcc.co.kr/ics/cybIcsChargeProcessinfo.do",
    "src": "https://insu.kfcc.co.kr/ics/cybIcsChargeProcessinfo.do",
    "trust": "공식"
   },
   "call": {
    "no": "1599-9010",
    "src": "https://apps.apple.com/kr/app/mg%EC%83%88%EB%A7%88%EC%9D%84%EA%B8%88%EA%B3%A0%EB%B3%B4%ED%97%98/id6447343224",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "App Store 공식 설명 [보상금청구]: 「어떤 서류가 필요한지 한눈에 확인하고 청구할 수 있습니다. 비대면으로 서류 제출 및 보상여부를 조회해보세요.」 권한: 「(선택) 카메라: … 보상청구 서류 촬영 제출 시」, 「(선택) 갤러리: 보상청구서류 첨부 시」. 고객센터 1599-9010 평일 9시~18시.",
     "src": "https://apps.apple.com/kr/app/mg%EC%83%88%EB%A7%88%EC%9D%84%EA%B8%88%EA%B3%A0%EB%B3%B4%ED%97%98/id6447343224",
     "trust": "공식"
    },
    {
     "t": "청구 절차(홈페이지): 구비서류준비(공제금 청구서·진단서 등) > 구비서류등 보상접수(금고방문) > 심사 및 보상여부검토 > 공제금지급.",
     "src": "https://insu.kfcc.co.kr/ics/cybIcsChargeProcessinfo.do",
     "trust": "공식"
    },
    {
     "t": "필수제출서류: 공제금 청구서, 개인신용정보 수집·이용 동의서, 신분증 사본(양식 링크가 같은 페이지에 있음). 대리 청구 시 위임장 + 위임인의 인감증명서(또는 본인서명사실확인서). 사망은 인터넷 청구 불가, 사망진단서(시체검안서) 원본 등 필요. 사망·후유장해·진단은 인터넷 청구 불가, 입원·수술·통원·골절·치아치료·실손의료비는 인터넷 청구 가능으로 안내.",
     "src": "https://insu.kfcc.co.kr/ics/cybIcsChargeProcessinfo.do",
     "trust": "공식"
    },
    {
     "t": "사고 발생일로부터 3년 이내 보상청구를 하지 않으면 청구권 소멸.",
     "src": "https://insu.kfcc.co.kr/ics/cybIcsChargeProcessinfo.do",
     "trust": "공식"
    },
    {
     "t": "공제 홈페이지 공지에 「생명공제 팩스(FAX) 보상접수 방법」(2023.08.01) 글이 있으나 본문(번호·조건)은 읽지 못함.",
     "src": "https://insu.kfcc.co.kr/main.do",
     "trust": "공식"
    },
    {
     "t": "실손24: 실손24 FAQ 참여 보험사 목록의 공제사 항목에는 우체국보험만 있고 새마을금고는 없음.",
     "src": "https://www.silson24.or.kr/claim/web/custSupp/custSuppFAQ",
     "trust": "공식"
    }
   ],
   "gaps": "insu.kfcc.co.kr·kfcc.co.kr 는 이 환경에서 접속이 막혀(DNS/연결 거부) 홈페이지 값은 검색 색인 발췌로만 읽었습니다. App Store 설명(앱 이름·사진 청구·1599-9010)은 직접 읽었습니다. 팩스 번호는 2023-08-01 공지 본문을 못 읽어 비웠습니다. 앱/인터넷 청구의 금액 한도는 찾지 못했습니다. 우편 청구 주소·이메일·카카오 청구 채널은 찾지 못했습니다(카카오 채널 「가입」 공지는 있으나 청구 가능 여부 미확인). 2020-12-09 「사고공제금청구서비스 일시중지」 공지가 색인에 보였는데 지금도 유효한지 확인 못 함."
  },
  {
   "name": "교직원공제회",
   "g": "coop",
   "aka": [
    "더케이",
    "한국교직원공제회"
   ],
   "checked": "2026-12-14",
   "fax": [],
   "email": [],
   "app": {
    "name": "The-K (한국교직원공제회)",
    "photo": true,
    "src": "https://apps.apple.com/kr/app/the-k/id6448931540",
    "trust": "공식"
   },
   "web": {
    "url": "https://www.ktcu.or.kr/PPW-CSC-300100",
    "src": "https://www.ktcu.or.kr/PPW-CSC-300100",
    "trust": "공식"
   },
   "kakao": null,
   "post": {
    "addr": "(07328) 서울 영등포구 여의나루로50 The-K한국교직원공제회 보험사업부 심사지원팀 (등기 권장 · 우편(등기)은 반드시 여의도 본회로)",
    "src": "https://www.ktcu.or.kr/PPW-CSC-300100",
    "trust": "공식"
   },
   "form": {
    "url": "https://www.ktcu.or.kr/PPW-CSA-100000",
    "src": "https://www.ktcu.or.kr/PPW-CSA-100000",
    "trust": "공식"
   },
   "call": {
    "no": "1577-3993",
    "src": "https://www.ktcu.or.kr/PPW-CSE-100100",
    "trust": "공식"
   },
   "notes": [
    {
     "t": "App Store 공식 설명: 「한국교직원공제회 금융 및 복지업무를 앱 하나로. 장기저축급여 가입, 보험금 청구, The-K행복서비스 신청까지」.",
     "src": "https://apps.apple.com/kr/app/the-k/id6448931540",
     "trust": "공식"
    },
    {
     "t": "「실손의료비 청구보험금 300만원 이하, 실손 이외 정액 청구보험금 300만원 이하인 경우 팩스 및 PC/모바일 접수가 가능합니다. 300만원 초과되는 경우 원본 서류를 우편(등기) 또는 방문을 통해 제출해주셔야 합니다.」 PC/모바일 경로: 인터넷창구 → 보험 → 청구 → 사고보험금 청구.",
     "src": "https://www.ktcu.or.kr/PPW-CSD-300100",
     "trust": "공식"
    },
    {
     "t": "앱 서류 첨부: 카메라 접근 권한 미허용 시 촬영 첨부 불가, 저장된 사진 선택으로만 첨부 가능. 만 14세 미만 미성년자 포함 시 법정대리인이 대리 작성, 만 14세 이상 미성년자는 본인 동의 필요.",
     "src": "https://www.ktcu.or.kr/PPW-CSD-300100",
     "trust": "공식"
    },
    {
     "t": "기본서류: 종합복지급여 보험금 청구서(본회양식) + 수익자 신분증 사본. 청구서는 홈페이지 서류양식 안내에서 내려받거나 시·도지부 비치 서류 이용.",
     "src": "https://www.ktcu.or.kr/PPW-CSA-100000",
     "trust": "공식"
    },
    {
     "t": "접수 후 3영업일 이내 지급, 추가서류 요청·손해사정 심층심사 시 10영업일 이내.",
     "src": "https://www.ktcu.or.kr/PPW-CSC-300102",
     "trust": "공식"
    },
    {
     "t": "⚠ 팩스 02-369-2579 · 모바일팩스 1599-2876(제출서류 사진 촬영 후 문자 전송)은 「실손부담금 환급 청구」(해외 3개월 이상 체류 시 부담금 환급) 접수처로 안내된 번호입니다. 02-369-2579 는 휴면 보험금(50만원 미만) 팩스 접수처로도 나옵니다. 사고·실손보험금 청구용 팩스라고 적힌 공식 문구는 찾지 못해 fax 칸에 넣지 않았습니다.",
     "src": "https://www.ktcu.or.kr/PPW-CSC-300401",
     "trust": "공식"
    },
    {
     "t": "보험컨택센터 1577-3993 평일 09:00~18:00. 일반 회원컨택센터는 1577-3400.",
     "src": "https://www.ktcu.or.kr/PPW-CSE-100100",
     "trust": "공식"
    },
    {
     "t": "실손24: 실손24 FAQ 참여 보험사 목록의 공제사 항목에는 우체국보험만 있고 교직원공제회는 없음.",
     "src": "https://www.silson24.or.kr/claim/web/custSupp/custSuppFAQ",
     "trust": "공식"
    }
   ],
   "gaps": "ktcu.or.kr·m.ktcu.or.kr 는 이 환경에서 직접 접속이 막혀(연결 끊김) App Store 설명을 뺀 모든 값을 공식 페이지의 검색 색인 발췌로 읽었습니다 — 국내 IP에서 대조 필요. 사고·실손보험금 청구용 팩스 번호를 확정하지 못했습니다(위 메모 참조). 이메일 ins@ktcu.or.kr 이 한 번 색인 요약에 나왔으나 어느 페이지 문구인지 재확인되지 않아 넣지 않았습니다. 카카오 청구 채널은 찾지 못했습니다. 참고: 더케이손해보험은 교직원공제회가 갖고 있던 별도 손해보험사였고 지금은 하나손해보험입니다 — 다음 항목."
  }
 ],
 "silson24": {
  "name": "실손24",
  "web": {
   "url": "https://www.silson24.or.kr",
   "src": "https://www.fsc.go.kr/no010101/85456",
   "trust": "공식"
  },
  "app": {
   "name": "실손24 (보험개발원 · Korean Insurance Development Institute)",
   "photo": null,
   "src": "https://apps.apple.com/kr/app/%EC%8B%A4%EC%86%9024/id6553966660",
   "trust": "공식"
  },
  "call": {
   "no": "1811-3000",
   "src": "https://www.fsc.go.kr/no010101/85456",
   "trust": "공식"
  },
  "notes": [
   {
    "t": "운영: 보험개발원(전송대행기관). 실손보험 계약자는 앱 또는 홈페이지에서 회원가입 없이 휴대전화·아이핀 본인인증으로 이용. 종이서류 없이 ①계산서·영수증 ②진료비 세부산정내역서 ③처방전을 보험사로 전자 전송. 절차: 로그인/본인인증 → 보험계약 조회·선택 → 병원 선택 → 진료일자·내역 선택 → 청구서 작성 → 확인·전송.",
    "src": "https://www.fsc.go.kr/no010101/85456",
    "trust": "공식"
   },
   {
    "t": "대상·시기: 1단계 2024-10-25 병원급 의료기관·보건소(7,822개), 2단계 2025-10-25 의원·약국(96,719개), 합계 104,541개. 2025-10-21 기준 연계 완료 10,920개(10.4%) — 1단계 54.8%, 2단계 6.9%. 연계 안 된 병원은 「참여 요청하기」. (금융위원회 보도자료 2025-10-23 「실손보험 청구 전산화가 의원·약국을 포함하여 확대 시행됩니다」)",
    "src": "https://www.fsc.go.kr/no010101/85456",
    "trust": "공식"
   },
   {
    "t": "1단계 시행일 보도(정책브리핑, 2024-10-25): 「오늘부터 실손보험 청구 전산화 시행」 — 30병상 이상 병원·보건소부터, 의원·약국은 다음 해 10월 25일부터.",
    "src": "https://www.korea.kr/news/policyNewsView.do?newsId=148935501",
    "trust": "공식"
   },
   {
    "t": "대리 청구: 「제3자 청구」(자녀 등이 고령 부모를 대신해 청구), 「나의 자녀청구」(친권자가 미성년 자녀 청구, 행정안전부 공공마이데이터로 가족관계 확인). 설계사 대리 청구에 대한 문구는 보도자료에 없음.",
    "src": "https://www.fsc.go.kr/no010101/85456",
    "trust": "공식"
   },
   {
    "t": "App Store 설명: 한국신용정보원에서 조회된 보험계약으로 바로 청구, 진료내역 최대 3년 이전까지 확인, 영수증·세부내역서·처방전 등록 없이 진료내역 선택만으로 전송, 표준 청구서로 여러 보험사에 한 번에 청구, 나의부모/제3자 청구 위임동의는 카카오톡 알림톡.",
    "src": "https://apps.apple.com/kr/app/%EC%8B%A4%EC%86%9024/id6553966660",
    "trust": "공식"
   },
   {
    "t": "2025-11-28부터 네이버·토스 앱에서도 실손24 청구 가능(앱 설치·회원가입 불필요). (금융위원회 보도자료 2025-11-27)",
    "src": "https://www.fsc.go.kr/no010101/85746",
    "trust": "공식"
   },
   {
    "t": "참여 보험사(실손24 FAQ): [손해보험] 메리츠화재·한화손해보험·롯데손해보험·예별손해보험(MG손해보험)·흥국화재·삼성화재·현대해상·KB손해보험·DB손해보험·AIG손해보험·라이나손해보험·AXA손해보험·하나손해보험·신한EZ손해보험·캐롯·카카오페이손해보험·NH농협손해보험 / [생명보험] 한화생명·ABL생명·삼성생명·흥국생명·교보생명·푸본현대생명·신한라이프·iM라이프·KDB생명·미래에셋생명·KB라이프생명·DB생명·동양생명·라이나생명·AIA생명·농협생명 / [공제사] 우체국보험. 금융위 보도자료에는 참여 보험사 명단이 없음.",
    "src": "https://www.silson24.or.kr/claim/web/custSupp/custSuppFAQ",
    "trust": "공식"
   }
  ],
  "gaps": "silson24.or.kr 는 직접 접속이 막혀(연결 끊김, WebFetch 는 제목만) 참여 보험사 목록을 검색 색인 발췌로만 읽었습니다 — 목록은 바뀔 수 있으니 국내 IP에서 대조 필요. 금융위 보도자료(fsc.go.kr 85456·85746)·정책브리핑·App Store 설명은 직접 읽었습니다. 진단서 등 추가서류를 사진으로 보낼 수 있다는 말은 우체국 실손24 관련 언론 보도(2차)에만 있어 photo=null 로 두었습니다."
 }
};

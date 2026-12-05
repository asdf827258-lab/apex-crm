/* 실전 교과서 네 권 — TA · AP · PC · CS (판 X736 · 사장님 말씀 2026-12-04
   「네 권 CRM 교재에 TA/AP/PC/CS 탭으로 합쳐줘 · 보험마스터 아카데미도 여기에 넣으려고해」)

   ◾ 교재 맨 위에 탭 줄 하나 — [📕 보험 마스터] [TA] [AP] [PC] [CS].
     「보험 마스터」 는 지금까지의 LEVEL 교재 그대로이고, 네 권은 #TA · #AP · #PC · #CS 로 엽니다.
   ◾ 쪽은 그림(webp · 1600×900)입니다. 원본은 「APEX판_교육자료\완성\<권>교과서」 의 덱이고
     같은 PDF 에서 뽑았습니다 — 쪽 글을 여기서 고치지 말고 원본을 고쳐 다시 뽑습니다(5번 · 두 곳에 두지 않기).
   ◾ 쪽 제목(BOOKS.*.s)은 덱에서 읽어 온 것이라 목차 · 그림 설명으로만 씁니다.
   ◾ 서버를 한 번도 안 부릅니다(7번). 그림은 화면에 들어올 때만 받습니다(loading=lazy).
   ◾ 판 X736 · 「보험 마스터」 탭 안에 여섯 권(#BM1~#BM6)이 들어왔습니다 — 사장님 말씀 12-04
     「보험마스터 아카데미를 녹여내서 여기 교재에 다시 재구성 … 같은 테마로 더 자세하게, 실용성 있게」.
     LEVEL 0~10 원문은 지우지 않고 그대로 둡니다(탭 아래 줄의 「LEVEL 원문」). 원본은 「완성\보험마스터」. */
var BOOKS = {"TA":{"dir":"ta","ico":"📞","role":"전화 약속","title":"TA 교과서","sub":"전화 한 통으로 약속을 만드는 법","goal":"만날 날짜 · 시간 · 장소 — 약속 하나","ch":["마음","목소리","대본 8단계","실제 통화","거절","연습 · 관리"],"s":[["C","TA 교과서 전화 한 통으로 약속을 만드는 법"],["O","마음 → 목소리 → 대본 → 실제 통화 → 거절 → 연습"],[1,"TA 는 약속 하나를 파는 전화입니다"],[1,"고객은 첫마디 전에 네 번 의심합니다"],[1,"첫 거절은 「결정」이 아니라 「반사」입니다"],[1,"말에 답하지 말고 마음에 답합니다"],[1,"거절 뒤 10초, 통화 전 5분"],[2,"전화엔 얼굴이 없습니다 — 목소리가 얼굴"],[2,"말보다 쉼이 설득합니다"],[3,"통화는 8단계 · 4분 안팎"],[3,"1. 인사 · 소개 · 어디서 신청했는지 · 15초"],[3,"2. 전화한 까닭 — 나라의 할인 제도 · 20초"],[3,"3. 가입 시기 안내 · 30초"],[3,"4. 꼭 아셔야 할 것 · 30초"],[3,"⭐ 5. 그래서 오히려 저를 · 40초"],[3,"6. 방문 전 확인 · 15초"],[3,"7. 일정 · 주소 · 40초"],[3,"8. 본인 확인 · 마무리 · 40초"],[3,"대본은 하나, 질문 한 줄만 바꿔 끼웁니다"],[4,"좋았던 순간 아홉 — 그대로 가져다 쓰세요"],[4,"「또 안 좋게 바뀌는 거 아니에요?」 → 「네, 맞아요.」"],[4,"흉이 아니라 우리 통화에도 있는 습관"],[4,"한 번이면 신뢰도, 준법도 무너집니다"],[5,"거절은 「싫다」가 아니라 걱정입니다"],[5,"현장에서 바로 쓰는 열 가지"],[5,"「저번에 다른 회사가 실비 재가입시켜서 피해를 진짜 많이 받았어요」"],[5,"「피해를 너무 많이 봐서… 아무것도 안 해도 될 것 같아요」"],[5,"「이것저것 해 줬는데 잘 모르겠어요」"],[5,"「주민번호 뒷자리를요? 만나서 알려 드리면 안 돼요?」"],[5,"「번호 어떻게 아셨어요?」 — 숨기지 않으면 풀립니다"],[5,"20 · 30 · 40대 — 자주 듣는 말 열둘"],[5,"50 · 60 · 70대+ — 자주 듣는 말 열둘"],[6,"같은 공식, 고객에 맞는 대본을 고릅니다"],[6,"교육 뒤가 진짜 교육"],[6,"롤플레이 · 실전 콜 체크 12항목"],["S","TA 교과서 한 장"],["Q","풀어 보고 짝과 맞춰 보기"]]},"AP":{"dir":"ap","ico":"🤝","role":"첫 만남","title":"AP 교과서","sub":"첫 만남 — 돈의 길을 같이 그리는 법","goal":"고객의 숫자 · 고객이 직접 말한 걱정 · 다음 약속","ch":["왜 팩트파인딩","묻기 A~G","케이스 홍길동님","돈의 전문가","맺기 · 거절"],"s":[["C","AP 교과서 첫 만남 — 돈의 길을 같이 그리는 법"],["O","왜 → 묻기 → 케이스 → 돈의 전문가 → 맺기"],[1,"TA 가 잡은 약속을, 고객의 돈 이야기로 바꾸는 시간"],[1,"상품부터 그리면 판매, 미래부터 그리면 상담"],[1,"니즈 · 설계 근거 · 지킬 선이 한 번에 생깁니다"],[1,"상품을 내려놓고 퇴로를 열어 줍니다"],[2,"숫자보다 이야기 먼저 — A부터 G까지"],[2,"꿈 · 가족 · 노후 — 무엇을 지키는 돈인가"],[2,"월급이 가는 네 자리, 깨질 돈과 지킬 돈"],[2,"보장은 개수보다 배치, 결정은 누구와"],[2,"상황 → 문제 → 영향 → 해결"],[2,"참고 기준은 「같이 보자」의 재료로만"],[3,"“보험은 결혼할 때 처형이 해준 거 그대로예요.”"],[3,"A~G 를 돌고 나니 집 칸에 신호가 있습니다"],[3,"월 380만원이 어디로 가는지 한 장으로"],[3,"세금 → 금리 → 수수료 → 정책 → 계획"],[3,"올해 약 126만원, 지난 3년치 약 393만원"],[3,"0.3%p 만 낮아져도 해마다 약 54만원"],[3,"해마다 약 180만원 + 한 번 약 393만원"],[3,"찾은 돈을 어디에 둘지는 고객이 정합니다"],[3,"진단비 3,000만원 < 1년 고정지출 3,540만원"],[3,"돈을 먼저 찾아 드리면 보장 이야기는 고객이 꺼냅니다"],[4,"保(지킬 보) 險(험할 험) — 지키는 건 멈춘 월급"],[4,"같은 월급 · 같은 보험료, 다른 건 순서와 자리"],[4,"금액보다 자리가 일을 합니다"],[4,"보험은 아플 때의 월급, 연금은 오래 살 때의 월급"],[4,"「맞습니다. 이게 보험입니다.」 — 그리고 바로 조건"],[4,"900만원까지 지금 할인, 그 위는 평생 할인"],[4,"입에 붙은 말을 이렇게 바꿉니다"],[5,"증권 없어도 됩니다 — 아시는 만큼만"],[5,"오늘 다 채우지 않습니다 — 칸 하나 · 한 달 얼마 · 날짜"],[5,"「보험 설계사가 대출 얘기는 왜 해요?」"],[5,"「그냥 상품만 추천해 주세요」"],[5,"「생각해 볼게요」 — 날짜만 잡고 멈춥니다"],[5,"첫 만남이 끝나면 이 열 칸을 봅니다"],["S","AP 교과서 한 장"],["Q","풀어 보고 짝과 맞춰 보기"]]},"PC":{"dir":"pc","ico":"📝","role":"제안 · 결정","title":"PC 교과서","sub":"제안과 결정을 돕는 법","goal":"고객이 스스로 고른 계약, 2년 뒤에도 유지되는 계약","ch":["PC 의 자리","제안 만들기","케이스 A · B · C안","결정 돕기","청약하는 날","거절 · 마무리"],"s":[["C","PC 교과서 제안과 결정을 돕는 법"],["O","자리 → 제안 만들기 → 케이스 → 결정 → 청약하는 날"],[1,"AP 가 찾은 칸 하나를, 설계서와 약관으로 결정까지"],[1,"클로징은 밀어붙이기가 아니라 결정을 돕는 일"],[1,"두 번째 만남에는 다섯 가지를 들고 갑니다"],[2,"「더 드세요」가 아니라 이미 내는 돈에서 시작"],[2,"제안은 주인공 하나로 — 먼저 유형을 고릅니다"],[2,"사실 → 대비 → 시간 → 열쇠 → 방향"],[2,"제목만 읽어도 결론이 끝나야 합니다"],[2,"다 바꾸자는 설계사보다 「이건 꼭 두세요」라는 설계사를 믿습니다"],[3,"“찾은 돈까지 치면… 20만원 정도요?”"],[3,"설명보다 표 — ○ 있음 · △ 부족 · × 없음"],[3,"「뇌졸중 · 심근경색 다 있는데요?」 — 문제는 범위"],[3,"1-8종은 그대로, 1-5종을 하나 더 얹기"],[3,"후유장해는 0원, 모든 보장은 80세에 끝"],[3,"진단비 = 멈춘 월급 — 고정지출 × 12~24개월"],[3,"제안의 첫 문장은 「지금 계약은 전부 두세요」"],[3,"최소 보완 · 권장 · 충실 — 고르는 건 고객"],[3,"「한 달 20만원」 안에 B안 +18만원"],[3,"금액은 줄여도 범위는 줄이지 않는다"],[4,"다섯 문장 모두 결정권이 고객에게"],[4,"「돈의 전문가」 상담의 맺는 순서"],[4,"좋은 점보다 조건을 먼저 — 숨기지 않는다"],[4,"고객이 고르고, 설계사는 다음 걸음을 약속합니다"],[5,"운전면허처럼 — 모르면 길에 나가면 안 됩니다"],[5,"서명 받는 날, 세 가지는 반드시 · 고지는 청약서에"],[5,"바꿀 땐 비교 먼저, 되돌릴 길은 먼저 알려 드리기"],[6,"「생각해 볼게요」 — 무엇을 생각하실지 같이 찾기"],[6,"「생각보다 비싸네요」 — 빼지 말고 낮추기"],[6,"「다른 데서도 받아 볼게요」 — 비교 기준을 드리기"],[6,"「아내랑 상의해 볼게요」 — 같이 앉을 자리 만들기"],[6,"제안 자리에서 입에 붙은 말을 이렇게"],[6,"제안 만남이 끝나면 이 열 칸을 봅니다"],["S","PC 교과서 한 장"],["Q","풀어 보고 짝과 맞춰 보기"]]},"CS":{"dir":"cs","ico":"🎁","role":"관리 · 소개","title":"CS 교과서","sub":"관리가 다음 고객을 만든다","goal":"계약을 굳히고, 청구를 돕고, 가족과 소개로 다음 고객을 여는 것","ch":["왜 CS","증권전달","전달 자리 30분","소개","관리 달력","숫자 · 지킬 선"],"s":[["C","CS 교과서 관리가 다음 고객을 만든다"],["O","왜 → 증권전달 → 30분 → 소개 → 관리"],[1,"CS 는 끝이 아니라 다음 TA 의 출발점"],[1,"설계사는 고객을 내려놓고, 고객은 「잘한 걸까」를 시작합니다"],[1,"CS 한 번으로 얻는 다섯 가지"],[1,"보통은 이렇고, APEX 는 이렇게 합니다"],[1,"속지 첫 장 — 제 얼굴과 네 가지 약속"],[2,"전달의 질보다 속도가 먼저"],[2,"A 대면 · B 발송 + 영상통화 · C 전자증권 + 통화"],[2,"파는 전화가 아니라 「갖다 드리겠다」는 전화"],[2,"가장 많이 나오는 말 — 여기가 승부"],[3,"여덟 걸음, 한가운데는 청구 리허설"],[3,"고객 손가락으로 짚고, 입으로 읽게"],[3,"말로 설명하지 말고 같이 해 봅니다"],[3,"B안 증권, 3일 안에 약속 · 7일 안에 전달"],[3,"「연락드릴게요」는 아무 약속도 아닙니다"],[4,"소개를 부탁하면 부담, 가족을 걱정하면 대화"],[4,"새로 꺼내지 않고, 방금 읽은 것에 이어서"],[4,"말을 외우지 말고 순서를 외웁니다"],[4,"배우자 · 자녀 · 부모님 · 형제 · 지인 — 조심할 것까지"],[4,"한 자리에서 두 번 묻지 않고, 자리를 바꿔 네 번"],[4,"첫 30초 안에 「권해 드리려는 게 아니에요」"],[4,"당당해도 되는 이유 — 나는 받을 돈을 찾아 주는 사람"],[5,"「연락드릴게요」 대신 고객님 날짜로 적어 두기"],[5,"나무를 베기 전에 가지치기부터"],[5,"「넣어 봐야 못 받더라」를 「이 사람 덕분에 받았다」로"],[5,"숙제 말고 그 자리에서 5분 — 국민연금 같이 보기"],[6,"「했다 / 안 했다」로만 보면 반드시 밀립니다"],[6,"관리 안내는 광고가 아닐 때만 심의 없이"],[6,"「소개할 사람이 없어요」 — 「보험 팔 사람」으로 들린 것"],[6,"이기려 하지 말고 방향만 바꾸기"],[6,"증권전달 하나가 끝나면 이 열 칸을 봅니다"],["S","CS 교과서 한 장"],["Q","풀어 보고 짝과 맞춰 보기"]]},"BM1":{"dir":"bm1","ico":"🧾","no":"1권","role":"실손","title":"보험 마스터 1권","sub":"보는 눈 · 돈이 새는 곳 · 실손 1~5세대 (LEVEL 0 · 1 · 2)","goal":"증권 다섯 칸과 영수증 ⑥⑦⑧ 로 「돈이 새는 곳」을 고객과 같이 찾기","ch":["보는 눈","돈이 새는 곳","소득공백 · 화법","실손","지킬 선"],"s":[["C","보험 마스터 1권 돈이 새는 곳과 실손"],["O","보는 눈 → 돈이 새는 곳 → 실손"],[1,"보험을 파는 사람 vs 위험을 관리하는 사람"],[1,"상품부터 외우면 「아프면 얼마 나와요?」에서 막혀요"],[1,"LEVEL 0~10 을 여섯 권으로 — 설계 순서와 같아요"],[1,"읽고 끝내지 말고 입 · 가족 · 설계 프로그램까지"],[1,"상품을 권하기 전에 있는 것부터 읽어 드리는 사람"],[2,"치료비는 막아 주는 곳이 있고, 끊긴 월급은 아무도 안 막아요"],[2,"이것만 알면 절반은 끝 — 급여 · 선별급여 · 비급여"],[2,"고객에게 보여 줄 숫자는 ⑥ 총액이 아니라 ⑧ 환자부담"],[2,"같은 전립선암인데 본인부담 2만원 vs 1,752만원"],[2,"「암은 5%만 낸다던데요」 — 급여에만 맞는 말"],[2,"「암 · 뇌 · 심장만 준비하면 된다」가 깨지는 영수증 셋"],[3,"진짜 무서운 건 병원비가 아니라 끊긴 월급"],[3,"진단비는 가구 월 고정지출 × 12~24개월에서 출발"],[3,"넣는 순서는 바닥부터, 뺄 때는 거꾸로"],[3,"첫 화제는 상품이 아니라 「같은 병, 다른 지갑」"],[3,"「실비 있어서 괜찮아요」 — 실비를 깎지 말고 옆 칸을 보여 주기"],[3,"설명보다 질문 — 고객이 말한 숫자가 설계가 돼요"],[4,"가입일 하나로 세대가 나와요"],[4,"증권을 받으면 이 다섯 칸부터 — 3분이면 끝나요"],[4,"4세대는 안 쓰면 싸고, 많이 쓰면 비싼 구조"],[4,"3세대 · 4세대의 도수 · 주사 · MRI — 따로 한도가 있어요"],[4,"5세대는 중증은 지키고, 비중증은 줄인 실손"],[4,"같은 병이라도 몇 세대냐에 따라 나오고 안 나와요"],[4,"전환에 정답은 없어요 — 고객의 병원 이용 습관이 답"],[4,"실손은 영수증만큼만 — 한도 · 제외 · 자기부담이 남아요"],[4,"“실비 보험료가 올라서… 해지할까 봐요”"],[4,"「제 실비가 어떤 건지 모르겠어요」 — 가입일 하나면 돼요"],[4,"「보험료가 너무 올라서 실비 해지할래요」 — 멈추고, 보고, 고르게"],[4,"이기려 하지 말고 세대 · 습관 · 칸으로 돌려 놓기"],[5,"이 권에서 절대 안 하는 말 여덟"],[5,"고객 한 분 실손을 보고 나면 이 열 칸을 봅니다"],["S","보험 마스터 1권 한 장"],["Q","풀어 보고 짝과 맞춰 보기"]]},"BM2":{"dir":"bm2","ico":"🎗️","no":"2권","role":"진단비","title":"보험 마스터 2권","sub":"진단비, 코드로 읽기 — 암 · 뇌 · 심장 (LEVEL 3)","goal":"담보 이름 → 코드 범위 → 빈칸, 진단비 크기는 고정지출 기준선으로","ch":["보는 눈","암","뇌","심장","증권 읽기 · 케이스","지킬 선"],"s":[["C","보험 마스터 2권 진단비, 코드로 읽기"],["O","코드 읽기 → 암 · 뇌 · 심장 → 증권 한 장"],[1,"필요한 돈이 바뀌었어요 — 사망에서 생활비로"],[1,"담보 이름 말고 질병코드를 읽어요"],[2,"병기는 등급이 아니라 얼마나 퍼졌는지의 지도"],[2,"확진은 영상이 아니라 조직검사예요"],[2,"수술은 한 번, 항암 · 방사선은 반복"],[2,"「암」 한 글자에 네 가지 이름이 숨어 있어요"],[2,"유사암과 소액암은 다른 말이에요"],[2,"적게 나오는 암이 적게 드는 암은 아니에요"],[2,"가입했다고 바로 100%가 아니에요"],[2,"숫자는 출처와 함께, 없으면 질문으로"],[2,"일반암 진단비는 처음 한 번으로 끝나요"],[2,"암 칸은 다섯 겹으로 봐요"],[3,"뇌경색과 뇌출혈은 반대의 병이에요"],[3,"시간이 곧 뇌세포 — CT를 먼저 찍는 이유"],[3,"뇌는 그 다음이 길어요"],[3,"뇌는 진단비보다 입원 · 간병 · 장해가 일해요"],[3,"뇌출혈 < 뇌졸중 < 뇌혈관질환"],[4,"펌프도 따로 밥을 먹어요 — 관상동맥"],[4,"협심증도 세 가지 — 코드가 갈리는 이유"],[4,"「검사했는데 괜찮대요」 — 어떤 검사였나요?"],[4,"처치가 다르면 수술비 칸도 달라요"],[4,"허혈성 담보로는 한 푼도 안 나오는 넷"],[4,"급성심근경색 < 허혈성 < 심장질환"],[3,"뇌출혈은 8.7%, 급성심근경색은 12.1%"],[4,"진단은 한 번, 비용은 계속"],[5,"담보 이름 한 줄이면 빈칸이 보여요"],[5,"기준선은 암에, 뇌 · 심장은 범위 먼저"],[5,"“뇌졸중, 심근경색 다 있는데요?”"],[5,"기존 계약은 그대로, 빈칸만 표로"],[5,"「있어요」엔 어느 겹인지만 같이 보기"],[5,"「암 5천이면 충분하죠?」 — 어떤 암이냐에 따라"],[5,"설명보다 질문 — 증권을 고객이 읽게"],[5,"「다 있어요」 — 금액 말고 범위로 돌려 놓기"],[5,"이기려 하지 말고 그 다음을 보여 주기"],[6,"이 권에서 절대 안 하는 말 여덟"],[6,"진단비를 읽고 나면 이 열 칸을 봅니다"],["S","보험 마스터 2권 한 장"],["Q","풀어 보고 짝과 맞춰 보기"]]},"BM3":{"dir":"bm3","ico":"💊","no":"3권","role":"치료비 · 수술비","title":"보험 마스터 3권","sub":"치료비와 수술비 — 항암 · 방사선 · 종수술비 · N대 · 복층 (LEVEL 4 · 5)","goal":"진단 뒤 5년 동안 나가는 치료비와 평생 반복되는 수술비 칸을 읽기","ch":["진단 이후","암 치료비","순환계 · 화법","수술비","복층 · 케이스","지킬 선"],"s":[["C","보험 마스터 3권 치료비와 수술비"],["O","진단 다음에 나가는 돈 → 치료비 → 수술비"],[1,"진단비는 맨 앞 한 번, 돈은 그 뒤 5년에 나가요"],[1,"외래인데 407만원 — 「입원해야 큰돈」이 깨져요"],[1,"한 열이 전부 ✕면 그 구간은 고객이 통째로 내요"],[2,"좋은 항암제일수록 비급여로 갈 때가 많아요"],[2,"같은 방사선인데 2만원 vs 6,000만원"],[2,"치료 이름을 들으면 나오는 칸이 떠올라야 해요"],[2,"진단 후 5년, 급여 · 비급여 · 재발 · 전이 구분 없이"],[2,"「하이클래스」형이 따로 있는 이유 — 비급여를 고르는 순간"],[2,"5년은 끝이 아니라 돈이 가장 몰리는 구간"],[3,"심장 · 혈관은 넓은 방인데 진단비는 두 칸만 덮어요"],[3,"진단비는 한 번, 순환계질환은 평생 반복"],[3,"「실비 있으면 되잖아요?」엔 이 표 한 장"],[3,"치료비 칸은 이 여덟 줄로 찾아요"],[3,"치료비 담보는 더 좋은 치료를 고를 여유를 미리 사 두는 것"],[3,"「진단비 넉넉해서 괜찮아요」 — 깎지 말고 그 뒤 5년을 보여 주기"],[4,"「수술했는데 왜 안 나와요?」 — 약관상 수술은 따로 있어요"],[4,"얼마나 크게 여느냐 — 개흉 · 개복 · 개두면 종이 올라가요"],[4,"같은 심장인데 3종 vs 5종 — 88번이 실무의 핵심"],[4,"신입이 가장 많이 틀리는 곳 — 우열이 아니라 짝꿍"],[4,"같은 시술인데 0원 vs 5종 — 구멍의 위치가 달라요"],[4,"N대는 병 이름(코드)으로 주고, 목록 밖은 0원"],[4,"종수술비 · N대가 겹치는 곳과 비는 곳"],[4,"수술비는 큰 병 대비가 아니라 살면서 쓰는 담보"],[4,"본인부담이 큰 수술 ≠ 종이 높은 수술"],[5,"수술비 복층 — 바닥은 넓게, 위층은 깊게"],[5,"영수증 한 장 옆에 받는 칸을 세워 보여 드려요"],[5,"「저 수술비 있어요」엔 몇 종형인지부터 같이 봐요"],[5,"「수술비 많아요」 — 개수 말고 어디에 있는지 보기"],[5,"이기려 하지 말고 한 번 · 반복 · 위치로 돌려 놓기"],[5,"“수술비 있어요, 1-8종이요” — 그런데 치료비는 0칸"],[5,"1-8종은 그대로, 빈 축만 얹기"],[5,"설명보다 질문 — 증권 칸을 고객이 같이 찾게"],[6,"이 권에서 절대 안 하는 말 여덟"],[6,"치료비 · 수술비를 보고 나면 이 열 칸을 봅니다"],["S","보험 마스터 3권 한 장"],["Q","풀어 보고 짝과 맞춰 보기"]]},"BM4":{"dir":"bm4","ico":"🛏️","no":"4권","role":"입원 · 간병 · 생활","title":"보험 마스터 4권","sub":"입원 · 간병 · 후유장해와 생활 담보 — 운전자 · 배상 · 치아 · 태아 · 유병자 (LEVEL 6 · 7)","goal":"오래 사는 병의 입원 · 간병 · 후유장해와 생활 담보로 계약을 완성하기","ch":["오래 사는 병","간병","후유장해","생활 담보","케이스 · 지킬 선"],"s":[["C","보험 마스터 4권 입원 · 간병과 생활 담보"],["O","치료가 길어질 때 → 생활에서 터질 때"],[1,"무서운 건 죽는 병보다 오래 사는 병"],[1,"진단비 한 번으로 617일을 버틸 수 있을까요"],[2,"개인 간병인 비용은 실손도 건강보험도 안 줘요"],[2,"「간병보험」은 하나가 아니라 다섯 칸"],[2,"사람을 보내 주나, 돈을 주나"],[2,"입원 · 간병 칸은 금액보다 일수부터"],[2,"치매 담보는 CDR 점수로 움직여요"],[2,"장기요양등급과 치매진단은 다른 문"],[3,"장애 등급이 아니라 약관의 장해예요"],[3,"자주 나오는 지급률 열여덟 줄"],[3,"보험금은 가입금액 × 지급률 — 세 번만 곱해 보기"],[3,"한 사람의 일생에서 부위마다, 반복해서"],[3,"숫자는 서류 한 장, 마무리는 질문 하나"],[3,"「간병은 가족이 하면 되죠」 — 가족의 월급을 보여 주기"],[3,"설명보다 질문 — 가족 얘기가 나오면 설계가 열려요"],[4,"생활 담보는 「보험이 일한다」를 먼저 보여 줘요"],[4,"자동차보험은 민사, 운전자보험은 형사"],[4,"사고 뒤엔 경찰 조사 단계가 갈림길"],[4,"운전자보험은 이 일곱 줄로 점검해요"],[4,"남에게 물어 줄 일은 드물지만 크게 와요"],[4,"실손 두 개는 보험료만, 일배책 두 개는 전액"],[4,"누수는 우리 집과 아랫집이 다른 칸"],[4,"치아보험은 아프기 전에만 의미가 있어요"],[4,"태아 · 산모 특약은 출산 전에만"],[4,"3.N.5 는 3개월 · N년 · 5년"],[4,"날짜 하나로 들어가는 문이 바뀌어요"],[4,"「그거 꼭 필요해요?」엔 민사 · 형사, 드물게 · 크게"],[4,"「나중에 하죠」엔 면책 · 마감을 먼저"],[4,"생활 담보는 생활을 물으면 저절로 열려요"],[5,"“보험은 처형이 해 준 그대로예요, 뭐가 들었는지 몰라요”"],[5,"「자동차보험 있으니까 됐어요」 — 민사 옆의 형사 칸"],[5,"이기려 하지 말고 일수 · % · 날짜로 돌려 놓기"],[5,"이 권에서 절대 안 하는 말 여덟"],[5,"4권 칸을 보고 나면 이 열 칸을 봅니다"],["S","보험 마스터 4권 한 장"],["Q","풀어 보고 짝과 맞춰 보기"]]},"BM5":{"dir":"bm5","ico":"⚖️","no":"5권","role":"보상 실무","title":"보험 마스터 5권","sub":"보상 실무 — 고지 · 면책 · 청구 · 분쟁 (LEVEL 8)","goal":"고지부터 청구 · 분쟁까지 — 받을 돈을 받게 곁에서 돕는 기술","ch":["보는 눈","알릴의무","면책 · 감액","청구","부지급 · 분쟁","지킬 선"],"s":[["C","보험 마스터 5권 보상 실무"],["O","알릴의무 → 면책 · 감액 → 청구 → 분쟁"],[1,"계약은 파는 사람이, 신뢰는 보상하는 사람이 만들어요"],[2,"계약 전엔 묻는 것에 답하고, 계약 후엔 바뀐 걸 알려요"],[2,"고지를 어겨도 회사가 해지 못 하는 때 — 셋 중 하나"],[2,"청약서 문항은 한 글자도 줄이지 말고 소리 내어 읽어요"],[2,"간편심사는 세 문항 — 병원에 간 것 자체는 안 물어요"],[2,"문항마다 예 · 확인 · — 셋 중 하나를 붙여요"],[2,"고객이 잘못 답하는 건 대개 단어 하나 때문이에요"],[2,"“지방간은 치료 안 받았는데 적어야 해요?”"],[2,"「이거 안 적어도 되죠?」 — 겁주지 말고, 빼 주지도 말고"],[2,"「다른 데선 안 적어도 된다던데요」 — 사람 말 말고 문항으로"],[2,"계약 뒤 직업 · 운전이 바뀌면 회사에 알려요"],[3,"가입했다고 바로 100%가 아니에요"],[3,"「가입했는데 왜 안 나와요?」는 계약 당일에 막아요"],[4,"청구는 3년 — 세기 시작하는 날이 담보마다 달라요"],[4,"서류는 병원 문을 나서기 전에 한 번에"],[4,"생활 담보는 병원 서류만으로는 안 돼요"],[4,"청구는 고객이, 길 안내는 설계사가 — 「청구를 도와드림」"],[4,"새 고객에겐 지난 3년 병원부터 물어요"],[4,"“예전에 수술한 건 못 받겠죠?”"],[4,"「제가 받을 게 더 있을까요?」 — 계약 말고 찾기로 시작"],[5,"사인하기 전에 제목부터 읽어요"],[5,"현장조사가 나왔다고 안 준다는 뜻은 아니에요"],[5,"의료자문은 동의 사항 — 공문 → 동시 감정 두 단계"],[5,"부지급 통보를 받으면 — 고객 곁에서 다섯 걸음"],[5,"시술 전에 연락 오면 달라지는 분쟁 셋"],[5,"같은 치료도 서류 한 장으로 갈려요"],[5,"「청구할 때 뭐 조심해요?」 — 세 가지 서류와 전화 한 통"],[5,"「청구하면 안 주잖아요」 — 불신을 막을 수 있는 이유로"],[5,"이기려 하지 말고 시계 · 서류 · 절차로 돌려 놓기"],[5,"점검 때 다섯 질문, 계약 날엔 안내 카드 한 장"],[6,"이 권에서 절대 안 하는 말 여덟"],[6,"고객 한 분을 맡으면 이 열 칸을 봅니다"],["S","보험 마스터 5권 한 장"],["Q","풀어 보고 짝과 맞춰 보기"]]},"BM6":{"dir":"bm6","ico":"🏦","no":"6권","role":"저축 · 연금 · 설계","title":"보험 마스터 6권","sub":"저축 · 연금 · 세금과 종합 설계 (LEVEL 9 · 10)","goal":"보장 다음의 대화(저축 · 연금 · 세금)와 여섯 권을 한 장으로 조립하는 설계","ch":["보장 다음의 대화","연금","보험과 세금","종합 설계","마무리 · 지킬 선"],"s":[["C","보험 마스터 6권 저축·연금과 종합 설계"],["O","보장 다음의 대화 → 세금 → 여섯 권 조립"],[1,"보장만 보면 고객의 1년, 자산까지 보면 30년을 맡아요"],[1,"사라지는 보장은 가성비 있게, 쌓이는 저축은 목적 자금에만"],[1,"저축은 수익률이 아니라 언제 쓸 돈인지로 나눠요"],[1,"「보장은 이제 됐고요」 다음에 꺼내는 두 번째 질문"],[1,"설명보다 질문 — 연금 · 세금도 고객 숫자로 시작"],[2,"노후자금은 4층 — 개인연금은 맨 위 모자란 만큼만"],[2,"개인연금은 세제 둘 × 성향 둘 = 네 갈래"],[2,"기준은 소득 크기가 아니라 돌려받을 세금이 있느냐"],[2,"연 5% 적금의 1년 실제 이자율은 약 2.71%"],[2,"필요한 사망보장은 시간이 갈수록 줄어드는 곡선"],[2,"「종신보험 비싸던데요」 — 전부 종신일 필요가 없어요"],[3,"보험 세금은 일곱 줄이면 상담이 열려요"],[3,"「무조건 비과세」는 없어요 — 세 갈래 요건을 같이 말하기"],[3,"세액공제형은 받을 때 내고, 비과세형은 요건을 채우면 안 내요"],[3,"같은 1억이라도 계약자 · 피보험자 · 수익자에 따라 세금이 달라요"],[3,"증여는 10년 단위로, 사망보험금은 수익자의 돈"],[3,"「세금 얼마나 아껴요?」 — 단언 대신 요건과 연결"],[4,"설계는 담보 고르기가 아니라 돈이 끊기는 순간을 순서대로 막기"],[4,"수집은 증권 전부와 고객이 말한 숫자부터"],[4,"빈칸이 곧 제안 — 담보 지도를 ○ △ ✕ 로"],[4,"“뭐가 들었는지 몰라요” — 표로 보니 ✕ 15칸"],[4,"채울 땐 바닥부터, 예산이 모자라면 위에서부터 잘라요"],[4,"새로 넣기 전에 지킬 계약부터 — 해지가 아니라 감액"],[4,"나이마다 먼저 막을 구멍이 달라요 — 기준선"],[4,"여섯 권을 한 장에 — 예산별로 어디까지 깔까"],[4,"제안은 2~3안 — 「할까 말까」가 아니라 「어느 것」"],[4,"“얼마나 더 내야 해요?” — 기존 계약은 전부 유지하고 3안"],[4,"보장을 정리한 뒤 — 저축은 날짜별로, 권하기보다 조회부터"],[4,"계약은 끝이 아니라 시작 — 캘린더와 기록이 나를 지켜요"],[4,"이기려 하지 말고 숫자 · 요건 · 안으로 돌려 놓기"],[5,"여섯 권을 90일에 — 읽기 · 연습 · 실전"],[5,"이 권에서 절대 안 하는 말 여덟"],[5,"고객 한 분 설계를 마치면 이 열 칸을 봅니다"],["S","보험 마스터 6권 한 장"],["Q","풀어 보고 짝과 맞춰 보기"],["R","여섯 권 열여덟 칸 — 다 채우면 고객 앞에 설 수 있어요"]]}};
var BOOK_ORDER = ['TA','AP','PC','CS'];
var BM_ORDER = ['BM1','BM2','BM3','BM4','BM5','BM6'];   /* 보험 마스터 여섯 권 — 「📕 보험 마스터」 탭 안 아래 줄 */
var BK_LAST = '';           /* 「보험 마스터」 탭으로 돌아갈 자리 — 마지막으로 본 LEVEL 교재 화면 */

function bkEsc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
function bkPad(n){ return ('00'+n).slice(-3); }

function bkTabsHtml(){
  var h = '<button type="button" class="bk-tab" data-bktab="HOME"><b><i class="bk-ico">📕 </i><span class="bk-long">보험 </span>마스터</b><span>LEVEL 0~10 · 부록</span></button>';
  BOOK_ORDER.forEach(function(k){ var b = BOOKS[k];
    h += '<button type="button" class="bk-tab" data-bktab="'+k+'"><b><i class="bk-ico">'+b.ico+' </i>'+k+'</b><span>'+bkEsc(b.role)+'</span></button>'; });
  return h;
}
function bkMountTabs(){
  if(document.getElementById('bkTabs')) return;
  var main = document.getElementById('main'); if(!main) return;
  var d = document.createElement('div'); d.id = 'bkTabs'; d.className = 'bk-tabs'; d.setAttribute('role','tablist');
  d.innerHTML = bkTabsHtml();
  main.insertBefore(d, main.firstChild);
  var m = document.createElement('div'); m.id = 'bkSub'; m.className = 'bk-sub6';
  m.innerHTML = '<span class="bk-sub6-k">여섯 권으로 보기</span>' + BM_ORDER.map(function(k){ var b = BOOKS[k];
      return '<a href="#'+k+'" data-bmk="'+k+'"><b>'+bkEsc(b.no)+'</b>'+bkEsc(b.role)+'</a>'; }).join('') +
    '<a href="#" data-bktab="HOME" data-bmk="LV"><b>LEVEL</b>원문</a>';
  main.insertBefore(m, d.nextSibling);
  bkMark();
}
function bkCur(){ var id = location.hash.replace('#',''); return BOOKS[id] ? id : 'HOME'; }
function bkMark(){
  var cur = bkCur(), bm = cur.indexOf('BM')===0, tab = bm ? 'HOME' : cur;
  if(cur==='HOME') BK_LAST = location.hash.replace('#','');
  var sub = document.getElementById('bkSub');
  if(sub){ sub.style.display = tab==='HOME' ? '' : 'none';
    Array.prototype.forEach.call(sub.querySelectorAll('[data-bmk]'), function(a){ a.classList.toggle('on', bm ? a.dataset.bmk===cur : a.dataset.bmk==='LV'); }); }
  Array.prototype.forEach.call(document.querySelectorAll('.bk-tab'), function(t){
    var on = t.dataset.bktab===tab; t.classList.toggle('on', on); t.setAttribute('aria-selected', on?'true':'false');
    if(on && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.parentNode.scrollLeft = Math.max(0, t.offsetLeft - 70); });
}

/* router 가 부릅니다 — index.html route() 의 한 줄 */
function bkView(k){
  var b = BOOKS[k], bm = k.indexOf('BM')===0, ORD = bm ? BM_ORDER : BOOK_ORDER, i = ORD.indexOf(k);
  var nm = function(x){ return BOOKS[x].no || x; };
  var flow = ORD.map(function(x){ var y = BOOKS[x];
    return '<a href="#'+x+'" class="'+(x===k?'on':'')+'"><b>'+bkEsc(nm(x))+'</b><span>'+bkEsc(y.role)+'</span></a>'; }).join('<i>›</i>');
  var chips = b.ch.map(function(name, j){
    var at = 0; b.s.forEach(function(r, n){ if(!at && r[0]===j+1) at = n+1; });
    return at ? '<button type="button" class="bk-chip" data-bkgo="'+at+'"><em>'+(j+1)+'</em>'+bkEsc(name)+'</button>' : ''; }).join('');
  b.s.forEach(function(r, n){
    if(r[0]==='S') chips += '<button type="button" class="bk-chip" data-bkgo="'+(n+1)+'"><em>★</em>한 장 요약</button>';
    if(r[0]==='Q') chips += '<button type="button" class="bk-chip" data-bkgo="'+(n+1)+'"><em>?</em>확인 10문제</button>';
    if(r[0]==='R') chips += '<button type="button" class="bk-chip" data-bkgo="'+(n+1)+'"><em>✓</em>여섯 권 복습</button>'; });
  var pages = b.s.map(function(r, n){
    var cap = (n+1)+'. '+r[1];
    return '<div class="fig bk-pg" id="bk-'+(n+1)+'"><img loading="'+(n<2?'eager':'lazy')+'" decoding="async" width="1600" height="901" '+
      'src="books/'+b.dir+'/'+bkPad(n+1)+'.webp" alt="'+bkEsc(cap)+'" data-cap="'+bkEsc(b.title+' · '+cap)+'">'+
      '<div class="bk-cap"><em>'+(n+1)+' / '+b.s.length+'</em>'+bkEsc(r[1])+'</div></div>'; }).join('');
  var prev = i>0 ? ORD[i-1] : '', next = i<ORD.length-1 ? ORD[i+1] : '';
  return '<div class="bk">'+
    '<div class="bk-hd"><div class="bk-k">'+(bm ? '보험 마스터 '+(i+1)+' / 6' : '실전 교과서 '+(i+1)+' / 4')+' · '+b.s.length+'장</div>'+
      '<h2>'+b.ico+' '+bkEsc(b.title)+'</h2><p class="bk-sub">'+bkEsc(b.sub)+'</p>'+
      '<p class="bk-goal"><b>이 권의 목표</b> '+bkEsc(b.goal)+'</p>'+
      '<div class="bk-flow">'+flow+'<i>›</i><span class="bk-back">'+(bm ? '다음은 TA 교과서' : '다시 TA')+'</span></div></div>'+
    '<div class="bk-chips">'+chips+'</div>'+
    '<div class="bk-tip">쪽을 누르면 크게 보입니다 · 아침 미팅에서는 이 순서대로 한 장씩 넘기시면 됩니다</div>'+
    pages+
    '<div class="bk-nav">'+
      (prev ? '<a href="#'+prev+'">‹ '+bkEsc(nm(prev))+' · '+bkEsc(BOOKS[prev].role)+'</a>' : '<a href="#" data-bktab="HOME">‹ '+(bm ? 'LEVEL 원문' : '보험 마스터')+'</a>')+
      (next ? '<a href="#'+next+'">'+bkEsc(nm(next))+' · '+bkEsc(BOOKS[next].role)+' ›</a>' : '<a href="#TA">'+(bm ? '다음은 TA 교과서' : '처음 권 TA 로')+' ›</a>')+
    '</div>'+
    '<div class="foot">본 교재는 내부 교육용 자료입니다. 화면의 사례(홍길동님)와 숫자의 가정은 교육용이며, 보장 내용 · 지급 기준은 해당 상품의 약관과 보험회사의 심사 결과에 따릅니다.</div>'+
  '</div>';
}

document.addEventListener('click', function(e){
  var t = e.target.closest ? e.target.closest('[data-bktab],[data-bkgo]') : null;
  if(!t) return;
  if(t.dataset.bktab){
    e.preventDefault();
    var k = t.dataset.bktab;
    if(k==='HOME') location.hash = (BK_LAST && !BOOKS[BK_LAST]) ? BK_LAST : '';   /* 빈 주소면 교재가 첫 LEVEL 을 엽니다(route 가 정함 — 여기서 다시 세지 않기 · 5번) */
    else location.hash = k;
    return;
  }
  if(t.dataset.bkgo){
    var el = document.getElementById('bk-'+t.dataset.bkgo);
    if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
  }
});
window.addEventListener('hashchange', bkMark);
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', bkMountTabs); else bkMountTabs();

(function(){
  var css =
  '.bk-tabs{position:sticky;top:0;z-index:40;display:flex;gap:6px;overflow-x:auto;margin:-34px -44px 22px;padding:10px 44px;'+
    'background:rgba(255,255,255,.96);border-bottom:1px solid var(--line,#e5e8eb);-webkit-overflow-scrolling:touch;scrollbar-width:none}'+
  '.bk-tabs::-webkit-scrollbar{display:none}'+
  '.bk-tab{flex:none;display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:8px 14px;border-radius:12px;border:1px solid #e5e8eb;'+
    'background:#fff;color:#4e5968;font:inherit;cursor:pointer;text-align:left}'+
  '.bk-ico{font-style:normal}.bk-tab b{font-size:15px;font-weight:800;color:#191f28}.bk-tab span{font-size:13px;color:#6b7684}'+
  '.bk-tab.on{background:#191f28;border-color:#191f28}.bk-tab.on b{color:#fff}.bk-tab.on span{color:#d1d6db}'+
  '.bk-sub6{display:flex;gap:6px;overflow-x:auto;align-items:center;margin:-12px 0 18px;padding:2px 0 6px;scrollbar-width:none}'+
  '.bk-sub6::-webkit-scrollbar{display:none}.bk-sub6-k{flex:none;font-size:13px;font-weight:700;color:#6b7684;margin-right:2px}'+
  '.bk-sub6 a{flex:none;display:flex;gap:5px;align-items:baseline;padding:6px 11px;border-radius:999px;background:#f2f4f6;color:#4e5968;font-size:13px;text-decoration:none}'+
  '.bk-sub6 a b{font-size:14px;font-weight:800;color:#191f28}'+
  '.bk-sub6 a.on{background:#1b64da;color:#e8f3ff}.bk-sub6 a.on b{color:#fff}'+
  '.bk-hd{background:#fff;border:1px solid #e5e8eb;border-radius:16px;padding:22px 24px;margin-bottom:14px}'+
  '.bk-k{font-size:13px;font-weight:700;color:#1b64da}.bk-hd h2{font-size:26px;font-weight:800;color:#191f28;margin:4px 0 2px;letter-spacing:-.02em}'+
  '.bk-sub{font-size:16px;color:#4e5968;margin:0 0 10px}.bk-goal{font-size:14px;color:#333d4b;margin:0 0 12px}'+
  '.bk-goal b{display:inline-block;font-size:13px;color:#fff;background:#1b64da;border-radius:6px;padding:1px 7px;margin-right:6px}'+
  '.bk-flow{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.bk-flow i{font-style:normal;color:#b0b8c1;font-size:16px}'+
  '.bk-flow a{display:flex;flex-direction:column;padding:6px 11px;border-radius:10px;background:#f2f4f6;text-decoration:none}'+
  '.bk-flow a b{font-size:14px;color:#191f28}.bk-flow a span{font-size:13px;color:#6b7684}'+
  '.bk-flow a.on{background:#e8f3ff;box-shadow:inset 0 0 0 2px #1b64da}.bk-flow a.on b{color:#1b64da}'+
  '.bk-back{font-size:13px;color:#6b7684}'+
  '.bk-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}'+
  '.bk-chip{display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;border:1px solid #d1d6db;background:#fff;'+
    'font:inherit;font-size:14px;font-weight:600;color:#333d4b;cursor:pointer}'+
  '.bk-chip em{font-style:normal;font-size:13px;font-weight:800;color:#1b64da}'+
  '.bk-tip{font-size:13px;color:#6b7684;margin:0 0 14px}'+
  '.bk-pg{margin:0 0 16px;scroll-margin-top:84px;background:#fff;border:1px solid #e5e8eb;border-radius:14px;overflow:hidden}'+
  '.bk-pg img{display:block;width:100%;height:auto;aspect-ratio:1600/901;background:#eef1f4;cursor:zoom-in}'+
  '.bk-cap{display:flex;gap:10px;align-items:baseline;padding:9px 14px;font-size:14px;color:#333d4b;border-top:1px solid #f2f4f6}'+
  '.bk-cap em{font-style:normal;font-size:13px;font-weight:700;color:#6b7684;flex:none}'+
  '.bk-nav{display:flex;justify-content:space-between;gap:10px;margin:22px 0 8px}'+
  '.bk-nav a{padding:11px 16px;border-radius:12px;background:#191f28;color:#fff;text-decoration:none;font-size:15px;font-weight:700}'+
  '@media(max-width:900px){.bk-tabs{margin:-64px -16px 16px;padding:9px 12px 9px 62px}.bk-tab{padding:6px 11px}'+
    '.bk-tab b .bk-long{display:none}'+
    '.bk-hd{padding:16px}.bk-hd h2{font-size:22px}.bk-pg{border-radius:10px}.bk-pg{scroll-margin-top:72px}}'+
  '@media(max-width:520px){.bk-tab span,.bk-ico{display:none}.bk-tab{padding:9px 10px}.bk-tab b{font-size:14px}.bk-tabs{gap:5px}}'+
  '@media print{.bk-sub6,.bk-tabs,.bk-chips,.bk-tip,.bk-nav{display:none!important}.bk-pg{break-inside:avoid;border:0}}';
  var st = document.createElement('style'); st.id = 'bkCss'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
})();

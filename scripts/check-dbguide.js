/* 🧭 DB 영업 행동 가이드북 — 판 X920 (app/db-guide.html)
   사장님 말씀 2026-12-14 「(DB영업 세일즈 행동 가이드북 v2 PDF) 이거 내 버전으로 전체 제작해줘」

   ── 보는 것 (브라우저 안 띄움) ──
     [1] 앱에 달림 — 메뉴 표 · 언제 쓰는가(고객 만나기) · 옷 · 길 · 틀(iframe db-guide.html) · 배울 때 칩 · 정착 교과서 자료
     [2] 원본 뼈대가 다 섬 — 7단계 · 01~12장 · 부록 둘(3대 기본 · 용어 15)이 차례와 몸에 모두
     [3] 「📱 APEX 에서」 단추가 가리키는 화면이 메뉴 표(TABS)에 실제로 있다 · 파일 고리는 실제 파일
     [4] 남의 것을 옮기지 않음 — 남의 사업단 이름 · 전화번호 · 그림 파일(<img>) · 원본 사례 보험료 · QR 없음 (9번 · 1번 · 3번)
     [5] 지키는 말 — 광고 문자에 (광고) 와 수신거부 · 해지 권유 전 점검 · 대리서명 금지 · 「심사 결과에 따릅니다」 ·
         「3개월」 같은 기간 숫자는 약관 · 회사 기준으로 넘김(2번)
     [6] 서버 안 부름 · 저장 없음 · 인쇄에 숫자 폭 맞춤 글꼴(tnum) 없음 · 장마다 새 쪽
     [7] 🖼 삽화 요약판 (판 X926 · 「머지되면 다음거 해줘」 → 고르심 「삽화 요약판」 · app/db-guide-art.html) —
         가이드북에서 열림 · 열한 장 · 장마다 「가이드북 그 장」 이 실제 장 · 그림은 직접 그린 SVG(그림 파일 없음) ·
         남의 이름 · 번호 없음 · 기간 · 금액 숫자 없음 · 서버 0 · 저장 0 · tnum 없음 · A4 한 장씩
     [8] ✅ 고객 한 장 체크시트 (판 X922 · 「머지되면 그 다음것도 해줘」 · app/db-guide-sheet.html) —
         가이드북에서 열림 · 여덟 칸이 실제 장을 가리킴 · 이름은 이니셜 칸 · 병력은 적지 않는다고 밝힘 ·
         기간 · 금액 숫자 없음 · 서버 0 · 저장 0 · tnum 없음 · A4 한 장(210 × 297mm)
     [9] 📂 우리 CRM 자료 (판 X923 · 「아니 내 CRM에 있는 내용으로 자료를 보태라고」) —
         앱 파일 셋(apex-stage · ta-open · ta-msg)을 불러 씀 · 글을 베껴 두지 않음 · 명단(DG_CRM)의 글이 앱에 다 있나
         (앱에서 지우거나 이름을 바꾸면 여기서 운다) · 못 찾으면 못 찾았다고 · 이름 · 날짜는 ○ 빈 칸
     [10] 🔎 크게 · 또렷하게 (판 X924) — 화면 본문 글씨 16px 안팎 · 옅은 회색을 진하게 · 그림 글씨 12 이상 · 위 띠 제목 한 줄
     [11] 💌 카톡 카드 (판 X925) — 여섯 장 · 가이드북 실제 장 · 숫자 · 단정하는 말 없음 · 셋 이하 짧게 · 묻는 말로 끝 · 비우면 ○ · 서버 0 · 저장 0
     [13] 👤 고객 한 분을 따라가기 (판 X945) — 다리 dbgo* 한 곳 · 앱 저장 함수로만 · 이름 가림 · 「▶」 다음 연락 한 줄 · 단계 규칙 · 시뮬레이션 자
     [12] ▶ 그대로 따라하기 (판 X946) — 한 표(DG_GO) · TA 직후 → 관리 · 걸음마다 할 일 · 언제 · 왜 · 체크 · 실제 장 ·
          앱 단추는 실제 화면 · 카드 고리 · 앱 글 열쇠 · 숫자 · 단정 없음 · 걸음 번호만 기억 · 그리는 법은 db-guide-crm.js 한 곳 */
const fs = require('fs'), path = require('path');
const ROOT = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => { try { return fs.readFileSync(path.join(ROOT, p), 'utf8'); } catch (e) { return ''; } };
const PG = rd('app/db-guide.html'), IX = rd('app/index.html'), SD = rd('app/sinip-data.js');
/* 몸 — 머리 쪽지(<!-- … -->)와 <style> 은 빼고 잽니다. 쪽지는 「무엇을 안 옮겼는지」 를 적느라 그 낱말을 씁니다. */
const BODY = PG.replace(/<!--[\s\S]*?-->/g, '').replace(/<style>[\s\S]*?<\/style>/g, '');
const TEXT = BODY.replace(/<script>[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');

console.log('🧭 DB 영업 행동 가이드북 (판 X920)');
console.log('\n[1] 앱에 달림');
is(!!PG, 'app/db-guide.html 이 있다');
is(/\{id:'db_guide',tk:'고객',icon:'🧭',title:'DB 영업 행동 가이드북'/.test(IX), '메뉴 표(TABS)에 「🧭 DB 영업 행동 가이드북」');
is(/db_guide:'meet'/.test(IX) && /db_guide:1[,}]/.test(IX), '언제 쓰는가 = 고객 만나기 · 옷(T_SKIN)');
is(/else if\(tab==='db_guide'\)dyn\.innerHTML=renderDbGuidePage\(\);/.test(IX) && /function renderDbGuidePage\(\)/.test(IX) &&
   (/<iframe src="db-guide\.html"/.test(IX) || (/<iframe src="'\+dbgoSrc\(\)\+'"/.test(IX) && /return q\?\('db-guide-go\.html\?'\+q\):'db-guide\.html';/.test(IX))), '길 · 틀 — db-guide.html 을 띄움(화법 한 권과 같은 틀 · 판 X945 부터 고객을 골라 오면 따라하기로 바로)');
is(/\['db_guide','🧭','DB 영업 행동 가이드북'\]/.test(IX), '「배울 때」 칩에 섬');
is(/u:'db-guide\.html#c00'/.test(SD), '정착 4주 교과서 1주 자료에 섬');

console.log('\n[2] 원본 뼈대가 다 섬');
const CH = [['c00', '7단계'], ['c01', 'TA 직후'], ['c02', 'AP까지 연락'], ['c03', 'AP 첫 만남'], ['c04', '준비물·질문지'],
  ['c05', 'PC까지 중간관리'], ['c06', 'PC 한 장'], ['c07', '청약·이후'], ['c08', '소개'], ['c09', '월·목 관리'],
  ['c10', '고객 기록'], ['c11', '현장 문구'], ['c12', '준법'], ['c13', '3대 기본'], ['c14', '용어 15']];
const miss = CH.filter(([id]) => !new RegExp('<section class="ch[^"]*" id="' + id + '"').test(BODY));
is(!miss.length, '장 열다섯이 몸에 섬' + (miss.length ? ' — 빠짐: ' + miss.map(c => c[0] + ' ' + c[1]).join(', ') : ''));
const tocMiss = CH.filter(([id]) => id !== 'c14' && !BODY.includes('href="#' + id + '"'));
is(!tocMiss.length, '차례가 장마다 그 자리로 감' + (tocMiss.length ? ' — 빠짐: ' + tocMiss.map(c => c[0]).join(', ') : ''));
const steps = ['P', 'TA', 'AP', 'FF', 'PT', 'C', 'R'];
is(steps.every(s => new RegExp('>' + s + '</text>').test(BODY)), '7단계 그림에 P · TA · AP · FF · PT · C · R');
const terms = ['청약', '청약철회', '계약취소', '해지', '해약환급금', '미납', '실효', '부활(효력회복)', '고지의무', '배서', '수납', '고객등록', '계약자', '피보험자', '보험수익자'];
const c14 = (BODY.split('id="c14"')[1] || '');
const tMiss = terms.filter(t => !c14.includes('<td>' + t + '</td>'));
is(!tMiss.length, '용어 15개가 다 섬' + (tMiss.length ? ' — 빠짐: ' + tMiss.join(', ') : ''));
const msgs = (BODY.match(/class="msg[^"]*" data-copy/g) || []).length;
is(msgs >= 15, '📋 복사 문구 ' + msgs + '개 (15개 이상)');

console.log('\n[3] 「📱 APEX 에서」 가 가리키는 곳이 실제로 있다');
const ids = [...new Set((BODY.match(/goApp\('([a-z_0-9]+)'\)/g) || []).map(s => s.match(/'([^']+)'/)[1]))];
const noTab = ids.filter(id => !new RegExp("\\{id:'" + id + "',").test(IX));
is(ids.length >= 15 && !noTab.length, '앱 화면 ' + ids.length + '곳이 다 메뉴 표에 있음' + (noTab.length ? ' — 없음: ' + noTab.join(', ') : ''));
const files = [...new Set((BODY.match(/href="([a-z0-9\-]+\.html)[^"]*"/g) || []).map(s => s.match(/href="([^"#]+)/)[1]))];
const noFile = files.filter(f => !fs.existsSync(path.join(ROOT, 'app', f)));
is(!noFile.length, '파일 고리 ' + files.length + '개가 실제 파일' + (noFile.length ? ' — 없음: ' + noFile.join(', ') : ''));
const ext = (BODY.match(/<a [^>]*href="(https?:[^"]+)"/g) || []).map(s => s.match(/href="([^"]+)"/)[1]);
is(ext.every(u => /^https:\/\/www\.law\.go\.kr\//.test(u)), '바깥 고리는 국가법령정보센터 조문만 (' + ext.length + '개)');

console.log('\n[4] 남의 것을 옮기지 않음');
is(!/이룸|A\+에셋 이룸|IRUM/i.test(BODY), '원본 사업단 이름(이룸 · IRUM)이 몸에 없음');
is(!/01[016789][-. ]?\d{3,4}[-. ]?\d{4}/.test(TEXT), '휴대폰 번호가 없음 — 연락처는 ○ 칸');
is(!/<img\b/i.test(BODY) && !/url\(\s*['"]?(?!#)[^)]*\.(png|jpe?g|webp|gif)/i.test(PG), '그림 파일을 안 씀 — 그림은 이 파일 안 SVG');
is((BODY.match(/<svg\b/g) || []).length >= 12, '직접 그린 SVG 그림 ' + (BODY.match(/<svg\b/g) || []).length + '장 (12장 이상)');
is(!/537,?900|340,?623|3,?392/.test(BODY), '원본 사례 보험료(537,900 · 340,623 · 3,392) 없음');
is(!/QR|qr-mini|바로가기 QR/.test(BODY), 'QR · 쇼핑 고리 없음');

console.log('\n[5] 지키는 말');
const c09 = (BODY.split('id="c09"')[1] || '').split('id="c10"')[0];
is(/\(광고\)/.test(c09) && /수신거부/.test(c09.replace(/<[^>]+>/g, '')), '목요일 광고 문자에 (광고) 표시 · 수신거부');
is(/비교가 끝나기 전에 해지 · 전환을 권하지 않습니다/.test(BODY), 'PC — 비교 끝나기 전 해지 · 전환 권유 안 함');
is(/대리서명은 금지/.test(BODY), '부록 — 대리서명 금지');
is(/심사 결과에 따릅니다/.test(BODY) && /보험사 심사 결과에 따라/.test(BODY), '「심사 결과에 따릅니다」 (2번)');
const c13 = (BODY.split('id="c13"')[1] || '').split('id="c14"')[0].replace(/<[^>]+>/g, '');
is(!/\d+\s*개월/.test(c13) && /약관과 회사 기준/.test(c13), '취소 기간은 숫자로 못 박지 않고 약관 · 회사 기준으로 넘김');
is(/상위 3곳」 · 「최적」/.test(BODY.replace(/<[^>]+>/g, '')) && /선정 근거를 보여 드릴 수 있을 때만/.test(BODY), '「상위 3곳 · 최적」 은 근거 있을 때만');

console.log('\n[6] 서버 · 저장 · 인쇄');
is(!/fetch\(|XMLHttpRequest|supabase|sendBeacon/i.test(PG), '서버를 부르지 않음 (7번)');
is(!/localStorage|sessionStorage|indexedDB/.test(PG), '저장 없음 — 복사만');
is(!/tnum/.test(PG), '숫자 폭 맞춤 글꼴(tnum) 없음 (4-1번)');
is(/@page\{size:A4/.test(PG) && /\.ch\{break-before:page\}/.test(PG), 'A4 · 장마다 새 쪽');

console.log('\n[7] 🖼 삽화 요약판 (판 X926)');
const AR = rd('app/db-guide-art.html');
const ARB = AR.replace(/<!--[\s\S]*?-->/g, '').replace(/<style>[\s\S]*?<\/style>/g, '');
is(!!AR, 'app/db-guide-art.html 이 있다');
is(/<a class="btn" href="db-guide-art\.html"/.test(BODY), '가이드북 위 띠 「🖼 삽화판」 에서 열림');
const pages = (ARB.match(/\{no:'\d\d',t:'/g) || []).length;
is(pages === 11, '장 열한 개 (' + pages + ')');
const chs = (ARB.match(/,ch:'(c\d\d)'/g) || []).map(x => x.match(/c\d\d/)[0]);
const badCh = chs.filter(c => !new RegExp('<section class="ch[^"]*" id="' + c + '"').test(BODY));
is(chs.length === pages && !badCh.length, '장마다 「📖 가이드북 그 장」 이 실제 장' + (badCh.length ? ' — 없음: ' + badCh.join(', ') : ''));
const scs = (ARB.match(/,sc:'([a-z]+)'/g) || []).map(x => x.match(/'([a-z]+)'/)[1]);
const noSc = scs.filter(n => !new RegExp('\\b' + n + ':function\\(').test(ARB));
is(scs.length === pages && !noSc.length, '장마다 그림이 있다 — 직접 그리는 SVG' + (noSc.length ? ' — 없음: ' + noSc.join(', ') : ''));
is(!/<img\b/i.test(ARB) && !/\.(png|jpe?g|webp|gif)\b/i.test(ARB), '그림 파일을 안 씀');
is(!/이룸|IRUM/i.test(ARB) && !/01[016789][-. ]?\d{3,4}[-. ]?\d{4}/.test(ARB), '원본 사업단 이름 · 전화번호 없음');
const artText = (ARB.match(/var DG_ART=[\s\S]*?\n\];/) || [''])[0] + (ARB.match(/var THREE=[\s\S]*?\];/) || [''])[0] + (ARB.match(/var WORDS=[\s\S]*?\];/) || [''])[0];
is(artText.length > 2000 && !/\d+\s*(개월|일 이내|일 안|만\s*원|원\b|%|년 이내)/.test(artText), '장 글에 기간 · 금액 숫자 없음 (1 · 2번)');
is(/\(광고\)/.test(artText) && /수신거부/.test(artText) && /대리서명은 금지/.test(artText) && /심사 결과/.test(artText), '(광고) · 수신거부 · 대리서명 금지 · 심사 결과');
is(/약관과 회사 기준/.test(ARB) && !/3\s*개월/.test(ARB), '취소 기간은 약관 · 회사 기준으로 (숫자 안 박음)');
is(!/fetch\(|XMLHttpRequest|supabase|sendBeacon|localStorage|sessionStorage|indexedDB/i.test(AR) && !/tnum/.test(AR), '서버 0 · 저장 0 · tnum 없음');
is(/@page\{size:A4/.test(AR) && /break-after:page/.test(AR), 'A4 · 한 장씩');

console.log('\n[8] ✅ 고객 한 장 체크시트 (판 X922)');
const SH = rd('app/db-guide-sheet.html');
const SHB = SH.replace(/<!--[\s\S]*?-->/g, '').replace(/<style>[\s\S]*?<\/style>/g, '');
is(!!SH, 'app/db-guide-sheet.html 이 있다');
is(/<a class="btn" href="db-guide-sheet\.html"/.test(BODY), '가이드북 위 띠 「✅ 체크시트」 에서 열림');
const sch = (SHB.match(/\{no:'\d\d',t:'[^']+',ch:'(c\d\d)'/g) || []).map(x => x.match(/c\d\d/)[0]);
const badSc = sch.filter(c => !new RegExp('<section class="ch[^"]*" id="' + c + '"').test(BODY));
is(sch.length === 8 && !badSc.length, '여덟 칸이 가이드북 실제 장을 가리킴 (' + sch.length + ')' + (badSc.length ? ' — 없음: ' + badSc.join(', ') : ''));
const items = (SHB.match(/var DS_SHEET=[\s\S]*?\n\];/) || [''])[0];
is((items.match(/it:\[/g) || []).length === 8 && !/\d+\s*(개월|일 이내|일 안|만\s*원|원\b|%)/.test(items), '칸 글에 기간 · 금액 숫자 없음 (1 · 2번)');
is(/고객\(이니셜\)/.test(SHB) && !/고객 성함|<b>성명/.test(SHB), '이름은 이니셜 칸 (3번)');
is(/병력\)는 이 종이에 적지 않습니다/.test(SHB) && /심사 결과에 따릅니다/.test(SHB), '병력은 적지 않음 · 「심사 결과에 따릅니다」');
const SHN = SH.replace(/<!--[\s\S]*?-->/g, '');
is(!/fetch\(|XMLHttpRequest|supabase|sendBeacon|localStorage|sessionStorage|indexedDB/i.test(SHN) && !/tnum/.test(SHN) && !/<img\b/i.test(SHB), '서버 0 · 저장 0 · tnum · 그림 파일 없음');
is(/@page\{size:A4/.test(SH) && /\.sheet\{[^}]*width:210mm;height:297mm/.test(SH), 'A4 한 장 (210 × 297mm)');

console.log('\n[9] 📂 우리 CRM 자료 — 앱 글을 그대로 불러 보태나 (판 X923)');
const vm = require('vm');
const SRC = ['apex-stage.js', 'ta-open.js', 'ta-msg.js'];
const noSrc = SRC.filter(f => !new RegExp('<script src="\\.\\./' + f.replace('.', '\\.') + '"></script>').test(PG) || !fs.existsSync(path.join(ROOT, f)));
is(!noSrc.length, '앱 자료 파일 셋을 그대로 불러옴 — ' + SRC.join(' · ') + (noSrc.length ? ' — 빠짐: ' + noSrc.join(', ') : ''));
is(!/var (TOUCH|MSG|APPT|SAY|PDEL|STAGE)\s*=\s*[\[{]/.test(BODY) && !/[ㄱ-힣]{2,}[^\n]{0,40}\{소개줄\}/.test(BODY), '앱 글을 이 쪽에 베껴 두지 않음 — 한 곳만 (5번)');
const crmM = BODY.match(/var DG_CRM=(\{[\s\S]*?\n\});/);
let DG = null; try { DG = crmM && vm.runInNewContext('(' + crmM[1] + ')'); } catch (e) { }
is(!!DG && Object.keys(DG).length >= 8, '장마다 붙일 CRM 자료 명단 (DG_CRM · ' + (DG ? Object.keys(DG).length : 0) + '장)');
const boxes = (BODY.match(/<div class="crm" data-crm="(c\d\d)"><\/div>/g) || []).map(x => x.match(/c\d\d/)[0]);
const noBox = DG ? Object.keys(DG).filter(k => !boxes.includes(k)) : ['?'];
const badBox = boxes.filter(k => !new RegExp('<section class="ch[^"]*" id="' + k + '"').test(BODY) || !BODY.split('id="' + k + '"')[1].split('<section')[0].includes('data-crm="' + k + '"'));
is(boxes.length >= 8 && !noBox.length && !badBox.length, '자리는 그 장 안에 섬 (' + boxes.length + '곳)' + (noBox.length ? ' — 자리 없음: ' + noBox.join(', ') : '') + (badBox.length ? ' — 엉뚱한 장: ' + badBox.join(', ') : ''));
const win = {}; win.window = win; win.self = win; win.console = { log() { }, warn() { }, error() { } };
const ctx = vm.createContext(win);
SRC.forEach(f => { try { vm.runInContext(rd(f), ctx, { filename: f }); } catch (e) { } });
const S = win.APEX_STAGE, M = win.TA_MSG;
const lost = [];
if (DG && S && M) Object.keys(DG).forEach(c => DG[c].forEach(it => {
  const [k, a, b] = it; let ok = false;
  try {
    if (k === 'stage') { const m = S.of(a); ok = !!(m && m.aim); }
    else if (k === 'appt') ok = (S.appt || []).some(x => x.k === a && x.text);
    else if (k === 'msg') ok = (M.MSG || []).some(x => x.k === a) && !!M.textFor(a, {}, 'kakao');
    else if (k === 'touch') ok = ((S.touch || {})[a] || []).some(x => x.k === b);
    else if (k === 'say') ok = !!(S.say && S.say[a] && S.say[a].say);
    else if (k === 'pdel') ok = (S.pdel || []).length > 0;
  } catch (e) { }
  if (!ok) lost.push(c + ':' + it.join('/'));
}));
is(!!S && !!M && !lost.length, '명단의 글이 앱에 다 있다 — 앱에서 지우거나 이름을 바꾸면 여기서 운다' + (!S || !M ? ' — 앱 자료를 못 읽음' : '') + (lost.length ? ' — 없음: ' + lost.join(', ') : ''));
const CJ = rd('app/db-guide-crm.js');   // CRM 글을 그리는 한 곳 — 가이드북 · 따라하기가 같이 씀 (판 X946)
is(/<script src="db-guide-crm\.js"><\/script>/.test(PG) && /window\.DGCRM=/.test(CJ) && !/var R=\{/.test(BODY), '그리는 법은 db-guide-crm.js 한 곳 — 가이드북에 두 벌 없음 (5번)');
is(/못 찾았어요 — 지어내지 않습니다/.test(CJ) && /앱 자료 파일을 못 읽었어요/.test(BODY), '못 찾으면 못 찾았다고 적음 — 지어내지 않음 (1번)');
is(/'일시':'○월 ○일\(○\) ○시'/.test(CJ) && CJ.includes("/\\[고객\\]/g,'○○○'") && !/홍길동|김○○/.test((CJ.match(/var PH=\{[^}]*\}/) || [''])[0]), '이름 · 날짜는 빈 칸(○)으로 — 지어 넣지 않음 (1 · 3번)');
is(!/\.ch\b[^{]*\{[^}]*\}/.test((PG.match(/\.crm[^{]*\{[^}]*\}/g) || []).join('')) && /class="kd"/.test(CJ) && !/<span class="ch">/.test(CJ), 'CRM 칸 이름표가 장 나눔(.ch)과 안 겹침 — 인쇄가 쪽마다 안 끊김');

console.log('\n[10] 🔎 크게 · 또렷하게 (판 X924 · 「가독성이 떨어져서 조금 더 잘 보이게 해줘」)');
const CSS = ((PG.match(/<style>([\s\S]*?)<\/style>/) || ['', ''])[1]).replace(/\/\*[\s\S]*?\*\//g, '');
const SCR = (() => { let o = '', i = 0; while (i < CSS.length) { const k = CSS.indexOf('@media print{', i); if (k < 0) { o += CSS.slice(i); break; } o += CSS.slice(i, k); let d = 0, j = CSS.indexOf('{', k); for (; j < CSS.length; j++) { if (CSS[j] === '{') d++; else if (CSS[j] === '}') { d--; if (!d) break; } } i = j + 1; } return o; })();
const lastPx = sel => { const re = new RegExp('(?:^|[}\\s,])' + sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\{[^}]*?font-size:([0-9.]+)px', 'g'); let m, v = null; while ((m = re.exec(SCR))) v = +m[1]; return v; };
const NEED = [['.lead', 17], ['.do li', 16], ['.msg', 16], ['.box', 16], ['.tb', 15.5], ['.ck label', 16], ['.crm summary', 16], ['.crm .bd .tx', 16], ['.crm .aim', 16], ['.crm .bd', 15.5]];
const small = NEED.filter(([k, n]) => !(lastPx(k) >= n)).map(([k, n]) => k + '=' + lastPx(k) + '(≥' + n + ')');
is(!small.length, '화면 본문 글씨 — 설명 · 할 일 · 문구 · 상자 · 표 · CRM 칸이 16px 안팎 이상' + (small.length ? ' — 작음: ' + small.join(', ') : ''));
is(/:root\{--sub:#4E5968\}/.test(SCR), '옅은 회색 글씨를 진하게 (--sub #4E5968)');
const svgFs = (BODY.match(/<svg[\s\S]*?<\/svg>/g) || []).join('').match(/font-size="([0-9.]+)"/g) || [];
const tiny = svgFs.map(x => +x.match(/[0-9.]+/)[0]).filter(v => v < 12);   // 폰 화면 속 「퍼미션 87 홍길동」(12) 은 그림 속 폰 글씨라 12 까지
is(svgFs.length > 50 && !tiny.length, '그림 안 글씨도 12 이상 — 대부분 13.5 이상 (' + svgFs.length + '곳' + (tiny.length ? ' — 작음 ' + tiny.length + '곳' : '') + ')');
is(/\.bar b\{[^}]*white-space:nowrap/.test(SCR) && /\.bar\{overflow-x:auto/.test(SCR), '위 띠 제목이 한 글자씩 세로로 쌓이지 않음');

console.log('\n[11] 💌 고객에게 보내는 카톡 카드 (판 X925 · 「머지되면 그 다음것도 해줘」)');
const CD = rd('app/db-guide-cards.html');
const CDN = CD.replace(/<!--[\s\S]*?-->/g, '');
const CDB = CDN.replace(/<style>[\s\S]*?<\/style>/g, '');
is(!!CD && /<a class="btn" href="db-guide-cards\.html"/.test(BODY), 'app/db-guide-cards.html 이 있고 가이드북 위 띠 「💌 카톡 카드」 에서 열림');
const cdM = CDB.match(/var DC_CARD=(\[[\s\S]*?\n\]);/);
let DC = null; try { DC = cdM && vm.runInNewContext('(' + cdM[1] + ')'); } catch (e) { }
const cdBad = DC ? DC.filter(d => !new RegExp('<section class="ch[^"]*" id="' + d.ch + '"').test(BODY)).map(d => d.k) : ['?'];
is(!!DC && DC.length === 6 && !cdBad.length, '카드 여섯 장 · 장마다 가이드북 실제 장을 가리킴' + (cdBad.length ? ' — 없음: ' + cdBad.join(', ') : ''));
const cdTxt = cdM ? cdM[1] : '';
is(cdTxt.length > 1500 && !/\d+\s*(개월|일 이내|일 안|만\s*원|원\b|%|년)/.test(cdTxt) && !/비과세|확정|무조건|100\s*%/.test(cdTxt), '카드 글에 보험료 · 기간 · 금액 숫자 · 단정하는 말 없음 (1 · 2번)');
is(DC && DC.every(d => d.pts.length <= 3 && d.pts.every(p => p.length <= 24) && /\?$/.test(d.ask)), '답을 다 주지 않음 — 「만나서 같이 볼 것」 셋 이하 · 짧게 · 묻는 말로 끝남');
is(/\|\|'○○○ 님'/.test(CDB) && /\|\|'○월 ○일\(○\) ○시'/.test(CDB) && /\|\|'○○'/.test(CDB) && !/value=["'][^"']+["']/.test(CDB.replace(/a\.value=x/, '')), '이름 · 날짜는 비우면 ○ 칸 — 지어 넣지 않음 (1 · 3번)');
is(/심사 결과에 따릅니다/.test(CDB) && /\(광고\)/.test(CDB) && /수신거부/.test(CDB), '「심사 결과에 따릅니다」 · (광고) · 수신거부 안내');
is(!/fetch\(|XMLHttpRequest|supabase|sendBeacon|localStorage|sessionStorage|indexedDB/i.test(CDN) && !/tnum/.test(CDN) && !/<img\b/i.test(CDB) && !/\.(png|jpe?g|webp|gif)['"]/i.test(CDB.replace(/'\.png'/, '')), '서버 0 · 저장 0 · tnum · 그림 파일 없음 — 그림은 직접 그린 SVG');
is(!/이룸|IRUM/i.test(CDB) && !/01[016789][-. ]?\d{3,4}[-. ]?\d{4}/.test(CDB), '남의 사업단 이름 · 전화번호 없음');
[['app/db-guide.html', PG], ['app/db-guide-art.html', AR], ['app/db-guide-sheet.html', SH], ['app/db-guide-cards.html', CD]].forEach(([f, t]) => is(/<html data-theme="light"/.test(t) && /print-color-adjust:exact/.test(t), f + ' — 밝은 테마 못 박음 · 인쇄 색 그대로 (check-lightmode · check-printall 와 같은 줄)'));

console.log('\n[12] ▶ 그대로 따라하기 (판 X946 · 「이거를 그대로 따라만가면 할수 있도록 만들어줘」)');
const GO = rd('app/db-guide-go.html');
const GON = GO.replace(/<!--[\s\S]*?-->/g, '');
const GOB = GON.replace(/<style>[\s\S]*?<\/style>/g, '');
is(!!GO && /<a class="btn go" href="db-guide-go\.html"/.test(BODY) && /<a class="gobig" href="db-guide-go\.html"/.test(BODY), 'app/db-guide-go.html 이 있고 가이드북 위 띠 · 표지 큰 단추에서 열림');
const goSrc = ['../apex-stage.js', '../ta-open.js', '../ta-msg.js', 'db-guide-crm.js'].filter(f => !GOB.includes('<script src="' + f + '"></script>'));
is(!goSrc.length && !/var R=\{|function tx\(|var PH=/.test(GOB), '앱 글 · 그리는 법은 가이드북과 같은 파일을 씀 — 두 벌 없음 (5번)' + (goSrc.length ? ' — 빠짐: ' + goSrc.join(', ') : ''));
const goM = GOB.match(/var DG_GO=(\[[\s\S]*?\n\]);/);
let GOD = null; try { GOD = goM && vm.runInNewContext('(' + goM[1] + ')'); } catch (e) { }
is(!!GOD && GOD.length >= 15, '걸음이 한 표(DG_GO)에 · ' + (GOD ? GOD.length : 0) + '걸음');
const goSt = GOD ? [...new Set(GOD.map(g => g.st))] : [];
is(goSt[0] === 'TA 전화' && goSt[1] === 'TA 직후' && goSt[goSt.length - 1] === '관리' && goSt.length >= 8, '첫 통화(TA 전화)에서 시작해 관리까지 이어짐 — 판 X945 (' + goSt.join(' → ') + ')');
const goBad = GOD ? GOD.filter(g => !(g.t && g.when && g.why && g.do && g.do.length && new RegExp('<section class="ch[^"]*" id="' + g.ch + '"').test(BODY))).map(g => g.t || '?') : ['?'];
is(!goBad.length, '걸음마다 할 일 · 언제 · 왜 · 체크 · 가이드북 실제 장' + (goBad.length ? ' — 빠짐: ' + goBad.join(', ') : ''));
const goApps = GOD ? [...new Set([].concat(...GOD.map(g => (g.app || []).map(a => a[0]))))] : [];
const goNoTab = goApps.filter(id => !new RegExp("\\{id:'" + id + "',").test(IX));
is(goApps.length >= 10 && !goNoTab.length, '「앱에서 바로」 단추가 메뉴 표(TABS)에 실제로 있는 화면 (' + goApps.length + '가지)' + (goNoTab.length ? ' — 없음: ' + goNoTab.join(', ') : ''));
const goCards = GOD ? GOD.filter(g => g.card).map(g => g.card) : [];
const goNoCard = goCards.filter(k => !(DC || []).some(d => d.k === k));
is(goCards.length >= 4 && !goNoCard.length && /id="card-'\+d\.k\+'"/.test(CDB), '💌 카드 고리가 실제 카드로 감' + (goNoCard.length ? ' — 없음: ' + goNoCard.join(', ') : ''));
const goLost = [];
if (GOD && S && M) GOD.forEach(g => (g.crm || []).forEach(it => {
  const [k, a, b] = it; let ok = false;
  try {
    if (k === 'stage') { const m = S.of(a); ok = !!(m && m.aim); }
    else if (k === 'appt') ok = (S.appt || []).some(x => x.k === a && x.text);
    else if (k === 'msg') ok = (M.MSG || []).some(x => x.k === a) && !!M.textFor(a, {}, 'kakao');
    else if (k === 'touch') ok = ((S.touch || {})[a] || []).some(x => x.k === b);
    else if (k === 'say') ok = !!(S.say && S.say[a] && S.say[a].say);
    else if (k === 'pdel') ok = (S.pdel || []).length > 0;
  } catch (e) { }
  if (!ok) goLost.push(g.t + ':' + it.join('/'));
}));
is(!!S && !!M && !goLost.length, '보낼 것 · 말할 것 열쇠가 앱 글에 다 있다' + (goLost.length ? ' — 없음: ' + goLost.join(', ') : ''));
const goTxt = goM ? goM[1] : '';
is(goTxt.length > 4000 && !/\d+\s*(개월|일 이내|일 안|일\s*(전|뒤|후|간격)|만\s*원|원\b|%|년 이내|부\b)/.test(goTxt) && !/비과세|무조건 됩|100\s*%/.test(goTxt.replace(/「무조건 됩니다」 라고 말하지 않습니다/, '')), '걸음 글에 기간 · 금액 · 수량 숫자 · 단정하는 말 없음 (1 · 2번)');
is(/대리서명은 금지/.test(goTxt) && /심사 결과에 따릅니다/.test(goTxt) && /\(광고\)/.test(goTxt) && /수신거부/.test(goTxt) && /알릴 의무는 청약 때 고객 본인이/.test(goTxt), '대리서명 금지 · 심사 결과 · (광고) · 수신거부 · 알릴 의무는 고객 본인');
const goSet = (GOB.match(/localStorage\.setItem\(([^)]*)\)/g) || []);
/* 판 X945 — 고객을 고르면 고객 번호 열쇠별 {i: 걸음, d: {걸음: 날}} 만 (이름 안 담음). 넣는 자리는 둘 — 걸음 번호 · 고객별 */
is(goSet.length === 2 && /localStorage\.setItem\(DG_CLI_KEY,JSON\.stringify\(A\)\)/.test(GOB) && /var DG_CLI_KEY='apex_dbgo_cli_v1'/.test(GOB) && /A\[ckey\(\)\]=o/.test(GOB) && !/\bo\.(?!i\b|d\b)\w+\s*=/.test(GOB) && /return o\|\|\{i:-1,d:\{\}\}/.test(GOB), '고객별 걸음은 고객 번호 열쇠에 {i · d} 만 — 다른 칸(이름 등)을 안 넣음 (3번)');
is(/localStorage\.setItem\(DG_GO_KEY,String\(cur\)\)/.test(GOB) && !/<input[^>]*type="(text|tel|search)"|<textarea[^>]*name=/.test(GOB) && !/fetch\(|XMLHttpRequest|supabase|sendBeacon|sessionStorage|indexedDB/i.test(GON) && !/tnum/.test(GON), '기억하는 것은 걸음 번호 하나 — 이름 · 번호를 받지도 담지도 않음 · 서버 0 · tnum 없음 (3 · 7번)');
is(/<html data-theme="light"/.test(GO) && /print-color-adjust:exact/.test(GO), '밝은 테마 못 박음 · 인쇄 색 그대로');

console.log('\n[13] 👤 고객 한 분을 따라가기 (판 X945 · 「영업프로세스 따라할수 있도록해봐 · 한번 시뮬레이션 해봐」)');
/* 다리(dbgo*)는 index.html 한 곳 · 안쪽 화면은 그것만 부름 · 저장은 앱의 넷(cmTouchAdd · hdbTo · cusNx 시트 · cshOpen)만 */
const BRm = IX.match(/\/\* ══ ▶ <b>고객 한 분을 가이드북대로<\/b>[\s\S]*?\nfunction dbgoMine\([^\n]*\n/);
const BR = BRm ? BRm[0] : '';
const brFn = ['dbgoSrc', 'dbgoOpen', 'dbgoWho', 'dbgoList', 'dbgoRec', 'dbgoStage', 'dbgoNxPut', 'dbgoNext', 'dbgoCall', 'dbgoCus', 'dbgoMine'];
const brMiss = brFn.filter(f => (IX.match(new RegExp('\\nfunction ' + f + '\\(', 'g')) || []).length !== 1 || !BR.includes('function ' + f + '('));
is(!!BR && !brMiss.length, '앱 쪽 다리 ' + brFn.length + '개가 한 자리에 하나씩' + (brMiss.length ? ' — 없음/둘: ' + brMiss.join(', ') : ''));
/* ★ 2026-12-24 — olToMine 은 칸이 하나 늘었습니다 (olToMine(dbid,1) — 「창은 바꾸지 말라」).
   예전엔 괄호까지 못 박아 두어(olToMine\(dbid\)) 앨이 아니라 자가 울었습니다 (8번 ★).
   지키려던 것은 <b>앱 함수로만 저장한다</b>입니다 — 칸 수가 아니라 그 함수를 부르는가를 재고,
   서버를 직접 부르는 .from( · .insert( · .update( 가 없는가를 그대로 재니다. */
is(/cmTouchAdd\(cid,note,how/.test(BR) && /hdbTo\(dbid,to\)/.test(BR) && /cusNxAsk\(cid,''/.test(BR) && /cshOpen\(cid\|\|''/.test(BR) && /olToMine\(dbid\b/.test(BR) && !/\.from\(|\.insert\(|\.update\(/.test(BR), '저장은 앱 함수(접촉 기록 · 단계 · 다음엔 언제 · 결과 창 · 내 고객으로)로만 — 서버를 직접 안 부름 (5번)');
is(/if\(cid\)nm=cmName\(/.test(BR) && /else if\(r\)nm=osMaskName\(r\.name/.test(BR), '이름 — 내 고객은 고객 명단과 같은 cmName · 아직 배정 줄이면 osMaskName 으로 가림 (3번)');
is(/\/\^▶ \/\.test\(L\[i\]\.what/.test(BR) && /L\[k\]\.due=due; L\[k\]\.what=what/.test(BR) && /\(X\.put\|\|cusNxPut\)\(id,d,/.test(IX) && /CUS_NX\.n=0; CUS_NX\.put=null;/.test(IX), '다음 연락 — 「▶ 」 한 줄만 옮김 · 고객이 적은 할 일은 안 건드림 · 다른 자리에서 연 시트는 예전 저장 그대로');
is(/<iframe src="'\+dbgoSrc\(\)\+'"/.test(IX) && !/onclick="dbgoOpen\(\\''\+ids\+'\\',\\'\\'\)">▶ 이 분 가이드북대로 따라하기/.test(IX) && /if\(dbid\)h\+='<button[^\n]*dbgoOpen\([^\n]*가이드북대로 따라하기 — 첫 통화부터/.test(IX), '들어가는 길 — 예전 고객 창 연락 탭 · 배정 줄 창 「▶ 따라하기」 → 그 분으로 바로');
is(/data-dbgo="1"[^\n]*onclick="dbgoOpen\(\\'\\',\\''\+osEsc\(r\.id\)\+'\\'\)">▶ 가이드북대로 따라하기 — 첫 통화부터/.test(IX), '배정 DB 고객 창(cusDbHtml · 아직 내 고객이 아닌 분)에도 「▶ 첫 통화부터」 — 영업이 시작되는 자리');
const CV2 = rd('app/cus-v2.js');
is(/var go1 = [^\n]*data-dbgo="1" onclick="dbgoOpen\(\\'' \+ Q\(c\.id\) \+ '\\',\\'\\'\)">[^\n]*이 분 가이드북대로 따라하기/.test(CV2) && /'<div class="list">' \+ go1 \+ LOGLI/.test(CV2) && !/rec1[^\n]*\n[^\n]*\n[^\n]*\n[^\n]*\n[^\n]*dbgoOpen/.test(CV2), '새 고객 창(cus-v2.js) — 「▶ 이 분 가이드북대로 따라하기」 는 「📂 더 보기」 맨 위(첫 화면 눈금 check-onepage 를 안 늘림) · 첫 화면 기록 한 칸 · 예전 기록 칸에는 없음');
const goP = (GOB.match(/\bP\.(\w+)\(/g) || []).map(x => x.slice(2, -1));
const goPbad = [...new Set(goP)].filter(f => !brFn.includes(f));
is(goP.length >= 8 && !goPbad.length && !/parent\.(?!go\b|dbgoWho\b|dbgo)\w+/.test(GOB.replace(/window\.parent!==window|window\.parent&&/g, '')), '안쪽 화면은 앱 속을 dbgo* 로만 부름' + (goPbad.length ? ' — 딴 것: ' + goPbad.join(', ') : ''));
const ORD = (S && S.order) || [];
const HOW = ((IX.match(/var CC_HOW=(\[[^\]]*\])/) || [])[1] || '[]');
const HOWS = vm.runInNewContext(HOW);
const recBad = GOD ? GOD.filter(g => g.rec && !(HOWS.includes(g.rec[0]) && g.rec[1])).map(g => g.t) : ['?'];
const toBad = GOD ? GOD.filter(g => (g.to && !ORD.includes(g.to)) || (g.ask && !ORD.includes(g.ask[0]))).map(g => g.t) : ['?'];
is(GOD && GOD.filter(g => g.rec).length >= 12 && !recBad.length, '기록하는 걸음 ' + (GOD ? GOD.filter(g => g.rec).length : 0) + '개 — 방법이 앱의 넷(' + HOWS.join('·') + ') 중 하나' + (recBad.length ? ' — 아님: ' + recBad.join(', ') : ''));
is(!toBad.length && GOD.some(g => g.to === 'AP') && GOD.some(g => g.to === 'PC') && GOD.some(g => g.to === '증권전달') && GOD.some(g => g.ask && g.ask[0] === '계약완료') && !GOD.some(g => g.to === '계약완료' || g.to === '소개완료'), '단계 — AP · PC · 증권전달은 「했어요」 로 · 계약완료 · 소개완료는 확인 단추로만(저절로 안 바뀜)' + (toBad.length ? ' — 없는 단계: ' + toBad.join(', ') : ''));
is(GOD && GOD.some(g => g.call) && GOD.some(g => g.mine) && GOD.filter(g => g.nx).length >= 8, '첫 통화 결과 적기 · 내 고객으로 · 다음 연락일 여쭙는 걸음 ' + (GOD ? GOD.filter(g => g.nx).length : 0) + '개');
is(/function plan\(i\)/.test(GOB) && /var A=plan\(i\)/.test(GOB) && /A\.forEach\(function\(a\)\{\s*if\(a\[0\]==='rec'\)/.test(GOB) && /if\(o\.d\[i\]\)A\.push\(\['done'/.test(GOB) && /function ahead\(to\)/.test(GOB), '「했어요」 는 미리 보여 준 것(plan)만 함 · 한 번 남긴 걸음은 다시 안 남김 · 단계는 앞으로만');
is(/scripts\/check-dbgosim\.js/.test(GO) && fs.existsSync('scripts/check-dbgosim.js'), '시뮬레이션 자(check-dbgosim.js)가 있음');

console.log(bad ? '\n✗ ' + bad + '곳 어긋남' : '\n✓ 모두 맞음');
process.exit(bad ? 1 : 0);

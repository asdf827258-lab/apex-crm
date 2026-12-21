/* 🎨 배너 · 카드뉴스 만들기 한 화면 + 📱 3W 인스타 스토리 배너 (판 X1095)
   사장님 말씀 2026-12-21 —
     「1. 온탑로고 밑으로 2. 에이플 로고는 100주와 정렬 맞게 3. 사진 위치는 조금 위로
      4. 3W100주 > 을유1945 · 온탑사업단 직할지점, TFA > G마켓 미디움 · 오지훈 > G마켓 산스 볼드 ·
         congratulations > 에스코어 드림 3」
     「3W 배너 CRM에 제작하는 것 있어, 배너는 그렇게 만들 수 있도록 하고, 팔짱끼는게 계속 짤리거든, 그 부분 해결해줘,
      … CRM에 배너만들기 고, 카드뉴스 만드는거랑 한 화면에서 선택해서 할 수 있도록」
   견본 사진은 여기서 그립니다 (실제 얼굴 없음).
     [1] 한 화면 — MK_KINDS 세 갈래(인스타 스토리 · 금박 세로 · 카드뉴스) · 기본은 인스타 스토리 ·
         카드뉴스는 정책·상품 뉴스와 같은 renderTodayCard · #cnHost (두 벌 없음) · 금박 배너는 그대로 banner.html
     [2] CRM 안에서 열면(?embed=1&s=B&f=story) B 디자인 · 스토리로 바로 선다
     [3] 글꼴 — 3W·주수 을유1945 · 소속·직함 G마켓 Medium · 성함 G마켓 Bold · CONGRATULATIONS 에스코어 드림 3 (받아져 쓸 수 있다)
     [4] 자리 — ON TOP 로고는 스토리 윗줄(프로필) 아래 · 에이플 마크는 주수 줄 높이에서 셈 · 사진은 예전(1040)보다 위
     [5] ★★ 팔짱 — 손(살빛 덩어리) 아래 끝이 화면 바닥 띠 위에 선다 · 베이지 바지를 손으로 잘못 잡지 않는다 ·
         손이 안 보이는 사진(주머니 손)은 얼굴 크기로만
     [6] 👥 여러 명 — 머리글 있는 명단 · 없는 명단 · 맥(NFD) 파일 이름 짝 · 사진 없는 분은 까닭을 적고 건너뜀(지어내지 않음)
     [7] ★★ 사진이 서버로 안 나간다 — 그리는 동안 POST 0 · 바깥은 글꼴만
   ⚠ 되돌려 본 것: 손 맞춤(pwArm)을 빼면 [5] · 큰 덩어리 거르기(face.n*1.3)를 빼면 [5] ·
     글꼴을 예전(Cinzel·Noto)으로 돌리면 [3] 이 빨간불입니다. */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.cwd(), PORT = 9283;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const sec = (t) => console.log('\n' + t);
const MT = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json; charset=utf-8',
             '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp' };
const srv = http.createServer((q, s) => {
  const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); s.end(''); return; }
    s.writeHead(200, { 'Content-Type': MT[path.extname(p)] || 'application/octet-stream' }); s.end(d); });
});

/* 견본 사람 — 배경 없는 PNG: 머리카락 · 얼굴 · 목 · 정장 · 두 손(팔짱 자리) · 베이지 바지(살빛과 비슷 — 손으로 잡으면 안 됨) */
const PERSON = ({ hands, trousers }) => {
  const c = document.createElement('canvas'); c.width = 600; c.height = 1400;
  const x = c.getContext('2d'), skin = 'rgb(236,206,190)';
  if (trousers) { x.fillStyle = 'rgb(215,180,150)'; x.fillRect(160, 980, 280, 420); }
  x.fillStyle = '#22202a'; x.beginPath(); x.moveTo(60, 1000); x.quadraticCurveTo(90, 380, 300, 330); x.quadraticCurveTo(510, 380, 540, 1000); x.closePath(); x.fill();
  x.fillStyle = skin; x.fillRect(260, 280, 80, 70);
  x.fillStyle = '#3b2a22'; x.beginPath(); x.ellipse(300, 170, 125, 140, 0, 0, Math.PI*2); x.fill();
  x.fillStyle = skin; x.beginPath(); x.ellipse(300, 200, 95, 120, 0, 0, Math.PI*2); x.fill();
  if (hands) { x.fillStyle = skin; x.beginPath(); x.ellipse(230, 770, 55, 35, 0, 0, Math.PI*2); x.ellipse(372, 770, 55, 35, 0, 0, Math.PI*2); x.fill(); }
  return c.toDataURL('image/png');
};

(async () => {
  await new Promise(r => srv.listen(PORT, r));
  const IX = fs.readFileSync(path.join(ROOT, 'app/index.html'), 'utf8');
  const AW = fs.readFileSync(path.join(ROOT, 'app/시상카드/index.html'), 'utf8');

  sec('[1] 🎨 한 화면 — 배너 · 카드뉴스');
  const rf = (IX.match(/function renderBanner3wPage\(\)\{[\s\S]*?\n\}/) || [''])[0];
  const kinds = (IX.match(/var MK_KINDS=\[([\s\S]*?)\];/) || ['', ''])[1];
  is(/k:'story'/.test(kinds) && /k:'gold'/.test(kinds) && /k:'card'/.test(kinds), 'MK_KINDS 한 곳에 세 갈래 — 인스타 스토리 · 금박 세로 · 카드뉴스');
  is(/return MK_KINDS\.some\(.*?\)\?k:'story';/.test(IX), '처음 열면 인스타 스토리 배너(새 시안)가 기본');
  is(/시상카드\/index\.html\?embed=1&amp;s=B&amp;f=story/.test(rf), '인스타 스토리 갈래 = 시상카드/index.html 을 B · 스토리로');
  is(/<iframe src=\\?"banner\.html\\?"/.test(rf) && /allow=\\?"web-share\\?"/.test(rf), '금박 세로 갈래 = banner.html 그대로 · allow="web-share"');
  is(/id="cnHost"[^']*'\+renderTodayCard\(\)/.test(rf), '카드뉴스 갈래 = 정책·상품 뉴스와 같은 renderTodayCard · #cnHost (두 벌 없음)');
  is(/var BODY=\{/.test(rf) && !/k==='story'\?/.test(rf), '갈래마다 몸은 객체 하나 — 삼항 사슬 없음 (5번)');
  is((IX.match(/function renderTodayCard\(/g) || []).length === 1, 'renderTodayCard 는 한 벌');

  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1200, height: 900 } });
  const errs = [], reqs = [];
  pg.on('pageerror', e => errs.push(e.message));
  pg.on('request', r => reqs.push({ m: r.method(), u: r.url() }));
  /* 바깥은 막는다 — 이 자리(127.0.0.1)와 글꼴(jsdelivr 눈누 · 구글 글꼴)만 통과 · 나머지는 끊는다 (check-netblock) */
  await pg.route('**://**', r => { const u = r.request().url();
    if (u.startsWith('http://127.0.0.1') || /^https:\/\/(cdn\.jsdelivr\.net\/gh\/projectnoonnu\/|fonts\.googleapis\.com\/|fonts\.gstatic\.com\/)/.test(u)) r.continue(); else r.abort(); });
  await pg.goto('http://127.0.0.1:' + PORT + '/app/시상카드/index.html?embed=1&s=B&f=story');
  await pg.waitForFunction(() => window.CARD_READY, null, { timeout: 60000 });

  sec('[2] CRM 안에서 열면');
  const st = await pg.evaluate(() => ({ s: STYLE, f: FMT, embed: document.body.classList.contains('embed'), photo: !document.getElementById('photoBox').hidden }));
  is(st.s === 'B' && st.f === 'story', 'B 디자인 · 스토리 9:16 으로 바로 — ' + st.s + ' · ' + st.f);
  is(st.embed && st.photo, '본체 안 모양 · 사진 칸이 서 있다');

  sec('[3] 글꼴 (사장님 지정)');
  const fonts = await pg.evaluate(async () => {
    await Promise.all([document.fonts.load(fnt('num', 100), '3W 188주'), document.fonts.load(fnt('org', 60), '온탑사업단 직할지점 TFA'),
      document.fonts.load(fnt('name', 100), '홍길동'), document.fonts.load(fnt('cg', 30), 'CONGRATULATIONS')]);
    return { F: FONT, ok: ['num', 'org', 'name', 'cg'].map(k => document.fonts.check(fnt(k, 50), k === 'num' ? '3W 188주' : k === 'cg' ? 'CONGRATULATIONS' : '홍길동')) };
  });
  is(fonts.F.num === '"Eulyoo1945"' && fonts.F.org === '"GmarketSansMedium"' && fonts.F.name === '"GmarketSansBold"' && fonts.F.cg === '"S-CoreDream-3Light"',
     '글꼴 표 — 3W·주수 을유1945 · 소속·직함 G마켓 Medium · 성함 G마켓 Bold · CONGRATULATIONS 에스코어 드림 3');
  is(fonts.ok.every(Boolean), '네 글꼴이 실제로 받아져 쓸 수 있다 — ' + fonts.ok.join(' · '));
  const dB = (AW.match(/function drawB\(out, d\)\{[\s\S]*?\n\}/) || [''])[0];
  is(/t:d\.head\|\|'3W', font:fnt\('num'/.test(dB) && /t:String\(d\.weeks\), font:fnt\('num'/.test(dB) && /t:'주', font:fnt\('num'/.test(dB), 'B 의 3W · 주수 · 「주」 가 을유1945');
  is(/x\.font=fnt\('org',os\)/.test(dB) && /x\.font=fnt\('org',rs\)/.test(dB), 'B 의 소속 · 직함이 G마켓 Medium');
  is(/x\.font=fnt\('name',ns\)/.test(dB), 'B 의 성함이 G마켓 Bold');
  is(/t:'CONGRATULATIONS', font:fnt\('cg'/.test(dB), 'B 의 CONGRATULATIONS 가 에스코어 드림 3');
  is(!/"Cinzel"|"Noto Serif KR"|"Noto Sans KR"/.test(dB), 'B 안에 예전 글꼴이 남지 않았다');

  sec('[4] 자리');
  const L = await pg.evaluate(() => LAYOUT_B);
  is(L.story.inf[1] >= 180, 'ON TOP 로고가 스토리 윗줄(프로필·진행 막대) 아래 — 위 끝 ' + L.story.inf[1]);
  is(L.story.ph[1] < 1040, '사진이 예전보다 위 — 머리 꼭대기 ' + L.story.ph[1] + ' (예전 1040)');
  is(L.story.ap.length === 1 && L.card.ap.length === 1 && /wkMid=L\.wk\[1\]-L\.wk\[0\]\*\.36/.test(dB) && /wkMid-apm\.height\/K\/2/.test(dB),
     '에이플 마크 높이는 주수(100주) 줄에서 셈 — 따로 적은 높이 없음');

  sec('[5] ★★ 팔짱이 안 잘린다');
  const withHands = await pg.evaluate(async (src) => photoPlaceB(src), await pg.evaluate(PERSON, { hands: true, trousers: true }));
  is(withHands && withHands.meta && withHands.meta.hb > 0.5 && withHands.meta.hb < 0.65, '손 아래 끝을 찾는다(베이지 바지는 손으로 안 잡음) — hb ' + (withHands && withHands.meta && withHands.meta.hb.toFixed(3)));
  const handY = withHands.top + withHands.meta.hb * withHands.ph;
  is(handY <= withHands.H - withHands.foot + 1, '손 아래 끝이 화면 바닥 띠 위 — ' + Math.round(handY) + ' ≤ ' + (withHands.H - withHands.foot));
  const noHands = await pg.evaluate(async (src) => photoPlaceB(src), await pg.evaluate(PERSON, { hands: false, trousers: false }));
  is(noHands && noHands.meta && noHands.meta.hb === 0, '손이 안 보이는 사진은 손 맞춤을 하지 않는다');
  is(noHands && Math.abs(noHands.pw * noHands.meta.fw - 0.38 * 620) < 2, '그때는 얼굴 폭이 정한 크기 그대로 — 얼굴 ' + Math.round(noHands.pw * noHands.meta.fw) + 'px');
  const card = await pg.evaluate(async (src) => { const u = await renderCard({ weeks: 188, org: '온탑사업단 견본지점', name: '홍길동', role: 'TFA', head: '3W', fmt: 'story', style: 'B', photoSrc: src, pz: 100 });
    const im = new Image(); await new Promise(r => { im.onload = r; im.src = u; }); return [im.width, im.height]; },
    await pg.evaluate(PERSON, { hands: true, trousers: true }));
  is(card[0] === 2160 && card[1] === 3840, '스토리 한 장이 2160×3840 으로 나온다');

  sec('[6] 👥 여러 명');
  const many = await pg.evaluate(() => {
    const a = manyParse([['성함', '직함', '3W 주수', '사업단', '지점'], ['홍길동', '지점장', '120주', '온탑사업단', '견본지점'], ['홍길순', 'TFA', '', '온탑사업단', '견본지점']]);
    const b = manyParse(manyText('홍길삼, 지점장, 88, 온탑사업단 견본지점\n홍길사\tTFA\t47\t신나라사업단 견본지점'));
    MANY.rows = a.concat(b);
    MANY.photos = [{ name: '홍길동_프로필.png'.normalize('NFD') }, { name: '홍길사.webp' }];
    manyMatch();
    return { a, b, rows: MANY.rows.map(r => r.photo ? r.photo.name.normalize('NFC') : null), html: document.getElementById('mRows').textContent,
             go: !document.getElementById('mGo').disabled, g: [manyGroup(277), manyGroup(120), manyGroup(47)] };
  });
  is(many.a[0].org === '온탑사업단 견본지점' && many.a[0].weeks === 120, '머리글 있는 명단 — 사업단+지점 한 줄 · 「120주」 → 120');
  is(many.b[0].name === '홍길삼' && many.b[0].weeks === 88 && many.b[1].role === 'TFA', '머리글 없는 명단(쉼표 · 탭) — 성함, 직함, 주수, 소속 차례');
  is(many.rows[0] === '홍길동_프로필.png' && many.rows[3] === '홍길사.webp', '파일 이름에 든 성함으로 짝 — 맥(NFD) 이름도');
  is(/홍길순[\s\S]*주수가 없습니다/.test(many.html) && /홍길삼[\s\S]*짝지을 사진이 없습니다/.test(many.html), '★ 주수·사진이 빠진 분은 지어 채우지 않고 까닭을 적는다');
  is(many.go, '짝이 된 분이 있으면 「모두 만들기」 가 눌린다');
  is(many.g.join('|') === '200주 이상|100주 이상|100주 미만', 'ZIP 폴더 — 200주 이상 · 100주 이상 · 100주 미만');

  sec('[7] ★★ 사진이 서버로 안 나간다');
  const posts = reqs.filter(r => r.m !== 'GET');
  const outside = reqs.filter(r => !r.u.startsWith('http://127.0.0.1') && !r.u.startsWith('data:') && !r.u.startsWith('blob:') &&
    !/^https:\/\/(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)\//.test(r.u));
  is(posts.length === 0, '보내는 요청(POST 등) 0 — ' + posts.length);
  is(outside.length === 0, '바깥으로는 글꼴만 — ' + (outside.map(r => r.u).join(' ') || '없음'));
  is(errs.length === 0, '화면 오류 0 — ' + errs.join(' | '));

  await br.close(); srv.close();
  console.log(bad ? '\n✗ ' + bad + '개 어긋남' : '\n✓ 배너 · 카드뉴스 만들기 — 다 맞습니다');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); srv.close(); process.exit(1); });

/* 🔎 <b>자비스의 상품전략기 · 지인 영업 색인이 원본과 같은가</b> (판 X776)

   자비스는 상품전략기 이달 쪽(3MB) · 지인 영업 화면(0.3MB)을 통째로 받지 않고, scripts/jv-extra-index.js 가 뽑아 둔
   색인(app/apex-jv-extra.js)으로 찾습니다. 그래서 <b>원본을 고치거나 새 달 쪽이 들어왔는데 색인을 안 뽑으면</b>
   자비스가 고객 앞에 <b>지난달 상품 · 옛 글</b>을 내놓습니다 (1번).

   여기서 지키는 것 (브라우저 없이 · 몇 초)
     [1] 색인이 지금 원본에서 뽑은 것과 <b>한 글자도 다르지 않다</b> — 다르면 고칠 명령을 적어 줍니다
     [2] 색인의 달이 상품전략기의 <b>가장 새 달</b>이다 · 상품 · 회사 · 거절 응대가 비지 않았다
     [3] 글에 꼬리표가 안 샌다 · 지인 영업 글의 {PREVS} 자리는 그대로(자비스가 [이전 회사] 로 보이게 채움)
   ★ 상품전략기에 새 달 쪽을 넣는 갈래는 넣은 뒤 <b>node scripts/jv-extra-index.js</b> 한 번이면 됩니다. */
const fs = require('fs'), path = require('path');
const X = require('./jv-extra-index.js');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
console.log('자비스 색인 — 상품전략기 · 지인 영업 (판 X776)');
const D = X.build(), want = X.render(D), have = fs.existsSync(X.OUT) ? fs.readFileSync(X.OUT, 'utf8') : '';

console.log('\n[1] 색인이 지금 원본과 같다');
is(!!have, 'app/apex-jv-extra.js 가 있다');
is(have === want, have === want ? '색인이 원본과 <b>한 글자도 다르지 않다</b>'
  : '색인이 원본과 <b>다릅니다</b> — 상품전략기 새 달 쪽을 넣었거나 지인 영업을 고치셨으면 <b>node scripts/jv-extra-index.js</b> 를 한 번 돌리고 그 파일을 같이 올리십시오');

console.log('\n[2] 가장 새 달 · 비지 않음');
const dir = path.join(__dirname, '..', 'app', 'insight');
const newest = fs.readdirSync(dir).filter(f => /^\d{4}-\d{2}\.html$/.test(f)).sort().pop();
is(!!D.insight && D.insight.file === 'insight/' + newest, '상품전략기 색인의 쪽이 가장 새 달 — ' + (D.insight ? D.insight.file : '없음') + ' / ' + newest);
is(!!D.insight && D.insight.products.length >= 50 && D.insight.companies.length >= 10 && D.insight.products.every(p => p.n && p.co),
   '상품 ' + (D.insight ? D.insight.products.length : 0) + ' · 회사 ' + (D.insight ? D.insight.companies.length : 0) + ' — 이름 · 회사가 빈 상품 0');
is(!!D.jiin && D.jiin.list.length >= 10 && D.jiin.list.every(o => o.q && o.a && o.no), '지인 영업 거절 응대 ' + (D.jiin ? D.jiin.list.length : 0) + '가지 — 말 · 대답 · 하지 말 말이 다 있다');

console.log('\n[3] 꼬리표가 안 샌다');
const txt = JSON.stringify(D);
is(!/<[a-z\/!][^>]*>|\$\{/.test(txt), '색인 글에 HTML 꼬리표 · 템플릿 자리 0');

console.log('\n' + (bad ? '✗ ' + bad + '곳이 어긋났습니다' : '✓ 자비스 색인이 원본과 같습니다'));
process.exit(bad ? 1 : 0);

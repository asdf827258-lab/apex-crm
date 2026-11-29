/* 🧭 <b>약관 분석 — 못 읽던 회사 읽기</b> (판 X613)
   사장님 말씀 2026-11-29 「못 읽는 회사들은 어떻게 읽을지 계획을 짜고 구성해봐」

   어댑터가 없어 약관을 못 열던 6곳을 세 갈래로 나눴다.
     ① Node 중계 — 서울 서버 함수(Deno)에선 안 열리지만 Node 에선 열리는 곳: DB생명(TLS) · AIG손보(서울 클라우드 무응답)
        → netlify/functions/yakgwan-node.mjs 가 app/insight-adapters-node.js 로 연다. 규격은 insight-yakgwan 과 같다.
     ② 사람이 받는 곳 — <b>보호 장치</b>(웹 방화벽·암호화 화면)가 있는 곳: 한화손보(evfw) · 메리츠(웹 방화벽) · 푸본현대(VestWeb 암호문)
        → 우회하지 않는다. 「약관 PDF 고르기」 창에 그 회사 공시실 여는 단추 + 찾아가는 순서.
     ③ (KDB생명 — 따로 본다)

   ── 보는 것 (브라우저 없이) ─────────────────────────────────────
     [1] 중계 — 로그인한 사람만 · 미리보기 주소에서만 로그인 없는 「열리나」 재기 · 어댑터 호스트 밖으로 안 나감 · 저장 안 함
     [2] 어댑터 — 한 곳(app/insight-adapters-node.js)에서만 · 서울 묶음과 겹치지 않음 · 브라우저 흉내 안 냄
     [3] 화면 — 회사별로 서버를 고른다 · 보호 장치 있는 곳은 공시실 단추 · 템플릿과 라이브가 같은 글                 */
'use strict';
const fs = require('fs'), path = require('path');
const R = process.cwd();
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = p => { try { return fs.readFileSync(path.join(R, p), 'utf8'); } catch (e) { return ''; } };

console.log('🧭 약관 분석 — 못 읽던 회사 읽기 (판 X613)');
console.log('\n[1] Node 중계');
const F = rd('netlify/functions/yakgwan-node.mjs');
is(!!F, 'netlify/functions/yakgwan-node.mjs 가 있다');
is(/from '\.\.\/\.\.\/app\/insight-adapters-node\.js'/.test(F), '어댑터는 app/insight-adapters-node.js 한 곳에서 가져온다 (5번)');
is(/\/auth\/v1\/user/.test(F) && /return J\(401/.test(F), '로그인한 팀원만 — 토큰을 Supabase 에 물어 확인한다');
is(/\^deploy-preview-\\d\+--/.test(F), '로그인 없는 「열리나」 재기는 미리보기 배포 주소에서만');
is(/a\.hosts/.test(F) && /허용 밖 주소/.test(F), 'PDF 는 그 어댑터의 호스트에서 온 것만 흘려보낸다 (열린 중계 아님)');
is(!/storage|\.upload\(|insight-src/.test(F), '약관을 서버에 두지 않는다 — 흘려보내기만 (CLAUDE.md 9번)');
is(/path: '\/api\/yakgwan-node'/.test(F), '주소 /api/yakgwan-node');

console.log('\n[2] 어댑터');
const AN = rd('app/insight-adapters-node.js'), AS = rd('app/insight-adapters.js');
const keys = s => ((s.match(/export default \{([^}]*)\}/) || [])[1] || '').match(/'([a-z0-9-]+)'/g) || [];
const kn = keys(AN).map(x => x.slice(1, -1)), ks = keys(AS).map(x => x.slice(1, -1));
is(kn.includes('db-life') && kn.includes('aig-fire'), 'Node 중계 어댑터: ' + kn.join(' · '));
is(kn.every(k => !ks.includes(k)), '서울 묶음(insight-adapters.js)과 겹치지 않는다 — 한 회사 한 곳');
is(!/Mozilla|Chrome\/|Safari\//.test(AN) && /APEX-insight\/1\.0/.test(AN), '브라우저 흉내 안 냄 — user-agent 는 APEX-insight/1.0');
is(/여기서 고치지 말 것/.test(AN.slice(0, 400)), '사장님 PC edge/bundle.mjs 가 만든 파일이라고 머리에 적혀 있다');

console.log('\n[3] 화면 (상품전략기 app/insight/index.html)');
const P = rd('app/insight/index.html');
is(/const node = body\.via === 'node' \|\| \(!!body\.slug && \(AN\.node \|\| \[\]\)\.includes\(body\.slug\)\)/.test(P) && /node \? '\/api\/yakgwan-node'/.test(P), '회사마다 서버를 고른다 — Node 중계 회사는 /api/yakgwan-node');
is(/anFn\(\{ action: 'companies', via: 'node' \}\)/.test(P) && /AN\.slugs = \[\.\.\.new Set\(/.test(P), '자동으로 열 수 있는 회사 = 서울 + Node 중계');
const pub = (P.match(/const AN_PUB = \{([\s\S]*?)\n\};/) || [])[1] || '';
is(['hanwha-fire', 'meritz-fire', 'fubon-hyundai-life'].every(k => pub.indexOf("'" + k + "'") >= 0), '보호 장치 있는 3곳(한화손보·메리츠·푸본현대)은 공시실 여는 단추');
is([...pub.matchAll(/'([a-z-]+)': \['/g)].every(m => !ks.includes(m[1]) && !kn.includes(m[1])), '공시실 단추 회사는 자동 목록에 없다 (둘 다면 한쪽이 거짓말)');
is(/🏛 \$\{esc\(p\.company\)\} 공시실 열기/.test(P) && /rel="noopener"/.test(P), '「약관 PDF 고르기」 창에 그 회사 공시실 열기 (새 창)');
is(/파일은 이 화면에서만 읽고 어디에도 올리지 않아요/.test(P), '고른 PDF 는 화면에서만 읽는다고 말한다');

console.log('\n──────────────────────────────');
console.log(bad ? ('✗ ' + bad + '가지 어긋납니다') : '✓ 못 읽던 회사 — Node 중계 2곳 · 사람이 받는 3곳 단추');
process.exit(bad ? 1 : 0);

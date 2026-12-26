/* ══════════════════════════════════════════════════════════════════════
   check-alimon.js — 📣 알림톡 켜기 · 사장님이 번호를 적으실 때 오타를 잡는다 (판 X1184)

   사장님 말씀 (2026-12-24) 「알림톡 켜기」.

   ── 왜 이 자가 필요한가 ───────────────────────────────────────
   알림톡은 코드가 아니라 <b>번호 세 개</b>로 켜집니다 — 채널 번호(pfId) ·
   검수를 통과한 틀 번호(templateId) · 솔라피 열쇠. 앞의 둘은 사장님이
   config/alimtalk.json 에 손으로 붙여 넣으십니다.

   그런데 붙여 넣다 한 글자가 틀리면 <b>아무 일도 안 일어납니다</b> —
   화면은 그대로 「아직 안 켜졌어요」 라 적고, 왜 아직인지는 안 보입니다.
   ⚠ 더 나쁜 것 — pfId 만 맞고 templateId 가 틀리면 <b>절반만 켜진 꼴</b>이라
   화면이 「켜짐」 으로 보이는데 한 통도 안 나갈 수 있습니다 (6번 · 8번).

   ★ check-alim 은 <b>가짜 번호</b>로 규칙을 봅니다. 이 자는 <b>진짜 파일</b>을 봅니다.
     둘은 보는 것이 다릅니다 (5번 — 같은 것을 두 곳에서 세지 않습니다).

   ── 무엇을 지키나 ────────────────────────────────────────────
     [1] 안 적으셨으면 안 적었다고 둔다 — 빈 칸은 잘못이 아니다 (아직 안 켠 것)
     [2] 적으셨으면 <b>카카오 번호꼴</b>이어야 한다 (pfId KA01PF… · templateId KA01TP…)
     [3] 틀의 글에 쓰는 칸과 적어 둔 칸(vars)이 <b>똑같아야</b> 한다
         — 다르면 카카오가 안 보냅니다. 검수 글과 한 글자도 달라선 안 됩니다
     [4] 보내는 자(alim-core)가 읽는 이름과 파일의 이름이 <b>같아야</b> 한다
     [5] 열쇠·번호가 <b>저장소에 새지 않는다</b> — 솔라피 열쇠는 코드에 적지 않는다 (10번)
   ══════════════════════════════════════════════════════════════════════ */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
let bad = 0;
const is = (ok, m, info) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m + (ok || !info ? '' : ' ← ' + info)); if (!ok) bad++; };

const R = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const CFG = JSON.parse(R('config/alimtalk.json'));
const CORE = R('scripts/alim-core.js');
const T = CFG.templates || {};
const names = Object.keys(T);

console.log('\n[1] 안 적으신 칸은 잘못이 아닙니다 — 아직 안 켠 것입니다');
const pf = String(CFG.pfId || '');
const filled = names.filter(n => String((T[n] || {}).templateId || ''));
is(true, '채널 번호 ' + (pf ? '적혀 있음' : '아직 비어 있음') + ' · 틀 번호 ' + filled.length + '/' + names.length + '개 적힘');

console.log('\n[2] 적으셨으면 카카오 번호꼴이어야 합니다');
is(!pf || /^KA01PF[0-9A-Za-z]{10,}$/.test(pf),
   '채널 번호(pfId)가 KA01PF… 꼴이다', pf ? pf.slice(0, 10) + '…' : '(비었습니다 — 봄)');
names.forEach(n => {
  const id = String((T[n] || {}).templateId || '');
  if (!id) return;
  is(/^KA01TP[0-9A-Za-z]{10,}$/.test(id), '틀 번호 ' + n + ' 가 KA01TP… 꼴이다', id.slice(0, 10) + '…');
});
if (!filled.length) is(true, '틀 번호가 아직 하나도 없어 번호꼴은 볼 것이 없다');

console.log('\n[3] 틀의 글에 쓰는 칸 = 적어 둔 칸 (다르면 카카오가 안 보냅니다)');
names.forEach(n => {
  const t = T[n] || {}, body = String(t.body || '');
  const inBody = [...new Set(body.match(/#\{[^}]+\}/g) || [])].sort();
  const said = [...new Set(t.vars || [])].sort();
  is(JSON.stringify(inBody) === JSON.stringify(said),
     n + ' — 글 안 ' + inBody.length + '칸 = 적어 둔 ' + said.length + '칸',
     '글 ' + inBody.join(',') + ' / 적음 ' + said.join(','));
});

console.log('\n[4] 보내는 자가 읽는 이름과 파일의 이름이 같다');
const used = [...new Set((CORE.match(/templates\.([a-zA-Z]+)/g) || []).map(s => s.split('.')[1]))];
const miss = used.filter(u => names.indexOf(u) < 0);
is(miss.length === 0, 'alim-core 가 읽는 틀 ' + used.join(' · ') + ' 가 파일에 다 있다', miss.join(','));
is(/KA01PF/.test(CORE) && /KA01TP/.test(CORE),
   'alim-core 가 번호꼴(KA01PF · KA01TP)을 스스로 본다 — 반만 켜진 채로 안 나간다');

console.log('\n[5] 열쇠가 저장소에 새지 않는다 (10번)');
const files = ['config/alimtalk.json', 'scripts/alim-core.js',
  'netlify/functions/alimtalk.js', 'netlify/functions/alimtalk-cron.js'];
let leak = [];
files.forEach(f => {
  const s = R(f);
  /* 솔라피 열쇠는 NCS… 로 시작하는 긴 글자입니다. 환경변수 이름은 괜찮습니다 */
  (s.match(/NCS[0-9A-Z]{14,}/g) || []).forEach(v => leak.push(f + ' ' + v.slice(0, 6) + '…'));
  if (/SOLAPI_API_(KEY|SECRET)\s*[:=]\s*['"][^'"]{8,}/.test(s)) leak.push(f + ' (값이 박혀 있습니다)');
});
is(leak.length === 0, '솔라피 열쇠가 코드·설정에 박혀 있지 않다 — 환경변수로만', leak.join(' · '));

console.log(bad ? `\n✗ ${bad}개 어긋남` : '\n📣 알림톡 설정이 성합니다 — 번호를 적으시면 그 자리에서 꼴을 봅니다');
process.exit(bad ? 1 : 0);

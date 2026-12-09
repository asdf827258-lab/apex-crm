/* 🎓 금리에서 큰 계약까지 — 1부 37장 + 2부 45장 한 덱 (판 X811)
   사장님 말씀 2026-12-09 「37장을 45장 강의앞에 끼어줘」.
   몸: app/재무설계/금리에서_큰계약까지_82장.html — scripts/build-fullcourse.js 가 원본 두 덱에서 엮어 씁니다.

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 한 벌 — 지금 파일이 엮는 자가 지금 원본으로 엮은 것과 한 글자도 다르지 않다
                 (원본을 고치고 다시 안 엮으면 여기서 웁니다 · 5번)
     [2] 원본과 같은 장 — 장마다 data-from 을 따라 원본 장을 찾아, 장 머리 두 칸(data-part · data-from)만 빼고 본문이 같다
                 · 새로 쓴 장 0 · 빠진 장 0 · 순서 그대로
     [3] 순서 — 37장이 <b>앞</b>(1부), 45장이 뒤(2부) · 1부 끝이 37장의 한 장 정리 · 2부 첫 장이 45장의 표지
     [4] 목차 — 장의 data-part 가 모두 DECK.parts 안 · 빈 갈래 0 · 부마다 원본 목차 그대로
     [5] 머리 — 제목의 장 수 · 분이 실제와 맞다 · noindex · 밝은 옷 · 토스 블루 · 넘기기 엔진 한 번 · 서버 · 저장 0
     [6] 선반 — 보험 마스터 아카데미 「🎓 재무 마스터」 의 강의 칸 맨 앞에 선다(finbooks.js 의 FM_DECKS 한 곳)
   되돌려 볼 때: FC_FILE 로 다른 파일을 물립니다 */
const fs = require('fs');
const { build, OUT, SRC, SEC } = require('./build-fullcourse.js');
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const FILE = process.env.FC_FILE || OUT;
const fc = rd(FILE);
const secs = fc.match(SEC) || [];
const src = {}; SRC.forEach(s => { src[s.k] = Object.assign({}, s, { secs: rd(s.f).match(SEC) || [] }); });
const want = SRC.reduce((a, s) => a + src[s.k].secs.length, 0);

console.log('[1] 한 벌');
is(fc.length > 0, '파일이 있다 — ' + FILE);
is(fc === build(), '엮는 자가 지금 원본으로 엮은 것과 같다 (다르면 node scripts/build-fullcourse.js)');

console.log('[2] 원본과 같은 장');
const head = s => (s.match(/^<section[^>]*>/) || [''])[0];
const attr = (s, a) => (head(s).match(new RegExp(' ' + a + '="([^"]*)"')) || [])[1] || '';
const bare = s => s.replace(/^<section[^>]*>/, m => m.replace(/ data-from="[^"]*"/, '').replace(/ data-part="[^"]*"/, ''));
const diff = [], from = [];
secs.forEach((s, i) => {
  const m = attr(s, 'data-from').match(/^(rt|lc):(\d+)$/);
  if (!m || !src[m[1]]) { diff.push((i + 1) + '장(어디서 왔는지 없음)'); return; }
  from.push(m[1] + ':' + m[2]);
  const o = src[m[1]].secs[+m[2] - 1];
  if (!o || bare(o) !== bare(s)) diff.push((i + 1) + '장(' + m[0] + ')');
  const p = attr(s, 'data-part'), op = o ? attr(o, 'data-part') : '';
  if (o && p !== src[m[1]].bu + ' · ' + op) diff.push((i + 1) + '장 목차 이름(' + p + ')');
});
is(secs.length === want, '장이 ' + want + '(37 + 45) — 지금 ' + secs.length);
is(!diff.length, '장마다 원본과 본문이 같다' + (diff.length ? ' — 갈라짐: ' + diff.slice(0, 5).join(' · ') : ''));
const order = SRC.map(s => src[s.k].secs.map((x, i) => s.k + ':' + (i + 1))).flat();
is(from.join(',') === order.join(','), '원본 장이 하나도 안 빠지고, 두 번 안 들고, 순서 그대로');

console.log('[3] 순서 — 37장이 앞');
const n1 = src.rt.secs.length;
is(attr(secs[0] || '', 'data-from') === 'rt:1' && /cover/.test(head(secs[0] || '')), '첫 장이 37장의 표지');
is(attr(secs[n1 - 1] || '', 'data-from') === 'rt:' + n1 && /한 장 정리/.test(secs[n1 - 1] || ''), '1부 끝(' + n1 + '장)이 37장의 한 장 정리');
is(attr(secs[n1] || '', 'data-from') === 'lc:1' && /cover/.test(head(secs[n1] || '')), '2부 첫 장(' + (n1 + 1) + '장)이 45장 강의의 표지');

console.log('[4] 목차');
const pm = fc.match(/window\.DECK=\{parts:\[([^\]]*)\]/);
const parts = pm ? pm[1].split(',').map(x => x.replace(/'/g, '').trim()) : [];
const used = secs.map(s => attr(s, 'data-part'));
is(parts.length > 0 && used.every(u => parts.indexOf(u) >= 0) && parts.every(p => used.indexOf(p) >= 0), '목차 ' + parts.length + '갈래 — 장의 data-part 가 모두 DECK.parts 안 · 빈 갈래 0');
is(parts.filter(p => /^1부 · /.test(p)).length + parts.filter(p => /^2부 · /.test(p)).length === parts.length, '갈래마다 「1부 · 」 「2부 · 」 가 붙었다');

console.log('[5] 머리');
const mins = SRC.reduce((a, s) => a + s.min, 0);
const title = (fc.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
is(title.indexOf(secs.length + '장 · ' + mins + '분') >= 0, '제목에 ' + secs.length + '장 · ' + mins + '분');
/* 분은 원본 표지가 적은 분과 같아야 합니다 — 엮는 자가 외운 수가 낡지 않게 */
SRC.forEach(s => { const h = rd(s.f), cov = src[s.k].secs[0] || '', t = (h.match(/<title>[^<]*<\/title>/) || [''])[0];
  is(cov.indexOf(s.min + '분') >= 0 || t.indexOf(s.min + '분') >= 0, s.bu + ' ' + s.min + '분 — 원본 표지 · 제목이 적은 분과 같다'); });
is(/<meta name="robots" content="noindex,nofollow">/.test(fc) && /data-theme="light"/.test(fc) && /data-skin="blue"/.test(fc), 'noindex · 밝은 옷 · 토스 블루로 열린다');
is((fc.match(/<script src="finacad-deck\.js"><\/script>/g) || []).length === 1 && (fc.match(/<script src="finacad-core\.js"><\/script>/g) || []).length === 1, '엔진 · 그림 한 번씩 (다시 만들지 않음)');
is(!/fetch\(|XMLHttpRequest|localStorage|sessionStorage|supabase/i.test(fc), '서버 · 저장 0');
is(/win:'apexFullPv'/.test(fc) && !/win:'(apexRatePv|apexLecPv)'/.test(fc), '발표자 창 이름이 원본 둘과 안 겹친다');

console.log('[6] 선반');
const fb = rd('app/보험아카데미/finbooks.js');
const dm = fb.match(/var FM_DECKS = (\[[\s\S]*?\n\]);/);
let D = []; try { D = dm ? new Function('return ' + dm[1])() : []; } catch (e) {}
const me = D.filter(x => x.f === FILE.replace('app/재무설계/', ''));
is(me.length === 1, '선반에 한 번 선다 (FM_DECKS)');
is(D.length && D[0].f === FILE.replace('app/재무설계/', '') && D[0].g === 'lec', '강의 칸 맨 앞이다');
is(me.length === 1 && me[0].n === secs.length && me[0].m === mins, '선반의 장 · 분이 실제와 같다 — ' + (me[0] ? me[0].n + '장 · ' + me[0].m + '분' : '없음'));

console.log(bad ? '\n✗ ' + bad + '곳 어긋남' : '\n✓ 금리에서 큰 계약까지 — 37장이 45장 앞에, 원본과 한 벌');
process.exit(bad ? 1 : 0);

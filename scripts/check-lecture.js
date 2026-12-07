/* 🎤 <b>변액과 비과세, 그리고 큰 계약 — 하나로 묶은 90분 강의 45장</b>
   판 X766 · 사장님 말씀 2026-12-07 「이걸 하나로 강의하고 싶어」 → (세 꼴 중) 「90분 · 45장」
   판 X773 · 같은 날 「자 완전 쉬운버전과 말투로 바꿔줘 디테일은 놓치지 않되」 → [7] 쉬운 말
          · 판 X775 「토스테마로 정말 이해하기 쉽게 만들어 이제」 → 토스 블루로 열림 · [8] 장마다 「💡 한 줄로」
   ★ 장 본문은 변액확신_40장.html · 비과세_고액계약_20장.html 의 장을 <b>그대로</b> 엮었습니다. 바꾼 것은
     목차 이름(data-part) · 장 번호(kick 머리) · 대본 시각 · 장을 가리키는 번호뿐 — 새로 쓴 장은 표지 · 풀이표 · 한 장 정리 셋.
     그래서 원본을 고치고 강의를 다시 엮지 않으면 이 자가 웁니다 — 같은 장이 두 벌로 갈라지지 않게 (5번).
   몸: app/재무설계/변액비과세_통합강의_45장.html · 그림 · 논리는 finacad-core.js · 넘기기는 finacad-deck.js 한 곳

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 45장 · 90분 — 장마다 대본 · [시:분 · N분] 이 맞물림 · 합 85~95분 · 목차 이름이 DECK.parts 안 · 빈 갈래 0
     [2] 원본과 한 벌 — data-from 이 가리키는 원본 장과 본문이 같다(목차 이름 · 장 번호 · 시각 · 장을 가리키는 번호만 빼고) · 새 장은 셋뿐
     [3] 장 번호 — 장마다 「갈래-차례」 가 1 부터 빈틈없이 · 본문 · 대본이 가리키는 「Ⅹ-n」 이 이 강의에 실제로 있다
     [4] 새 장 셋 — 풀이표(환급률 · 유지율 · 사업비 · 좌수 · 보험차익 · 최초납입일 · 계약자 1명당) · 한 장 정리의 출처 줄 · 「요건 충족 시」 · 「심사 결과에 따릅니다」 · 세금 숫자 0 · 「~니다」 말끝 0
     [5] 한 곳 — 그림 · data-logic 이 core 에 · 엔진을 다시 만들지 않는다 · 발표자 창 이름이 안 겹친다 · PPT 꼴
     [6] 바깥 0 — 서버 · 저장 0 · tnum 0 · noindex · 골드 옷 · 실명 0
     [7] 쉬운 말 — 풀이표 밖에서 어려운 말은 괄호 안에서만(쉬운 말 옆 「(정식 이름)」) · tf* 그림 글에도 · 풀이표 아홉 줄
     [8] 토스 · 한 줄로 — 토스 블루(SKINS.blue)로 열린다 · 옷은 finacad-deck.css 한 곳 · 원본에서 온 장마다 「💡 한 줄로」 꼭 하나 · 짧게 · 해요체 · 세금 숫자 0 · 단정 말 0
   되돌려 볼 때: LC_FILE · LC_VB · LC_TF 로 다른 파일을 물립니다 */
const fs = require('fs');
const D = 'app/재무설계/';
const LC = process.env.LC_FILE || D + '변액비과세_통합강의_45장.html';
const SRC = { vb: process.env.LC_VB || D + '변액확신_40장.html', tf: process.env.LC_TF || D + '비과세_고액계약_20장.html' };
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const lc = rd(LC), core = rd(D + 'finacad-core.js'), eng = rd(D + 'finacad-deck.js');
const txt = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const SEC = /<section class="s[^"]*"[\s\S]*?<\/section>/g;
const secs = lc.match(SEC) || [];
const srcSecs = { vb: rd(SRC.vb).match(SEC) || [], tf: rd(SRC.tf).match(SEC) || [] };
const from = s => (s.match(/data-from="([^"]+)"/) || [])[1] || '';
const RN = '[ⅠⅡⅢⅣⅤⅥⅦ]';

console.log('[1] 45장 · 90분');
is(secs.length === 45, '장이 꼭 45 (지금 ' + secs.length + ')');
const plan = secs.map(s => { const m = s.match(/<aside class="note"><b>\[(\d+):(\d\d) · (\d+)분\]<\/b>/); return m ? { at: +m[1] * 60 + +m[2], n: +m[3] } : null; });
is(plan.every(Boolean) && plan.every((p, i) => i === 0 || p.at === plan[i - 1].at + plan[i - 1].n), '장마다 대본 · 시각이 앞 장 + 분과 맞물린다');
const tot = plan.reduce((a, p) => a + (p ? p.n : 0), 0);
is(tot >= 85 && tot <= 95, '합 ' + tot + '분 — 90분 안팎');
const pm = lc.match(/window\.DECK=\{parts:\[([^\]]*)\]/);
const parts = pm ? pm[1].split(',').map(x => x.replace(/'/g, '').trim()) : [];
const used = secs.map(s => (s.match(/data-part="([^"]+)"/) || [])[1]);
is(parts.length === 8 && used.every(u => parts.indexOf(u) >= 0) && parts.every(p => used.indexOf(p) >= 0), '목차 ' + parts.length + '갈래 — 장의 data-part 가 모두 DECK.parts 안 · 빈 갈래 0');

console.log('[2] 원본과 한 벌');
/* 견줄 때 지우는 것 — 목차 이름 · 장 번호 · 대본 시각 · 장을 가리키는 번호(「Ⅴ-5의」 · 「Ⅴ에서」 같은 것) */
const norm = s => txt(s.replace(/<p class="tk">[\s\S]*?<\/p>/, '').replace(/ data-from="[^"]*"/, '').replace(/data-part="[^"]*"/, '').replace(/<div class="kick">(?:[ⅠⅡⅢⅣⅤⅥⅦ]-\d+ · )?/, '<div class="kick">')
  .replace(/\[\d+:\d\d · \d+분\]/, '')).replace(new RegExp(RN + '-\\d+', 'g'), '§').replace(new RegExp(RN + '(?=의|에서|로|에)', 'g'), '§').replace(/§ 다섯 걸음의 첫 걸음|§의 첫 걸음/, '§첫걸음');
const diff = [], fromBad = [];
secs.forEach((s, i) => { const f = from(s); const m = f.match(/^(vb|tf):(\d+)$/);
  if (!m) { if (!/^N:/.test(f)) fromBad.push(i + 1); return; }
  const o = srcSecs[m[1]][+m[2] - 1]; if (!o || norm(o) !== norm(s)) diff.push((i + 1) + '장(' + f + ')'); });
const newN = secs.filter(s => /^N:/.test(from(s))).length;
is(!fromBad.length && secs.every(s => from(s)), '장마다 어디서 왔는지(data-from) 적혀 있다');
is(!diff.length, '원본에서 온 ' + (45 - newN) + '장이 원본과 본문이 같다' + (diff.length ? ' — 갈라짐: ' + diff.slice(0, 5).join(' · ') + ' (원본을 고쳤으면 강의를 다시 엮으십시오)' : ''));
is(newN === 3, '새로 쓴 장은 셋(표지 · 풀이표 · 한 장 정리) — 지금 ' + newN);

console.log('[3] 장 번호');
const kicks = secs.map(s => (s.match(new RegExp('<div class="kick">(' + RN + '-\\d+) · ')) || [])[1]).filter(Boolean);
const seqOk = kicks.every((k, i) => { const [r, n] = k.split('-'); const prev = kicks.slice(0, i).filter(x => x.split('-')[0] === r).length; return +n === prev + 1; });
const partOf = secs.map(s => ((s.match(/data-part="([^"]+)"/) || [])[1] || '').split(' ')[0]);
const kickPart = secs.every((s, i) => { const k = (s.match(new RegExp('<div class="kick">(' + RN + ')-\\d+ · ')) || [])[1]; return !k || k === partOf[i]; });
is(kicks.length === 45 - newN && seqOk && kickPart, '장 번호 ' + kicks.length + '개 — 갈래마다 1 부터 빈틈없이 · 갈래 이름과 같은 머리');
const refs = []; secs.forEach((s, i) => { const body = txt(s.replace(/<div class="kick">[\s\S]*?<\/div>/, '')); (body.match(new RegExp(RN + '-\\d+', 'g')) || []).forEach(r => { if (kicks.indexOf(r) < 0) refs.push((i + 1) + '장 ' + r); }); });
is(!refs.length, '본문 · 대본이 가리키는 장 번호가 이 강의에 다 있다' + (refs.length ? ' — 없는 장: ' + refs.join(' / ') : ''));

console.log('[4] 새 장 셋');
const N = k => secs.find(s => from(s) === 'N:' + k) || '';
is(/계산기 없음/.test(N('cover')) && /인쇄하면 45쪽/.test(N('cover')), '표지 — 계산기 없음 · 인쇄 45쪽');
is(/쉽게 말하면/.test(N('intro')) && ['환급률', '유지율', '사업비', '좌수', '보험차익', '최초납입일', '계약자 1명당'].every(w => new RegExp('<td>' + w).test(N('intro'))), '풀이표 일곱 — 성적표 말 넷 · 비과세 말 셋');
is(/<p class="src">[^<]*금융감독원[^<]*소득세법 시행령 제25조[^<]*국세청/.test(N('sum')), '한 장 정리의 출처 줄 — 금감원 · 시행령 제25조 · 국세청까지');
const NV = txt(['cover', 'intro', 'sum'].map(k => N(k).replace(/<p class="src">[\s\S]*?<\/p>/g, '')).join(' '));
is(/요건 충족 시/.test(NV) && /심사 결과에 따릅니다/.test(NV) && /세무 전문가/.test(NV), '새 장에 「요건 충족 시」 · 「심사 결과에 따릅니다」 · 세무 전문가');
const TX = /(비과세|요건|한도)[^.。」]{0,24}\d|\d[^.。」]{0,6}(개월|세 이후|만원 이하|억 이하)/;
is(!TX.test(NV.replace(/10년 넣어도 평균 102\.1%|5년 안에/g, '')), '새 장에 세금 요건 숫자 0 (2번)');
const nd = NV.replace(/심사 결과에 따릅니다/g, '').match(/[가-힣]+니다/g) || [];
is(!nd.length, '새 장 말끝은 해요체 — 「~니다」 0' + (nd.length ? ' — ' + nd.join(' / ') : ''));

console.log('[5] 한 곳');
const figs = [...new Set((lc.match(/data-fig="([^"]+)"/g) || []).map(x => x.slice(10, -1)))];
const miss = figs.filter(f => !new RegExp("put\\('" + f + "'|FIGS\\." + f + "=|(lifeRuler|bigBars)\\('" + f + "'|scene\\('" + f + "'").test(core));
is(figs.length >= 20 && !miss.length, '그림 ' + figs.length + '개가 core 에 다 있다' + (miss.length ? ' — 없음: ' + miss.join(',') : ''));
const lg = [...new Set((lc.match(/data-logic="([^"]+)"/g) || []).map(x => x.slice(12, -1)))];
is(lg.length >= 4 && lg.every(k => new RegExp("id:'" + k + "'").test(core)), 'data-logic ' + lg.join(' · ') + ' 가 LOGIC 에 있다');
is(/<script src="finacad-core\.js"><\/script>/.test(lc) && /<script src="finacad-deck\.js"><\/script>/.test(lc) && /href="finacad-deck\.css"/.test(lc) && !/function show\(|new BroadcastChannel|var LOGIC=|put\('/.test(lc), 'core · 엔진 · 옷을 부르고, 안에 다시 만들지 않는다');
is(/chan:'apex-lecture-90'/.test(lc) && /win:'apexLecPv'/.test(lc) && /rail:false/.test(lc) && /CFG\.rail===false/.test(eng), '발표자 창 이름이 다른 덱과 안 겹친다(apex-lecture-90) · PPT 꼴');

console.log('[6] 바깥 0');
is(!/fetch\(|XMLHttpRequest|supabase|localStorage|sessionStorage|indexedDB/.test(lc), '서버 · 저장 0');
is(!/tnum/.test(lc), 'tnum 0 (4-1번)');
is(/<meta name="robots" content="noindex/.test(lc) && /<html[^>]*data-skin="blue"/.test(lc) && /data-theme="light"/.test(lc), 'noindex · 토스 블루로 열림 · 밝은 바탕');
is(!/[김이박최정강조윤장임][가-힣]{2}\s*(고객|님)/.test(txt(lc).replace(/홍길동/g, '')), '고객 실명 0');

console.log('[7] 쉬운 말');
/* 정식 이름은 지우지 않는다 — 세무사 앞에서 쓸 말이라 괄호 안에 남긴다(디테일). 괄호 밖 · 출처 줄 밖 · 풀이표 밖에 맨몸으로 서면 운다 */
const HARD = ['원천징수', '누진', '판매의 질', '분자', '일반형', '금융소득', '소득월액', '지역가입자', '이자소득', '공시이율', '운용과', '적합성', 'PB', '증액', '선납'];
const bare = []; secs.forEach((s, i) => { if (from(s) === 'N:intro') return;
  const t = txt(s.replace(/<p class="src">[\s\S]*?<\/p>/g, '')).replace(/\([^()]*\)/g, ' ');
  HARD.forEach(w => { if (t.indexOf(w) >= 0) bare.push((i + 1) + '장 ' + w); }); });
is(!bare.length, '어려운 말 ' + HARD.length + '개가 괄호 밖에 맨몸으로 0' + (bare.length ? ' — ' + bare.slice(0, 6).join(' / ') : ''));
const tfStr = ['tfRoot', 'tfDoors', 'tfClock', 'tfTop', 'tfSteps', 'tfSplit'].map(k => { const i = core.indexOf("put('" + k + "'"), j = core.lastIndexOf('(function(){', i); return i > 0 && j >= 0 ? (core.slice(j, i).replace(/\/\*[\s\S]*?\*\//g, '').match(/'[^']*'/g) || []).join(' ') : '∅'; }).join(' ');
const figBare = HARD.filter(w => tfStr.replace(/\([^()]*\)/g, ' ').indexOf(w) >= 0);
is(tfStr.indexOf('∅') < 0 && !figBare.length, 'tf* 그림 글에도 맨몸 어려운 말 0' + (figBare.length ? ' — ' + figBare.join(' / ') : ''));
is((N('intro').match(/<tr><td>/g) || []).length >= 9 && /<td>비과세 · 요건 충족 시/.test(N('intro')) && /<td>종합과세 · 피부양자/.test(N('intro')), '풀이표 아홉 줄 — 비과세 · 요건 충족 시 · 종합과세 · 피부양자까지');

console.log('[8] 토스 · 한 줄로');
const dcss = rd(D + 'finacad-deck.css');
is(/html\.norail\[data-skin="blue"\] \.kick\{/.test(dcss) && /html\.norail\[data-skin="blue"\] \.cal\.key:before\{content:'핵심'\}/.test(dcss) && /^\.tk\{/m.test(dcss) && !/<style>[^<]*\.tk\{/.test(lc), '토스 옷 · 한 줄로 모양은 finacad-deck.css 한 곳 (덱 안에 다시 두지 않는다)');
const tkBad = [], tkAll = [];
secs.forEach((s, i) => { const n = (s.match(/<p class="tk">/g) || []).length, isNew = /^N:/.test(from(s));
  if (isNew ? n !== 0 : n !== 1) { tkBad.push((i + 1) + '장 ' + n + '개'); return; }
  if (!n) return; const t = txt((s.match(/<p class="tk">([\s\S]*?)<\/p>/) || [])[1] || '').replace(/^💡 한 줄로\s*/, ''); tkAll.push(t);
  if (t.length < 8 || t.length > 48) tkBad.push((i + 1) + '장 길이 ' + t.length);
  if (/[가-힣]+니다|무조건|원금 보장|비과세 상품이에요|세금 없어요/.test(t)) tkBad.push((i + 1) + '장 말');
  if (TX.test(t)) tkBad.push((i + 1) + '장 세금 숫자'); });
is(!tkBad.length && tkAll.length === 45 - newN, '원본에서 온 ' + tkAll.length + '장마다 「💡 한 줄로」 꼭 하나 — 48자 안 · 해요체 · 단정 말 0 · 세금 숫자 0 · 새 장 셋엔 없음' + (tkBad.length ? ' — ' + tkBad.slice(0, 5).join(' / ') : ''));
is(new Set(tkAll).size === tkAll.length, '한 줄로가 서로 겹치지 않는다(장마다 제 말)');

console.log(bad ? '\n✗ ' + bad + '곳' : '\n✓ 90분 강의 45장 — 모두 통과');
process.exit(bad ? 1 : 0);

/* 🎤 <b>연금, 니가 가진 매력이 뭔데? — 노후 소개팅으로 푸는 2시간 교육 (50장 · 120분)</b>
   판 X1218 · 사장님 말씀 2026-12-25 「1월달에 내가 연금 니가 가진 매력이 뭔데? 로 정말 재미있게 조크를 넣어서 쉽되, 몰입이 되는 변액과
   연금에 대한 이해를 처음엔 재밌게 마지막엔, 분리과세와 종합과세, 그리고 비과세에 대한 정말 매력을 풀어놓는 매력과, 계약을 받을수 밖에
   없는 국민연금 화법과 물가상승에 대한 이해를 풀고 싶어 2시간 가량 교육이고, 이 부분에서 몰입과 스토리를 넣어줘, 가장 중요한건 연금은
   계산도 중요하지만 스토리텔링이 중요해. 그래서 결론은 연금 = 보험 노후를 지키는건 연금이 아닌 보험이다, 분배 에 대해서도 이야기해주고」
   몸: app/재무설계/연금의_매력_2시간.html · 숫자와 큰 그림(pax*)은 finacad-core.js 한 곳
   ★ 판 X1222 · 사장님 말씀 2026-12-26 「큰 거 뉴스 이미지 디자인 그래프 그리고 애니메이션 전부 다 넣어서 다시 만들어야 하지. 이렇게 글만
     있어서는 교육이 안돼.」 → 「밝은 무대로 50장 전부 다시 만들어줘」 — 이야기는 그대로, 화면을 크게 다시 그렸습니다. [7] 이 그것을 봅니다

   ── 보는 것 (브라우저 없음 · 몇 초) ───────────────────────────
     [1] 50장 · 120분 — 대본 시각이 맞물림 · 표지의 「50장 · 120분」 · 인쇄 쪽수 · 목차 일곱(열기 → 매력 다섯 → 최종 선택)
     [2] 한 줄로 — 표지 뺀 장마다 꼭 하나 · 해요체
     [3] 숫자는 표 한 곳 — 덱의 [data-pa] 이름이 전부 core 의 paTok 에서 값이 나온다(빈칸 · NaN 0) · 덱이 부르는 그림이 core 에 다 있다
     [4] 이야기 — 처음은 웃음(노후 소개팅 · 참가자 넷 · 😂 웃음 줄이 넉넉히) · 국민연금 화법(칭찬 → 빈칸 → 거절 → 롤플레이) ·
         세 줄(종합 · 분리 · 비과세) · 분배(노후의 집 · 홍길동 님 순서) · 반전(가면 → 본명 보험) · 결론 「연금이 아니라 — 보험」
     [5] 지어내지 않는다 — 「비과세」 가 나오는 장마다 「요건 충족 시」 · 「비과세 상품이에요」 는 ❌ 예시 안에서만 · 기준 금액(○천만원) · 나이 · 기간
         문턱 숫자 0 · 변액 그림이 있는 장에 원금 비보장 · 보험 결론 장에 「심사 결과에 따릅니다」 (1 · 2번)
     [6] 출처 — 표지 뺀 장마다 출처 줄 · 지은 인물은 「가상」 이라 밝힌다 · 발표자 창 이름이 다른 덱과 안 겹친다
     [7] 크게 (판 X1222) — 글만 있는 장 0(장마다 그림 · 3D 아이콘 · 기사 · 표 · 계산기 중 하나) · 큰 그림 15가지 이상 · 실제 기사 오림 10장 이상
         (언론사 · 날짜 · 원문 주소가 다 붙고, 같은 기사는 한 주소) · 장에 들어오면 움직이고(html:not(.still) 안에서만) 인쇄에서는 멈춘다
   되돌려 볼 때: PA_FILE · PA_CORE 로 다른 파일을 물립니다 */
const fs = require('fs');
const vm = require('vm');
const D = 'app/재무설계/';
const F = process.env.PA_FILE || D + '연금의_매력_2시간.html';
const CORE = process.env.PA_CORE || D + 'finacad-core.js';
const N_SL = 50, MIN = 120, N_PART = 7;
let bad = 0;
const is = (ok, m) => { console.log((ok ? '  ✓ ' : '  ✗ ') + m); if (!ok) bad++; };
const rd = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const h = rd(F), core = rd(CORE);
const txt = x => x.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const secs = h.match(/<section class="s[^"]*"[\s\S]*?<\/section>/g) || [];
const note = s => txt((s.match(/<aside class="note">([\s\S]*?)<\/aside>/) || [])[1] || '');
const body = s => txt(s.replace(/<aside class="note">[\s\S]*?<\/aside>/, '').replace(/<p class="src">[\s\S]*?<\/p>/g, '').replace(/<div class="kick">[\s\S]*?<\/div>/, ''));
const src = s => txt((s.match(/<p class="src">([\s\S]*?)<\/p>/) || [])[1] || '');
const kick = s => txt((s.match(/<div class="kick">([\s\S]*?)<\/div>/) || [])[1] || '');
const h2 = s => txt((s.match(/<h2[^>]*>([\s\S]*?)<\/h2>/) || [])[1] || '');
const all = s => txt(s);
is(h.length > 0 && core.length > 0, '덱 · core 가 있다 (' + F + ')');

console.log('[1] ' + N_SL + '장 · ' + MIN + '분');
is(secs.length === N_SL, '장이 꼭 ' + N_SL + ' (지금 ' + secs.length + ')');
const plan = secs.map(s => { const m = s.match(/<aside class="note"><b>\[(\d+):(\d\d) · (\d+)분\]<\/b>/); return m ? { at: +m[1] * 60 + +m[2], n: +m[3] } : null; });
is(plan.length > 0 && plan.every(Boolean) && plan[0].at === 0 && plan.every((p, i) => i === 0 || p.at === plan[i - 1].at + plan[i - 1].n), '장마다 대본 · 0:00 부터 시각이 앞 장 + 분과 맞물린다');
const tot = plan.reduce((a, p) => a + (p ? p.n : 0), 0);
is(tot === MIN, '합 ' + tot + '분 — 꼭 ' + MIN + '분 (2시간)');
is(new RegExp(N_SL + '장 · ' + tot + '분').test(secs[0] || '') && new RegExp('<title>[^<]*' + tot + '분').test(h), '표지 · 제목의 「' + N_SL + '장 · N분」 이 대본 합과 같다');
is(new RegExp('인쇄하면 ' + N_SL + '쪽').test(secs[0] || ''), '표지 — 인쇄하면 ' + N_SL + '쪽');
const P = (((h.match(/parts:\[([^\]]+)\]/) || [])[1] || '').match(/'[^']+'/g) || []).map(x => x.slice(1, -1));
const used = secs.map(s => (s.match(/data-part="([^"]+)"/) || [])[1]);
is(P.length === N_PART && used.every(u => P.includes(u)) && P.every(p => used.includes(p)), '목차 이름 일곱 — 장마다 그 안 · 빈 갈래 0');
is(P.length === N_PART && /열기/.test(P[0]) && P.slice(1, 6).every((p, i) => p.indexOf('매력' + '①②③④⑤'[i]) === 0) && /연금 = 보험/.test(P[6]), '목차 차례 — 열기 → 매력①~⑤ → 최종 선택 · 연금 = 보험');

console.log('[2] 💡 한 줄로');
let tkBad = 0;
secs.forEach((s, i) => {
  const t = s.match(/<p class="tk"><b>💡 한 줄로<\/b>([\s\S]*?)<\/p>/g) || [];
  if (i === 0) { if (t.length) tkBad++; return; }
  const line = t.length ? txt(t[0].replace(/<b>💡 한 줄로<\/b>/, '')) : '';
  if (t.length !== 1 || line.length < 8 || line.length > 66 || /니다/.test(line)) { tkBad++; console.log('     ' + (i + 1) + '장: ' + line); }
});
is(tkBad === 0, '표지 뺀 장마다 한 줄 하나 · 8~66자 · 해요체');

console.log('[3] 숫자는 표 한 곳');
const win = {};
const ctx = { window: win, document: { querySelectorAll: () => [], addEventListener() {}, readyState: 'loading' }, navigator: {}, console: { log() {}, warn() {}, error() {} }, setTimeout() {}, location: { search: '', hash: '' }, localStorage: { getItem() { return null; }, setItem() {} } };
ctx.self = win;
let okRun = true;
try { vm.runInNewContext(core, ctx); } catch (e) { okRun = false; console.log('     core: ' + e.message); }
const tok = win.paTok || ctx.paTok, FIGS = win.FIGS || ctx.FIGS || {};
is(okRun && typeof tok === 'function', 'core 가 돌고 paTok 이 있다');
const keys = [...new Set((h.match(/data-pa="([a-zA-Z0-9]+)"/g) || []).map(x => x.slice(9, -1)))];
const badKey = keys.filter(k => { let v; try { v = tok && tok(k); } catch (e) { v = ''; } return !v || /NaN|undefined|null/.test(String(v)); });
is(keys.length >= 15 && badKey.length === 0, '[data-pa] ' + keys.length + '가지가 전부 core 에서 값이 나온다' + (badKey.length ? ' — 빈 것: ' + badKey.join(', ') : ''));
const figs = [...new Set((h.match(/data-fig="([^"]+)"/g) || []).map(x => x.slice(10, -1)))];
const noFig = figs.filter(f => !FIGS[f]);
is(figs.length >= 15 && noFig.length === 0, '덱이 부르는 그림 ' + figs.length + '개가 core 에 다 있다' + (noFig.length ? ' — 없는 것: ' + noFig.join(', ') : ''));
const NEW = ['paxLong', 'paxInfl', 'paxHouse', 'paxKinds', 'paxNpRate', 'paxGlide'];
is(NEW.every(f => figs.includes(f) && FIGS[f]), '이 덱의 큰 그림(' + NEW.join(' · ') + ')이 core 에 있고 덱이 부른다');
is(!/<svg[\s>]/.test(h), '덱 안에 손으로 그린 svg 0 — 그림은 core 한 곳에서');

console.log('[4] 이야기 — 웃으며 시작해 보험으로 끝난다');
const first = secs.slice(0, 9).map(all).join(' ');
is(/노후 소개팅/.test(first) && /예금 씨/.test(first) && /주식 씨/.test(first) && /부동산 씨/.test(first) && /연금 씨/.test(first), '처음 아홉 장 — 노후 소개팅 · 참가자 넷(예금 · 주식 · 부동산 · 연금 씨)');
is(/니가 가진 매력이 뭔데/.test(txt(secs[0] || '')) && /니가 가진 매력이 뭔데/.test(first.slice(200)), '표지와 연금 씨 등장 장에 그 질문 「니가 가진 매력이 뭔데?」');
const jokes = secs.filter(s => /😂 웃음/.test(note(s))).length;
const jokesFront = secs.slice(0, 25).filter(s => /😂 웃음/.test(note(s))).length;
is(jokes >= 10 && jokesFront >= 6, '대본에 😂 웃음 줄 ' + jokes + '장 (앞 절반에 ' + jokesFront + ') — 처음은 재밌게');
const np = secs.filter(s => /국민연금/.test(kick(s) + h2(s)) && /화법/.test(kick(s)));
is(np.length >= 3 && /칭찬/.test(np.map(kick).join(' ')) && /빈칸/.test(np.map(kick).join(' ')) && /거절/.test(np.map(kick).join(' ')), '국민연금 화법 — 칭찬 → 빈칸 → 거절 (' + np.length + '장)');
is(secs.some(s => /롤플레이/.test(kick(s) + h2(s)) && /질문/.test(all(s))), '짝 롤플레이 — 질문 하나로 끝내기');
is(secs.some(s => /class="lane3"/.test(s) && /종합과세/.test(all(s)) && /분리과세/.test(all(s)) && /비과세/.test(all(s))), '세 줄 — 종합과세 · 분리과세 · 비과세가 한 장에');
is(secs.some(s => /data-step="infl"/.test(s)) && secs.some(s => /data-fig="paxInfl"/.test(s)), '물가 — 10년 전 1만원 그림 · 물가 계산기');
is(secs.some(s => /data-fig="paxHouse"/.test(s)) && secs.some(s => /분배/.test(h2(s)) && /홍길동/.test(h2(s))), '분배 — 노후의 집 · 홍길동 님의 분배 순서');
const iMask = secs.findIndex(s => /class="mask"/.test(s) && /본명/.test(txt(s)));
const iEnd = secs.findIndex(s => /연금이 아니라/.test(h2(s)) && /보험/.test(h2(s)));
is(iMask > 40 && iEnd > iMask, '반전(가면 → 본명 보험) 다음에 결론 「노후를 지키는 건 연금이 아니라 — 보험」');
is(/연금 = 보험/.test(txt(secs[N_SL - 1] || '')), '마지막 장 — 「연금 = 보험」 으로 닫는다');
is(/홍길동/.test(first) && /가상/.test(first), '주인공 홍길동 님 — 가상 인물이라 밝힌다 (3번)');

console.log('[5] 지어내지 않는다');
const noReq = secs.map((s, i) => [i + 1, all(s.replace(/<aside class="note">[\s\S]*?<\/aside>/, ''))]).filter(([, t]) => /비과세/.test(t) && !/요건 충족 시/.test(t)).map(x => x[0]);
is(noReq.length === 0, '「비과세」 가 보이는 장마다 「요건 충족 시」' + (noReq.length ? ' — 빠진 장: ' + noReq.join(', ') : ''));
const claim = secs.map((s, i) => [i + 1, s]).filter(([, s]) => /비과세 상품이에요/.test(txt(s).replace(/「비과세 상품이에요」 라고 결론으로 말하지 않아요/g, ''))).filter(([, s]) => !/❌/.test(s)).map(x => x[0]);
is(claim.length === 0, '「비과세 상품이에요」 결론은 ❌ 예시 안에서만' + (claim.length ? ' — ' + claim.join(', ') + '장' : ''));
const plain = secs.map(s => txt(s)).join(' ');
const thr = plain.split(/[.!?」]/).filter(x => /비과세|과세|공제|한도|건보|피부양|연금소득|분리/.test(x)).join(' ').match(/[0-9][0-9,]*(천)?만원 ?(이하|이상|초과|넘|까지)|[0-9]+세 ?(이후|부터|까지|이상)|[0-9]+년 ?(이상|유지)|[0-9]+개월/g) || [];
is(thr.length === 0, '문턱 숫자(기준 금액 · 나이 · 기간) 0 — 그해 국세청 · 공단 값으로' + (thr.length ? ' — ' + thr.slice(0, 4).join(' / ') : ''));
const vaFig = ['vaWhat', 'vaVsFixed', 'cvTime', 'scDca', 'cvWhyLoss', 'cvFit', 'paxTime', 'paxDca'];
const vaNo = secs.map((s, i) => [i + 1, s]).filter(([, s]) => vaFig.some(f => s.includes('data-fig="' + f + '"'))).filter(([, s]) => !/원금이? ?보장되지 않|원금 비보장/.test(txt(s))).map(x => x[0]);
is(vaNo.length === 0, '변액 그림이 있는 장마다 원금 비보장' + (vaNo.length ? ' — ' + vaNo.join(', ') + '장' : ''));
const ins = secs.slice(iEnd >= 0 ? iEnd : N_SL - 3);
is(ins.length > 0 && ins.filter(s => !/확인 다섯/.test(kick(s))).every(s => /심사 결과에 따릅니다/.test(txt(s))), '보험 결론 · 클로징 장에 「심사 결과에 따릅니다」');
is(secs.some(s => /평균이라고 끝까지/.test(txt(s))) && secs.some(s => /data-step="gap"/.test(s) && /아무 숫자도 만들지 않/.test(txt(s) + core.slice(core.indexOf('gap:'), core.indexOf('gap:') + 3000))), '평균은 평균이라 밝힌다 · 국민연금 칸이 비면 빈칸을 만들지 않는다 (1번)');

console.log('[6] 출처');
const noSrc = secs.map((s, i) => [i + 1, src(s), s]).filter(([i, t, s]) => i > 1 && t.length < 6 && !/<p class="src"><span data-(px|npt|pa)="[a-zA-Z]+Src"><\/span>/.test(s)).map(x => x[0]);
is(noSrc.length === 0, '표지 뺀 장마다 출처 줄' + (noSrc.length ? ' — 빠진 장: ' + noSrc.join(', ') : ''));
const chan = (h.match(/chan:'([^']+)'/) || [])[1], winn = (h.match(/win:'([^']+)'/) || [])[1];
const others = fs.readdirSync(D).filter(f => /\.html$/.test(f) && D + f !== F).map(f => rd(D + f));
is(!!chan && !!winn && others.every(o => !o.includes("chan:'" + chan + "'") && !o.includes("win:'" + winn + "'")), '발표자 창 이름(' + chan + ' · ' + winn + ')이 다른 덱과 안 겹친다');

console.log('[7] 크게 — 글만 있는 장 0 · 큰 그림 · 실제 기사 · 움직임');
const visual = s => /data-fig="|data-ic="|class="clip|<table|data-sc="|data-step="/.test(s.replace(/<aside class="note">[\s\S]*?<\/aside>/, ''));
const textOnly = secs.map((s, i) => [i + 1, s]).filter(([, s]) => !visual(s)).map(x => x[0]);
is(textOnly.length === 0, '장마다 그림 · 3D 아이콘 · 기사 · 표 · 계산기 중 하나 — 글만 있는 장 0' + (textOnly.length ? ' — ' + textOnly.join(', ') + '장' : ''));
const pax = figs.filter(f => /^pax/.test(f) && FIGS[f]);
is(pax.length >= 15, '글씨까지 크게 새로 그린 그림(pax*) ' + pax.length + '가지 — 15가지 이상');
const clips = h.match(/<div class="clip[^"]*"[\s\S]*?<\/a><\/div>/g) || [];
const clipOk = clips.filter(c => /<div class="cl-h"><b>[^<]{2,}<\/b><span>20[0-9]{2}\.[0-9]{2}\.[0-9]{2}<\/span>/.test(c) && /href="https?:\/\/[^"]+"/.test(c));
const urls = clips.map(c => (c.match(/href="([^"]+)"/) || [])[1]);
const ttl = {}; clips.forEach(c => { const u = (c.match(/href="([^"]+)"/) || [])[1], t = txt((c.match(/<h3>([\s\S]*?)<\/h3>/) || [])[1] || ''); (ttl[u] = ttl[u] || new Set()).add(t); });
is(clips.length >= 10 && clipOk.length === clips.length && Object.values(ttl).every(x => x.size === 1), '실제 기사 오림 ' + clips.length + '장 · 언론사 · 날짜 · 원문 주소가 다 붙고 같은 주소는 같은 제목 (9번)' + (clipOk.length < clips.length ? ' — 빠진 것 ' + (clips.length - clipOk.length) : ''));
const css = (h.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || '';
const anim = (css.match(/animation:[^;}]*[a-z]/g) || []).length, loose = css.split('}').filter(r => /animation:\s*(?!none)[a-z]/.test(r) && !/html:not\(\.still\)|\.shown|\.go /.test(r) && !/@media print/.test(r) && !/animation-delay/.test(r.split('{')[1] || '')).map(r => r.split('{')[0].trim()).filter(x => !/^\.(hero|scene) \.f[2-6]|^\.scene \.b2/.test(x));
is(anim >= 20 && /@media print\{\.s\.x \*\{animation:none!important\}\}/.test(css) && loose.length === 0, '장에 들어오면 움직여요 — 움직임 ' + anim + '곳은 html:not(.still) 안에서만 · 인쇄에서는 멈춤' + (loose.length ? ' — 밖에 있는 것: ' + loose.slice(0, 3).join(' / ') : ''));

console.log(bad ? '\n✗ ' + bad + '가지 어긋남' : '\n✓ 연금, 니가 가진 매력이 뭔데? — 전부 맞아요');
process.exit(bad ? 1 : 0);

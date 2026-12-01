/* talk5.js — 🎙 상품 5분 화법 (판 X642) — 상품전략기(insight) 상품 한 장 · 🎣 문 열기 탭에 붙음

   사장님 말씀 (2026-12-01) 「상품전략에서 상품에 대한 화법도, 더 디테일하게 길게 잡아줘, 5분이상 꽉 채울수 있게」

   ★ 상품 글은 <b>새로 지어내지 않습니다</b> — 그 상품의 칸을 상담 차례로 이어 붙입니다:
       묻는 말 talk_flow · 사례 example.story · 대상 target · 한 줄 easy.one_line · 비유 easy.analogy ·
       지급 방식 easy.how_pays · 핵심 셋 easy.core3 · 비교 easy.vs_similar · 왜 좋은가 why_good ·
       헷갈리는 것 easy.confuse · 조심할 점 cautions · 하면 안 되는 말 easy.mistakes · 거절 objections · 함께 pair_logic.
     숫자는 그 칸에 적힌 것(소식지 · 약관 근거)뿐입니다. 여기서 더하는 글은 <b>분야별 질문 · 다리 말 · 마무리 질문</b>뿐이고
     금액 · 비율 · 기간 같은 사실 숫자는 한 자도 없습니다(근거 없는 숫자 금지 · 「1년, 2년 길어지면」 같은 가정 질문만).
   ★ 설계사 교육용입니다(이 화면은 「판매인 교육용 · 고객 제시 불가」). 사례는 「예를 들어」 가상 사례.
   ★ 저장 없음 · 서버 안 부름. 시간은 글자 수로 어림(말하는 빠르기 1분 330자) — 💡 코칭 메모는 안 셈.
   ★ 이 파일은 kit 원본이고 build.py 가 crm/ 로 복사합니다 — 라이브는 app/insight/talk5.js.  재는 자: CRM scripts/check-talk5.js */
(function (g) {
  'use strict';
  var CPM = 330;   // 1분에 말하는 글자 수(어림)
  function T(f, d) { try { var v = f(); return v == null ? d : v; } catch (e) { return d; } }
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clean(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function end(s) { s = clean(s); return !s ? '' : (/[.?!요다)」”]$/.test(s) ? s : s + '.'); }

  /* ── 분야마다 「상황 묻기」 질문 셋 · 「걱정 키우기」 질문 · 다리 말 — 숫자 없음 ── */
  var CQ = {
    cancer: { q: ['지금 갖고 계신 암보험, 언제쯤 가입하셨어요?', '혹시 그 보험에서 암 진단을 받으면 얼마가 나오는지 기억나세요?', '가족 중에 암으로 치료받으신 분이 계셨어요?'],
      imp: '만약 치료가 1년, 2년 길어지면 그동안 생활비랑 치료비는 어디서 마련하실 것 같으세요?',
      br: '그래서 요즘은 처음 진단비 한 번보다, 치료가 이어지는 동안 버틸 수 있느냐를 더 많이 보세요.' },
    brainheart: { q: ['혹시 혈압이나 콜레스테롤 수치 이야기 들어 보신 적 있으세요?', '지금 보험이 뇌졸중·심근경색만 되는지, 더 넓게 되는지 보신 적 있으세요?', '부모님 중에 뇌나 심장 쪽으로 고생하신 분 계세요?'],
      imp: '쓰러지시고 재활까지 몇 달 일을 못 하시게 되면, 집에서는 누가 그 몫을 메우게 될까요?',
      br: '뇌·심장은 진단 이름이 조금만 달라도 보험금이 갈려서, 범위를 먼저 보는 게 중요해요.' },
    health: { q: ['최근 몇 년 사이에 수술이나 입원하신 적 있으세요?', '실비 말고, 수술할 때 따로 나오는 보험이 있으세요?', '입원하면 실비로 다 해결된다고 생각하셨어요?'],
      imp: '실비는 쓴 만큼 돌려받는 거라, 일을 쉬는 동안 줄어드는 수입은 따로 채워야 하는데 그 부분은 어떻게 하실 생각이세요?',
      br: '그래서 실비 옆에 「수술하면 정해진 돈이 나오는 칸」을 하나 두시는 분이 많아요.' },
    simple: { q: ['혹시 지금 드시는 약이나 꾸준히 다니시는 병원 있으세요?', '예전에 보험 가입하시려다 거절되거나 조건이 붙은 적 있으세요?', '최근에 입원이나 수술하신 건 언제쯤이세요?'],
      imp: '가입을 미루면 나중엔 알릴 게 더 늘어서 오히려 문이 더 좁아질 수 있는데, 괜찮으실까요?',
      br: '요즘은 몇 가지만 물어보고 받아 주는 간편 상품이 있어서, 먼저 들어갈 수 있는지부터 보는 게 순서예요.' },
    care: { q: ['부모님 연세가 어떻게 되세요?', '주변에 요양원이나 간병인을 알아보신 분 계세요?', '나중에 간병이 필요하면 가족 중 누가 돌보게 될지 생각해 보신 적 있으세요?'],
      imp: '간병이 길어지면 돈도 돈이지만 가족 한 사람이 일을 그만두는 경우도 많은데, 그때는 어떻게 하실 것 같으세요?',
      br: '그래서 간병은 「누가 돌보나」를 돈으로 미리 정해 두는 거라고 설명드려요.' },
    annuity: { q: ['은퇴하고 나서 한 달에 얼마 정도 있으면 편하실 것 같으세요?', '국민연금 예상액 확인해 보신 적 있으세요?', '지금 노후 준비는 어디에 얼마씩 하고 계세요?'],
      imp: '은퇴 뒤가 길어질수록 매달 모자라는 돈이 쌓이는데, 그 부분은 어떻게 메우실 생각이세요?',
      br: '노후는 금액보다 「평생 끊기지 않고 들어오는 돈」을 몇 줄 만들어 두느냐가 핵심이에요.' },
    life: { q: ['지금 가족 중에 고객님 수입에 기대는 분이 몇 분이세요?', '대출이나 앞으로 꼭 들어갈 큰돈, 예를 들어 자녀 교육비가 있으세요?', '지금 사망보험금이 얼마 정도 준비돼 있는지 아세요?'],
      imp: '만약 고객님이 안 계시면, 남은 가족이 지금 생활을 몇 년이나 이어 갈 수 있을까요?',
      br: '종신·정기는 나를 위한 게 아니라, 내가 없을 때 가족의 시간을 사 두는 거예요.' },
    dollar: { q: ['자산 중에 달러로 갖고 계신 게 있으세요?', '자녀 유학이나 해외에서 쓸 일 생각해 보신 적 있으세요?', '환율이 오를 때 걱정되셨던 적 있으세요?'],
      imp: '자산이 전부 원화에만 있으면 원화 가치가 떨어질 때 같이 흔들리는데, 그건 괜찮으세요?',
      br: '달러보험은 수익을 노린다기보다, 자산 일부를 다른 통화로 나눠 두는 역할로 보시면 돼요.' },
    driver: { q: ['운전은 매일 하세요, 주말에만 하세요?', '자동차보험 말고 운전자보험 따로 있으세요?', '운전자보험 가입하신 지 오래되셨어요?'],
      imp: '사고가 나서 형사합의나 벌금, 변호사 선임이 필요해지면 그 돈은 자동차보험에서 안 나오는데, 알고 계셨어요?',
      br: '운전자보험은 오래된 것일수록 지금 기준과 한도가 달라서 한 번 맞춰 보시는 게 좋아요.' },
    kids: { q: ['아이가 지금 몇 살이에요?', '아이 보험은 언제, 어떤 걸로 들어 두셨어요?', '아이가 자주 아프거나 병원 다니는 편이에요?'],
      imp: '아이가 크게 아프면 부모님 한 분은 일을 쉬어야 할 수도 있는데, 그 기간은 어떻게 버티실 것 같으세요?',
      br: '어린이보험은 일찍 넣을수록 부담이 적고, 오래 가져가는 게 장점이에요.' },
    etc: { q: ['요즘 보험 중에 가장 신경 쓰이는 게 어떤 거세요?', '지금 갖고 계신 보험은 언제 마지막으로 보셨어요?', '가족 중에 최근에 병원 일이 있었던 분 계세요?'],
      imp: '지금 준비가 비어 있는 곳에서 일이 생기면, 그 돈은 어디서 마련하실 것 같으세요?',
      br: '그래서 오늘은 비어 있는 칸 하나만 같이 찾아보려고 해요.' }
  };

  /* ── 한 상품 → 아홉 마디 ── */
  function build(p) {
    if (!p) return null;
    var pl = p.plus || {}, ez = pl.easy || {}, cu = p.customer || {}, cat = CQ[p.category] ? p.category : 'etc', Q = CQ[cat];
    var tf = (p.talk_flow || []).map(clean).filter(Boolean), M = T(function () { return g.MK_TALK; }, null);
    var hook = '';
    try { var ks = (typeof g.tkCats === 'function') ? g.tkCats(p) : []; if (M && ks.length && M.CATS[ks[0]]) hook = M.CATS[ks[0]].hook || ''; } catch (e) {}
    var S = [], fp = function (t) { return t ? ['fp', end(t)] : null; }, cs = function (t) { return ['cu', t]; }, memo = function (t) { return t ? ['memo', t] : null; };
    var add = function (k, ic, t, sec, aim, L) { L = L.filter(Boolean); if (L.some(function (l) { return l[0] !== 'memo'; })) S.push({ k: k, ic: ic, t: t, sec: sec, aim: aim, L: L }); };

    add('open', '🚪', '문 열기', 30, '팔지 않고, 걱정 하나만 꺼냅니다', [
      hook ? fp(hook) : null,
      fp(tf[0] || Q.q[0]),
      cs('글쎄요, 잘 모르겠는데요.'),
      memo('여기서는 상품 이름을 꺼내지 않아요. 고객이 「모르겠다」 고 하면 성공이에요 — 다음 마디의 문이 열린 거예요.')]);

    add('ask', '🔍', '상황 묻기 — 질문 포인트', 60, '고객이 스스로 말하게 합니다(내가 말하는 시간보다 듣는 시간이 길게)', [
      fp('제가 몇 가지만 여쭤봐도 될까요? 맞고 틀린 건 없어요.'),
      fp(Q.q[0]), fp(Q.q[1]), fp(Q.q[2]),
      memo('대답을 그대로 받아 적으세요. 「그러셨구나」 로 받고, 바로 고치려 들지 않아요.' + (p.target ? ' 이 상품이 맞는 분: ' + clean(p.target) : ''))]);

    var story = clean(T(function () { return p.example.story; }, '')) || clean(cu.c_story);
    add('need', '💥', '니즈환기 — 걱정 키우기', 90, '「나도 그럴 수 있겠다」 를 고객 입으로 듣습니다', [
      fp(tf[1]),
      story ? fp('예를 들어 이런 경우가 있어요. ' + story) : null,
      fp(Q.imp),
      cs('듣고 보니 그 부분은 생각을 못 했네요.'),
      fp(Q.br),
      memo('숫자는 화면에 적힌 출처(소식지 · 국가 통계)가 있는 것만 말하세요. 사례는 「예를 들어」 로 — 실제 고객 이야기처럼 말하지 않아요.')]);

    var hp = (ez.how_pays || []).map(clean).filter(Boolean);
    add('intro', '💡', '상품 소개 — 쉽게', 90, '비유 하나 · 언제 얼마 나오나 · 기억할 셋', [
      fp(ez.one_line ? '이 상품을 한 줄로 말씀드리면요. ' + ez.one_line : (p.why_good || '')),
      ez.analogy ? fp('쉽게 비유하면 ' + ez.analogy) : null,
      hp.length ? fp('돈이 나오는 순서로 보면요') : null]
      .concat(hp.map(function (x, i) { return fp((i ? '그다음, ' : '먼저, ') + x.replace(/^[①-⑳\d.)\s]+/, '')); }))
      .concat((ez.core3 || []).length ? [fp('딱 세 가지만 기억하시면 돼요')] : [])
      .concat((ez.core3 || []).slice(0, 3).map(function (x, i) { return fp(['첫째', '둘째', '셋째'][i] + ', ' + clean(x)); }))
      .concat([memo('한 문장 말하고 고객 얼굴을 보세요. 「여기까지 괜찮으세요?」 한 번이면 이해도가 확 올라가요.')]));

    /* 📋 특징 하나씩 — key_features(소식지) 가운데 고객에게 해도 되는 말만. 업셀링 · 히트 · 시책 같은 판매 쪽 말은 빼고 */
    var kf = (p.key_features || []).map(clean).filter(function (x) { return x && !/업셀|히트|시책|수수료|판매|GA|리크루|인센/.test(x); }).slice(0, 4);
    var NO = ['첫째', '둘째', '셋째', '넷째'];
    add('feat', '📋', '특징 하나씩 짚기', 60, '설계서를 같이 보면서 한 줄씩 손가락으로 짚어 줍니다', [
      kf.length ? fp('이 상품에서 눈여겨보실 점을 하나씩 짚어 드릴게요.') : null]
      .concat(kf.map(function (x, i) { return fp(NO[i] + ', ' + x); }))
      .concat([
        p.premium_example ? fp('보험료는 소식지 예시로 보면 ' + clean(p.premium_example) + ' 정도예요. 나이랑 설계에 따라 달라서, 정확한 건 설계서로 보여 드릴게요') : null,
        memo('특징 문장은 소식지에 적힌 그대로예요. 괄호 안 출처가 있으면 출처까지 같이 말하세요.')]));

    add('vs', '⚖️', '왜 이 상품인가 — 비교', 40, '다른 것과 무엇이 다른지 한 가지만', [
      fp(ez.vs_similar ? '비슷한 상품이 많은데요, ' + ez.vs_similar : ''),
      fp(p.why_good ? '그래서 고객님 입장에서 좋은 점은 이거예요. ' + p.why_good : ''),
      memo('다른 회사를 깎아내리지 않아요. 「다르다」 까지만 말해요.')]);

    var cf = (ez.confuse || []).filter(function (x) { return x && x.q && x.a; });
    add('confuse', '🙋', '헷갈리는 것 미리 풀기', 40, '고객이 묻기 전에 먼저 꺼냅니다', cf.length ? [
      fp('이 상품 보시는 분들이 많이 물어보시는 게 있어요.')].concat(
      cf.reduce(function (a, x) { a.push(['cu', clean(x.q)]); a.push(fp(x.a)); return a; }, [])) : []);

    var ca = (p.cautions || []).map(clean).filter(Boolean);
    var cn = (Array.isArray(cu.c_not) ? cu.c_not : (cu.c_not ? [cu.c_not] : [])).map(clean).filter(Boolean);
    add('honest', '⚠️', '솔직하게 — 꼭 같이 볼 것', 30, '불리한 조건을 먼저 말하면 믿음이 생깁니다', [
      fp(cn.length ? '꼭 말씀드려야 할 게 있어요' : '좋은 점만 말씀드리면 안 되니까요, 가입 전에 약관으로 같이 짚어 볼 부분도 있어요')]
      .concat(cn.slice(0, 4).map(function (x) { return fp(x); }))
      .concat([
      ca.length ? memo('설계사가 확인할 것 — ' + ca.join(' / ')) : null,
      (ez.mistakes || []).length ? memo('이렇게 말하면 안 돼요 — ' + (ez.mistakes || []).map(clean).join(' / ')) : null]));

    var ob = (p.objections || []).filter(function (o) { return o && o.q && o.a; });
    add('obj', '🛡️', '거절이 오면', 60, '반박하지 않고, 먼저 인정하고, 질문으로 돌려줍니다', ob.length ? ob.reduce(function (a, o) { a.push(['cu', clean(o.q)]); a.push(fp(o.a)); return a; }, [])
      .concat([memo('「그렇죠」 로 먼저 받고 답하세요. 거절은 「싫다」 가 아니라 「아직 모르겠다」 예요.')]) : []);

    add('close', '🤝', '마무리 — 다음 약속', 40, '결정을 조르지 않고 「다음 한 걸음」 만 정합니다', [
      fp(tf[2]), fp(tf[3]),
      p.pair_logic ? fp('그리고 같이 보시면 좋은 게 있어요. ' + p.pair_logic) : null,
      fp('지금 갖고 계신 보험이랑 같이 놓고 보면 금방 정리돼요. 이번 주 수요일이나 목요일 중에 언제가 편하세요?'),
      memo('날짜를 두 개 드리고 고르시게 해요. 「생각해 볼게요」 가 나오면 「어느 부분이 제일 걸리세요?」 한 번만 더 여쭤요.')]);

    var chars = 0;
    S.forEach(function (s) { s.chars = 0; s.L.forEach(function (l) { if (l[0] !== 'memo') s.chars += clean(l[1]).length; }); chars += s.chars; });
    return { p: p, S: S, chars: chars, sec: Math.round(chars / CPM * 60) };
  }
  function mmss(sec) { var m = Math.floor(sec / 60), s = sec % 60; return m + '분' + (s ? ' ' + s + '초' : ''); }
  function text(R) {
    return '[5분 화법] ' + R.p.company + ' ' + R.p.name + ' · 약 ' + mmss(R.sec) + '\n(설계사 교육용 — 숫자는 약관·설계서로 확인 뒤 말하기)\n\n' +
      R.S.map(function (s, i) {
        return (i + 1) + '. ' + s.t + ' (' + s.sec + '초) — ' + s.aim + '\n' + s.L.map(function (l) {
          return (l[0] === 'fp' ? '설계사: ' : l[0] === 'cu' ? '고객: ' : '  💡 ') + clean(l[1]);
        }).join('\n');
      }).join('\n\n');
  }

  /* ── 화면 ── */
  function css() {
    if (document.getElementById('t5css')) return;
    var st = document.createElement('style'); st.id = 't5css';
    st.textContent =
      '.t5c{border:1.5px solid var(--t-point,#1A56DB)}.t5c .t5m{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}' +
      '.t5c .t5m span{font-size:12.5px;font-weight:700;padding:4px 9px;border-radius:999px;background:var(--t-point-l,#EBF3FF);color:var(--t-point,#1A56DB)}' +
      '.t5c .t5p{font-size:14.5px;line-height:1.65;color:var(--t-ink,#191F28);background:var(--t-bg-3,#F7F9FA);border-radius:12px;padding:10px 12px}' +
      '#t5{position:fixed;inset:0;z-index:9999;background:var(--t-bg,#F2F4F6);overflow:auto;display:none;-webkit-overflow-scrolling:touch}#t5.on{display:block}' +
      '#t5 .t5top{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:8px;padding:10px 12px;background:#fff;border-bottom:1px solid var(--t-line,#E5E8EB)}' +
      '#t5 .t5top b{flex:1;min-width:0;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '#t5 .t5x{min-width:44px;min-height:44px;border:0;background:none;font-size:20px;cursor:pointer}' +
      '#t5 .t5b{min-height:40px;padding:0 12px;border:0;border-radius:10px;background:var(--t-point-l,#EBF3FF);color:var(--t-point,#1A56DB);font:inherit;font-size:13px;font-weight:800;cursor:pointer;white-space:nowrap}' +
      '#t5 .t5w{max-width:760px;margin:0 auto;padding:14px 12px 60px}' +
      '#t5 .t5h{font-size:21px;font-weight:800;letter-spacing:-.4px;line-height:1.35}#t5 .t5s{font-size:13px;color:var(--t-sub,#636C78);margin-top:4px;line-height:1.6}' +
      '#t5 .t5bar{display:flex;height:8px;border-radius:8px;overflow:hidden;margin:12px 0 4px;gap:2px}#t5 .t5bar i{display:block;background:var(--t-point,#1A56DB);opacity:.35}#t5 .t5bar i:nth-child(odd){opacity:.75}' +
      '#t5 .t5sec{background:#fff;border-radius:18px;margin-top:12px;overflow:hidden}' +
      '#t5 .t5sh{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;padding:12px 14px;border:0;background:none;font:inherit;text-align:left;cursor:pointer}' +
      '#t5 .t5sh .n{flex:none;width:28px;height:28px;border-radius:50%;background:var(--t-point,#1A56DB);color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
      '#t5 .t5sh .tt{flex:1;min-width:0}#t5 .t5sh .tt b{display:block;font-size:16px}#t5 .t5sh .tt small{display:block;font-size:12.5px;color:var(--t-sub,#636C78);margin-top:2px}' +
      '#t5 .t5sh .tm{flex:none;font-size:12px;font-weight:800;color:var(--t-point,#1A56DB)}' +
      '#t5 .t5in{padding:0 14px 14px}#t5 .t5sec.off .t5in{display:none}' +
      '#t5 .l{display:flex;gap:8px;margin-top:8px}#t5 .l i{flex:none;font-style:normal;font-size:11px;font-weight:800;padding:3px 7px;border-radius:7px;height:fit-content;margin-top:2px}' +
      '#t5 .l span{font-size:15.5px;line-height:1.7;color:var(--t-ink,#191F28)}' +
      '#t5 .l.fp i{background:var(--t-point,#1A56DB);color:#fff}#t5 .l.cu i{background:#FFF4E5;color:#B45309}#t5 .l.cu span{color:#8A5A12;font-weight:600}' +
      '#t5 .l.memo{background:var(--t-bg-3,#F7F9FA);border-radius:12px;padding:9px 11px}#t5 .l.memo i{background:#E8F7EF;color:#047857}#t5 .l.memo span{font-size:13.5px;color:var(--t-ink-2,#4E5968)}' +
      '#t5 .t5note{margin-top:14px;font-size:12.5px;color:var(--t-sub,#636C78);line-height:1.7}' +
      '@media print{body.t5on>*:not(#t5){display:none!important}body.t5on #t5 .t5top{display:none}body.t5on #t5{position:static;overflow:visible}}';   /* 화법 창을 열었을 때만 — 안 열면 상품전략기 인쇄 그대로 */
    document.head.appendChild(st);
  }
  var CUR = null;
  function cardHtml(p) {
    var R = build(p); if (!R || !R.S.length) return '';
    var first = R.S[0].L.filter(function (l) { return l[0] === 'fp'; }).map(function (l) { return clean(l[1]); }).slice(0, 2).join(' ');
    return '<div class="card t5c"><div class="ct">🎙 5분 화법 <small>처음부터 끝까지 — 그대로 읽어도 돼요</small></div>' +
      '<div class="t5m"><span>⏱ 약 ' + mmss(R.sec) + '</span><span>' + R.S.length + '마디</span><span>질문 · 니즈환기 · 거절까지</span></div>' +
      '<div class="t5p">“' + E(first) + '”</div>' +
      '<button class="btn w" style="margin-top:10px" onclick="t5Open(\'' + E(p.id) + '\')">🎙 5분 화법 펴기</button></div>';
  }
  function open(id) {
    var p = T(function () { return g.byId ? g.byId(id) : null; }, null) || T(function () { return byId(id); }, null);
    var R = build(p); if (!R) return;
    CUR = R; css();
    var box = document.getElementById('t5');
    if (!box) { box = document.createElement('div'); box.id = 't5'; document.body.appendChild(box); }
    var nmx = T(function () { return nm(p); }, p.name);
    var tot = R.S.reduce(function (a, s) { return a + s.chars; }, 0) || 1;
    box.innerHTML = '<div class="t5top"><button class="t5x" onclick="t5Close()" aria-label="닫기">←</button><b>🎙 ' + E(nmx) + '</b>' +
      '<button class="t5b" onclick="t5All()">모두 펴기</button><button class="t5b" onclick="t5Copy()">📋 복사</button></div>' +
      '<div class="t5w"><div class="t5h">' + E(p.company) + ' · ' + E(nmx) + '</div>' +
      '<div class="t5s">⏱ 약 <b>' + mmss(R.sec) + '</b> · ' + R.S.length + '마디 — 설계사 말(파랑) · 고객 예상 반응(주황) · 💡 코칭 메모(소리 내어 읽지 않음)</div>' +
      '<div class="t5bar">' + R.S.map(function (s) { return '<i style="flex:' + Math.max(s.chars, 40) + '" title="' + E(s.t) + '"></i>'; }).join('') + '</div>' +
      R.S.map(function (s, i) {
        return '<div class="t5sec" id="t5s' + i + '"><button class="t5sh" onclick="t5Tog(' + i + ')"><span class="n">' + (i + 1) + '</span>' +
          '<span class="tt"><b>' + s.ic + ' ' + E(s.t) + '</b><small>🎯 ' + E(s.aim) + '</small></span><span class="tm">' + mmss(Math.max(10, Math.round(s.chars / CPM * 60))) + '</span></button>' +
          '<div class="t5in">' + s.L.map(function (l) {
            return '<div class="l ' + l[0] + '"><i>' + (l[0] === 'fp' ? '설계사' : l[0] === 'cu' ? '고객' : '💡') + '</i><span>' + E(clean(l[1])) + '</span></div>';
          }).join('') + '</div></div>';
      }).join('') +
      '<div class="t5note">이 화법은 그 상품의 소식지 · 약관 분석 칸을 상담 차례로 이은 것이에요. 숫자는 화면에 적힌 근거가 있는 것만 들어 있어요 — 보장 범위 · 금액은 약관 · 설계서로 확인한 뒤 말하세요. 사례는 교육용 예시예요.</div></div>';
    box.classList.add('on'); box.scrollTop = 0; document.body.classList.add('t5on');
  }
  function wrap() {
    if (typeof g.openP === 'function' && !g.openP._t5) {
      var O = g.openP;
      g.openP = function (id) {
        var r = O.apply(this, arguments);
        try {
          var p = byId(id), sh = document.getElementById('sheet'), main = sh && sh.querySelector('.tm-main');
          var h = cardHtml(p);
          if (main && h) {
            var first = main.querySelector('.card');
            var d = document.createElement('div'); d.innerHTML = h;
            if (first) main.insertBefore(d.firstChild, first); else main.appendChild(d.firstChild);
          }
        } catch (e) {}
        return r;
      };
      g.openP._t5 = 1;
    }
    if (typeof g.tkOutHTML === 'function' && !g.tkOutHTML._t5) {
      var K = g.tkOutHTML;
      g.tkOutHTML = function () {
        var h = K.apply(this, arguments);
        try { var n = g.tkNow ? g.tkNow() : null; if (n && n.p) { css(); h = cardHtml(n.p) + h; } } catch (e) {}
        return h;
      };
      g.tkOutHTML._t5 = 1;
    }
  }
  g.t5Open = open;
  g.t5Close = function () { var b = document.getElementById('t5'); if (b) b.classList.remove('on'); document.body.classList.remove('t5on'); };
  g.t5Tog = function (i) { var s = document.getElementById('t5s' + i); if (s) s.classList.toggle('off'); };
  g.t5All = function () { document.querySelectorAll('#t5 .t5sec').forEach(function (s) { s.classList.remove('off'); }); };
  g.t5Copy = function () {
    if (!CUR) return;
    var t = text(CUR), ok = function () { T(function () { g.toast('5분 화법을 복사했어요'); }); };
    var fb = function () { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) {} a.remove(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, fb); else fb();
  };
  g.TALK5 = { build: build, text: text, cardHtml: cardHtml, CQ: CQ, CPM: CPM, wrap: wrap };
  css(); wrap();
})(typeof window !== 'undefined' ? window : this);

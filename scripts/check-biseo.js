/* =====================================================================
   scripts/check-biseo.js — 재는 자 : 오늘의 비서 「따라가기」

     node scripts/check-biseo.js        (checks.tsv 맨 끝 한 줄)

   견본 자료(app/biseo-follow.sample.js)로 돌립니다 — 본체 자료를 안 건드립니다.
   ===================================================================== */
(function (G) {
  'use strict';

  function run(BSF, SAMPLE, srcTxt) {
    var out = [];
    function ok(name, pass, info) { out.push({ name: name, pass: !!pass, info: info || '' }); }
    function fresh(opt) {
      SAMPLE.install(G, opt || {});
      return BSF.createFlow({ now: function () { return new Date('2026-12-21T08:20:00'); } });
    }
    function upTo(F, id) {   /* id 카드 앞까지 「했어요」 (전화는 체크 뒤 다 걸었어요) */
      var c, g = 0;
      while ((c = F.current()) && c.id !== id && g++ < 50) {
        if (c.kind === 'ta' || c.kind === 'sub') (c.names || []).forEach(function (r) { F.tick(c.id, r.cid); });
        F.yes(c.id);
      }
      return F.current();
    }
    function askP(html) { var m = html.match(/data-ask="오늘600" data-p="(\d+)"/); return m ? +m[1] : null; }

    return Promise.resolve()

    /* 1. 비서 화면을 열면 따라가기 첫 장이 선다 */
    .then(function () {
      var F = fresh();
      return F.load().then(function () {
        var am = F.html().replace(/<br>/g, ' ').replace(/\s+/g, ' ');
        ok('1a 첫 화면 = 인사 「오늘 영업, 제가 도와드릴게요?」', /오늘 영업, 제가 도와드릴게요\?/.test(am) && /data-stage="am"/.test(am));

        /* ★ 머리띠를 대신한다 (사장님 2026-12-20 「머리띠를 대신하는걸로 가고 눈썹글도 빼줘」).
             ⓐ 눈썹글이 없어야 하고  ⓑ 머리띠가 지던 말 둘은 사라지면 안 됩니다.
             ⚠ 클래스 이름이 아니라 **눈에 보이는 글자**로 잽니다 (8번). */
        ok('1f 눈썹글 「오늘의 비서」가 없다 (화면 제목과 두 번 서지 않게)', !/오늘의 비서/.test(am), am.slice(0, 90));
        ok('1g 머리띠가 지던 말 ① 브리핑 이름 · 날짜가 선다',
           am.indexOf(G.osBriefLabel(G.osBriefKind()) + ' · ' + G.osTodayStr()) > 0,
           G.osBriefLabel(G.osBriefKind()) + ' · ' + G.osTodayStr());
        /* 머리띠를 대신하는 까닭이 「인사가 두 번 서지 않게」이므로, 그것을 잽니다.
           ⚠ 머리띠의 「AI 없이 실제 데이터 집계」 한 줄은 일부러 **안 옮겼습니다** —
             화면 부제가 이미 그 말을 합니다. 붙이는 판에서 부제를 남기는지는
             거기 자(본체를 보는 자)가 잽니다. 여기서 흉내 내지 않습니다 (0-2번 · 테두리). */
        ok('1h 인사가 한 번만 선다 (머리띠를 대신하므로)',
           am.split('오늘 영업,').length - 1 === 1, am.split('오늘 영업,').length - 1 + '번');
        if (srcTxt) ok('1i 어느 걸음에서도 눈썹글을 찍지 않는다 (로딩 뼈대까지)', srcTxt.indexOf('>오늘의 비서<') < 0);
        F.start();
        var h = F.html(), c = F.current();
        ok('1b 시작하면 첫 카드가 선다', c && /class="bsf-panel bsf-card"/.test(h) && h.indexOf('data-card="' + c.id + '"') > 0, c && c.id);
        ok('1c 카드는 시각 차례 (첫 장 = 출근 직후 청구 보완)', c && c.kind === 'clm' && c.t === '08:40', c && (c.t + ' ' + c.kind));
        var ts = F.cards.filter(function (x) { return x.kind !== 'pm'; }).map(function (x) { return x.slot; });
        ok('1d 시각이 거꾸로 가지 않는다', ts.every(function (t, i) { return !i || ts[i - 1] <= t; }), F.cards.map(function (x) { return x.t + x.kind; }).join(' '));
        ok('1e 마지막 장 = 퇴근 전 브리핑', F.cards[F.cards.length - 1].kind === 'pm');
      });
    })

    /* 2. 「했어요」 → 점수는 c6Data() 한 곳 · 따라가기 수 = c6Data 수 */
    .then(function () {
      var F = fresh();
      return F.load().then(function () {
        F.start();
        var c = upTo(F, 'deliv:k-deliv-choi');
        var p0 = G.c6Data().p;
        F.yes(c.id);
        var p1 = G.c6Data().p, shown = askP(F.html());
        ok('2a 했어요 → c6Did 가 불려 c6Data 가 오른다 (+' + c.p + 'P)', p1 - p0 === c.p, p0 + '→' + p1);
        ok('2b 따라가기 data-ask="오늘600" 수 = c6Data().p', shown === p1, 'shown ' + shown + ' / c6Data ' + p1);
        ok('2c 따라가기는 점수를 따로 담지 않는다 (fw 에 p 없음)', !('p' in F.ctx.fw) && JSON.stringify(F.ctx.fw).indexOf('"p"') < 0);
      });
    })

    /* 3. 「못 했어요」 → 바로 다음 장 = 대신 전화 N통 (N = 못 한 카드 점수, ≤5) */
    .then(function () {
      var F = fresh();
      return F.load().then(function () {
        F.start();
        var ct = upTo(F, 'ct:k-ct-lee');
        F.no(ct.id);
        var nx = F.current(), want = Math.min(BSF.SUB_MAX, ct.p);
        ok('3a 계약 못 했어요 → 다음 장이 「대신 전화」', nx && nx.kind === 'sub', nx && nx.id);
        ok('3b N = 못 한 점수 ' + ct.p + 'P → ' + want + '통 (≤5)', nx && nx.n === want && nx.names.length <= want, nx && (nx.n + '통 · 명단 ' + nx.names.length));
        ok('3c 대신 전화 명단은 전화 카드 분들과 겹치지 않는다', nx && nx.names.every(function (r) { var ta = F.byId('ta'); return !ta || ta.names.every(function (t) { return t.cid !== r.cid; }); }));

        /* 4. 계약 못 했으면 같은 분 소개 카드가 빠진다 */
        ok('4  계약 못 했어요 → 같은 분 소개 카드가 줄에서 빠진다', !F.cards.some(function (x) { return x.kind === 'ref' && x.cid === ct.cid; }));

        /* 폰 · PC 이어짐 — 같은 하루 줄(c6Sv)에서 다시 읽으면 같은 자리 */
        var cur = F.current().id, F2 = BSF.createFlow({ now: function () { return new Date('2026-12-21T12:00:00'); } });
        return F2.load().then(function () {
          ok('3d 다시 열어도 같은 카드에서 이어진다 (fw = c6Sv 하루 줄)', F2.current() && F2.current().id === cur && F2.ctx.fw.add.length === 1, cur + ' / ' + (F2.current() && F2.current().id));
        });
      });
    })

    /* 3e. 상담 못 했어요 (3P) → 3통 */
    .then(function () {
      var F = fresh();
      return F.load().then(function () {
        F.start();
        var c = upTo(F, 'cho:k-cho-kim'); F.no(c.id);
        ok('3e 초회상담 못 했어요 (3P) → 대신 전화 3통', F.current().kind === 'sub' && F.current().n === 3, F.current().id + ' ' + F.current().n);
      });
    })

    /* 5. 밤사이 상담 준비가 없는 고객 → 「먼저 확인할 것」 없음 (지어내지 않음) */
    .then(function () {
      var F = fresh();
      return F.load().then(function () {
        F.start();
        var withPrep = upTo(F, 'cho:k-cho-kim'), h1 = F.html();
        ok('5a 준비 있는 분은 「먼저 확인할 것 · 꺼내지 말 것」이 보인다', /먼저 확인할 것/.test(h1) && /꺼내지 말 것/.test(h1), withPrep.id);
        F.yes(withPrep.id);
        var noPrep = upTo(F, 'cho:k-cho-park'), h2 = F.html();
        ok('5b 준비 없는 분은 「먼저 확인할 것」 글이 없다', noPrep && noPrep.id === 'cho:k-cho-park' && !/먼저 확인할 것/.test(h2) && /준비 카드가 아직 없어요/.test(h2));
      });
    })

    /* 6. 청구 보완 0건이면 청구 카드 없음 */
    .then(function () {
      var F = fresh({ claims0: true });
      return F.load().then(function () {
        ok('6  청구 보완 0건 → 청구 카드가 없다', !F.cards.some(function (x) { return x.kind === 'clm'; }));
      });
    })

    /* 7. 기한 오늘 · 재연락 꼬리표 · 이렇게 말해요(c6How) */
    .then(function () {
      var F = fresh();
      return F.load().then(function () {
        var ct = F.byId('ct:k-ct-lee'), ta = F.byId('ta');
        ok('7a 청약 기한 오늘 → 계약 카드에 「기한 오늘」', ct && ct.due);
        ok('7b 전화 카드 맨 위 = 재연락 분', ta && ta.names[0].tag === '재연락' && ta.names[1].tag === '재연락');
        F.start(); upTo(F, 'deliv:k-deliv-choi');
        ok('7c 「이렇게 말해요」 = c6How 문구 그대로', F.html().indexOf(G.c6How('deliv', 'k-deliv-choi')) > 0);
      });
    })

    /* 8. 글씨 15px 아래 없음 (CSS 안에서) */
    .then(function () {
      var small = (BSF.CSS.match(/font-size:\s*(\d+(?:\.\d+)?)px/g) || []).filter(function (s) { return parseFloat(s.replace(/[^\d.]/g, '')) < 15; });
      ok('8  CSS 에 15px 아래 글씨 없음', small.length === 0, small.join(' '));
    })

    .then(function () { return out; });
  }

  var API = { run: run };
  G.CHECK_BISEO = API;

  if (typeof module !== 'undefined' && module.exports && typeof require !== 'undefined' && require.main === module) {
    var path = require('path');
    var BSF = require(path.join(__dirname, '..', 'app', 'biseo-follow.js'));
    var SAMPLE = require(path.join(__dirname, '..', 'app', 'biseo-follow.sample.js'));
    var SRC = require('fs').readFileSync(path.join(__dirname, '..', 'app', 'biseo-follow.js'), 'utf8');
    run(BSF, SAMPLE, SRC).then(function (r) {
      var bad = r.filter(function (x) { return !x.pass; });
      r.forEach(function (x) { console.log((x.pass ? '  ✓ ' : '  ✗ ') + x.name + (x.pass ? '' : ' ← ' + x.info)); });
      console.log(bad.length ? '\ncheck-biseo: ' + bad.length + '개 틀림' : '\ncheck-biseo: ' + r.length + '개 다 맞음');
      process.exit(bad.length ? 1 : 0);
    });
  } else if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);

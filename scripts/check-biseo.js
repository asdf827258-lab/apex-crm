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
    function arr(a) { return Array.isArray(a) ? a : []; }
    function txt(h) { return String(h || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' '); }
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
        var p0 = G.HOME_V2.c6Data().p;
        F.yes(c.id);
        var p1 = G.HOME_V2.c6Data().p, shown = askP(F.html());
        ok('2a 했어요 → c6Did 가 불려 c6Data 가 오른다 (+' + c.p + 'P)', p1 - p0 === c.p, p0 + '→' + p1);
        ok('2b 따라가기 data-ask="오늘600" 수 = HOME_V2.c6Data().p', shown === p1, 'shown ' + shown + ' / c6Data ' + p1);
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
        ok('3b N = 못 한 점수 ' + ct.p + 'P → ' + want + '통 (≤5)', !!(nx && nx.kind === 'sub' && nx.n === want && arr(nx.names).length <= want), nx ? (nx.kind + ' · ' + nx.n + '통 · 명단 ' + arr(nx.names).length) : '다음 장이 없음');
        ok('3c 대신 전화 명단은 전화 카드 분들과 겹치지 않는다', nx && arr(nx.names).length > 0 && arr(nx.names).every(function (r) { var ta = F.byId('ta'); return !ta || ta.names.every(function (t) { return t.cid !== r.cid; }); }));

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
        /* ⚠ 판 X1120 — 「3P」 를 못 박아 두었더니 본체 초회상담이 <b>4P</b> 라 울었습니다.
           자가 지키려던 것은 숫자 3 이 아니라 <b>「못 한 점수만큼 통수(≤5)」</b> 입니다 — 그것을 잽니다 (8번). */
        var want = Math.min(BSF.SUB_MAX, c.p);
        ok('3e 초회상담 못 했어요 (' + c.p + 'P) → 대신 전화 ' + want + '통',
           F.current().kind === 'sub' && F.current().n === want, F.current().id + ' ' + F.current().n + ' (바라던 ' + want + ')');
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
        ok('7c 「이렇게 말해요」 = c6How 문구 그대로', F.html().indexOf(G.HOME_V2.c6How('deliv', 'k-deliv-choi')) > 0);
      });
    })

    /* 8. 글씨 15px 아래 없음 (CSS 안에서) */
    .then(function () {
      var small = (BSF.CSS.match(/font-size:\s*(\d+(?:\.\d+)?)px/g) || []).filter(function (s) { return parseFloat(s.replace(/[^\d.]/g, '')) < 15; });
      ok('8  CSS 에 15px 아래 글씨 없음', small.length === 0, small.join(' '));
    })

    /* 9. ★★ 따라만 가면 하루가 닫히나 (사장님 2026-12-20 「한장도 빠짐없이 돌려봐
          따라만 가면 해결이 되는지」) — 한 장도 안 빼고 눌러 끝까지 갑니다. */
    .then(function () {
      var F = fresh(), spy = [], real = G.hdbCall;      /* 덮지 않고 지나가게 — 덮으면 견본 장부가 안 쌓입니다 */
      G.hdbCall = function (cid, res) { spy.push(cid + ':' + res); return real(cid, res); };
      return F.load().then(function () {
        F.start();
        var g = 0, c, taGain = 0;
        while (F.stage() === 'card' && g++ < 40) {
          c = F.current();
          if (c.kind === 'ta' || c.kind === 'sub') {
            /* ⚠ 자료(allTicked)가 아니라 **눈에 보이는 단추**로 잽니다 (8번). */
            var h0 = F.html(), off = /data-bs="yes"[^>]*disabled/.test(h0);
            ok('9c [' + c.id + '] 한 통도 안 적었으면 「다 걸었어요」 단추가 안 눌린다', off,
               off ? '' : '그냥 눌린다');
            var p0 = F.score().p;
            c.names.forEach(function (r) { F.tick(c.id, r.cid, '상담'); });
            taGain = F.score().p - p0;
            ok('9b [' + c.id + '] 전화 ' + c.names.length + '명을 적으면 그만큼 점수가 오른다 (+' + taGain + 'P)',
               taGain === c.names.length, '+' + taGain + 'P');
            ok('9f [' + c.id + '] 한 번 적은 통화는 지워지지 않는다',
               (F.tick(c.id, c.names[0].cid), F.allTicked(c)));
          }
          F.yes(c.id);
        }
        var sc = F.score();
        ok('9a ★ 따라만 가면 목표에 닿는다 — ' + sc.p + '/' + sc.goal + 'P', sc.p >= sc.goal, sc.p + '/' + sc.goal + 'P');
        ok('9  따라만 가면 퇴근 전 브리핑까지 간다', F.stage() === 'pm', F.stage());
        ok('9d 통화는 따라가기가 세지 않는다 — 본체 hdbCall 을 부른다 (' + spy.length + '번)',
           spy.length > 0 && spy.every(function (x) { return /:(부재|상담)$/.test(x); }), spy.join(' '));
      });
    })

    /* 9e. 못 했어요 → 대신 전화를 다 적으면 잃은 점수가 메워지나 */
    .then(function () {
      var F = fresh();
      return F.load().then(function () {
        F.start();
        var g = 0, c; while ((c = F.current()) && c.kind !== 'ct' && g++ < 20) {
          if (c.kind === 'ta') c.names.forEach(function (r) { F.tick(c.id, r.cid, '상담'); });
          F.yes(c.id);
        }
        var lost = c.p, p0 = F.score().p;
        F.no(c.id);
        var sub = F.current();
        if (!sub || sub.kind !== 'sub') {
          ok('9e 계약 ' + lost + 'P 를 못 하면 대신 전화가 바로 다음 장에 끼어든다', false,
             '다음 장이 ' + (sub ? sub.kind : '없음'));
        } else {
          arr(sub.names).forEach(function (r) { F.tick(sub.id, r.cid, '부재'); });
          var got = F.score().p - p0;
          ok('9e 계약 ' + lost + 'P 를 못 해도 대신 전화 ' + sub.n + '통으로 ' + got + 'P 를 메운다',
             got === Math.min(BSF.SUB_MAX, lost), '+' + got + 'P');
        }
      });
    })

    /* 9g. 전부 「못 했어요」 여도 길이 안 끊긴다 */
    .then(function () {
      var F = fresh();
      return F.load().then(function () {
        F.start();
        var g = 0, stuck = '';
        while (F.stage() === 'card' && g++ < 60) {
          var c = F.current(); F.no(c.id);
          if (F.current() && F.current().id === c.id) { stuck = c.id; break; }
        }
        ok('9g 전부 「못 했어요」 여도 갇히지 않고 퇴근 전까지 간다', !stuck && F.stage() === 'pm', stuck || F.stage());
      });
    })

    /* 9h. 한 통 적었다고 머리글·분모가 줄지 않는다 — 600클럽의 「통화 N통」 은
           남은 통이라 적을수록 줄어듭니다. 그 수를 그대로 쓰면 사장님 눈앞에서
           「전화 5통」 이 「4통」 이 되고 명단에서 사람이 사라집니다 (0-1번).
       ★ 눈에 보이는 결과로 잽니다 — 머리글 글자와 「걸었어요 x / N」 의 N (8번). */
    .then(function () {
      var F = fresh();
      return F.load().then(function () {
        F.start();
        var ta = upTo(F, 'ta'); if (!ta) { ok('9h 한 통 적어도 「전화 N통」 이 그대로다', false, '전화 카드가 없습니다'); return; }
        var h0 = F.html(), t0 = (txt(h0).match(/전화\s*(\d+)\s*통/) || [])[1], d0 = (txt(h0).match(/걸었어요\s*\d+\s*\/\s*(\d+)/) || [])[1];
        var who = arr(ta.names)[0];
        F.tick(ta.id, who && who.cid, '상담');
        var h1 = F.html(), t1 = (txt(h1).match(/전화\s*(\d+)\s*통/) || [])[1], d1 = (txt(h1).match(/걸었어요\s*(\d+)\s*\/\s*(\d+)/) || []);
        ok('9h 한 통 적어도 머리글 「전화 ' + t0 + '통」 이 그대로다', t0 && t1 === t0, t0 + '통 → ' + t1 + '통');
        ok('9i 분모도 그대로이고 적은 수만 오른다', d0 && d1[2] === d0 && +d1[1] === 1, '0 / ' + d0 + ' → ' + d1[1] + ' / ' + d1[2]);
        var lost = arr(ta.names).length - arr(F.byId('ta').names).length;
        ok('9j 적은 분이 명단에서 사라지지 않는다', lost <= 0 && txt(h1).indexOf(who.name) > 0, '명단 ' + arr(ta.names).length + ' → ' + arr(F.byId('ta').names).length);
      });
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
    }, function (e) {
      /* ★ 자가 터지면 **반드시 빨간불**입니다. 전에는 조용히 0 으로 나가
           CI 가 초록으로 보였습니다 — 안 울리는 알람은 알람이 아닙니다 (8번). */
      console.log('\ncheck-biseo: 자가 돌다 터졌습니다 — ' + (e && e.message ? e.message : e));
      console.log((e && e.stack ? e.stack : '').split('\n').slice(0, 4).join('\n'));
      process.exit(1);
    });
  } else if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);

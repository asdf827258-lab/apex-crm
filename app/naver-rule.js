/* ══ 🟢 네이버 일정 — <b>누구 것인가 · 언제 울리나</b> 한 곳 (판 X1013) ═══════════════════
 *
 * 사장님 말씀 (2026-12-17) 「내꺼 네이버캘린더에 있는 스케줄을 모두 불러와서 여기에도 연동시켜서
 *   각자 이름에 맞게 띄어줘야만해 … 각자 할일들을 알람을 미리 계속 띄어줘야만해」
 *   → 고르심(2026-12-17) 「제목에 이름 들면 그 팀원」.
 *
 * 부르는 곳 둘 — 규칙은 여기 하나 (5번).
 *   scripts/naver-run.js   30분마다 네이버를 읽은 뒤 → split() 으로 팀원 몫을 가려 <b>그 팀원 본인 칸</b>에 적음
 *   scripts/push-core.js   naverPush() — 아침 8시 「오늘 네이버 일정」 · 시각 있는 일정 30분 전 ⏰
 *
 * ★ 팀원에게는 <b>자기 이름이 든 줄만</b> 갑니다. 나머지는 사장님만 봅니다.
 * ★ 이름이 같은 팀원이 둘이면 그 이름은 <b>아무에게도 안 보냅니다</b> — 누구 것인지 모르면 모른다고 (1번).
 * ★ 두 글자 이름은 앞뒤에 다른 한글이 붙으면 안 셉니다(「이영」 이 「이영업」 에 걸리지 않게) — 뒤에 님 · 씨 · 팀장은 됨.
 * ★ 잠긴 화면 글은 promise-rule 의 maskText 로 가립니다(전화번호 · 「○○님」 앞 이름).
 */
(function (root) {
  'use strict';
  var KEY = 'apex_naver_cal_v1';        /* 사장님 칸도 · 팀원 칸도 같은 이름 — 앱(naver-cal.js)이 고칠 것 없이 읽음 */
  var SLOT_H = 8, SOON_MIN = 30, GO = 'mycal', TAG_ME = 'apex-nv-day', TAG_SOON = 'apex-nv-soon', PER = 4;
  var TAIL_OK = ['님', '씨', '팀장', '지점장', '설계사', '매니저', '실장', '선생'];

  function kstYmd(ms) { return new Date((ms == null ? Date.now() : ms) + 9 * 3600e3).toISOString().slice(0, 10); }
  function hmOf(s) { var m = String(s || '').match(/^(\d{1,2}):(\d{2})/); return m ? (+m[1]) * 60 + (+m[2]) : -1; }
  function hhmm(n) { return ('0' + Math.floor(n / 60)).slice(-2) + ':' + ('0' + (n % 60)).slice(-2); }
  function isHan(c) { return !!c && c >= '가' && c <= '힣'; }
  function okItem(x) { return !!(x && /^\d{4}-\d{2}-\d{2}$/.test(String(x.d || '')) && x.t); }

  /* 칸 글 → {ok, at, src, items} · 깨졌으면 null (지어내지 않음) */
  function parse(v) {
    var d = null;
    try { d = typeof v === 'string' ? JSON.parse(v) : v; } catch (e) { d = null; }
    if (!d || !d.items || !d.items.push) return null;
    return d;
  }

  /* 이 이름이 제목에 「사람 이름으로」 들었나 */
  function nameHit(title, name) {
    var t = String(title || ''), n = String(name || '').replace(/\s+/g, '');
    if (n.length < 2 || !/^[가-힣]+$/.test(n)) return false;
    var i = t.indexOf(n);
    while (i >= 0) {
      var before = t.charAt(i - 1), rest = t.slice(i + n.length);
      var tailOk = !isHan(rest.charAt(0)) || TAIL_OK.some(function (w) { return rest.indexOf(w) === 0; });
      if (!isHan(before) && (n.length >= 3 || tailOk)) return true;
      i = t.indexOf(n, i + 1);
    }
    return false;
  }

  /* items = 사장님 네이버 줄 · people = [{id, name, active}] · ownerId = 사장님
     → { 팀원id: [줄…] } (자기 이름이 든 줄만) · dup = 이름이 겹쳐 안 보낸 이름 */
  function split(items, people, ownerId) {
    var by = {}, cnt = {}, out = {}, dup = [];
    (people || []).forEach(function (p) {
      if (!p || !p.id || p.id === ownerId || p.active === false) return;
      var n = String(p.name || '').replace(/\s+/g, '');
      if (n.length < 2 || !/^[가-힣]+$/.test(n)) return;
      cnt[n] = (cnt[n] || 0) + 1; by[n] = p.id;
    });
    Object.keys(cnt).forEach(function (n) { if (cnt[n] > 1) { dup.push(n); delete by[n]; } });
    (items || []).filter(okItem).forEach(function (x) {
      Object.keys(by).forEach(function (n) {
        if (nameHit(x.t, n)) (out[by[n]] = out[by[n]] || []).push({ d: x.d, hm: x.hm || '', t: x.t, ad: !!x.ad });
      });
    });
    return { mine: out, dup: dup };
  }

  function M() { try { return root.MPR || (typeof require === 'function' ? require('./promise-rule.js') : null); } catch (e) { return null; } }
  function clean(s, n) {
    var m = M(), t = String(s || '').replace(/\s+/g, ' ').trim();
    if (m && m.maskText) t = m.maskText(t);
    else t = t.replace(/01[016789][-.\s]?\d{3,4}[-.\s]?\d{4}/g, '010-****-****');
    return t.length > n ? t.slice(0, n - 1) + '…' : t;
  }
  function todayOf(items, today) {
    return (items || []).filter(function (x) { return okItem(x) && x.d === today; })
      .sort(function (a, b) { return hmOf(a.hm) - hmOf(b.hm); });
  }

  /* 아침 8시 한 통 — 오늘 네이버 일정이 없으면 null(「0건」 알람은 방해) */
  function slotPush(items, h, today, team) {
    today = today || kstYmd();
    if (h !== SLOT_H) return null;
    var L = todayOf(items, today);
    if (!L.length) return null;
    var lines = L.slice(0, PER).map(function (x) { return (hmOf(x.hm) >= 0 ? hhmm(hmOf(x.hm)) + ' ' : '종일 ') + clean(x.t, 24); });
    return { title: '🟢 오늘 ' + (team ? '팀 ' : '') + '네이버 일정 ' + L.length + '건', body: lines.join('\n') + (L.length > PER ? '\n외 ' + (L.length - PER) + '건' : '') + '\n시각 있는 일정은 30분 전에 한 번 더 알려 드려요',
      go: GO, tag: TAG_ME, n: L.length };
  }
  /* nowMin = 깨어난 시각(한국 시각 · 하루의 분) — 시각이 nowMin+30 ~ nowMin+59 인 오늘 일정. 30분마다 깨므로 한 번만 걸림 */
  function soonPush(items, today, nowMin) {
    today = today || kstYmd();
    var a = nowMin + SOON_MIN, b = a + 30;
    var L = todayOf(items, today).filter(function (x) { var n = hmOf(x.hm); return n >= a && n < b; });
    if (!L.length) return null;
    var one = function (x) { return hhmm(hmOf(x.hm)) + ' ' + clean(x.t, 30); };
    if (L.length === 1) return { title: '⏰ ' + one(L[0]), body: '30분쯤 뒤예요 · 네이버 일정', go: GO, tag: TAG_SOON, n: 1 };
    return { title: '⏰ 곧 네이버 일정 ' + L.length + '건', body: L.map(one).join('\n'), go: GO, tag: TAG_SOON, n: L.length };
  }

  var API = { KEY: KEY, SLOT_H: SLOT_H, SOON_MIN: SOON_MIN, GO: GO, TAG_ME: TAG_ME, TAG_SOON: TAG_SOON,
    kstYmd: kstYmd, hmOf: hmOf, parse: parse, nameHit: nameHit, split: split, slotPush: slotPush, soonPush: soonPush };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;   /* 서버 */
  root.NVR = API;                                                             /* 브라우저 */
})(typeof globalThis !== 'undefined' ? globalThis : this);

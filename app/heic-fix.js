/* 📷 HEIC 사진 풀기 (판 X1098)

   사장님 말씀 2026-12-21 「근데 이게 맥북에서 안된다」 — 고르신 것: 「사진이 안 열림」.

   아이폰·맥 사진 앱의 사진은 HEIC 입니다. 사파리는 그대로 열지만 **크롬(맥·PC)은 못 엽니다** —
   「사진을 열지 못했습니다」 만 뜨고 끝났습니다. 그래서 사진을 고르는 순간 여기서 한 번 봅니다 —
     ① HEIC 가 아니면 손대지 않는다 (보통 사진은 한 바이트도 안 바뀐다)
     ② HEIC 라도 이 브라우저가 열 수 있으면(사파리) 그대로 둔다
     ③ 못 열면 그때만 풀개(libheif · 2MB)를 불러 JPG 로 바꾼다 — 이름은 그대로, 끝만 .jpg
   풀개는 이 기기 안에서 돕니다 — 사진이 서버로 가지 않습니다.
   얼굴 픽셀은 풀어낸 그대로입니다 (「얼굴의 원본은 절대 건드리지 말고」) — JPG 품질 0.95.

   부르는 곳: 배너 한 명 · 배너 여러 명 · 시상식 사진 — 셋 다 이 한 길 (5번).
   heicFix(files) → Promise<File[]>  · 바꾼 수는 heicFix.last = {n, fail:[이름]} */
(function (G) {
  var LIB = 'vendor/libheif-1.23.7.bundle.js', libP = null;

  /* 파일 첫머리 「ftyp」 상자로 판단 — 이름·종류가 비어 있어도 (맥 크롬은 type 이 빈 일이 흔함) */
  function heicSniff(f) {
    return f.slice(0, 32).arrayBuffer().then(function (b) {
      var u = new Uint8Array(b), s = '';
      for (var i = 4; i < Math.min(u.length, 32); i++) s += String.fromCharCode(u[i]);
      return /^ftyp(heic|heix|hevc|hevx|heim|heis|mif1|msf1)/.test(s);
    }).catch(function () { return false; });
  }
  function heicByName(f) { return /\.(heic|heif)$/i.test(f.name || '') || /heic|heif/i.test(f.type || ''); }
  function heicNative(f) {
    return new Promise(function (ok) {
      var u = URL.createObjectURL(f), im = new Image();
      im.onload = function () { URL.revokeObjectURL(u); ok(im.naturalWidth > 0); };
      im.onerror = function () { URL.revokeObjectURL(u); ok(false); };
      im.src = u;
    });
  }
  /* 풀개 파일은 「만드는 함수」 libheif 를 남깁니다 — 한 번 불러 얻은 것을 계속 씁니다 */
  function heicMod() { var m = G.libheif(); if (!m || !m.HeifDecoder) throw new Error('HEIC 풀개를 읽지 못했습니다'); return m; }
  function heicLib() {
    if (libP) return libP;
    libP = new Promise(function (ok, no) {
      if (typeof G.libheif === 'function') { try { return ok(heicMod()); } catch (e) { return no(e); } }
      var s = document.createElement('script'); s.src = LIB; s.async = true;
      s.onload = function () { try { ok(heicMod()); } catch (e) { libP = null; no(e); } };
      s.onerror = function () { libP = null; no(new Error('HEIC 풀개를 받지 못했습니다 — 인터넷을 확인해 주세요')); };
      document.head.appendChild(s);
    });
    return libP;
  }
  function heicToJpg(f) {
    return Promise.all([heicLib(), f.arrayBuffer()]).then(function (r) {
      var lib = r[0], dec = new lib.HeifDecoder(), imgs = dec.decode(new Uint8Array(r[1]));
      if (!imgs || !imgs.length) throw new Error('HEIC 안에 사진이 없습니다');
      var im = imgs[0], w = im.get_width(), h = im.get_height();
      var c = document.createElement('canvas'); c.width = w; c.height = h;
      var x = c.getContext('2d'), id = x.createImageData(w, h);
      return new Promise(function (ok, no) {
        im.display(id, function (d) {
          if (!d) return no(new Error('HEIC 를 풀지 못했습니다'));
          x.putImageData(d, 0, 0);
          c.toBlob(function (b) {
            c.width = 0; c.height = 0;
            for (var i = 0; i < imgs.length; i++) try { imgs[i].free(); } catch (e) {}
            if (!b) return no(new Error('JPG 로 바꾸지 못했습니다'));
            var nm = (f.name || 'photo').replace(/\.(heic|heif)$/i, '') + '.jpg';
            var out = new File([b], nm, { type: 'image/jpeg', lastModified: f.lastModified || Date.now() });
            out.heicFrom = f.name; ok(out);
          }, 'image/jpeg', 0.95);
        });
      });
    });
  }
  /* 한 장 */
  function heicOne(f) {
    if (!f) return Promise.resolve(f);
    return (heicByName(f) ? Promise.resolve(true) : heicSniff(f)).then(function (is) {
      if (!is) return f;
      return heicNative(f).then(function (can) { return can ? f : heicToJpg(f); });
    });
  }
  /* 여러 장 — 한 장씩 차례로 (폰·노트북 메모리) · 못 푼 것은 원본 그대로 두고 이름을 적는다 */
  function heicFix(list) {
    var arr = Array.prototype.slice.call(list || []), out = [], st = { n: 0, fail: [] };
    return arr.reduce(function (p, f) {
      return p.then(function () {
        return heicOne(f).then(function (g) { if (g !== f) st.n++; out.push(g); }, function () { st.fail.push(f.name); out.push(f); });
      });
    }, Promise.resolve()).then(function () { heicFix.last = st; return out; });
  }
  heicFix.last = { n: 0, fail: [] };
  G.heicFix = heicFix; G.heicOne = heicOne;
})(window);

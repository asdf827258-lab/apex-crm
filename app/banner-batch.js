/* ══════════════════════════════════════════════════════════════════
   banner-batch.js — 👥 <b>3W 축하 배너 여러 명 한 번에</b> (판 X707 · X683 은 #983 이, X694 는 #968 이 먼저 써 밀었음)

   사장님 말씀 (2026-12-02) — 「이거 사진하고 + 엑셀로 내용정리해서 보내주면
   너가 한번에 읽어내서 자동으로 만들어내는 시스템을 만들고 싶어」

   흐름 : 📄 양식 받기 → 엑셀(또는 CSV) + 사진 여러 장 → 줄마다 짝 짓기 →
          모두 만들기 → ZIP 하나.  그리는 것은 banner.html 의 bnRender 그대로
          (공식을 두 벌 두지 않습니다 · 5번).

   지키는 것
   · <b>지어내지 않습니다</b> (1번) — 주수·성함·사진 중 하나라도 없으면 그 줄은
     만들지 않고 <b>왜</b> 안 만들었는지 적습니다. 직함·소속이 비면 비운 채로 나갑니다
     (한 명 화면처럼 「지점장」 을 채워 넣지 않습니다).
   · 색·배치·사진 종류를 못 알아보면 기본값으로 하되 <b>그렇게 했다고</b> 적습니다.
   · 엑셀·사진·결과는 <b>이 기기 안에서만</b> — 서버를 부르지 않습니다 (3번 · 7번).
   · 엑셀 읽기·ZIP 쓰기는 바깥 셈틀 없이 손으로 합니다 — 본체 cimpXlsx · pxZip 과
     같은 집 방식입니다. banner.html 은 딴 쪽(iframe · 단독 주소)이라 본체 함수를
     못 불러 작은 한 벌을 여기 둡니다 (ba-xl.js 와 같은 사정).
   점검 : scripts/check-banner.js [11]~
   ══════════════════════════════════════════════════════════════════ */
'use strict';

/* ---------------- 칸 표 — 무슨 칸이 있는지 <b>이 표 하나가</b> 답합니다 (5번) ---------------- */
var BNB_COLS = [
  {k:'photo',  h:'사진 파일', w:['사진파일','사진','파일','파일명','파일이름','photo','file']},
  {k:'name',   h:'성함',      w:['성함','이름','성명','name']},
  {k:'title',  h:'직함',      w:['직함','직급','직책','title']},
  {k:'unit',   h:'사업단',    w:['사업단','본부','사업부','unit']},
  {k:'branch', h:'지점',      w:['지점','지사','팀','branch']},
  {k:'org',    h:'소속',      w:['소속','org'], tpl:false},   /* 옛 양식(소속 한 칸)도 그대로 읽음 */
  {k:'weeks',  h:'주수',      w:['주수','주차','3w','주','weeks']},
  {k:'theme',  h:'색',        w:['색','색상','테마','theme','color']},
  {k:'layout', h:'배치',      w:['배치','레이아웃','layout']},
  {k:'mode',   h:'사진 종류', w:['사진종류','종류','mode']},
  {k:'size',   h:'크기',      w:['크기','size']},
  {k:'dx',     h:'좌우',      w:['좌우','dx']},
  {k:'dy',     h:'위아래',    w:['위아래','dy']}
];
/* 적힌 말 → 화면의 값. 못 알아보면 null (그러면 기본값 + 「그렇게 했다」 고 적습니다) */
var BNB_WORD = {
  theme:  {'네이비':'navy','남색':'navy','파랑':'navy','navy':'navy',
           '와인':'wine','버건디':'wine','빨강':'wine','레드':'wine','wine':'wine',
           '블랙골드':'black','블랙':'black','검정':'black','black':'black',
           '샴페인':'cream','크림':'cream','베이지':'cream','cream':'cream'},
  layout: {'a':'A','한줄':'A','b':'B','두줄':'B','3w크게':'B'},
  mode:   {'얼굴위주':'body','얼굴':'body','팔짱':'body','합성':'body','body':'body',
           '상반신':'asis','이미상반신':'asis','그대로':'asis','asis':'asis'}
};
var BNB_DEF = {theme:'navy', layout:'A', mode:'body'};
var BNB_THEME_KO = {navy:'네이비', wine:'와인', black:'블랙골드', cream:'샴페인'};

var bnb = {rows:null, head:null, map:null, files:[], items:[], busy:false, fname:'', pick:{}, adj:{}};

function bnbEsc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
function bnbNorm(s){ return String(s == null ? '' : s).normalize('NFC').replace(/\s+/g, '').toLowerCase(); }
function bnbBase(fn){ return bnbNorm(String(fn).replace(/\.[a-z0-9]{2,5}$/i, '')); }

/* ---------------- 엑셀 · CSV 읽기 ---------------- */
function bnbZipRead(buf){
  var u = new Uint8Array(buf), n = u.length, i, eo = -1;
  function g16(p){ return u[p] | (u[p+1] << 8); }
  function g32(p){ return (u[p] | (u[p+1] << 8) | (u[p+2] << 16)) + u[p+3]*16777216; }
  for (i = n - 22; i >= 0 && i >= n - 66000; i--) if (u[i] === 0x50 && u[i+1] === 0x4B && u[i+2] === 0x05 && u[i+3] === 0x06){ eo = i; break; }
  if (eo < 0) return null;
  var cnt = g16(eo+10), p = g32(eo+16), files = {}, dec = new TextDecoder('utf-8'), k;
  for (k = 0; k < cnt; k++){
    if (!(u[p] === 0x50 && u[p+1] === 0x4B && u[p+2] === 0x01 && u[p+3] === 0x02)) break;
    var nl = g16(p+28);
    files[dec.decode(u.subarray(p+46, p+46+nl))] = {meth:g16(p+10), csz:g32(p+20), lo:g32(p+42)};
    p += 46 + nl + g16(p+30) + g16(p+32);
  }
  return {
    names: Object.keys(files),
    text: function(name){
      var f = files[name]; if (!f) return Promise.resolve(null);
      var lo = f.lo, st = lo + 30 + g16(lo+26) + g16(lo+28), body = u.subarray(st, st + f.csz);
      if (f.meth === 0) return Promise.resolve(dec.decode(body));
      if (f.meth !== 8 || typeof DecompressionStream === 'undefined') return Promise.resolve(null);
      var ds = new DecompressionStream('deflate-raw'), wr = ds.writable.getWriter();
      wr.write(body.slice()); wr.close();
      return new Response(ds.readable).text().catch(function(){ return null; });
    }
  };
}
function bnbXmlEnt(s){
  return String(s == null ? '' : s).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'")
    .replace(/&#x([0-9a-fA-F]+);/g, function(_, h){ return String.fromCharCode(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function(_, d){ return String.fromCharCode(parseInt(d, 10)); }).replace(/&amp;/g,'&');
}
function bnbCol(ref){ var m = String(ref || '').match(/^([A-Z]+)/), s = m ? m[1] : '', n = 0, i; for (i = 0; i < s.length; i++) n = n*26 + s.charCodeAt(i) - 64; return n > 0 ? n - 1 : 0; }
function bnbXlsx(buf){
  var z = bnbZipRead(buf); if (!z) return Promise.reject(new Error('엑셀 묶음을 못 열었습니다'));
  return Promise.all([z.text('xl/workbook.xml'), z.text('xl/_rels/workbook.xml.rels'), z.text('xl/sharedStrings.xml')]).then(function(r){
    var shared = [], m, re = /<si\b[^>]*>([\s\S]*?)<\/si>|<si\b[^>]*\/>/g;
    while ((m = re.exec(r[2] || ''))){ var s = '', tr = /<t\b[^>]*>([\s\S]*?)<\/t>/g, t; while ((t = tr.exec(m[1] || ''))) s += bnbXmlEnt(t[1]); shared.push(s); }
    /* 첫 시트 */
    var first = (String(r[0] || '').match(/<sheet\b[^>]*>/) || [''])[0], rid = (first.match(/r:id="([^"]*)"/) || [])[1], path = 'xl/worksheets/sheet1.xml';
    if (rid && r[1]){
      var rr = new RegExp('<Relationship\\b[^>]*Id="' + rid + '"[^>]*>'), hit = (String(r[1]).match(rr) || [''])[0], tg = (hit.match(/Target="([^"]*)"/) || [])[1];
      if (tg) path = tg.charAt(0) === '/' ? tg.slice(1) : 'xl/' + tg.replace(/^\.\//, '');
    }
    return z.text(path).then(function(xml){
      if (xml == null) throw new Error(typeof DecompressionStream === 'undefined'
        ? '이 브라우저는 엑셀(.xlsx)을 못 엽니다 — 엑셀에서 「CSV」 로 저장해 넣거나 브라우저를 최신으로 올려 주세요'
        : '첫 시트를 못 찾았습니다');
      var rows = [], rw = /<row\b[^>]*>([\s\S]*?)<\/row>|<row\b[^>]*\/>/g, rm;
      while ((rm = rw.exec(xml))){
        var cells = [], cr = /<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g, c;
        while ((c = cr.exec(rm[1] || ''))){
          var at = c[1] || '', inn = c[2] || '', ix = bnbCol((at.match(/r="([^"]*)"/) || [])[1]), ty = (at.match(/t="([^"]*)"/) || [])[1] || '', v = '';
          var vv = (inn.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
          if (ty === 's'){ var si = parseInt(vv, 10); v = isFinite(si) && shared[si] != null ? shared[si] : ''; }
          else if (ty === 'inlineStr' || vv == null){ var t2 = /<t\b[^>]*>([\s\S]*?)<\/t>/g, tt; while ((tt = t2.exec(inn))) v += bnbXmlEnt(tt[1]); }
          else v = bnbXmlEnt(vv);
          while (cells.length < ix) cells.push('');
          cells[ix] = v;
        }
        rows.push(cells);
      }
      return rows;
    });
  });
}
function bnbCsv(txt){
  txt = String(txt).replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  var d = (txt.split('\n')[0].split('\t').length > txt.split('\n')[0].split(',').length) ? '\t' : ',';
  var rows = [], row = [], cur = '', q = false, i, ch;
  for (i = 0; i < txt.length; i++){
    ch = txt.charAt(i);
    if (q){ if (ch === '"'){ if (txt.charAt(i+1) === '"'){ cur += '"'; i++; } else q = false; } else cur += ch; continue; }
    if (ch === '"'){ q = true; continue; }
    if (ch === d){ row.push(cur); cur = ''; continue; }
    if (ch === '\n'){ row.push(cur); rows.push(row); row = []; cur = ''; continue; }
    cur += ch;
  }
  row.push(cur); rows.push(row);
  return rows;
}
function bnbReadFile(f){
  return f.arrayBuffer().then(function(buf){
    var u = new Uint8Array(buf);
    if (u[0] === 0x50 && u[1] === 0x4B) return bnbXlsx(buf);
    var t = new TextDecoder('utf-8', {fatal:true}), txt;
    try { txt = t.decode(u); } catch (e) { txt = new TextDecoder('euc-kr').decode(u); }   /* 윈도우 엑셀 CSV */
    return bnbCsv(txt);
  }).then(function(rows){
    return rows.filter(function(r){ return r.some(function(c){ return String(c == null ? '' : c).trim(); }); });
  });
}
/* 머리글 → 칸 표의 어느 칸인가 */
function bnbMap(head){
  var map = {}, used = {};
  BNB_COLS.forEach(function(col){
    for (var i = 0; i < head.length; i++){
      if (used[i]) continue;
      var h = bnbNorm(head[i]).replace(/\(.*\)$/, '');
      if (col.w.indexOf(h) >= 0){ map[col.k] = i; used[i] = 1; return; }
    }
  });
  return map;
}

/* ---------------- 줄 → 만들 거리 (지어내지 않음) ---------------- */
function bnbItems(){
  var items = [], head = bnb.head, map = bnb.map;
  if (!bnb.rows) return items;
  var byBase = {};
  bnb.files.forEach(function(f){ byBase[bnbBase(f.name)] = (byBase[bnbBase(f.name)] || []).concat([f]); });
  bnb.rows.forEach(function(r, ri){
    function g(k){ return map[k] == null ? '' : String(r[map[k]] == null ? '' : r[map[k]]).trim(); }
    /* 소속 = 「소속」 칸이 있으면 그대로, 없으면 사업단 + 지점을 이어서 (판 X897 · 「사업단 소속하고 지점소속까지 적어놓을테니 연동」) */
    var org = g('org') || [g('unit'), g('branch')].filter(function(v){ return v; }).join(' ');
    var it = {ri: ri, row: ri + 2, name: g('name'), title: g('title'), org: org, unit: g('unit'), branch: g('branch'), why: [], note: [], file: null, match: ''};
    var wk = (g('weeks').match(/\d+/) || [''])[0];
    it.weeks = wk ? String(parseInt(wk, 10)) : '';
    ['theme', 'layout', 'mode'].forEach(function(k){
      var raw = g(k), v = raw ? BNB_WORD[k][bnbNorm(raw)] : null;
      if (!v && raw) it.note.push(BNB_COLS.filter(function(c){ return c.k === k; })[0].h + ' 「' + raw + '」 을 몰라 기본값으로');
      it[k] = v || BNB_DEF[k];
    });
    it.modeAuto = !g('mode');          /* 사진 종류를 안 적었으면 사진을 보고 정함(이미 상반신이면 몸을 안 붙임) */
    function num(k, d, lo, hi){ var v = parseFloat(g(k)); return isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; }
    it.size = num('size', 100, 80, 125); it.dx = num('dx', 0, -120, 120); it.dy = num('dy', 0, -150, 150);
    if (bnb.adj[ri]){ it.size = bnb.adj[ri].size; it.dx = bnb.adj[ri].dx; it.dy = bnb.adj[ri].dy; }
    /* 사진 짝 — ① 손으로 고른 것 ② 「사진 파일」 칸 이름 ③ 파일 이름에 성함이 든 것
       ④ 파일 이름(두 글자 이상)이 성함 칸 안에 든 것(성함 칸에 「김도은 지점장」 처럼 직함이 붙어 있어도) */
    var want = g('photo'), cand = [], pw = [], nm = bnbNorm(it.name);
    if (bnb.pick[ri] != null && bnb.files[bnb.pick[ri]]){ cand = [bnb.files[bnb.pick[ri]]]; it.match = 'hand'; }
    else if (want){
      cand = byBase[bnbBase(want)] || [];
      if (!cand.length) cand = bnb.files.filter(function(f){ return bnbBase(f.name).indexOf(bnbBase(want)) >= 0; });
      if (!cand.length) pw.push('사진 「' + want + '」 이 고른 사진 중에 없음');
      it.match = 'col';
    } else if (nm){
      cand = bnb.files.filter(function(f){ return bnbBase(f.name).indexOf(nm) >= 0; });
      if (!cand.length) cand = bnb.files.filter(function(f){ var b = bnbBase(f.name); return b.length >= 2 && nm.indexOf(b) >= 0; });
      if (!cand.length) pw.push('파일 이름에 「' + it.name + '」 이 든 사진이 없음');
      it.match = 'name';
    } else pw.push('사진 파일 칸이 비어 있음');
    if (cand.length > 1) pw.push('사진이 ' + cand.length + '장 겹침');
    else if (cand.length === 1) it.file = cand[0];
    if (pw.length && bnb.files.length) pw[pw.length - 1] += ' — 맨 앞 「사진」 칸에서 골라 주세요';
    it.why = it.why.concat(pw);
    if (!it.name) it.why.unshift('성함이 비어 있음');
    if (!it.weeks) it.why.unshift('주수가 비어 있음');
    items.push(it);
  });
  return items;
}

/* ---------------- 화면 ---------------- */
function bnbMsg(t, err){ var m = document.getElementById('bnbMsg'); m.textContent = t; m.className = 'msg' + (err ? ' err' : ''); }
/* 명단·사진이 바뀔 때만 줄을 새로 세웁니다 — 그리기만 할 때 다시 세우면 만든 판(blob)이 지워집니다 */
/* 사진 짝을 하나 바꿔도 이미 만든 다른 분들 판은 그대로 둡니다 — 같은 줄 · 같은 사진 · 같은 글이면 물려받음 */
function bnbSig(it){ return [it.row, it.file ? it.file.name + it.file.size : '', it.weeks, it.name, it.title, it.org, it.theme, it.layout, it.mode, it.modeAuto, it.size, it.dx, it.dy].join('|'); }
function bnbRebuild(){
  var old = {}; (bnb.items || []).forEach(function(it){ if (it.blob) old[bnbSig(it)] = it; });
  bnb.items = bnbItems();
  bnb.items.forEach(function(it){ var o = old[bnbSig(it)]; if (o){ it.blob = o.blob; it.thumb = o.thumb; } });
  document.getElementById('bnbZip').disabled = !bnb.items.some(function(it){ return it.blob; });
  bnbPaintList(); bnbPaintGrid();
}
function bnbPaintList(){
  var box = document.getElementById('bnbList');
  if (!bnb.rows){ box.innerHTML = ''; document.getElementById('bnbGo').disabled = true; return; }
  var miss = BNB_COLS.filter(function(c){ return (c.k === 'name' || c.k === 'weeks') && bnb.map[c.k] == null; });
  var used = {}; bnb.items.forEach(function(it){ if (it.file) used[bnb.files.indexOf(it.file)] = 1; });
  var spare = bnb.files.filter(function(f, i){ return !used[i]; }).length;
  var h = '<div class="hint">📋 <b>' + bnbEsc(bnb.fname) + '</b> · ' + bnb.rows.length + '줄 · 사진 ' + bnb.files.length + '장' +
    (miss.length ? ' · ⚠ 머리글에 <b>' + miss.map(function(c){ return c.h; }).join(' · ') + '</b> 칸이 없습니다' : '') +
    (spare ? ' · 짝 없는 사진 <b>' + spare + '장</b>' : '') + '</div>';
  h += '<table class="bl"><tr><th>사진</th><th>줄</th><th>성함 · 소속</th><th>주수</th><th>상태</th></tr>';
  var ok = 0;
  bnb.items.forEach(function(it, i){
    var url = it.file ? (it.file._url || (it.file._url = URL.createObjectURL(it.file))) : '';
    var good = !it.why.length; if (good) ok++;
    /* 사진 칸 — 저절로 짝지은 사진이 미리 골라져 있고, 틀리거나 비었으면 여기서 고릅니다 */
    var sel = '<select class="bnb-pick" data-ri="' + it.ri + '" aria-label="' + bnbEsc((it.name || ('줄 ' + it.row)) + ' 사진') + '"><option value="">— 사진 고르기 —</option>' +
      bnb.files.map(function(f, fi){ return '<option value="' + fi + '"' + (it.file === f ? ' selected' : '') + '>' + bnbEsc(f.name) + '</option>'; }).join('') + '</select>';
    var how = it.file ? ({hand:'손으로 고름', col:'「사진 파일」 칸', name:'이름으로 짝'}[it.match] || '') : '';
    h += '<tr><td>' + (url ? '<img src="' + url + '" alt="">' : '') + (bnb.files.length ? sel : '') + (how ? '<small class="ok">' + how + '</small>' : '') +
      '</td><td>' + it.row + '</td><td>' + bnbEsc(it.name || '—') + (it.org ? '<br><small>' + bnbEsc(it.org) + '</small>' : '') +
      '</td><td>' + bnbEsc(it.weeks ? it.weeks + '주' : '—') + '</td><td class="' + (good ? 'ok' : 'no') + '">' +
      (good ? '✓ 만들 수 있음 · ' + BNB_THEME_KO[it.theme] + ' · ' + it.layout + (it.modeAuto ? ' · 사진 종류 자동' : (it.mode === 'asis' ? ' · 상반신' : '')) : '✗ ' + bnbEsc(it.why.join(' · '))) +
      (it.note.length ? '<br><small>' + bnbEsc(it.note.join(' · ')) + '</small>' : '') + '</td></tr>';
  });
  h += '</table>';
  box.innerHTML = h;
  var go = document.getElementById('bnbGo');
  go.disabled = !ok || bnb.busy; go.textContent = ok ? '모두 만들기 (' + ok + '명)' : '모두 만들기';
}
function bnbCell(it, i){
  var h = '<div class="bcell" data-i="' + i + '">';
  if (it.thumb) h += '<img src="' + it.thumb + '" alt="">';
  h += '<b>' + bnbEsc(it.name || ('줄 ' + it.row)) + (it.weeks ? ' · ' + it.weeks + '주' : '') + '</b>';
  if (it.why.length) h += '<span class="why">건너뜀 — ' + bnbEsc(it.why.join(' · ')) + '</span>';
  else if (it.err) h += '<span class="why">못 만듦 — ' + bnbEsc(it.err) + '</span>';
  else if (!it.blob) h += '<span>' + (it.doing ? '만드는 중…' : '기다리는 중') + '</span>';
  if (it.file && !it.why.length){
    if (it.blob) h += '<button type="button" data-a="save">⬇ 이 한 장</button>';
    h += '<button type="button" data-a="edit">✏️ 고치기</button>';
  }
  return h + '</div>';
}
function bnbPaintGrid(){ document.getElementById('bnbGrid').innerHTML = bnb.items.map(bnbCell).join(''); }
function bnbName(it){ return '3W_' + it.weeks + '주_' + (it.name || ('줄' + it.row)) + '.jpg'; }

/* ---------------- 모두 만들기 ---------------- */
function bnbGo(){
  if (bnb.busy) return;
  var todo = bnb.items.filter(function(it){ return !it.why.length; });
  if (!todo.length) return;
  bnb.busy = true; document.getElementById('bnbGo').disabled = true; document.getElementById('bnbZip').disabled = true;
  /* 여러 명을 만드는 동안 폰 화면이 꺼지면 멈춥니다 — 켜 둡니다(되는 브라우저만) */
  var lock = null;
  try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function(l){ lock = l; }, function(){}); } catch (e) {}
  bnb.items.forEach(function(it){ it.blob = null; it.err = ''; it.thumb = ''; it.doing = false; });
  bnbPaintGrid();
  var n = 0, t0 = Date.now();
  return bnLoadAssets().then(function(){
    return todo.reduce(function(p, it){
      return p.then(function(){
        n++; it.doing = true;
        /* 남은 시간 — 앞서 만든 장들의 평균으로 (폰은 한 분에 10초 안팎) */
        var left = '';
        if (n > 1){ var per = (Date.now() - t0)/(n - 1), r = Math.round(per*(todo.length - n + 1)/1000); left = r >= 90 ? ' · 남은 시간 약 ' + Math.round(r/60) + '분' : ' · 남은 시간 약 ' + Math.max(r, 1) + '초'; }
        bnbMsg(n + ' / ' + todo.length + ' — ' + it.name + ' 만드는 중…' + left + (todo.length > 1 ? ' (화면을 켜 두세요)' : '')); bnbPaintGrid();
        return new Promise(function(r){ setTimeout(r, 20); }).then(function(){ return bnImg(it.file._url || (it.file._url = URL.createObjectURL(it.file))).catch(function(){ throw new Error(bnOpenFail(it.file)); }); })
          .then(function(img){
            var cut = bnCutout(img, 14), au = bnAuto(cut);
            if (!au) throw new Error('사진에서 사람을 못 찾음 (배경이 단색인 사진이 잘 됩니다)');
            cut.auto = au;
            var o = {theme:it.theme, layout:it.layout, mode:it.modeAuto ? (au.half ? 'asis' : 'body') : it.mode, flip:au.vSide === 'left', size:it.size, dx:it.dx, dy:it.dy,
                     weeks:it.weeks, name:it.name, title:it.title, org:it.org};
            return bnRender(o, 1, cut);
          }).then(function(cv){
            var t = document.createElement('canvas'); t.width = 200; t.height = 600; t.getContext('2d').drawImage(cv, 0, 0, 200, 600);
            it.thumb = t.toDataURL('image/jpeg', 0.8); bnFree(t);
            return new Promise(function(ok){ cv.toBlob(function(b){ bnFree(cv); ok(b); }, 'image/jpeg', 0.93); });
          }).then(function(b){ if (!b) throw new Error('그림을 담지 못했습니다 (기기 메모리 부족일 수 있음)'); it.blob = b; }, function(e){ throw e; })
          .catch(function(e){ it.err = e.message || '알 수 없는 까닭'; })
          .then(function(){ it.doing = false; bnbPaintGrid(); });
      });
    }, Promise.resolve());
  }).then(function(){
    var made = bnb.items.filter(function(it){ return it.blob; }).length, skip = bnb.items.length - made;
    bnbMsg('완성 ' + made + '장' + (skip ? ' · 못 만든 줄 ' + skip + '개 (까닭은 칸마다 적었습니다)' : '') + ' — 📦 ZIP 으로 받으세요', !made);
    document.getElementById('bnbZip').disabled = !made;
  }).catch(function(e){ bnbMsg('멈췄습니다: ' + e.message, true); })
    .then(function(){ bnb.busy = false; bnbPaintList(); try { if (lock) lock.release(); } catch (e) {} });
}

/* ---------------- ZIP 쓰기 (압축 없이 담기 — 사진은 이미 JPG 로 눌려 있습니다) ---------------- */
var BNB_CRC = null;
function bnbCrc(u8){
  if (!BNB_CRC){ BNB_CRC = []; for (var n = 0; n < 256; n++){ var c = n; for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1); BNB_CRC[n] = c >>> 0; } }
  var x = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) x = BNB_CRC[(x ^ u8[i]) & 0xFF] ^ (x >>> 8);
  return (x ^ 0xFFFFFFFF) >>> 0;
}
function bnbZip(files, type){   /* files: [{name, data:Uint8Array}] */
  var enc = new TextEncoder(), parts = [], cd = [], off = 0, cdLen = 0;
  function w4(a, o, v){ a[o] = v & 255; a[o+1] = (v >>> 8) & 255; a[o+2] = (v >>> 16) & 255; a[o+3] = (v >>> 24) & 255; }
  function w2(a, o, v){ a[o] = v & 255; a[o+1] = (v >>> 8) & 255; }
  files.forEach(function(f){
    var nm = enc.encode(f.name), crc = bnbCrc(f.data), len = f.data.length;
    var lh = new Uint8Array(30 + nm.length);
    w4(lh, 0, 0x04034b50); w2(lh, 4, 20); w2(lh, 6, 0x0800); w2(lh, 8, 0); w2(lh, 10, 0); w2(lh, 12, 0x21);
    w4(lh, 14, crc); w4(lh, 18, len); w4(lh, 22, len); w2(lh, 26, nm.length); w2(lh, 28, 0); lh.set(nm, 30);
    parts.push(lh, f.data);
    var ch = new Uint8Array(46 + nm.length);
    w4(ch, 0, 0x02014b50); w2(ch, 4, 20); w2(ch, 6, 20); w2(ch, 8, 0x0800); w2(ch, 10, 0); w2(ch, 12, 0); w2(ch, 14, 0x21);
    w4(ch, 16, crc); w4(ch, 20, len); w4(ch, 24, len); w2(ch, 28, nm.length); w4(ch, 42, off); ch.set(nm, 46);
    cd.push(ch); cdLen += ch.length; off += lh.length + len;
  });
  var e = new Uint8Array(22);
  w4(e, 0, 0x06054b50); w2(e, 8, files.length); w2(e, 10, files.length); w4(e, 12, cdLen); w4(e, 16, off);
  return new Blob(parts.concat(cd, [e]), {type: type || 'application/zip'});
}
function bnbDown(blob, name){
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 2000);
}
function bnbZipAll(){
  var got = bnb.items.filter(function(it){ return it.blob; }), seen = {};
  if (!got.length) return Promise.resolve(null);
  return Promise.all(got.map(function(it){ return it.blob.arrayBuffer(); })).then(function(bufs){
    var files = got.map(function(it, i){
      var nm = bnbName(it), k = 2;
      while (seen[nm]) nm = bnbName(it).replace(/\.jpg$/, '(' + (k++) + ').jpg');
      seen[nm] = 1;
      return {name: nm, data: new Uint8Array(bufs[i])};
    });
    var z = bnbZip(files);
    bnb.lastZip = z;
    bnbDown(z, '3W_축하배너_' + got.length + '장.zip');
    return z;
  });
}

/* ---------------- 📄 양식 — 진짜 .xlsx (이 화면이 그대로 다시 읽습니다) ---------------- */
function bnbXmlEsc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function bnbTemplate(rows){
  var head = BNB_COLS.filter(function(c){ return c.tpl !== false; }).map(function(c){ return c.h; });
  /* 칸 차례: 사진 파일 · 성함 · 직함 · 사업단 · 지점 · 주수 · 색 · 배치 · 사진 종류(비우면 자동) · 크기 · 좌우 · 위아래 */
  rows = rows || [['홍길동.jpg', '홍길동', '지점장', '온탑사업단', '○○지점', 50, '네이비', 'A', '', '', '', '']];
  function ref(ci, ri){ var s = '', n = ci + 1; while (n > 0){ var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1)/26); } return s + ri; }
  var xr = [head].concat(rows).map(function(r, ri){
    return '<row r="' + (ri + 1) + '">' + r.map(function(v, ci){
      if (v === '' || v == null) return '';
      return typeof v === 'number' ? '<c r="' + ref(ci, ri + 1) + '"><v>' + v + '</v></c>'
        : '<c r="' + ref(ci, ri + 1) + '" t="inlineStr"><is><t xml:space="preserve">' + bnbXmlEsc(v) + '</t></is></c>';
    }).join('') + '</row>';
  }).join('');
  var widths = [16, 10, 9, 14, 14, 7, 10, 6, 12, 7, 7, 7];
  var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  var f = [
    ['[Content_Types].xml', X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],
    ['_rels/.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', X + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="배너명단" sheetId="1" r:id="rId1"/></sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'],
    ['xl/worksheets/sheet1.xml', X + '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>' +
      widths.map(function(w, i){ return '<col min="' + (i+1) + '" max="' + (i+1) + '" width="' + w + '" customWidth="1"/>'; }).join('') +
      '</cols><sheetData>' + xr + '</sheetData></worksheet>']
  ];
  var enc = new TextEncoder();
  return bnbZip(f.map(function(x){ return {name: x[0], data: enc.encode(x[1])}; }), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
}

/* ---------------- 한 장 고치기 ↔ 목록 ---------------- */
function bnbTab(v){
  Array.prototype.forEach.call(document.querySelectorAll('#tabs button'), function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-v') === v ? 'true' : 'false'); });
  document.getElementById('form').hidden = v !== 'one'; document.getElementById('pvOne').hidden = v !== 'one';
  document.getElementById('batch').hidden = v !== 'many'; document.getElementById('pvMany').hidden = v !== 'many';
}
function bnbSetChip(id, v){ Array.prototype.forEach.call(document.querySelectorAll('#' + id + ' button'), function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-v') === v ? 'true' : 'false'); }); }
function bnbEdit(i){
  var it = bnb.items[i]; if (!it || !it.file) return;
  bnImg(it.file._url).then(function(im){
    bnState.src = im; bnState.srcKey = 'bnb' + i + it.file.name + it.file.size; bnState.cut = null; bnState.flipUser = null; bnState.lastFull = null;
    bnState.theme = it.theme; bnState.layout = it.layout; bnState.mode = it.mode; bnState.fromBatch = i;
    bnbSetChip('themes', it.theme); bnbSetChip('layouts', it.layout); bnbSetChip('modes', it.mode);
    [['weeks', it.weeks], ['name', it.name], ['title', it.title], ['org', it.org]].forEach(function(p){ document.getElementById(p[0]).value = p[1]; });
    [['sSize', it.size, '%'], ['sX', it.dx, ''], ['sY', it.dy, '']].forEach(function(p){ var s = document.getElementById(p[0]); s.value = p[1]; s.nextElementSibling.textContent = p[1] + p[2]; });
    var t = document.getElementById('thumb'); t.src = it.file._url; t.style.display = 'block';
    document.getElementById('dropT').textContent = '사진 바꾸기';
    document.getElementById('adj').open = true;
    document.getElementById('bnbPut').hidden = true;
    bnbTab('one'); bnReady(); bnPreview();
  });
}
function bnbPut(){
  var i = bnState.fromBatch, it = bnb.items[i], cv = bnState.lastFull;
  if (it == null || !cv) return;
  var t = document.createElement('canvas'); t.width = 200; t.height = 600; t.getContext('2d').drawImage(cv, 0, 0, 200, 600);
  it.thumb = t.toDataURL('image/jpeg', 0.8);
  cv.toBlob(function(b){
    it.blob = b; it.err = '';
    var o = bnOpts(); it.size = o.size; it.dx = o.dx; it.dy = o.dy;
    bnb.adj[it.ri] = {size:o.size, dx:o.dx, dy:o.dy};   /* 손본 크기·위치는 그 줄에 남겨 둔다 — 다른 줄 짝을 바꿔도 이 판이 안 지워지게 */
    bnbPaintGrid(); document.getElementById('bnbZip').disabled = false;
    bnbTab('many'); bnbMsg(it.name + ' — 고친 판으로 바꿔 넣었습니다');
  }, 'image/jpeg', 0.93);
}

function bnbInit(){
  document.getElementById('tabs').addEventListener('click', function(e){ var b = e.target.closest('button'); if (b) bnbTab(b.getAttribute('data-v')); });
  document.getElementById('bnbTpl').addEventListener('click', function(){ bnbDown(bnbTemplate(), '3W_축하배너_명단양식.xlsx'); });
  [['bnbXlDrop', 'bnbXl'], ['bnbPhDrop', 'bnbPh']].forEach(function(p){
    var d = document.getElementById(p[0]), inp = document.getElementById(p[1]);
    d.addEventListener('click', function(){ inp.click(); });
    d.addEventListener('keydown', function(e){ if (e.key === 'Enter' || e.key === ' ') inp.click(); });
  });
  document.getElementById('bnbXl').addEventListener('change', function(){
    var f = this.files && this.files[0]; if (!f) return;
    bnbReadFile(f).then(function(rows){
      if (rows.length < 2) throw new Error('머리글 한 줄과 사람 한 줄은 있어야 합니다');
      bnb.fname = f.name; bnb.head = rows[0]; bnb.map = bnbMap(rows[0]); bnb.rows = rows.slice(1); bnb.pick = {}; bnb.adj = {};
      document.getElementById('bnbXlT').textContent = f.name + ' · ' + bnb.rows.length + '줄';
      bnbRebuild(); bnbMsg('「모두 만들기」 를 누르세요');
    }).catch(function(e){ bnbMsg('명단을 못 읽었습니다: ' + e.message, true); });
  });
  document.getElementById('bnbPh').addEventListener('change', function(){
    bnb.files = Array.prototype.slice.call(this.files || []); bnb.pick = {}; bnb.adj = {};
    document.getElementById('bnbPhT').textContent = '사진 ' + bnb.files.length + '장';
    bnbRebuild();
  });
  document.getElementById('bnbGo').addEventListener('click', bnbGo);
  document.getElementById('bnbZip').addEventListener('click', bnbZipAll);
  document.getElementById('bnbPut').addEventListener('click', bnbPut);
  document.getElementById('bnbList').addEventListener('change', function(e){
    var sel = e.target.closest('select.bnb-pick'); if (!sel) return;
    var ri = +sel.getAttribute('data-ri');
    if (sel.value === '') delete bnb.pick[ri]; else bnb.pick[ri] = +sel.value;
    bnbRebuild(); bnbMsg('사진 짝을 바꿨습니다 — 「모두 만들기」 를 누르면 그 분까지 만듭니다');
  });
  document.getElementById('bnbGrid').addEventListener('click', function(e){
    var b = e.target.closest('button'), c = e.target.closest('.bcell'); if (!b || !c) return;
    var i = +c.getAttribute('data-i'), it = bnb.items[i];
    if (b.getAttribute('data-a') === 'edit') bnbEdit(i);
    else if (b.getAttribute('data-a') === 'save' && it.blob) bnbDown(it.blob, bnbName(it));
  });
}
bnbInit();

/* ══════════════════════════════════════════════════════════════════
   xl-mini.js — <b>엑셀 작은 한 벌</b> (판 X984)
   읽기(.xlsx 여러 시트 · CSV) · ZIP 쓰기 · 양식(.xlsx) 쓰기 · 내려받기.
   바깥 셈틀 없이 손으로 합니다 — 본체 cimpXlsx · pxZip 과 같은 집 방식.
   쓰는 곳 : 🏆 3W 축하 배너(banner-batch.js) · 🏆 시상식 PPT(awards.html)
   ★ 두 화면이 각자 한 벌씩 두지 않습니다 — 여기 하나만 (5번).
   ══════════════════════════════════════════════════════════════════ */
'use strict';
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
function bnbSheetRows(xml, shared){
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
}
/* 시트 전부 — [{name, rows}] (시트 차례 그대로) */
function bnbXlsxSheets(buf){
  var z = bnbZipRead(buf); if (!z) return Promise.reject(new Error('엑셀 묶음을 못 열었습니다'));
  return Promise.all([z.text('xl/workbook.xml'), z.text('xl/_rels/workbook.xml.rels'), z.text('xl/sharedStrings.xml')]).then(function(r){
    if (r[0] == null) throw new Error(typeof DecompressionStream === 'undefined'
      ? '이 브라우저는 엑셀(.xlsx)을 못 엽니다 — 엑셀에서 「CSV」 로 저장해 넣거나 브라우저를 최신으로 올려 주세요'
      : '엑셀 안의 시트 목록을 못 찾았습니다');
    var shared = [], m, re = /<si\b[^>]*>([\s\S]*?)<\/si>|<si\b[^>]*\/>/g;
    while ((m = re.exec(r[2] || ''))){ var s = '', tr = /<t\b[^>]*>([\s\S]*?)<\/t>/g, t; while ((t = tr.exec(m[1] || ''))) s += bnbXmlEnt(t[1]); shared.push(s); }
    var tags = String(r[0]).match(/<sheet\b[^>]*>/g) || [], list = tags.map(function(tag, i){
      var rid = (tag.match(/r:id="([^"]*)"/) || [])[1], path = 'xl/worksheets/sheet' + (i + 1) + '.xml';
      if (rid && r[1]){
        var hit = (String(r[1]).match(new RegExp('<Relationship\\b[^>]*Id="' + rid + '"[^>]*>')) || [''])[0], tg = (hit.match(/Target="([^"]*)"/) || [])[1];
        if (tg) path = tg.charAt(0) === '/' ? tg.slice(1) : 'xl/' + tg.replace(/^\.\//, '');
      }
      return {name: bnbXmlEnt((tag.match(/name="([^"]*)"/) || [])[1] || ('시트' + (i + 1))), path: path};
    });
    if (!list.length) list = [{name:'시트1', path:'xl/worksheets/sheet1.xml'}];
    return Promise.all(list.map(function(sh){ return z.text(sh.path); })).then(function(xs){
      return list.map(function(sh, i){ return {name: sh.name, rows: xs[i] == null ? null : bnbSheetRows(xs[i], shared)}; });
    });
  });
}
/* 첫 시트만 — 3W 배너 */
function bnbXlsx(buf){
  return bnbXlsxSheets(buf).then(function(all){
    if (!all[0] || all[0].rows == null) throw new Error(typeof DecompressionStream === 'undefined'
      ? '이 브라우저는 엑셀(.xlsx)을 못 엽니다 — 엑셀에서 「CSV」 로 저장해 넣거나 브라우저를 최신으로 올려 주세요'
      : '첫 시트를 못 찾았습니다');
    return all[0].rows;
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

/* ---------------- ZIP 쓰기 · 내려받기 ---------------- */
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
function bnbXmlEsc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
/* 양식 쓰기 — 진짜 .xlsx. sheets: [{name, rows:[[…]], widths:[…]}] (첫 줄은 머리글 · 고정) */
function bnbXlsxWrite(sheets){
  function ref(ci, ri){ var s = '', n = ci + 1; while (n > 0){ var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1)/26); } return s + ri; }
  var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', f = [];
  f.push(['[Content_Types].xml', X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
    sheets.map(function(_, i){ return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }).join('') + '</Types>']);
  f.push(['_rels/.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>']);
  f.push(['xl/workbook.xml', X + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' +
    sheets.map(function(sh, i){ return '<sheet name="' + bnbXmlEsc(sh.name) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets></workbook>']);
  f.push(['xl/_rels/workbook.xml.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    sheets.map(function(_, i){ return '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') + '</Relationships>']);
  sheets.forEach(function(sh, si){
    var xr = sh.rows.map(function(r, ri){
      return '<row r="' + (ri + 1) + '">' + r.map(function(v, ci){
        if (v === '' || v == null) return '';
        return typeof v === 'number' ? '<c r="' + ref(ci, ri + 1) + '"><v>' + v + '</v></c>'
          : '<c r="' + ref(ci, ri + 1) + '" t="inlineStr"><is><t xml:space="preserve">' + bnbXmlEsc(v) + '</t></is></c>';
      }).join('') + '</row>';
    }).join('');
    f.push(['xl/worksheets/sheet' + (si + 1) + '.xml', X + '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"' + (si === 0 ? ' tabSelected="1"' : '') + '><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
      (sh.widths && sh.widths.length ? '<cols>' + sh.widths.map(function(w, i){ return '<col min="' + (i+1) + '" max="' + (i+1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols>' : '') +
      '<sheetData>' + xr + '</sheetData></worksheet>']);
  });
  var enc = new TextEncoder();
  return bnbZip(f.map(function(x){ return {name: x[0], data: enc.encode(x[1])}; }), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
}

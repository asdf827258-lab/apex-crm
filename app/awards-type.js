/* ══════════════════════════════════════════════════════════════════
   awards-type.js — ✍️ 시상식 PPT <b>엑셀 없이 바로 적기</b> (판 X988)

   사장님 말씀 (2026-12-16) — 「이걸 프로그램으로 편안하게 사용할 수 있도록 만들라고」
   엑셀 양식을 받고 · 채우고 · 다시 넣는 세 번이 번거로웠습니다. 그래서 화면에
   <b>상마다 칸 하나</b>를 두고, 한 줄에 한 분씩 적거나 카톡·엑셀에서 그대로 붙여 넣으면
   바로 명단이 섭니다.

     3W       「홍길동 50 지점장 견본지점」     (숫자 = 주수)
     클럽     「홍길순 TFA 견본지점」
     MVP 부문 「홍길동 지점장 견본지점」 · 지점상은 지점 이름만

   · 칸을 읽어 <b>엑셀과 똑같은 시트</b>를 만들어 awdLoad 에 넘깁니다 — 읽는 규칙
     (빈 성함·주수는 넣지 않고 까닭 적기)은 awards.html 의 awdParse <b>한 곳</b>입니다 (5번).
   · 낱말 가르기는 awtLine 한 곳 — 「…사업단」 은 사업단, 「…지점·본부·센터·지사」 는
     지점, 숫자는 3W 주수, 나머지는 직함. <b>짐작한 칸을 오른쪽 명단에 그대로 보여 줍니다</b>
     — 틀리면 사장님이 바로 보십니다 (1번).
   · 적은 것은 이 기기에 저절로 남습니다(apex_awards_draft_v1) — 다음 달엔 고칠 줄만 고칩니다.
     apex_ 이름이라 본인 기기끼리는 같이 보입니다(고객 이름 아님 · 3번).
   · 서버를 부르지 않습니다 (7번).
   점검 : scripts/check-awards.js [9]
   ══════════════════════════════════════════════════════════════════ */
'use strict';

var AWT_KEY = 'apex_awards_draft_v1';
var AWT_HINT = {
  w3:   '한 줄에 한 분 — 성함 · 주수 · 직함 · 지점',
  clubs:'한 줄에 한 분 — 성함 · 직함 · 지점',
  mvps: '성함(지점상이면 지점 이름) · 직함 · 지점'
};
var AWT_EG = { w3:'홍길동 50 지점장 견본지점', clubs:'홍길순 TFA 견본지점', mvps:'홍길동 지점장 견본지점' };
var AWT_START = [
  {award:'3W', text:''}, {award:'NOBLESS CLUB', text:''}, {award:'PREMIUM CLUB', text:''}, {award:'ROYAL CLUB', text:''},
  {award:'최우수 지점', text:''}, {award:'MVP', text:''}
];
/* 예시 — 견본 이름만 (실제 이름 금지 · 3번) */
var AWT_DEMO = [
  ['3W', '홍길동 50 지점장 견본사업단 견본지점'],
  ['NOBLESS CLUB', '홍길순 TFA 견본지점\n김예시 TFA 견본지점\n이예시 지점장 견본지점\n박예시 TFA 견본지점'],
  ['PREMIUM CLUB', '최예시 지점장 견본지점\n정예시 TFA 견본지점'],
  ['ROYAL CLUB', '강예시 지점장 견본사업단 견본지점'],
  ['최우수 지점', '견본지점'],
  ['MVP', '홍길동 지점장 견본지점']
];
var awt = {groups:null, mode:'type', timer:0};

function awtEsc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

/* 한 줄 → 칸들. 짐작은 여기 한 곳 */
function awtLine(line, isW3){
  var tk = String(line || '').normalize('NFC').split(/[\t,，\/|·]+|\s+/).map(function(t){ return t.trim(); }).filter(Boolean);
  var it = {name:'', title:[], unit:[], branch:[], weeks:''};
  tk.forEach(function(t){
    if (isW3 && !it.weeks && /^\d+(\.\d+)?\s*주?$/.test(t)) { it.weeks = t.replace(/주$/, ''); return; }
    if (!it.name) { it.name = t; return; }
    if (/사업단$/.test(t)) it.unit.push(t);
    else if (/(지점|본부|센터|지사)$/.test(t)) it.branch.push(t);
    else it.title.push(t);
  });
  return {name:it.name, title:it.title.join(' '), unit:it.unit.join(' '), branch:it.branch.join(' '), weeks:it.weeks};
}

/* 칸 전부 → 엑셀과 같은 시트 한 장 + 「몇 번째 칸 몇 번째 줄」 표 */
function awtSheets(groups){
  var rows = [['상','성함','직함','사업단','지점','3W 주수']], where = {};
  groups.forEach(function(g){
    var award = String(g.award || '').trim(), w3 = awdKindOf(award) === 'w3', n = 0;
    String(g.text || '').split(/\r?\n/).forEach(function(ln){
      if (!ln.trim()) return; n++;
      var p = awtLine(ln, w3);
      rows.push([award, p.name, p.title, p.unit, p.branch, p.weeks]);
      where[rows.length] = '「' + (award || '이름 없는 칸') + '」 칸 ' + n + '번째 줄';   /* 시트 줄 번호 = rows.length (머리글이 1) */
    });
  });
  return {sheets:[{name:'수상자', rows:rows}], where:where, count:rows.length - 1};
}

function awtSave(){
  try { localStorage.setItem(AWT_KEY, JSON.stringify({groups:awt.groups, org:document.getElementById('awdOrg').value})); } catch (e) {}
}
function awtLoadDraft(){
  try { var d = JSON.parse(localStorage.getItem(AWT_KEY) || 'null'); if (d && d.groups && d.groups.length) return d; } catch (e) {}
  return null;
}

/* 적은 것을 명단에 — 엑셀로 넣은 명단이 있으면 덮지 않음 (지금 고른 길만) */
function awtApply(){
  if (awt.mode !== 'type') return;
  var S = awtSheets(awt.groups);
  awd.where = S.where;
  if (!S.count){ awd.parsed = null; awd.sheets = null; document.getElementById('awdSum').innerHTML = '';
    document.getElementById('awdList').innerHTML = '<p class="empty">왼쪽 칸에 이름을 적으면 여기에 누가 어느 상으로 들어가는지 바로 나옵니다.</p>';
    document.getElementById('awdGo').disabled = true; awdMsg(''); return; }
  awdLoad(S.sheets, '바로 적은 명단 ' + S.count + '분');
}
function awtLater(){ clearTimeout(awt.timer); awt.timer = setTimeout(function(){ awtSave(); awtApply(); }, 250); }

function awtPaint(){
  var box = document.getElementById('awtBox');
  box.innerHTML = awt.groups.map(function(g, i){
    var kind = awdKindOf(g.award), lines = String(g.text || '').split(/\r?\n/).filter(function(l){ return l.trim(); }).length;
    return '<div class="awt-g" data-i="' + i + '">' +
      '<div class="awt-h"><input type="text" class="awt-a" value="' + awtEsc(g.award) + '" aria-label="상 이름" placeholder="상 이름">' +
      '<span class="awt-n">' + (lines ? lines + '분' : '') + '</span>' +
      '<button type="button" class="awt-x" aria-label="이 칸 지우기" title="이 칸 지우기">✕</button></div>' +
      '<textarea class="awt-t" rows="' + Math.max(2, Math.min(10, lines + 1)) + '" placeholder="' + awtEsc(AWT_HINT[kind] + '\n예: ' + AWT_EG[kind]) + '">' + awtEsc(g.text) + '</textarea></div>';
  }).join('');
}

function awtMode(m){
  awt.mode = m;
  document.getElementById('awtType').hidden = m !== 'type';
  document.getElementById('awdXlBox').hidden = m !== 'xl';
  Array.prototype.forEach.call(document.querySelectorAll('#awtTabs button'), function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-m') === m ? 'true' : 'false'); });
  if (m === 'type') awtApply();
  else { awd.where = null; awd.parsed = null; awd.sheets = null; document.getElementById('awdXlT').textContent = '엑셀 넣기';
    document.getElementById('awdSum').innerHTML = ''; document.getElementById('awdGo').disabled = true; awdMsg('');
    document.getElementById('awdList').innerHTML = '<p class="empty">엑셀을 넣으면 여기에 누가 어느 상으로 들어가는지, 어느 줄을 왜 뺐는지 나옵니다.</p>'; }
}

function awtInit(){
  var d = awtLoadDraft();
  awt.groups = d ? d.groups : AWT_START.map(function(g){ return {award:g.award, text:g.text}; });
  if (d && d.org && !document.getElementById('awdOrg').value) document.getElementById('awdOrg').value = d.org;
  awtPaint();
  var box = document.getElementById('awtBox');
  box.addEventListener('input', function(e){
    var g = e.target.closest('.awt-g'); if (!g) return; var i = +g.getAttribute('data-i');
    if (e.target.classList.contains('awt-t')){
      awt.groups[i].text = e.target.value;
      var n = e.target.value.split(/\r?\n/).filter(function(l){ return l.trim(); }).length;
      g.querySelector('.awt-n').textContent = n ? n + '분' : '';
      e.target.rows = Math.max(2, Math.min(10, e.target.value.split(/\r?\n/).length + 1));
    } else if (e.target.classList.contains('awt-a')) awt.groups[i].award = e.target.value;
    awtLater();
  });
  box.addEventListener('click', function(e){
    var x = e.target.closest('.awt-x'); if (!x) return;
    var i = +x.closest('.awt-g').getAttribute('data-i'), g = awt.groups[i];
    if (String(g.text || '').trim() && !confirm('「' + (g.award || '이 칸') + '」 칸과 적은 이름을 지울까요?')) return;
    awt.groups.splice(i, 1); awtPaint(); awtSave(); awtApply();
  });
  document.getElementById('awtAddClub').addEventListener('click', function(){
    var at = 0; awt.groups.forEach(function(g, i){ var k = awdKindOf(g.award); if (k === 'clubs' || k === 'w3') at = i + 1; });
    awt.groups.splice(at, 0, {award:' CLUB', text:''}); awtPaint(); awtSave();
    var inp = document.querySelectorAll('#awtBox .awt-a')[at]; if (inp){ inp.focus(); inp.setSelectionRange(0, 0); }
  });
  document.getElementById('awtAddMvp').addEventListener('click', function(){
    awt.groups.push({award:'', text:''}); awtPaint(); awtSave();
    var all = document.querySelectorAll('#awtBox .awt-a'); if (all.length) all[all.length - 1].focus();
  });
  document.getElementById('awtClear').addEventListener('click', function(){
    if (!confirm('적은 이름을 모두 지우고 처음 칸으로 돌릴까요?')) return;
    awt.groups = AWT_START.map(function(g){ return {award:g.award, text:''}; }); awtPaint(); awtSave(); awtApply();
  });
  document.getElementById('awdOrg').addEventListener('input', awtLater);
  document.getElementById('awtTabs').addEventListener('click', function(e){ var b = e.target.closest('button[data-m]'); if (b) awtMode(b.getAttribute('data-m')); });
  document.getElementById('awtDemo').addEventListener('click', function(){
    var has = awt.groups.some(function(g){ return String(g.text || '').trim(); });
    if (has && !confirm('지금 적은 이름 대신 예시 이름으로 채울까요? (적은 것은 지워집니다)')) return;
    awt.groups = AWT_DEMO.map(function(g){ return {award:g[0], text:g[1]}; });
    if (!document.getElementById('awdOrg').value) document.getElementById('awdOrg').value = '견본본부';
    awtPaint(); awtSave(); awtApply();
  });
  awtApply();
}

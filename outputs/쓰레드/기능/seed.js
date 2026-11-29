window.__vis=function(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0;};
window.__find=function(txt,sel){var L=[].slice.call(document.querySelectorAll(sel||'button,a,div,span,label,b'));
  var m=L.filter(function(e){return __vis(e)&&(e.innerText||'').trim().indexOf(txt)===0;});
  m.sort(function(a,b){return (a.innerText||'').length-(b.innerText||'').length;});return m;};
window.__clk=function(txt,n,sel){var m=__find(txt,sel);if(!m.length)throw new Error('no '+txt);(m[n||0]).click();return m.length;};

(function(){
  document.querySelectorAll('#osLoginGate,#osGuideOvl,#osOvl,#osGuide').forEach(function(x){x.remove();});
  OS.session = { user: { id: 'me' } };
  OS.profile = { id: 'me', name: '홍길동', role: 'owner', active: true, plan: 'vip' };
  window.osLoadProfile = function(){}; window.osProfileApply = function(){};
  window.osShowLoginGate = function(){}; window.arLoad = function(){};
  window.osLoadClients = function(){}; window.cmLoadAll = function(cb){ if(cb)cb(); };
  window.toast = function(){}; window.setupDone = function(){ return true; }; window.actLoad = function(){};
  try{ AR.loaded = true; AR.busy = ''; AR.cliRows = []; AR.db = []; AR.calls = []; }catch(e){}
  var t = new Date(), iso = function(d){ return d.toISOString().slice(0,10); };
  var ago = function(n){ var d=new Date(t); d.setDate(d.getDate()-n); return iso(d); };
  var aft = function(n){ var d=new Date(t); d.setDate(d.getDate()+n); return iso(d); };
  var P = [
   ['c1','김민수','010-1234-0001',1978,'M', ago(320), aft(30), '11-30', '출산 · 육아'],
   ['c2','이정우','010-1234-0002',1985,'M', ago(600), aft(90), '03-02', ''],
   ['c3','박서연','010-1234-0003',1990,'F', '', '', '07-14', '결혼 준비'],
   ['c4','최도현','010-1234-0004',1972,'M', ago(30), aft(400), '12-01', ''],
   ['c5','정하늘','010-1234-0005',1988,'F', ago(1100), aft(12), iso(new Date(t.getTime()+864e5)).slice(5), '이사 · 내 집'],
   ['c6','한지우','010-1234-0006',1995,'F', ago(90), '', '05-20', ''],
   ['c7','서준호','010-1234-0007',1981,'M', ago(200), aft(200), '09-09', '자녀 진학'],
   ['c8','홍길동','010-1234-0008',1969,'M', ago(1400), aft(45), '01-15', '은퇴 준비']
  ];
  OSC.loaded = true; OSC.busy = false; OSC.err = '';
  OSC.list = P.map(function(r){ return { id:r[0], name:r[1], name_masked:r[1], phone:r[2], birth_year:r[3], gender:r[4],
     advisor_id:'me', created_at: ago(400)+'T00:00:00Z' }; });
  CM.loaded = true; CM.meta = {};
  P.forEach(function(r){ CM.meta[r[0]] = cmRead({ cd:r[5], due:r[6], bd:r[7], care:r[8] }); });
  try{ CC.calls = { c1: ago(40), c2: ago(70), c3: ago(3), c4: ago(1), c5: ago(100), c6: ago(20), c7: ago(10), c8: ago(5) }; }catch(e){}
})();

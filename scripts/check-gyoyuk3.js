/* 📚 교육 덱 — 본인부담상한제 · 복합재가급여 · 일배책 (세 덱 → 한 덱 X1072) — 판 X1068

   사장님 말씀 (2026-12-19) — 「본인부담상한제, 복합재가, 일배책에 대한 이해 각각 교육 자료 만들어」

   세 덱은 app/상담자료/교육/ 에 있고 옷(edu-deck.css)과 넘기기(edu-deck.js)를 한 벌로 같이 씁니다 (5번).
   여기서 재는 것 (브라우저 없음 · 몇 초) —
     [1] 세 덱이 있고, 한 벌 옷·넘기기를 부르나 (덱 안에 따로 옷을 지어 넣지 않았나 — 5번)
     [2] 짧은가 — 표지 포함 10장 이하 (「너무 길다」)
     [3] 표지 빼고 <b>모든 장에 출처</b>가 서 있나 (9번 · 지어내지 않는다 1번)
     [4] 숫자가 공식 표와 같은가 — 공단 2026 상한액 14칸 · 복지부 재가 한도 1·2등급
     [5] 조건을 빼먹지 않았나 — 상한액 「매년 바뀝니다」 · 상한제는 급여에만 · 복합재가 「두 가지 이상」·90일·판매중지
         · 일배책 「전동」 제외 · 누수 2020년 4월 · 비례보상
     [6] tnum 없음 (4-1번) · 한 장 안 조각 애니메이션 없음 (발표자 보기 다음 장 미리보기)
     [7] edu-deck.js 문법
   ── 판 X1069 · 사장님 말씀 (2026-12-19) 「더 쉽고 고급스럽게 만들어줘 정말 보기 쉽게 공부할수 있도록」 ──
     [2] 한 장에 한 가지로 나누면서 장이 늘었습니다 — 표지 포함 12장 이하로 넓힙니다
     [8] 공부하는 자리가 서 있나 — 「단어 정리」(.term 셋 이상) · 「확인 퀴즈」(문제 셋, 문제마다 정답 칸이 처음부터 들어 있나)
     [9] 퀴즈 「정답 보기」 를 눌러도 다음 장으로 안 넘어가나 — 넘기기가 그 누름을 받지 않나 (edu-deck.js)
   ── 판 X1072 · 사장님 말씀 (2026-12-19) 「더 쉽게 하나로 쭉 이어가줘 세개를」 ──
     세 덱 → 한 덱 「생활보장_세가지.html」 (홍길동 님 가족 가상 이야기 하나로 병원비 → 돌봄 → 실수)
     [2] 22장 이하 · [8] 단어 칩 아홉 이상(갈래마다 셋) · 퀴즈 여섯 이상(갈래마다 둘)
     [10] 세 갈래가 차례대로 잇나 — 이야기 장 셋 · data-part 1 → 2 → 3 · 세 갈래 띠 이름 */
'use strict';
var fs=require('fs'),path=require('path'),vm=require('vm');
var D=path.join(__dirname,'..','app','상담자료','교육');
var bad=[],ok=0;
function t(c,m){ if(c) ok++; else bad.push(m); }
function rd(f){ try{ return fs.readFileSync(path.join(D,f),'utf8'); }catch(e){ return null; } }

/* 판 X1072 — 사장님 말씀 (2026-12-19) 「더 쉽게 하나로 쭉 이어가줘 세개를」 → 세 덱을 한 덱으로 잇고
   예전 세 파일은 지웠습니다 (5번: 같은 숫자가 두 곳에 있으면 한쪽만 고쳐집니다). 재는 것은 셋을 합친 그대로입니다. */
var DECKS={
  '생활보장_세가지.html':{
    must:['매년 바뀝니다','급여에만','비급여','선별급여','사전급여','사후환급','226만','3조 760억','89.1',
          '두 가지 이상','방문요양, 방문목욕, 방문간호, 주ㆍ야간보호 및 단기보호','90일','특약 무효','판매중지','20만원 수준','인지지원등급','15%','통합재가서비스',
          '전동킥보드','2020년 4월','구조 하자','이사','급배수시설누출손해','150만','파인','가족형','세대를 같이하는 친족'],
    nums:['90','112','173','326','446','536','843','143','181','245','404','580','698','1,096'],bar:true,
    nums2:['2,512,900','2,891,400','2,331,200','2,682,300','101.9','109.8','116.5'],
    parts:3}
};
var css=rd('edu-deck.css'), js=rd('edu-deck.js');
t(css&&js,'[1] edu-deck.css · edu-deck.js 가 없습니다');
Object.keys(DECKS).forEach(function(f){
  var h=rd(f), d=DECKS[f];
  if(!h){ bad.push('[1] '+f+' 가 없습니다'); return; }
  t(/href="edu-deck\.css"/.test(h)&&/src="edu-deck\.js"/.test(h),'[1] '+f+' — 한 벌 옷·넘기기를 안 부릅니다');
  t(!/<style[\s>]/i.test(h),'[1] '+f+' — 덱 안에 <style> 을 따로 지었습니다 (옷은 edu-deck.css 한 벌)');
  var ss=h.split(/<section class="s/).slice(1);
  t(ss.length>=5&&ss.length<=22,'[2] '+f+' — '+ss.length+'장 (5~22장 · 세 갈래를 합친 한 덱)');
  /* [10] 세 갈래가 차례대로 잇나 — 이야기 장(.chap)이 갈래마다 하나, data-part 가 1 → 2 → 3 으로만 간다 */
  if(d.parts){
    var seq=(h.match(/data-part="(\d)"/g)||[]).map(function(x){return +x.match(/\d/)[0];});
    var mono=seq.length>0&&seq.every(function(v,k){return k===0||v>=seq[k-1];});
    t(mono&&seq[0]===1&&seq[seq.length-1]===d.parts,'[10] '+f+' — 갈래가 1 → 2 → 3 차례로 잇지 않습니다');
    t((h.match(/<section class="s chap"/g)||[]).length===d.parts,'[10] '+f+' — 이야기 장이 갈래마다 하나가 아닙니다');
    t(/data-parts="[^"]+,[^"]+,[^"]+"/.test(h),'[10] '+f+' — 세 갈래 띠 이름(data-parts)이 없습니다');
  }
  ss.forEach(function(s,i){
    if(/^ cover/.test(s)) return;
    t(/class="src"/.test(s)||/<b>출처<\/b>/.test(s),'[3] '+f+' '+(i+1)+'장 — 출처가 없습니다');
  });
  var txt=h.replace(/<[^>]+>/g,' ');
  d.must.forEach(function(m){ t(txt.indexOf(m)>=0||h.indexOf(m)>=0,'[5] '+f+' — 「'+m+'」 이(가) 빠졌습니다'); });
  /* 막대 그림의 칸 하나하나가 표와 같은지 — 그림 글자(>값<)로 잽니다. 같은 수가 본문에 또 있어도 속지 않게 */
  if(d.bar) d.nums.forEach(function(n){ t(h.indexOf('>'+n+'</text>')>=0,'[4] '+f+' — 상한액 막대에 공식 값 「'+n+'」 이(가) 없습니다'); });
  (d.nums2||(d.bar?[]:d.nums)).forEach(function(n){ t(new RegExp('(^|[^0-9,.])'+n.replace(/[.,]/g,'\\$&')+'([^0-9]|$)').test(txt),'[4] '+f+' — 공식 값 「'+n+'」 이(가) 화면에 없습니다'); });
  t((h.match(/class="word"/g)||[]).length>=9,'[8] '+f+' — 단어 칩이 갈래마다 셋이 안 됩니다');
  var qz=h.split(/class="qz[ "]/).slice(1);
  t(qz.length>=6,'[8] '+f+' — 확인 퀴즈 문제가 '+qz.length+'개 (갈래마다 둘 · 여섯 이상)');
  qz.forEach(function(q,k){ t(/class="a"><span class="ox [ox]">[OX]<\/span><span>[^<]{6,}/.test(q),'[8] '+f+' 퀴즈 '+(k+1)+' — 정답·풀이 칸이 비었습니다'); });
  t(!/font-feature-settings[^;}]*tnum|tabular-nums/.test(h),'[6] '+f+' — tnum 을 썼습니다 (4-1번)');
});
if(css) t(!/font-feature-settings[^;}]*tnum|tabular-nums/.test(css),'[6] edu-deck.css — tnum 을 썼습니다');
if(js){
  t(!/fragment|data-step|\.step\b/.test(js),'[6] edu-deck.js — 한 장 안 조각 애니메이션이 있습니다');
  t(/closest\('\.qz button'\)/.test(js)&&/stopPropagation/.test(js)&&/closest\('a,\.qz'\)/.test(js),'[9] edu-deck.js — 퀴즈 누름이 넘기기로 번집니다 (정답 보기 → 다음 장)');
  try{ new vm.Script(js); ok++; }catch(e){ bad.push('[7] edu-deck.js 문법 — '+e.message); }
}
if(bad.length){ console.log('❌ 교육 덱 셋 — '+bad.length+'곳\n  '+bad.join('\n  ')); process.exit(1); }
console.log('✅ 교육 덱 셋 — '+ok+'가지 다 맞습니다');

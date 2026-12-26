#!/usr/bin/env node
/* 블로그 올리기 세트 공장 (app/blog-kit.html) — 판 X1219 · 사장님 말씀 2026-12-09
   「이렇게 블로그를 쓸수 있도록 자동화할수 있는 프로그램을 개발하자」

   지키는 것 (눈에 보이는 결과로 잽니다 · CLAUDE.md 8번):
   ① 원고의 사진 자리가 사진 순서대로 이름을 받나 — 붙여넣기판의 파란 줄 수 = 사진 자리 수, 이름이 하나씩 맞나
   ② 검사가 지어내지 않고 세나 — 실제 술벗상회 원고에서 키워드 10번 · 사진 15장 · 태그 15개 · 금지어 0
   ③ ★ 금지어를 넣으면 ⛔ 가 서나 · 키워드를 9번으로 줄이면 ⛔ 가 서나 (안 우는 알람은 알람이 아니다)
   ④ zip 이 진짜 zip 인가 — 파일 수 · 한글 이름 UTF-8 깃발 · CRC 가 내용과 맞나 · 파이썬 zipfile 로 다시 읽히나
   ⑤ ★ 사진을 어디에도 저장하지 않나 — localStorage 에 싣는 것은 글과 설정뿐 (3번)
   ⑥ 보고치기판이 복사를 막나 · 마지막 칸에 장소·예약이 서나
*/
const fs=require('fs'), path=require('path'), vm=require('vm'), cp=require('child_process'), os=require('os');
const ROOT=path.join(__dirname,'..'), F=path.join(ROOT,'app/blog-kit.html');
const html=fs.readFileSync(F,'utf8');
let bad=0; const ok=(c,m)=>{ console.log((c?'  ✅ ':'  ❌ ')+m); if(!c) bad++; };
const core=(html.match(/<script id="kit-core">([\s\S]*?)<\/script>/)||[])[1];
ok(!!core,'kit-core 블록이 있다');
const box={module:{exports:{}},TextEncoder,Buffer}; vm.runInNewContext(core,box); const KIT=box.module.exports;
const SAMPLE=path.join(ROOT,'docs/블로그글/원고_순천술벗상회.txt');
const text=fs.readFileSync(SAMPLE,'utf8');
const opt={place:'술벗상회',area:'순천 조례동',kw:'순천 숙성회',when:'2026-12-11T07:30',name:'순천술벗상회'};
const doc=KIT.parse(text);
// ①
ok(doc.photos.length===15,'사진 자리 15곳을 읽는다 ('+doc.photos.length+')');
const names=doc.photos.map((p,i)=>KIT.photoName(i,i===0?'대표사진':'사진'));
const paste=KIT.pasteHtml(doc,names,Object.assign({whenText:KIT.whenText(opt.when)},opt));
const slots=(paste.match(/class="slot"/g)||[]).length;
ok(slots===15,'붙여넣기판 파란 줄 = 15 ('+slots+')');
ok(names.every(n=>paste.indexOf(n)>=0),'파란 줄마다 그 차례의 파일 이름');
// 인용구 모양을 글마다 바꾼다 (2026-12-24 블로그 코치 「인용구든 사진이든 매번 다른느낌으로」) — 고르면 안내에 서고, 안 고르면 안 선다
{ const pq=KIT.pasteHtml(doc,names,Object.assign({whenText:'',quote:'말풍선'},opt));
  ok(/인용구 모양은 <b>«말풍선»/.test(pq) && !/인용구 모양은/.test(paste),'고른 인용구 모양이 붙여넣기 안내에 선다 · 안 고르면 안 선다'); }
// 서브제목은 «인용구»로 (사장님 말씀 2026-12-24 「인용구로 부제목 쓰는것도 만들어야지」) — 첫 사진보다 앞에 인용구 안내 + 인용구 칸으로 서나
{ const sm=paste.match(/<p class="mark">[^<]*서브제목[^<]*인용구[^<]*<\/p><blockquote class="quote subtitle"><h2>([^<]*)<\/h2>/);
  ok(!!sm && sm[1].indexOf('술벗상회')>=0 && paste.indexOf(sm[0])<paste.indexOf('class="slot"'),'서브제목이 첫 사진 앞에 «인용구» 안내와 함께 인용구 칸으로 선다');
  const bare=KIT.pasteHtml(KIT.parse(text.replace(doc.subtitle,'[구분선]')),names,Object.assign({whenText:''},opt));
  ok(!/quote subtitle/.test(bare),'★ 서브제목이 없으면 그 인용구 칸도 안 선다 (헛칸 없음)'); }
const re=KIT.withFiles(text.replace(/ 파일: \S+/g,''),names);
ok((re.match(/파일: /g)||[]).length===15 && re.indexOf('[사진 15] 파일: 15_사진.jpg')>=0,'「파일:」 없는 원고에도 차례대로 이름을 단다');
ok(KIT.whenText('2026-12-11T07:30')==='12월 11일(금) 오전 7:30','예약 시각을 사람 말로 ('+KIT.whenText('2026-12-11T07:30')+')');
// ②
const C=KIT.check(doc,opt), get=n=>C.find(c=>c.name===n)||{};
ok(get('키워드 횟수').lv==='ok' && /10번/.test(get('키워드 횟수').say),'키워드 「순천 숙성회」 10번을 센다 — '+get('키워드 횟수').say);
ok(get('금지어').lv==='ok','금지어 0');
ok(get('태그').lv==='ok' && get('첫 태그').lv==='ok','태그 15개 · 맨 앞 #순천숙성회');
{ const cp=KIT.check(KIT.parse(text.replace('[제목] 순천 숙성회 맛집',"[제목] 순천 숙성회 맛집 '술벗상회'")),opt);
  ok(cp.find(c=>c.name==='상호 자리').lv==='ok','상호를 키워드 뒤 제목에 넣으면 ok (12-25 결정)');
  ok(!/술벗상회/.test(cp.find(c=>c.name==='제목·서브제목 겹침').say),'제목과 서브제목에 상호가 둘 다 있어도 상호는 겹침으로 안 센다'); }
ok(get('상호 자리').lv==='warn','★ 제목에 상호가 없으면 ⚠️ (12-25 결정)');
// ③ 되돌림
const C2=KIT.check(KIT.parse(text.replace('오늘은 벗들이랑','내돈내산으로 벗들이랑')),opt);
ok(C2.find(c=>c.name==='금지어').lv==='bad','★ 「내돈내산」 을 넣으면 ⛔');
ok(C.find(c=>c.name==='확인 필요 빈칸').lv==='ok','술벗상회 원고엔 빈칸이 없다');
// 한 줄 짧게 (2026-12-25 상위 맛집 글 27개 분석) — 긴 줄이 많으면 ⚠, 짧게 끊으면 ok
{ const longT='[제목] 순천 숙성회 맛집\n\n'+Array(8).fill('이 문장은 일부러 아주 길게 늘여 써서 한 줄에 스물다섯 글자를 훌쩍 넘기도록 만든 줄입니다').join('\n\n');
  const shortT='[제목] 순천 숙성회 맛집\n\n'+Array(8).fill('짧게 끊은 한 줄이에요').join('\n\n');
  const a1=KIT.check(KIT.parse(longT),opt).find(c=>c.name==='한 줄 짧게'), a2=KIT.check(KIT.parse(shortT),opt).find(c=>c.name==='한 줄 짧게');
  ok(a1&&a1.lv==='warn'&&a2&&a2.lv==='ok','★ 긴 줄이 많으면 ⚠ · 짧게 끊으면 ok — '+(a1&&a1.say)); }
// 마무리는 글마다 바꿔도 된다 (2026-12-24 「마지막 글 부분 변환」) — 말을 바꿔도 ok, 부탁을 빼면 ⚠
{ const end1=KIT.check(KIT.parse(text.replace(/오늘 내용이 유익하셨다면 서이추·공감·댓글 부탁드립니다\.?/,'도움 되셨다면 공감 한 번, 궁금한 건 댓글로! 서로이웃도 환영이에요')),opt).find(c=>c.name==='마무리 문장');
  ok(end1 && end1.lv==='ok','마무리 말을 바꿔도 이웃·공감·댓글 부탁이 있으면 ok — '+(end1&&end1.say));
  const end2=KIT.check(KIT.parse(text.replace(/오늘 내용이 유익하셨다면 서이추·공감·댓글 부탁드립니다\.?/,'').replace(/공감|댓글|서이추|서로이웃/g,'')),opt).find(c=>c.name==='마무리 문장');
  ok(end2 && end2.lv==='warn','★ 부탁을 다 빼면 ⚠ — '+(end2&&end2.say)); }
const dn=fs.readFileSync(path.join(__dirname,'..','docs','블로그글','원고_둔산동농민뜨끈이.txt'),'utf8'), dopt={kw:'둔산동 뼈구이',place:'농민뜨끈이'};
const D1=KIT.check(KIT.parse(dn),dopt);
ok(D1.every(c=>c.lv!=='bad') && D1.find(c=>c.name==='제목·서브제목 겹침').lv==='ok','둔산동 원고 — ⛔ 0 · 제목과 서브제목이 안 겹친다');
const D2=KIT.check(KIT.parse(dn.replace('농민뜨끈이 | 회사 동료들이랑','농민뜨끈이 | 매운 뼈구이를 회사 동료들이랑')),dopt).find(c=>c.name==='제목·서브제목 겹침');
ok(D2.lv==='bad' && /뼈구이/.test(D2.say),'★ 서브제목에 제목 낱말(뼈구이)을 넣으면 ⛔ — '+D2.say);
const W1=D1.find(c=>c.name==='글자 수');
ok(W1 && W1.lv==='ok','둔산동 원고 글자 수 1,500자 이상 — '+(W1&&W1.say));
const short=dn.split('[소제목] 둔산동 뼈구이, 이렇게 먹으면 좋아요')[0]+'\n[태그] #둔산동뼈구이';
const W2=KIT.check(KIT.parse(short),dopt).find(c=>c.name==='글자 수');
ok(W2.lv==='bad','★ 뒤 절반을 잘라 1,500자 아래로 내리면 ⛔ — '+W2.say);
const D3=KIT.check(KIT.parse(text),opt).find(c=>c.name==='제목·서브제목 겹침');
ok(D3.lv==='bad' && /조례동/.test(D3.say) && /숙성회/.test(D3.say),'★ 꼴만 바뀐 겹침도 잡는다 (숙성회 ↔ 숙성하는) — '+D3.say);
const C5=KIT.check(KIT.parse(text.replace('오늘은 벗들이랑','[[확인 필요: 누구와]] 오늘은 벗들이랑')),opt);
ok(C5.find(c=>c.name==='확인 필요 빈칸').lv==='bad','★ [[확인 필요]] 가 남으면 ⛔ (지어내지 않은 자리를 그대로 올리지 않게)');
let t9=text, k=0; t9=t9.replace(/순천 숙성회/g,m=>(++k===4?'순천 회':m));
const c9=KIT.check(KIT.parse(t9),opt).find(c=>c.name==='키워드 횟수');
ok(c9.lv==='bad','★ 키워드를 9번으로 줄이면 ⛔ — '+c9.say);
const c3=KIT.check(KIT.parse(text.replace('[제목] 순천 숙성회 맛집','[제목] 술벗상회 순천 숙성회 맛집')),opt).find(c=>c.name==='상호 자리');
ok(c3.lv==='warn','★ 상호가 메인키워드보다 앞이면 ⚠️');
// ④ zip
const fake=names.map(n=>({name:n,data:Uint8Array.from([0xff,0xd8,0xff,0xd9])}));
const set=KIT.build(text,opt,fake);
ok(set.files.length===5+15,'세트 파일 20개 (글 5 + 사진 15)');
const z=Buffer.from(set.zip);
ok(z.readUInt32LE(0)===0x04034b50 && z.readUInt16LE(6)===0x0800,'zip 머리 · UTF-8 깃발');
ok(z.readUInt32LE(14)===KIT.crc32(Buffer.from(set.files[0].data,'utf8')),'첫 파일 CRC 가 내용과 맞다');
const tmp=path.join(os.tmpdir(),'blogkit_'+process.pid+'.zip'); fs.writeFileSync(tmp,z);
let py=''; try{ py=cp.execFileSync('python3',['-c','import zipfile,sys;z=zipfile.ZipFile(sys.argv[1]);print(z.testzip(),len(z.namelist()),z.namelist()[1])',tmp]).toString().trim(); }catch(e){ py='ERR '+e.message; }
fs.unlinkSync(tmp);
ok(/^None 20 순천술벗상회_올리기세트\/1_붙여넣기_순천술벗상회\.html$/.test(py),'파이썬 zipfile 이 다시 읽는다 — '+py);
// ⑤
const ui=html.split('<script id="kit-core">')[1].split('</script>')[1];
const saveFn=(ui.match(/function save\(\)\{([\s\S]*?)\}\s*function load/)||[])[1]||'';
ok(/localStorage\.setItem\(SAVE/.test(saveFn) && !/PH|img|photo|data:/i.test(saveFn),'★ 저장은 글·설정뿐 — 사진(PH)은 안 싣는다');
ok(!/fetch\(|XMLHttpRequest|sendBeacon/.test(html),'바깥으로 보내는 자리가 없다');
// ⑥
const pr=KIT.prompterHtml(doc,names,Object.assign({whenText:'12월 11일(금) 오전 7:30'},opt));
ok(/addEventListener\("copy"/.test(pr),'보고치기판이 복사를 막는다');
ok(/«장소» → 술벗상회/.test(pr) && /12월 11일\(금\) 오전 7:30/.test(pr),'마지막 칸에 장소·예약');
// ⑦ 독자가 묻고 사장님이 답한다 (2026-12-17) — 질문은 뽑되 답은 지어내지 않는다
{
  /* 사장님 답(맛 · 방향)을 넣기 전 원고로 잰다 — 간판 글만 남은 상태 */
  const g=fs.readFileSync(path.join(ROOT,'docs/블로그글/원고_곡성휴게소갑쭈새.txt'),'utf8')
    .replace('**Q. 맛은 어때요?**\nA. **매콤하고 맛있었어요.**\n\n','').replace('**Q. 어느 방향이에요?**\nA. 천안 방향 곡성휴게소예요.\n','')
    .replace(', 매콤하고 맛있었어요',''), go={place:'곡성휴게소',kw:'곡성휴게소'};
  ok(g.indexOf('맛있었어요')<0 && g.indexOf('매콤달콤')>0,'(잴 원고: 사장님 맛 답은 빠지고 간판 글만 남았다)');
  const qs=KIT.askReader(KIT.parse(g),go), open=qs.filter(q=>!q.has).map(q=>q.id);
  ok(open.indexOf('taste')>=0,'★ 간판 글 「매콤달콤한 양념」 을 사장님 맛 평가로 착각하지 않는다 — 맛 질문이 선다');
  ok(open.indexOf('dir')>=0 && open.indexOf('park')<0,'휴게소 글에는 휴게소 질문(방향)을, 맛집 질문(주차)은 안 묻는다');
  const same=KIT.addAnswers(g,[{bq:'맛은 어때요?',a:'  '}],go);
  ok(same===g,'★ 답을 비우면 원고가 한 글자도 안 바뀐다 (지어내지 않는다)');
  const g2=KIT.addAnswers(g,[{bq:'맛은 어때요?',a:'홍길동 답 한 줄'}],go);
  ok(g2.indexOf('**Q. 맛은 어때요?**\nA. 홍길동 답 한 줄')>=0 && g2.indexOf('홍길동 답 한 줄')<g2.indexOf('✔ 오늘의'),'답은 내 말 그대로 Q&A 맨 끝(정리 앞)에 들어간다');
  ok(KIT.askReader(KIT.parse(g2),go).find(q=>q.id==='taste').has,'답한 질문은 다음에 「넘겨도 돼요」 로 내려간다');
  const h=KIT.addAnswers('[제목] 가\n\n주차 [[확인 필요: 주차]]\n',[{hole:'[[확인 필요: 주차]]',a:'건물 뒤 무료'}],{});
  ok(h.indexOf('주차 건물 뒤 무료')>=0 && h.indexOf('[[')<0,'원고 빈칸 [[…]] 은 그 자리를 답으로 바꾼다');
}
// ⑧ 여러분 · 아이스브레이킹 (2026-12-17 「여러분 이라는 호칭으로 … 처음에 내가 경험했던것들로 아이스브레이킹」)
{
  const g=fs.readFileSync(path.join(ROOT,'docs/블로그글/원고_곡성휴게소갑쭈새.txt'),'utf8'), go={place:'곡성휴게소',kw:'곡성휴게소'};
  const c=x=>KIT.check(KIT.parse(x),go).find(r=>r.name==='여러분 · 첫머리');
  ok(c(g).lv==='ok','곡성휴게소 첫머리가 「여러분」 으로 말을 건다');
  const noYou=g.replace('여러분도 고속도로 타면','고속도로 타면');
  ok(c(noYou).lv==='warn','★ 첫머리에서 「여러분」 을 빼면 ⚠ 가 선다');
  const bare='[제목] 가\n나\n\n안녕하세요, 하루를 조금씩 쌓는 윤시보그입니다 :)\n\n[사진 01]\n';
  const q=KIT.askReader(KIT.parse(bare),{}).find(x=>x.id==='ice');
  ok(q && !q.has,'첫머리에 내 이야기가 없으면 「어디 가던 길이었어요?」 를 묻는다');
  ok(KIT.askReader(KIT.parse(g),go).find(x=>x.id==='ice').has,'이미 「저는 이날 …」 로 시작하면 넘긴다');
  const b2=KIT.addAnswers(bare,[{at:'open',a:'홍길동 이야기 한 줄'}],{});
  ok(/윤시보그입니다 :\)\n\n홍길동 이야기 한 줄\n\n\[사진 01\]/.test(b2),'답은 인사 바로 다음 첫 문단으로 들어간다');
}
// ⑨ 사진 위 포인트 글 (2026-12-17 「사진 위에 포인트로 글도 써줘」 · 12-18 「사진 전부 다 해줘야지」)
{
  const t=fs.readFileSync(path.join(ROOT,'docs/블로그글/원고_삼식이포차.txt'),'utf8'), d=KIT.parse(t), P=KIT.photoPoints(d);
  ok(P.length===d.photos.length,'사진 자리마다 포인트 글 한 벌 ('+P.length+'/'+d.photos.length+')');
  ok(P.slice(1).every(q=>q.big && q.big.length<=18),'★ 큰 글은 다 서고 18자 안쪽 — '+P.filter(q=>!q.big||q.big.length>18).map(q=>q.n+':'+q.big).join(' / '));
  ok(P.every(q=>!/\*\*|==|[\uD83C-\uDBFF]/.test(q.big+q.small)),'★ 굵게·형광펜 표시와 이모지는 사진에 안 찍힌다');
  ok(P.every(q=>!q.small || q.small.indexOf(q.big)<0),'작은 글이 큰 글을 되풀이하지 않는다');
  const body=KIT.bodyText(d).replace(/\*\*|==/g,'').replace(/[「」]/g,'');
  ok(P.every(q=>q.big.split(' ').every(w=>body.indexOf(w.replace(/[,.]$/,''))>=0)),'★ 포인트 글은 원고에 있는 말만 (지어내지 않는다)');
  ok(/장어구이/.test(P[11].big) && /닭도리탕/.test(P[10].big),'12번 = 장어구이 · 11번 = 닭도리탕 — 사진 바로 다음 문단을 읽는다');
  const th=KIT.thumbText(d,{});
  ok(th.tag==='순천 조례동 맛집' && /17병/.test(th.l2),'썸네일 글 = 제목 「키워드ㅣ…, …」 → 띠 · 두 줄 ('+JSON.stringify(th)+')');
  const ui=html.slice(html.indexOf('<!-- ───────────── 화면'));
  ok(/id="b_pts"/.test(html) && /KIT\.photoPoints/.test(ui),'✨ 사진 전부 채우기 단추가 원고에서 읽는다');
  ok(/yunsiborg_me_v1/.test(ui) && !/yunsiborg_me_v1/.test(saveFn),'내 사진은 따로 이 브라우저에만 — 글 저장(save)엔 안 섞인다');
}
console.log(bad?`\n❌ blog-kit ${bad}곳`:'\n✅ blog-kit 다 지킴'); process.exit(bad?1:0);

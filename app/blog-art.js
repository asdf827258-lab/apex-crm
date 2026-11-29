/* 블로그에 넣을 그림 — 직접 그려서 PNG 로 내보낸다
   ══════════════════════════════════════════════════════════════════════
   글은 다 됐는데 [이미지: …] 자리가 비어 있으면 그 글은 못 올린다.
   캔바를 열어 열 장을 만들다 보면 그날 발행이 끝난다.

   남의 삽화를 떠 오지 않는다 — 인쇄에서 뭉개지고, 무엇보다 남의 것이다.
   사진도 안 쓴다. SVG 로 직접 그린다.

   <b>그림에서 지어내기가 더 위험하다.</b> 글은 읽다가 「출처가 없네」
   하고 넘어가지만, 그래프는 <b>본 사람이 사실로 기억한다.</b> 캡처되면
   우리 글이 아니라 그 그림만 돌아다닌다. 그래서

     · <b>축과 눈금이 있는 그래프를 그리지 않는다.</b> 그 숫자가 우리에게
       없다. 없는 곡선을 그리면 그것이 근거가 되어 버린다.
     · 그림에 들어가는 글자는 <b>글감이나 초안에서 그대로</b> 온다.
     · 여덟 칸 이름은 <b>지도</b>(apex-map-data.js)에서 읽는다. 여기에
       다시 적어 두면 지도가 바뀔 때 한쪽만 늙는다.
     · 꼬리말 회사·이름은 앱에 적어 두신 <b>내 소개</b>에서 읽는다.
       안 적어 두셨으면 아무것도 안 쓴다 — 없는 이름을 만들지 않는다. */

/* ── 폰에서 읽히는 크기 ─────────────────────────────────────────────
   1200px 그림이 네이버 본문에서 폰으로 보면 <b>360px 안팎으로 줄어든다.</b>
   본문 글자를 25px 로 그리면 그 자리에서 <b>7px</b> 가 된다 — 안 읽힌다.
   실제로 그래서 캡처해 가도 아무것도 안 보였다. 그래서

     · 본문 글자는 <b>32px 아래로 내려가지 않는다</b>(폰에서 약 10px).
     · 칸이 모자라면 <b>칸을 줄이지 글자를 줄이지 않는다</b> —
       네 칸을 한 줄에 넣던 것을 두 줄로 내린다.
     · 옅은 회색 글씨를 안 쓴다. 본문은 --ink, 보조는 --sub 까지만.

   check-blogauto 가 <b>32px 아래 글자가 있으면 빨간불</b>을 켠다. */
const TS = { big:66, h:46, sub:36, body:34, cap:28, tiny:24 };
const MINBODY = 32;

/* ── 보이는 결 ────────────────────────────────────────────────────
   금융 앱들이 요즘 쓰는 결을 따릅니다 — <b>큰 글자 · 높은 대비 · 넉넉한
   여백 · 둥근 모서리 · 옅은 회색 바탕</b>. 색만 흉내 내는 것이 아니라
   <b>읽기 쉬운 쪽</b>이라서 그렇게 합니다.

   그림(캐릭터)은 <b>직접 그립니다.</b> 남의 앱 캐릭터를 떠 오면 저작권
   문제이고, 무엇보다 우리 것이 아닙니다. 아래 PIC 은 동그라미·모난네모·
   선 몇 개로 우리가 그린 것이고, 얼굴을 그리지 않습니다 — 표정을 넣으면
   그때부터 남의 것을 닮게 됩니다. (CLAUDE.md 9) */
const SV = { w:1200, ink:'#191F28', sub:'#4E5968', dim:'#8B95A1',
             brand:'#3182F6', line:'#E5E8EB', soft:'#F2F4F6', bg:'#FFFFFF' };
const RAD = 24;
const FONT = "'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif";

/* ══════════ 우리가 그린 그림 조각 ══════════
   동그라미·모난네모·선 몇 개로만 그립니다. <b>얼굴은 그리지 않습니다</b> —
   눈코입을 넣는 순간 남의 캐릭터를 닮게 되고, 그때부터 우리 것이 아닙니다.
   크기는 s(한 변)로 받고, 왼쪽 위 (x,y)에 놓습니다. */
const PIC = {
  /* 사람 — 머리 동그라미 + 어깨 */
  person(x,y,s,c){ const r=s*0.22;
    return '<circle cx="'+(x+s/2)+'" cy="'+(y+r+s*0.06)+'" r="'+r+'" fill="'+c+'"/>'+
      '<path d="M '+(x+s*0.12)+' '+(y+s)+' a '+(s*0.38)+' '+(s*0.34)+' 0 0 1 '+(s*0.76)+' 0 z" fill="'+c+'"/>'; },
  /* 종이 — 증권·서류 */
  doc(x,y,s,c){ const w=s*0.74, h=s*0.92, X=x+(s-w)/2, Y=y+(s-h)/2, f=s*0.22;
    return '<path d="M '+X+' '+Y+' h '+(w-f)+' l '+f+' '+f+' v '+(h-f)+' h '+(-w)+' z" fill="'+c+'" opacity=".18"/>'+
      '<path d="M '+X+' '+Y+' h '+(w-f)+' l '+f+' '+f+' v '+(h-f)+' h '+(-w)+' z" fill="none" stroke="'+c+'" stroke-width="'+(s*0.055)+'" stroke-linejoin="round"/>'+
      '<path d="M '+(X+w-f)+' '+Y+' v '+f+' h '+f+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.055)+'"/>'+
      [0.44,0.6,0.76].map(k=>'<line x1="'+(X+w*0.18)+'" y1="'+(Y+h*k)+'" x2="'+(X+w*0.82)+'" y2="'+(Y+h*k)+'" stroke="'+c+'" stroke-width="'+(s*0.05)+'" stroke-linecap="round"/>').join(''); },
  /* 지갑·통장 */
  wallet(x,y,s,c){ const w=s*0.84, h=s*0.62, X=x+(s-w)/2, Y=y+(s-h)/2;
    return '<rect x="'+X+'" y="'+Y+'" width="'+w+'" height="'+h+'" rx="'+(s*0.14)+'" fill="'+c+'" opacity=".18"/>'+
      '<rect x="'+X+'" y="'+Y+'" width="'+w+'" height="'+h+'" rx="'+(s*0.14)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.055)+'"/>'+
      '<circle cx="'+(X+w*0.76)+'" cy="'+(Y+h/2)+'" r="'+(s*0.08)+'" fill="'+c+'"/>'; },
  /* 병원 — 더하기 */
  cross(x,y,s,c){ const t=s*0.24, m=s*0.5, L=s*0.76;
    return '<rect x="'+(x+m-t/2)+'" y="'+(y+(s-L)/2)+'" width="'+t+'" height="'+L+'" rx="'+(t*0.35)+'" fill="'+c+'"/>'+
      '<rect x="'+(x+(s-L)/2)+'" y="'+(y+m-t/2)+'" width="'+L+'" height="'+t+'" rx="'+(t*0.35)+'" fill="'+c+'"/>'; },
  /* 맥박 — 치료 */
  pulse(x,y,s,c){ const m=y+s/2;
    return '<path d="M '+(x+s*0.08)+' '+m+' h '+(s*0.2)+' l '+(s*0.1)+' '+(-s*0.26)+' l '+(s*0.16)+' '+(s*0.5)+
      ' l '+(s*0.11)+' '+(-s*0.24)+' h '+(s*0.27)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.1)+
      '" stroke-linecap="round" stroke-linejoin="round"/>'; },
  /* 시계 — 쉬는 동안 */
  clock(x,y,s,c){ const r=s*0.38, cx=x+s/2, cy=y+s/2;
    return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+c+'" opacity=".18"/>'+
      '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.075)+'"/>'+
      '<path d="M '+cx+' '+(cy-r*0.52)+' V '+cy+' H '+(cx+r*0.42)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.075)+'" stroke-linecap="round" stroke-linejoin="round"/>'; },
  /* 방패 — 가족보호 */
  shield(x,y,s,c){ const w=s*0.68, X=x+(s-w)/2, Y=y+s*0.1, h=s*0.8;
    const d='M '+(X+w/2)+' '+Y+' l '+(w/2)+' '+(h*0.2)+' v '+(h*0.34)+' q 0 '+(h*0.34)+' '+(-w/2)+' '+(h*0.46)+
            ' q '+(-w/2)+' '+(-h*0.12)+' '+(-w/2)+' '+(-h*0.46)+' v '+(-h*0.34)+' z';
    return '<path d="'+d+'" fill="'+c+'" opacity=".18"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.07)+'" stroke-linejoin="round"/>'; },
  /* 받쳐 드는 손 — 간병. 아래로 벌어진 손바닥 위에 사람을 얹는다 */
  hand(x,y,s,c){ const cx=x+s/2, palm=y+s*0.62, r=s*0.13;
    return '<circle cx="'+cx+'" cy="'+(y+s*0.28)+'" r="'+r+'" fill="'+c+'"/>'+
      '<path d="M '+(cx-s*0.34)+' '+palm+' q '+(s*0.34)+' '+(s*0.3)+' '+(s*0.68)+' 0" fill="none" stroke="'+c+
      '" stroke-width="'+(s*0.09)+'" stroke-linecap="round"/>'+
      '<path d="M '+(cx-s*0.34)+' '+palm+' q '+(s*0.34)+' '+(s*0.3)+' '+(s*0.68)+' 0 z" fill="'+c+'" opacity=".2"/>'; },
  /* 집 — 자산이전 */
  home(x,y,s,c){ const w=s*0.72, X=x+(s-w)/2, Y=y+s*0.16, h=s*0.66;
    return '<path d="M '+(X-s*0.06)+' '+(Y+h*0.34)+' L '+(X+w/2)+' '+Y+' L '+(X+w+s*0.06)+' '+(Y+h*0.34)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.075)+'" stroke-linecap="round" stroke-linejoin="round"/>'+
      '<rect x="'+X+'" y="'+(Y+h*0.3)+'" width="'+w+'" height="'+(h*0.7)+'" rx="'+(s*0.06)+'" fill="'+c+'" opacity=".18"/>'+
      '<rect x="'+X+'" y="'+(Y+h*0.3)+'" width="'+w+'" height="'+(h*0.7)+'" rx="'+(s*0.06)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.075)+'"/>'; },
  /* 새싹 — 은퇴·연금 */
  seed(x,y,s,c){ const cx=x+s/2, b=y+s*0.86;
    return '<path d="M '+cx+' '+b+' V '+(y+s*0.42)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.075)+'" stroke-linecap="round"/>'+
      '<path d="M '+cx+' '+(y+s*0.54)+' q '+(-s*0.3)+' '+(-s*0.06)+' '+(-s*0.3)+' '+(-s*0.3)+' q '+(s*0.3)+' 0 '+(s*0.3)+' '+(s*0.3)+' z" fill="'+c+'" opacity=".55"/>'+
      '<path d="M '+cx+' '+(y+s*0.46)+' q '+(s*0.3)+' '+(-s*0.06)+' '+(s*0.3)+' '+(-s*0.3)+' q '+(-s*0.3)+' 0 '+(-s*0.3)+' '+(s*0.3)+' z" fill="'+c+'"/>'; },
  /* 물음표 — 질문 */
  ask(x,y,s,c){ const cx=x+s/2;
    return '<circle cx="'+cx+'" cy="'+(y+s/2)+'" r="'+(s*0.42)+'" fill="'+c+'" opacity=".14"/>'+
      '<path d="M '+(cx-s*0.13)+' '+(y+s*0.34)+' a '+(s*0.14)+' '+(s*0.14)+' 0 1 1 '+(s*0.15)+' '+(s*0.17)+
      ' v '+(s*0.09)+'" fill="none" stroke="'+c+'" stroke-width="'+(s*0.085)+'" stroke-linecap="round"/>'+
      '<circle cx="'+(cx+s*0.02)+'" cy="'+(y+s*0.7)+'" r="'+(s*0.055)+'" fill="'+c+'"/>'; }
};
/* 여덟 칸에 붙는 그림 — 지도의 칸 순서 그대로 */
const W8PIC = ['wallet','cross','pulse','clock','shield','seed','hand','home'];

const xe = s => (s == null ? '' : String(s)).replace(/&/g,'&amp;').replace(/</g,'&lt;')
                .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function wrap(s, per){
  s = String(s || '').replace(/\s+/g,' ').trim();
  const out = []; let line = '';
  for (const w of s.split(' ')){
    if (!line) line = w;
    else if ((line + ' ' + w).length <= per) line += ' ' + w;
    else { out.push(line); line = w; }
    while (line.length > per){ out.push(line.slice(0, per)); line = line.slice(per); }
  }
  if (line) out.push(line);
  return out;
}
function tx(lines, x, y, size, lh, fill, weight, anchor){
  return '<text x="'+x+'" y="'+y+'" font-family="'+FONT+'" font-size="'+size+'" font-weight="'+(weight||400)+
    '" fill="'+fill+'" text-anchor="'+(anchor||'start')+'">'+
    lines.map((l,i)=>'<tspan x="'+x+'" dy="'+(i?lh:0)+'">'+xe(l)+'</tspan>').join('')+'</text>';
}
/* 여덟 칸 이름 — 지도에서 읽는다. 지도가 없으면 그 그림은 안 그린다. */
function wallets(){
  try{ const k = APEX_MAP && APEX_MAP.kids && APEX_MAP.kids.wallets;
       return (k && k.length) ? k : []; }catch(e){ return []; }
}
/* 내 소개 — 앱이 아이디별 칸에 저장해 둔 것을 그대로 읽는다 */
function brand(){
  let best = null;
  try{
    for (let i = 0; i < localStorage.length; i++){
      const k = localStorage.key(i);
      if (!k || k.indexOf('apex_intro_') !== 0) continue;
      const v = JSON.parse(localStorage.getItem(k) || 'null');
      if (v && (v.org || v.name) && (!best || (v.at || 0) > (best.at || 0))) best = v;
    }
  }catch(e){}
  if (!best) return '';
  return [best.org, best.name ? (best.name + (best.title ? ' ' + best.title : '')) : ''].filter(Boolean).join(' · ');
}
const svg = (w,h,body) => '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+
  '" viewBox="0 0 '+w+' '+h+'"><rect width="'+w+'" height="'+h+'" fill="'+SV.bg+'"/>'+body+'</svg>';
function foot(w,h,c){
  const b = brand();
  return '<rect x="0" y="'+(h-6)+'" width="'+w+'" height="6" fill="'+(c||SV.brand)+'"/>'+
    (b ? tx([b], w-56, h-32, 24, 0, SV.sub, 700, 'end') : '');
}

/* ── 날마다 같은 그림이 나가지 않게 ──────────────────────────────
   매일 올리기로 바꾸고 나서 생긴 문제다. 대표 이미지가 서른 날 똑같으면
   블로그가 죽어 보인다. 그렇다고 <b>없는 것을 그려 넣지는 않는다</b> —
   숫자도 그래프도 아니고, <b>색과 무늬만</b> 바꾼다.
   무늬는 <b>날짜와 갈래에서</b> 나온다. 그래서 같은 글은 다시 그려도
   같은 그림이다 — 어제 올린 글을 다시 뽑았는데 딴 그림이면 헷갈린다. */
function seedn(row){
  const s = String((row && row.ymd) || '') + '|' + String((row && row.kind) || '');
  let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}
/* 갈래 색 — 갈래 표(blog.html)가 답한다. 여기에 다시 적어 두지 않는다. */
function kcolor(row){
  try{ const c = KINDS[row.kind] && KINDS[row.kind].c; if (c) return c; }catch(e){}
  return SV.brand;
}
/* 무늬 넷 — 축도 눈금도 숫자도 없다. 읽을 것이 없으니 근거가 되지 않는다. */
function deco(n, W, H, c){
  const o = 'opacity=".10"', a = [];
  if (n % 4 === 0){
    for (let i = 0; i < 6; i++)
      a.push('<circle cx="'+(W-150-i*34)+'" cy="'+(H-140+((i%2)?26:0))+'" r="'+(90-i*11)+'" fill="none" stroke="'+c+'" stroke-width="10" '+o+'/>');
  } else if (n % 4 === 1){
    for (let i = 0; i < 9; i++)
      a.push('<rect x="'+(W-120-i*46)+'" y="'+(H-60-i*22)+'" width="18" height="'+(40+i*22)+'" rx="9" fill="'+c+'" '+o+'/>');
  } else if (n % 4 === 2){
    for (let i = 0; i < 5; i++)
      a.push('<path d="M '+(W-460+i*40)+' '+H+' A 230 230 0 0 1 '+(W-40)+' '+(H-420+i*40)+'" fill="none" stroke="'+c+'" stroke-width="12" '+o+'/>');
  } else {
    for (let i = 0; i < 7; i++)
      a.push('<rect x="'+(W-330+i*44)+'" y="'+(H-330+i*44)+'" width="180" height="180" rx="26" fill="none" stroke="'+c+'" stroke-width="9" '+o+'/>');
  }
  return a.join('');
}

/* 초안에서 뽑아 쓰는 것 — 있는 줄만 가져온다 */
function pickTitle(row){
  const t = (row && row.out) || '';
  const m = t.match(/##\s*제목\s*후보[^\n]*\n+([\s\S]{0,400}?)\n\s*\n/);
  if (m){
    const first = m[1].split('\n')[0].replace(/^\s*[-*\d.)\s]+/,'').replace(/^["'“”]|["'“”]$/g,'').trim();
    if (first.length > 4) return first;
  }
  return (row && row.seed && row.seed.title) || '';
}
/* 한 줄에 몇 글자가 들어가나. <b>한글은 글자 하나가 글자 크기만큼 넓다</b> —
   영문 기준(0.6)으로 잡으면 칸을 넘어 오른쪽이 잘린다. 실제로 표 카드에서
   마지막 칸이 잘려 나갔다. 넉넉히 1.02 로 잡고 좌우 여백을 뺀다. */
function fits(w, size, pad){ return Math.max(4, Math.floor((w - (pad || 44)) / (size * 1.02))); }
/* 한 줄에 다 못 담으면 <b>말줄임을 붙여</b> 자른다. 말없이 자르면
   「대개 같은 자리가 비어 있」 처럼 문장이 끊긴 채 카드에 박혀 나간다 — 실제로 그랬다. */
function clip(t, n){
  const s = String(t == null ? '' : t);
  return s.length <= n ? s : s.slice(0, Math.max(1, n - 1)).replace(/[\s,·—-]+$/, '') + '…';
}

/* 초안의 <b>첫 비교표</b>를 그대로 가져온다. 칸을 만들어 넣지 않는다 —
   네이버에 붙인 표는 폰에서 글자가 뭉개지고 가로로 잘린다. 그림으로 한 번 더 준다. */
/* 표를 맞히는 자는 <b>하나</b>만 둔다 — 세는 쪽과 떠 오는 쪽이 따로 놀면
   한쪽만 고쳐져 「표가 둘인데 하나로 세는」 자리가 생긴다 (5번). */
const TBLSRC = '(^\\|[^\\n]*\\|\\s*$\\n)+';
/* 초안에 표가 몇 개인가 — 떠 온 토막을 글에서 뺄지 말지를 가른다. */
function tableCount(text){
  return (String(text == null ? '' : text).match(new RegExp(TBLSRC, 'gm')) || []).length;
}
function pickTable(row){
  const t = (row && row.out) || '';
  const m = t.match(new RegExp(TBLSRC, 'm'));
  if (!m) return null;
  const rows = m[0].trim().split('\n')
    .map(l => l.replace(/^\||\|$/g,'').split('|').map(c => c.trim()))
    .filter(r => !r.every(c => /^:?-{2,}:?$/.test(c)));
  if (rows.length < 2 || rows[0].length < 2) return null;
  /* 떠 온 토막(src)도 함께 돌려준다 — 이 표를 그림으로 내보내면 글에서는 빼야 한다. */
  return { head: rows[0], body: rows.slice(1, 7), src: m[0] };
}
/* 초안의 <b>강조 한 줄</b>(> 로 시작하는 줄)만 가져온다. 없으면 안 그린다 —
   본문에서 아무 문장이나 뽑아 크게 걸면, 우리가 강조한 적 없는 말이 대표가 된다. */
function pickQuote(row){
  const t = (row && row.out) || '';
  const m = t.match(/^>\s*(.+)$/m);
  const q = m ? m[1].trim() : '';
  return (q.length >= 10 && q.length <= 90) ? { q, src: m[0] } : { q:'', src:'' };
}
/* 「자주 묻는 것」 토막에서 <b>묻고 답한 짝</b>만 가져온다.
   ★ 묻기만 하고 답이 없는 줄은 <b>안 센다</b> — 반쪽은 사람도 AI 도 못 읽는다.
   ★★ 떠 와도 <b>글에서 빼지 않는다</b>(artSource 가 빈 글을 돌려준다). 표는 폰에서
     잘려 그림으로 한 번 더 주고 글자도 남기는데, Q&A 는 <b>글자가 전부</b>다 —
     네이버도 AI 도 그림 속 글자는 못 읽는다. 그림은 캡처해 가시라고 덧붙이는 것뿐이다. */
/* ⚠ 머리글은 <b>줄 끝까지</b> 집는다. 낱말까지만 집으면 m[0] 이 「## 자주 묻」 에서
   끊겨, 남은 「는 것」 이 토막 안에 섞이고 머리글을 제목으로 쓸 때 잘려 나온다 —
   체크 카드에서 실제로 「혼자서도」 만 찍혔다. */
const QNAHEAD = /^#{2,3}[^\n]*(?:자주\s*묻|자주\s*하시는\s*질문|Q\s*&\s*A|묻고\s*답)[^\n]*$/m;
function pickQna(row){
  const t = (row && row.out) || '';
  const m = t.match(QNAHEAD);
  if (!m) return [];
  const rest = t.slice(m.index + m[0].length);
  const end = rest.search(/^#{1,3}\s/m);
  const clean = x => x.replace(/\*\*/g, '').replace(/^[-*>\s]+/, '').trim();
  const out = []; let q = '';
  (end < 0 ? rest : rest.slice(0, end)).split('\n').forEach(l => {
    const c = clean(l);
    const mq = c.match(/^Q[.):\s]\s*(.+)$/i), ma = c.match(/^A[.):\s]\s*(.+)$/i);
    if (mq){ q = mq[1].trim(); return; }
    if (ma && q){ out.push({ q, a: ma[1].trim() }); q = ''; }
  });
  return out.slice(0, 4);
}
/* 「혼자서도 지금 해 보실 수 있는 것」 토막의 <b>「- 」 줄</b>만 가져온다.
   주문서가 이 소제목을 <b>반드시</b> 넣게 시키므로 거의 언제나 선다.
   ★ 이것도 글에서 <b>안 뺀다</b> — 리스트는 AI 가 집어 가는 자리다 (GEO · 판 X603).
   ⚠ 토막 밖 「- 」 줄은 안 센다. 해시태그도 「- 」 로 적히는 일이 있어, 글 전체에서
     긁으면 해시태그가 체크 항목으로 둔갑한다. */
const CHKHEAD = /^#{2,3}[^\n]*(?:혼자서도|직접\s*해\s*보|오늘\s*해\s*보실|스스로\s*해\s*보)[^\n]*$/m;
function pickChecks(row){
  const t = (row && row.out) || '';
  const m = t.match(CHKHEAD);
  if (!m) return { t:'', items:[] };
  const rest = t.slice(m.index + m[0].length);
  const end = rest.search(/^#{1,3}\s/m);
  const items = ((end < 0 ? rest : rest.slice(0, end)).match(/^[-*]\s+(.+)$/gm) || [])
    .map(l => l.replace(/^[-*]\s+/, '').replace(/\*\*/g, '').trim())
    .filter(Boolean).slice(0, 6);
  return { t: m[0].replace(/^#{2,3}\s*/, '').trim(), items };
}
/* 카드가 <b>초안에서 떠 온</b> 토막을 돌려준다. 떠 오는 자가 여기 하나뿐이니
   (pickTable·pickQuote), 무엇을 떠 왔는지도 여기서만 답한다 (CLAUDE.md 5).
   실제로 붙여넣어 보니 같은 표가 <b>글로 한 번, 그림으로 또 한 번</b> 나왔다. */
function artSource(id, text){
  const row = { out: text };
  if (id === 'table'){ const d = pickTable(row); return d ? d.src : ''; }
  if (id === 'quote') return pickQuote(row).src;
  /* ★ Q&A 와 체크리스트는 <b>떠 와도 안 뺀다</b> — 빼면 네이버·AI 가 읽을 글자가
     사라진다. 둘 다 GEO 가 집어 가는 자리다 (판 X603). */
  if (id === 'qna' || id === 'check') return '';
  return '';
}
/* 초안에는 사장님이 보시는 «작업란»이 섞여 있다 — 제목 후보·메타 설명 같은 것.
   골라 쓰시라고 화면에는 보여 드리지만 <b>블로그에 나가면 안 된다.</b>
   실제로 네이버에 붙여넣어 보니 「제목 후보 5개」가 글 맨 위에 그대로 실렸다.
   해시태그는 여기 없다 — 그것은 <b>진짜 글의 일부</b>라 나가야 하고, 목차에만 안 넣는다. */
const DESKLABEL = ['본문'];                    /* 칸 이름만 빼고 안에 든 글은 그대로 둔다 */
const DESKONLY  = ['제목\\s*후보','메타\\s*설명','딛고\\s*선','이미지·삽화','시의성'];  /* 통째로 뺀다 */
const SKIPHEAD = new RegExp(DESKLABEL.concat(DESKONLY).join('|') + '|해시태그');
/* 작업란을 걷어 낸 글을 돌려준다 — 이것이 <b>독자가 읽는 글</b>이다. */
function deskCut(md){
  const only  = new RegExp('^#{1,3}[^\\n]*(?:' + DESKONLY.join('|') + ')'),
        label = new RegExp('^#{1,3}\\s*(?:' + DESKLABEL.join('|') + ')\\s*$'),
        head  = /^#{1,3}\s+/, out = [];
  let skip = false;
  for (const l of String(md || '').split('\n')){
    if (head.test(l)){ skip = only.test(l); if (skip || label.test(l)) continue; }
    if (!skip) out.push(l);
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+/, '');
}
/* 작업란에서 <b>사장님이 골라 쓰실 것</b>만 뽑아 온다 — 제목 후보와 메타 설명.
   버리는 것이 아니라 <b>다른 칸에 넣으실 것</b>이라 따로 드린다. */
function deskPick(md){
  const t = String(md || ''), grab = re => { const m = t.match(re); return m ? m[1] : ''; };
  const block = nm => grab(new RegExp('(?:^|\\n)#{1,3}[^\\n]*' + nm + '[^\\n]*\\n([\\s\\S]*?)(?:\\n#{1,3}\\s|$)')).trim();
  return {
    titles: block('제목\\s*후보').split('\n').map(l => l.replace(/^[-*]\s*/, '').trim()).filter(Boolean),
    meta: block('메타\\s*설명').replace(/\n+/g, ' ').trim()
  };
}
/* 소제목은 ## 로 시켰지만, 손으로 고치실 때 ### 를 쓰시는 일이 있다.
   그때 목차 카드가 <b>말없이 빠졌다</b> — 실제로 그래서 한 장이 안 섰다.
   ## 도 ### 도 소제목으로 읽는다. #### 부터는 안 읽는다(너무 잘게 쪼갠 것). */
function pickHeads(row){
  const t = (row && row.out) || '', out = []; let m;
  const re = /^#{2,3}\s+(.+)$/gm;
  while ((m = re.exec(t))){
    const h = m[1].trim().replace(/^\d+[.)]\s*/,'');
    if (SKIPHEAD.test(h) || out.includes(h)) continue;
    out.push(h);
  }
  return out.slice(0, 6);
}

const ART = {
 cover:{ t:'대표 이미지', need:'draft', scan:true,
  why:'글 맨 위에 걸리는 한 장. 초안의 제목이 그대로 들어갑니다.',
  make(row){
    const W = SV.w, H = 630, ttl = pickTitle(row);
    if (!ttl) return { err:'제목을 아직 못 뽑았습니다 — 초안을 먼저 만들어 주세요.' };
    /* ★ 여태 제목을 <b>카드 폭 전체</b>로 접었습니다. 오른쪽 아래에는 사람
       그림이 서 있어서, 제목이 석 줄이 되면 <b>셋째 줄이 그 위로 올라탔습니다.</b>
       짧은 제목으로만 눈으로 봐서 여태 안 들켰습니다. 그림이 서는 기둥만큼
       비우고 접습니다 — 글자를 줄이지 않고 폭을 줄입니다 (이 파일 머리말). */
    const PILLAR = 200;
    let size = 66, ls = wrap(ttl, fits(SV.w - 144 - PILLAR, size, 0));
    if (ls.length > 3){ size = 56; ls = wrap(ttl, fits(SV.w - 144 - PILLAR, size, 0)); }
    if (ls.length > 4){ size = 48; ls = wrap(ttl, fits(SV.w - 144 - PILLAR, size, 0)).slice(0, 5); }
    const lh = size + 22;
    const top = Math.max(96, (H - ls.length * lh - 70) / 2);
    const n = seedn(row), c = kcolor(row);
    return { w:W, h:H, alt:ttl, text:ttl, svg: svg(W, H,
      '<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="'+SV.soft+'"/>'+
      deco(n, W, H, c)+
      '<rect x="64" y="56" width="'+(W-128)+'" height="'+(H-112)+'" rx="'+RAD+'" fill="#FFFFFF"/>'+
      '<rect x="112" y="'+(top-46)+'" width="'+(String(KINDS[row.kind].t).length * 27 + 44)+'" height="46" rx="23" fill="'+c+'"/>'+
      tx([KINDS[row.kind].t], 134, top - 14, 26, 0, '#FFFFFF', 700)+
      tx(ls, 112, top + 64 + size * 0.2, size, lh, SV.ink, 800)+
      '<circle cx="'+(W-186)+'" cy="'+(H-186)+'" r="86" fill="'+c+'" opacity=".12"/>'+
      PIC.person(W - 250, H - 250, 128, c)+
      foot(W,H,c)) };
  }},

 news:{ t:'뉴스 카드', need:'seed',
  why:'기사 제목·언론사·날짜를 그대로 옮긴 카드입니다. 본문은 옮기지 않습니다.',
  make(row){
    const s = row.seed, W = SV.w, H = 630;
    if (!s || (!s.paper && !s.when)) return { err:'이 글감은 기사가 아닙니다.' };
    const ls = wrap(s.title, 20);
    return { w:W, h:H, text:s.title, alt: s.title + ' — ' + (s.paper||'') + ' 기사 소개 카드',
      svg: svg(W, H,
      '<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="'+SV.soft+'"/>'+
      '<rect x="64" y="56" width="'+(W-128)+'" height="'+(H-112)+'" rx="'+RAD+'" fill="#FFFFFF"/>'+
      PIC.doc(W-260, 120, 120, SV.brand)+
      tx(['오늘의 소식'], 104, 156, TS.cap, 0, SV.brand, 800)+
      tx(ls, 104, 232, ls.length>3?46:54, ls.length>3?64:74, SV.ink, 800)+
      tx([[s.paper||'', s.when||''].filter(Boolean).join('  ·  ')], 104, H-146, TS.body, 0, SV.sub, 700)+
      tx(['기사 제목과 출처만 옮겼습니다. 본문은 원문에서 확인해 주세요.'], 104, H-102, TS.tiny, 0, SV.sub, 500)+
      foot(W,H)) };
  }},

 ask:{ t:'질문 카드', need:'seed',
  why:'상담에서 실제로 나온 질문을 그대로 크게 실은 카드입니다.',
  make(row){
    /* ★ 여태 글자 자리를 <b>y=300 에 못 박아</b> 두었습니다. 질문이 짧으면
       위아래가 휑하고 길면 꼬리글로 내려앉았습니다. <b>가운데로 모으고</b>
       길이에 따라 크기를 고릅니다 — 짧은 질문일수록 크게 섭니다.
       썸네일 결을 지키려고 1200×630 은 그대로 둡니다 (세미나 15 「톤 일정」). */
    const s = row.seed, W = SV.w, H = 630, c = kcolor(row);
    let size = 58, ls = wrap(s.title, fits(W - 224, size, 0));
    if (ls.length > 3){ size = 46; ls = wrap(s.title, fits(W - 224, size, 0)); }
    if (ls.length > 4){ size = 40; ls = wrap(s.title, fits(W - 224, size, 0)).slice(0, 5); }
    if (ls.length <= 2) size = 66, ls = wrap(s.title, fits(W - 224, size, 0));
    const lh = size + 22, ico = 96, foo = 116;
    /* 그림 · 글 · 꼬리글 세 덩어리를 한 묶음으로 보고 가운데에 놓는다 */
    const blk = ico + 44 + ls.length * lh + 34 + TS.cap;
    const top = Math.max(116, (H - blk) / 2);
    return { w:W, h:H, text:s.title, alt: s.title + ' — 상담에서 자주 나오는 질문 카드',
      svg: svg(W, H,
      '<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="'+SV.soft+'"/>'+
      '<rect x="64" y="56" width="'+(W-128)+'" height="'+(H-112)+'" rx="'+RAD+'" fill="#FFFFFF"/>'+
      PIC.ask(112, top, ico, c)+
      tx(ls, 112, top + ico + 44 + size * 0.82, size, lh, SV.ink, 800)+
      tx(['상담에서 실제로 나온 질문입니다'], 112, top + blk, TS.cap, 0, c, 800)+
      foot(W, H, c)) };
  }},

 steps:{ t:'순서 카드', need:'seed',
  why:'전체 지도의 순서를 번호대로 옮긴 카드입니다.',
  make(row){
    const s = row.seed, W = SV.w;
    const raw = String((s && s.steps) || '').split('\n').filter(Boolean);
    if (!raw.length) return { err:'이 글감에는 순서가 없습니다.' };
    const n = Math.min(raw.length, 6), H = 230 + n * 110 + 56;
    let b = tx(wrap(s.title, 22), 64, 116, TS.h, 56, SV.ink, 800);
    for (let i = 0; i < n; i++){
      const y = 200 + i * 110, t = raw[i].replace(/^\d+\.\s*/,'');
      b += '<rect x="64" y="'+y+'" width="'+(W-128)+'" height="88" rx="'+RAD+'" fill="'+SV.soft+'"/>'+
           '<circle cx="122" cy="'+(y+44)+'" r="30" fill="'+SV.brand+'"/>'+
           tx([String(i+1)], 122, y+56, TS.cap, 0, '#FFFFFF', 800, 'middle')+
           tx([t.slice(0,28)], 176, y+56, TS.body, 0, SV.ink, 800);
    }
    return { w:W, h:H, text:s.title, alt: s.title + ' — 단계별 진행 순서 카드', svg: svg(W, H, b) };
  }},

 w8:{ t:'8통장 구조도', need:'none',
  why:'지도가 아는 여덟 칸을 그대로 그립니다. 금액은 넣지 않습니다.',
  make(){
    const ws = wallets();
    if (ws.length < 8) return { err:'지도(apex-map-data.js)를 못 읽어 여덟 칸 이름이 없습니다 — 그리지 않습니다.' };
    const W = SV.w, cw = (W - 152) / 2, ch = 130, H = 230 + 4 * (ch + 22) + 60;
    let b = tx(['돈이 하는 일을 여덟 칸으로 나눕니다'], 64, 108, TS.h, 0, SV.ink, 800)+
            tx(['칸마다 하는 일이 다릅니다. 어디가 비었는지부터 봅니다.'], 64, 162, TS.cap, 0, SV.sub, 500);
    for (let i = 0; i < 8; i++){
      const x = 64 + (i % 2) * (cw + 24), y = 220 + ((i / 2) | 0) * (ch + 22);
      b += '<rect x="'+x+'" y="'+y+'" width="'+cw+'" height="'+ch+'" rx="'+RAD+'" fill="'+SV.soft+'"/>'+
           '<rect x="'+(x+22)+'" y="'+(y+ch/2-38)+'" width="76" height="76" rx="22" fill="#FFFFFF"/>'+
           (PIC[W8PIC[i]] ? PIC[W8PIC[i]](x+36, y+ch/2-24, 48, SV.brand) : '')+
           tx(wrap(ws[i], 11), x+120, y+ch/2+(ws[i].length>11?-4:12), TS.body, 42, SV.ink, 800);
    }
    return { w:W, h:H, text:'', alt:'8통장으로 나눈 치료비 통장 구조 인포그래픽', svg: svg(W, H, b + foot(W,H)) };
  }},

 flow:{ t:'진단·치료·요양 흐름', need:'none',
  why:'단계마다 어느 칸이 일하는지 그립니다. 금액은 넣지 않습니다.',
  make(){
    const ws = wallets();
    if (ws.length < 8) return { err:'지도를 못 읽어 칸 이름이 없습니다 — 그리지 않습니다.' };
    const W = SV.w, cw = (W - 152) / 2, ch = 176, H = 200 + 2 * (ch + 26) + 130;
    const st = [['① 진단', ws[2]], ['② 치료', ws[1]], ['③ 쉬는 동안', ws[3]], ['④ 오래 아플 때', ws[6]]];
    let b = tx(['병이 지나가는 동안, 어느 칸이 일하나'], 64, 108, TS.h, 0, SV.ink, 800);
    st.forEach((s, i) => {
      const x = 64 + (i % 2) * (cw + 24), y = 180 + ((i / 2) | 0) * (ch + 26);
      b += '<rect x="'+x+'" y="'+y+'" width="'+cw+'" height="'+ch+'" rx="'+RAD+'" fill="'+SV.soft+'"/>'+
           '<rect x="'+(cw+x-104)+'" y="'+(y+28)+'" width="76" height="76" rx="22" fill="#FFFFFF"/>'+
           (PIC[['pulse','cross','clock','hand'][i]] ? PIC[['pulse','cross','clock','hand'][i]](cw+x-90, y+42, 48, SV.brand) : '')+
           tx([s[0]], x+30, y+62, TS.sub, 0, SV.brand, 800)+
           tx(wrap(s[1], 10), x+30, y+118, TS.body, 42, SV.ink, 800);
    });
    b += tx(['보장 내용과 지급 여부는 약관과 심사 결과에 따릅니다.'], 64, H-84, TS.cap, 0, SV.sub, 500) + foot(W,H);
    return { w:W, h:H, text:'', alt:'질병 치료 단계별 보험금 지급 흐름 타임라인', svg: svg(W, H, b) };
  }},

 vs:{ t:'실손과 정액', need:'none',
  why:'두 가지가 어떻게 다른지 그립니다. 막대·눈금은 그리지 않습니다 — 그 숫자가 우리에게 없습니다.',
  make(){
    const ws = wallets();
    if (ws.length < 8) return { err:'지도를 못 읽어 칸 이름이 없습니다 — 그리지 않습니다.' };
    const W = SV.w, H = 700;
    const box = [[ws[1], '쓴 병원비를 정해진 기준에 따라 돌려받는 쪽'],
                 [ws[2], '정해진 사유가 생기면 정해진 금액을 받는 쪽']];
    let b = tx(['두 가지는 하는 일이 다릅니다'], 64, 108, TS.h, 0, SV.ink, 800);
    box.forEach((o, i) => {
      const x = 64 + i * ((W - 128) / 2 + 16), w = (W - 144) / 2;
      b += '<rect x="'+x+'" y="180" width="'+w+'" height="340" rx="'+RAD+'" fill="'+SV.soft+'"/>'+
           (i ? '' : '<rect x="'+x+'" y="180" width="'+w+'" height="340" rx="'+RAD+'" fill="none" stroke="'+SV.brand+'" stroke-width="4"/>')+
           '<rect x="'+(x+w-104)+'" y="212" width="76" height="76" rx="22" fill="#FFFFFF"/>'+
           (PIC[i?'pulse':'cross'] ? PIC[i?'pulse':'cross'](x+w-90, 226, 48, SV.brand) : '')+
           tx(wrap(o[0], 9), x+34, 252, TS.sub, 46, SV.ink, 800)+
           tx(wrap(o[1], 13), x+34, 352, TS.body, 44, SV.sub, 600);
    });
    b += tx(['어느 쪽이 더 좋다가 아니라, 하는 일이 다릅니다.',
             '보장 내용은 약관과 심사 결과에 따릅니다.'], 64, H-112, TS.cap, 36, SV.sub, 500) + foot(W,H);
    return { w:W, h:H, text:'', alt:'실손보험과 정액보험 보장 방식 비교', svg: svg(W, H, b) };
  }},

 table:{ t:'비교표 카드', need:'draft', scan:true,
  why:'초안의 <b>첫 비교표</b>를 그대로 그린 카드입니다. 네이버에 붙인 표는 폰에서 잘려서, 그림으로 한 번 더 줍니다.',
  make(row){
    const d = pickTable(row);
    if (!d) return { err:'초안에 표가 없습니다 — 「비교표 1개 이상」 을 넣게 다시 만들어 보세요.' };
    const W = SV.w, cols = d.head.length, pad = 64, rw = W - pad * 2;
    const lh = 42, c = kcolor(row);
    /* ★ 칸을 <b>똑같이 나누지 않는다.</b> 긴 글이 든 칸과 짧은 칸을 반반으로 자르면
       왼쪽만 두 줄로 접히고 오른쪽은 휑합니다 — 실제로 그렇게 나왔습니다.
       칸마다 <b>가장 긴 글</b>을 재서 그 비율로 나눕니다. 한 칸이 너무 좁아지지
       않게 바닥(전체의 0.22)을 둡니다. */
    const longest = i => Math.max.apply(null,
      [d.head].concat(d.body).map(r => String(r[i] == null ? '' : r[i]).length)) || 1;
    let wts = []; for (let i = 0; i < cols; i++) wts.push(Math.max(longest(i), rw * 0.22 / cols / 18));
    const sum = wts.reduce((a, x) => a + x, 0);
    const ws = wts.map(x => Math.max(rw * 0.22, rw * x / sum));
    const fix = rw / ws.reduce((a, x) => a + x, 0);
    const colw = ws.map(x => x * fix);
    const xs = []; colw.reduce((a, x, i) => { xs[i] = a; return a + x; }, pad);
    /* 줄마다 <b>가장 긴 칸에 맞춰</b> 키를 정한다 — 고정 높이로 두면 두 줄짜리가 잘린다 */
    const rows = [d.head].concat(d.body).map(r => {
      const cells = []; let mx = 1;
      for (let i = 0; i < cols; i++){
        const ls = wrap(String(r[i] == null ? '' : r[i]), fits(colw[i], TS.body));
        cells.push(ls); if (ls.length > mx) mx = ls.length;
      }
      return { cells, h: 40 + mx * lh };
    });
    const H = 190 + rows.reduce((a, r) => a + r.h, 0) + 62;
    let b = tx(['한눈에 견줘 보기'], pad, 112, TS.h, 0, SV.ink, 800);
    let y = 172;
    rows.forEach((r, j) => {
      b += j === 0
        ? '<rect x="'+pad+'" y="'+y+'" width="'+rw+'" height="'+r.h+'" rx="14" fill="'+c+'"/>'
        : '<rect x="'+pad+'" y="'+y+'" width="'+rw+'" height="'+r.h+'" fill="'+(j % 2 ? SV.soft : '#FFFFFF')+'"/>'+
          '<line x1="'+pad+'" y1="'+(y+r.h)+'" x2="'+(pad+rw)+'" y2="'+(y+r.h)+'" stroke="'+SV.line+'" stroke-width="2"/>';
      r.cells.forEach((ls, i) => {
        const top = y + (r.h - ls.length * lh) / 2 + TS.body;
        b += tx(ls, xs[i] + 22, top, TS.body, lh,
                j === 0 ? '#FFFFFF' : (i === 0 ? SV.ink : SV.sub), (j === 0 || i === 0) ? 800 : 600);
      });
      y += r.h;
    });
    return { w:W, h:H, per: fits(colw[0], TS.body), text: d.head.concat(...d.body).join(' '),
      alt: d.head.join(', ') + ' 를 나란히 놓고 견준 비교표',
      svg: svg(W, H, b + foot(W, H, c)) };
  }},

 quote:{ t:'한 문장 카드', need:'draft', scan:true,
  why:'초안에서 <b>&gt; 로 강조한 한 줄</b>만 크게 실은 카드입니다. 독자가 캡처해 가는 자리입니다.',
  make(row){
    const q = pickQuote(row).q;
    if (!q) return { err:'초안에 강조 문장(> 로 시작하는 줄)이 없습니다 — 아무 문장이나 대신 걸지 않습니다.' };
    const W = SV.w, c = kcolor(row);
    let size = 62, ls = wrap(q, fits(SV.w - 232, size, 0));
    if (ls.length > 3){ size = 52; ls = wrap(q, fits(SV.w - 232, size, 0)); }
    const lh = size + 26;
    const H = Math.max(560, 300 + ls.length * lh);
    return { w:W, h:H, text:q, alt: q,
      svg: svg(W, H,
        '<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="'+SV.soft+'"/>'+
        '<rect x="64" y="88" width="10" height="'+(H-232)+'" rx="5" fill="'+c+'"/>'+
        tx(ls, 116, 88 + (H - 232 - ls.length * lh) / 2 + size, size, lh, SV.ink, 800)+
        foot(W, H, c)) };
  }},

 check:{ t:'체크 카드', need:'draft', scan:true,
  why:'초안의 <b>「혼자서도 지금 해 보실 수 있는 것」</b> 을 네모 칸으로 옮긴 카드입니다. 독자가 캡처해 가는 자리입니다. ★ 글에서는 <b>빼지 않습니다</b> — 리스트도 AI 가 집어 갑니다.',
  make(row){
    const d = pickChecks(row);
    if (!d.items.length) return { err:'초안에 「혼자서도 지금 해 보실 수 있는 것」 의 「- 」 줄이 없습니다 — 문단으로 풀어 쓰면 카드로 못 뽑습니다.' };
    const W = SV.w, pad = 64, iw = W - pad * 2, c = kcolor(row);
    const bx = 46, gap = 28, per = fits(iw - bx - gap - 56, TS.body, 0), lh = 44;
    const rows = d.items.map(x => { const ls = wrap(x, per).slice(0, 2);
      return { ls, h: Math.max(84, 34 + ls.length * lh) }; });
    const H = 190 + rows.reduce((a, r) => a + r.h + 16, 0) + 36;
    let b = tx([clip(d.t, 24)], pad, 112, TS.h, 0, SV.ink, 800), y = 172;
    rows.forEach(r => {
      const my = y + r.h / 2;
      b += '<rect x="'+pad+'" y="'+y+'" width="'+iw+'" height="'+r.h+'" rx="'+RAD+'" fill="'+SV.soft+'"/>'+
           '<rect x="'+(pad+28)+'" y="'+(my-bx/2)+'" width="'+bx+'" height="'+bx+'" rx="12" fill="#FFFFFF" stroke="'+c+'" stroke-width="4"/>'+
           '<path d="M '+(pad+40)+' '+my+' l '+(bx*0.26)+' '+(bx*0.26)+' l '+(bx*0.48)+' '+(-bx*0.52)+'" fill="none" stroke="'+c+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'+
           tx(r.ls, pad + 28 + bx + gap, y + (r.h - r.ls.length * lh) / 2 + TS.body, TS.body, lh, SV.ink, 700);
      y += r.h + 16;
    });
    return { w:W, h:H, per, text: d.items.join(' '),
      alt: d.t + ' — ' + d.items.join(', '),
      svg: svg(W, H, b + foot(W, H, c)) };
  }},

 qna:{ t:'자주 묻는 것 카드', need:'draft', scan:true,
  why:'초안의 <b>자주 묻는 것</b> 짝을 그대로 그린 카드입니다. ★ 글에서는 <b>빼지 않습니다</b> — 네이버와 AI 가 읽어 가는 것은 그림이 아니라 글자입니다.',
  make(row){
    const qs = pickQna(row);
    if (!qs.length) return { err:'초안에 「자주 묻는 것」 짝이 없습니다 — Q 와 A 가 짝으로 서 있어야 그립니다. 묻기만 하고 답이 없으면 안 그립니다.' };
    const W = SV.w, pad = 64, iw = W - pad * 2, c = kcolor(row);
    const per = fits(iw - 90, TS.body, 0);
    const items = qs.map(x => {
      const ql = wrap('Q. ' + x.q, per), al = wrap('A. ' + x.a, per);
      return { ql, al, h: 32 + ql.length * 46 + 14 + al.length * 44 + 32 };
    });
    const H = 190 + items.reduce((a, x) => a + x.h + 22, 0) + 48;
    let b = tx(['자주 묻는 것'], pad, 112, TS.h, 0, SV.ink, 800), y = 172;
    items.forEach(x => {
      b += '<rect x="'+pad+'" y="'+y+'" width="'+iw+'" height="'+x.h+'" rx="'+RAD+'" fill="'+SV.soft+'"/>'+
           '<rect x="'+pad+'" y="'+y+'" width="8" height="'+x.h+'" rx="4" fill="'+c+'"/>';
      let ty = y + 32 + TS.body;
      b += tx(x.ql, pad + 34, ty, TS.body, 46, SV.ink, 800);
      ty += x.ql.length * 46 + 14;
      b += tx(x.al, pad + 34, ty, TS.body, 44, SV.sub, 600);
      y += x.h + 22;
    });
    return { w:W, h:H, per, text: qs.map(x => x.q + ' ' + x.a).join(' '),
      alt: qs.map(x => x.q).join(' / ') + ' 에 답한 자주 묻는 것 카드',
      svg: svg(W, H, b + foot(W, H, c)) };
  }},

 toc:{ t:'이 글에서 다루는 것', need:'draft', scan:true,
  why:'초안의 소제목을 그대로 옮긴 카드입니다. 독자가 캡처해 갑니다.',
  make(row){
    const hs = pickHeads(row);
    if (!hs.length) return { err:'초안에서 소제목을 못 찾았습니다.' };
    /* ★ 여태 <b>한 줄로 잘랐습니다</b>(clip) — 「…보험이 아닙…」 처럼 끊겨
       <b>무슨 소제목인지 못 읽었습니다.</b> 목차는 읽으라고 있는 카드인데
       읽을 수가 없었습니다. 두 줄까지 접고, 줄 수만큼 칸을 키웁니다.
       세 줄은 안 갑니다 — 그만큼 긴 소제목이면 목차가 아니라 문단입니다. */
    const W = SV.w, per = fits(W - 198, TS.body, 0), lh = 44;
    const rows = hs.map(h => { const ls = wrap(h, per).slice(0, 2);
      return { ls, h: Math.max(76, 34 + ls.length * lh) }; });
    /* 꼬리말이 앉을 자리를 아래에 비워 둔다 — 안 비우면 마지막 소제목과 겹친다 */
    const H = 190 + rows.reduce((a, r) => a + r.h + 20, 0) + 36;
    let b = tx(['이 글에서 다루는 것'], 64, 112, TS.h, 0, SV.ink, 800);
    let y = 172;
    rows.forEach(r => {
      b += '<rect x="64" y="'+y+'" width="'+(W-128)+'" height="'+r.h+'" rx="'+RAD+'" fill="'+SV.soft+'"/>'+
           '<circle cx="104" cy="'+(y + r.h / 2)+'" r="7" fill="'+kcolor(row)+'"/>'+
           tx(r.ls, 134, y + (r.h - r.ls.length * lh) / 2 + TS.body, TS.body, lh, SV.ink, 800);
      y += r.h + 20;
    });
    return { w:W, h:H, per, text:hs.join(' '), alt:'이 글에서 다루는 내용 요약 카드', svg: svg(W, H, b + foot(W,H)) };
  }}
};

function artFile(id, row){
  const base = ART[id].t + '-' + ((row && row.seed && row.seed.title) || 'apex');
  return base.replace(/[\\/:*?"<>|\s]+/g,'-').replace(/-+/g,'-').slice(0, 50) + '.png';
}
function build(id, row){
  const d = ART[id];
  if (!d) return { err:'그런 그림이 없습니다.' };
  if (d.need === 'draft' && !(row && row.out)) return { err:'초안을 먼저 만들어 주세요.' };
  if (d.need === 'seed'  && !(row && row.seed)) return { err:'글감이 없습니다.' };
  let r;
  try { r = d.make(row); } catch(e){ return { err:'그리지 못했습니다 — ' + (e.message || '') }; }
  if (!r || r.err) return r || { err:'그리지 못했습니다.' };
  /* 우리가 <b>엮어 만든</b> 글자(제목·소제목)에는 같은 잣대를 댄다.
     기사 제목·질문·지도 순서처럼 <b>그대로 옮긴 인용</b>은 손대지 않는다 —
     원문을 고치는 것이 더 나쁘다. */
  if (d.scan && r.text){
    const g = guard(r.text);
    if (g.hits.length) return { err:'그림에 들어갈 말에 고칠 곳이 있습니다 — 「'+g.hits[0].w+'」 '+g.hits[0].why };
  }
  r.id = id; r.t = d.t; r.file = artFile(id, row);
  return r;
}
/* 네이버·티스토리 편집기는 SVG 를 안 받는다. PNG 로 바꿔 내려준다. */
function png(r){
  try{
    const img = new Image();
    const u = URL.createObjectURL(new Blob([r.svg], { type:'image/svg+xml;charset=utf-8' }));
    img.onload = () => {
      try{
        const c = document.createElement('canvas'); c.width = r.w; c.height = r.h;
        const g = c.getContext('2d');
        g.fillStyle = '#FFFFFF'; g.fillRect(0, 0, r.w, r.h); g.drawImage(img, 0, 0);
        URL.revokeObjectURL(u);
        c.toBlob(b => {
          if (!b){ toast('그림을 만들지 못했습니다.'); return; }
          const a = document.createElement('a');
          a.href = URL.createObjectURL(b); a.download = r.file;
          document.body.appendChild(a); a.click();
          setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 600);
        }, 'image/png');
      }catch(e){ toast('그림을 만들지 못했습니다 — ' + (e.message || '')); }
    };
    img.onerror = () => { URL.revokeObjectURL(u); toast('그림을 만들지 못했습니다.'); };
    img.src = u;
  }catch(e){ toast('이 브라우저에서는 그림 내려받기가 안 됩니다.'); }
}

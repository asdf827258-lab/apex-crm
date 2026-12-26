# 순천 조례동 삼식이 포차 썸네일 4가지 — 사장님 말씀 2026-12-17 「썸네일까지 만들어줘 내사진이랑 잘 넣어서」
# 사람 = 사장님이 주신 표지의 반신(누끼) · 음식·간판 = 사장님이 찍은 사진 · 글 = 원고·간판·차림표에 있는 말만
# 사진 원본은 저장소에 올리지 않습니다.
import math
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
C=S+'c48/'; SRC='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/images/'; OUT=S+'ss/thumb/'
import os; os.makedirs(OUT,exist_ok=True)
FD=S+'sb/fonts/package/dist/public/static/'
PRE=lambda w,s: ImageFont.truetype(FD+'Pretendard-%s.otf'%w,s)
ORB=lambda s: ImageFont.truetype(S+'logo2/fonts/ttf/orbitron_900.ttf',s)
def fmap(f): return {k:v for k,v in (l.split('\t') for l in open(C+'ttf/%s.map'%f,encoding='utf-8').read().split('\n') if l)}
FAM={'bhs':fmap('bhs'),'jua':fmap('jua'),'pen':fmap('pen')}
W=1080; GOLD=(240,200,110); RED=(214,38,38); INK=(28,22,18); WHITE=(255,255,255)
_fc={}
def F(fam,ch,size):
    p=FAM[fam].get(ch) if fam in FAM else None
    k=(p or fam,size)
    if k not in _fc: _fc[k]=ImageFont.truetype(p,size) if p else PRE('Black' if fam=='bhs' else 'Bold',int(size*0.85))
    return _fc[k]
def tw(t,size,fam):
    d=ImageDraw.Draw(Image.new('RGB',(4,4))); return sum(size*0.28 if c==' ' else d.textlength(c,font=F(fam,c,size)) for c in t)
def T(im,xy,t,size,fam='bhs',fill=WHITE,stroke=0,sc=INK,anchor='l',shadow=0):
    d=ImageDraw.Draw(im); x,y=xy; w=tw(t,size,fam)
    if anchor=='m': x-=w/2
    if anchor=='r': x-=w
    if shadow:
        sh=Image.new('RGBA',im.size,(0,0,0,0)); T(sh,(x,y+shadow*0.6),t,size,fam,(0,0,0,150),stroke,(0,0,0,150))
        sh=sh.filter(ImageFilter.GaussianBlur(shadow)); im.alpha_composite(sh) if im.mode=='RGBA' else im.paste(sh,(0,0),sh); d=ImageDraw.Draw(im)
    for c in t:
        if c==' ': x+=size*0.28; continue
        f=F(fam,c,size); d.text((x,y),c,font=f,fill=fill,stroke_width=stroke,stroke_fill=sc); x+=d.textlength(c,font=f)
    return w
def tone(p,col=1.18):
    p=ImageOps.autocontrast(p,cutoff=0.5); p=ImageEnhance.Brightness(p).enhance(1.05); p=ImageEnhance.Color(p).enhance(col)
    p=ImageEnhance.Contrast(p).enhance(1.07); r,g,b=p.split(); r=r.point(lambda v:min(255,int(v*1.035))); b=b.point(lambda v:int(v*0.965))
    return Image.merge('RGB',(r,g,b)).filter(ImageFilter.UnsharpMask(2,60,3))
def photo(n,box=None,size=(W,W),rot=0):
    p=Image.open(SRC+'%d.jpg'%n).convert('RGB')
    if rot: p=p.rotate(rot,expand=True)
    p=tone(p)
    if box: p=p.crop(box)
    return ImageOps.fit(p,size,Image.LANCZOS)
EEL=lambda s:photo(63,(0,250,1500,1750),s)       # 장어구이
DAK=lambda s:photo(61,(0,150,1500,1650),s)       # 닭도리탕
SOJU=lambda s:photo(66,(0,200,1500,1700),s)      # 소주 두 병
OUTSIDE=lambda s:photo(49,(0,0,1500,1500),s)     # 외관 간판
HALL=lambda s:photo(58,(0,350,1500,1850),s,90)   # 가게 안 (얼굴은 아래에서 가림 — 흐리게만 씀)
TABLE=lambda s:photo(65,(0,250,1500,1750),s)     # 한 상
ME=Image.open(C+'me48_clean.png').convert('RGBA')            # 618×1040
def me(h,flip=False):
    m=ME.resize((int(ME.width*h/ME.height),h),Image.LANCZOS); return m.transpose(Image.FLIP_LEFT_RIGHT) if flip else m
def put(im,p,xy,glow=None,shadow=True):
    x,y=xy
    if shadow:
        a=p.split()[3].filter(ImageFilter.GaussianBlur(22)); s=Image.new('RGBA',p.size,(0,0,0,0)); s.putalpha(a.point(lambda v:int(v*0.55)))
        im.alpha_composite(s,(x+14,y+10))
    if glow:
        a=p.split()[3].filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(14)); g=Image.new('RGBA',p.size,glow+(0,)); g.putalpha(a.point(lambda v:int(v*0.8)))
        im.alpha_composite(g,(x,y))
    im.alpha_composite(p,(x,y))
def card(p,pad=12,r=18,rot=0,fill=WHITE):
    c=Image.new('RGBA',(p.width+pad*2,p.height+pad*2),(0,0,0,0)); d=ImageDraw.Draw(c); d.rounded_rectangle((0,0,c.width-1,c.height-1),radius=r,fill=fill+(255,))
    m=Image.new('L',p.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,p.width-1,p.height-1),radius=max(0,r-6),fill=255); c.paste(p,(pad,pad),m)
    return c.rotate(rot,resample=Image.BICUBIC,expand=True) if rot else c
def circ(p,d,ring=8,col=WHITE):
    p=ImageOps.fit(p,(d,d),Image.LANCZOS); c=Image.new('RGBA',(d+ring*2,d+ring*2),(0,0,0,0)); dd=ImageDraw.Draw(c); dd.ellipse((0,0,d+ring*2-1,d+ring*2-1),fill=col+(255,))
    m=Image.new('L',(d,d),0); ImageDraw.Draw(m).ellipse((0,0,d-1,d-1),fill=255); c.paste(p,(ring,ring),m); return c
def vgrad(w,h,top,bot):
    g=Image.new('RGBA',(w,h)); d=ImageDraw.Draw(g)
    for y in range(h): t=y/(h-1); d.line((0,y,w,y),fill=tuple(int(top[i]+(bot[i]-top[i])*t) for i in range(4)))
    return g
def sign(im): T(im,(W-36,W-58),'YUNSIBORG',30,'orb',fill=(220,222,228)) if False else ImageDraw.Draw(im).text((W-36,W-40),'YUNSIBORG',font=ORB(24),fill=(225,228,235),anchor='rd')


def badge(im,xy,txt,size=54,bg=RED,fg=WHITE,fam='bhs',rot=0):
    w=int(tw(txt,size,fam))+60; h=size+40
    b=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(b); d.rounded_rectangle((0,0,w-1,h-1),radius=h//2,fill=bg+(255,))
    T(b,(30,14),txt,size,fam,fill=fg)
    if rot: b=b.rotate(rot,resample=Image.BICUBIC,expand=True)
    im.alpha_composite(b,xy)
def place_me(im,h,glow=None,flip=False,dx=0):
    m=me(h,flip); x=(0 if flip else W-m.width)+dx; put(im,m,(x,W-m.height+10),glow=glow)

# A 포차 밤 — 간판 사진 어둡게 · 네온 글씨 · 소주 17병 도장
def tA():
    im=OUTSIDE((W,W)).convert('RGBA'); im=Image.alpha_composite(im,Image.new('RGBA',(W,W),(6,10,30,150)))
    im.alpha_composite(vgrad(W,W,(0,0,0,40),(0,0,0,200)))
    place_me(im,900,glow=(90,170,255))
    T(im,(52,70),'순천 조례동',74,'bhs',fill=(120,200,255),shadow=8)
    T(im,(46,170),'포차',250,'bhs',fill=WHITE,stroke=4,sc=(40,120,255),shadow=14)
    T(im,(52,440),'1차에서',96,'bhs',fill=(255,226,90),shadow=8)
    badge(im,(44,575),'소주 17병',92,RED,rot=6)
    T(im,(56,790),'다섯이서 장어구이 · 닭도리탕',40,'jua',fill=WHITE,shadow=6)
    sign(im); return im

# B 17 — 소주 사진 위에 큰 숫자
def tB():
    im=SOJU((W,W)).convert('RGBA'); im=Image.alpha_composite(im,Image.new('RGBA',(W,W),(0,40,20,120)))
    im.alpha_composite(vgrad(W,W,(0,0,0,0),(0,0,0,190)))
    place_me(im,820,glow=(140,255,170))
    T(im,(40,10),'17',430,'bhs',fill=WHITE,stroke=6,sc=(20,90,50),shadow=16)
    T(im,(60,470),'병',120,'bhs',fill=(160,255,190),shadow=8)
    T(im,(54,640),'다섯이서 1차',84,'bhs',fill=WHITE,shadow=8)
    T(im,(56,760),'순천 조례동 맛집',62,'jua',fill=(255,226,90),shadow=6)
    sign(im); return im

# C 음식 풀샷 — 장어구이 가득 · 닭도리탕 동그라미
def tC():
    im=EEL((W,W)).convert('RGBA'); im.alpha_composite(vgrad(W,460,(0,0,0,200),(0,0,0,0)),(0,0))
    im.alpha_composite(vgrad(W,420,(0,0,0,0),(0,0,0,200)),(0,W-420))
    T(im,(W//2,40),'순천 조례동 맛집',100,'bhs',fill=WHITE,stroke=3,anchor='m',shadow=10)
    badge(im,(W//2-210,180),'장어구이',70,(255,196,40),INK,rot=0)
    c=circ(DAK((360,360)),300,10,WHITE); put(im,c,(40,W-c.height-150))
    T(im,(60,W-140),'닭도리탕',58,'bhs',fill=WHITE,shadow=6)
    place_me(im,700,glow=(255,190,110))
    badge(im,(330,W-150),'소주 17병',60,RED)
    sign(im); return im

# D 계산서 — 종이 위 손글씨 · 사람 왼쪽
def tD():
    im=HALL((W,W)).filter(ImageFilter.GaussianBlur(10)).convert('RGBA'); im=Image.alpha_composite(im,Image.new('RGBA',(W,W),(20,14,8,140)))
    pw,ph=560,760; p=Image.new('RGBA',(pw,ph),(250,246,236,255)); d=ImageDraw.Draw(p)
    for x in range(0,pw,28): d.polygon([(x,ph-1),(x+14,ph-16),(x+28,ph-1)],fill=(0,0,0,0))
    T(p,(pw//2,36),'삼식이 포차',64,'bhs',fill=INK,anchor='m')
    T(p,(pw//2,116),'오늘의 계산서',40,'jua',fill=(120,100,80),anchor='m')
    d.line((40,176,pw-40,176),fill=(160,140,120),width=3)
    rows=[('장어구이',''),('닭도리탕',''),('소주','17병'),('인원','5명')]
    for i,(k,v) in enumerate(rows):
        y=210+i*104; T(p,(50,y),k,70,'pen',fill=INK); T(p,(pw-50,y),v,70,'pen',fill=RED if v=='17병' else INK,anchor='r')
        d.line((40,y+88,pw-40,y+88),fill=(210,200,185),width=2)
    T(p,(pw//2,640),'1차',74,'bhs',fill=RED,anchor='m')
    p=p.rotate(-5,resample=Image.BICUBIC,expand=True)
    put(im,p,(W-p.width-40,90))
    place_me(im,860,glow=(255,200,130),flip=True,dx=-40)
    T(im,(W-50,W-170),'순천 조례동 맛집',66,'bhs',fill=(255,226,90),anchor='r',shadow=8)
    sign(im); return im

import os
for k,f in [('A_포차밤',tA),('B_17병',tB),('C_장어구이',tC),('D_계산서',tD)]:
    f().convert('RGB').save(OUT+'썸네일_'+k+'.jpg',quality=93)
fs=sorted(x for x in os.listdir(OUT) if x.startswith('썸네일_') and '비교' not in x)
sh=Image.new('RGB',(1100,1100),'white')
for i,x in enumerate(fs): t=Image.open(OUT+x).resize((540,540)); sh.paste(t,(10+(i%2)*550,10+(i//2)*550))
sh.save(OUT+'썸네일_4개_비교.jpg',quality=88); print(fs)

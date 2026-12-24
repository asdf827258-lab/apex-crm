# 다복집 포스터형 썸네일 — 참나무 생갈비 때 사장님이 고르신 A(가게 이름 크게) 모양 그대로
# 사장님 말씀 2026-12-22 「이런 느낌으로 썸네일 만들어줘」 → 2026-12-23 「A 가게 이름」
# 2026-12-24 사장님 「제목도 그렇고 부제목 인용구도 … 다시 분석해서 해라」 → 글자도 새 제목(순천 송년회 장소 · 조례동 수육 맛집)에 맞춤
# 썸네일엔 업체 사진을 쓰지 않는다 — 사장님이 찍은 사진만(출처 표시 없이 대표 사진이 되므로).
# ⚠ 음식·가게는 사장님이 찍은 진짜 사진만 쓴다 — 만든(연출) 음식 그림은 넣지 않는다(지어내지 않음 · AI 분류 걱정).
# ⚠ 네이버 로고(초록 N)는 남의 상표라 넣지 않는다. 사진 원본은 저장소에 올리지 않음.
import sys, os, math, random; sys.dont_write_bytecode=True; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from 공통 import *
random.seed(7)
TOUT=S+'db/thumb/'; os.makedirs(TOUT,exist_ok=True)
def fmap(f): return {k:v for k,v in (l.split('\t') for l in open(S+'c48/ttf/%s.map'%f,encoding='utf-8').read().split('\n') if l)}
ESD=fmap('esd'); BR=fmap('brush'); _fc={}
def FF(m,c,size):
    k=(m.get(c),size)
    if k not in _fc: _fc[k]=ImageFont.truetype(m[c],size) if c in m else P('Black',int(size*0.8))
    return _fc[k]
def tw(d,m,t,size,track=0): return sum(size*0.28 if c==' ' else d.textlength(c,font=FF(m,c,size))+track for c in t)
def brush(im,xy,t,size,fill,m=ESD,colors=None,thick=3,outline=(28,16,10),ow=10,shadow=0.7,rot=0,track=0,anchor='l'):
    """붓글씨 — 그림자 · 굵은 테두리 · 살 붙여 굵게. colors={글자 위치: 색}"""
    pad=size; L=Image.new('RGBA',(int(tw(ImageDraw.Draw(im),m,t,size,track))+pad*2,int(size*1.6)+pad*2),(0,0,0,0))
    sh=L.copy(); d=ImageDraw.Draw(L); ds=ImageDraw.Draw(sh); x=pad; y=pad
    for i,c in enumerate(t):
        if c==' ': x+=size*0.28; continue
        f=FF(m,c,size)
        ds.text((x+8,y+12),c,font=f,fill=(0,0,0,255),stroke_width=ow+4,stroke_fill=(0,0,0,255))
        d.text((x,y),c,font=f,fill=outline+(255,),stroke_width=ow,stroke_fill=outline+(255,))
        x+=d.textlength(c,font=f)+track
    x=pad
    for i,c in enumerate(t):
        if c==' ': x+=size*0.28; continue
        f=FF(m,c,size); col=(colors or {}).get(i,fill)
        d.text((x,y),c,font=f,fill=col,stroke_width=thick,stroke_fill=col); x+=d.textlength(c,font=f)+track
    sh=sh.filter(ImageFilter.GaussianBlur(size//10)); sh.putalpha(sh.split()[3].point(lambda v:int(v*shadow)))
    sh.alpha_composite(L)
    if rot: sh=sh.rotate(rot,resample=Image.BICUBIC,expand=True)
    w=tw(ImageDraw.Draw(im),m,t,size,track); X,Y=xy
    if anchor=='r': X-=w
    if anchor=='m': X-=w/2
    im.alpha_composite(sh,(int(X-pad),int(Y-pad))); return w
def swoosh(im,x0,y0,x1,y1,col,w=14,bend=-18):
    """붓으로 그은 밑줄 — 가운데 굵고 끝이 가는 곡선"""
    o=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(o); n=60
    for i in range(n):
        t=i/(n-1); x=x0+(x1-x0)*t; y=y0+(y1-y0)*t+bend*math.sin(math.pi*t)
        r=max(1,w*math.sin(math.pi*min(1,t*1.15))**0.6); d.ellipse((x-r,y-r*0.55,x+r,y+r*0.55),fill=col+(255,))
    im.alpha_composite(o.filter(ImageFilter.GaussianBlur(0.8)))
def steam(im,cx,cy,h=220,n=4,a=70):
    o=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(o)
    for k in range(n):
        x=cx+random.randint(-60,60); ph=random.random()*6
        pts=[(x+28*math.sin(ph+j*0.18),cy-j*h/40) for j in range(40)]
        for j,(px,py) in enumerate(pts):
            r=10+j*0.9; d.ellipse((px-r,py-r,px+r,py+r),fill=(255,255,255,int(a*(1-j/40))))
    im.alpha_composite(o.filter(ImageFilter.GaussianBlur(16)))
def tag(im,cx,cy,t,size=40,rot=-4):
    """손글씨 이름표 — 흰 종이 · 살짝 기울임"""
    d=ImageDraw.Draw(im); w=tw(d,ESD,t,size)+44; h=size+26
    L=Image.new('RGBA',(int(w)+40,int(h)+40),(0,0,0,0)); dl=ImageDraw.Draw(L)
    dl.rounded_rectangle((20,20,20+w,20+h),radius=h//2,fill=(250,246,236,255))
    x=42
    for c in t:
        if c==' ': x+=size*0.28; continue
        f=FF(ESD,c,size); dl.text((x,22),c,font=f,fill=(30,22,18),stroke_width=1,stroke_fill=(30,22,18)); x+=dl.textlength(c,font=f)
    sh=Image.new('RGBA',L.size,(0,0,0,0)); sh.putalpha(L.split()[3].filter(ImageFilter.GaussianBlur(10)).point(lambda v:int(v*0.55)))
    sh.alpha_composite(L); sh=sh.rotate(rot,resample=Image.BICUBIC,expand=True)
    im.alpha_composite(sh,(int(cx-sh.width/2),int(cy-sh.height/2)))
def arrow(im,x0,y0,x1,y1,bend=30,col=(250,246,236)):
    o=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(o); pts=[]
    for i in range(30):
        t=i/29; pts.append((x0+(x1-x0)*t+bend*math.sin(math.pi*t),y0+(y1-y0)*t))
    d.line(pts,fill=col+(255,),width=4,joint='curve')
    ang=math.atan2(pts[-1][1]-pts[-3][1],pts[-1][0]-pts[-3][0])
    for s in (2.5,-2.5):
        d.line((x1,y1,x1-22*math.cos(ang+s*0.2),y1-22*math.sin(ang+s*0.2)),fill=col+(255,),width=4)
    im.alpha_composite(o)
def pin(im,x,y,s=40,col=(236,190,80)):
    d=ImageDraw.Draw(im); d.ellipse((x-s/2,y-s/2,x+s/2,y+s/2),fill=col); d.polygon([(x-s*0.42,y+s*0.2),(x+s*0.42,y+s*0.2),(x,y+s*0.95)],fill=col)
    d.ellipse((x-s*0.18,y-s*0.18,x+s*0.18,y+s*0.18),fill=(28,20,14))
def feather(p,r=40,shape='rect'):
    m=Image.new('L',p.size,0); d=ImageDraw.Draw(m)
    if shape=='circle': d.ellipse((r,r,p.width-r,p.height-r),fill=255)
    else: d.rounded_rectangle((r,r,p.width-r,p.height-r),radius=r,fill=255)
    p=p.convert('RGBA'); p.putalpha(m.filter(ImageFilter.GaussianBlur(r*0.6))); return p
def warm(p,k=1.0):
    p=ImageOps.autocontrast(p,cutoff=0.1); p=ImageEnhance.Color(p).enhance(1.15)
    r,g,b=p.split(); r=r.point(lambda v:min(255,int(v*(1+0.06*k)))); b=b.point(lambda v:int(v*(1-0.12*k))); return Image.merge('RGB',(r,g,b))
def disc(p,size,ring=(240,232,216)):
    p=ImageOps.fit(p,(size,size),Image.LANCZOS); m=Image.new('L',(size,size),0); ImageDraw.Draw(m).ellipse((0,0,size-1,size-1),fill=255)
    c=Image.new('RGBA',(size+12,size+12),(0,0,0,0)); ImageDraw.Draw(c).ellipse((0,0,size+11,size+11),fill=ring+(255,)); c.paste(p,(6,6),m)
    sh=Image.new('RGBA',(size+60,size+60),(0,0,0,0)); s2=Image.new('L',(size+60,size+60),0); ImageDraw.Draw(s2).ellipse((24,34,size+36,size+46),fill=170)
    sh.putalpha(s2.filter(ImageFilter.GaussianBlur(14))); sh.alpha_composite(c,(24,24)); return sh
ME=Image.open(S+'c48/me48_clean.png').convert('RGBA')
def me(h):
    m=ME.resize((int(ME.width*h/ME.height),h),Image.LANCZOS); a=m.split()[3]; rgb=ImageEnhance.Brightness(m.convert('RGB')).enhance(1.02)
    r,g,b=rgb.split(); rgb=Image.merge('RGB',(r.point(lambda v:min(255,int(v*1.05))),g,b.point(lambda v:int(v*0.9))))
    m=rgb.convert('RGBA'); m.putalpha(a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))); return m
def shot(n,box,blurs=()):
    p=load(SRC+'%d.jpg'%n)
    for b in blurs: mosaic(p,b,30)
    return p.crop(box)
GOLD2=(240,196,96); RED=(214,36,30); CREAM=(250,244,230)

def poster():
    im=ImageOps.fit(warm(shot(100,(0,300,1659,1959))),(W,W),Image.LANCZOS).filter(ImageFilter.GaussianBlur(12)).convert('RGBA')
    im=Image.alpha_composite(im,Image.new('RGBA',(W,W),(14,8,4,185)))
    # 가게 — 송년회 자리(서까래 · 현수막, 회사 이름 그대로 — 사장님 말씀 2026-12-24)를 가운데 왼쪽에
    store=warm(shot(100,(0,250,1659,1500)))
    store=ImageOps.fit(store,(640,430),Image.LANCZOS,centering=(0.4,0.6)); im.alpha_composite(feather(store,28),(20,290))
    # 아래 큰 판 — 카브리살 수육
    BH=400; big=warm(shot(105,(0,500,1659,1500)),1.1); big=ImageOps.fit(big,(W,BH),Image.LANCZOS,centering=(0.5,0.5)).convert('RGBA')
    g=Image.new('L',(1,BH)); [g.putpixel((0,y),int(255*min(1,(y/130))**1.2)) for y in range(BH)]
    big.putalpha(g.resize((W,BH))); im.alpha_composite(big,(0,W-BH))
    m=me(780); a=m.split()[3]; fade=Image.new('L',m.size,255); df=ImageDraw.Draw(fade)
    for y in range(m.height):
        yy=110+y; v=255 if yy<640 else max(0,int(255*(1-(yy-640)/200)))
        df.line((0,y,m.width,y),fill=v)
    m.putalpha(ImageChops.multiply(a,fade))
    sh=Image.new('RGBA',m.size,(0,0,0,0)); sh.putalpha(m.split()[3].filter(ImageFilter.GaussianBlur(30)).point(lambda v:int(v*0.6)))
    mx=W-m.width+20; im.alpha_composite(sh,(mx-30,120)); im.alpha_composite(m,(mx,110))
    shade=Image.new('RGBA',(W,W),(0,0,0,0)); ds=ImageDraw.Draw(shade)
    for y in range(W-300,W): ds.line((0,y,W,y),fill=(0,0,0,int(140*((y-(W-300))/300)**1.6)))
    for y in range(0,230): ds.line((0,y,W,y),fill=(0,0,0,int(140*(1-y/230))))
    im.alpha_composite(shade)
    steam(im,540,820,240,5,55); steam(im,170,800,200,3,45)
    row=[(104,(100,500,1500,1900),(40,670),190,'맑은 사태 전골',(150,628),(150,652,140,682,-12)),
         (103,(150,600,1559,2009),(300,700),200,'와사삭 타코',(420,656),(420,680,410,712,12)),
         (94,(150,550,1550,1950),(590,690),180,'켈리 · 삿포로 생맥',(700,646),(690,670,690,702,-12))]
    for n,box,(x,y),sz,lab,t,ar in row: im.alpha_composite(disc(warm(shot(n,box)),sz),(x-24,y-24))
    for n,box,(x,y),sz,lab,(tx,ty),(ax0,ay0,ax1,ay1,bd) in row:
        tag(im,tx,ty,lab,34,random.choice([-5,-3,3,4])); arrow(im,ax0,ay0,ax1,ay1,bd)
    d=ImageDraw.Draw(im)
    d.rounded_rectangle((40,36,118,84),radius=10,fill=(250,244,230)); d.text((79,60),'BLOG',font=P('Black',22),fill=(28,20,14),anchor='mm')
    d.text((132,38),'윤시보그',font=P('Bold',22),fill=CREAM); d.text((132,64),'맛집 · 솔직 리뷰',font=P('Medium',19),fill=(220,210,196))
    pin(im,318,70,34); w=brush(im,(346,30),'순천 조례동',64,GOLD2,m=BR,thick=1,ow=4,shadow=0.6)
    swoosh(im,346,114,346+w,106,GOLD2,5,-6)
    brush(im,(40,120),'송년회 장소',112,CREAM,thick=2,ow=7,rot=2)
    w=brush(im,(40,246),'다복집',176,CREAM,colors={1:RED},thick=3,ow=8,rot=1)
    swoosh(im,64,462,64+w+20,440,RED,12,-18)
    brush(im,(W-34,520),'단체석 넉넉!',54,CREAM,thick=1,ow=5,rot=-6,anchor='r'); swoosh(im,W-290,598,W-50,582,GOLD2,5,-8)
    brush(im,(W-50,836),'조례동 수육 맛집',86,CREAM,thick=2,ow=8,rot=-4,anchor='r')
    w=brush(im,(W-56,924),'전골까지 한 번에!',90,GOLD2,thick=2,ow=8,rot=-4,anchor='r')
    swoosh(im,W-56-w+10,1062,W-60,1046,RED,8,-6)
    im.alpha_composite(LOGO.resize((92,92),Image.LANCZOS),(34,W-126))
    return im.convert('RGB')
poster().save(TOUT+'포스터_A_다복집.jpg',quality=94); print('ok')

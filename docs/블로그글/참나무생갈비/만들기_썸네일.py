# 참나무 생갈비 썸네일 3가지 — 삼식이 포차 2판 · 삼산회관 틀(명조 900 · Pretendard · 색 셋 · 여백)을 그대로.
# 사람 = 사장님 표지 반신(누끼) · 가게·음식 = 사장님 사진만 · 글 = 원고에 있는 말만.
import sys, os, random; sys.dont_write_bytecode=True; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from 공통 import *
TOUT=S+'cn/thumb/'; os.makedirs(TOUT,exist_ok=True)
CREAM=(244,238,227); INK=(24,22,20); RED=(196,40,36); G2=(214,178,108)
def stext(im,xy,t,size,fill,colors=None):
    d=ImageDraw.Draw(im); x,y=xy
    for i,c in enumerate(t):
        if c==' ': x+=size*0.3; continue
        d.text((x,y),c,font=SF(c,size),fill=(colors or {}).get(i,fill)); x+=d.textlength(c,font=SF(c,size))
def ptext(im,xy,t,f,fill,track=0,anchor='l'):
    d=ImageDraw.Draw(im); w=sum(d.textlength(c,font=f) for c in t)+track*(len(t)-1); x,y=xy
    if anchor=='r': x-=w
    for c in t: d.text((x,y),c,font=f,fill=fill); x+=d.textlength(c,font=f)+track
    return w
def photo(n,box,size):
    p=load(SRC+'%d.jpg'%n).crop(box); p=ImageOps.autocontrast(p,cutoff=0.4); p=ImageEnhance.Color(p).enhance(1.12)
    return ImageOps.fit(p.filter(ImageFilter.UnsharpMask(2,50,3)),size,Image.LANCZOS)
ME=Image.open(S+'c48/me48_clean.png').convert('RGBA')
def me(h,warm=0.0,bright=1.0):
    m=ME.resize((int(ME.width*h/ME.height),h),Image.LANCZOS); a=m.split()[3]; rgb=ImageEnhance.Brightness(m.convert('RGB')).enhance(bright)
    if warm:
        r,g,b=rgb.split(); rgb=Image.merge('RGB',(r.point(lambda v:min(255,int(v*(1+warm)))),g,b.point(lambda v:int(v*(1-warm*0.8)))))
    m=rgb.convert('RGBA'); m.putalpha(a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))); return m
def place(im,m,x,y,shadow=0.5):
    s=Image.new('RGBA',m.size,(0,0,0,0)); s.putalpha(m.split()[3].filter(ImageFilter.GaussianBlur(28)).point(lambda v:int(v*shadow)))
    im.alpha_composite(s,(x-24,y+8)); im.alpha_composite(m,(x,y))
def rcard(p,r=12,border=5,bc=(245,240,232)):
    c=Image.new('RGBA',(p.width+border*2,p.height+border*2),(0,0,0,0)); ImageDraw.Draw(c).rounded_rectangle((0,0,c.width-1,c.height-1),radius=r+border,fill=bc+(255,))
    m=Image.new('L',p.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,p.width-1,p.height-1),radius=r,fill=255); c.paste(p,(border,border),m); return c
def drop(im,c,xy,k=0.45):
    s=Image.new('RGBA',c.size,(0,0,0,0)); s.putalpha(c.split()[3].filter(ImageFilter.GaussianBlur(18)).point(lambda v:int(v*k)))
    im.alpha_composite(s,(xy[0]+6,xy[1]+12)); im.alpha_composite(c,xy)
def shade(im,y0,y1,a0,a1):
    o=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(o)
    for y in range(y0,y1): d.line((0,y,W,y),fill=(0,0,0,int(a0+(a1-a0)*(y-y0)/(y1-y0))))
    im.alpha_composite(o)
def grain(im,k=8):
    n=Image.effect_noise((W,W),k).convert('L'); im.alpha_composite(Image.merge('RGBA',(n,n,n,Image.new('L',(W,W),14)))); return im
def mark(im,col=(235,235,235)): ptext(im,(W-44,W-62),'YUNSIBORG',P('SemiBold',22),col,track=6,anchor='r')
NIGHT=lambda s:photo(78,(0,150,1659,1809),s)
def blur78():
    p=load(SRC+'78.jpg'); mosaic(p,(100,1100,450,1340),30); mosaic(p,(740,1160,1290,1350),30); return p
# ① 클린 — 위 밤 외관 · 아래 크림색 판 · 큰 고딕
def t1():
    im=Image.new('RGBA',(W,W),CREAM+(255,))
    p=blur78().crop((0,80,1659,1062)); p=ImageOps.autocontrast(p,cutoff=0.4); im.paste(ImageOps.fit(ImageEnhance.Color(p).enhance(1.12),(W,640),Image.LANCZOS),(0,0))
    d=ImageDraw.Draw(im); t='순천 연향동 맛집'; f=P('Bold',30); tw=d.textlength(t,font=f)
    d.rounded_rectangle((60,690,60+tw+40,742),radius=8,fill=RED); d.text((80,695),t,font=f,fill='white')
    f=P('Black',80); d.text((56,772),'야외 노포 감성,',font=f,fill=INK)
    w=ptext(im,(56,872),'고소함',f,RED); ptext(im,(56+w,872),'이 미쳤다',f,INK)
    m=me(620); place(im,m,W-m.width+10,W-m.height+12,0.35)
    ptext(im,(56,W-60),'숯불 생갈비 · 생삼겹 · 생목살',P('Medium',26),(110,100,90))
    return im
# ② 에디토리얼 — 흐린 서까래 · 명조 · 사진 두 장
def t2():
    im=photo(81,(0,190,1659,1849),(W,W)).filter(ImageFilter.GaussianBlur(14)).convert('RGBA')
    im=Image.alpha_composite(im,Image.new('RGBA',(W,W),(18,12,8,190))); shade(im,500,W,0,150)
    place(im,me(900,0.04,0.95),W-ME.width*900//ME.height,W-900+12)
    ptext(im,(64,76),'SUNCHEON  ·  YEONHYANG',P('Medium',24),G2,track=5); ImageDraw.Draw(im).line((64,122,130,122),fill=G2,width=2)
    stext(im,(58,160),'압도적인 분위기,',92,(245,240,232))
    stext(im,(58,280),'숯불 생갈비',112,(245,240,232),colors={0:G2,1:G2})
    ptext(im,(64,456),'연향동 맛집 · 야외 노포 감성',P('Regular',34),(220,212,200))
    x=64
    for n,box,cap in [(87,(0,300,1659,1959),'생고기 한 판'),(88,(0,300,1659,1959),'숯불 한 상')]:
        drop(im,rcard(photo(n,box,(230,230))),(x,640)); ptext(im,(x+4,890),cap,P('SemiBold',28),(240,234,224)); x+=266
    mark(im); return grain(im)
# ③ 밤 — 흙벽 집 밤 사진 통째 · 금색 명조
def t3():
    p=load(SRC+'79.jpg'); mosaic(p,(200,1180,330,1320),30)
    im=ImageOps.fit(ImageEnhance.Color(ImageOps.autocontrast(p.crop((0,400,1659,2059)),cutoff=0.4)).enhance(1.15),(W,W),Image.LANCZOS).convert('RGBA')
    shade(im,0,460,215,0); shade(im,560,W,0,210)
    place(im,me(760,0.03,0.92),W-ME.width*760//ME.height,W-760+12)
    ptext(im,(64,72),'SUNCHEON  ·  NIGHT',P('Medium',24),G2,track=5)
    stext(im,(58,120),'전구 불빛 아래',100,(246,242,232))
    stext(im,(58,240),'흙벽 고깃집',100,(246,242,232),colors={0:G2,1:G2})
    ImageDraw.Draw(im).line((64,880,130,880),fill=G2,width=2)
    ptext(im,(64,904),'순천 연향동 맛집 · 참나무 생갈비',P('Medium',30),(226,218,204))
    mark(im); return grain(im,10)
for k,f in [('1_클린',t1),('2_에디토리얼',t2),('3_밤',t3)]: f().convert('RGB').save(TOUT+'썸네일_'+k+'.jpg',quality=94)
sh=Image.new('RGB',(1660,560),'white')
for i,k in enumerate(['1_클린','2_에디토리얼','3_밤']): sh.paste(Image.open(TOUT+'썸네일_'+k+'.jpg').resize((540,540),Image.LANCZOS),(10+i*550,10))
sh.save(TOUT+'썸네일_비교.jpg',quality=90); print('ok')

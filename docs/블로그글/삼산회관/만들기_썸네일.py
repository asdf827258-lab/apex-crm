# 삼산회관 썸네일 — 삼식이 포차 2판의 틀(명조 900 · Pretendard · 색 셋 · 여백)을 그대로.
# 사람 = 사장님 표지 반신(누끼) · 음식·가게 = 사장님 사진 · 글 = 원고에 있는 말만. 사진 원본은 저장소에 올리지 않습니다.
import os
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter, ImageChops
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
C=S+'c48/'; SRC='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/images/'; OUT=S+'sh/thumb/'; os.makedirs(OUT,exist_ok=True)
FD=S+'sb/fonts/package/dist/public/static/'
P=lambda w,s: ImageFont.truetype(FD+'Pretendard-%s.otf'%w,s)
W=1080; GOLD=(214,178,108); CREAM=(244,238,227); INK=(24,22,20); RED=(196,40,36)
def fmap(f): return {k:v for k,v in (l.split('\t') for l in open(C+'ttf/%s.map'%f,encoding='utf-8').read().split('\n') if l)}
SER=fmap('nsk9'); _fc={}
def SF(ch,size):
    p=SER.get(ch); k=(p,size)
    if k not in _fc: _fc[k]=ImageFont.truetype(p,size) if p else P('Black',int(size*0.9))
    return _fc[k]
def stext(im,xy,t,size,fill,anchor='l',track=0,colors=None):
    """명조 900 — 글자마다 조각 글꼴. colors={글자 위치: 색}"""
    d=ImageDraw.Draw(im); widths=[size*0.3 if c==' ' else d.textlength(c,font=SF(c,size)) for c in t]
    w=sum(widths)+track*(len(t)-1); x,y=xy
    if anchor=='r': x-=w
    if anchor=='m': x-=w/2
    for i,c in enumerate(t):
        if c!=' ': d.text((x,y),c,font=SF(c,size),fill=(colors or {}).get(i,fill))
        x+=widths[i]+track
    return w
def ptext(im,xy,t,f,fill,track=0,anchor='l'):
    d=ImageDraw.Draw(im); w=sum(d.textlength(c,font=f) for c in t)+track*(len(t)-1); x,y=xy
    if anchor=='r': x-=w
    if anchor=='m': x-=w/2
    for c in t: d.text((x,y),c,font=f,fill=fill); x+=d.textlength(c,font=f)+track
    return w
def tone(p,col=1.12):
    p=ImageOps.autocontrast(p,cutoff=0.4); p=ImageEnhance.Color(p).enhance(col); p=ImageEnhance.Contrast(p).enhance(1.05)
    return p.filter(ImageFilter.UnsharpMask(2,50,3))
def photo(n,box,size,rot=0):
    p=Image.open(SRC+'%d.jpg'%n).convert('RGB')
    if rot: p=p.rotate(rot,expand=True)
    return ImageOps.fit(tone(p.crop(box)),size,Image.LANCZOS)
ME=Image.open(C+'me48_clean.png').convert('RGBA')
def me(h,warm=0.0,bright=1.0):
    m=ME.resize((int(ME.width*h/ME.height),h),Image.LANCZOS); a=m.split()[3]; rgb=m.convert('RGB')
    rgb=ImageEnhance.Brightness(rgb).enhance(bright)
    if warm:
        r,g,b=rgb.split(); r=r.point(lambda v:min(255,int(v*(1+warm)))); b=b.point(lambda v:int(v*(1-warm*0.8))); rgb=Image.merge('RGB',(r,g,b))
    a=a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))   # 가장자리 부드럽게
    m=rgb.convert('RGBA'); m.putalpha(a); return m
def place(im,m,x,y,shadow=0.5):
    a=m.split()[3]; s=Image.new('RGBA',m.size,(0,0,0,0)); s.putalpha(a.filter(ImageFilter.GaussianBlur(28)).point(lambda v:int(v*shadow)))
    im.alpha_composite(s,(x-24,y+8)); im.alpha_composite(m,(x,y))
def rcard(p,r=14,border=0,bc=(255,255,255)):
    w,h=p.size; c=Image.new('RGBA',(w+border*2,h+border*2),(0,0,0,0)); d=ImageDraw.Draw(c)
    if border: d.rounded_rectangle((0,0,c.width-1,c.height-1),radius=r+border,fill=bc+(255,))
    m=Image.new('L',p.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,w-1,h-1),radius=r,fill=255); c.paste(p,(border,border),m); return c
def drop(im,c,xy,k=0.45,blur=18):
    s=Image.new('RGBA',c.size,(0,0,0,0)); s.putalpha(c.split()[3].filter(ImageFilter.GaussianBlur(blur)).point(lambda v:int(v*k)))
    im.alpha_composite(s,(xy[0]+6,xy[1]+12)); im.alpha_composite(c,xy)
def grad(w,h,stops):
    g=Image.new('RGBA',(w,h)); d=ImageDraw.Draw(g)
    for y in range(h):
        t=y/(h-1)
        for (t0,c0),(t1,c1) in zip(stops,stops[1:]):
            if t0<=t<=t1: u=(t-t0)/max(1e-6,t1-t0); d.line((0,y,w,y),fill=tuple(int(c0[i]+(c1[i]-c0[i])*u) for i in range(4))); break
    return g
def grain(im,k=10):
    import random; n=Image.effect_noise((W,W),k).convert('L'); g=Image.merge('RGBA',(n,n,n,Image.new('L',(W,W),14))); im.alpha_composite(g); return im
def mark(im,col=(235,235,235)):
    ptext(im,(W-44,W-62),'YUNSIBORG',P('SemiBold',22),col,track=6,anchor='r')

KIM=lambda s:photo(68,(0,450,1659,2109),s); RICE=lambda s:photo(70,(0,350,1659,2009),s)
HALL=lambda s:photo(72,(0,553,1659,2212),s); MEAT=lambda s:photo(76,(0,300,1659,1959),s)
NAVY=(38,36,78)

# ① 클린 — 위 김치구이 · 아래 크림색 판 · 큰 고딕
def t1():
    im=Image.new('RGBA',(W,W),CREAM+(255,)); im.paste(KIM((W,640)),(0,0))
    im.alpha_composite(grad(W,640,[(0,(0,0,0,0)),(0.75,(0,0,0,0)),(1,(0,0,0,70))]),(0,0))
    d=ImageDraw.Draw(im); d.rectangle((0,640,W,W),fill=CREAM)
    t='광주 상무지구 맛집'; f=P('Bold',30); tw=d.textlength(t,font=f)
    d.rounded_rectangle((60,690,60+tw+40,742),radius=8,fill=RED); d.text((80,695),t,font=f,fill='white')
    f=P('Black',84); d.text((56,772),'돼지김치구이 한 판,',font=f,fill=INK)
    w=ptext(im,(56,876),'마무리는 ',f,INK); ptext(im,(56+w,876),'주먹밥',f,RED)
    m=me(620,0.02,1.0); place(im,m,W-m.width+10,W-m.height+12,0.35)
    ptext(im,(56,W-60),'150시간 저온숙성 · 김치요리 전문점',P('Medium',26),(110,100,90))
    return im

# ② 에디토리얼 — 흐린 가게 안 · 명조 · 사진 두 장
def t2():
    im=HALL((W,W)).filter(ImageFilter.GaussianBlur(16)).convert('RGBA')
    im=Image.alpha_composite(im,Image.new('RGBA',(W,W),(14,12,22,195)))
    im.alpha_composite(grad(W,W,[(0,(0,0,0,0)),(0.6,(0,0,0,60)),(1,(0,0,0,170))]))
    place(im,me(900,0.04,0.95),W-ME.width*900//ME.height,W-900+12)
    ptext(im,(64,76),'GWANGJU  ·  SANGMU',P('Medium',24),GOLD,track=5)
    ImageDraw.Draw(im).line((64,122,130,122),fill=GOLD,width=2)
    stext(im,(58,160),'할머니 손맛,',96,(245,240,232))
    stext(im,(58,280),'김치구이 한 판',112,(245,240,232),colors={0:GOLD,1:GOLD,2:GOLD,3:GOLD})
    ptext(im,(64,456),'상무지구 맛집 · 셀프주먹밥까지',P('Regular',34),(220,212,200))
    x=64
    for f,cap in [(KIM,'돼지김치구이'),(RICE,'셀프주먹밥')]:
        c=rcard(f((230,230)),12,5,(245,240,232)); drop(im,c,(x,640))
        ptext(im,(x+4,890),cap,P('SemiBold',28),(240,234,224)); x+=266
    mark(im); return grain(im,8)

# ③ 남색 — 가게 액자 색(남색·금색) · 큰 「150」 외곽선
def t3():
    im=grad(W,W,[(0,(46,44,92,255)),(1,(16,15,36,255))])
    bg=MEAT((W,W)).filter(ImageFilter.GaussianBlur(3)).convert('RGBA'); bg.putalpha(60); im.alpha_composite(bg)
    o=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(o)
    f=SF('1',480); d.text((20,-10),'150',font=f,fill=(0,0,0,0),stroke_width=3,stroke_fill=GOLD+(200,)); im.alpha_composite(o)
    place(im,me(860,0.02,0.95),W-ME.width*860//ME.height,W-860+12)
    ptext(im,(64,72),'GWANGJU  ·  SANGMU',P('Medium',24),GOLD,track=5)
    stext(im,(58,600),'150시간 숙성',104,(246,242,232),colors={0:GOLD,1:GOLD,2:GOLD})
    stext(im,(58,730),'돼지김치구이',104,(246,242,232))
    ImageDraw.Draw(im).line((64,880,130,880),fill=GOLD,width=2)
    ptext(im,(64,904),'광주 상무지구 맛집 · 셀프주먹밥',P('Medium',30),(206,202,226))
    mark(im); return grain(im,10)

for k,f in [('1_클린',t1),('2_에디토리얼',t2),('3_남색',t3)]:
    f().convert('RGB').save(OUT+'썸네일_'+k+'.jpg',quality=94)
fs=sorted(x for x in os.listdir(OUT) if x.startswith('썸네일_') and '비교' not in x)
sh=Image.new('RGB',(1660,560),'white')
for i,x in enumerate(fs): sh.paste(Image.open(OUT+x).resize((540,540),Image.LANCZOS),(10+i*550,10))
sh.save(OUT+'썸네일_비교.jpg',quality=90); print(fs)

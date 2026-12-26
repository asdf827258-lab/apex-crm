# 곡성휴게소 썸네일 5가지 — 사장님 말씀 2026-12-17 「아예 다른 느낌으로 5개 만들어봐 썸네일」
# 사람 = 사장님이 주신 표지의 반신(누끼) · 음식·간판 = 사장님이 찍은 사진 · 글 = 원고·간판·차림표에 있는 말만
# 사진 원본은 저장소에 올리지 않습니다.
import math
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
C=S+'c48/'; SRC=S+'gs/src/'; OUT=S+'gs/thumb5/'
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
def photo(src,box=None,size=(W,W)):
    p=tone(ImageOps.exif_transpose(Image.open(SRC+src+'-image.jpg')).convert('RGB'))
    if box: p=p.crop(box)
    return ImageOps.fit(p,size,Image.LANCZOS)
FOOD=lambda s:photo('d35ebc6d',(100,300,1560,1760),s)       # 갑쭈새
DON=lambda s:photo('c89f84c5',(100,380,1560,1840),s)        # 돈가스제육반반세트
RAMEN=lambda s:photo('4d9511dd',(0,300,1659,1959),s)
WALL=lambda s:photo('01b97d33',(0,330,1659,1989),s)          # 곡성대표먹거리 간판
CORNER=lambda s:photo('b68d51c9',(830,980,1659,1809),s)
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

# ① 매거진 — 검은 표지 · 큰 세로 제목 · 사람 크게
def t1():
    im=CORNER((W,W)).filter(ImageFilter.GaussianBlur(14)).convert('RGBA'); im=Image.alpha_composite(im,Image.new('RGBA',(W,W),(8,8,10,215)))
    im.alpha_composite(vgrad(W,W,(0,0,0,0),(0,0,0,160)))
    d=ImageDraw.Draw(im); d.text((52,40),'YUNSIBORG',font=ORB(64),fill=GOLD); d.text((54,118),'REST AREA  FOOD  ISSUE',font=ORB(20),fill=(200,200,205))
    d.line((52,156,520,156),fill=GOLD,width=2)
    m=me(1000); put(im,m,(W-m.width,W-m.height+30),glow=(255,200,120))
    T(im,(48,200),'곡성',210,'bhs',shadow=10)
    T(im,(48,420),'휴게소',150,'bhs',shadow=10)
    T(im,(54,610),'남자들의 소울푸드',52,'jua',fill=GOLD,shadow=6)
    y=720
    for a,b in [('갑쭈새','한 판'),('돈가스제육','반반세트'),('순천','→ 천안 방향')]:
        ImageDraw.Draw(im).rectangle((54,y+10,62,y+44),fill=GOLD); T(im,(78,y),a,40,'jua'); T(im,(84+tw(a,40,'jua'),y+4),b,34,'jua',fill=(205,205,210)); y+=70
    sign(im); return im
# ② 음식 풀샷 — 갑쭈새가 화면 가득 · 노란 큰 글씨
def t2():
    im=FOOD((W,W)).convert('RGBA'); im.alpha_composite(vgrad(W,W,(0,0,0,120),(0,0,0,0)).crop((0,0,W,W)))
    im.alpha_composite(vgrad(W,520,(0,0,0,0),(0,0,0,215)),(0,W-520))
    d=ImageDraw.Draw(im); d.rounded_rectangle((44,44,470,118),radius=37,fill=RED); T(im,(70,56),'곡성휴게소 맛집',46,'jua')
    T(im,(48,138),'천안 방향 소울푸드',58,'jua',stroke=4,sc=INK)
    put(im,me(560),(W-350,W-560+10),glow=(255,190,90))
    T(im,(40,W-330),'갑쭈새',230,'bhs',fill=(255,214,40),stroke=8,sc=INK,shadow=12)
    T(im,(50,W-92),'갑오징어 · 쭈꾸미 · 새우 매콤 한 판',40,'jua',fill=WHITE,stroke=3,sc=INK)
    sign(im); return im
# ③ 고속도로 표지판 — 초록 판 · 순천→천안
def t3():
    im=vgrad(W,W,(120,180,235,255),(225,238,250,255))
    road=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(road)
    d.polygon([(380,W),(700,560),(760,560),(W+260,W)],fill=(70,74,82,255))
    for i in range(6): y0=600+i*i*14+i*30; d.polygon([(728-2-i*3,y0),(732+2+i*3,y0),(736+6+i*6,y0+20+i*10),(724-6-i*6,y0+20+i*10)],fill=(250,250,250,230))
    im.alpha_composite(road)
    sg=Image.new('RGBA',(700,330),(0,0,0,0)); d=ImageDraw.Draw(sg); d.rounded_rectangle((0,0,699,329),radius=26,fill=(18,110,64,255)); d.rounded_rectangle((12,12,687,317),radius=18,outline=WHITE,width=5)
    T(sg,(40,34),'곡성휴게소',120,'bhs'); d=ImageDraw.Draw(sg)
    d.line((40,186,660,186),fill=WHITE,width=4)
    T(sg,(40,206),'순천',62,'jua'); T(sg,(160,206),'→',62,'jua'); T(sg,(240,206),'천안 방향',62,'jua',fill=(255,220,80))
    for k in range(2): ImageDraw.Draw(im).rectangle((150+k*420,300,174+k*420,620),fill=(150,155,162,255))
    im.alpha_composite(sg,(40,48))
    m=me(660); put(im,m,(W-m.width,W-m.height+20))
    c=card(FOOD((380,300)),pad=12,r=20,rot=4); im.alpha_composite(c,(36,W-c.height-150))
    c=card(DON((300,240)),pad=10,r=18,rot=-5); im.alpha_composite(c,(360,W-c.height-170))
    d=ImageDraw.Draw(im); d.rounded_rectangle((0,W-128,W,W),radius=0,fill=(255,214,40,255))
    T(im,(40,W-110),'들러야 할 이유 : 갑쭈새 한 판',62,'bhs',fill=INK)
    return im
# ④ 손글씨 주문서 — 종이 · 체크 · 폴라로이드
def t4():
    im=Image.new('RGBA',(W,W),(248,242,230,255)); d=ImageDraw.Draw(im)
    for y in range(160,W,54): d.line((0,y,W,y),fill=(214,226,240,255),width=2)
    d.line((96,0,96,W),fill=(236,150,150,255),width=3)
    T(im,(120,40),'오늘 주문서',96,'pen',fill=INK)
    st=Image.new('RGBA',(430,150),(0,0,0,0)); sd=ImageDraw.Draw(st); sd.rounded_rectangle((4,4,426,146),radius=16,outline=RED+(255,),width=7)
    T(st,(26,20),'곡성휴게소',96,'bhs',fill=RED); st=st.rotate(-8,resample=Image.BICUBIC,expand=True); im.alpha_composite(st,(560,30))
    items=[('갑쭈새',FOOD),('돈가스제육 반반세트',DON),('라면',RAMEN)]
    for i,(nm,fn) in enumerate(items):
        y=225+i*125; d=ImageDraw.Draw(im)
        d.rectangle((130,y+14,182,y+66),outline=INK,width=5); d.line((138,y+40,154,y+60),fill=RED,width=9); d.line((154,y+60,192,y+4),fill=RED,width=9)
        T(im,(210,y-6),nm,84,'pen',fill=INK)
    for i,(nm,fn) in enumerate(items):
        p=fn((250,250)); pc=Image.new('RGBA',(276,330),(255,255,255,255)); pc.paste(p,(13,13)); T(pc,(138,268),nm.split()[0],46,'pen',fill=INK,anchor='m')
        pc=pc.rotate([-6,4,-3][i],resample=Image.BICUBIC,expand=True)
        sh=Image.new('RGBA',pc.size,(0,0,0,0)); sh.putalpha(pc.split()[3].point(lambda v:int(v*0.35))); sh=sh.filter(ImageFilter.GaussianBlur(8))
        x,y=[(40,W-380),(300,W-350),(540,W-395)][i]; im.alpha_composite(sh,(x+8,y+10)); im.alpha_composite(pc,(x,y))
    m=me(560); put(im,m,(W-m.width,W-m.height+10))
    T(im,(130,600),'남자들의 소울푸드, 천안 방향',56,'pen',fill=(40,70,160))
    return im
# ⑤ VS — 반으로 갈라 둘 중 뭐 먹지?
def t5():
    a=FOOD((W,W)).convert('RGBA'); b=DON((W,W)).convert('RGBA')
    m=Image.new('L',(W,W),0); ImageDraw.Draw(m).polygon([(0,0),(620,0),(460,W),(0,W)],fill=255)
    im=b.copy(); im.paste(a,(0,0),m)
    im.alpha_composite(vgrad(W,W,(0,0,0,160),(0,0,0,40)))
    d=ImageDraw.Draw(im); d.line((620,0,460,W),fill=WHITE,width=10)
    T(im,(W/2,40),'곡성휴게소',110,'bhs',stroke=6,sc=INK,anchor='m',shadow=8)
    T(im,(W/2,170),'뭐 먹지?',96,'bhs',fill=(255,214,40),stroke=6,sc=INK,anchor='m',shadow=8)
    vs=Image.new('RGBA',(210,210),(0,0,0,0)); vd=ImageDraw.Draw(vs); vd.ellipse((0,0,209,209),fill=RED+(255,),outline=WHITE,width=8)
    T(vs,(105,38),'VS',120,'bhs',anchor='m'); im.alpha_composite(vs,(W//2-105-10,W//2-80))
    p=me(540); put(im,p,(W-p.width,W-p.height+10),glow=(255,255,255))   # 잘린 어깨·허리는 오른쪽 아래 끝에 붙인다
    for x,y,t1_,t2_ in [(40,W-230,'갑쭈새','매콤 한 판'),(W-40,300,'돈가스제육','반반세트')]:
        an='l' if x<W/2 else 'r'
        T(im,(x,y),t1_,96,'bhs',stroke=6,sc=INK,anchor=an,shadow=8); T(im,(x,y+110),t2_,56,'jua',fill=(255,214,40),stroke=4,sc=INK,anchor=an)
    return im
for i,fn in enumerate([t1,t2,t3,t4,t5],1):
    fn().convert('RGB').save(OUT+'썸네일_%d.jpg'%i,quality=93)
sh=Image.new('RGB',(1620+40,1080+30),'white')
for i in range(5):
    t=Image.open(OUT+'썸네일_%d.jpg'%(i+1)).resize((540,540)); sh.paste(t,(10+(i%3)*550,10+(i//3)*550))
sh.save(OUT+'썸네일_5개_비교.jpg',quality=88); print('ok')

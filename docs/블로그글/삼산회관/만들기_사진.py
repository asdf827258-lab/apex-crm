# 광주 상무지구 삼산회관 — 사장님 사진 10장 → 1080×1080 12장(02~13) · 색감 보정 · 포인트 글 · 은빛 바이저 로고
# 폰 화면(68)·기부 안내 속 사람 사진(71)은 잘라 냄. 07 은 사장님 사진 속 메뉴판·포스터 글만으로 직접 그린 「메뉴 한눈에」.
# 멋 (2026-12-16 「사진을 조금 더 멋스럽게」) — 시네마 색감(그늘 살짝 차게 · 밝은 데 따뜻하게) · 은은한 빛번짐 · 가장자리 어둡게 · 안쪽 얇은 금테 · 왼쪽 위 번호+이름 칩
# 사진 원본은 저장소에 올리지 않습니다(SRC 는 그 세션의 임시 폴더).
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter, ImageChops
import os, sys
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
SRC='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/images/'; OUT=S+'sh/사진/'; os.makedirs(OUT,exist_ok=True)
FD=S+'sb/fonts/package/dist/public/static/'
B=lambda s: ImageFont.truetype(FD+'Pretendard-ExtraBold.otf',s)
M=lambda s: ImageFont.truetype(FD+'Pretendard-SemiBold.otf',s)
GOLD=(232,196,120); W=1080
ORB=lambda s: ImageFont.truetype(S+'logo2/fonts/ttf/orbitron_900.ttf',s)
LOGO=Image.open('/home/user/apex-crm/docs/블로그글/로고/윤시보그_로고_메탈판.png').convert('RGBA').resize((160,160),Image.LANCZOS)
def mosaic(im,box,k=26):
    r=im.crop(box); w,h=r.size
    r=r.resize((max(1,w//k),max(1,h//k)),Image.BILINEAR).resize((w,h),Image.NEAREST); im.paste(r,box[:2])
def tone(im, menu=False):
    """형광등 아래 폰 사진 — 어두운 곳 살리고, 푸른기 빼고, 또렷하게. 차림표는 글자가 번지지 않게 색을 덜 올린다."""
    im=ImageOps.autocontrast(im,cutoff=0.5)
    im=ImageEnhance.Brightness(im).enhance(1.05)
    im=ImageEnhance.Color(im).enhance(1.04 if menu else 1.16)
    im=ImageEnhance.Contrast(im).enhance(1.06)
    r,g,b=im.split(); r=r.point(lambda v:min(255,int(v*1.035))); b=b.point(lambda v:int(v*0.965)); im=Image.merge('RGB',(r,g,b))
    return im.filter(ImageFilter.UnsharpMask(radius=2,percent=80 if menu else 60,threshold=3))
def square(im,box,fit=False):
    c=im.crop(box)
    if not fit: return c.resize((W,W),Image.LANCZOS)
    bg=c.resize((W,W)).filter(ImageFilter.GaussianBlur(40)); bg=ImageEnhance.Brightness(bg).enhance(0.55)
    t=c.copy(); t.thumbnail((W,W),Image.LANCZOS); bg.paste(t,((W-t.width)//2,(W-t.height)//2)); return bg
def label(im,main,sub):
    gh=360; g=Image.new('L',(1,gh))
    for i in range(gh): g.putpixel((0,i),int(235*(i/(gh-1))**1.2))
    im.paste(Image.new('RGB',(W,gh),(12,10,8)),(0,W-gh),g.resize((W,gh)))
    d=ImageDraw.Draw(im); tag='삼식이 포차'; f=M(30)
    d.text(((W-d.textlength(tag,font=f))/2,W-216),tag,font=f,fill=GOLD)
    f=B(84 if len(main)<8 else 70); d.text(((W-d.textlength(main,font=f))/2,W-182),main,font=f,fill='white',stroke_width=2,stroke_fill=(20,15,10))
    if sub:
        f=M(34); sw=d.textlength(sub,font=f)
        d.rounded_rectangle(((W-sw)/2-22,W-76,(W+sw)/2+22,W-30),radius=23,outline=GOLD,width=2)
        d.text(((W-sw)/2,W-72),sub,font=f,fill=GOLD)
def cinema(im, menu=False):
    """차림표는 글자가 생명이라 색감·빛번짐은 건너뛰고 가장자리만 살짝."""
    if not menu:
        r,g,b=im.split()
        lut_r=[min(255,int(v+10*(v/255)**1.5)) for v in range(256)]          # 밝은 데 따뜻하게
        lut_b=[max(0,min(255,int(v+9*(1-v/255)**2-7*(v/255)**2))) for v in range(256)]  # 그늘 살짝 차게
        im=Image.merge('RGB',(r.point(lut_r),g,b.point(lut_b)))
        glow=im.filter(ImageFilter.GaussianBlur(18)); im=Image.blend(im,ImageChops.screen(im,glow),0.18)
    v=Image.new('L',(W,W),0); d=ImageDraw.Draw(v); d.ellipse((-160,-160,W+160,W+160),fill=255)
    v=v.filter(ImageFilter.GaussianBlur(150)); k=0.55 if not menu else 0.3
    dark=ImageEnhance.Brightness(im).enhance(1-k)
    return Image.composite(im,dark,v)
def frame(im,no,cap):
    b=im.convert('RGBA'); o=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(o)
    d.rectangle((22,22,W-23,W-23),outline=(232,196,120,150),width=2)
    if cap:
        f=B(30); fn=ORB(26); nw=d.textlength(no,font=fn); cw=d.textlength(cap,font=f)
        x,y=44,44; w=nw+cw+66
        d.rounded_rectangle((x,y,x+w,y+56),radius=28,fill=(10,10,12,170),outline=(232,196,120,200),width=2)
        d.text((x+22,y+28),no,font=fn,fill=GOLD,anchor='lm')
        d.line((x+nw+34,y+16,x+nw+34,y+40),fill=(232,196,120,160),width=2)
        d.text((x+nw+46,y+28),cap,font=f,fill='white',anchor='lm')
    b.alpha_composite(o); return b.convert('RGB')
def logo(im):
    b=im.convert('RGBA'); b.alpha_composite(LOGO,(W-160-34,W-160-34)); return b.convert('RGB')
C48=S+'c48/'
SER={k:v for k,v in (l.split('\t') for l in open(C48+'ttf/nsk9.map',encoding='utf-8').read().split('\n') if l)}
_sf={}
def SF(ch,size):
    q=SER.get(ch); k=(q,size)
    if k not in _sf: _sf[k]=ImageFont.truetype(q,size) if q else B(int(size*0.9))
    return _sf[k]
def point(im,no,big,small):
    b=im.convert('RGBA'); gh=430; g=Image.new('L',(1,gh))
    for y in range(gh): g.putpixel((0,y),int(225*(y/(gh-1))**1.6))
    b.paste(Image.new('RGBA',(W,gh),(8,7,6,255)),(0,W-gh),g.resize((W,gh)))
    d=ImageDraw.Draw(b)
    d.rectangle((22,22,W-23,W-23),outline=(232,196,120,130),width=2)
    fn=ORB(26); d.text((60,W-238),no,font=fn,fill=GOLD); d.line((104,W-224,164,W-224),fill=GOLD,width=2)
    size=80; ws=lambda t,z:sum(z*0.3 if c==' ' else d.textlength(c,font=SF(c,z)) for c in t)
    while ws(big,size)>W-120: size-=4
    x=56; y=W-196
    for c in big:
        if c==' ': x+=size*0.3; continue
        f=SF(c,size); d.text((x+2,y+3),c,font=f,fill=(0,0,0,150)); d.text((x,y),c,font=f,fill=(248,244,236)); x+=d.textlength(c,font=f)
    d.text((60,W-86),small,font=M(32),fill=(232,222,206))
    return b.convert('RGB')
def logo(im):
    b=im.convert('RGBA'); b.alpha_composite(LOGO.resize((130,130),Image.LANCZOS),(W-130-40,40)); return b.convert('RGB')

# 이름, 원본, 자르기, 차림표(글자 살리기) — 자르기가 네모가 아니면 흐린 배경에 통째로 앉힘
P=[('02_실내',72,(0,553,1659,2212),False),
   ('03_이야기_액자',72,(250,100,1400,1250),True),
   ('04_레트로_선반',75,(0,300,1659,1959),False),
   ('05_김치구이_포스터',71,(100,200,1400,2150),True),
   ('06_메뉴판',73,(0,420,1659,1560),True),
   ('08_쭈꾸미_포스터',74,(250,0,1300,2212),True),
   ('09_반찬',69,(0,300,1659,1959),False),
   ('10_돼지김치구이',68,(0,450,1659,2109),False),
   ('11_고기_한점',76,(0,300,1659,1959),False),
   ('12_셀프주먹밥',70,(0,350,1659,2009),False),
   ('13_주먹밥_뭉치기',77,(0,400,1659,2059),False)]
PT={'02':('파란 타일 테이블','테이블마다 버너 · 광주 상무지구 삼산회관'),
    '03':('할머니의 따뜻한 손맛','백암리 동네식당 삼산옥에서 시작된 이야기'),
    '04':('생막걸리와 옛날 소주병','가게 전체가 레트로'),
    '05':('150시간 저온숙성','국내산 돼지고기 · 삼산 돼지김치구이'),
    '06':('메뉴는 다섯 갈래','쭈꾸미 · 냉삼/우삼 · 찌개 · 구이/찜 · 사이드'),
    '08':('물오른 쭈꾸미','한판 32,000원 ~ 34,000원 · 전부 NEW'),
    '09':('접시에도 삼산회관','무 장아찌 · 무침 · 옛날계란말이'),
    '10':('오늘의 주인공','돼지김치구이 · 파 · 깨 · 다진 마늘'),
    '11':('두툼한 한 점','양념이 진하게 배어 있어요'),
    '12':('셀프주먹밥은 필수','김가루 + 날치알 · 사이드 인기 메뉴'),
    '13':('직접 조물조물','김치구이 양념에 찍어 먹으면 마무리')}
for name,n,box,menu in P:
    im=Image.open(f'{SRC}{n}.jpg').convert('RGB')
    im=cinema(square(tone(im,menu),box,fit=(box[2]-box[0]!=box[3]-box[1])),menu)
    no=name[:2]; im=point(im,no,*PT[no]); im=logo(im)
    im.save(OUT+name+'.jpg',quality=92)
print('ok')

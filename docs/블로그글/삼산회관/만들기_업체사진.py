# 삼산회관 — 업체 사진 3장(02 외관 · 03 내부 · 15 깻잎쌈) → 1080×1080 · 같은 색감 · 포인트 글.
# 사장님 말씀 2026-12-21 「네이버에서 삼산회관 공식으로 올린 사진중에 메뉴와, 내부 외관 올리라구」
# 출처: 네이버 플레이스 「삼산회관 상무점」(1404328458) 업체 사진만 — 방문자·블로거 사진은 쓰지 않음.
# 남의 사진이라 내 로고 대신 오른쪽 위에 「업체 사진 · 삼산회관 상무점」 을 적는다. 사진은 저장소에 올리지 않음.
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
BIZ=S+'sh/biz/'
def credit(im):
    d=ImageDraw.Draw(im); t='업체 사진 · 삼산회관 상무점 (네이버 플레이스)'; f=M(24)
    w=d.textlength(t,font=f); d.text((W-44-w+2,46),t,font=f,fill=(0,0,0)); d.text((W-44-w,44),t,font=f,fill=(240,232,216)); return im
P=[('02_외관','외관.img',(0,0,1536,2048),[(940,1260,1120,1460)],('파란 간판, 파란 의자','광주 서구 상무시민로 136 · 1층')),
   ('03_내부','내부.img',(0,700,3024,3724),[],('스테인드글라스 조명 아래','동그란 철판 테이블 · 드럼통 의자')),
   ('15_깻잎쌈','깻잎쌈.img',(0,600,3024,3624),[],('깻잎에 한 쌈','김치구이 한 점 올려서'))]
for name,f,box,ms,pt in P:
    im=Image.open(BIZ+f).convert('RGB')
    for m in ms: mosaic(im,m,30)
    im=cinema(square(tone(im),box,fit=(box[2]-box[0]!=box[3]-box[1])))
    im=point(im,name[:2],*pt); im=credit(im)
    im.save(OUT+name+'.jpg',quality=92)
print('ok')

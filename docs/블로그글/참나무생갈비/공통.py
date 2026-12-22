# 참나무 생갈비 사진 만들기 — 같이 쓰는 것 (색감 · 포인트 글 · 로고 · 업체 사진 표시 · 모자이크)
# 삼산회관(docs/블로그글/삼산회관/)과 같은 모양. 사진 원본은 저장소에 올리지 않습니다(SRC 는 그 세션의 임시 폴더).
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter, ImageChops
import os
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
SRC='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/images/'
BIZ=S+'cn/biz/'                      # 네이버 플레이스 「참나무 생갈비 순천본점」(17055459) 업체 사진 · 업체 메뉴 사진만
OUT=S+'cn/사진/'; os.makedirs(OUT,exist_ok=True)
FD=S+'sb/fonts/package/dist/public/static/'
P=lambda w,s: ImageFont.truetype(FD+'Pretendard-%s.otf'%w,s)
ORB=lambda s: ImageFont.truetype(S+'logo2/fonts/ttf/orbitron_900.ttf',s)
GOLD=(232,196,120); W=1080
LOGO=Image.open('/home/user/apex-crm/docs/블로그글/로고/윤시보그_로고_메탈판.png').convert('RGBA')
SER={k:v for k,v in (l.split('\t') for l in open(S+'c48/ttf/nsk9.map',encoding='utf-8').read().split('\n') if l)}
_sf={}
def SF(ch,size):
    q=SER.get(ch); k=(q,size)
    if k not in _sf: _sf[k]=ImageFont.truetype(q,size) if q else P('ExtraBold',int(size*0.9))
    return _sf[k]
def load(path):
    return ImageOps.exif_transpose(Image.open(path)).convert('RGB')
def mosaic(im,box,k=26):
    r=im.crop(box); w,h=r.size
    r=r.resize((max(1,w//k),max(1,h//k)),Image.BILINEAR).resize((w,h),Image.NEAREST); im.paste(r,box[:2])
def tone(im, menu=False):
    im=ImageOps.autocontrast(im,cutoff=0.5)
    im=ImageEnhance.Brightness(im).enhance(1.05)
    im=ImageEnhance.Color(im).enhance(1.04 if menu else 1.14)
    im=ImageEnhance.Contrast(im).enhance(1.06)
    return im.filter(ImageFilter.UnsharpMask(radius=2,percent=80 if menu else 60,threshold=3))
def square(im,box):
    """자르기가 네모면 그대로, 아니면 흐린 배경 위에 통째로 앉힌다."""
    c=im.crop(box)
    if c.width==c.height: return c.resize((W,W),Image.LANCZOS)
    bg=ImageOps.fit(c,(W,W)).filter(ImageFilter.GaussianBlur(40)); bg=ImageEnhance.Brightness(bg).enhance(0.55)
    t=c.copy(); t.thumbnail((W,W),Image.LANCZOS); bg.paste(t,((W-t.width)//2,(W-t.height)//2)); return bg
def cinema(im, menu=False):
    if not menu:
        r,g,b=im.split()
        lut_r=[min(255,int(v+10*(v/255)**1.5)) for v in range(256)]
        lut_b=[max(0,min(255,int(v+9*(1-v/255)**2-7*(v/255)**2))) for v in range(256)]
        im=Image.merge('RGB',(r.point(lut_r),g,b.point(lut_b)))
        glow=im.filter(ImageFilter.GaussianBlur(18)); im=Image.blend(im,ImageChops.screen(im,glow),0.18)
    v=Image.new('L',(W,W),0); ImageDraw.Draw(v).ellipse((-160,-160,W+160,W+160),fill=255)
    v=v.filter(ImageFilter.GaussianBlur(150)); k=0.3 if menu else 0.55
    return Image.composite(im,ImageEnhance.Brightness(im).enhance(1-k),v)
def point(im,no,big,small):
    """아래쪽 어둡게 · 금색 번호 · 명조 큰 글 · 작은 설명 · 얇은 금테"""
    b=im.convert('RGBA'); gh=430; g=Image.new('L',(1,gh))
    for y in range(gh): g.putpixel((0,y),int(225*(y/(gh-1))**1.6))
    b.paste(Image.new('RGBA',(W,gh),(8,7,6,255)),(0,W-gh),g.resize((W,gh)))
    d=ImageDraw.Draw(b)
    d.rectangle((22,22,W-23,W-23),outline=(232,196,120,130),width=2)
    d.text((60,W-238),no,font=ORB(26),fill=GOLD); d.line((104,W-224,164,W-224),fill=GOLD,width=2)
    size=80; ws=lambda t,z:sum(z*0.3 if c==' ' else d.textlength(c,font=SF(c,z)) for c in t)
    while ws(big,size)>W-120: size-=4
    x=56; y=W-196
    for c in big:
        if c==' ': x+=size*0.3; continue
        f=SF(c,size); d.text((x+2,y+3),c,font=f,fill=(0,0,0,150)); d.text((x,y),c,font=f,fill=(248,244,236)); x+=d.textlength(c,font=f)
    d.text((60,W-86),small,font=P('SemiBold',32),fill=(232,222,206))
    return b.convert('RGB')
def logo(im,size=130):
    b=im.convert('RGBA'); b.alpha_composite(LOGO.resize((size,size),Image.LANCZOS),(W-size-40,40)); return b.convert('RGB')
CREDIT='업체 사진 · 참나무 생갈비 순천본점 (네이버 플레이스)'
def credit(im):
    """남의 사진엔 내 로고 대신 출처를 적는다."""
    d=ImageDraw.Draw(im); f=P('SemiBold',24); w=d.textlength(CREDIT,font=f)
    d.text((W-44-w+2,46),CREDIT,font=f,fill=(0,0,0)); d.text((W-44-w,44),CREDIT,font=f,fill=(240,232,216)); return im

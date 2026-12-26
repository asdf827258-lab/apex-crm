# 한양각 사진 만들기 — 같이 쓰는 것 (색감 · 포인트 글 · 로고 · 모자이크) · 다복집 공통.py 와 같은 모양
# 삼산회관(docs/블로그글/삼산회관/)과 같은 모양. 사진 원본은 저장소에 올리지 않습니다(SRC 는 그 세션의 임시 폴더).
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter, ImageChops
import os
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
SRC='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/images/'
BIZ=MENU=None   # 업체 사진 안 씀 — 외관·실내·메뉴판 모두 사장님이 찍은 사진
OUT=S+'hy/사진/'; os.makedirs(OUT,exist_ok=True)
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
    """다른 사람 얼굴 가리기 — 네모 칸 대신 가장자리가 녹아드는 흐림"""
    x0,y0,x1,y1=box; pad=40; X0,Y0=max(0,x0-pad),max(0,y0-pad); X1,Y1=min(im.width,x1+pad),min(im.height,y1+pad)
    r=im.crop((X0,Y0,X1,Y1)); bl=r.filter(ImageFilter.GaussianBlur(max(18,(x1-x0)//6)))
    m=Image.new('L',r.size,0); ImageDraw.Draw(m).rounded_rectangle((x0-X0,y0-Y0,x1-X0,y1-Y0),radius=30,fill=255)
    m=m.filter(ImageFilter.GaussianBlur(pad//2)); r.paste(bl,(0,0),m); im.paste(r,(X0,Y0))
LOOK=os.environ.get('LOOK','0')   # 낮에 간 집이라 밤 호박빛(A) 대신 맑은 낮 색감(0)
def _lut(f): return [max(0,min(255,int(round(f(v/255)*255)))) for v in range(256)]
def tone(im, menu=False):
    if LOOK=='0' or menu:
        im=ImageOps.autocontrast(im,cutoff=0.5)
        im=ImageEnhance.Brightness(im).enhance(1.05)
        im=ImageEnhance.Color(im).enhance(1.04 if menu else 1.14)
        im=ImageEnhance.Contrast(im).enhance(1.06)
        return im.filter(ImageFilter.UnsharpMask(radius=2,percent=80 if menu else 60,threshold=3))
    im=ImageOps.autocontrast(im,cutoff=0.08)            # 밤은 밤답게 — 검정을 억지로 밝히지 않는다
    return im.filter(ImageFilter.UnsharpMask(radius=2,percent=45,threshold=3))
def _bloom(im,th=205,r=22,k=0.42):
    """전구·숯불 같은 밝은 점만 번지게"""
    L=im.convert('L').point(lambda v:255 if v>th else int(255*max(0,(v-th+40)/40.0)) if v>th-40 else 0)
    hi=Image.composite(im,Image.new('RGB',im.size,(0,0,0)),L).filter(ImageFilter.GaussianBlur(r))
    return Image.blend(im,ImageChops.screen(im,hi),k)
def _grain(im,sigma=7,a=0.06):
    n=Image.effect_noise(im.size,sigma*6).convert('L')
    return Image.blend(im,ImageChops.overlay(im,Image.merge('RGB',(n,n,n))),a)
def _vig(im,k):
    v=Image.new('L',(W,W),0); ImageDraw.Draw(v).ellipse((-120,-120,W+120,W+120),fill=255)
    v=v.filter(ImageFilter.GaussianBlur(170)); return Image.composite(im,ImageEnhance.Brightness(im).enhance(1-k),v)
def cinema(im, menu=False):
    if menu: return _vig(im,0.3)
    if LOOK=='0':
        r,g,b=im.split()
        lut_r=[min(255,int(v+10*(v/255)**1.5)) for v in range(256)]
        lut_b=[max(0,min(255,int(v+9*(1-v/255)**2-7*(v/255)**2))) for v in range(256)]
        im=Image.merge('RGB',(r.point(lut_r),g,b.point(lut_b)))
        glow=im.filter(ImageFilter.GaussianBlur(18)); im=Image.blend(im,ImageChops.screen(im,glow),0.18)
        return _vig(im,0.55)
    r,g,b=im.split()
    if LOOK=='A':   # 노포 밤 — 진한 그늘 · 호박빛 · 전구·숯불 번짐
        s=lambda x: x+0.22*(x-0.5)*(1-abs(2*x-1))            # 더 진한 S
        r=r.point(_lut(lambda x: min(1,(s(x)**0.97)*1.07+0.01)))
        g=g.point(_lut(lambda x: (s(x)**1.0)*0.99))
        b=b.point(_lut(lambda x: max(0,(s(x)**1.08)*0.80+0.02*(1-x)**2)))
        im=Image.merge('RGB',(r,g,b)); im=ImageEnhance.Color(im).enhance(1.12)
        im=_bloom(im,195,30,0.62); im=_vig(im,0.62); return _grain(im,7,0.08)
    # B 필름 — 검정 띄우고 · 그늘 청록 · 밝은 데 크림 · 채도 낮게 · 입자 굵게
    r=r.point(_lut(lambda x: 0.06+0.92*x**1.08+0.03*x**3))
    g=g.point(_lut(lambda x: 0.085+0.89*x**1.0))
    b=b.point(_lut(lambda x: 0.11+0.76*x**0.98))
    im=Image.merge('RGB',(r,g,b)); im=ImageEnhance.Color(im).enhance(0.82)
    im=_bloom(im,210,20,0.35); im=_vig(im,0.45); return _grain(im,10,0.14)
def square(im,box):
    """자르기가 네모면 그대로, 아니면 흐린 배경 위에 통째로 앉힌다."""
    c=im.crop(box)
    if c.width==c.height: return c.resize((W,W),Image.LANCZOS)
    bg=ImageOps.fit(c,(W,W)).filter(ImageFilter.GaussianBlur(40)); bg=ImageEnhance.Brightness(bg).enhance(0.55)
    t=c.copy(); t.thumbnail((W,W),Image.LANCZOS); bg.paste(t,((W-t.width)//2,(W-t.height)//2)); return bg
EMOF='/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf'
def emoji(e,size):
    """컬러 이모지 한 개 — 노토 컬러 이모지는 109 크기로만 그려져서 그린 뒤 줄인다"""
    f=ImageFont.truetype(EMOF,109); c=Image.new('RGBA',(160,160),(0,0,0,0))
    ImageDraw.Draw(c).text((10,10),e,font=f,embedded_color=True); c=c.crop(c.getbbox())
    return c.resize((int(c.width*size/c.height),size),Image.LANCZOS)
def point(im,no,big,small,emo=None):
    """아래쪽 어둡게 · 금색 번호 · 명조 큰 글 · 작은 설명 · 얇은 금테"""
    b=im.convert('RGBA'); gh=380; g=Image.new('L',(1,gh))
    for y in range(gh): g.putpixel((0,y),int(225*(y/(gh-1))**1.6))
    b.paste(Image.new('RGBA',(W,gh),(8,7,6,255)),(0,W-gh),g.resize((W,gh)))
    d=ImageDraw.Draw(b)
    d.rectangle((22,22,W-23,W-23),outline=(232,196,120,130),width=2)
    d.text((60,W-238),no,font=ORB(26),fill=GOLD); d.line((104,W-224,164,W-224),fill=GOLD,width=2)
    size=80; ws=lambda t,z:sum(z*0.3 if c==' ' else d.textlength(c,font=SF(c,z)) for c in t)
    while ws(big,size)+(size*1.25+14 if emo else 0)>W-120: size-=4
    x=56; y=W-196
    for c in big:
        if c==' ': x+=size*0.3; continue
        f=SF(c,size); d.text((x+2,y+3),c,font=f,fill=(0,0,0,150)); d.text((x,y),c,font=f,fill=(248,244,236)); x+=d.textlength(c,font=f)
    if emo:   # 파워블로거처럼 — 큰 글 끝에 컬러 이모지 하나 (사장님 말씀 2026-12-24 「포인트 이모지등 활용해서」)
        e=emoji(emo,int(size*1.1)); b.alpha_composite(e,(int(min(x+14,W-60-e.width)),y+int(size*0.02)))
    d.text((60,W-86),small,font=P('SemiBold',32),fill=(232,222,206))
    return b.convert('RGB')
# ── 고급 카메라(DSLR) 느낌 — 사장님 말씀 2026-12-24 「고급 dlsr로 느낀듯한 화질 4k 그리고 전문적인 해설같은 내용」
# 원본보다 화소를 지어 붙이지 않는다(가짜 4K 업스케일 X). 대신 ① 잡티 정리 ② 결 살리기 ③ 얕은 심도(배경 흐림) ④ 음식 색.
def dslr(im, focus=None):
    """im: 1080 정사각. focus=(cx,cy,r) 이면 그 원 밖을 렌즈처럼 서서히 흐린다(이미 흐린 사진은 None)."""
    base=Image.blend(im,im.filter(ImageFilter.GaussianBlur(0.7)),0.35)                 # ① 폰 잡티 살짝
    base=base.filter(ImageFilter.UnsharpMask(radius=1.1,percent=95,threshold=2))       # ② 결
    base=base.filter(ImageFilter.UnsharpMask(radius=28,percent=22,threshold=0))        #    입체감(로컬 대비)
    if focus:
        cx,cy,r=focus
        far=base.filter(ImageFilter.GaussianBlur(4)).filter(ImageFilter.BoxBlur(7))   # ③ 렌즈 흐림(둥근 맛)
        far=_bloom(far,215,10,0.25)
        m=Image.new('L',(W,W),0); ImageDraw.Draw(m).ellipse((cx-r,cy-r*0.92,cx+r,cy+r*0.92),fill=255)
        m=m.filter(ImageFilter.GaussianBlur(r*0.32)); base=Image.composite(base,far,m)
    r_,g_,b_=base.split()                                                              # ④ 음식 색 — 따뜻하게 · 하이라이트 부드럽게
    r_=r_.point(_lut(lambda x: min(1,x*1.035+0.008)))
    b_=b_.point(_lut(lambda x: x*0.965))
    base=Image.merge('RGB',(r_,g_,b_)).point(_lut(lambda x: x if x<0.82 else 0.82+(x-0.82)*0.78)*3)
    return ImageEnhance.Color(base).enhance(1.08)
def note(im,no,big,n1,n2,emo=None):
    """잡지 해설 칸 — 번호 · YUNSIBORG NOTE · 큰 글(+이모지) · 해설 두 줄"""
    b=im.convert('RGBA'); gh=470; g=Image.new('L',(1,gh))
    for y in range(gh): g.putpixel((0,y),int(232*(y/(gh-1))**1.5))
    b.paste(Image.new('RGBA',(W,gh),(8,7,6,255)),(0,W-gh),g.resize((W,gh)))
    d=ImageDraw.Draw(b)
    d.rectangle((22,22,W-23,W-23),outline=(232,196,120,130),width=2)
    d.text((60,W-336),no,font=ORB(24),fill=GOLD,stroke_width=2,stroke_fill=(10,8,6)); d.line((100,W-323,140,W-323),fill=GOLD,width=2)
    d.text((152,W-334),'YUNSIBORG NOTE',font=ORB(19),fill=(232,196,120),stroke_width=2,stroke_fill=(10,8,6))
    size=76; ws=lambda t,z:sum(z*0.3 if c==' ' else d.textlength(c,font=SF(c,z)) for c in t)
    while ws(big,size)+(size*1.25+14 if emo else 0)>W-120: size-=4
    x=56; y=W-296
    for c in big:
        if c==' ': x+=size*0.3; continue
        f=SF(c,size); d.text((x+2,y+3),c,font=f,fill=(0,0,0,150)); d.text((x,y),c,font=f,fill=(248,244,236)); x+=d.textlength(c,font=f)
    if emo:
        e=emoji(emo,int(size*1.1)); b.alpha_composite(e,(int(min(x+14,W-60-e.width)),y+int(size*0.02)))
    d.line((60,W-140,96,W-140),fill=GOLD,width=3)
    d.text((110,W-160),n1,font=P('SemiBold',31),fill=(240,232,218),stroke_width=1,stroke_fill=(10,8,6))
    d.text((110,W-106),n2,font=P('Medium',29),fill=(214,204,190))
    return b.convert('RGB')
def logo(im,size=130):
    b=im.convert('RGBA'); b.alpha_composite(LOGO.resize((size,size),Image.LANCZOS),(W-size-40,40)); return b.convert('RGB')
CREDIT=''
def credit(im,t=CREDIT):
    """남의 사진엔 내 로고 대신 출처를 적는다."""
    d=ImageDraw.Draw(im); f=P('SemiBold',24); w=d.textlength(t,font=f)
    d.rounded_rectangle((W-60-w,34,W-28,84),radius=25,fill=(10,8,6))
    d.text((W-44-w,44),t,font=f,fill=(240,232,216)); return im

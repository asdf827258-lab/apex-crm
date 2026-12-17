# 사장님이 주신 표지(다른 AI 가 만든 그림) 다듬기 — 2026-12-17 「이 사진부터 다시 다듬어줘」
# 고친 것 (지어낸 말 → 사진에 있는 사실):
#   「낙곱새」 → 「갑쭈새」 (사장님이 드신 것) · AI 가 그린 음식 → 사장님이 찍은 갑쭈새 · 돈가스제육반반세트 사진
#   「음식점 위생등급 매우 우수!」 (확인 안 됨) → 「깨비정식 KBS1 출연!」 (식당 벽 간판에 적힌 말)
#   「곡성군 컨설팅 지원 휴게소」 (말이 안 됨) → 「곡성 대표 먹거리 · 깨비정식 · 갑쭈새」 (코너 간판)
# 사진 원본은 저장소에 올리지 않습니다.
import cv2, numpy as np, math
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/'
C=S+'scratchpad/c48/'; SRC=S+'scratchpad/gs/src/'
FD=S+'scratchpad/sb/fonts/package/dist/public/static/'
PRE=lambda w,s: ImageFont.truetype(FD+'Pretendard-%s.otf'%w,s)
def fmap(f): return {k:C+v for k,v in (l.split('\t') for l in open(C+'ttf/%s.map'%f,encoding='utf-8').read().split('\n') if l)}
PEN,JUA=fmap('pen'),fmap('jua')
def ftext(d,xy,t,size,fam,fill,stroke=0,sc=None):
    """조각 폰트 — 글자마다 그 글자가 든 조각으로. 너비를 돌려준다"""
    x,y=xy
    for ch in t:
        if ch==' ': x+=size*0.3; continue
        p=fam.get(ch)
        f=ImageFont.truetype(p,size) if p else PRE('Bold',int(size*0.8))
        d.text((x,y),ch,font=f,fill=fill,stroke_width=stroke,stroke_fill=sc)
        x+=d.textlength(ch,font=f)
    return x-xy[0]
def twidth(t,size,fam):
    im=Image.new('RGB',(10,10)); d=ImageDraw.Draw(im); w=0
    for ch in t:
        if ch==' ': w+=size*0.3; continue
        p=fam.get(ch); f=ImageFont.truetype(p,size) if p else PRE('Bold',int(size*0.8)); w+=d.textlength(ch,font=f)
    return w

im=Image.open(S+'images/48.webp').convert('RGB')   # 1254×1254
a=np.array(im)

# ① 지우기 — 글자 획만 골라 주변 색으로 메운다
def erase(box,pick):
    x0,y0,x1,y1=box; r=a[y0:y1,x0:x1].astype(int); m=np.zeros(a.shape[:2],np.uint8)
    m[y0:y1,x0:x1]=pick(r).astype(np.uint8)*255
    m=cv2.dilate(m,np.ones((7,7),np.uint8),iterations=2)
    return m
lum=lambda r:(r[...,0]*0.3+r[...,1]*0.59+r[...,2]*0.11)
yellow=lambda r:(r[...,0]>200)&(r[...,1]>170)&(r[...,2]<140)
white_arrow=lambda r:(r[...,0]>235)&(r[...,1]>235)&(r[...,2]>235)
m1=erase((770,55,1045,198),lambda r:lum(r)<120)                          # 위생등급 글 (머리카락 위까지만)
m1|=erase((770,150,1060,225),yellow)                                        # 노란 밑줄 끝까지
m2=erase((800,200,900,305),lambda r:white_arrow(r)&(np.abs(r[...,0]-r[...,2])<25)) # 흰 화살표
m3=erase((110,838,500,880),lambda r:lum(r)<150)                            # 컨설팅 줄 (핀은 둔다)
m4=erase((735,1065,835,1250),lambda r:lum(r)>120)                        # 옛 「돈가스반」 종이 끝 (양복 위)
mask=m1|m2|m3|m4
bgr=cv2.cvtColor(a,cv2.COLOR_RGB2BGR); bgr=cv2.inpaint(bgr,mask,9,cv2.INPAINT_TELEA)
a=cv2.cvtColor(bgr,cv2.COLOR_BGR2RGB); im=Image.fromarray(a)
# 메운 하늘·바탕이 얼룩지지 않게 살짝 문지른다
for box in [(760,45,1055,310),(105,832,520,886)]:
    r=im.crop(box).filter(ImageFilter.GaussianBlur(6)); mm=Image.fromarray(mask[box[1]:box[3],box[0]:box[2]]).filter(ImageFilter.GaussianBlur(8))
    im.paste(r,box[:2],mm)

d=ImageDraw.Draw(im)
INK=(40,28,22); RED=(206,40,40); WHITE=(255,255,255)

# ② 오른쪽 위 손글씨 — 식당 벽 간판에 적힌 말
def hand(lines,cx,y0,size,rot=-7,under=None):
    W_=520; H_=size*len(lines)+60; lay=Image.new('RGBA',(W_,H_),(0,0,0,0)); dd=ImageDraw.Draw(lay)
    for i,l in enumerate(lines):
        w=twidth(l,size,PEN); ftext(dd,((W_-w)/2,10+i*size*0.95),l,size,PEN,INK)
    if under:
        w=twidth(lines[-1],size,PEN); y=10+len(lines)*size*0.95+6
        dd.line(((W_-w)/2-6,y,(W_+w)/2+10,y-8),fill=(250,214,60,235),width=12)
    lay=lay.rotate(rot,resample=Image.BICUBIC,expand=True)
    im.paste(lay,(int(cx-lay.width/2),y0),lay)
hand(['깨비정식','KBS 출연!'],860,22,62,rot=-8,under=True)

# ③ 주소 줄 — 코너 간판에 적힌 말
d=ImageDraw.Draw(im)
d.text((120,840),'곡성 대표 먹거리 · 깨비정식 · 갑쭈새',font=PRE('SemiBold',34),fill=(70,62,56))

# ④ 음식 카드 — 사장님 사진으로 새로
def tone(p):
    p=ImageOps.autocontrast(p,cutoff=0.5); p=ImageEnhance.Brightness(p).enhance(1.05); p=ImageEnhance.Color(p).enhance(1.18)
    p=ImageEnhance.Contrast(p).enhance(1.07); r,g,b=p.split(); r=r.point(lambda v:min(255,int(v*1.035))); b=b.point(lambda v:int(v*0.965))
    return Image.merge('RGB',(r,g,b)).filter(ImageFilter.UnsharpMask(2,60,3))
def card(src,box,size,rot,ribbon,label,lab_lines):
    p=tone(ImageOps.exif_transpose(Image.open(SRC+src+'-image.jpg')).convert('RGB')).crop(box)
    p=ImageOps.fit(p,size,Image.LANCZOS)
    pad=12; c=Image.new('RGBA',(size[0]+pad*2,size[1]+pad*2),(255,255,255,255)); c.paste(p,(pad,pad))
    sh=Image.new('RGBA',(c.width+40,c.height+40),(0,0,0,0)); ImageDraw.Draw(sh).rectangle((20,24,c.width+20,c.height+24),fill=(0,0,0,110))
    sh=sh.filter(ImageFilter.GaussianBlur(10)); sh.alpha_composite(c,(20,20))
    return sh.rotate(rot,resample=Image.BICUBIC,expand=True)
cards=[('d35ebc6d',(150,330,1510,1690),(330,270),3,'대표메뉴',['갑쭈새'],(20,905)),
       ('c89f84c5',(120,380,1560,1820),(340,270),-3,'인기메뉴',['돈가스제육','반반세트'],(372,905))]
# 옛 카드 자리 덮기 전에 바탕을 메운다 — 카드가 조금 작아져도 옛 그림이 비치지 않게
base=im.crop((0,895,770,1254)).filter(ImageFilter.GaussianBlur(30)); base=ImageEnhance.Brightness(base).enhance(1.05)
cover=Image.new('L',base.size,0); ImageDraw.Draw(cover).rounded_rectangle((8,4,760,350),radius=30,fill=255)
cover=cover.filter(ImageFilter.GaussianBlur(10)); im.paste(base,(0,895),cover)
# 카드 아래 옅은 종이 바탕 (원래 그림의 베이지 톤)
paper=Image.new('RGB',base.size,(246,238,226)); im.paste(paper,(0,895),cover.point(lambda v:int(v*0.55)))
for src,box,size,rot,rib,lab,lines,(x,y) in [(c[0],c[1],c[2],c[3],c[4],c[5],c[5],c[6]) for c in cards]:
    cd=card(src,box,size,rot,rib,lab,lines); im.paste(cd,(x,y),cd)
    d=ImageDraw.Draw(im)
    # 빨간 리본
    rw=int(twidth(rib,44,JUA))+40; rb=Image.new('RGBA',(rw,62),(0,0,0,0)); rd=ImageDraw.Draw(rb)
    rd.rounded_rectangle((0,4,rw,58),radius=10,fill=RED+(255,)); ftext(rd,(20,10),rib,44,JUA,WHITE)
    rb=rb.rotate(-rot*1.3,resample=Image.BICUBIC,expand=True); im.paste(rb,(x+36,y-14),rb)
    # 손글씨 이름표 (흰 종이 조각)
    big=58 if len(lines)==1 else 50
    lw=int(max(twidth(l,big,PEN) for l in lines))+50; lh=int(big*0.95*len(lines))+34
    tg=Image.new('RGBA',(lw,lh),(0,0,0,0)); td=ImageDraw.Draw(tg)
    td.rounded_rectangle((0,0,lw,lh),radius=14,fill=(255,250,240,248))
    for i,l in enumerate(lines):
        w=twidth(l,big,PEN); ftext(td,((lw-w)/2,12+i*big*0.95),l,big,PEN,INK)
    td.line((lw*0.18,lh-14,lw*0.82,lh-18),fill=RED+(230,),width=5)
    tg=tg.rotate(rot*-1.5,resample=Image.BICUBIC,expand=True)
    at=(x+size[0]-lw+40,y+size[1]-lh+60) if rib=='대표메뉴' else (560,1075)   # 옛 「제육반 돈가스반」 종이 자리를 덮는다
    im.paste(tg,at,tg)

im=im.resize((1080,1080),Image.LANCZOS)
im.save(S+'scratchpad/gs/cover/표지_D_다듬음.jpg',quality=93)
print('ok')

# 곡성휴게소 갑쭈새 — 사장님 사진 14장 → 1080×1080 · 색감 보정 · 다른 손님 얼굴 모자이크 · 이름표 · 은빛 바이저 로고
# 멋 (2026-12-16 「사진을 조금 더 멋스럽게」) — 시네마 색감(그늘 살짝 차게 · 밝은 데 따뜻하게) · 은은한 빛번짐 · 가장자리 어둡게 · 안쪽 얇은 금테 · 왼쪽 위 번호+이름 칩
# 사진 원본은 저장소에 올리지 않습니다(SRC 는 그 세션의 임시 폴더).
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter, ImageChops
import os, sys
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
SRC=S+'gs/src/'; OUT=S+'gs/사진/'; os.makedirs(OUT,exist_ok=True)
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
    d=ImageDraw.Draw(im); tag='곡성휴게소'; f=M(30)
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
HALL=[(40,1360,240,1545),(120,1460,280,1590),(575,1465,705,1590),(615,1485,755,1615),(695,1415,805,1525),
      (1270,1455,1425,1570),(1415,1460,1530,1570),(1515,1395,1625,1515),(1520,1545,1659,1650),(1110,1595,1275,1760),(500,1480,605,1605),(1075,1490,1165,1580)]
# 이름, 원본, 자르기(원본 좌표), 맞춰 넣기, 모자이크, 이름표, 로고, 차림표
P=[('01_갑쭈새_한상_대표','4f469cc1',(0,0,1659,1659),False,[],None,False,False),
   ('02_곡성대표먹거리_코너','b68d51c9',(907,1106,1659,1858),False,[],None,True,False),
   ('03_식당_안','b4ebf9b2',(0,553,1659,2212),False,HALL,None,True,False),
   ('04_곡성대표먹거리_벽','01b97d33',(0,330,1659,1989),False,[],None,True,True),
   ('05_차림표_우동돈가스_생선나라','9517ba73',(0,290,1659,1949),False,[],None,True,True),
   ('06_차림표_한식','4c94b9f5',(0,120,1659,2000),True,[],None,True,True),
   ('07_QR주문','7d9aaa9c',(0,300,1659,1959),False,[],None,True,False),
   ('08_갑쭈새_쟁반','196985ba',(0,0,1659,2040),True,[],None,True,False),
   ('09_갑쭈새','d35ebc6d',(0,100,1659,1759),False,[],('갑쭈새','갑오징어 · 쭈꾸미 · 새우'),True,False),
   ('10_김가루_대접','4f469cc1',(600,280,1659,1339),False,[],None,True,False),
   ('11_돈가스제육_쟁반','5571dc7d',(0,0,1659,2040),True,[],None,True,False),
   ('12_돈가스제육반반세트','c89f84c5',(0,330,1659,1989),False,[],('돈가스제육반반세트','10,500원'),True,False),
   ('13_라면','4d9511dd',(0,300,1659,1959),False,[],None,True,False),
   ('14_반찬_셀프바','3477f852',(0,250,1659,1909),False,[],None,True,False),
   ('15_양념통','c76a3a83',(0,350,1659,2009),False,[],None,True,False)]
CAP={'02': '곡성대표먹거리', '03': '식당 안', '04': '깨비정식 · 갑쭈새', '05': '차림표', '06': '한식 차림표', '07': 'QR 주문', '08': '갑쭈새 쟁반', '10': '김가루 한 대접', '11': '돈가스제육 쟁반', '13': '라면', '14': '셀프 반찬', '15': '양념통'}
for name,src,box,fit,ms,lab,lg,menu in P:
    im=ImageOps.exif_transpose(Image.open(f'{SRC}{src}-image.jpg')).convert('RGB')
    for m in ms: mosaic(im,m)
    im=cinema(square(tone(im,menu),box,fit),menu)
    if lab: label(im,*lab)
    no=name[:2]
    if no!='01': im=frame(im,no,CAP.get(no))
    if lg: im=logo(im)
    im.save(OUT+name+'.jpg',quality=92)
fs=sorted(f for f in os.listdir(OUT) if f.endswith('.jpg'))
c=Image.new('RGB',(1500,1500),'white')
for i,f in enumerate(fs):
    t=Image.open(OUT+f); t.thumbnail((370,370)); c.paste(t,((i%4)*375,(i//4)*375))
os.makedirs(S+'gs/v',exist_ok=True); c.save(S+'gs/v/sheet.jpg',quality=85); print(len(fs),fs)

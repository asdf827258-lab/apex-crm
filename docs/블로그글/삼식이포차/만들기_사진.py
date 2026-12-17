# 순천 조례동 삼식이 포차 — 사장님 사진 19장 중 16장(계좌가 찍힌 POS · 휴지 · 주방 직원은 뺌) → 1080×1080 · 색감 보정 · 다른 손님 얼굴 모자이크 · 이름표 · 은빛 바이저 로고
# 멋 (2026-12-16 「사진을 조금 더 멋스럽게」) — 시네마 색감(그늘 살짝 차게 · 밝은 데 따뜻하게) · 은은한 빛번짐 · 가장자리 어둡게 · 안쪽 얇은 금테 · 왼쪽 위 번호+이름 칩
# 사진 원본은 저장소에 올리지 않습니다(SRC 는 그 세션의 임시 폴더).
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter, ImageChops
import os, sys
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
SRC='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/images/'; OUT=S+'ss/사진/'; os.makedirs(OUT,exist_ok=True)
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
# 이름, 원본, 돌리기, 자르기(돌린 뒤 좌표), 모자이크, 이름표, 차림표
P=[('02_외관',49,0,(0,0,1500,1500),[],None,False),
   ('03_창문_차림',56,0,(0,350,1500,1850),[],None,True),
   ('04_문_간판',57,90,(0,100,1500,1600),[],None,True),
   ('05_홀',58,90,(0,350,1500,1850),[(1235,1035,1315,1125),(455,1025,605,1135)],None,False),
   ('06_꽃게_수조',50,0,(0,0,1500,1500),[],None,False),
   ('07_오늘의메뉴',55,0,(0,900,1500,1870),[],None,True),
   ('08_기본반찬',51,0,(0,200,1500,1700),[],None,False),
   ('09_김가루',62,0,(0,150,1500,1650),[],None,False),
   ('10_냉장고',60,0,(0,250,1500,1750),[],None,False),
   ('11_닭도리탕',61,0,(0,150,1500,1650),[],('닭도리탕','35,000원'),False),
   ('12_장어구이',63,0,(0,250,1500,1750),[],('장어구이','35,000원'),False),
   ('13_장어_가까이',64,0,(250,0,1750,1500),[],None,False),
   ('14_한상',65,0,(0,250,1500,1750),[],None,False),
   ('15_소주',66,0,(0,200,1500,1700),[],None,False),
   ('16_양념에_밥',67,0,(0,150,1500,1650),[],None,False),
   ('17_화장실',52,0,(0,200,1500,1700),[],None,False)]
# 사진 위 포인트 글 — 사장님 말씀 2026-12-17 「사진 위에 포인트로 글도 써줘 다른것들도 더 몰입되게」
# 글은 원고에 있는 말만. 큰 글(명조 900) + 작은 글(Pretendard) · 아래 어둡게 · 로고는 오른쪽 위로 옮김.
PT={'02':('파란 간판이 보이면 도착','순천 조례동 · 삼식이 포차'),
    '03':('창문 가득 메뉴','테라 · 테라라이트 · 켈리 4,000원 할인 안내'),
    '04':('대표 메뉴는 셋','꽃게탕·찜 · 장어구이 · 꼴뚜기무침'),
    '05':('칸막이 부스 자리','체크무늬 바닥 · 별 모양 조명'),
    '06':('수조 가득 꽃게','꽃게탕·찜이 대표 메뉴'),
    '07':('오늘의 메뉴','숫자는 만원 단위 · 테이블 최대 3시간'),
    '08':('앉자마자 깔리는 반찬','무 · 해초무침 · 어묵볶음 · 김가루'),
    '09':('김가루 한 그릇','이게 나중에 큰일을 해요'),
    '10':('소주가 칸마다 꽉','다섯이서 17병의 출발점'),
    '11':('첫 메뉴, 닭도리탕','3.5만원 · 양념은 남겨 두세요, 밥 비벼야 해요'),
    '12':('두 번째, 장어구이','3.5만원 · 마늘 편 · 고추 수북'),
    '13':('양념이 반질반질','장어구이 가까이'),
    '14':('다섯이서 차린 한 상','쌈 채소 · 장어구이 · 닭도리탕'),
    '15':('그리고, 17병','하얗게 서리 낀 채로 나와요'),
    '16':('닭도리탕엔 밥 비비기!','남은 양념 + 밥 + 김가루 = 마무리'),
    '17':('화장실은 가게 안','문 잠겨 있으면 사용 중')}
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
for name,n,rot,box,ms,lab,menu in P:
    im=Image.open(f'{SRC}{n}.jpg').convert('RGB')
    if rot: im=im.rotate(rot,expand=True)
    for m in ms: mosaic(im,m,20)
    im=cinema(square(tone(im,menu),box,fit=(box[2]-box[0]!=box[3]-box[1])),menu)
    no=name[:2]; im=point(im,no,*PT[no]); im=logo(im)
    im.save(OUT+name+'.jpg',quality=92)
fs=sorted(f for f in os.listdir(OUT) if f.endswith('.jpg'))
c=Image.new('RGB',(1500,1500),'white')
for i,f in enumerate(fs):
    t=Image.open(OUT+f); t.thumbnail((370,370)); c.paste(t,((i%4)*375,(i//4)*375))
os.makedirs(S+'ss/v',exist_ok=True); c.save(S+'ss/v/out.jpg',quality=85); print(len(fs))

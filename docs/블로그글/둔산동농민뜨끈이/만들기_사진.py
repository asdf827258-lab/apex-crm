from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter
import os
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/'
FD=S+'scratchpad/sb/fonts/package/dist/public/static/'
B=lambda s: ImageFont.truetype(FD+'Pretendard-ExtraBold.otf',s)
M=lambda s: ImageFont.truetype(FD+'Pretendard-SemiBold.otf',s)
GOLD=(232,196,120)
LOGO=Image.open('/home/user/apex-crm/docs/블로그글/로고/윤시보그_로고_C_낙관형.png').convert('RGBA')
OUT=S+'scratchpad/nm/사진/'; os.makedirs(OUT,exist_ok=True)
def mosaic(im,box,k=28):
    r=im.crop(box); w,h=r.size
    r=r.resize((max(1,w//k),max(1,h//k)),Image.BILINEAR).resize((w,h),Image.NEAREST); im.paste(r,box[:2])
def label(im,main,sub):
    W,H=im.size; gh=360
    g=Image.new('L',(1,gh))
    for i in range(gh): g.putpixel((0,i),int(235*(i/(gh-1))**1.2))
    im.paste(Image.new('RGB',(W,gh),(12,10,8)),(0,H-gh),g.resize((W,gh)))
    d=ImageDraw.Draw(im); tag='농민뜨끈이  ·  대전 둔산동'; f=M(30)
    d.text(((W-d.textlength(tag,font=f))/2,H-216),tag,font=f,fill=GOLD)
    f=B(84); d.text(((W-d.textlength(main,font=f))/2,H-180),main,font=f,fill='white',stroke_width=2,stroke_fill=(20,15,10))
    if sub:
        f=M(34); sw=d.textlength(sub,font=f)
        d.rounded_rectangle(((W-sw)/2-22,H-76,(W+sw)/2+22,H-30),radius=23,outline=GOLD,width=2)
        d.text(((W-sw)/2,H-72),sub,font=f,fill=GOLD)
def logo(im):
    W,H=im.size; lg=LOGO.copy(); lg.thumbnail((118,118),Image.LANCZOS)
    x=W-lg.width-28; y=H-lg.height-28
    if getattr(im,'_lab',False): y=28
    base=im.convert('RGBA'); base.alpha_composite(lg,(x,y)); return base.convert('RGB')
# name, src, crop box(orig), size, mosaics(orig), label
P=[('01_양념뼈구이',39,(0,0,1500,2000),(1080,1440),[],None),
   ('03_간판',41,(0,370,1500,1495),(1080,810),[],None),
   ('04_홀',45,(0,0,1500,2000),(1080,1440),[(1370,1360,1500,1640),(1250,1600,1500,2000)],None),
   ('05_손님가득',44,(0,820,1500,1945),(1080,810),[(0,1080,300,1430),(460,1070,640,1270),(700,1050,840,1210),(370,1180,540,1400)],None),
   ('06_국내산생등뼈',42,(0,480,1500,1605),(1080,810),[],None),
   ('07_당일삶아',47,(100,950,1500,2000),(1080,810),[(1340,1850,1500,2000)],None),
   ('08_줄줄이냅킨',46,(0,300,1500,1425),(1080,810),[],None),
   ('09_차림표',40,(0,0,1500,2000),(1080,1440),[],None),
   ('10_뼈구이_앞접시',39,(0,820,1500,1945),(1080,810),[],('양념 뼈구이','매운맛 · 중간맛 · 순한맛')),
   ('11_뼈구이_뒷접시',39,(300,100,1500,1000),(1080,810),[],('양념 뼈구이','떡 + 깨 듬뿍')),
]
for name,n,box,size,ms,lab in P:
    im=ImageOps.exif_transpose(Image.open(f'{S}images/{n}.jpg')).convert('RGB')
    for m in ms: mosaic(im,m)
    # 보정 — 밝기·대비·색감을 살짝, 흐린 폰 사진을 또렷하게 (형광등 푸른기 → 조금 따뜻하게)
    im=ImageOps.autocontrast(im,cutoff=0.6)
    im=ImageEnhance.Brightness(im).enhance(1.04); im=ImageEnhance.Color(im).enhance(1.12)
    r,g,b=im.split(); r=r.point(lambda v:min(255,int(v*1.03))); b=b.point(lambda v:int(v*0.97)); im=Image.merge('RGB',(r,g,b))
    im=im.filter(ImageFilter.UnsharpMask(radius=2,percent=60,threshold=3))
    im=im.crop(box).resize(size,Image.LANCZOS)
    if lab: label(im,*lab); im._lab=False
    logo(im).save(OUT+name+'.jpg',quality=92)
# 11 위치 카드 — 직접 그림 (남의 사진 대신)
W,H=1080,810; im=Image.new('RGB',(W,H),(18,16,14)); d=ImageDraw.Draw(im)
d.rounded_rectangle((60,60,W-60,H-60),radius=36,outline=GOLD,width=3)
d.ellipse((W/2-46,150,W/2+46,242),fill=(200,40,40)); d.ellipse((W/2-18,178,W/2+18,214),fill=(18,16,14))
d.polygon([(W/2-40,215),(W/2+40,215),(W/2,300)],fill=(200,40,40)); d.ellipse((W/2-18,178,W/2+18,214),fill=(18,16,14))
for txt,f,y,c in [('옥천뼈구이 농민뜨끈이',B(70),340,'white'),('대전 서구 둔산동',M(44),440,GOLD),
                  ('정확한 위치는 아래 지도에서 확인해 주세요',M(32),540,(200,200,200)),('국내산 생 등뼈 · 당일 삶아 당일 판매',M(32),600,(200,200,200))]:
    d.text(((W-d.textlength(txt,font=f))/2,y),txt,font=f,fill=c)
logo(im).save(OUT+'02_위치카드.jpg',quality=92)
c=Image.new('RGB',(1500,1500),'white'); fs=sorted(os.listdir(OUT))
for i,f in enumerate(fs):
    t=Image.open(OUT+f); t.thumbnail((370,370)); c.paste(t,((i%4)*375,(i//4)*375))
c.save(S+'scratchpad/nm/v/sheet.jpg',quality=85); print(fs)

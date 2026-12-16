# 곡성휴게소 표지 3안 — 곡성휴게소 사진을 배경으로, 사장님 메인사진(가슴 위)을 앞에 세운다. 1080×1080.
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance, ImageFilter, ImageChops
import numpy as np, os
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
SRC=S+'gs/src/'; OUT=S+'gs/cover/'; FD=S+'sb/fonts/package/dist/public/static/'
F=lambda w,s: ImageFont.truetype(FD+f'Pretendard-{w}.otf',s)
ORB=lambda s: ImageFont.truetype(S+'logo2/fonts/ttf/orbitron_900.ttf',s)
W=1080; GOLD=(240,200,120); SIL=(214,220,230)
def src(n): return ImageOps.exif_transpose(Image.open(f'{SRC}{n}-image.jpg')).convert('RGB')
def cover_crop(im,box): return im.crop(box).resize((W,W),Image.LANCZOS)
def grade(im,warm=1.0):
    im=ImageOps.autocontrast(im,cutoff=0.5); im=ImageEnhance.Color(im).enhance(1.12)
    a=np.asarray(im).astype(np.float32)
    a[...,0]*=1.03*warm; a[...,2]*=0.96/warm
    return Image.fromarray(a.clip(0,255).astype(np.uint8))
def grad(h,top,bot,col=(8,8,12)):
    """위·아래 어둡게 — 글자와 사람이 떠 보이게"""
    m=np.zeros((W,W),np.float32); y=np.linspace(0,1,W)[:,None]
    m+=np.clip((top[1]-y)/top[1],0,1)**1.4*top[0]; m+=np.clip((y-bot[1])/(1-bot[1]),0,1)**1.2*bot[0]
    return Image.fromarray((m.clip(0,1)*255).astype(np.uint8)).resize((W,W))
def darken(im,mask,col=(8,8,12)):
    im.paste(Image.new('RGB',(W,W),col),(0,0),mask); return im
def vignette(im,k=0.55):
    y,x=np.mgrid[0:W,0:W]/W-0.5; m=(np.sqrt(x*x+y*y)/0.71)**2.2*k
    return darken(im,Image.fromarray((m.clip(0,1)*255).astype(np.uint8)))
# 사장님 — 가슴 위까지만(잔 위에서 자름). 실내 형광등 빛에 맞춰 색을 살짝 식히고, 가장자리에 빛 테.
ME=Image.open(S+'sb/me20_cut.png').convert('RGBA').crop((0,40,780,548))
def person(scale_w, cool=True):
    p=ME.resize((scale_w,int(ME.height*scale_w/ME.width)),Image.LANCZOS)
    if cool:
        r,g,b,a=p.split(); rgb=Image.merge('RGB',(r,g,b)); rgb=ImageEnhance.Color(rgb).enhance(0.92)
        A=np.asarray(rgb).astype(np.float32); A[...,0]*=0.97; A[...,2]*=1.03
        rgb=Image.fromarray(A.clip(0,255).astype(np.uint8)); p=Image.merge('RGBA',(*rgb.split(),a))
    return p
def place_person(im,p,x,glow=(255,236,200)):
    y=W-p.height; base=im.convert('RGBA'); a=p.split()[3]
    sh=Image.new('RGBA',(W,W),(0,0,0,0)); m=Image.new('L',(W,W),0); m.paste(a,(x+14,y+6))
    sh.putalpha(m.filter(ImageFilter.GaussianBlur(22)).point(lambda v:int(v*0.55))); base.alpha_composite(sh)
    rim=Image.new('L',(W,W),0); rim.paste(a,(x,y)); rim=ImageChops.subtract(rim.filter(ImageFilter.MaxFilter(9)),rim).filter(ImageFilter.GaussianBlur(5))
    base.alpha_composite(Image.merge('RGBA',(*Image.new('RGB',(W,W),glow).split(),rim.point(lambda v:int(v*0.6)))))
    base.alpha_composite(p,(x,y)); return base.convert('RGB')
def circle_photo(im,photo,cx,cy,r,ring=SIL):
    t=ImageOps.fit(photo,(2*r,2*r),Image.LANCZOS); m=Image.new('L',(2*r,2*r),0); ImageDraw.Draw(m).ellipse((0,0,2*r,2*r),fill=255)
    d=ImageDraw.Draw(im); 
    sh=Image.new('L',(W,W),0); ImageDraw.Draw(sh).ellipse((cx-r+8,cy-r+12,cx+r+8,cy+r+12),fill=150); im.paste((0,0,0),(0,0),sh.filter(ImageFilter.GaussianBlur(18)))
    im.paste(t,(cx-r,cy-r),m); d.ellipse((cx-r-6,cy-r-6,cx+r+6,cy+r+6),outline=ring,width=8); d.ellipse((cx-r-13,cy-r-13,cx+r+13,cy+r+13),outline=(255,255,255),width=2)
def txt(d,xy,s,f,fill='white',anchor='la',stroke=0,sc=(0,0,0)):
    d.text(xy,s,font=f,fill=fill,anchor=anchor,stroke_width=stroke,stroke_fill=sc)
def chip(d,x,y,s,f,fg=(20,20,24),bg=GOLD):
    w=d.textlength(s,font=f); d.rounded_rectangle((x,y,x+w+36,y+f.size+22),radius=(f.size+22)//2,fill=bg); d.text((x+18,y+9),s,font=f,fill=fg)
food=grade(src('d35ebc6d')).crop((0,100,1659,1759))
don=grade(src('c89f84c5')).crop((0,330,1659,1989))

# 사람은 크게 — 가슴 위 반신을 1.5배로 오른쪽에 세워 어깨가 화면 밖으로 나가게(썸네일 구도)
def big(im,x=170,w=1170): return place_person(im,person(w),x)
# A — 곡성대표먹거리 코너(깨비정식·갑쭈새 포스터) 앞
im=grade(cover_crop(src('b68d51c9'),(830,980,1659,1809))).filter(ImageFilter.GaussianBlur(3))
im=ImageEnhance.Brightness(im).enhance(0.8); im=darken(im,grad(W,(0.8,0.5),(0.5,0.75))); im=vignette(im)
im=big(im)
circle_photo(im,food,215,800,150)
d=ImageDraw.Draw(im)
chip(d,58,58,'고속도로 휴게소 맛집',F('Bold',30))
txt(d,(52,120),'곡성',F('Black',190),stroke=3,sc=(10,10,14))
txt(d,(52,318),'휴게소',F('Black',150),stroke=3,sc=(10,10,14))
txt(d,(58,488),'갑쭈새 한 판',F('ExtraBold',70),fill=GOLD,stroke=2,sc=(10,10,14))
txt(d,(215,968),'갑오징어 · 쭈꾸미 · 새우',F('SemiBold',28),anchor='ma',stroke=2,sc=(0,0,0))
txt(d,(W-44,58),'YUNSIBORG',ORB(26),fill=SIL,anchor='ra')
im.save(OUT+'표지_A_코너앞.jpg',quality=93)

# B — 위쪽에 「곡성대표먹거리」 간판이 그대로 보이게, 그 아래 제목 · 음식 카드 · 사람
im=grade(cover_crop(src('01b97d33'),(0,330,1659,1989)))
im=ImageEnhance.Brightness(im).enhance(0.85); im=darken(im,grad(W,(0,0.01),(0.9,0.36))); im=vignette(im,0.4)
im=big(im,230,1120)
d=ImageDraw.Draw(im)
txt(d,(52,420),'곡성휴게소',F('Black',124),stroke=3,sc=(10,10,14))
txt(d,(56,566),'남자들의 소울푸드',F('ExtraBold',54),fill=GOLD,stroke=2,sc=(10,10,14))
for i,(ph,nm) in enumerate([(food,'갑쭈새'),(don,'돈가스제육')]):
    x=56+i*230; y=690; t=ImageOps.fit(ph,(200,200),Image.LANCZOS); dd=ImageDraw.Draw(im)
    dd.rounded_rectangle((x-8,y-8,x+208,y+262),radius=16,fill=(250,248,244)); im.paste(t,(x,y))
    txt(dd,(x+100,y+214),nm,F('ExtraBold',28),fill=(30,26,22),anchor='ma')
d=ImageDraw.Draw(im); txt(d,(W-44,W-44),'YUNSIBORG',ORB(26),fill=SIL,anchor='rd')
im.save(OUT+'표지_B_간판벽.jpg',quality=93)

# C — 갑쭈새를 배경 가득, 사람 왼쪽, 제목 오른쪽 위
im=ImageOps.fit(food,(W,W),Image.LANCZOS).filter(ImageFilter.GaussianBlur(5))
im=ImageEnhance.Brightness(im).enhance(0.62); im=vignette(im,0.6); im=darken(im,grad(W,(0.6,0.45),(0.4,0.8)))
im=place_person(im,person(1170).transpose(Image.FLIP_LEFT_RIGHT),-260)
d=ImageDraw.Draw(im)
txt(d,(W-50,70),'곡성휴게소',F('Black',132),anchor='ra',stroke=3,sc=(10,10,14))
txt(d,(W-50,222),'갑쭈새',F('Black',150),fill=GOLD,anchor='ra',stroke=3,sc=(10,10,14))
txt(d,(W-54,392),'갑오징어 · 쭈꾸미 · 새우',F('SemiBold',34),anchor='ra',stroke=2,sc=(0,0,0))
circle_photo(im,don,W-190,720,130)
txt(d,(W-190,872),'돈가스제육반반',F('Bold',28),anchor='ma',stroke=2,sc=(0,0,0))
txt(d,(W-44,W-44),'YUNSIBORG',ORB(26),fill=SIL,anchor='rd')
im.save(OUT+'표지_C_갑쭈새.jpg',quality=93)

sheet=Image.new('RGB',(1640,560),(240,238,234)); 
for i,f in enumerate(['표지_A_코너앞','표지_B_간판벽','표지_C_갑쭈새']):
    t=Image.open(OUT+f+'.jpg').resize((520,520)); sheet.paste(t,(20+i*540,20))
sheet.save(OUT+'표지_비교.jpg',quality=88)

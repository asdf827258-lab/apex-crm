from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
import random, math
D='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/logo2/fonts/ttf/'
FONT={'윤':'bhs_114','보':'bhs_118','그':'bhs_118','시':'bhs_119'}
def kf(c,s): return ImageFont.truetype(D+FONT[c]+'.ttf',s)
def orb(s,w='900'): return ImageFont.truetype(D+'orbitron_'+w+'.ttf',s)
S=1024; RED=(196,22,34); DEEP=(150,12,22)
random.seed(7)
def grain(mask,amount=0.10,blob=3):
    """인주 도장처럼 — 군데군데 잉크가 덜 묻은 자리"""
    w,h=mask.size; n=Image.new('L',(w//blob,h//blob))
    n.putdata([255 if random.random()>amount else random.randint(0,140) for _ in range(n.width*n.height)])
    n=n.resize((w,h),Image.BILINEAR).filter(ImageFilter.GaussianBlur(1.2))
    return ImageChops.multiply(mask,n)
def rough(mask,r=2.2):
    m=mask.filter(ImageFilter.GaussianBlur(r)); return m.point(lambda v:255 if v>128 else 0)
def circuit(d,pts,col,w=10,dot=16):
    d.line(pts,fill=col,width=w,joint='curve')
    x,y=pts[-1]; d.ellipse((x-dot,y-dot,x+dot,y+dot),outline=col,width=w)
def chars2x2(d,box,col,size):
    x0,y0,x1,y1=box; cw=(x1-x0)/2; ch=(y1-y0)/2
    # 윤시 / 보그 — 위 줄부터 가로로 읽는다
    for c,(cx,cy) in zip('윤시보그',[(0,0),(1,0),(0,1),(1,1)]):
        f=kf(c,size); bb=d.textbbox((0,0),c,font=f)
        tx=x0+cx*cw+(cw-(bb[2]-bb[0]))/2-bb[0]; ty=y0+cy*ch+(ch-(bb[3]-bb[1]))/2-bb[1]
        d.text((tx,ty),c,font=f,fill=col)
def colorize(mask,col):
    im=Image.new('RGBA',mask.size,col+(0,)); im.putalpha(mask); return im

# ── A. 사각 직인 · 백문(글자가 하얗게 빠짐) + 회로
m=Image.new('L',(S,S),0); d=ImageDraw.Draw(m)
d.rounded_rectangle((60,60,S-60,S-60),radius=70,fill=255)
k=Image.new('L',(S,S),0); kd=ImageDraw.Draw(k)
kd.rounded_rectangle((105,105,S-105,S-105),radius=44,outline=255,width=10)
chars2x2(kd,(150,135,S-150,S-215),255,330)
for pts in [[(150,S-150),(260,S-150),(300,S-190)],[(S-150,150),(S-260,150),(S-300,190)],
            ]:
    circuit(kd,pts,255,8,12)
kd.line((190,S-205,S-190,S-205),fill=255,width=6)
kd.text((S/2,S-160),'YUNSIBORG',font=orb(42),fill=255,anchor='mm')
m=ImageChops.subtract(m,k); m=rough(grain(m,0.07,4),1.6)
A=colorize(m,RED); A.save('A_사각직인_회로.png')

# ── B. 원형 직인 · 주문(글자가 붉게) + 바깥 영문 고리 + 회로 고리
m=Image.new('L',(S,S),0); d=ImageDraw.Draw(m)
c=S/2
d.ellipse((50,50,S-50,S-50),outline=255,width=26)
d.ellipse((205,205,S-205,S-205),outline=255,width=12)
txt='  YUNSIBORG  ·  CYBORG LIFE LOG  ·  SINCE 2026  ·'
f=orb(52,'700'); R=(S-50-50)/2-90
L=sum(d.textlength(ch,font=f) for ch in txt); ang=-90-(L/R)*180/math.pi/2
for ch in txt:
    w=d.textlength(ch,font=f); a=ang+(w/2/R)*180/math.pi
    g=Image.new('L',(80,80),0); ImageDraw.Draw(g).text((40,40),ch,font=f,fill=255,anchor='mm')
    g=g.rotate(-a-90,resample=Image.BICUBIC)
    x=c+R*math.cos(math.radians(a)); y=c+R*math.sin(math.radians(a)); m.paste(255,(int(x-40),int(y-40)),g)
    ang+=w/R*180/math.pi
for i in range(24):   # 회로 고리 — 마디 점
    a=math.radians(i*15); r1=(S-410)/2+6
    x=c+r1*math.cos(a); y=c+r1*math.sin(a)
    if i%3==0: d.ellipse((x-9,y-9,x+9,y+9),fill=255)
chars2x2(d,(270,262,S-270,S-262),255,250)
m=rough(grain(m,0.08,4),1.4)
B=colorize(m,RED); B.save('B_원형직인_사이보그고리.png')

# ── C. 블랙 메탈 판 + 붉은 직인 + 은빛 회로 (사진 위 워터마크에 제일 또렷)
C=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(C)
plate=Image.new('RGBA',(S,S),(0,0,0,0)); pd=ImageDraw.Draw(plate)
for i in range(40):  # 금속 그라데이션 테두리
    v=int(70+120*abs(math.sin(i/40*math.pi)))
    pd.rounded_rectangle((40+i/2,40+i/2,S-40-i/2,S-40-i/2),radius=110,outline=(v,v,v+6,255),width=2)
pd.rounded_rectangle((62,62,S-62,S-62),radius=92,fill=(18,18,22,255))
for y in range(62,S-62,6): pd.line((70,y,S-70,y),fill=(26,26,31,255),width=1)   # 헤어라인
C.alpha_composite(plate)
SIL=(196,200,210,255)
for pts in [[(120,300),(200,300),(240,260),(300,260)],[(120,720),(220,720),(260,760),(300,760)],
            [(S-120,300),(S-200,300),(S-240,260),(S-300,260)],[(S-120,720),(S-220,720),(S-260,760),(S-300,760)],
            [(S/2,120),(S/2,200)],[(S/2,S-120),(S/2,S-170)]]:
    d.line(pts,fill=SIL,width=6); x,y=pts[0]; d.ellipse((x-11,y-11,x+11,y+11),outline=SIL,width=5)
sm=Image.new('L',(S,S),0); sd=ImageDraw.Draw(sm)
sd.rounded_rectangle((300,220,S-300,S-220),radius=36,fill=255)
k=Image.new('L',(S,S),0); kd=ImageDraw.Draw(k)
kd.rounded_rectangle((322,242,S-322,S-242),radius=24,outline=255,width=7)
chars2x2(kd,(335,262,S-335,S-262),255,205)
sm=rough(grain(ImageChops.subtract(sm,k),0.06,3),1.1)
C.alpha_composite(colorize(sm,(214,28,40)))
d=ImageDraw.Draw(C); d.text((S/2,S-108),'YUNSIBORG',font=orb(44),fill=SIL,anchor='mm')
C.save('C_메탈판_직인.png')

# 비교 — 흰 바탕 · 사진 위 · 작게(실제 워터마크 118px)
food=Image.open('/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/nm/사진/10_뼈구이_앞접시.jpg').convert('RGBA').resize((540,405))
sheet=Image.new('RGB',(1680,1060),(245,243,240)); sd=ImageDraw.Draw(sheet)
F=ImageFont.truetype('/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/sb/fonts/package/dist/public/static/Pretendard-Bold.otf',30)
for i,(nm,lg) in enumerate([('A 사각 직인 · 회로',A),('B 원형 직인 · 사이보그 고리',B),('C 메탈 판 · 직인',C)]):
    x=20+i*555; t=lg.resize((440,440),Image.LANCZOS); sheet.paste(t,(x+50,60),t)
    sd.text((x+20,14),nm,font=F,fill=(30,30,30))
    f=food.copy(); s=lg.resize((118,118),Image.LANCZOS); f.alpha_composite(s,(540-118-16,405-118-16))
    sheet.paste(f.convert('RGB'),(x,560)); sd.text((x,975),'사진 위 실제 크기',font=F,fill=(90,90,90))
sheet.save('비교.jpg',quality=90)

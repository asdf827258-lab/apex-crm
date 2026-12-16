import numpy as np, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
exec(open('mk.py',encoding='utf-8').read().split('# ── A.')[0])
S=1024; SS=2   # 두 배로 그려 줄여서 매끈하게
W=S*SS
def L(): return Image.new('L',(W,W),0)
def rgba(arr): return Image.fromarray(arr.clip(0,255).astype(np.uint8),'RGB').convert('RGBA')
def chrome(seed, polish):
    """은빛 강철 — 가는 솔결 + 크롬 반사띠(위 밝게 · 가운데 어두운 수평선 · 아래 다시 밝게)"""
    rng=np.random.default_rng(seed); y=np.linspace(0,1,W)[:,None]; x=np.linspace(0,1,W)[None,:]
    n=rng.normal(0,1,(W,W//24)).astype(np.float32)
    streak=np.array(Image.fromarray(((n*40)+128).clip(0,255).astype(np.uint8)).resize((W,W),Image.BICUBIC),np.float32)-128
    band=(0.86+0.20*np.exp(-((y-0.16)**2)/0.004)          # 위쪽 날카로운 반사
          -0.30*np.exp(-((y-0.52)**2)/0.010)*polish        # 가운데 수평 어둠(크롬 수평선)
          +0.12*np.exp(-((y-0.80)**2)/0.02)
          +0.10*np.exp(-(((x-y*0.6)-0.18)**2)/0.002)*polish) # 비스듬한 번쩍
    v=210*band+streak*0.40
    return rgba(np.stack([v*0.985,v*1.0,v*1.035],-1))
def shape_mask(kind,inset=0):
    m=L(); d=ImageDraw.Draw(m); a=(40+inset)*SS; b=W-a
    if kind=='round': d.rounded_rectangle((a,a,b,b),radius=(110-inset*0.7)*SS,fill=255)
    else:
        c=(150-inset*0.6)*SS
        d.polygon([(a+c,a),(b-c,a),(b,a+c),(b,b-c),(b-c,b),(a+c,b),(a,b-c),(a,a+c)],fill=255)
    return m
def bevel(kind,seed,polish,width=30):
    outer=shape_mask(kind); inner=shape_mask(kind,width)
    face=chrome(seed,polish); rim=chrome(seed+9,polish*1.4).transpose(Image.FLIP_TOP_BOTTOM)  # 테두리는 빛을 거꾸로 받는다
    ring=ImageChops.subtract(outer,inner)
    # 테두리 위·왼 하이라이트, 아래·오른 그늘
    g=np.linspace(1,0,W)[:,None]*0.6+np.linspace(1,0,W)[None,:]*0.4
    hl=Image.fromarray((np.array(ring)*g*0.55).astype(np.uint8)); sh=Image.fromarray((np.array(ring)*(1-g)*0.65).astype(np.uint8))
    out=Image.new('RGBA',(W,W),(0,0,0,0)); out.paste(face,(0,0),inner); out.paste(rim,(0,0),ring)
    out.alpha_composite(Image.merge('RGBA',(L().point(lambda v:255),)*3+(hl,)))
    out.alpha_composite(Image.merge('RGBA',(L().point(lambda v:8),)*3+(sh,)))
    # 안쪽 홈선 두 줄(파임 + 빛 턱)
    e=ImageChops.subtract(shape_mask(kind,width-2),shape_mask(kind,width+3))
    out.alpha_composite(Image.merge('RGBA',(L().point(lambda v:30),L().point(lambda v:33),L().point(lambda v:40),e)))
    e2=ImageChops.subtract(shape_mask(kind,width+3),shape_mask(kind,width+6))
    out.alpha_composite(Image.merge('RGBA',(L().point(lambda v:250),)*3+(e2.point(lambda v:v*0.7),)))
    # 바깥 그림자 한 겹(판이 떠 보이게)
    shadow=outer.filter(ImageFilter.GaussianBlur(10*SS)).point(lambda v:v*0.35)
    base=Image.new('RGBA',(W,W),(0,0,0,0)); base.paste((10,12,16,255),(6*SS,10*SS),shadow); base.alpha_composite(out)
    return base
def recess(im,box,r,depth=10):
    """판을 파내고 그 안에 붉은 법랑 직인을 앉힌다 — 안쪽 그늘이 깊이를 만든다"""
    x0,y0,x1,y1=[v*SS for v in box]; m=L(); ImageDraw.Draw(m).rounded_rectangle((x0,y0,x1,y1),radius=r*SS,fill=255)
    # 파낸 테두리(어두운 둘레)
    halo=L(); ImageDraw.Draw(halo).rounded_rectangle((x0-14*SS,y0-14*SS,x1+14*SS,y1+14*SS),radius=(r+14)*SS,fill=255)
    im.alpha_composite(Image.merge('RGBA',(L().point(lambda v:40),L().point(lambda v:44),L().point(lambda v:52),ImageChops.subtract(halo,m).point(lambda v:v*0.55))))
    hlr=L(); ImageDraw.Draw(hlr).rounded_rectangle((x0-14*SS,y0-14*SS,x1+14*SS,y1+14*SS),radius=(r+14)*SS,outline=255,width=3*SS)
    im.alpha_composite(Image.merge('RGBA',(L().point(lambda v:250),)*3+(hlr.point(lambda v:v*0.8),)))
    # 붉은 법랑 — 위가 밝고 아래가 깊은 붉음, 위쪽에 유리 같은 반사
    y=np.linspace(0,1,W)[:,None]*np.ones((1,W))
    yy=np.clip((y-y0/W)/((y1-y0)/W),0,1)
    red=np.stack([200-40*yy,28-10*yy,40-14*yy],-1); enamel=rgba(red)
    im.paste(enamel,(0,0),m)
    inner=m.filter(ImageFilter.GaussianBlur(depth*SS)); edge=ImageChops.subtract(m,inner)   # 안쪽 그늘
    im.alpha_composite(Image.merge('RGBA',(L(),)*3+(edge.point(lambda v:v*0.9),)))
    gl=L(); ImageDraw.Draw(gl).rounded_rectangle((x0+12*SS,y0+10*SS,x1-12*SS,y0+(y1-y0)*0.42),radius=(r-6)*SS,fill=255)
    gl=ImageChops.multiply(gl,Image.fromarray((np.clip(1-(y-y0/W)/((y1-y0)/W*0.42),0,1)*70).astype(np.uint8)))
    im.alpha_composite(Image.merge('RGBA',(L().point(lambda v:255),)*3+(gl,)))
    # 글자 — 은빛 상감(가운데 밝고 테두리 어둠)
    k=L(); kd=ImageDraw.Draw(k)
    kd.rounded_rectangle((x0+20*SS,y0+20*SS,x1-20*SS,y1-20*SS),radius=(r-12)*SS,outline=255,width=5*SS)
    chars2x2(kd,(x0+32*SS,y0+38*SS,x1-32*SS,y1-38*SS),255,int((x1-x0)*0.47))
    im.alpha_composite(Image.merge('RGBA',(L().point(lambda v:60),L().point(lambda v:8),L().point(lambda v:12),k.filter(ImageFilter.GaussianBlur(3*SS)).point(lambda v:min(255,v*1.2)))),(2*SS,3*SS))
    yy2=np.clip((np.linspace(0,1,W)[:,None]*np.ones((1,W))-y0/W)/((y1-y0)/W),0,1)
    v=255-38*yy2+14*np.exp(-((yy2-0.55)**2)/0.004)   # 밝은 은 — 위 흰빛, 아래 은회색, 가운데 반사 한 줄
    im.paste(rgba(np.stack([v*0.99,v*1.0,v*1.02],-1)),(0,0),k)
    return im
def torx(im,x,y,r=20):
    x*=SS;y*=SS;r*=SS; d=ImageDraw.Draw(im)
    for i in range(r,0,-1):
        v=int(110+140*(1-i/r)**0.7); d.ellipse((x-i,y-i,x+i,y+i),fill=(v,v+2,v+7,255))
    d.ellipse((x-r,y-r,x+r,y+r),outline=(38,40,46,255),width=3*SS)
    pts=[(x+math.cos(math.radians(a))*r*(0.55 if k%2==0 else 0.3),y+math.sin(math.radians(a))*r*(0.55 if k%2==0 else 0.3)) for k,a in enumerate(range(0,360,30))]
    d.polygon(pts,fill=(42,44,52,255))
def groove(im,pts,w=5):
    d=ImageDraw.Draw(im); P=[(x*SS,y*SS) for x,y in pts]
    d.line([(x+2*SS,y+2*SS) for x,y in P],fill=(250,251,255,190),width=w*SS)
    d.line(P,fill=(55,59,70,255),width=w*SS)
def engrave_txt(im,txt,cx,cy,size,font=None):
    d=ImageDraw.Draw(im); f=font or orb(size*SS)
    d.text((cx*SS+2*SS,cy*SS+2*SS),txt,font=f,fill=(250,251,255,200),anchor='mm'); d.text((cx*SS,cy*SS),txt,font=f,fill=(50,54,64,255),anchor='mm')
def visor(im,y,h=46):
    """로보캅 눈가리개 — 검은 홈 안에 붉게 빛나는 한 줄"""
    x0,x1=200*SS,(S-200)*SS; y0,y1=y*SS,(y+h)*SS; d=ImageDraw.Draw(im)
    d.rounded_rectangle((x0,y0,x1,y1),radius=h//2*SS,fill=(14,15,19,255)); d.rounded_rectangle((x0,y0,x1,y1),radius=h//2*SS,outline=(245,247,252,170),width=2*SS)
    glow=L(); ImageDraw.Draw(glow).rounded_rectangle((x0+22*SS,y0+h*0.38*SS,x1-22*SS,y0+h*0.62*SS),radius=6*SS,fill=255)
    im.alpha_composite(Image.merge('RGBA',(L().point(lambda v:255),L().point(lambda v:40),L().point(lambda v:50),glow.filter(ImageFilter.GaussianBlur(9*SS)))))
    im.alpha_composite(Image.merge('RGBA',(L().point(lambda v:255),L().point(lambda v:150),L().point(lambda v:150),glow)))
def glint(im,x,y,s=60):
    g=L(); d=ImageDraw.Draw(g); x*=SS;y*=SS;s*=SS
    d.polygon([(x-s,y),(x,y-s*0.08),(x+s,y),(x,y+s*0.08)],fill=255); d.polygon([(x,y-s*0.7),(x+s*0.06,y),(x,y+s*0.7),(x-s*0.06,y)],fill=255)
    im.alpha_composite(Image.merge('RGBA',(L().point(lambda v:255),)*3+(g.filter(ImageFilter.GaussianBlur(2*SS)),)))
def fin(im,name):
    im=im.resize((S,S),Image.LANCZOS); im.save(name); return im

# 1. 크롬 엠블럼 — 둥근 판 · 파낸 붉은 법랑 · 은 상감 글자
a=bevel('round',11,1.0)
for p in [[(120,300),(200,300),(240,262),(290,262)],[(120,724),(200,724),(240,762),(290,762)],[(S-120,300),(S-200,300),(S-240,262),(S-290,262)],[(S-120,724),(S-200,724),(S-240,762),(S-290,762)]]: groove(a,p)
for x,y in [(118,118),(S-118,118),(118,S-118),(S-118,S-118)]: torx(a,x,y)
recess(a,(305,215,S-305,S-235),30); engrave_txt(a,'YUNSIBORG',S/2,S-118,44); glint(a,250,190)
A=fin(a,'T1_크롬엠블럼.png')
# 2. 바이저 — 위 직인 · 아래 붉게 빛나는 로보캅 눈가리개
b=bevel('round',12,1.0)
for x,y in [(118,118),(S-118,118),(118,S-118),(S-118,S-118)]: torx(b,x,y)
recess(b,(318,150,S-318,S-330),28); visor(b,S-262,52); engrave_txt(b,'YUNSIBORG',S/2,S-130,40); glint(b,260,170)
B=fin(b,'T2_바이저.png')
# 3. 각진 장갑판 — 모서리 깎은 팔각 · 판 이음선 · 일련번호
c=bevel('oct',13,1.1)
for p in [[(110,S/2),(250,S/2)],[(S-110,S/2),(S-250,S/2)],[(S/2,92),(S/2,170)]]: groove(c,p,4)
for x,y in [(200,140),(S-200,140),(200,S-140),(S-200,S-140)]: torx(c,x,y,18)
recess(c,(300,215,S-300,S-235),24); engrave_txt(c,'YSB-01 / YUNSIBORG',S/2,S-118,34); glint(c,780,230)
C=fin(c,'T3_각진장갑판.png')

food=Image.open('/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/nm/사진/10_뼈구이_앞접시.jpg').convert('RGBA').resize((540,405))
sheet=Image.new('RGB',(1680,1060),(245,243,240)); sd=ImageDraw.Draw(sheet)
F=ImageFont.truetype('/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/sb/fonts/package/dist/public/static/Pretendard-Bold.otf',30)
for i,(nm,lg) in enumerate([('1 크롬 엠블럼',A),('2 로보캅 바이저',B),('3 각진 장갑판',C)]):
    x=20+i*555; t=lg.resize((440,440),Image.LANCZOS); sheet.paste(t,(x+50,60),t); sd.text((x+20,14),nm,font=F,fill=(30,30,30))
    f=food.copy(); s=lg.resize((150,150),Image.LANCZOS); f.alpha_composite(s,(540-150-14,405-150-14))
    sheet.paste(f.convert('RGB'),(x,560)); sd.text((x,975),'사진 위 실제 크기',font=F,fill=(90,90,90))
sheet.save('비교_은빛.jpg',quality=90)

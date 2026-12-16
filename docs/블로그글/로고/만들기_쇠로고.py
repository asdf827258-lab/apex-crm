import numpy as np, math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
exec(open('mk.py',encoding='utf-8').read().split('# ── A.')[0])   # 글꼴·grain·rough·chars2x2·colorize 재사용
S=1024
def brushed(base,tint,seed):
    """솔질한 쇠 — 가로 결 + 위에서 비추는 빛"""
    rng=np.random.default_rng(seed)
    n=rng.normal(0,1,(S,S)).astype(np.float32)
    n=np.array(Image.fromarray(((n*30)+128).clip(0,255).astype(np.uint8)).filter(ImageFilter.BoxBlur(0)).resize((S,S)),np.float32)
    streak=np.array(Image.fromarray(n.astype(np.uint8)).resize((S//64,S),Image.BILINEAR).resize((S,S),Image.BICUBIC),np.float32)
    y=np.linspace(0,1,S)[:,None]; x=np.linspace(0,1,S)[None,:]
    light=0.78+0.32*np.exp(-((y-0.22)**2)/0.03)-0.18*y+0.06*np.sin(x*math.pi)   # 위쪽 반사띠
    v=(base*light+ (streak-128)*0.9)
    rgb=np.stack([v*tint[0],v*tint[1],v*tint[2]],-1).clip(0,255).astype(np.uint8)
    return Image.fromarray(rgb,'RGB').convert('RGBA')
def bevel_plate(base,tint,seed,rad=110):
    m=Image.new('L',(S,S),0); ImageDraw.Draw(m).rounded_rectangle((40,40,S-40,S-40),radius=rad,fill=255)
    tex=brushed(base,tint,seed)
    # 테두리 경사 — 위·왼 밝게, 아래·오른 어둡게
    hi=Image.new('L',(S,S),0); ImageDraw.Draw(hi).rounded_rectangle((40,40,S-40,S-40),radius=rad,outline=255,width=22)
    sh=hi.copy()
    g=np.linspace(1,0,S)[:,None]*np.ones((1,S)); gx=np.linspace(1,0,S)[None,:]*np.ones((S,1))
    up=(g*0.6+gx*0.4); hiA=Image.fromarray((np.array(hi)*up).astype(np.uint8)); shA=Image.fromarray((np.array(sh)*(1-up)).astype(np.uint8))
    tex.alpha_composite(Image.merge('RGBA',(Image.new('L',(S,S),255),)*3+(hiA.point(lambda v:v*0.85),)))
    tex.alpha_composite(Image.merge('RGBA',(Image.new('L',(S,S),10),)*3+(shA.point(lambda v:v*0.8),)))
    d=ImageDraw.Draw(tex)
    d.rounded_rectangle((63,63,S-63,S-63),radius=rad-22,outline=(40,44,52,255),width=3)   # 안쪽 홈선
    d.rounded_rectangle((66,66,S-66,S-66),radius=rad-25,outline=(235,238,244,160),width=2)
    out=Image.new('RGBA',(S,S),(0,0,0,0)); out.paste(tex,(0,0),m); return out
def screw(im,x,y,r=22):
    d=ImageDraw.Draw(im)
    for i in range(r,0,-1):
        v=int(90+150*(1-i/r)); d.ellipse((x-i,y-i,x+i,y+i),fill=(v,v+2,v+8,255))
    d.ellipse((x-r,y-r,x+r,y+r),outline=(40,42,48,255),width=3)
    d.line((x-r*0.6,y-r*0.6,x+r*0.6,y+r*0.6),fill=(45,47,54,255),width=5)
    d.line((x-r*0.6,y+r*0.6,x+r*0.6,y-r*0.6),fill=(45,47,54,255),width=5)
def engrave(im,pts,w=6):
    d=ImageDraw.Draw(im)
    d.line([(x+2,y+2) for x,y in pts],fill=(245,247,252,200),width=w)  # 빛 받은 아래쪽 턱
    d.line(pts,fill=(52,56,66,255),width=w)                              # 파인 홈
    x,y=pts[0]; d.ellipse((x-12,y-12,x+12,y+12),outline=(52,56,66,255),width=5)
def seal(im,box,col):
    x0,y0,x1,y1=box; sm=Image.new('L',(S,S),0); ImageDraw.Draw(sm).rounded_rectangle(box,radius=34,fill=255)
    k=Image.new('L',(S,S),0); kd=ImageDraw.Draw(k)
    kd.rounded_rectangle((x0+22,y0+22,x1-22,y1-22),radius=22,outline=255,width=7)
    chars2x2(kd,(x0+35,y0+42,x1-35,y1-42),255,int((x1-x0)*0.48))
    sm=rough(grain(ImageChops.subtract(sm,k),0.06,3),1.1)
    sh=sm.filter(ImageFilter.GaussianBlur(6)); im.alpha_composite(Image.merge('RGBA',(Image.new('L',(S,S),0),)*3+(sh.point(lambda v:v*0.35),)),(4,6))
    im.alpha_composite(colorize(sm,col))
    full=Image.new('L',(S,S),0); ImageDraw.Draw(full).rounded_rectangle(box,radius=34,fill=255)
    im.alpha_composite(colorize(ImageChops.multiply(k,full),(246,244,240)))   # 글자는 흰 인주 자국
def stamp_text(im,txt,y,size=46):
    d=ImageDraw.Draw(im); f=orb(size)
    d.text((S/2+2,y+2),txt,font=f,fill=(245,247,252,210),anchor='mm'); d.text((S/2,y),txt,font=f,fill=(48,52,62,255),anchor='mm')

CIRC=[[(120,300),(200,300),(240,260),(300,260)],[(120,720),(220,720),(260,760),(300,760)],
      [(S-120,300),(S-200,300),(S-240,260),(S-300,260)],[(S-120,720),(S-220,720),(S-260,760),(S-300,760)]]
def make(name,base,tint,seed,red):
    im=bevel_plate(base,tint,seed)
    for p in CIRC: engrave(im,p)
    for x,y in [(115,115),(S-115,115),(115,S-115),(S-115,S-115)]: screw(im,x,y)
    seal(im,(300,220,S-300,S-220),red)
    stamp_text(im,'YUNSIBORG',S-112)
    im.save(name); return im
A=make('S1_은빛강철.png',200,(1.0,1.01,1.04),1,(200,24,36))
B=make('S2_로보캅_청회색티타늄.png',176,(0.92,0.98,1.08),2,(205,26,38))
C=make('S3_건메탈_크롬.png',150,(0.97,0.98,1.0),3,(214,30,42))
food=Image.open('/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/nm/사진/10_뼈구이_앞접시.jpg').convert('RGBA').resize((540,405))
sheet=Image.new('RGB',(1680,1060),(245,243,240)); sd=ImageDraw.Draw(sheet)
F=ImageFont.truetype('/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/sb/fonts/package/dist/public/static/Pretendard-Bold.otf',30)
for i,(nm,lg) in enumerate([('1 은빛 강철',A),('2 로보캅 청회색 티타늄',B),('3 건메탈 크롬',C)]):
    x=20+i*555; t=lg.resize((440,440),Image.LANCZOS); sheet.paste(t,(x+50,60),t); sd.text((x+20,14),nm,font=F,fill=(30,30,30))
    f=food.copy(); s=lg.resize((150,150),Image.LANCZOS); f.alpha_composite(s,(540-150-14,405-150-14))
    sheet.paste(f.convert('RGB'),(x,560)); sd.text((x,975),'사진 위 실제 크기',font=F,fill=(90,90,90))
sheet.save('비교_쇠.jpg',quality=90)

from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/sb/'
FD=S+'fonts/package/dist/public/static/'
F=lambda w,s: ImageFont.truetype(FD+f'Pretendard-{w}.otf',s)
GOLD=(240,205,130); GOLD2=(200,155,75); INK=(16,13,10)
def ctext(d,t,cx,y,f,fill,**k):
    w=d.textlength(t,font=f); d.text((cx-w/2,y),t,font=f,fill=fill,**k)
def arc_text(im,t,cx,cy,r,f,fill,start,step,flip=False):
    acc=0
    for ch in t:
        a=math.radians(start+acc); acc+=step*(0.5 if ch==' ' else 1)
        g=Image.new('RGBA',(80,80),(0,0,0,0)); ImageDraw.Draw(g).text((40,40),ch,font=f,fill=fill,anchor='mm')
        rot=-math.degrees(a)-90 if not flip else -math.degrees(a)+90
        g=g.rotate(rot,resample=Image.BICUBIC)
        x=cx+r*math.cos(a); y=cy+r*math.sin(a); im.alpha_composite(g,(int(x-40),int(y-40)))
# A 원형 엠블럼
def logoA():
    im=Image.new('RGBA',(600,600),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.ellipse((20,20,580,580),fill=INK+(235,),outline=GOLD,width=10)
    d.ellipse((62,62,538,538),outline=GOLD2,width=3)
    arc_text(im,'YUNSIBORG',300,300,236,F('Bold',42),GOLD,-90-58,14.5)
    arc_text(im,'하루를 쌓는 기록',300,300,234,F('Bold',36),GOLD,90+40,-12,flip=True)
    d=ImageDraw.Draw(im)
    ctext(d,'윤시보그',300,238,F('Black',100),(255,255,255))
    d.line((190,368,410,368),fill=GOLD,width=4)
    for x in (86,514): d.regular_polygon((x,300,10),4,fill=GOLD)
    return im
# B 가로 글자형
def logoB():
    im=Image.new('RGBA',(900,300),(0,0,0,0)); d=ImageDraw.Draw(im)
    f=F('Black',150); t='윤시보그'
    sh=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(sh).text((60,30),t,font=f,fill=(0,0,0,200))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)))
    d=ImageDraw.Draw(im); d.text((60,30),t,font=f,fill=(255,255,255))
    w=d.textlength(t,font=f)
    d.rectangle((60,212,60+w,218),fill=GOLD)
    d.text((60,232),'YUNSIBORG · 하루를 쌓는 기록',font=F('Bold',40),fill=GOLD,stroke_width=2,stroke_fill=(0,0,0,160))
    d.ellipse((60+w+14,176,60+w+40,202),fill=GOLD)
    return im.crop((30,0,int(60+w+70),300))
# C 낙관(도장)형
def logoC():
    im=Image.new('RGBA',(600,600),(0,0,0,0)); d=ImageDraw.Draw(im)
    RED=(178,34,34,240)
    d.rounded_rectangle((30,30,570,570),radius=48,fill=RED)
    d.rounded_rectangle((62,62,538,538),radius=30,outline=(255,240,225),width=8)
    f=F('Black',210)
    for ch,(x,y) in zip('윤시보그',[(185,190),(415,190),(185,410),(415,410)]):
        d.text((x,y),ch,font=f,fill=(255,244,232),anchor='mm')
    return im
for n,fn in zip('ABC',[logoA,logoB,logoC]): fn().save(S+f'logo/logo_{n}.png')

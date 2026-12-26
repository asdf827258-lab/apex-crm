from PIL import Image, ImageOps, ImageDraw, ImageFont, ImageFilter, ImageChops, ImageEnhance
import numpy as np
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/'
FD=S+'scratchpad/sb/fonts/package/dist/public/static/'
F=lambda w,s: ImageFont.truetype(FD+f'Pretendard-{w}.otf',s)
GOLD=(246,208,128); GOLD2=(190,140,60); INK=(12,9,7)
# 1) 사장님 오린 것 + 컵 글자 지우기
cut=Image.open(S+'scratchpad/sb/me20_soju.png')
# 아래 풀잎 빼기: y 850 위까지만, 아래로 흐리게
cut=cut.crop((0,60,760,880))
al=cut.split()[3]; fade=Image.new('L',cut.size,255); fd=ImageDraw.Draw(fade)
for i in range(90): fd.line((0,cut.height-90+i,cut.width,cut.height-90+i),fill=int(255*(1-i/89)))
cut.putalpha(ImageChops.multiply(al,fade))
ME=cut
ph=ImageOps.exif_transpose(Image.open(S+'images/24.jpg')).convert('RGB')
def cover(im,w,h,cy=0.5):
    r=max(w/im.width,h/im.height); im=im.resize((int(im.width*r)+1,int(im.height*r)+1),Image.LANCZOS)
    x=(im.width-w)//2; y=int((im.height-h)*cy); return im.crop((x,y,x+w,y+h))
def gold_text(im,t,f,x,y,glow=True):
    W,H=im.size; m=Image.new('L',(W,H)); ImageDraw.Draw(m).text((x,y),t,font=f,fill=255)
    bb=m.getbbox(); h=bb[3]-bb[1]
    g=Image.new('RGB',(1,h))
    for i in range(h):
        s=i/max(1,h-1)
        c=[int(255*(1-s/0.4)+GOLD[k]*(s/0.4)) if s<0.4 else int(GOLD[k]*(1-(s-0.4)/0.6)+GOLD2[k]*((s-0.4)/0.6)) for k in range(3)]
        g.putpixel((0,i),tuple(c))
    full=Image.new('RGB',(W,H)); full.paste(g.resize((W,h)),(0,bb[1]))
    if glow:
        gl=Image.new('RGBA',(W,H),GOLD+(0,)); gl.putalpha(m.filter(ImageFilter.GaussianBlur(22)).point(lambda v:int(v*0.55)))
        im.alpha_composite(gl)
    sh=Image.new('RGBA',(W,H),(0,0,0,0)); sh.putalpha(m.filter(ImageFilter.GaussianBlur(6)).point(lambda v:int(v*0.8)))
    im.alpha_composite(sh,(4,6))
    im.paste(full,(0,0),m)
def pill(d,x,y,t,f,h=62):
    w=d.textlength(t,font=f)+56
    d.rounded_rectangle((x,y,x+w,y+h),radius=h//2,fill=INK+(220,),outline=GOLD,width=3)
    d.text((x+28,y+h/2),t,font=f,fill=(255,255,255),anchor='lm'); return w
def pin(d,px,cy,c=GOLD):
    d.ellipse((px-15,cy-20,px+15,cy+10),fill=c); d.polygon([(px-13,cy+2),(px+13,cy+2),(px,cy+26)],fill=c); d.ellipse((px-6,cy-11,px+6,cy+1),fill=INK)
LOGO=Image.open(S+'scratchpad/sb/logo/logo_C.png')
def build(W,H,out):
    im=Image.new('RGBA',(W,H),INK+(255,))
    # 은은한 바탕: 대방어 사진 흐리게
    bg=cover(ph,W,H,0.5).filter(ImageFilter.GaussianBlur(24)).convert('RGBA'); bg.alpha_composite(Image.new('RGBA',(W,H),INK+(215,))); im=bg
    # 대방어 한 판 — 오른쪽 아래, 가장자리 부드럽게
    P=int(H*0.80) if W>H else int(H*0.70)
    sq=ph.crop((0,330,1500,1830)).resize((P,P),Image.LANCZOS)
    m=Image.new('L',(P,P)); ImageDraw.Draw(m).ellipse((P*0.04,P*0.04,P*0.96,P*0.96),fill=255); m=m.filter(ImageFilter.GaussianBlur(P*0.035))
    px=W-P+int(P*0.06); py=H-P+int(P*0.10)
    gl=Image.new('RGBA',(W,H),GOLD+(0,)); g2=Image.new('L',(W,H)); g2.paste(m,(px,py)); gl.putalpha(g2.filter(ImageFilter.GaussianBlur(30)).point(lambda v:int(v*0.35)))
    im.alpha_composite(gl); im.paste(sq,(px,py),m)
    # 사장님
    s=(H*(0.80 if W>H else 0.70))/ME.height; me=ME.resize((int(ME.width*s),int(ME.height*s)),Image.LANCZOS)
    mx=-int(me.width*0.04) if W>H else -int(me.width*0.16)
    rim=Image.new('RGBA',me.size,GOLD+(0,)); rim.putalpha(me.split()[3].filter(ImageFilter.GaussianBlur(10)).point(lambda v:int(v*0.35)))
    im.alpha_composite(rim,(mx,H-me.height)); im.alpha_composite(me,(mx,H-me.height))
    # 소주병 — 사장님과 대방어 사이
    import sys; sys.path.insert(0,S+'scratchpad/sb'); from bottle import soju_bottle
    bh=int(H*(0.36 if W>H else 0.34)); bwid=int(bh*0.316)
    bt=soju_bottle(bwid,bh); bx=int(W*0.395) if W>H else int(W*0.385); by=H-bh-int(H*0.03)
    shd=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(shd).ellipse((bx-10,by+bh-24,bx+bwid+30,by+bh+14),fill=(0,0,0,170))
    im.alpha_composite(shd.filter(ImageFilter.GaussianBlur(10)))
    gl2=Image.new('RGBA',(W,H),(0,0,0,0)); m2=Image.new('L',(W,H)); m2.paste(bt.split()[3],(bx,by))
    gl2=Image.new('RGBA',(W,H),GOLD+(0,)); gl2.putalpha(m2.filter(ImageFilter.GaussianBlur(12)).point(lambda v:int(v*0.30)))
    im.alpha_composite(gl2); im.alpha_composite(bt,(bx,by))
    d=ImageDraw.Draw(im)
    # 오른쪽 글자 덩어리
    cx=int(W*0.68) if W>H else int(W*0.645)
    f=F('Bold',44 if W>H else 38); t='순천 조례동 숙성회 맛집'; tw=d.textlength(t,font=f)
    pin(d,int(cx-tw/2-30),int(H*0.085)); d.text((cx-tw/2+4,H*0.085),t,font=f,fill=(255,255,255),anchor='lm')
    d.line((cx-tw/2-60,H*0.085+44,cx+tw/2+40,H*0.085+44),fill=GOLD2,width=2)
    f=F('Black',180 if W>H else 132); t='술벗상회'; tw=d.textlength(t,font=f)
    gold_text(im,t,f,int(cx-tw/2),int(H*0.13)); d=ImageDraw.Draw(im)
    f=F('Medium',34 if W>H else 30); t='대방어  ·  숙성회  ·  술벗카세'; tw=d.textlength(t,font=f); y=H*0.13+(236 if W>H else 180)
    d.line((cx-tw/2-150,y+18,cx-tw/2-20,y+18),fill=GOLD2,width=2); d.line((cx+tw/2+20,y+18,cx+tw/2+150,y+18),fill=GOLD2,width=2)
    d.text((cx-tw/2,y),t,font=f,fill=(255,255,255))
    f=F('Bold',32 if W>H else 28); items=['대방어 한 판','숙성회','콜키지 가능']
    ws=[d.textlength(p,font=f)+56 for p in items]; tot=sum(ws)+16*2; x=cx-tot/2; y+=70
    for p in items: x+=pill(d,x,y,p,f,60 if W>H else 54)+16
    f=F('ExtraBold',44 if W>H else 36); y+=100 if W>H else 88
    t1='“ 이것저것 곁들여 먹는'; t2='대방어 한 판, 진짜 대박 ”'
    for t,yy,c in ((t1,y,(255,255,255)),(t2,y+(58 if W>H else 48),GOLD)):
        tw=d.textlength(t,font=f); d.text((cx-tw/2,yy),t,font=f,fill=c,stroke_width=3,stroke_fill=INK)
    lg=LOGO.resize((120,120),Image.LANCZOS); im.alpha_composite(lg,(W-150,H-150))
    im.convert('RGB').save(out,quality=93)
build(1440,1080,S+'scratchpad/sb/out/썸네일_A_가로.jpg')
build(1080,1080,S+'scratchpad/sb/out/썸네일_B_정사각.jpg')

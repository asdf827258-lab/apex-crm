from PIL import Image, ImageOps, ImageDraw, ImageFont, ImageFilter
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/'
FD=S+'scratchpad/sb/fonts/package/dist/public/static/'
F=lambda w,s: ImageFont.truetype(FD+f'Pretendard-{w}.otf',s)
GOLD=(240,205,130); GOLD2=(196,150,70); INK=(14,11,8)
def cover(im,w,h):
    r=max(w/im.width,h/im.height); im=im.resize((int(im.width*r)+1,int(im.height*r)+1),Image.LANCZOS)
    x=(im.width-w)//2; y=(im.height-h)//2; return im.crop((x,y,x+w,y+h))
im=Image.new('RGBA',(1080,1080),INK+(255,))
# 은은한 배경: 대방어 사진을 흐리고 어둡게
ph=ImageOps.exif_transpose(Image.open(S+'images/24.jpg')).convert('RGB')
bg=cover(ph,1080,1080).filter(ImageFilter.GaussianBlur(18)).convert('RGBA')
bg.alpha_composite(Image.new('RGBA',(1080,1080),INK+(205,))); im=bg
# 오른쪽 아래 대방어 원
D=570; X,Y=490,505
pl=cover(ph.crop((0,200,1500,1700)),D,D).convert('RGBA'); circ=Image.new('L',(D,D)); ImageDraw.Draw(circ).ellipse((0,0,D-1,D-1),fill=255)
glow=Image.new('RGBA',(1080,1080),(0,0,0,0)); ImageDraw.Draw(glow).ellipse((X-14,Y-14,X+D+14,Y+D+14),fill=GOLD+(150,))
im.alpha_composite(glow.filter(ImageFilter.GaussianBlur(16)))
d=ImageDraw.Draw(im); d.ellipse((X-7,Y-7,X+D+7,Y+D+7),fill=GOLD); im.paste(pl,(X,Y),circ)
# 사장님 (컵 위에서 자름)
cut=Image.open(S+'scratchpad/sb/me20_cut.png').crop((0,70,760,560))
s=1.18; cut=cut.resize((int(cut.width*s),int(cut.height*s)),Image.LANCZOS)
a=cut.split()[3]; fade=Image.new('L',cut.size,255); fd=ImageDraw.Draw(fade)
for i in range(80): fd.line((0,cut.height-80+i,cut.width,cut.height-80+i),fill=int(255*(1-i/79)))
from PIL import ImageChops
cut.putalpha(ImageChops.multiply(a,fade))
im.alpha_composite(cut,(-150,1080-cut.height))
d=ImageDraw.Draw(im)
def ctext(t,y,f,fill,cx=540,**k):
    w=d.textlength(t,font=f); d.text((cx-w/2,y),t,font=f,fill=fill,**k)
# 위: 위치 알약
f=F('Bold',40); t='순천 조례동 숙성회 맛집'; w=d.textlength(t,font=f); x0=(1080-w)/2
d.rounded_rectangle((x0-60,44,x0+w+30,108),radius=32,fill=INK,outline=GOLD,width=2)
px=x0-30; d.ellipse((px-13,56,px+13,82),fill=GOLD); d.polygon([(px-11,74),(px+11,74),(px,96)],fill=GOLD); d.ellipse((px-5,63,px+5,73),fill=INK)
d.text((x0,52),t,font=f,fill=(255,255,255))
# 제목 금색
f=F('Black',176); t='술벗상회'; tw=d.textlength(t,font=f)
mask=Image.new('L',(1080,240)); ImageDraw.Draw(mask).text(((1080-tw)/2,0),t,font=f,fill=255)
grad=Image.new('RGB',(1,240))
for i in range(240):
    a_=i/239; grad.putpixel((0,i),tuple(int(255*(1-a_/0.45)+GOLD[k]*(a_/0.45)) if a_<0.45 else int(GOLD[k]*(1-(a_-0.45)/0.55)+GOLD2[k]*((a_-0.45)/0.55)) for k in range(3)))
sh=mask.filter(ImageFilter.GaussianBlur(9)); im.paste(Image.new('RGB',(1080,240),(0,0,0)),(0,128),sh)
im.paste(grad.resize((1080,240)),(0,128),mask)
d=ImageDraw.Draw(im)
t='대방어  ·  숙성회  ·  술벗카세'; f=F('SemiBold',34); w=d.textlength(t,font=f)
d.line((150,358,(1080-w)/2-22,358),fill=GOLD2,width=2); d.line(((1080+w)/2+22,358,930,358),fill=GOLD2,width=2)
ctext(t,338,f,GOLD)
# 한 줄 인용 (사장님 말씀)
f=F('Bold',38); t1='“ 이것저것 곁들여 먹는'; t2='대방어 한 판, 진짜 대박 ”'
d.text((540,396),t1,font=f,fill=(255,255,255)); d.text((540,442),t2,font=f,fill=GOLD)
# 알약
f=F('Bold',32); items=['대방어 한 판','숙성회','콜키지 가능']
ws=[d.textlength(p,font=f)+52 for p in items]; x=1040-sum(ws)-14*2
for p,w in zip(items,ws):
    d.rounded_rectangle((x,990,x+w,1050),radius=30,fill=INK,outline=GOLD,width=2); d.text((x+26,1000),p,font=f,fill=(255,255,255)); x+=w+14
# 로고 C
lg=Image.open(S+'scratchpad/sb/logo/logo_C.png').resize((118,118),Image.LANCZOS); im.alpha_composite(lg,(30,950))
im.convert('RGB').save(S+'scratchpad/sb/out/썸네일_내사진.jpg',quality=93)

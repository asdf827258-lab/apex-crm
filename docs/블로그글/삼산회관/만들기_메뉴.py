# 삼산회관 「메뉴 한눈에」 (사진 07) — 사장님이 찍으신 메뉴판(73)·「물오른 쭈꾸미」 포스터(74)·Big 이벤트 포스터(72) 글자만 옮겨 직접 그림.
# 가격은 포스터에 보인 것만. 메뉴판에 가격이 없는 메뉴는 이름만 (지어내지 않음 · CLAUDE.md 1번).
import os
from PIL import Image, ImageDraw, ImageFont
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
FD=S+'sb/fonts/package/dist/public/static/'; OUT=S+'sh/사진/'
P=lambda w,s: ImageFont.truetype(FD+'Pretendard-%s.otf'%w,s)
SER={k:v for k,v in (l.split('\t') for l in open(S+'c48/ttf/nsk9.map',encoding='utf-8').read().split('\n') if l)}
SF=lambda c,s: ImageFont.truetype(SER[c],s) if c in SER else P('Black',int(s*0.9))
W=1080; CREAM=(246,239,225); NAVY=(42,40,86); GOLD=(196,156,84); INK=(34,30,28); RED=(190,44,38); GREY=(120,110,100)
im=Image.new('RGBA',(W,W),CREAM+(255,)); d=ImageDraw.Draw(im)
d.rectangle((22,22,W-23,W-23),outline=GOLD,width=2)
def serif(xy,t,size,fill,anchor='l'):
    ws=[size*0.3 if c==' ' else d.textlength(c,font=SF(c,size)) for c in t]; x,y=xy
    if anchor=='m': x-=sum(ws)/2
    for c,w in zip(t,ws):
        if c!=' ': d.text((x,y),c,font=SF(c,size),fill=fill)
        x+=w
d.text((W/2,70),'SAMSAN HOEGWAN  ·  MENU',font=P('Medium',22),fill=GOLD,anchor='mt')
serif((W/2,104),'삼산회관 메뉴 한눈에',64,NAVY,'m')
d.line((W/2-40,212,W/2+40,212),fill=GOLD,width=2)
def box(x,y,w,title,rows,h):
    d.rounded_rectangle((x,y,x+w,y+h),radius=14,fill=(255,251,243),outline=(226,214,192),width=2)
    d.rounded_rectangle((x,y,x+w,y+54),radius=14,fill=NAVY); d.rectangle((x,y+30,x+w,y+54),fill=NAVY)
    d.text((x+w/2,y+27),title,font=P('Bold',28),fill=(250,244,230),anchor='mm')
    yy=y+74
    for name,price,hot in rows:
        f=P('SemiBold',27); d.text((x+22,yy),name,font=f,fill=INK)
        if hot:
            tw=d.textlength(name,font=f); d.rounded_rectangle((x+30+tw,yy+3,x+30+tw+50,yy+31),radius=6,fill=RED)
            d.text((x+55+tw,yy+17),'인기',font=P('Bold',18),fill='white',anchor='mm')
        if price: d.text((x+w-22,yy),price,font=P('Bold',27),fill=RED,anchor='ra')
        yy+=44
L,Wd,G=60,465,30; R=L+Wd+G
box(L,226,Wd,'쭈꾸미',[('쭈꾸미 삼겹 한판','32,000',0),('쭈꾸미 우삼겹 한판','32,000',0),('쭈꾸미 닭갈비 한판','32,000',0),('쭈꾸미 한판','34,000',0)],260)
box(R,226,Wd,'구이류 / 찜류',[('돼지김치구이','',1),('김치닭갈비','',0)],260)
box(L,512,Wd,'냉삼 / 우삼',[('한돈냉삼','',0),('우삼겹','',0),('※ 첫 주문 3인분 이상','',0)],216)
box(R,512,Wd,'찌개류',[('돼지김치찌개','',0),('참치김치찌개','',0),('부대찌개','',0)],216)
# 사이드 — 두 줄
y=754; d.rounded_rectangle((L,y,W-L,y+176),radius=14,fill=(255,251,243),outline=(226,214,192),width=2)
d.rounded_rectangle((L,y,L+150,y+176),radius=14,fill=NAVY); d.rectangle((L+120,y,L+150,y+176),fill=NAVY)
d.text((L+75,y+88),'사이드',font=P('Bold',30),fill=(250,244,230),anchor='mm')
side=[['셀프주먹밥*','옛날계란말이','날치알계란찜','김치말이국수'],['쭈꾸미 한접시*','제육볶음','등심돈까스','할매된장찌개 · 치즈볼 · 공기밥']]
for i,row in enumerate(side):
    x=L+176; yy=y+30+i*66
    for t in row:
        hot=t.endswith('*'); t=t.rstrip('*'); f=P('SemiBold',25); d.text((x,yy),t,font=f,fill=RED if hot else INK); x+=d.textlength(t,font=f)+30
d.text((W/2,y+196),'빨간 글씨 = 메뉴판 「인기」 · 쭈꾸미 값 = 「물오른 쭈꾸미」 포스터 · 가격이 안 보인 메뉴는 이름만',font=P('Medium',21),fill=GREY,anchor='mt')
d.text((W/2,y+230),'Big 이벤트 포스터 : 도드람한돈 냉삼 · 우삼겹 각 6,900원 · 가격은 바뀔 수 있어요',font=P('Medium',21),fill=GREY,anchor='mt')
LOGO=Image.open('/home/user/apex-crm/docs/블로그글/로고/윤시보그_로고_메탈판.png').convert('RGBA').resize((96,96),Image.LANCZOS)
im.alpha_composite(LOGO,(W-96-40,40))
im.convert('RGB').save(OUT+'07_메뉴_한눈에.jpg',quality=94); print('ok')

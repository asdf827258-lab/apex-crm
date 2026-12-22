# 참나무 생갈비 메뉴 판 2장 — 11 메뉴·가격 한눈에 · 12 고기 네 가지
# 가격 = 네이버 플레이스 「참나무 생갈비 순천본점」 업체 메뉴 (2026.12.22 에 읽음)
# 중량 = 업체가 올린 메뉴판 사진 · 사이드 = 사장님이 찍은 벽 메뉴판(92)과 업체 메뉴판 사진이 같음
# ⚠ 업체 메뉴판 사진(2025.9)엔 고기 16,000원, 플레이스 메뉴엔 17,000원 — 플레이스 값을 적고 「바뀔 수 있어요」. 지어내지 않음.
import sys, os; sys.dont_write_bytecode=True; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from 공통 import *
CREAM=(246,239,225); WOOD=(92,58,34); INK=(34,30,28); RED=(190,44,38); GREY=(120,110,100); CARD=(255,251,243); LINE=(226,214,192); GD=(196,156,84)
SRCN='가격 : 참나무 생갈비 순천본점 네이버 플레이스 업체 메뉴 (2026.12.22 기준) · 중량 : 업체 메뉴판 사진 · 바뀔 수 있어요'
def stext(d,x,y,t,size,fill,anchor='m'):
    ws=[size*0.3 if c==' ' else d.textlength(c,font=SF(c,size)) for c in t]
    if anchor=='m': x-=sum(ws)/2
    for c,w in zip(t,ws):
        if c!=' ': d.text((x,y),c,font=SF(c,size),fill=fill)
        x+=w
def base(eng,title):
    im=Image.new('RGBA',(W,W),CREAM+(255,)); d=ImageDraw.Draw(im)
    d.rectangle((22,22,W-23,W-23),outline=GD,width=2)
    d.text((W/2,62),eng,font=P('Medium',22),fill=GD,anchor='mt')
    stext(d,W/2,92,title,58,WOOD); d.line((W/2-40,186,W/2+40,186),fill=GD,width=2)
    im.alpha_composite(LOGO.resize((90,90),Image.LANCZOS),(W-90-40,40))
    d.text((W/2,W-52),SRCN,font=P('Medium',17),fill=GREY,anchor='mm')
    return im,d
def head(d,x,y,w,title):
    d.rounded_rectangle((x,y,x+w,y+46),radius=12,fill=WOOD); d.rectangle((x,y+24,x+w,y+46),fill=WOOD)
    d.text((x+w/2,y+23),title,font=P('Bold',24),fill=(250,244,230),anchor='mm')
def board():
    im,d=base('CHAMNAMU SAENGGALBI  ·  MENU','참나무 생갈비 메뉴 · 가격')
    L=52; x2=W-L
    d.rounded_rectangle((L,212,x2,212+300),radius=12,fill=CARD,outline=LINE,width=2); head(d,L,212,x2-L,'숯불 고기')
    meats=[('돼지생갈비','200g','17,000'),('생삼겹','150g','17,000'),('생목살','150g','17,000'),('생닭발','250g','19,000')]
    cw=(x2-L)/4
    for i,(n,g,pr) in enumerate(meats):
        cx=L+cw*i+cw/2
        stext(d,cx,288,n,44 if len(n)<5 else 38,INK)
        d.text((cx,372),g,font=P('Medium',26),fill=GREY,anchor='mm')
        d.text((cx,430),pr+'원',font=P('Black',38),fill=RED,anchor='mm')
        if i: d.line((L+cw*i,282,L+cw*i,470),fill=LINE,width=2)
    G=20; Wd=(x2-L-G)//2; R=L+Wd+G; y=532
    def box(x,title,rows):
        d.rounded_rectangle((x,y,x+Wd,y+380),radius=12,fill=CARD,outline=LINE,width=2); head(d,x,y,Wd,title); yy=y+70
        for n,pr in rows:
            d.text((x+22,yy),n,font=P('SemiBold',28),fill=INK); d.text((x+Wd-22,yy),pr,font=P('Bold',28),fill=RED,anchor='ra'); yy+=52
    box(L,'식사 · 후식',[('냉면정식','8,000'),('후식냉면','5,000'),('후식라면','4,000'),('누룽지','2,000'),('된장국','2,000'),('공기밥','1,000')])
    box(R,'술 · 음료',[('소주','5,000'),('맥주','5,000'),('복분자','15,000'),('음료','2,000')])
    return im
def gallery():
    im,d=base('MEAT','고기는 딱 네 가지')
    items=[('m_돼지생갈비.img','돼지생갈비','200g · 17,000원'),('m_생삼겹.img','생삼겹','150g · 17,000원'),
           ('m_생목살.img','생목살','150g · 17,000원'),('m_생닭발.img','생닭발','250g · 19,000원')]
    L,G=52,20; cw=(W-2*L-G)//2; ch=(W-212-100-G)//2
    for i,(f,n,pr) in enumerate(items):
        x=L+(i%2)*(cw+G); y=212+(i//2)*(ch+G)
        d.rounded_rectangle((x,y,x+cw,y+ch),radius=14,fill=(255,255,255),outline=LINE,width=2)
        p=ImageOps.fit(load(BIZ+f),(cw-16,ch-96),Image.LANCZOS)
        m=Image.new('L',p.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,p.width-1,p.height-1),radius=10,fill=255); im.paste(p,(x+8,y+8),m)
        d.text((x+24,y+ch-62),n,font=P('Bold',30),fill=INK); d.text((x+cw-24,y+ch-58),pr,font=P('Black',26),fill=RED,anchor='ra')
    d.text((W/2,W-80),'고기 사진 : 업체 메뉴 사진 (네이버 플레이스)',font=P('Medium',17),fill=GREY,anchor='mm')
    return im
board().convert('RGB').save(OUT+'11_메뉴_가격.jpg',quality=94)
gallery().convert('RGB').save(OUT+'12_고기_네가지.jpg',quality=94)
print('ok')

# 삼산회관 메뉴 판 3장 — 09 메뉴·가격 한눈에 · 10 대표 메뉴 · 11 곁들이
# 사장님 말씀 2026-12-21 「삼산회관 공식으로 올린 사진중에 메뉴와 …」
# 가격·메뉴 사진 = 네이버 플레이스 「삼산회관 상무점」 업체 메뉴 (2026.12.21 에 읽음). 방문자 사진은 쓰지 않음.
# 판에 적힌 값만 옮긴다 — 지어내지 않음 (CLAUDE.md 1번). 사진은 저장소에 올리지 않음.
import os
from PIL import Image, ImageDraw, ImageFont, ImageOps
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/'
FD=S+'sb/fonts/package/dist/public/static/'; OUT=S+'sh/사진/'; MN=S+'sh/bizmenu/'
P=lambda w,s: ImageFont.truetype(FD+'Pretendard-%s.otf'%w,s)
SER={k:v for k,v in (l.split('\t') for l in open(S+'c48/ttf/nsk9.map',encoding='utf-8').read().split('\n') if l)}
SF=lambda c,s: ImageFont.truetype(SER[c],s) if c in SER else P('Black',int(s*0.9))
W=1080; CREAM=(246,239,225); NAVY=(42,40,86); GOLD=(196,156,84); INK=(34,30,28); RED=(190,44,38); GREY=(120,110,100); CARD=(255,251,243); LINE=(226,214,192)
SRC='메뉴 사진 · 가격 : 삼산회관 상무점 네이버 플레이스 업체 메뉴 (2026.12.21 기준) · 바뀔 수 있어요'
LOGO=Image.open('/home/user/apex-crm/docs/블로그글/로고/윤시보그_로고_메탈판.png').convert('RGBA').resize((90,90),Image.LANCZOS)
def base(eng,title):
    im=Image.new('RGBA',(W,W),CREAM+(255,)); d=ImageDraw.Draw(im)
    d.rectangle((22,22,W-23,W-23),outline=GOLD,width=2)
    d.text((W/2,62),eng,font=P('Medium',22),fill=GOLD,anchor='mt')
    ws=[size*0.3 if c==' ' else d.textlength(c,font=SF(c,size)) for size in [58] for c in title]; x=W/2-sum(ws)/2
    for c,w in zip(title,ws):
        if c!=' ': d.text((x,92),c,font=SF(c,58),fill=NAVY)
        x+=w
    d.line((W/2-40,186,W/2+40,186),fill=GOLD,width=2)
    im.alpha_composite(LOGO,(W-90-40,40))
    d.text((W/2,W-52),SRC,font=P('Medium',19),fill=GREY,anchor='mm')
    return im,d

# 09 메뉴·가격 한눈에
def board():
    im,d=base('SAMSAN HOEGWAN  ·  MENU','삼산회관 메뉴 · 가격')
    def box(x,y,w,h,title,rows,size=24,gap=38):
        d.rounded_rectangle((x,y,x+w,y+h),radius=12,fill=CARD,outline=LINE,width=2)
        d.rounded_rectangle((x,y,x+w,y+46),radius=12,fill=NAVY); d.rectangle((x,y+24,x+w,y+46),fill=NAVY)
        d.text((x+w/2,y+23),title,font=P('Bold',24),fill=(250,244,230),anchor='mm'); yy=y+62
        for name,price in rows:
            d.text((x+18,yy),name,font=P('SemiBold',size),fill=INK)
            if price: d.text((x+w-18,yy),price,font=P('Bold',size),fill=RED,anchor='ra')
            yy+=gap
    L,G=52,20; Wd=(W-2*L-G)//2; R=L+Wd+G
    box(L,212,Wd,214,'구이 · 찜',[('돼지김치구이 (소) 2인분','28,000'),('한돈 김치찜 (소)','29,000'),('김치찜 (소) 세트','35,000'),('김치닭갈비 (소) 2~3인분','28,000')])
    box(R,212,Wd,214,'쭈꾸미',[('쭈꾸미 삼겹 한판','32,000'),('쭈꾸미 우삼겹 · 닭갈비 한판','32,000'),('쭈꾸미 한판','34,000'),('쭈꾸미 한접시','15,000')])
    box(L,442,Wd,176,'냉삼 / 우삼',[('한돈 프리미엄 냉삼 100g','6,900'),('우삼겹 100g','6,900'),('※ 첫 주문 3인분 이상','')])
    box(R,442,Wd,176,'찌개 (2인분)',[('삼산 돼지김치찌개','18,000'),('참치김치찌개','18,000'),('부대찌개','18,000')])
    side=[('옛날계란말이','9,000'),('치즈 감자채전','13,000'),('제육볶음','10,000'),('등심돈까스','9,000'),('김치말이국수','6,000'),('치즈계란찜','6,000'),
          ('날치알계란찜','5,000'),('셀프주먹밥','4,000'),('날치알볶음밥','4,000'),('할매 된장술밥','4,000'),('할매 된장찌개','3,000'),('옥수수전','3,000'),
          ('짜파게티 · 불닭볶음면','각 4,000'),('구워먹는치즈 · 치즈볼','각 4,000'),('감자채전 막걸리세트','28,000')]
    y=634; h=W-y-96; d.rounded_rectangle((L,y,W-L,y+h),radius=12,fill=CARD,outline=LINE,width=2)
    d.rounded_rectangle((L,y,W-L,y+46),radius=12,fill=NAVY); d.rectangle((L,y+24,W-L,y+46),fill=NAVY)
    d.text((W/2,y+23),'사이드 · 곁들이',font=P('Bold',24),fill=(250,244,230),anchor='mm')
    cw=(W-2*L-36)/3
    for i,(n,pr) in enumerate(side):
        cx=L+18+(i%3)*(cw+0); cy=y+70+(i//3)*50
        d.text((cx,cy),n,font=P('SemiBold',23),fill=RED if n=='셀프주먹밥' else INK)
        d.text((cx+cw-16,cy),pr,font=P('Bold',23),fill=RED,anchor='ra')
    return im

# 10 · 11 메뉴 도감 — 업체 메뉴 사진 + 이름 + 값
def gallery(eng,title,items):
    im,d=base(eng,title)
    L,G=52,18; cols=3; cw=(W-2*L-G*(cols-1))//cols; ch=362
    for i,(f,n,pr) in enumerate(items):
        x=L+(i%cols)*(cw+G); y=210+(i//cols)*(ch+18)
        d.rounded_rectangle((x,y,x+cw,y+ch),radius=14,fill=(255,255,255),outline=LINE,width=2)
        p=Image.open(MN+f).convert('RGB'); p=ImageOps.fit(p,(cw-16,236),Image.LANCZOS,centering=(0.5,0.55))
        m=Image.new('L',p.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,p.width-1,p.height-1),radius=10,fill=255); im.paste(p,(x+8,y+8),m)
        d.text((x+cw/2,y+268),n,font=P('Bold',25),fill=INK,anchor='mm')
        d.text((x+cw/2,y+316),pr,font=P('Black',30),fill=RED,anchor='mm')
    return im
board().convert('RGB').save(OUT+'09_메뉴_가격.jpg',quality=94)
gallery('SIGNATURE','김치요리 · 한판 대표 메뉴',[
    ('m_kimgui.img','돼지김치구이 (소)','28,000원'),('m_jjim.img','한돈 김치찜 (소)','29,000원'),('m_dakgalbi.img','김치닭갈비 (소)','28,000원'),
    ('m_jjusam.img','쭈꾸미 삼겹 한판','32,000원'),('m_naengsam.img','한돈 냉삼 100g','6,900원'),('m_woosam.img','우삼겹 100g','6,900원')]).convert('RGB').save(OUT+'10_대표_메뉴.jpg',quality=94)
gallery('SIDE','같이 시키면 좋은 곁들이',[
    ('m_egg.img','옛날계란말이','9,000원'),('m_rice.img','셀프주먹밥','4,000원'),('m_eggjjim.img','날치알계란찜','5,000원'),
    ('m_jeon.img','치즈 감자채전','13,000원'),('m_noodle.img','김치말이국수','6,000원'),('m_doenjang.img','할매 된장찌개','3,000원')]).convert('RGB').save(OUT+'11_곁들이.jpg',quality=94)
print('ok')

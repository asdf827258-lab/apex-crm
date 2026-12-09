from PIL import Image, ImageDraw, ImageFilter, ImageFont
import numpy as np
FD='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/sb/fonts/package/dist/public/static/'
def soju_bottle(w,h,K=4):
    W,H=w*K,h*K; im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    bw=W*0.92; nx=W*0.30
    cap_h=H*0.07; neck_top=cap_h; neck_bot=H*0.30; sh_bot=H*0.44; base=H*0.99
    cx=W/2
    # 실루엣
    pts=[]
    for t in np.linspace(0,1,30):  # 어깨 곡선
        y=neck_bot+(sh_bot-neck_bot)*t; half=nx/2+(bw/2-nx/2)*(np.sin(t*np.pi/2)**1.3); pts.append((cx+half,y))
    body=[(cx-nx/2,neck_top),(cx+nx/2,neck_top),(cx+nx/2,neck_bot)]+pts+[(cx+bw/2,base-W*0.06),(cx+bw/2-W*0.06,base),(cx-bw/2+W*0.06,base),(cx-bw/2,base-W*0.06)]+[(2*cx-x,y) for x,y in reversed(pts)]+[(cx-nx/2,neck_bot)]
    d.polygon(body,fill=(28,120,62,235))
    # 세로 음영 (원기둥 느낌)
    shade=Image.new('L',(W,H)); sd=ImageDraw.Draw(shade)
    for x in range(W):
        t=abs((x-cx)/(bw/2)); sd.line((x,0,x,H),fill=int(150*min(1,t)**2.2))
    mask=Image.new('L',(W,H)); ImageDraw.Draw(mask).polygon(body,fill=255)
    dark=Image.new('RGBA',(W,H),(4,30,14,255)); dark.putalpha(Image.fromarray((np.array(shade)*(np.array(mask)/255)).astype('uint8')))
    im.alpha_composite(dark)
    d=ImageDraw.Draw(im)
    # 하이라이트
    hl=Image.new('RGBA',(W,H),(0,0,0,0)); hd=ImageDraw.Draw(hl)
    hd.rounded_rectangle((cx-bw*0.30,sh_bot+H*0.02,cx-bw*0.22,base-H*0.04),radius=W*0.03,fill=(230,255,235,150))
    hd.rounded_rectangle((cx-nx*0.30,neck_top+H*0.02,cx-nx*0.12,neck_bot),radius=W*0.02,fill=(230,255,235,120))
    hd.line((cx+bw*0.33,sh_bot+H*0.05,cx+bw*0.33,base-H*0.08),fill=(255,220,150,90),width=K*4)
    im.alpha_composite(hl.filter(ImageFilter.GaussianBlur(K*2)))
    d=ImageDraw.Draw(im)
    # 뚜껑
    d.rounded_rectangle((cx-nx*0.58,0,cx+nx*0.58,cap_h+H*0.01),radius=W*0.03,fill=(40,140,70,255))
    for i in range(6): d.line((cx-nx*0.5+i*nx*0.2,H*0.01,cx-nx*0.5+i*nx*0.2,cap_h),fill=(20,95,45,255),width=K*2)
    d.line((cx-nx*0.45,H*0.012,cx-nx*0.1,H*0.012),fill=(200,255,210,200),width=K*3)
    # 라벨 (상표 없이)
    ly0,ly1=H*0.52,H*0.80
    d.rectangle((cx-bw/2+W*0.01,ly0,cx+bw/2-W*0.01,ly1),fill=(246,244,236,255))
    d.rectangle((cx-bw/2+W*0.01,ly0,cx+bw/2-W*0.01,ly0+H*0.018),fill=(30,120,60,255))
    d.rectangle((cx-bw/2+W*0.01,ly1-H*0.018,cx+bw/2-W*0.01,ly1),fill=(30,120,60,255))
    f=ImageFont.truetype(FD+'Pretendard-Black.otf',int(W*0.30))
    d.text((cx,(ly0+ly1)/2-H*0.01),'소주',font=f,fill=(24,100,52),anchor='mm')
    f2=ImageFont.truetype(FD+'Pretendard-Bold.otf',int(W*0.09))
    d.text((cx,ly1-H*0.045),'SOJU',font=f2,fill=(90,120,100),anchor='mm')
    # 라벨에도 음영
    lab=Image.new('RGBA',(W,H),(0,0,0,0)); lab.putalpha(Image.fromarray((np.array(shade)*0.55).astype('uint8')))
    lm=Image.new('L',(W,H)); ImageDraw.Draw(lm).rectangle((cx-bw/2,ly0,cx+bw/2,ly1),fill=255)
    lab.putalpha(Image.fromarray((np.array(lab.split()[3])*(np.array(lm)/255)).astype('uint8')))
    im.alpha_composite(lab)
    return im.resize((w,h),Image.LANCZOS)
if __name__=='__main__':
    b=soju_bottle(120,380); bg=Image.new('RGBA',(200,420),(30,24,18,255)); bg.alpha_composite(b,(40,20)); bg.convert('RGB').resize((400,840)).save('/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/sb/v/bottle.jpg')

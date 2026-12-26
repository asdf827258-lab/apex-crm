from PIL import Image, ImageDraw, ImageFilter, ImageChops
import numpy as np, random
S='/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/scratchpad/sb/'
def soju_glass(w,h,K=4):
    W,H=w*K,h*K; g=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(g)
    tw,bw=W*0.98,W*0.80; ry=H*0.07
    def xs(y):  # 위가 넓고 아래가 좁은 잔
        t=(y-ry)/(H-ry*1.6); half=(tw*(1-t)+bw*t)/2; return W/2-half,W/2+half
    body=[]
    for y in np.linspace(ry,H-ry*0.8,40): body.append((xs(y)[0],y))
    for y in np.linspace(H-ry*0.8,ry,40): body.append((xs(y)[1],y))
    d.polygon(body,fill=(220,235,240,38))
    # 소주 (투명, 살짝 밝게)
    ly=H*0.30
    liq=[(xs(y)[0]+K*2,y) for y in np.linspace(ly,H*0.78,30)]+[(xs(y)[1]-K*2,y) for y in np.linspace(H*0.78,ly,30)]
    d.polygon(liq,fill=(235,245,250,55))
    l0,l1=xs(ly); d.ellipse((l0+K*2,ly-ry*0.7,l1-K*2,ly+ry*0.7),fill=(255,255,255,70),outline=(255,255,255,150),width=K*2)
    # 두꺼운 바닥
    b0,b1=xs(H*0.80); d.rectangle((b0,H*0.80,b1,H-ry*0.8),fill=(230,240,245,95))
    d.ellipse((b0,H-ry*1.6,b1,H),fill=(230,240,245,110),outline=(255,255,255,170),width=K*2)
    # 테두리
    for y0,y1 in ((ry,H-ry*0.8),):
        pass
    d.line([(xs(y)[0],y) for y in np.linspace(ry,H-ry*0.8,20)],fill=(255,255,255,190),width=K*3)
    d.line([(xs(y)[1],y) for y in np.linspace(ry,H-ry*0.8,20)],fill=(255,255,255,150),width=K*3)
    d.ellipse((W/2-tw/2,0,W/2+tw/2,ry*2),outline=(255,255,255,230),width=K*3)
    # 빛 (금빛 반사 + 흰 줄)
    x0,_=xs(H*0.25); d.line([(xs(y)[0]+W*0.10,y) for y in np.linspace(H*0.15,H*0.75,10)],fill=(255,255,255,170),width=K*5)
    d.line([(xs(y)[1]-W*0.12,y) for y in np.linspace(H*0.38,H*0.62,10)],fill=(255,225,170,70),width=K*2)
    g=g.filter(ImageFilter.GaussianBlur(K*0.6)).resize((w,h),Image.LANCZOS)
    return g
def fix_person():
    cut=Image.open(S+'me20_cut.png').convert('RGBA'); a=np.array(cut).astype(int)
    src=Image.open('/tmp/claude-0/-home-user-apex-crm/3a6fc0f1-5f0c-5561-8eb9-6ac5db4e8b26/images/20.webp').convert('RGB'); s=np.array(src).astype(int)
    X0,X1,Y0,Y1=336,548,552,712
    r,g,b=s[...,0],s[...,1],s[...,2]
    skin=(r>110)&(r>g+15)&(g>b)&(r-b>35)
    hand=np.zeros(skin.shape,bool); hand[480:830,150:376]=skin[480:830,150:376]; hand[480:605,362:376]=False
    hm=Image.fromarray((hand*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    # 컵 자리: 둘레 천 색을 안으로 번지게 채우고(확산) 니트 결을 얹음
    pad=24; ys,ye,xs_,xe=Y0-pad,Y1+pad,X0-pad,X1+pad
    reg=s[ys:ye,xs_:xe].astype(float)
    unk=np.zeros(reg.shape[:2],bool); unk[pad:-pad,pad:-pad]=True
    unk&=~hand[ys:ye,xs_:xe]
    ca=np.array(cut)[ys:ye,xs_:xe,3]
    known=(~unk)&(ca>200)&(reg.mean(-1)<90)
    f=reg.copy(); f[~known]=reg[known].mean(0); fill=~known
    from scipy.ndimage import uniform_filter
    for it in range(400):
        sm=np.stack([uniform_filter(f[...,c],5) for c in range(3)],-1); f[fill]=sm[fill]
    rng=np.random.default_rng(5); H_,W_=f.shape[:2]
    rib=((np.arange(W_)%7)<2)[None,:]*-5.0
    f[unk]+=(rng.normal(0,2.2,(H_,W_))+rib)[unk][:,None]
    out=cut.copy(); oa=np.array(out).astype(float)
    m=Image.fromarray((unk*255).astype('uint8')).filter(ImageFilter.GaussianBlur(2)); mm=np.array(m)/255.0
    oa[ys:ye,xs_:xe,:3]=oa[ys:ye,xs_:xe,:3]*(1-mm[...,None])+f*mm[...,None]
    oa[ys:ye,xs_:xe,3]=np.maximum(oa[ys:ye,xs_:xe,3],mm*255)
    out=Image.fromarray(np.clip(oa,0,255).astype('uint8'),'RGBA')
    gl=soju_glass(100,118)
    out.alpha_composite(gl,(340,556))
    # 손을 잔 위로 다시 얹기 (손가락이 잔을 쥔 모양)
    handimg=Image.fromarray(s.astype('uint8')).convert('RGBA'); handimg.putalpha(hm)
    out.alpha_composite(handimg)
    # 사람 바깥은 투명 유지
    al=np.array(out)[...,3]; orig_al=np.array(cut)[...,3]
    keep=np.maximum(orig_al, 0); arr=np.array(out); arr[...,3]=np.where(np.array(hm)>0,np.maximum(arr[...,3],orig_al),arr[...,3]); 
    arr[:520,:235,3]=0
    lum=s[...,:3].mean(-1); box=np.zeros(lum.shape,bool); box[500:548,100:245]=True
    arr[...,3]=np.where(box&(lum>115),0,arr[...,3])
    return Image.fromarray(arr,'RGBA')
if __name__=='__main__':
    p=fix_person(); p.save(S+'me20_soju.png')
    bg=Image.new('RGBA',p.size,(30,24,18,255)); bg.alpha_composite(p); bg.crop((150,480,650,830)).resize((1000,700)).convert('RGB').save(S+'v/soju_chk.jpg')

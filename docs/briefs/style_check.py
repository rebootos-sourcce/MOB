#!/usr/bin/env python3
"""THE STYLE CHECK. Every painted frame is measured before it ships, so the look can't quietly vanish again.
usage: style_check.py [--people] frame.png ...   exit 1 if any frame fails.  --people: a face fills the frame, so a little more flat colour is allowed.
Measured at 1280 wide, near-black areas left out. Straight edges is what catches a building drawn with a ruler; flat color is what catches a figure nobody painted. The rest are printed to read. The limits were set from Maya's approved opening and the flat street shot that got through."""
import sys,numpy as np
from PIL import Image,ImageFilter
def measure(p):
    im=Image.open(p).convert('RGB'); im=im.resize((1280,round(im.height*1280/im.width)),Image.LANCZOS); a=np.asarray(im,np.float32); L=a@np.array([.299,.587,.114],np.float32)
    h=np.histogram(L,bins=10,range=(0,255))[0]/L.size; g=np.asarray(Image.fromarray(L.astype(np.uint8)).filter(ImageFilter.GaussianBlur(4)),np.float32); H,W=g.shape[0]//32*32,g.shape[1]//32*32
    sd=g[:H,:W].reshape(H//32,32,W//32,32).std((1,3)); lit=g[:H,:W].reshape(H//32,32,W//32,32).mean((1,3))>22; e=np.asarray(Image.fromarray(L.astype(np.uint8)).filter(ImageFilter.GaussianBlur(2)),np.float32); gy,gx=np.gradient(e); m=np.hypot(gx,gy); s=m>max(4,np.percentile(m,92)); an=np.degrees(np.arctan2(gy,gx))%90; d=np.minimum(an,90-an)
    rb=a[...,0]-a[...,2]; return dict(values=int((h>=.03).sum()),flat=(sd[lit]<2.5).mean()*100,painted=((sd>=2.5)&(sd<=14))[lit].mean()*100,ruler=(d[s]<2).mean()*100,warm=(rb>25).mean()*100,cool=(rb<-12).mean()*100)
def main(v):
    people='--people' in v; bad=0
    for p in [x for x in v if x[0]!='-']:
        m=measure(p); f=[]
        if m['flat']>(LIM['people'] if people else LIM['flat']): f.append('too much flat colour')
        if m['ruler']>LIM['ruler']: f.append('ruler-straight edges')
        bad+=bool(f); print(('FAIL ' if f else 'pass ')+p.split('/')[-1]+'  '+' '.join(f'{k} {x:.0f}' for k,x in m.items())+('  '+', '.join(f) if f else ''))
    return 1 if bad else 0
LIM=dict(flat=25,people=30,ruler=20)
if __name__=='__main__': sys.exit(main(sys.argv[1:]))

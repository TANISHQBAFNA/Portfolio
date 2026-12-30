import numpy as np
from PIL import Image, ImageFilter, ImageEnhance, ImageDraw
import sys
S=sys.path[0]+'/'
INK=np.array([16,17,42],float); PINK=(255,46,136); CYAN=(47,224,242)
# face in each original, x y w h as fractions (Vision face detection): the effect is eased off there
FACE={'10':(0.4135,0.2897,0.3222,0.2147)}

def blur(a,r):
    return np.asarray(Image.fromarray(np.clip(a,0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)),float)

def comic(n):
    im=Image.open(S+n+'.cut.png').convert('RGBA')
    alpha=im.getchannel('A')
    x0,y0,x1,y1=alpha.point(lambda v:255 if v>128 else 0).getbbox()
    # head and shoulders down to the chest: the same framing for all three
    w=x1-x0; y1=min(y1, y0+int(w*1.25))
    W0,H0=im.size; k=900/(x1-x0)
    im=im.crop((x0,y0,x1,y1)); im=im.resize((900,round(900*im.height/im.width)),Image.LANCZOS)
    alpha=im.getchannel('A'); rgb=im.convert('RGB')
    flat=rgb.filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.SMOOTH_MORE)
    flat=ImageEnhance.Color(flat).enhance(1.25); flat=ImageEnhance.Contrast(flat).enhance(1.08)
    a=np.asarray(flat,float)
    lum=a@[0.299,0.587,0.114]
    # cel shading: a few flat tones, soft steps so skin does not band harshly
    step=42.0; q=np.floor(lum/step); f=lum/step-q; f=np.clip((f-0.5)*4+0.5,0,1)
    cel=(q+f)*step+8
    out=a*((cel/np.maximum(lum,1))[...,None])
    # halftone dots in the shadows
    H,W=lum.shape; yy,xx=np.mgrid[0:H,0:W]; t=np.radians(17); u=xx*np.cos(t)+yy*np.sin(t); v=-xx*np.sin(t)+yy*np.cos(t)
    d=np.hypot((u%9)-4.5,(v%9)-4.5)
    shade=np.clip((135-blur(lum,3))/110,0,1)
    dots=(d<shade*4.2)&(shade>0.12)
    out[dots]=out[dots]*0.68+INK*0.32
    # ink lines: difference of Gaussians on the smoothed photo
    g=np.asarray(rgb.convert('L').filter(ImageFilter.MedianFilter(3)),float)
    dog=blur(g,1.1)-0.97*blur(g,3.2)
    line=np.clip((0.6-dog)/4.0,0,1)
    line=blur(line*255,0.7)/255
    out=out*(1-line[...,None]*0.92)+INK*(line[...,None]*0.92)
    if n in FACE:
        # face and neck: a light touch of the same treatment (no dots, faint lines, hardly any banding)
        photo=np.asarray(ImageEnhance.Color(rgb.filter(ImageFilter.SMOOTH_MORE)).enhance(1.08),float)
        soft=photo*0.75+np.clip(a*((cel/np.maximum(lum,1))[...,None]),0,255)*0.25
        soft=soft*(1-line[...,None]*0.3)+INK*(line[...,None]*0.3)
        fx,fy,fw,fh=FACE[n]; cx=((fx+fw/2)*W0-x0)*k; cy=((fy+fh*0.62)*H0-y0)*k; rx=fw*W0*k*0.64; ry=fh*H0*k*0.82
        m=Image.new('L',(W,H),0); ImageDraw.Draw(m).ellipse((cx-rx,cy-ry,cx+rx,cy+ry),fill=255)
        m=np.asarray(m.filter(ImageFilter.GaussianBlur(22)),float)[...,None]/255
        out=out*(1-m)+soft*m
    # never black: the darkest tone is the navy ink
    out=np.maximum(out,INK)
    body=Image.fromarray(np.clip(out,0,255).astype(np.uint8)); body.putalpha(alpha)
    # sticker edges, as on the drawings: pink left, cyan right, ink outline
    pad=40
    canvas=Image.new('RGBA',(body.width+2*pad,body.height+pad),(0,0,0,0))
    mask=Image.new('L',canvas.size,0); mask.paste(alpha.point(lambda v:255 if v>110 else 0),(pad,pad))
    mask=mask.filter(ImageFilter.MedianFilter(5))
    for col,dx in ((PINK,-13),(CYAN,13)):
        m=Image.new('L',canvas.size,0); m.paste(mask,(dx,3)); canvas.paste(Image.new('RGBA',canvas.size,col+(255,)),(0,0),m)
    ring=mask.filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.GaussianBlur(0.8))
    canvas.paste(Image.new('RGBA',canvas.size,(16,17,42,255)),(0,0),ring)
    canvas.alpha_composite(body,(pad,pad))
    canvas.save(S+n+'.comic.png')
    return canvas

# each on the cover's sunburst, side by side
def card(p,label):
    W,H=640,720; c=Image.new('RGB',(W,H),(255,216,74)); d=ImageDraw.Draw(c)
    for y in range(0,H,22):
        for x in range(0,W,22):
            r=max(0,(x/W)*(1-y/H))*7
            if r>0.8: d.ellipse((x-r,y-r,x+r,y+r),fill=(240,162,28))
    d.ellipse((150,90,600,540),fill=(255,46,136),outline=(16,17,42),width=4)
    k=min(600/p.width,660/p.height); q=p.resize((round(p.width*k),round(p.height*k)),Image.LANCZOS)
    c.paste(q,((W-q.width)//2,H-q.height),q)
    d.rectangle((0,0,W-1,H-1),outline=(16,17,42),width=8)
    d.rectangle((16,16,76,76),fill=(255,255,255),outline=(16,17,42),width=5); d.text((38,26),label,fill=(16,17,42),font_size=40)
    return c

cards=[card(comic(n),str(i+1)) for i,n in enumerate(['8','9','10'])]
sheet=Image.new('RGB',(640*3+40,720+20),(247,242,230))
for i,c in enumerate(cards): sheet.paste(c,(10+i*650,10))
sheet.save(S+'comic-options.png')

# YouTube banner 2560x1440; everything important inside the 1546x423 centre safe area.
from PIL import Image, ImageDraw, ImageFont, ImageFilter
NAVY=(19,32,61); TEAL=(38,153,137); ORANGE=(234,128,78); WHITE=(255,255,255)
D='/usr/share/fonts/opentype/inter/'
def f(n,s): return ImageFont.truetype(D+n,s)
def card(img,w,r=18):
    img=img.convert('RGB'); img=img.resize((w,int(img.height*w/img.width)),Image.LANCZOS)
    m=Image.new('L',img.size,0); ImageDraw.Draw(m).rounded_rectangle([0,0,*img.size],r,fill=255)
    o=Image.new('RGBA',img.size); o.paste(img,(0,0),m); return o
def sp(bg,im,xy,a=0):
    if a: im=im.rotate(a,expand=True,resample=Image.BICUBIC)
    sh=Image.new('RGBA',(im.width+80,im.height+80),(0,0,0,0))
    s=Image.new('RGBA',im.size,(0,0,0,255)); s.putalpha(im.split()[3].point(lambda v:int(v*.55))); sh.paste(s,(40,55),s)
    bg.alpha_composite(sh.filter(ImageFilter.GaussianBlur(18)),(xy[0]-40,xy[1]-40)); bg.alpha_composite(im,xy)
W,H=2560,1440; SX,SY=(W-1546)//2,(H-423)//2   # safe area 507..2053, 508..931
bg=Image.new('RGBA',(W,H),NAVY+(255,)); d=ImageDraw.Draw(bg)
d.ellipse([1350,-300,3300,1900],fill=(27,48,88)); d.rectangle([0,H-20,W,H],fill=ORANGE)
debt=Image.open('pins/debt-a.jpg').crop((40,590,960,1300))
bud=Image.open('pins/budget-a.jpg').crop((40,585,960,1250))
pl=Image.open('social-assets/forum-pl-budzet-v3.jpg').crop((60,480,1140,1240))
sp(bg,card(pl,340),(1500,SY+45),5)
sp(bg,card(bud,340),(1690,SY+25),-3)
sp(bg,card(debt,380),(1590,SY+100),1)
d=ImageDraw.Draw(bg); X=SX+20
bf=f('Inter-Bold.otf',30); bw=d.textlength("GOOGLE SHEETS + EXCEL",font=bf)
d.rounded_rectangle([X,SY+15,X+bw+48,SY+63],24,fill=TEAL)
d.text((X+24,SY+20),"GOOGLE SHEETS + EXCEL",font=bf,fill=WHITE)
d.text((X,SY+80),"Budget & debt",font=f('Inter-ExtraBold.otf',96),fill=WHITE)
d.text((X,SY+185),"spreadsheets",font=f('Inter-ExtraBold.otf',96),fill=ORANGE)
d.text((X,SY+312),"+ free money calculators · new Shorts weekly",font=f('Inter-SemiBold.otf',38),fill=(214,222,235))
bg.convert('RGB').save('social-assets/youtube-banner.jpg',quality=90)
# preview: desktop crop (safe area) and full
pv=bg.convert('RGB').crop((SX,SY,SX+1546,SY+423)); pv.save('/tmp/yt-safe.jpg')

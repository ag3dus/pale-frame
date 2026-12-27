// ===== TITLE: the name, and nothing else =====
// Fifteen high, cut from plate with a straight edge: no letter has a round corner. The E stands right under the R. NINE has wider Ns, a wider I (the small i) and wider gaps, so both words come out as wide as each other.
// The slit in the A is a visor with the light still on
const TYPE={
 C:['XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXXX','XXX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXXX'],
 H:['XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX'],
 A:['XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXXX','XXXXX.XXXXX','XXXXX.XXXXX','XXXXX.XXXXX','XXXXX.XXXXX','XXXXX.XXXXX','XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX'],
 I:['XXX','XXX','XXX','XXX','XXX','XXX','XXX','XXX','XXX','XXX','XXX','XXX','XXX','XXX','XXX'],
 R:['XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXXX','XXX.XXXX...','XXX..XXXX..','XXX...XXXX.','XXX....XXXX','XXX.....XXX','XXX.....XXX'],
 N:['XXXX........XXX','XXXXX.......XXX','XXXXX.......XXX','XXXXXX......XXX','XXXXXXX.....XXX','XXXXXXXX....XXX','XXX.XXXXX...XXX','XXX..XXXXX..XXX','XXX..XXXXX..XXX','XXX...XXXXX.XXX','XXX....XXXXXXXX','XXX.....XXXXXXX','XXX......XXXXXX','XXX.......XXXXX','XXX.......XXXXX'],
 E:['XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXXX','XXX........','XXX........','XXX........','XXXXXXXXX..','XXXXXXXXX..','XXXXXXXXX..','XXX........','XXX........','XXX........','XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXXX'],
 i:['XXXX','XXXX','XXXX','XXXX','XXXX','XXXX','XXXX','XXXX','XXXX','XXXX','XXXX','XXXX','XXXX','XXXX','XXXX']};
let sign=null; // the letters, drawn once
function cutSign(){const L=[['CHAIR',1],['NiNE',2]],w=51*2,h=35*2,m=mk(w,h),c=m.getContext('2d'),col=['#dedbce','#cfcdc4','#bab7aa','#a9a79f','#93917f','#7d7b6e'],q=(k,x,y,a=1,b=1)=>{c.fillStyle=k;c.fillRect(x,y,a,b)};let n=0;
 L.forEach(([word,gap],R)=>{let X=0;for(const ch of word){const G=TYPE[ch],on=(i,j)=>G[j]?.[i]==='X',ox=X*2,oy=R*40;n++;
  for(let j=0;j<15;j++)for(let i=0;i<G[0].length;i++)if(on(i,j)){const x=ox+i*2,y=oy+j*2,r=(a,b=0)=>rnd(i+a+n*31,j+b,28+n);q(col[min(5,floor(j/15*5+r(3)*.9))],x,y,2,2);
   if(!on(i,j-1))q('#f0ede0',x,y,2,1);if(!on(i-1,j))q('#dedbce',x,y,1,2);if(!on(i,j+1))q('#4a4a46',x,y+1,2,1);if(!on(i+1,j))q('#66655b',x+1,y,1,2);
   if(r(9)<.05)q('#3a3a34',x+(r(5)<.5?0:1),y+1);if(j&&!on(i,j-1)&&r(17)<.2)for(let k=0;k<2+r(21)*5;k++)if(on(i,j+(k>>1)))q(k%2?'#7b452c':'#93583a',x+1,y+k)}
  X+=G[0].length+gap}});
 return{m,w,h,eye:[29*2,6,2,10]}}
function titleArt(t){const a=$('art'),iw=innerWidth,ih=innerHeight;sign||=cutSign();const{m,w,h,eye:[ex,ey,ew,eh]}=sign,s=max(1,floor(min(iw/(w+20),ih/(h*2.05)))),W_=ceil(iw/s),H_=ceil(ih/s);if(a.width!==W_||a.height!==H_){a.width=W_;a.height=H_}
 const c=a.getContext('2d'),x=round((W_-w)/2),y=round(H_*.43-h/2),q=(k,X,Y,p=1,r=1)=>{c.fillStyle=k;c.fillRect(round(X),round(Y),p,r)},T_=still?0:t;q('#0d0e0b',0,0,W_,H_);
 for(let i=0;i<W_*H_/900;i++){c.globalAlpha=.1+i%5*.05;q(i%3?'#8d8a7b':'#5a584e',(i*71.7+T_*(3+i%5*1.6)+sin(T_*.6+i)*3)%W_,(i*37.1+T_*(4+i%4*1.9))%H_)}c.globalAlpha=1;
 c.drawImage(m,x,y);
 // a slow light goes across the plate now and then
 const b=(T_%9)/9*(w+260)-90;for(let j=0;j<h;j++){c.globalCompositeOperation='lighter';c.globalAlpha=.13;const X=round(b-j*.6);for(const[o,n]of[[0,26],[7,12]]){const l=max(0,X+o),e=min(w,X+o+n);for(let i=l;i<e;i++)if(litAt(i,j))q('#fff4d8',x+i,y+j)}}c.globalCompositeOperation='source-over';c.globalAlpha=1;
 // somebody is home
 const e=S?.p?.eyec||'#e04a2c',hit=still?0:thump(),u=still?1:.72+.2*sin(T_*1.3)+.3*hit+(sin(T_*7.1)+sin(T_*11.3)>1.75?-.5:0),X=x+ex,Y=y+ey;for(const[r,k]of[[9+round(6*hit),.05],[6+round(3*hit),.08],[3,.16]]){c.globalAlpha=k*u*(1+hit);for(let j=-r;j<eh+r;j++){const d=j<0?-j:j>=eh?j-eh+1:0,n=round(sqrt(max(0,r*r-d*d)));q(e,X-n,Y+j,ew+n*2)}}c.globalAlpha=1;q('#1a0d09',X,Y,ew,eh);c.globalAlpha=max(.15,u);q(e,X,Y,ew,eh);c.globalAlpha=max(0,u-.3);q('#ffd9c4',X,Y+2,1,eh-5);c.globalAlpha=1}
let signOn=null;const litAt=(i,j)=>{if(signOn?.s!==sign){const d=pixels(sign.m).data;signOn={s:sign,d}}return signOn.d[(j*sign.w+i)*4+3]>0};

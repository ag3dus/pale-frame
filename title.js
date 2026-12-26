// ===== TITLE: the name, and nothing else =====
// Eleven by fifteen, cut from plate like the machines are. The first A is a helmet with the light still on
const TYPE={
 P:['XXXXXXXXXX.','XXXXXXXXXXX','XXXXXXXXXXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXX.','XXX........','XXX........','XXX........','XXX........','.XX........'],
 A:['....XXX....','...XXXXX...','..XXXXXXX..','.XXXXXXXXX.','XXXXX.XXXXX','XXXXX.XXXXX','XXXXX.XXXXX','XXXXX.XXXXX','XXXXX.XXXXX','XXXXXXXXXXX','XXXXXXXXXXX','XXXX...XXXX','XXX.....XXX','XXX.....XXX','XX.......XX'],
 L:['.XX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXX........','XXXXXXXXXX.','XXXXXXXXXXX','XXXXXXXXXXX'],
 E:['XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXX.','XXX........','XXX........','XXX........','XXXXXXXX...','XXXXXXXXX..','XXXXXXXX...','XXX........','XXX........','XXX........','XXXXXXXXXX.','XXXXXXXXXXX','XXXXXXXXXXX'],
 F:['XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXX.','XXX........','XXX........','XXX........','XXXXXXXX...','XXXXXXXXX..','XXXXXXXX...','XXX........','XXX........','XXX........','XXX........','XXX........','.XX........'],
 R:['XXXXXXXXXX.','XXXXXXXXXXX','XXXXXXXXXXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXXXXXXXXXX','XXXXXXXXXXX','XXXXXXXXXX.','XXXXXXX....','XXX.XXXX...','XXX..XXXX..','XXX...XXXX.','XXX....XXXX','.XX.....XX.'],
 M:['XX.......XX','XXX.....XXX','XXXX...XXXX','XXXXX.XXXXX','XXXXXXXXXXX','XXXXXXXXXXX','XXX.XXX.XXX','XXX..X..XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','XXX.....XXX','.XX.....XX.']};
let sign=null; // the letters, drawn once for each shape of window
function cutSign(tall){const L=[['PALE',0,0],['FRAME',tall?0:4*12+7,tall?20:0]],w=(tall?5*12:9*12+7)*2,h=(tall?35:15)*2,m=mk(w,h),c=m.getContext('2d'),col=['#dedbce','#cfcdc4','#bab7aa','#a9a79f','#93917f','#7d7b6e'],q=(k,x,y,a=1,b=1)=>{c.fillStyle=k;c.fillRect(x,y,a,b)};
 for(const[word,X,Y]of L)[...word].forEach((ch,n)=>{const G=TYPE[ch],on=(i,j)=>G[j]?.[i]==='X',ox=(X+(tall&&word==='PALE'?6:0)+n*12)*2,oy=Y*2;
  for(let j=0;j<15;j++)for(let i=0;i<11;i++)if(on(i,j)){const x=ox+i*2,y=oy+j*2,r=(a,b=0)=>rnd(i+a+n*31,j+b,word.length*7+n);q(col[min(5,floor(j/15*5+r(3)*.9))],x,y,2,2);
   if(!on(i,j-1))q('#f0ede0',x,y,2,1);if(!on(i-1,j))q('#dedbce',x,y,1,2);if(!on(i,j+1))q('#4a4a46',x,y+1,2,1);if(!on(i+1,j))q('#66655b',x+1,y,1,2);
   if(r(9)<.05)q('#3a3a34',x+(r(5)<.5?0:1),y+1);if(j&&!on(i,j-1)&&r(17)<.2)for(let k=0;k<2+r(21)*5;k++)if(on(i,j+(k>>1)))q(k%2?'#7b452c':'#93583a',x+1,y+k)}});
 return{m,w,h,tall,eye:[(tall?6:0)*2+12*2+10,8,2,10]}}
function titleArt(t){const a=$('art'),iw=innerWidth,ih=innerHeight,tall=iw<ih*.95;if(sign?.tall!==tall)sign=cutSign(tall);const{m,w,h,eye:[ex,ey,ew,eh]}=sign,s=max(1,floor(min(iw/(w+(tall?20:44)),ih/(h*(tall?2.2:3.4))))),W_=ceil(iw/s),H_=ceil(ih/s);if(a.width!==W_||a.height!==H_){a.width=W_;a.height=H_}
 const c=a.getContext('2d'),x=round((W_-w)/2),y=round(H_*.43-h/2),q=(k,X,Y,p=1,r=1)=>{c.fillStyle=k;c.fillRect(round(X),round(Y),p,r)},T_=still?0:t;q('#0d0e0b',0,0,W_,H_);
 for(let i=0;i<W_*H_/900;i++){c.globalAlpha=.1+i%5*.05;q(i%3?'#8d8a7b':'#5a584e',(i*71.7+T_*(3+i%5*1.6)+sin(T_*.6+i)*3)%W_,(i*37.1+T_*(4+i%4*1.9))%H_)}c.globalAlpha=1;
 c.drawImage(m,x,y);
 // a slow light goes across the plate now and then
 const b=(T_%9)/9*(w+260)-90;for(let j=0;j<h;j++){c.globalCompositeOperation='lighter';c.globalAlpha=.13;const X=round(b-j*.6);for(const[o,n]of[[0,26],[7,12]]){const l=max(0,X+o),e=min(w,X+o+n);for(let i=l;i<e;i++)if(litAt(i,j))q('#fff4d8',x+i,y+j)}}c.globalCompositeOperation='source-over';c.globalAlpha=1;
 // somebody is home
 const e=S?.p?.eyec||'#e04a2c',hit=still?0:thump(),u=still?1:.72+.2*sin(T_*1.3)+.3*hit+(sin(T_*7.1)+sin(T_*11.3)>1.75?-.5:0),X=x+ex,Y=y+ey;for(const[r,k]of[[9+round(6*hit),.05],[6+round(3*hit),.08],[3,.16]]){c.globalAlpha=k*u*(1+hit);for(let j=-r;j<eh+r;j++){const d=j<0?-j:j>=eh?j-eh+1:0,n=round(sqrt(max(0,r*r-d*d)));q(e,X-n,Y+j,ew+n*2)}}c.globalAlpha=1;q('#1a0d09',X,Y,ew,eh);c.globalAlpha=max(.15,u);q(e,X,Y,ew,eh);c.globalAlpha=max(0,u-.3);q('#ffd9c4',X,Y+2,1,eh-5);c.globalAlpha=1}
let signOn=null;const litAt=(i,j)=>{if(signOn?.s!==sign){const d=pixels(sign.m).data;signOn={s:sign,d}}return signOn.d[(j*sign.w+i)*4+3]>0};

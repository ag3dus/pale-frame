// ===== GIANT DETAIL: the panels on every big plate made to read (Andy, Dec 28: light up the giants' panels; no lone specks anywhere). Applies to every plate painted this way: the giants, the bosses and the newer machines =====
// the top and left edge of a plate is one unbroken lit line (it used to glint in random pixels), and on big plates it is a lit steel of its own and the bottom and right edge a dark seam of its own, so the light pass keeps them apart from the plate
// gone: the checker where two shade bands meet, the random light and dark pixels, the rivet dots in the corners and the rust specks on the edges
const GDL={lt:()=>RAMP.iron[0],dk:()=>RAMP.coal[3]};DT.dith=0;DT.rivet=0;
plateRun=function(g,P,r,o){let y0=1e9,y1=-1e9;for(const p of P){y0=min(y0,p[1]);y1=max(y1,p[1])}y0=round(y0);y1=max(y0+1,round(y1));const R=[],T_={},B_={};
 for(let y=y0;y<y1;y++){let a=1e9,b=-1e9;const Y=y+.5;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];if((p[1]<=Y)===(q[1]<=Y))continue;const x=p[0]+(Y-p[1])/(q[1]-p[1])*(q[0]-p[0]);a=min(a,x);b=max(b,x)}if(b>=a)R.push([round(a),max(1,round(b)-round(a)),y])}
 const n=R.length;if(!n)return;let X0=1e9,X1=-1e9,A=0;g.fillStyle=LINE;for(const[x,w,y]of R){g.fillRect(x-1,y,w+2,1);g.fillRect(x,y-1,w,3);X0=min(X0,x);X1=max(X1,x+w);A+=w;for(let i=x;i<x+w;i++){T_[i]??=y;B_[i]=y}}
 const W=X1-X0,far=o.m<0,wide=A/n,C=[r[0],midHex(r[0],r[1]),r[1],midHex(r[1],r[2]),r[2],r[3]],sd=o.sd??round(wide*3+n*7),H_=o.sym?W/2:W,big=!o.nb&&wide>13&&n>15,mid_=wide>6&&n>12,cuts=n>90?[.2,.42,.62,.84]:n>60?[.24,.5,.77]:n>40?[.33,.68]:n>22?[.56]:[],slot=big&&!o.plain&&n>26?.5+rnd(sd,1,3)*.2:0;
 for(const[x,w,y]of R){let c0=null,x0=x;for(let i=x;i<=x+w;i++){let c=null;if(i<x+w){const e=far?X1-1-i:i-X0,u=e/W,h=o.sym?abs(i+.5-(X0+X1)/2):e,v=(y-y0)/n,dl=far?x+w-1-i:i-x,dr=far?i-x:x+w-1-i,du=y-T_[i],dd=B_[i]-y,d=min(dl,dr,du,dd),q=u+.22*(v-.5);
   let t=q<.18?1:q<.44?2:q<.74?3:4;if(DT.dith){const B=[.18,.44,.74];for(const b of B){const dq=(q-b)*W;if(dq>-DT.band&&dq<0&&((i+y)&1))t++;else if(dq>=0&&dq<DT.band&&((i+y)&1)===0)t--}t=max(1,min(4,t))}if(v>.86)t++;
   
   if(w>3){if(big){if(d===4&&min(dl,dr)<w)t=5;else if(d===5&&(dl===5||du===5))t=max(1,t-1);else if(d<4&&d>0)t=max(1,t-(dl<4||du<4?1:0))}
    if(mid_&&!o.plain)for(let k=0;k<cuts.length;k++){const st=max(2,min(7,round(W*.2))),up=(k+(sd&1))&1?-1:1,a0=H_*.34,q_=h<a0?0:h<a0+st?floor(h-a0):st,sy=y0+round(n*cuts[k])+up*(q_-(st>>1)),z=y-sy;if(z===0)t=5;else if(z===1)t=max(1,t-1);else if(k%2===0&&abs(h-H_*.8)<.6&&z<0&&z>-round(n*.12))t=5}
    if(slot&&d>6){const z=y-y0-round(n*slot);if(z>=5&&z<13&&z%3===2&&(o.sym?h<W*.18:dl<w*.55))t=5}
    if(DT.rivet&&big&&!o.plain&&d>=DT.rv&&(dl===DT.rv||dr===DT.rv)&&(du===DT.rv||dd===DT.rv))t=0;else if(DT.rivet&&big&&!o.plain&&d>=DT.rv&&(dl===DT.rv+1||dr===DT.rv-1)&&(du===DT.rv+1||dd===DT.rv-1)&&(dl===DT.rv+1?1:0)+(du===DT.rv+1?1:0)===2)t=5;
    if(!dl||!du)t=0;else if(!dr||!dd)t=5}
   else t=!dl||!du?1:t+1;
   c=t<=0&&big?GDL.lt():t>=5&&big&&(!dr||!dd)?GDL.dk():C[max(0,min(5,t))]}
  if(c!==c0){if(c0){g.fillStyle=c0;g.fillRect(x0,y,i-x0,1)}c0=c;x0=i}}}};
;if(typeof giantPics!=='undefined')giantPics.clear();if(typeof plKeep!=='undefined')plKeep.clear();

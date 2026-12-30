// ===== GIANT LINES: the panels on every giant plate drawn the mecha way (Dec 30) =====
// A panel line follows the three-line rule: straight runs, corners wider than a right angle (45 degree chamfers), open at both ends, never a closed box.
// Each line is a one-pixel scribe in a dark the light pass leaves alone, with a lit pixel on its lower or outer side, the same as the boss shoulders.
// Lines run parallel to the plate's own edges, so they follow the shape. A left-hand part is the exact mirror of its right-hand twin.
// Only giants: the flag is up while a giant draws (its layers or its draw), so bosses, machines and the player keep their own panels.
// skip: plates that carry their own drawn detail over them (the Gantry's cargo crates and their slats), named by their lightest paint
const GLN={on:0,ink:'deep',mg:2,skip:new Set(['#6e4a3a'])};
// a pixel's key in the plan's sets: one number instead of an "x,y" string (much cheaper to build and look up)
const glnK=(x,y)=>(x+4096)*16384+(y+4096),glnX=k=>floor(k/16384)-4096,glnY=k=>k%16384-4096;

// a straight pixel line between two points, every pixel added once
function glnLine(a,b,add){let x0=a[0],y0=a[1];const x1=b[0],y1=b[1],dx=abs(x1-x0),dy=-abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;for(;;){add(x0,y0);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}}

// the scribe pixels of one plate: rows = {y:[x,w]}, T_/B_ = top and bottom row of each column. Returns {dk,lt} as sets of pixel keys (glnK)
function glnPlan(rows,T_,B_,y0,n,X0,X1,wide,far,sym,big,sd){
 const dk=new Set,lt=new Set,S=far?-1:1,mg=big?4:GLN.mg;
 const dOf=(i,y)=>{const s=rows[y];if(!s||i<s[0]||i>=s[0]+s[1]||T_[i]===undefined)return -1;return min(i-s[0],s[0]+s[1]-1-i,y-T_[i],B_[i]-y)};
 const pix=(f,y)=>{y=round(y);const s=rows[y];if(!s)return null;const k=round(f*(s[1]-1));return[far?s[0]+s[1]-1-k:s[0]+k,y]};
 const fracOf=(p)=>{const s=rows[p[1]];if(!s||s[1]<2)return .5;return far?(s[0]+s[1]-1-p[0])/(s[1]-1):(p[0]-s[0])/(s[1]-1)};
 const run=(...P)=>{if(P.some(p=>!p))return 0;const got=[];for(let k=1;k<P.length;k++)glnLine(P[k-1],P[k],(x,y)=>got.push([x,y]));return got};
 const R_=(a,b,c)=>rnd(sd,a,b+c*7);
 const lines=[];
 // a vertical run that steps over toward the far side at 45 degrees, then runs on down
 const rail=()=>{const a=.28+.1*R_(1,2,0),ym=y0+round(n*(.38+.14*R_(2,3,0))),k=max(2,min(6,round(wide*.22))),A=pix(a,y0),B=pix(a,ym);if(!A||!B)return;const C=[B[0]+S*k,ym+k];if(!rows[C[1]])return;const D=pix(fracOf(C),y0+n-1);lines.push(run(A,B,C,D))};
 // down from the top, a chamfer, then across to the far edge
 const ell=()=>{const a=.24+.1*R_(3,4,0),yb=y0+round(n*(.6+.12*R_(4,5,0))),k=max(2,min(5,round(min(wide,n)*.2))),A=pix(a,y0),B=pix(a,yb-k);if(!A||!B)return;const C=[B[0]+S*k,yb];lines.push(run(A,B,C,pix(1,yb)))};
 // across, a 45 degree step down, across again
 const step=(at)=>{const y1=y0+round(n*(at??(.3+.18*R_(5,6,0)))),k=max(2,min(5,round(n*.16))),a=.34+.14*R_(6,7,0),A=pix(0,y1),B=pix(a,y1);if(!A||!B)return;const C=[B[0]+S*k,y1+k];if(!rows[C[1]])return;lines.push(run(A,B,C,pix(1,y1+k)))};
 // a bracket: up at 45, across, down at 45 (pattern 1); flip turns it over for the lower edge
 const bracket=(at,flip)=>{const yt=y0+round(n*at),k=max(2,min(5,round(min(wide,n)*.16))),yl=yt+(flip?-k:k),A=pix(.16,yl);if(!A||!rows[yt])return;const B=[A[0]+S*k,yt];let D;if(sym)D=[X0+X1-1-A[0],yl];else D=pix(.84,yl);if(!D)return;const C=[D[0]-S*k,yt];if((C[0]-B[0])*S<3)return;lines.push(run(A,B,C,D))};
 // two short vent lines in a corner, on the far side (both sides when the plate is symmetric)
 const vent=(at)=>{const yv=y0+round(n*at),P=[];for(const dy of[0,2]){const a=pix(.6,yv+dy),b=pix(.84,yv+dy);if(!a||!b||abs(b[0]-a[0])<3)return;P.push(run(a,b))}const near=new Set;for(const L of lines)if(L)for(const[x,y]of L)for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)near.add(glnK(x+a,y+b));for(const L of P)for(const[x,y]of L)if(near.has(glnK(x,y))||(sym&&near.has(glnK(X0+X1-1-x,y))))return;for(const L of P){if(sym)lines.push(L.map(([x,y])=>[X0+X1-1-x,y]));lines.push(L)}};
 const tall=n>wide*1.35,flat=wide>n*1.35,pick=sd%3;
 if(sym){bracket(.2);if(n>18)bracket(.84,1);if(big)vent(.5)}
 else if(tall){if(sd&1)rail();else ell();if(big)vent(.1)}
 else if(flat){if(sd&1)step();else bracket(.24);if(big)vent(.72)}
 else{if(pick===0){ell();if(big)vent(.12)}else if(pick===1){step();if(big)vent(.76)}else{bracket(.24);if(big)vent(.74)}}
 // keep only what lands inside the plate, clear of its rim
 for(const L of lines){if(!L)continue;for(const[x,y]of L)if(dOf(x,y)>=mg)dk.add(glnK(x,y))}
 // drop crumbs: any piece of line shorter than four pixels goes (no lone specks)
 const seen=new Set;for(const q of[...dk]){if(seen.has(q))continue;const comp=[q],st=[q];seen.add(q);while(st.length){const u=st.pop(),x=glnX(u),y=glnY(u);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const k=glnK(x+a,y+b);if(dk.has(k)&&!seen.has(k)){seen.add(k);comp.push(k);st.push(k)}}}if(comp.length<4)for(const k of comp)dk.delete(k)}
 // the lit side of each scribe: below a run, and on the far side of an upright run
 for(const q of dk){const x=glnX(q),y=glnY(q);const below=glnK(x,y+1);if(!dk.has(below)&&dOf(x,y+1)>=1)lt.add(below);const up=dk.has(glnK(x,y-1))||dk.has(glnK(x,y+1));if(up){let sx=S;if(sym)sx=x<(X0+X1)/2?1:-1;const side=glnK(x+sx,y);if(!dk.has(side)&&dOf(x+sx,y)>=1)lt.add(side)}}
 return{dk,lt}}

// the giant plate painter: the same tones, rim and edge light as before, minus the closed inset ring, the cross cuts and the slots, plus the open lines.
// An edge is lit or dark by which way it faces (its outside neighbours), so a slanted edge is one unbroken line instead of light and dark pixels taking turns
function glnRun(g,P,r,o){let y0=1e9,y1=-1e9;for(const p of P){y0=min(y0,p[1]);y1=max(y1,p[1])}y0=round(y0);y1=max(y0+1,round(y1));const R=[],T_={},B_={},rows={};
 for(let y=y0;y<y1;y++){let a=1e9,b=-1e9;const Y=y+.5;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];if((p[1]<=Y)===(q[1]<=Y))continue;const x=p[0]+(Y-p[1])/(q[1]-p[1])*(q[0]-p[0]);a=min(a,x);b=max(b,x)}if(b>=a){const s=[round(a),max(1,round(b)-round(a)),y];R.push(s);rows[y]=[s[0],s[1]]}}
 const n=R.length;if(!n)return;let X0=1e9,X1=-1e9,A=0;g.fillStyle=LINE;for(const[x,w,y]of R){g.fillRect(x-1,y,w+2,1);g.fillRect(x,y-1,w,3);X0=min(X0,x);X1=max(X1,x+w);A+=w;for(let i=x;i<x+w;i++){T_[i]??=y;B_[i]=y}}
 const W=X1-X0,far=o.m<0,wide=A/n,C=[r[0],midHex(r[0],r[1]),r[1],midHex(r[1],r[2]),r[2],r[3]],sd0=parseInt(o.sd),sd=isNaN(sd0)?round(wide*3+n*7):sd0,big=!o.nb&&wide>13&&n>15,mid_=wide>6&&n>12;
 const ry=R[0][2],plan=mid_&&!o.plain&&!GLN.skip.has(r[0])?glnPlan(rows,T_,B_,ry,n,X0,X1,wide,far,!!o.sym,big,abs(sd)):null;
 for(const[x,w,y]of R){let c0=null,x0=x;for(let i=x;i<=x+w;i++){let c=null;if(i<x+w){const e=far?X1-1-i:i-X0,u=e/W,v=(y-y0)/n,dl=far?x+w-1-i:i-x,dr=far?i-x:x+w-1-i,du=y-T_[i],dd=B_[i]-y,d=min(dl,dr,du,dd),q=u+.22*(v-.5);
   let t=q<.18?1:q<.44?2:q<.74?3:4;if(v>.86)t++;let sc=0;
   if(w>3){if(big&&d<4&&d>0&&(dl<4||du<4))t=max(1,t-1);
    if(plan){const k=glnK(i,y);if(plan.dk.has(k))sc=1;else if(plan.lt.has(k))sc=2}
    if(d===0){let nx=0,ny=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const s=rows[y+b];if(!s||i+a<s[0]||i+a>=s[0]+s[1]){nx+=a;ny+=b}}const sc_=-.6*(far?-nx:nx)-.8*ny;t=sc_>0?0:sc_<0?5:!dl||!du?0:5}}
   else t=!dl||!du?1:t+1;
   c=sc===1&&d>0?(GLN.ink==='deep'?C[5]:GLN.ink):sc===2&&d>0?C[0]:t<=0&&big?GDL.lt():t>=5&&big&&(!dr||!dd)?GDL.dk():C[max(0,min(5,t))]}
  if(c!==c0){if(c0){g.fillStyle=c0;g.fillRect(x0,y,i-x0,1)}c0=c;x0=i}}}}

{const f=plateRun;plateRun=function(g,P,r,o){return GLN.on?glnRun(g,P,r,o||{}):f(g,P,r,o)}}
{const f=plateC;plateC=function(P,r,o={}){return GLN.on&&!o.flat&&!o.bare?f(P,r,{...o,sd:(o.sd??'')+'g'}):f(P,r,o)}}
{const up=fn=>function(){const s=GLN.on;GLN.on=1;try{return fn.apply(this,arguments)}finally{GLN.on=s}};
 for(const k in GIANTS){const D=GIANTS[k];if(typeof D.draw==='function')D.draw=up(D.draw);if(typeof D.layers==='function'){const L=D.layers;D.layers=function(G){const out=L.apply(this,arguments);return Array.isArray(out)?out.map(q=>Array.isArray(q)&&typeof q[1]==='function'?[q[0],up(q[1]),...q.slice(2)]:q):out}}}}
if(typeof giantPics!=='undefined')giantPics.clear();if(typeof plKeep!=='undefined')plKeep.clear();

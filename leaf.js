// ===== LEAF: every picture the game makes, kept in the game's own memory =====
// A page can ask a browser for the pixels of a canvas back, but it can't trust the answer. Privacy tools and private windows smear it, blank it or refuse it, and whatever was built from it came out smeared,
// or with a piece missing. So nothing here is ever asked back. A leaf holds its own pixels, has a pen that draws like a canvas does, and is only ever copied out to the screen, one way.
const INKS=new Map;let astray=0; // astray = how often something reached for a picture that isn't a leaf. Has to stay 0
// a color as the four bytes of a pixel: red lowest, alpha on top
function inkNo(s){let v=INKS.get(s);if(v!==undefined)return v;let r=0,g=0,b=0,a=255;if(s[0]==='#'){const h=s.length<6?[...s.slice(1)].map(c=>c+c).join(''):s.slice(1),n=parseInt(h.slice(0,6),16);r=n>>16;g=n>>8&255;b=n&255;if(h.length>6)a=parseInt(h.slice(6),16)}
 else{const m=s.match(/[\d.]+%?/g)||[],n=i=>max(0,min(255,round(m[i].endsWith('%')?parseFloat(m[i])*2.55:+m[i])));if(m.length<3){a=0;astray++}else{r=n(0);g=n(1);b=n(2);if(m.length>3)a=max(0,min(255,round((m[3].endsWith('%')?parseFloat(m[3])/100:+m[3])*255)))}}
 if(INKS.size>6000)INKS.clear();INKS.set(s,v=(a<<24|b<<16|g<<8|r)>>>0);return v}
const MIXES={'source-over':0,'source-atop':1,'destination-out':2,'destination-in':3,'source-in':4,copy:5,lighter:6,'destination-over':7};
// one pixel laid on another. s = the color on top, k = how strongly it covers, 0 to 1
function mixPx(px,n,s,k,op){const d=px[n],da=(d>>>24)/255;let A,u,v;
 switch(op){
  case 0:if(k<=0)return;A=k+da*(1-k);u=k;v=da*(1-k);break;
  case 1:if(k<=0||!da)return;A=da;u=k*da;v=da*(1-k);break;
  case 2:if(k<=0||!da)return;A=da*(1-k);u=0;v=A;break;
  case 3:A=da*k;u=0;v=A;break;
  case 4:A=da*k;u=A;v=0;break;
  case 5:A=k;u=k;v=0;break;
  case 6:if(k<=0)return;A=min(1,k+da);u=k;v=da;break;
  default:if(da>=1)return;A=da+k*(1-da);u=k*(1-da);v=da}
 if(A<=.002){px[n]=0;return}const c=q=>min(255,((s>>>q&255)*u+(d>>>q&255)*v)/A+.5|0);px[n]=(min(255,A*255+.5|0)<<24|c(16)<<16|c(8)<<8|c(0))>>>0}
class Pen{
 constructor(leaf){this.canvas=leaf;this.reset()}
 reset(){const L=this.canvas;this.a=this.d=1;this.b=this.c=this.e=this.f=0;this.globalAlpha=1;this.ink=0xff000000;this.style='#000000';this.op=0;this.mode='source-over';this.imageSmoothingEnabled=true;this.l=this.t=0;this.r=L.w;this.bt=L.h;this.hole=null;this.way=[];this.old=[]}
 get fillStyle(){return this.style}
 set fillStyle(s){if(typeof s!=='string'){astray++;return}this.style=s;this.ink=inkNo(s)}
 get globalCompositeOperation(){return this.mode}
 set globalCompositeOperation(m){const n=MIXES[m];if(n===undefined){astray++;return}this.op=n;this.mode=m}
 save(){const{a,b,c,d,e,f,globalAlpha,ink,style,op,mode,imageSmoothingEnabled,l,t,r,bt,hole}=this;this.old.push({a,b,c,d,e,f,globalAlpha,ink,style,op,mode,imageSmoothingEnabled,l,t,r,bt,hole})}
 restore(){const o=this.old.pop();if(o)Object.assign(this,o)}
 translate(x,y){this.e+=this.a*x+this.c*y;this.f+=this.b*x+this.d*y}
 scale(x,y){this.a*=x;this.b*=x;this.c*=y;this.d*=y}
 rotate(q){const s=sin(q),c=cos(q),{a,b,c:c_,d}=this;this.a=a*c+c_*s;this.b=b*c+d*s;this.c=c_*c-a*s;this.d=d*c-b*s}
 transform(a,b,c,d,e,f){const o=this,A=o.a,B=o.b,C_=o.c,D_=o.d;o.e+=A*e+C_*f;o.f+=B*e+D_*f;o.a=A*a+C_*b;o.b=B*a+D_*b;o.c=A*c+C_*d;o.d=B*c+D_*d}
 setTransform(a=1,b=0,c=0,d=1,e=0,f=0){if(typeof a==='object')({a,b,c,d,e,f}=a);Object.assign(this,{a,b,c,d,e,f})}
 resetTransform(){this.setTransform()}
 getTransform(){const{a,b,c,d,e,f}=this;return{a,b,c,d,e,f}}
 // the stretch l..r, t..b in whole pixels, all one color
 slab(l,t,r,b,s,k){const L=this.canvas,op=this.op;if(op>2&&op<6)this.outside(l,t,r,b);l=max(l,this.l);t=max(t,this.t);r=min(r,this.r);b=min(b,this.bt);if(!(l<r&&t<b))return;L.mark(l,t,r,b);const px=L.px,w=L.w,hole=this.hole;
  if(!hole&&k>=1&&(op===0||op===2||op===5)){if(op===2)s=0;for(let y=t;y<b;y++){const o=y*w;if(r-l>12)px.fill(s,o+l,o+r);else for(let x=l;x<r;x++)px[o+x]=s}return}
  if(op===1&&k>=1&&!hole){for(let y=t;y<b;y++)for(let n=y*w+l,e=n+r-l;n<e;n++){const d=px[n];if(d>=0xff000000)px[n]=s;else if(d)mixPx(px,n,s,k,1)}return}
  for(let y=t;y<b;y++)for(let x=l,n=y*w+l;x<r;x++,n++)if(!hole||hole[n])mixPx(px,n,s,k,op)}
 // 'copy', 'source-in' and 'destination-in' also clear everything they don't touch
 outside(l,t,r,b){const o=this.op,z=(a,b_,c,d)=>{this.op=2;this.slab(a,b_,c,d,0xff000000,1)};l=max(l,this.l);t=max(t,this.t);r=min(r,this.r);b=min(b,this.bt);if(!(l<r&&t<b))z(this.l,this.t,this.r,this.bt);else{z(this.l,this.t,this.r,t);z(this.l,b,this.r,this.bt);z(this.l,t,l,b);z(r,t,this.r,b)}this.op=o}
 fillRect(x,y,w,h){const s=this.ink,k=this.globalAlpha*(s>>>24)/255;this.block(x,y,w,h,s,k)}
 clearRect(x,y,w,h){const o=this.op;this.op=2;this.block(x,y,w,h,0xff000000,1);this.op=o}
 block(x,y,w,h,s,k){if(this.b||this.c){const o=this.way;this.way=[];this.rect(x,y,w,h);this.flood(s,k);this.way=o;return}
  let l=x*this.a+this.e,t=y*this.d+this.f,r=l+w*this.a,b=t+h*this.d;if(r<l)[l,r]=[r,l];if(b<t)[t,b]=[b,t];if(!(l<r&&t<b))return;
  const L=round(l),T_=round(t),R=round(r),B=round(b);if(abs(l-L)<.002&&abs(t-T_)<.002&&abs(r-R)<.002&&abs(b-B)<.002){this.slab(L,T_,R,B,s,k);return}
  // an edge between two pixels covers each of them in part, as on a canvas
  for(let j=floor(t);j<b;j++){const v=min(j+1,b)-max(j,t);if(v<.002)continue;const a=ceil(l-.002),e=floor(r+.002),K_=k*v;if(a>r||e<l||a>e){this.slab(floor(l),j,floor(l)+1,j+1,s,K_*(r-l));continue}if(a-l>.002)this.slab(a-1,j,a,j+1,s,K_*(a-l));if(e>a)this.slab(a,j,e,j+1,s,K_);if(r-e>.002)this.slab(e,j,e+1,j+1,s,K_*(r-e))}}
 drawImage(im,...q){if(!im.px){astray++;return}let sx=0,sy=0,sw=im.w,sh=im.h,x,y,w=sw,h=sh;if(q.length>4)[sx,sy,sw,sh,x,y,w,h]=q;else if(q.length>2)[x,y,w,h]=q;else[x,y]=q;if(!sw||!sh)return;const op=this.op,k=this.globalAlpha;
  if(op>2&&op<6){const L=this.canvas,o=new Leaf(L.w,L.h),p=o.getContext();p.setTransform(this.a,this.b,this.c,this.d,this.e,this.f);p.drawImage(im,sx,sy,sw,sh,x,y,w,h);L.mark(this.l,this.t,this.r,this.bt);for(let j=this.t;j<this.bt;j++)for(let i=this.l,n=j*L.w+i;i<this.r;i++,n++)if(!this.hole||this.hole[n])mixPx(L.px,n,o.px[n],k*(o.px[n]>>>24)/255,op);return}
  const L=this.canvas,px=L.px,W_=L.w,hole=this.hole,P=im===L?px.slice():im.px,M=im.w,N=im.h,{a,b,c,d}=this,e=this.e+a*x+c*y,f=this.f+b*x+d*y,fast=!hole&&k>=1&&op===0; // from here on (0,0) is the picture's own corner
  if(!b&&!c&&abs(a)===1&&abs(d)===1&&w===sw&&h===sh){ // straight, or mirrored
   const u=ceil((a>0?e:e-w)-.5),v=ceil((d>0?f:f-h)-.5);let l=max(u,this.l),r=min(u+w,this.r),t=max(v,this.t),B=min(v+h,this.bt);const X0=floor(sx+.5)+(a>0?-u:u+w-1),Y0=floor(sy+.5)+(d>0?-v:v+h-1);
   if(a>0){l=max(l,-X0);r=min(r,M-X0)}else{r=min(r,X0+1);l=max(l,X0-M+1)}if(!(l<r&&t<B))return;L.mark(l,t,r,B);
   for(let j=t;j<B;j++){const J=Y0+(d>0?j:-j);if(J<0||J>=N)continue;let n=j*W_+l,m=J*M+X0+(a>0?l:-l);for(let i=l;i<r;i++,n++,m+=a){const s=P[m],q=s>>>24;if(!q)continue;if(fast&&q===255)px[n]=s;else if(!hole||hole[n])mixPx(px,n,s,k*q/255,op)}}return}
  const D_=a*d-b*c;if(!D_)return;const xs=[e,e+a*w,e+c*h,e+a*w+c*h],ys=[f,f+b*w,f+d*h,f+b*w+d*h],l=max(this.l,floor(min(...xs))),r=min(this.r,ceil(max(...xs))),t=max(this.t,floor(min(...ys))),B=min(this.bt,ceil(max(...ys)));if(!(l<r&&t<B))return;L.mark(l,t,r,B);
  const kx=sw/w,ky=sh/h,ux=d/D_*kx,uy=-c/D_*kx,vx=-b/D_*ky,vy=a/D_*ky;
  for(let j=t;j<B;j++){let U=(l+.5-e)*ux+(j+.5-f)*uy,V=(l+.5-e)*vx+(j+.5-f)*vy,n=j*W_+l;for(let i=l;i<r;i++,n++,U+=ux,V+=vx){if(U<0||V<0||U>=sw||V>=sh)continue;const I=floor(U+sx),J=floor(V+sy);if(I<0||J<0||I>=M||J>=N)continue;const s=P[J*M+I],q=s>>>24;if(!q)continue;if(fast&&q===255)px[n]=s;else if(!hole||hole[n])mixPx(px,n,s,k*q/255,op)}}}
 // outlines: corner after corner, already in pixels
 beginPath(){this.way=[]}
 at(x,y){return[x*this.a+y*this.c+this.e,x*this.b+y*this.d+this.f]}
 moveTo(x,y){this.way.push([this.at(x,y)])}
 lineTo(x,y){if(!this.way.length)this.moveTo(x,y);else this.way[this.way.length-1].push(this.at(x,y))}
 closePath(){const p=this.way[this.way.length-1];if(p?.length)this.way.push([p[0]])}
 rect(x,y,w,h){this.way.push([this.at(x,y),this.at(x+w,y),this.at(x+w,y+h),this.at(x,y+h)],[this.at(x,y)])}
 ellipse(x,y,p,q,o,a0,a1,back){let s=a1-a0;if(abs(s)>PI*2)s=Math.sign(s)*PI*2;if(back&&s>0)s-=PI*2;if(!back&&s<0)s+=PI*2;const n=max(8,ceil(max(p,q)*abs(s)/2)),c=cos(o),z=sin(o);for(let i=0;i<=n;i++){const a=a0+s*i/n,u=cos(a)*p,v=sin(a)*q;this.lineTo(x+u*c-v*z,y+u*z+v*c)}}
 arc(x,y,r,a0,a1,back){this.ellipse(x,y,r,r,0,a0,a1,back)}
 // every row of pixels the outline holds: f(row, first, last + 1)
 rows(f){const E=[];let t=1e9,b=-1e9;for(const p of this.way)if(p.length>2)p.forEach((q,i)=>{const o=p[(i+1)%p.length];if(q[1]===o[1])return;E.push(q[1]<o[1]?[...q,...o,1]:[...o,...q,-1]);t=min(t,q[1],o[1]);b=max(b,q[1],o[1])});
  for(let j=max(this.t,floor(t));j<min(this.bt,ceil(b));j++){const y=j+.5,X=[];for(const[x0,y0,x1,y1,s]of E)if(y>=y0&&y<y1)X.push([x0+(x1-x0)*(y-y0)/(y1-y0),s]);X.sort((p,q)=>p[0]-q[0]);let n=0;for(let i=0;i<X.length-1;i++){n+=X[i][1];if(n)f(j,ceil(X[i][0]-.5),ceil(X[i+1][0]-.5))}}}
 flood(s,k){this.rows((j,l,r)=>{if(r>l)this.slab(l,j,r,j+1,s,k)})}
 fill(){const s=this.ink;this.flood(s,this.globalAlpha*(s>>>24)/255)}
 clip(){const p=this.way[0];if(this.way.length<3&&p?.length===4&&!this.b&&!this.c){const l=min(p[0][0],p[2][0]),r=max(p[0][0],p[2][0]),t=min(p[0][1],p[2][1]),b=max(p[0][1],p[2][1]);this.l=max(this.l,round(l));this.r=min(this.r,round(r));this.t=max(this.t,round(t));this.bt=min(this.bt,round(b));return}
  const L=this.canvas,o=this.hole,m=new Uint8Array(L.w*L.h);this.rows((j,l,r)=>{for(let i=max(l,this.l);i<min(r,this.r);i++)if(!o||o[j*L.w+i])m[j*L.w+i]=1});this.hole=m}
 createImageData(w,h){return{width:w,height:h,data:new Uint8ClampedArray(w*h*4)}}
 getImageData(x,y,w,h){const L=this.canvas,o=new Uint32Array(w*h),l=max(0,-x),r=min(w,L.w-x);if(r>l)for(let j=max(0,-y);j<min(h,L.h-y);j++)o.set(L.px.subarray((y+j)*L.w+x+l,(y+j)*L.w+x+r),j*w+l);return{width:w,height:h,data:new Uint8ClampedArray(o.buffer)}}
 putImageData(im,x,y,l=0,t=0,w=im.width,h=im.height){const L=this.canvas,D_=new Uint32Array(im.data.buffer),W_=im.width;const a=max(0,l,-x),b=min(im.width,l+w,L.w-x),c=max(0,t,-y),d=min(im.height,t+h,L.h-y);if(!(a<b&&c<d))return;L.mark(x+a,y+c,x+b,y+d);for(let j=c;j<d;j++)L.px.set(D_.subarray(j*W_+a,j*W_+b),(y+j)*L.w+x+a)}
 // a leaf has no lines and no letters
 stroke(){astray++}strokeRect(){astray++}fillText(){astray++}
}
class Leaf{
 constructor(w,h,desk_=0){this.w=0;this.h=0;this.ver=0;this.cuts=null;this.kind=desk_;this.pen=null;this.tw=null;this.size(w,h)}
 size(w,h){this.w=max(0,w|0);this.h=max(0,h|0);this.px=new Uint32Array(this.w*this.h);this.im=null;this.tw=null;this.cuts=null;this.ver++;this.l=this.t=0;this.r=this.w;this.b=this.h;this.pen?.reset()}
 get width(){return this.w}set width(v){this.size(v,this.h)}
 get height(){return this.h}set height(v){this.size(this.w,v)}
 getContext(){return this.pen||(this.pen=new Pen(this))}
 mark(l,t,r,b){this.ver++;if(l<this.l)this.l=l;if(t<this.t)this.t=t;if(r>this.r)this.r=r;if(b>this.b)this.b=b}
 // the copy a real canvas can draw from. Only what changed since the last time is sent over
 dots(){return this.im||(this.im=new ImageData(this.px.length?new Uint8ClampedArray(this.px.buffer):new Uint8ClampedArray(4),max(1,this.w),max(1,this.h)))}
 // a desk is big and changes for every machine: when only a corner of it is wanted, that corner goes over on a small sheet
 cut(x,y,w,h){const n=w<=64&&h<=96?0:w<=128&&h<=128?1:-1;if(n<0)return null;const c=this.cuts||(this.cuts=[null,null]),k=x+','+y+','+w+','+h+','+this.ver,q=c[n]||(c[n]={im:sheet(n?128:64,n?128:96,2),k:''});if(q.k!==k){q.k=k;q.im.getContext('2d',SOFT).putImageData(this.dots(),-x,-y,x,y,w,h)}return q.im}
 out(){const n=max(1,this.w),m=max(1,this.h);if(!this.tw){this.tw=sheet(n,m,this.kind);this.dots();this.l=this.t=0;this.r=this.w;this.b=this.h}
  if(this.r>this.l&&this.b>this.t){this.tw.getContext('2d',SOFT).putImageData(this.im,0,0,this.l,this.t,this.r-this.l,this.b-this.t)}this.l=this.w;this.t=this.h;this.r=this.b=0;return this.tw}
}
for(const C of[self.CanvasRenderingContext2D,self.OffscreenCanvasRenderingContext2D])if(C){const d=C.prototype.drawImage;C.prototype.drawImage=function(im,...a){if(!(im instanceof Leaf))return d.call(this,im,...a);
 if(im.kind===2&&a.length===8&&a[2]===a[6]&&a[3]===a[7]&&a[0]>=0&&a[1]>=0&&a.every((v,i)=>i>3||v===floor(v))){const c=im.cut(a[0],a[1],a[2],a[3]);if(c)return d.call(this,c,0,0,a[2],a[3],a[4],a[5],a[6],a[7])}return d.call(this,im.out(),...a)}}

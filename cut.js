// ===== CUT: slow-motion slicing of a nearly dead machine, and bodies that come apart along the cuts =====
const CUTS=14,CUTT=3.2;                  // most cuts in one go, and seconds of slow motion
let cut=null;                            // {e, t, lines, pieces, core, ...} while time is slowed
const canCut=e=>!e.dead&&LIMBS(e)&&e.st!=='under'&&e.st!=='idle'&&e.st!=='intro'&&e.hp<e.mx*(FOES[e.k].boss?.08:.35);
function cutTarget(){const p=S.p;if(cut||rip||p.over||p.jump>0)return null;let b=null,m=1e9;for(const e of S.E){if(!canCut(e))continue;const d=hypot(e.x-p.x,e.y-p.y);if(d<FOES[e.k].r+36&&d<m&&(d<24||sees(p,e))){m=d;b=e}}return b}

// ---- cutting a picture into pieces. A line is {x, y, c}: x and y the normal, c its offset ----
const inkOf=im=>im.getContext('2d').getImageData(0,0,im.width,im.height);
function carve(ink,lines,raw=.75){ // raw = how wide the wet edge of a cut is
const{width:w,height:h,data:d}=ink,m=new Map;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const n=(j*w+i)*4;if(!d[n+3])continue;let key=0,edge=9;lines.forEach((l,q)=>{const s=l.x*i+l.y*j-l.c;if(s>0)key|=1<<q;edge=min(edge,abs(s))});let P=m.get(key);if(!P)m.set(key,P={key,px:[],x0:w,y0:h,x1:0,y1:0});P.px.push(i,j,n,edge<raw?1:0);P.x0=min(P.x0,i);P.y0=min(P.y0,j);P.x1=max(P.x1,i);P.y1=max(P.y1,j)}
 const out=[];for(const P of m.values()){if(P.px.length<8)continue;const c=mk(P.x1-P.x0+1,P.y1-P.y0+1),x=c.getContext('2d');for(let q=0;q<P.px.length;q+=4){const i=P.px[q],j=P.px[q+1],n=P.px[q+2];x.fillStyle=P.px[q+3]?rnd(i,j,3)<.4?BLOOD[2]:RAMP.flesh[floor(rnd(i,j,4)*2)]:`rgb(${d[n]},${d[n+1]},${d[n+2]})`;x.fillRect(i-P.x0,j-P.y0,1,1)}
  out.push({im:c,x:P.x0,y:P.y0,cx:P.x0+c.width/2,cy:P.y0+c.height/2,n:P.px.length/4,dir:lines.map((l,q)=>P.key>>q&1?1:-1)})}
 return out}
// throw the pieces of a machine across the floor
function scatterPieces(e,o,pieces,lines,force,a){for(const q of pieces){let vx=0,vy=0;lines.forEach((l,i)=>{vx+=l.x*q.dir[i];vy+=l.y*q.dir[i]});const L=hypot(vx,vy)||1,v=force*rr(.6,1.2);if(gibs.length>=240)break;
  gibs.push({x:o.x+q.cx,y:e.y+rr(-2,3),z:max(2,e.y+FOES[e.k].r-(o.y+q.cy)),im:q.im,vx:vx/L*v+cos(a)*force*.6,vy:vy/L*v*.4+sin(a)*force*.4,vz:rr(20,80)-vy/L*30,r:0,vr:rr(-5,5)*(vx<0?-1:1),big:q.n>60,bit:1})}}
const bodyPic=e=>{const k=skin(e),qa=quad(e.dir,e.qa),dir=FOES[e.k].boss?0:facing(qa),flip=dir===2&&cos(qa)<0,src=mech(k,dir,'x',0,0,'A'+(e.lost||'')),im=mk(src.width,src.height),x=im.getContext('2d');if(flip){x.translate(src.width,0);x.scale(-1,1)}x.drawImage(src,0,0);const q=skel(k,dir,'x');return{im,x:e.x-src.width/2,y:e.y+FOES[e.k].r-base(src)+2+sinkOf(e),core:[flip?src.width-q.tx:q.tx,q.top+q.o.th*.5]}};
// one clean cut at the moment of death: through the waist, or shoulder to hip
fx.bisect=(e,a,n=1)=>{const o=bodyPic(e),lines=[];for(let k=0;k<n;k++){const b=n>1?random()*PI:pick([0,0,.5,-.5])+rr(-.12,.12),x=-sin(b),y=cos(b);lines.push({x,y,c:x*o.core[0]+y*(o.core[1]+(n>1?rr(-6,6):b*b<.05?5:0))})}
 scatterPieces(e,o,carve(inkOf(o.im),lines),lines,n>1?120:55,a);for(let k=0;k<3;k++)fx.blood(e.x,e.y,a+rr(-1,1),14,14);fx.pool(e.x,e.y+3,14);snd('tear')};

function startCut(e){const p=S.p,f=FOES[e.k],a=atan2(p.y-e.y,p.x-e.x),o=bodyPic(e);move(p,(e.x+cos(a)*(f.r+17)-p.x),(e.y+sin(a)*(f.r+14)-p.y),4.5);
 cut={e,t:CUTT,n:0,o,ink:inkOf(o.im),lines:[],pieces:[],age:[],flash:[],core:[o.core[0]+rr(-2,2),o.core[1]+rr(-2,2)],got:0,down:null,last:-1,z:0};cut.pieces=carve(cut.ink,[]);
 p.face=a+PI;p.sw=-1;p.pw=p.gd=p.run=p.lnd=p.par=p.pf=0;p.dash=0;hum(1,CUTT);p.vx=p.vy=0;held=held2=false;down.l=down.r=0;for(const k in want)want[k]=0;snd('slowin');rings=[];nums=[];puffs=[];$('hud').classList.add('cutting');$('cutui').classList.add('on');$('cutui').querySelector('span').textContent=TOUCH?'Swipe to cut. Hit the lit core.':'Drag or click to cut. Hit the lit core. F to finish.'}
const cutPoint=e=>{const x=e.clientX/innerWidth*VW,y=e.clientY/innerHeight*VH,z=1+zoom+cut.z;return[cam.x+VW/2+(x-VW/2)/z,cam.y+VH/2+(y-VH/2)/z]};
function slash(x1,y1,x2,y2){const c=cut,o=c.o;if(c.lines.length>=CUTS)return;const L=hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/L,ny=(x2-x1)/L,l={x:nx,y:ny,c:nx*(x1-o.x)+ny*(y1-o.y)},a=atan2(y2-y1,x2-x1),mx=o.x+o.core[0],my=o.y+o.core[1],u=(mx-x1)*cos(a)+(my-y1)*sin(a),px=x1+cos(a)*u,py=y1+sin(a)*u;
 c.flash.push({x:px,y:py,a,t:.22});c.last=c.t;S.p.cb=c.n%2;c.n++;snd('slice',c.n);
 const {width:w,height:h,data:d}=c.ink;let s=0,n=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]){n++;if(l.x*i+l.y*j>l.c)s++}
 if(s<12||n-s<12)return; // missed the body
 c.lines.push(l);c.age.push(0);c.pieces=carve(c.ink,c.lines);fx.shake(3);for(const q of[a,a+PI])fx.blood(px,c.e.y,q,6,c.e.y-py);fx.sparks(px,py,a,4);snd('flesh');
 if(!c.got&&abs(l.x*c.core[0]+l.y*c.core[1]-l.c)<2.6){c.got=1;snd('core');fx.sparks(o.x+c.core[0],o.y+c.core[1],a+PI/2,12)}
 if(c.lines.length>=CUTS)c.t=min(c.t,.35)}
// a click or key press with no drag still cuts, at a new angle each time
function chop(x,y){const c=cut,a=[-.5,.6,-1.2,.1,1.1,-.2,-.85,.9][c.n%8],o=c.o;if(x===undefined){x=o.x+o.core[0]+rr(-3,3);y=o.y+o.core[1]+rr(-7,9)}slash(x-cos(a)*30,y-sin(a)*30,x+cos(a)*30,y+sin(a)*30)}
function cutDown(e){cut.down=[...cutPoint(e),0]}
function cutMove(e){const d=cut.down;if(!d)return;const[x,y]=cutPoint(e);if(hypot(x-d[0],y-d[1])>(MECH[cut.e.k].big?60:30)){slash(d[0],d[1],x,y);cut.down=[x,y,1]}}
function cutUp(e){const d=cut.down;if(!d)return;const[x,y]=cutPoint(e);cut.down=null;hypot(x-d[0],y-d[1])>7?slash(d[0],d[1],x,y):d[2]||chop(x,y)}
function cutStep(dt){const c=cut,p=S.p;c.t-=dt;c.z+=(((MECH[c.e.k].big?.35:1.1)*(still?.5:1))-c.z)*min(1,dt*9);p.inv_t=.6;for(let i=0;i<c.age.length;i++)c.age[i]+=dt;c.flash=c.flash.filter(q=>(q.t-=dt)>0);p.sw=c.last-c.t<.13&&c.last>0?D.w.hit:-1;
 $('cutui').querySelector('i').style.width=max(0,c.t/CUTT*100)+'%';$('cutui').querySelector('b').textContent=c.lines.length;if(c.t<=0||c.e.dead)endCut()}
function endCut(){const c=cut,e=c.e,p=S.p,n=c.lines.length,a=atan2(e.y-p.y,e.x-p.x);cut=null;hum(0);zoom=max(zoom,c.z);p.sw=-1;p.inv_t=.7;$('cutui').classList.remove('on');$('hud').classList.remove('cutting');if(!n||e.dead){if(!e.dead)e.stun=max(e.stun,.6);return}
 // thinner wet edges for the pieces on the floor, so you can still see what they were
 scatterPieces(e,c.o,carve(c.ink,c.lines,.3),c.lines,56+n*4,a);for(let k=0;k<min(5,n+1);k++)fx.blood(e.x,e.y,random()*6.3,9,16);fx.pool(e.x,e.y+4,16);fx.shake(9);fx.stop(.07);slowT=max(slowT,.35);snd('apart',n);
 p.torn=(p.torn||0)+1;job('limbs');fx.num(e.x,e.y-44,n+(n===1?' cut':' cuts'),'#e8b45a',1);
 if(c.got){p.hp=min(D.hp,p.hp+D.hp*.12);p.pr=min(D.pr,p.pr+25);fx.num(p.x,p.y-26,'Core taken','#ffb35c');fx.ring(p.x,p.y,22,'#ffb35c')}
 if(n>=3&&!FOES[e.k].boss)dropPart(e,pick(['arm','head','leg']),min(3,(e.el?1:0)+(n>=9?1:0)+(random()<.2?1:0)),a);
 e.hp=0;kill(e,{from:p,sliced:n})}

function drawCut(){const c=cut,o=c.o,k_=1.5/sqrt(max(1,c.lines.length)),j=still?0:sin(clock*90)*.3;g.save();
 for(const q of c.pieces){let x=0,y=0;c.lines.forEach((l,i)=>{const s=min(4.5,c.age[i]*22+c.age[i]*.9)*q.dir[i]*k_;x+=l.x*s;y+=l.y*s});g.drawImage(q.im,round((o.x+q.x+x+j)*2)/2,round((o.y+q.y+y)*2)/2)}
 if(!c.got){const x=round(o.x+c.core[0]),y=round(o.y+c.core[1]),r=4+(still?0:sin(clock*12));box('#ff9a3c',x-1,y-1,3,3);box('#fff3d0',x,y,1,1);for(const i of[-1,1])for(const k of[-1,1]){box('#ffcf8a',x+i*r-(i>0?1:0),y+k*r,2,1);box('#ffcf8a',x+i*r,y+k*r-(k>0?1:0),1,2)}}
 for(const f of c.flash){const u=f.t/.22,L=MECH[c.e.k].big?90:52;g.globalAlpha=u;for(let d=-L;d<L;d++){const w=(1-abs(d)/L)*2.6*u;g.fillStyle=w>1.3?'#fffdf2':'#f0c9a0';g.fillRect(f.x+cos(f.a)*d-w/2,f.y+sin(f.a)*d-w/2,max(.6,w),max(.6,w))}}
 if(c.down&&aim.on){g.globalAlpha=.6;const x=cam.x+VW/2+(aim.x-VW/2)/(1+zoom+c.z),y=cam.y+VH/2+(aim.y-VH/2)/(1+zoom+c.z),L=hypot(x-c.down[0],y-c.down[1]),a=atan2(y-c.down[1],x-c.down[0]);for(let d=0;d<L;d+=3)box('#e9e6d8',c.down[0]+cos(a)*d,c.down[1]+sin(a)*d,1,1)}
 g.restore();g.globalAlpha=1}

// ===== LIGHT: line of sight, cast shadows, wall lamps and the fog of war. Draws only, never changes the rules =====
// you are taller than a crate: light and eyes go over low things, and through glass and wire
const SEEOVER=new Set([CRATE,TANK,FENCE,GLASS,STUFF,MEAT]),opaque=(x,y)=>{const m=at(x,y);if(S.zone===3)return m<0||m===HULL||m===GATE||m===PANEL||m===ROCK;return m!==0&&!SEEOVER.has(m)&&!(m===STEEL&&TALL[builtOn(x,y)?.k])};
const VIEWR=250,vt=new Uint8Array(W*H);         // vt = tiles the hero can see right now
const fogc=onChip(10,10),fg=fogc.getContext('2d'),seenC=sheet(W,H),sc=seenC.getContext('2d');
// Fan of rays from a point, stopped by blocks. mark collects every open tile the rays cross.
const walled=(x,y)=>{const m=at(x,y);return m!==0&&(m<=PANEL||m===CONC||m===HULL||m===GATE||m===PIPE||m===VEIN)};
function fan(x0,y0,R,N,mark,stop=opaque){const P=new Float32Array(N*2),i0=floor(x0/T),j0=floor(y0/T);mark.add(j0*W+i0);
 for(let k=0;k<N;k++){const a=k/N*PI*2,dx=cos(a)||1e-9,dy=sin(a)||1e-9,sx=dx>0?1:-1,sy=dy>0?1:-1,ax=T/abs(dx),ay=T/abs(dy);let i=i0,j=j0,tx=((i+(dx>0))*T-x0)/dx,ty=((j+(dy>0))*T-y0)/dy,t=0;
  for(;;){if(tx<ty){t=tx;tx+=ax;i+=sx}else{t=ty;ty+=ay;j+=sy}if(t>=R){t=R;break}if(stop(i,j))break;mark.add(j*W+i)}P[k*2]=x0+dx*t;P[k*2+1]=y0+dy*t}
 return P}
// blocks that face any of those open tiles are lit as whole blocks, so rooms keep their walls. A machine or a wagon is one thing: see any side of it and you see all of it
const hallIn=(x,y)=>x>AR.x&&x<AR.x+AR.w-1&&y>AR.y&&y<AR.y+AR.h-1;
function faces(open){const w=new Set,front=new Set;for(const n of open){const x=n%W,y=(n-x)/W;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)if((i||j)&&at(x+i,y+j)>0){w.add((y+j)*W+x+i);const b=builtOn(x+i,y+j);if(b)front.add(b)}}for(const b of front)for(let j=0;j<BUILT[b.k].h;j++)for(let i=0;i<BUILT[b.k].w;i++)w.add((b.y+j)*W+b.x+i);
 for(const n of[...w]){const x=n%W,y=(n-x)/W;if(hallIn(x,y))for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const X=x+i,Y=y+j;if(!hallIn(X,Y)&&at(X,Y)>0)w.add(Y*W+X)}}
 const n=(AR.y+AR.h/2)*W+AR.x;if(S.t[n]===GATE&&[0,1,W,W+1,-W,1-W].some(k=>w.has(n+k)))for(let j=-2;j<3;j++){w.add(n+j*W);w.add(n+j*W+1)}return w}
function litPath(P,walls){const q=new Path2D;q.moveTo(P[0],P[1]);for(let k=2;k<P.length;k+=2)q.lineTo(P[k],P[k+1]);q.closePath();for(const n of walls)q.rect(n%W*T,floor(n/W)*T,T,T);q.P=P;q.walls=walls;return q}
// is this spot in that light? Counted by hand: some browsers won't say it straight
function lightOn({P,walls},x,y){if(walls.has(floor(y/T)*W+floor(x/T)))return true;let n=false;for(let i=0,j=P.length-2;i<P.length;j=i,i+=2)if(P[i+1]>y!==P[j+1]>y&&x<(P[j]-P[i])*(y-P[i+1])/(P[j+1]-P[i+1])+P[i])n=!n;return n}
const los={x:-1,y:-1,path:null,P:null};let losOld=true;
function look(){const p=S.p;if(!losOld&&los.path&&hypot(p.x-los.x,p.y-los.y)<.4)return;losOld=false;const open=new Set,P=fan(p.x,p.y,VIEWR,720,open),walls=faces(open);vt.fill(0);for(const n of open)vt[n]=1;for(const n of walls)vt[n]=1;los.x=p.x;los.y=p.y;los.P=P;los.path=litPath(P,walls)}
const inView=(x,y)=>{const i=floor(x/T),j=floor(y/T);return i>=0&&j>=0&&i<W&&j<H&&!!vt[j*W+i]};
const shown=e=>S.zone===TOWN||!!FOES[e.k].boss||hypot(e.x-S.p.x,e.y-S.p.y)<34||inView(e.x,e.y);
// what has been seen stays on the map
function see(){look();let n=0;for(let i=0;i<W*H;i++)if(vt[i]&&!S.seen[i]){S.seen[i]=1;if(!n)sc.fillStyle='#fff';n=1;sc.fillRect(i%W,floor(i/W),1,1)}if(n)mapOld=true}
function fogPaint(){sc.clearRect(0,0,W,H);sc.fillStyle='#fff';for(let i=0;i<W*H;i++)if(S.seen[i])sc.fillRect(i%W,floor(i/W),1,1)}
const explored=()=>{let a=0,b=0;for(let i=0;i<W*H;i++)if(S.fl[i]){b++;a+=S.seen[i]}return round(a/b*100)};

// lamps hang on the top wall of a room. Break the wall and the lamp goes with it.
let lamps=[];
// kinds: wall = under the top wall, mast = on a post, sky = a hole in the roof, tube = a work light, lava and pod make their own
const LAMPK={wall:{r:128},mast:{r:150},pylon:{r:0},sky:{r:150,c:'150,168,186'},tube:{r:100,c:'150,196,180'},lava:{r:74,c:'238,104,38'},pod:{r:66,c:'226,104,58'}};
const wallLamp=(x,y,s,r,f)=>({k:'wall',x:x*T+8,y:(y+1)*T+3,wx:x,wy:y,r,s,f});
function hangLamps(){mapBuilt();lamps=[];losOld=true;
 if(S.lm)S.lm.forEach((q,i)=>{const K_=LAMPK[q.k],u=rnd(q.x*3|0,q.y*3|0,71);if(!K_?.r)return;lamps.push(q.k==='wall'?wallLamp(q.x,q.y,u*40,K_.r,u<.14):{k:q.k,x:(q.x+.5)*T,y:(q.y+.5)*T,wx:q.wx??q.x,wy:q.wy??q.y,r:K_.r,c:K_.c,s:u*40,f:q.k==='mast'&&u<.2})});
 else for(const r of S.rooms){const n=r.k==='depot'?2:r.k==='vault'?1:r.w>12?2:1;for(let q=0;q<n;q++){const u=rnd(r.x+q,r.y,71);if(r.k==='room'&&u<.3)continue;lamps.push(wallLamp(r.x+floor(r.w*(n>1?q?.75:.25:.5)),r.y,u*40,r.k==='depot'?150:125,u<.5&&r.k==='room'))}}
 for(const a of[.28,.72])lamps.push({...wallLamp(floor(AR.x+AR.w*a),AR.y+1,1,210)});fogPaint()}
const LAMPC=['216,180,132','226,158,102','222,116,76'],lampC=l=>l.c||LAMPC[S.zone];
function lampLight(l){if(l.dead)return 0;if(gloom>0){const k=lampDim(l);if(k<1)return k*.9}if(l.k==='wall'?!solid(l.wx,l.wy)||solid(l.wx,l.wy+1):(l.k==='mast'||l.k==='pod')&&!solid(l.wx,l.wy))return 0;if(l.k==='lava'||l.k==='pod'){if(!l.path){const o=new Set;l.path=litPath(fan(l.x,l.y,l.r,120,o),faces(o))}return still?.8:.78+.14*sin(clock*1.7+l.s)}if(!l.path){const o=new Set;l.path=litPath(fan(l.x,l.y,l.r,300,o,l.k==='sky'?walled:opaque),faces(o))}
 if(!l.f||still)return 1;const u=(clock+l.s*1.7)%(4.2+l.s%3),dip=(t,w)=>max(0,1-((u-t)/w)**2);return .94-.7*dip(.1,.07)-.5*dip(.3,.05)-.62*dip(.52,.12)}
function lightMoved(x,y){losOld=true;for(const l of lamps)if(abs(l.x-x*T)<l.r+T&&abs(l.y-y*T)<l.r+T)l.path=null}
function drawLamp(l){if(l.k!=='wall')return;const on=lampLight(l)>.5,y=l.wy*T+9;if(!solid(l.wx,l.wy))return;box(INK,l.x-4,y-1,8,6);box('#565950',l.x-3,y,6,1);box(on?'#f3dcae':'#4a4638',l.x-3,y+1,6,2);box(on?`rgb(${lampC(l)})`:'#33322a',l.x-2,y+3,4,1)}

// long shadows thrown by machines, away from whatever is lighting them
const silC=new WeakMap;
function sil(im){let c=silC.get(im);if(!c){c=mk(im.width,im.height);const x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#080906';x.fillRect(0,0,im.width,im.height);silC.set(im,c)}return c}
function throwShadow(im,x,y,lx,ly,flip,k=.62){const a=atan2(y-ly,x-lx),vx=cos(a)*k,s=sin(a)*k*.75,vy=abs(s)<.2?(s<0?-.2:.2):s;g.save();g.globalAlpha=.4;g.translate(round(x),round(y));g.transform(flip?-1:1,0,-vx,-vy,0,0);g.drawImage(sil(im),-im.width/2,-im.height+3);g.restore();g.globalAlpha=1}
function keyLight(p){let x=-.05,y=-.09;for(const l of lamps){const dx=l.x-p.x,dy=l.y-p.y,d=hypot(dx,dy);if(d<l.r&&lampLight(l)>0){const w=(1-d/l.r)**2/max(12,d);x+=dx/max(1,d)*w*30;y+=dy/max(1,d)*w*30}}const n=hypot(x,y)||1;return{x:p.x+x/n*40,y:p.y+y/n*40}}

function radial(c,x,y,r,stops){const q=c.createRadialGradient(x,y,0,x,y,r);for(const[a,v]of stops)q.addColorStop(a,v);return q}
const K_=a=>`rgba(0,0,0,${a})`;
function drawLight(ox,oy){const p=S.p,Z=ZONES[S.zone],home=S.zone===TOWN;look();const near=lamps.filter(l=>l.x>ox-l.r&&l.y>oy-l.r&&l.x<ox+VW+l.r&&l.y<oy+VH+l.r).map(l=>[l,lampLight(l)]).filter(l=>l[1]>0);
 dg.setTransform(1,0,0,1,0,0);dg.globalCompositeOperation='source-over';dg.globalAlpha=1;dg.clearRect(0,0,VW,VH);dg.fillStyle=Z.amb;dg.globalAlpha=Z.dark+(.96-Z.dark)*gloom;dg.fillRect(0,0,VW,VH);dg.globalCompositeOperation='destination-out';dg.translate(-ox,-oy);dg.globalAlpha=1;
 dg.fillStyle=radial(dg,p.x,p.y,215-130*gloom,[[0,K_(.95-.3*gloom)],[.3,K_(.82-.3*gloom)],[.6,K_(.42)],[1,K_(0)]]);home?dg.fillRect(ox,oy,VW,VH):dg.fill(los.path);
 if(!home){const n=720,c=round((p.face%(PI*2)+PI*2)%(PI*2)/(PI*2)*n),w=58,q=new Path2D;q.moveTo(p.x,p.y);for(let k=-w;k<=w;k++){const i=((c+k)%n+n)%n;q.lineTo(los.P[i*2]+cos(i/n*PI*2)*9,los.P[i*2+1]+sin(i/n*PI*2)*9)}dg.fillStyle=radial(dg,p.x,p.y,245,[[0,K_(.8)],[.7,K_(.5)],[1,K_(0)]]);dg.fill(q)} // headlamp
 lampsNow=near;for(const[l,a]of near){dg.globalAlpha=a;dg.fillStyle=radial(dg,l.x,l.y,l.r,[[0,K_(1)],[.45,K_(.7)],[1,K_(0)]]);dg.fill(l.path)}
 feather(dk,dg,ox,oy);dg.globalCompositeOperation='destination-out';dg.drawImage(standD,0,0);dg.translate(-ox,-oy);if(towerOn)towerShade(near,ox,oy);dg.globalAlpha=1;const lt=(x,y,r,a=1)=>{if(x<ox-r||y<oy-r||x>ox+VW+r||y>oy+VH+r)return;dg.globalAlpha=a;dg.drawImage(glow,x-r,y-r,r*2,r*2)};
 for(const o of S.props)if(!o.done)lt(o.x,o.y,o.k==='depot'?90:o.k==='lift'?80:42);for(const j of S.jets)lt(j.x,j.y,48+(still?0:random()*16));for(const c of S.clouds)lt(c.x,c.y,c.r*1.3);for(const s of S.shots)lt(s.x,s.y-GUNZ,18);for(const b of blasts)lt(b.x,b.y,b.r*2.4);for(const b of bolts)for(const q of b.P){const o=typeof q==='number'?p:q;lt(o.x,o.y-10,44+(still?0:random()*14),min(1,b.t*6))}for(const o of S.dev||[])if(o.k==='well')lt(o.x,o.y-12,o.u<1?26:70);else if(o.k==='storm')lt(o.x,o.y-8,62,.7);else if(o.k==='field')lt(o.x,o.y-8,o.R*1.4);else if(o.k==='gun')lt(o.x,o.y-8,o.hot>0?64:34);else if(o.k==='blade')lt(o.x,o.y-12,40,.7);else if(o.k==='burn')for(let k=0;k<o.P.length;k+=3)lt(o.P[k][0],o.P[k][1],26,min(1,o.P[k][2])*.7);for(const q of flashL)lt(q.x,q.y,q.r);for(const c of clashes)lt(c.x,c.y,[40,75,130][c.n],clashLight(c));for(const m of S.marks)lt(m.x,m.y,m.r*1.6);if(S.train?.on){const R=S.train;lt(R.x+R.d*50,R.y,120);for(let q=0;q<R.L;q+=60)lt(R.x-R.d*q,R.y,54,.55)}if(S.boss===1||S.boss===3&&inHall(p)){lt(mid(AR).x,mid(AR).y,230,.6);for(const e of S.E)if(FOES[e.k].giant)lt(e.x,e.y-(e.gh??e.h*.8+20),150,.8);else if(FOES[e.k].boss&&!FOES[e.k].piece)lt(e.x,e.y-14,95,.75)}
 g.setTransform(1,0,0,1,0,0);g.drawImage(dk,0,0);g.translate(-ox,-oy);
 g.globalCompositeOperation='lighter';if(!towerOn)for(const[l,a]of near){g.globalAlpha=a;g.fillStyle=radial(g,l.x,l.y,l.r,[[0,`rgba(${lampC(l)},.24)`],[.5,`rgba(${lampC(l)},.08)`],[1,`rgba(${lampC(l)},0)`]]);g.fill(l.path)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
// The edge of what you can see is never a hard line: a layer of darkness goes through a quarter-size copy of itself, held to the ground so it doesn't swim when the view moves
const edgeA=onChip(10,10),edgeB=onChip(10,10);
function feather(c,q,ox,oy){const mod=v=>(v%4+4)%4,bx=mod(ox),by=mod(oy),w=ceil(VW/4)*2+4,h=ceil(VH/4)*2+4,a=edgeA.getContext('2d'),b=edgeB.getContext('2d');if(edgeA.width!==w||edgeA.height!==h){edgeA.width=w;edgeA.height=h;edgeB.width=w/2;edgeB.height=h/2}
 a.setTransform(1,0,0,1,0,0);a.imageSmoothingEnabled=b.imageSmoothingEnabled=q.imageSmoothingEnabled=true;a.globalCompositeOperation='copy';a.drawImage(c,-3,-3,VW/2+8,VH/2+8);a.globalCompositeOperation='source-over';a.clearRect(bx/2,by/2,VW/2,VH/2);a.drawImage(c,bx/2,by/2,VW/2,VH/2);
 b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='copy';b.drawImage(edgeA,0,0,w/2,h/2);q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.globalCompositeOperation='copy';q.drawImage(edgeB,-bx,-by,w*2,h*2);q.globalCompositeOperation='source-over'}
// Machines stand taller than the block behind them. standC = their outlines on the screen, so the dark never cuts one in half. standD = the same, as bright as the floor they stand on, for those with a block at their back
const standC=onChip(10,10),standG=standC.getContext('2d'),standD=onChip(10,10),standH=standD.getContext('2d');
function standNew(){blank(standC,standG);blank(standD,standH)}
function standPut(im,sx,sy,w,h,x,y,fx_,fy,a){if(g.canvas!==scene)return;const M=g.getTransform(),X=x+M.e,Y=y+M.f;standG.globalAlpha=a;standG.drawImage(im,sx,sy,w,h,X,Y,w,h);const i=floor(fx_/T),j=floor(fy/T);if(![-1,0,1].some(k=>opaque(i+k,j-1)||opaque(i+k,j-2)||opaque(i+k,j)))return;let L=.5*max(0,1-hypot(fx_-S.p.x,fy-S.p.y)/215);for(const[l,b]of lampsNow){const d=hypot(l.x-fx_,l.y-fy);if(d<l.r&&l.path&&lightOn(l.path,fx_,fy))L+=b*(1-d/l.r)*.9}standH.globalAlpha=a*min(.9,L);standH.drawImage(im,sx,sy,w,h,X,Y,w,h)}
function drawFog(ox,oy){fg.setTransform(1,0,0,1,0,0);fg.globalCompositeOperation='source-over';fg.globalAlpha=1;fg.fillStyle='#0a0b08';fg.fillRect(0,0,VW,VH);fg.globalCompositeOperation='destination-out';fg.translate(-ox,-oy);fg.globalAlpha=.42;fg.imageSmoothingEnabled=true;fg.drawImage(seenC,0,0,W*T,H*T);fg.globalAlpha=1;fg.fillStyle='#000';fg.fill(los.path);feather(fogc,fg,ox,oy);fg.globalCompositeOperation='destination-out';fg.drawImage(standC,0,0);fg.translate(-ox,-oy);if(S.boss===1||S.boss===3&&inHall(S.p)){fg.globalAlpha=.94;fg.fillRect(AR.x*T,AR.y*T,AR.w*T,AR.h*T)}if(towerOn){fg.setTransform(1,0,0,1,0,0);fg.globalAlpha=1;fg.drawImage(towerC,0,0)}
 g.setTransform(1,0,0,1,0,0);g.drawImage(fogc,0,0);g.translate(-ox,-oy)}
// ===== WHAT STANDS TALLER THAN ITS WALLS. Light stops at walls, but a giant stands in front of them: it is one thing, so it is lit whole, along its own outline =====
// towerC is that outline as it is on the screen now. What stands in front of the giant is taken out of it again
const towerC=onChip(10,10),towerG=towerC.getContext('2d'),wideC=onChip(10,10),wideG=wideC.getContext('2d'),shadeC=onChip(10,10);let towerOn=0,tall=0;
function blank(c,q,ox=0,oy=0){if(c.width!==VW||c.height!==VH){c.width=VW;c.height=VH}q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,VW,VH);q.translate(-ox,-oy)}
function towerNew(on){towerOn=on&&!bare?1:0;if(towerOn)blank(towerC,towerG)}
const asOne=L=>L.map(([y,f])=>[y,()=>{tall=1;try{f()}finally{tall=0}}]);
function towerPut(im,sx,sy,w,h,x,y){if(!towerOn||g.canvas!==scene)return;const M=g.getTransform();towerG.setTransform(1,0,0,1,M.e,M.f);towerG.globalCompositeOperation=tall?'source-over':'destination-out';towerG.globalAlpha=g.globalAlpha;towerG.drawImage(im,sx,sy,w,h,x,y,w,h)}
// draw only inside a shape: a giant half out of the ground
function within(path,f){g.save();g.clip(path);const M=g.getTransform(),on=[...(towerOn?[towerG]:[]),...(fine?[plateG]:[])];for(const q of on){q.save();q.setTransform(1,0,0,1,M.e,M.f);q.clip(path);if(q===plateG)q.setTransform(1,0,0,1,0,0)}try{f()}finally{g.restore();for(const q of on)q.restore()}}
const hung=near=>near.filter(([l])=>l.x>HW.x0-20&&l.x<HW.x1+20&&l.y>HW.y0-40&&l.y<HW.y1+20);
// the soft layer is painted at half size and every third frame. Only the outline has to be exact
const BRIM=16;let softN=0,softX=1e9,softY=0;
function softLight(near,ox,oy){const w=ceil(VW/2)+BRIM,h=ceil(VH/2)+BRIM,old=shadeC.width!==w||shadeC.height!==h;if(!old&&++softN%3&&abs(ox-softX)<BRIM&&abs(oy-softY)<BRIM)return;softX=ox;softY=oy;const p=S.p,Z=ZONES[S.zone],H=hung(near),q=shadeC.getContext('2d');if(old){shadeC.width=w;shadeC.height=h}q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.globalAlpha=1;q.setTransform(.5,0,0,.5,(BRIM-ox)/2,(BRIM-oy)/2);
 const spot=(x,y,r,c)=>{q.fillStyle=radial(q,x,y,r,c);q.fillRect(x-r,y-r,r*2,r*2)};q.fillStyle=Z.amb;q.globalAlpha=Z.dark;q.fillRect(ox-BRIM,oy-BRIM,w*2,h*2);q.globalCompositeOperation='destination-out';q.globalAlpha=1;spot(p.x,p.y,215,[[0,K_(.95)],[.3,K_(.82)],[.6,K_(.42)],[1,K_(0)]]);
 q.fillStyle=radial(q,p.x,p.y,245,[[0,K_(.8)],[.7,K_(.5)],[1,K_(0)]]);q.beginPath();q.moveTo(p.x,p.y);q.arc(p.x,p.y,245,p.face-.506,p.face+.506);q.fill(); for(const[l,a]of H){q.globalAlpha=a;spot(l.x,l.y,l.r*1.25,[[0,K_(1)],[.45,K_(.7)],[1,K_(0)]])}}
function towerShade(near,ox,oy){softLight(near,ox,oy);dg.save();dg.setTransform(1,0,0,1,0,0);dg.globalAlpha=1;dg.globalCompositeOperation='destination-out';dg.drawImage(towerC,0,0);const q=wideG;blank(wideC,q);q.drawImage(towerC,0,0);q.globalCompositeOperation='source-in';q.imageSmoothingEnabled=true;q.drawImage(shadeC,softX-ox-BRIM,softY-oy-BRIM,shadeC.width*2,shadeC.height*2);dg.globalCompositeOperation='source-over';dg.drawImage(wideC,0,0);dg.restore()}
// the haze round a lamp hangs in front of the walls, but behind a giant and whatever else stands there
function hazeBehind(){if(!towerOn||dbg.see)return;g.save();g.globalCompositeOperation='lighter';for(const[l,a]of lampsNow){g.globalAlpha=a;g.fillStyle=radial(g,l.x,l.y,l.r,[[0,`rgba(${lampC(l)},.24)`],[.5,`rgba(${lampC(l)},.08)`],[1,`rgba(${lampC(l)},0)`]]);if(l.path)g.fill(l.path)}g.restore()}

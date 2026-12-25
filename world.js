// ===== WORLD: map generation and block damage. Knows nothing about drawing =====
let S=null;                              // the whole saveable game state
const W=84,H=56,AR={x:W-26,y:H/2-10,w:23,h:20},DEP={x:3,y:H/2-5,w:12,h:10};
const at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:S.t[y*W+x];
const solid=(x,y)=>at(x,y)!==0;
const inRoom=(r,x,y)=>x>=r.x&&y>=r.y&&x<r.x+r.w&&y<r.y+r.h;
const mid=r=>({x:(r.x+r.w/2)*T,y:(r.y+r.h/2)*T});

function buildZone(){
 const z=S.zone,t=Array(W*H).fill(ROCK),fl=Array(W*H).fill(0);
 const set=(x,y,m)=>{if(x>=0&&y>=0&&x<W&&y<H)t[y*W+x]=m},get=(x,y)=>x<0||y<0||x>=W||y>=H?-1:t[y*W+x];
 const fill=(x,y,w,h,m)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)set(i,j,m)};
 for(let i=0;i<W*H;i++)if(random()<.022)t[i]=VEIN;
 const rooms=[{...DEP,k:'depot'}];
 for(let n=0;n<500&&rooms.length<11;n++){const r={w:ri(10,16),h:ri(9,13),k:'room'};r.x=ri(2,W-30-r.w);r.y=ri(2,H-3-r.h);
  if(rooms.every(q=>r.x>q.x+q.w+2||q.x>r.x+r.w+2||r.y>q.y+q.h+2||q.y>r.y+r.h+2))rooms.push(r)}
 const room=(r,m)=>{fill(r.x,r.y,r.w,r.h,m);fill(r.x+1,r.y+1,r.w-2,r.h-2,0);for(let j=r.y;j<r.y+r.h;j++)for(let i=r.x;i<r.x+r.w;i++)fl[j*W+i]=1};
 rooms.forEach(r=>room(r,r.k==='depot'?PANEL:random()<.15?CONC:PANEL));
 // corridors: join each room to the nearest one already joined, plus two loops
 const dig=(x,y)=>{for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const X=x+i,Y=y+j,edge=abs(i)===2||abs(j)===2,m=get(X,Y);if(m<0)continue;
  if(edge){if((m===ROCK||m===VEIN)&&!fl[Y*W+X])set(X,Y,PANEL)}else{set(X,Y,0);fl[Y*W+X]=fl[Y*W+X]||2}}};
 const c=r=>[floor(r.x+r.w/2),floor(r.y+r.h/2)];
 const link=(a,b)=>{let[x,y]=a;const[X,Y]=b;while(x!==X){dig(x,y);x+=Math.sign(X-x)}while(y!==Y){dig(x,y);y+=Math.sign(Y-y)}dig(x,y)};
 const done=[rooms[0]],todo=rooms.slice(1),gd=(a,b)=>hypot(c(a)[0]-c(b)[0],c(a)[1]-c(b)[1]);
 while(todo.length){let best=1e9,A,B;for(const a of done)for(const b of todo){const d=gd(a,b);if(d<best){best=d;A=a;B=b}}link(c(A),c(B));done.push(B);todo.splice(todo.indexOf(B),1)}
 for(let k=0;k<2;k++){const a=pick(rooms),b=pick(rooms);if(a!==b)link(c(a),c(b))}
 const gx=AR.x,gy=AR.y+AR.h/2,near=rooms.slice(1).sort((a,b)=>hypot(c(a)[0]-gx,c(a)[1]-gy)-hypot(c(b)[0]-gx,c(b)[1]-gy))[0];
 link(c(near),[gx-3,gy]);
 // boss arena: hull that never breaks, so nobody tunnels past the gate
 fill(AR.x,AR.y,AR.w,AR.h,HULL);fill(AR.x+2,AR.y+2,AR.w-4,AR.h-4,0);for(let j=AR.y;j<AR.y+AR.h;j++)for(let i=AR.x;i<AR.x+AR.w;i++)fl[j*W+i]=3;
 fill(gx-2,gy-1,2,3,0);fill(gx,gy-1,2,3,GATE);
 const px=[AR.x+6,AR.x+AR.w-8],py=[AR.y+5,AR.y+AR.h-7];
 for(const x of px)for(const y of py)fill(x,y,2,2,CONC);
 if(z===1){fill(AR.x+11,AR.y+3,1,2,CONC);fill(AR.x+11,AR.y+AR.h-5,1,2,CONC)}
 for(const[x,y]of[[3,3],[AR.w-4,3],[3,AR.h-4],[AR.w-4,AR.h-4]])set(AR.x+x,AR.y+y,TANK);
 // dress the rooms
 const props=[],E=[],m0=mid(rooms[0]);
 props.push({k:'depot',x:m0.x,y:m0.y-20});
 const far=rooms.slice(1).filter(r=>r!==near).sort((a,b)=>gd(rooms[0],b)-gd(rooms[0],a)),va=far[0],vb=far.slice(1).sort((a,b)=>gd(va,b)-gd(va,a))[0],vc=far.filter(r=>r!==va&&r!==vb).sort((a,b)=>min(gd(va,b),gd(vb,b))-min(gd(va,a),gd(vb,a)))[0];
 rooms.slice(1).forEach(r=>{
  const {x,y,w,h}=r,put=(i,j,m)=>{if(get(x+i,y+j)===0)set(x+i,y+j,m)},s=random();
  if(s<.35){for(const i of[3,w-4])for(const j of[3,h-4])put(i,j,CONC)}
  else if(s<.65){const v=floor(w/2);for(let j=1;j<h-1;j++)if(abs(j-h/2)>1.6)put(v,j,PANEL)}
  else for(let i=3;i<w-3;i+=3){put(i,3,MACH);put(i+1,3,MACH);put(i,h-4,MACH);put(i+1,h-4,MACH)}
  for(let k=0;k<ri(2,4);k++){const i=pick([1,w-3]),j=ri(1,h-3);put(i,j,CRATE);put(i+1,j,CRATE);if(random()<.6)put(i,j+1,CRATE)}
  for(let k=0;k<ri(1,3);k++)put(ri(2,w-3),pick([1,2,h-3,h-2]),TANK);
  for(let k=0;k<2;k++){const top=random()<.6,L=ri(4,7),o=ri(1,w-L-1);for(let i=0;i<L;i++){const X=x+o+i,Y=top?y:y+h-1;if(get(X,Y)===PANEL)set(X,Y,PIPE)}}
  if(r===va||r===vb||r===vc){r.k='valve';const q=mid(r);fill(floor(q.x/T)-1,floor(q.y/T)-1,3,3,0);props.push({k:'valve',x:q.x,y:q.y})}
  else if(random()<.4){const X=x+ri(2,w-3),Y=y+ri(2,h-3);set(X,Y,0);props.push({k:'chest',x:X*T+8,y:Y*T+8})}
 });
 // sealed vaults: no door on purpose
 let v=0;for(let n=0;n<900&&v<2;n++){const r={x:ri(1,W-30),y:ri(1,H-8),w:7,h:6,k:'vault'};let ok=1;
  for(let j=r.y-1;j<=r.y+r.h&&ok;j++)for(let i=r.x-1;i<=r.x+r.w;i++){const m=get(i,j);if(m!==ROCK&&m!==VEIN||fl[j*W+i]){ok=0;break}}
  if(!ok)continue;room(r,CONC);rooms.push(r);v++;const q=mid(r);props.push({k:'chest',x:q.x,y:q.y,vault:1});set(r.x+1,r.y+1,VEIN);set(r.x+5,r.y+4,VEIN)}
 // machines
 const lv=S.tier*12+z*4+1,bag=Object.entries(ZONES[z].foes).flatMap(([k,n])=>Array(n).fill(k));
 rooms.forEach(r=>{if(r.k!=='room'&&r.k!=='valve')return;const l=lv+min(3,floor(r.x/(W-30)*4));let budget=(r.w*r.h/26+z)*PACE.crowd;
  while(budget>0){const k=pick(bag);for(let n=k==='tick'?3:k==='hound'?2:1;n--;){let X,Y,g=0;do{X=ri(r.x+1,r.x+r.w-2);Y=ri(r.y+1,r.y+r.h-2)}while(get(X,Y)!==0&&g++<40);if(get(X,Y)===0)E.push(foe(k,X*T+8,Y*T+8,l))}budget-=k==='breacher'||k==='bulwark'||k==='mule'||k==='hound'?2:1.2}
  if(r.k==='valve'||random()<.3){const q=mid(r);E.push(foe(r.k==='valve'?(z?'bulwark':'breacher'):pick(bag.filter(k=>k!=='tick'&&k!=='kettle')),q.x+22,q.y+4,l+1,pick(Object.keys(ELITE).filter(k=>k!=='plated'||!z||r.k!=='valve'))))}});
 Object.assign(S,{t,fl,hp:t.map(m=>m?MAT[m].hp:0),seen:Array(W*H).fill(0),rooms,E,props,items:[],gate:0,valves:0,boss:0,tries:0,cleared:0,arena:null,shop:null,said:{},
  jobs:JOBS.filter(j=>j.id!=='vault'||v).sort(()=>random()-.5).slice(0,2).map(j=>({id:j.id,n:0,need:j.need,done:0}))});
 S.arena=arenaCopy();
 const p=S.p;p.x=m0.x;p.y=m0.y+14;p.hp=1e9;p.pr=1e9;p.kits=D.kits;
 for(const k of['shots','clouds','marks','booms','jets'])S[k]=[];
}
const arenaCopy=()=>{const a=[];for(let j=0;j<AR.h;j++)a.push(...S.t.slice((AR.y+j)*W+AR.x,(AR.y+j)*W+AR.x+AR.w));return a};
function arenaReset(){S.arena.forEach((m,i)=>{const n=(AR.y+floor(i/AR.w))*W+AR.x+i%AR.w;S.t[n]=m===GATE&&S.gate?0:m;S.hp[n]=S.t[n]?MAT[S.t[n]].hp:0});allDirty();pathOld=true}
function setGate(shut){for(let j=-1;j<2;j++)for(let i=0;i<2;i++){const x=AR.x+i,y=AR.y+AR.h/2+j;S.t[y*W+x]=shut?GATE:0;S.hp[y*W+x]=shut?Infinity:0;redraw(x,y)}pathOld=true}

// sz: '' standard, 's' light, 'b' heavy
function foe(k,x,y,lvl,elite,sz=dbg.size??(d=>d.boss||!MECH[k]||k==='kettle'?'':random()<(elite?.12:.22)?'s':random()<(elite?.45:.28)?'b':'')(FOES[k])){const d=FOES[k],m=(elite?3.2:1)*(BUILD[sz]?.hp||1)*(d.boss?1+.12*S.tier:1);const hp=round(d.hp*pow(lvl)*m*(d.boss?HARD.boss:HARD.hp*(S.tier?1:HARD.ramp[S.zone])));
 return{k,x,y,lvl,el:elite||'',sz,hp,mx:hp,st:'idle',tm:0,wait:rr(.4,1.6),dir:random()*6,vx:0,vy:0,fl:0,wk:0,stun:0}}

// ---- blocks ----
let pathOld=true,field=null;
function hurtTile(x,y,d,mine){
 const m=at(x,y);if(m<=0)return 0;const i=y*W+x;
 if(m===HULL||m===GATE){fx.bits(x*T+8,y*T+8,['#ffffff','#ffd98a'],2);return m}
 S.hp[i]-=d;const dead=S.hp[i]<=0;fx.tile(x,y,m,dead);if(dead)lightMoved(x,y);
 if(dead){S.t[i]=0;S.hp[i]=0;pathOld=true;const cx=x*T+8,cy=y*T+8;
  if(mine){S.p.smashed++;job('smash')}
  if(m===TANK)S.booms.push({x:cx,y:cy,t:.12,r:42,d:26*pow(S.tier*12+S.zone*4+2),b:4,env:1});
  if(m===VEIN)scrap(cx,cy,ri(3,6));
  if(m===CRATE){if(random()<.4)scrap(cx,cy,ri(1,3));if(random()<.1)S.items.push({k:'heal',x:cx,y:cy})}
  if(m===MACH&&random()<.5)scrap(cx,cy,ri(1,3));
  if(m===PIPE){S.jets.push({x:cx,y:cy,t:7});say('pipe');snd('buzz')}
  if(mine&&D.uniq.shrapnel)for(let k=0;k<4;k++){const a=random()*6.3;shot(cx,cy,a,170,D.dmg*.45,0,{life:.35,r:2,ghost:.05})}
  const r=S.rooms.find(r=>r.k==='vault'&&!r.open&&inRoom(r,x,y));if(r){r.open=1;job('vault');toast('Sealed vault opened')}
 }
 redraw(x,y);return m;
}
function circleTiles(cx,cy,r,d,mine){for(let y=floor((cy-r)/T);y<=(cy+r)/T;y++)for(let x=floor((cx-r)/T);x<=(cx+r)/T;x++)
 if(solid(x,y)&&hypot(clamp(cx,x*T,x*T+T)-cx,clamp(cy,y*T,y*T+T)-cy)<r){const m=at(x,y);if(m!==HULL&&m!==GATE)hurtTile(x,y,d,mine)}}
function blocked(x,y,r){for(let j=floor((y-r)/T);j<=floor((y+r-.01)/T);j++)for(let i=floor((x-r)/T);i<=floor((x+r-.01)/T);i++)if(solid(i,j))return[i,j]}
function move(o,dx,dy,r){let hit=null;const n=max(1,ceil(max(abs(dx),abs(dy))/3));
 for(let k=0;k<n;k++){let b=blocked(o.x+dx/n,o.y,r);if(b)hit=b;else o.x+=dx/n;b=blocked(o.x,o.y+dy/n,r);if(b)hit=b;else o.y+=dy/n}return hit}
// Walk a line in small steps; returns the first solid tile, or null.
function ray(x,y,a,len){for(let d=0;d<=len;d+=4){const i=floor((x+cos(a)*d)/T),j=floor((y+sin(a)*d)/T);if(solid(i,j))return{i,j,d}}return null}
const sees=(a,b)=>!ray(a.x,a.y,atan2(b.y-a.y,b.x-a.x),hypot(b.x-a.x,b.y-a.y));
// Cheapest way to the target. Blocks cost extra, so machines cut through when it is quicker.
function findPaths(tx,ty,R=30){const f=new Float32Array(W*H).fill(1e9),q=[ty*W+tx],inq=new Uint8Array(W*H);f[q[0]]=0;
 for(let a=0;a<q.length;a++){const c=q[a],x=c%W,y=(c-x)/W;inq[c]=0;for(let k=0;k<4;k++){const X=x+(k===0)-(k===1),Y=y+(k===2)-(k===3);
  if(X<0||Y<0||X>=W||Y>=H||abs(X-tx)>R||abs(Y-ty)>R)continue;const n=Y*W+X,h=S.hp[n];if(h===Infinity)continue;const v=f[c]+1+h*5;if(v<f[n]){f[n]=v;if(!inq[n]){inq[n]=1;q.push(n)}}}}
 return f}

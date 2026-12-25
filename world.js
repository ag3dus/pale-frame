// ===== WORLD: map generation and block damage. Knows nothing about drawing =====
let S=null;                              // the whole saveable game state
const W=84,H=56,AR={x:W-26,y:H/2-10,w:23,h:20},DEP={x:3,y:H/2-5,w:12,h:10};
const at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:S.t[y*W+x];
const solid=(x,y)=>at(x,y)!==0;
const stops=(x,y)=>{const m=at(x,y);return m!==0&&m!==FENCE}; // rounds go straight through a wire fence
const inRoom=(r,x,y)=>x>=r.x&&y>=r.y&&x<r.x+r.w&&y<r.y+r.h;
const mid=r=>({x:(r.x+r.w/2)*T,y:(r.y+r.h/2)*T});

function buildZone(){
 const z=S.zone,M=mapKit(),{t,fl,rooms,props}=M,E=[],c=midT,gd=(a,b)=>hypot(c(a)[0]-c(b)[0],c(a)[1]-c(b)[1]);LAYOUTS[z](M);
 const get=M.get,set=M.set,fill=M.fill,gx=AR.x,gy=AR.y+AR.h/2;
 // boss arena: hull that never breaks, so nobody tunnels past the gate
 fill(AR.x,AR.y,AR.w,AR.h,HULL);fill(AR.x+2,AR.y+2,AR.w-4,AR.h-4,0);for(let j=AR.y;j<AR.y+AR.h;j++)for(let i=AR.x;i<AR.x+AR.w;i++)fl[j*W+i]=FL.ARENA;
 fill(gx-2,gy-1,2,3,0);fill(gx,gy-1,2,3,GATE);M.mat('ring',AR.x+floor(AR.w/2)-6,AR.y+floor(AR.h/2)-6,0);
 const px=[AR.x+6,AR.x+AR.w-8],py=[AR.y+5,AR.y+AR.h-7];
 for(const x of px)for(const y of py)fill(x,y,2,2,CONC);
 if(z===1){fill(AR.x+11,AR.y+3,1,2,CONC);fill(AR.x+11,AR.y+AR.h-5,1,2,CONC)}
 for(const[x,y]of[[3,3],[AR.w-4,3],[3,AR.h-4],[AR.w-4,AR.h-4]])set(AR.x+x,AR.y+y,TANK);
 // a clear spot of w by h tiles, as near the middle of a room as there is one
 const spot=(r,w,h)=>{const[X,Y]=c(r);let best=1e9,A=null;for(let y=r.y+1;y<r.y+r.h-h;y++)for(let x=r.x+1;x<r.x+r.w-w;x++){const d=hypot(x+w/2-X,y+h/2-Y);if(d<best&&props.every(p=>abs(p.x/T-x-w/2)>w/2+1||abs(p.y/T-y-h/2)>h/2+1)){let ok=1;M.each(x,y,w,h,(i,j,n)=>{if(t[n]||fl[n]===FL.LAVA||fl[n]>=5&&fl[n]<=7||fl[n]>=13&&fl[n]<=16)ok=0});if(ok){best=d;A=[x,y]}}}if(!A){A=[floor(X-w/2),floor(Y-h/2)];fill(A[0],A[1],w,h,0);M.each(A[0],A[1],w,h,(i,j,n)=>{if([FL.LAVA,0].includes(fl[n]))fl[n]=FL.HALL})}return{x:(A[0]+w/2)*T,y:(A[1]+h/2)*T}};
 const m0=mid(rooms[0]);props.push({k:'depot',x:m0.x,y:m0.y-20});
 // three breakers, far apart
 let V=rooms.filter(r=>r.k==='valve');if(!V.length){const far=rooms.slice(1).sort((a,b)=>gd(rooms[0],b)-gd(rooms[0],a)),va=far[0],vb=far.slice(1).sort((a,b)=>gd(va,b)-gd(va,a))[0],vc=far.filter(r=>r!==va&&r!==vb).sort((a,b)=>min(gd(va,b),gd(vb,b))-min(gd(va,a),gd(vb,a)))[0];V=[va,vb,vc]}
 for(const r of V){r.k='valve';const q=spot(r,3,3);props.push({k:'valve',...q});r.at=[floor(q.x/T),floor(q.y/T)]}
 let n0=0;for(const r of rooms.slice(1).sort(()=>random()-.5))if(r.k==='room'&&(n0<2||random()<.4)){n0++;props.push({k:'chest',...spot(r,1,1)})}
 // every place that matters can be walked to
 const d0=[floor(m0.x/T),floor(m0.y/T)+1];openWay(M,gx-1,gy,...d0);for(const o of props)if(!o.vault&&o.k!=='depot')openWay(M,floor(o.x/T),floor(o.y/T),...d0);
 // sealed vaults: no door on purpose
 let v=0;for(let n=0;n<4000&&v<2;n++){const r={x:ri(2,62),y:ri(2,H-9),w:7,h:6,k:'vault'};let ok=1;for(let j=r.y-1;j<=r.y+r.h&&ok;j++)for(let i=r.x-1;i<=r.x+r.w;i++){const m=get(i,j);if(m!==ROCK&&m!==VEIN||fl[j*W+i]){ok=0;break}}
  if(!ok)continue;M.room(r,CONC,FL.ROOM);rooms.push(r);v++;const q=mid(r);props.push({k:'chest',x:q.x,y:q.y,vault:1});set(r.x+1,r.y+1,VEIN);set(r.x+5,r.y+4,VEIN);M.lm.push({k:'wall',x:r.x+3,y:r.y})}
 // machines
 const lv=S.tier*12+z*4+1,bag=Object.entries(ZONES[z].foes).flatMap(([k,n])=>Array(n).fill(k)),clearAt=(X,Y)=>get(X,Y)===0&&fl[Y*W+X]!==FL.LAVA&&!(M.line&&abs(Y-M.line.y)<2),place=(k,r,l,el)=>{let X,Y,g=0;do{X=ri(r.x+1,r.x+r.w-2);Y=ri(r.y+1,r.y+r.h-2)}while(!clearAt(X,Y)&&g++<40);if(clearAt(X,Y))E.push(foe(k,X*T+8,Y*T+8,l,el))};
 rooms.forEach(r=>{if(r.k!=='room'&&r.k!=='valve')return;const l=lv+min(3,floor(r.x/(W-30)*4));let budget=min(12,r.w*r.h/26+z)*PACE.crowd,i=0;const plan=random()<.55?pick(SQUADS.filter(q=>q.z.includes(z))).who:null;
  while(budget>0){const k=plan?plan[i++%plan.length]:pick(bag);for(let n=k==='tick'?3:k==='hound'?2:1;n--;)place(k,r,l);budget-=k==='bastion'?2.6:['breacher','bulwark','mule','hound','conductor'].includes(k)?2:1.2}
  if(r.k==='valve'||random()<.3){const el=pick(Object.keys(ELITE).filter(k=>k!=='plated'||!z||r.k!=='valve')),k=r.k==='valve'?(z?'bulwark':'breacher'):pick(bag.filter(k=>k!=='tick'&&k!=='kettle'&&k!=='bastion')),q=r.at;let ok=0;if(q)for(const[i,j]of[[2,0],[-2,0],[0,2],[2,1],[-2,1],[1,2],[-1,2]])if(!ok&&clearAt(q[0]+i,q[1]+j)){ok=1;E.push(foe(k,(q[0]+i)*T+8,(q[1]+j)*T+8,l+1,el))}if(!ok)place(k,r,l+1,el)}});
 Object.assign(S,{t,fl,hp:t.map(m=>m?MAT[m].hp:0),seen:Array(W*H).fill(0),rooms,E,props,items:[],gate:0,valves:0,boss:0,tries:0,cleared:0,arena:null,shop:null,said:{},st:M.st,lm:M.lm,train:M.line?{r:M.line.y,y:M.line.y*T+8,x:-999,d:1,v:0,t:rr(16,24),on:0}:null,falls:[],live:null,
  jobs:JOBS.filter(j=>j.id!=='vault'||v).sort(()=>random()-.5).slice(0,2).map(j=>({id:j.id,n:0,need:j.need,done:0}))});
 S.arena=arenaCopy();
 const p=S.p;p.x=m0.x;p.y=m0.y+14;p.hp=1e9;p.pr=1e9;p.kits=D.kits;
 for(const k of['shots','clouds','marks','booms','jets'])S[k]=[];classOff();
}
const arenaCopy=()=>{const a=[];for(let j=0;j<AR.h;j++)a.push(...S.t.slice((AR.y+j)*W+AR.x,(AR.y+j)*W+AR.x+AR.w));return a};
function arenaReset(){S.arena.forEach((m,i)=>{const n=(AR.y+floor(i/AR.w))*W+AR.x+i%AR.w;S.t[n]=m===GATE&&S.gate?0:m;S.hp[n]=S.t[n]?MAT[S.t[n]].hp:0});allDirty();pathOld=true}
function setGate(shut){for(let j=-1;j<2;j++)for(let i=0;i<2;i++){const x=AR.x+i,y=AR.y+AR.h/2+j;S.t[y*W+x]=shut?GATE:0;S.hp[y*W+x]=shut?Infinity:0;redraw(x,y)}pathOld=true}

// sz: '' standard, 's' light, 'b' heavy
function foe(k,x,y,lvl,elite,sz=dbg.size??(d=>d.boss||!MECH[k]||k==='kettle'?'':random()<(elite?.12:.22)?'s':random()<(elite?.45:.28)?'b':'')(FOES[k])){const d=FOES[k],m=(elite?3.2:1)*(BUILD[sz]?.hp||1)*(d.boss?1+.12*S.tier:1);const hp=round(d.hp*pow(lvl)*m*(d.boss?HARD.boss:HARD.hp*(S.tier?1:HARD.ramp[S.zone]??1)));
 return{k,x,y,lvl,el:elite||'',sz,hp,mx:hp,st:'idle',tm:0,wait:rr(.4,1.6),dir:random()*6,vx:0,vy:0,fl:0,wk:0,stun:0}}

// ---- blocks ----
let pathOld=true,field=null;
function hurtTile(x,y,d,mine){if(S.zone===TOWN)return at(x,y);
 const m=at(x,y);if(m<=0)return 0;const i=y*W+x;
 if(m===HULL||m===GATE){fx.bits(x*T+8,y*T+8,['#ffffff','#ffd98a'],2);return m}
 S.hp[i]-=d;const dead=S.hp[i]<=0;fx.tile(x,y,m,dead);if(dead)lightMoved(x,y);
 if(dead){S.t[i]=0;S.hp[i]=0;pathOld=true;const cx=x*T+8,cy=y*T+8;
  if(mine){S.p.smashed++;job('smash')}
  if(m===TANK)S.booms.push({x:cx,y:cy,t:.12,r:42,d:26*pow(S.tier*12+S.zone*4+2),b:4,env:1});
  if(m===VEIN)scrap(cx,cy,ri(3,6));
  if(m===CRATE){if(random()<.4)scrap(cx,cy,ri(1,3));if(random()<.1)S.items.push({k:'heal',x:cx,y:cy})}
  if(m===MACH&&random()<.5)scrap(cx,cy,ri(1,3));
  if(m===PIPE){S.jets.push({x:cx,y:cy,t:7});say('pipe');snd('buzz');electrify(x,y)}
  if(m===STEEL&&random()<.22)scrap(cx,cy,ri(1,2));if(m===STUFF&&random()<.14)scrap(cx,cy,1);
  if(m===GLASS)for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(at(x+i,y+j)===GLASS&&random()<.7)hurtTile(x+i,y+j,rr(.15,.6),mine);
  // a built thing that goes as one: a tank car, a transformer, a sac, a lamp post
  const b=builtOn(x,y);if(b&&!b.gone){const B=BUILT[b.k],X=(b.x+B.w/2)*T,Y=(b.y+B.h/2)*T,pw=pow(S.tier*12+S.zone*4+2);
   if(m===FUEL){b.gone=1;snd('hiss');say('fuel');for(let k=-1;k<2;k++)S.booms.push({x:X+k*27,y:Y+rr(-3,3),t:.5+(k+1)*.09,r:k?50:72,d:(k?22:40)*pw,b:12,env:1})}
   else if(m===COIL){b.gone=1;S.jets.push({x:X,y:Y,t:7});fx.ring(X,Y,40,'#8fd0ec');for(let k=0;k<7;k++)fx.arc(X,Y,X+rr(-40,40),Y+rr(-34,34));snd('buzz');snd('pop');if(!electrify(b.x,b.y))electrify(b.x+1,b.y+1)}
   else if(m===MEAT){b.gone=1;for(let k=0;k<(B.w>1?5:2);k++)fx.blood(X,Y,random()*6.3,B.w>1?16:10,12);fx.pool(X,Y+4,B.w>1?15:8);snd('tear');if(B.w>1||random()<.5)S.items.push({k:'heal',x:X,y:Y+2})}
   else if(TALL[b.k])bringDown(b,mine?S.p.x:X+rr(-9,9),mine?S.p.y:Y+rr(-9,9))}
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
function ray(x,y,a,len,look){for(let d=0;d<=len;d+=4){const i=floor((x+cos(a)*d)/T),j=floor((y+sin(a)*d)/T);if(solid(i,j)&&!(look&&CLEAR(at(i,j))))return{i,j,d}}return null}
const sees=(a,b)=>!ray(a.x,a.y,atan2(b.y-a.y,b.x-a.x),hypot(b.x-a.x,b.y-a.y),1);
// Cheapest way to the target. Blocks cost extra, so machines cut through when it is quicker.
function findPaths(tx,ty,R=30){const f=new Float32Array(W*H).fill(1e9),q=[ty*W+tx],inq=new Uint8Array(W*H);f[q[0]]=0;
 for(let a=0;a<q.length;a++){const c=q[a],x=c%W,y=(c-x)/W;inq[c]=0;for(let k=0;k<4;k++){const X=x+(k===0)-(k===1),Y=y+(k===2)-(k===3);
  if(X<0||Y<0||X>=W||Y>=H||abs(X-tx)>R||abs(Y-ty)>R)continue;const n=Y*W+X,h=S.hp[n];if(h===Infinity)continue;const v=f[c]+1+h*5+(S.fl[n]===FL.LAVA?16:0);if(v<f[n]){f[n]=v;if(!inq[n]){inq[n]=1;q.push(n)}}}}
 return f}

// ===== PROGRESS: a stage builds up from the shelter you start in to the door at the end =====
// The way from the first shelter to the boss gate is measured over open floor. How far along the way a machine stands decides
// whether it is there at all: the first stretch is quiet, a few light machines one or two at a time, and the stage fills up towards the door.
// A stage that has only the shelter at the start and the one at the door gets a third one half way along the way, so dying late does not send you back to the start.
const PG={quiet:.2,      // the first part of the way: light machines only, a few to a room
 cap:3,                  // at most this many machines in a room in the quiet part
 keep0:.45,keep1:1,      // share of the machines kept at the start of the way and from 'full' on
 full:.75,               // how far along the way the stage is at full strength
 mid:[.35,.68],          // where along the way the shelter half way may go
 box:9};                 // its size in tiles
// steps over open floor from a tile to every tile
function pgSteps(M,x,y){const d=new Int32Array(W*H).fill(-1),q=[y*W+x];d[q[0]]=0;for(let a=0;a<q.length;a++){const c=q[a],X=c%W,Y=(c-X)/W;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=X+i,v=Y+j,n=v*W+u;if(u<0||v<0||u>=W||v>=H||d[n]>=0)continue;const m=M.t[n];if(m&&m!==GATE)continue;d[n]=d[c]+1;q.push(n)}}return d}
// how far along the way a spot is, 0 at the start, 1 at the gate: the nearest open tile within a few steps counts
function pgAlong(D,tot,X,Y){for(let r=0;r<5;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const x=X+i,y=Y+j;if(x<0||y<0||x>=W||y>=H)continue;const v=D[y*W+x];if(v>=0)return clamp(v/tot,0,1)}return 1}
// the way itself, from the gate back to the start, one tile a step
function pgWay(D,gx,gy){const P=[];let c=gy*W+gx;if(D[c]<0)return P;while(D[c]>0){P.push(c);const X=c%W,Y=(c-X)/W;let nx=-1;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(Y+j)*W+X+i;if(D[n]===D[c]-1){nx=n;break}}if(nx<0)break;c=nx}return P.reverse()}
// the shelter half way: a spot on the way where a box of open floor fits with nothing built in it, the doors where the way goes in and out
function pgShelter(M,D,tot,way){const B=PG.box,h=B>>1,st=M.st,taken=(x,y)=>st.some(s=>{const b=BUILT[s.k]||MATS[s.k];return b&&s.x<x+B&&s.x+b.w>x&&s.y<y+B&&s.y+b.h>y})||M.props.some(o=>abs(o.x/T-(x+h))<h+1&&abs(o.y/T-(y+h))<h+1)||M.rooms.some(r=>(r.k==='depot'||r.k==='arena'||r.k==='den')&&r.x<x+B+2&&r.x+r.w+2>x&&r.y<y+B+2&&r.y+r.h+2>y)||M.line&&y<=M.line.y+2&&y+B>=M.line.y-2||M.crane&&x<M.crane.x+M.crane.w+1&&x+B>M.crane.x-1&&y<M.crane.y+M.crane.h+1&&y+B>M.crane.y-1;
 let best=null;for(let k=0;k<way.length;k++){const u=k/way.length;if(u<PG.mid[0]||u>PG.mid[1])continue;const c=way[k],X=c%W,Y=(c-X)/W;
  const a=way[max(0,k-4)],b=way[min(way.length-1,k+4)],flat=abs((b%W)-(a%W))>=abs(floor(b/W)-floor(a/W)),x=X-h,y=Y-h;if(x<2||y<2||x+B>W-2||y+B>H-2)continue;
  let open=0,bad=0;M.each(x,y,B,B,(i,j,n)=>{if(!M.t[n])open++;const f=M.fl[n];if(f===FL.LAVA||f===FL.WATER||f>=5&&f<=7||f>=13&&f<=16||f===FL.ARENA)bad++});
  if(bad||open<B*B*.4||taken(x,y))continue;const s=open+(1-abs(u-.5))*20;if(!best||s>best.s)best={s,x,y,flat}}
 // no room on the way itself: a shelter dug into the rock beside it, its one door on the way
 if(!best){for(let k=0;k<way.length&&!best;k++){const u=k/way.length;if(u<PG.mid[0]||u>PG.mid[1])continue;const c=way[k],X=c%W,Y=(c-X)/W;
  for(let o=2;o<9&&!best;o++)for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){const x=dx?(dx<0?X-o-B:X+o+1):X-h,y=dy?(dy<0?Y-o-B:Y+o+1):Y-h;if(x<2||y<2||x+B>W-2||y+B>H-2)continue;let ok=1;
   M.each(x-1,y-1,B+2,B+2,(i,j,n)=>{if(M.t[n]!==ROCK&&M.t[n]!==VEIN||M.fl[n])ok=0});if(!ok||taken(x,y))continue;
   const r={x,y,w:B,h:B};M.shelter(r,[dy<0?[h-1,B-1,3,1]:dy>0?[h-1,0,3,1]:dx<0?[B-1,h-1,1,3]:[0,h-1,1,3]]);
   const[ax,ay,aw,ah]=dy<0?[X-1,y+B,3,Y-y-B]:dy>0?[X-1,Y+1,3,y-Y-1]:dx<0?[x+B,Y-1,X-x-B,3]:[X+1,Y-1,x-X-1,3];M.each(ax,ay,aw,ah,(i,j,n)=>{if(M.t[n]!==HULL){M.t[n]=0;if(!M.fl[n])M.fl[n]=FL.HALL}});return r}}}
 if(!best)return null;const{x,y,flat}=best,r={x,y,w:B,h:B};M.each(x-1,y-1,B+2,B+2,(i,j,n)=>{if(M.t[n]===ROCK||M.t[n]===VEIN)return;if(i<x||j<y||i>=x+B||j>=y+B)return;M.t[n]=0});
 M.shelter(r,flat?[[0,h-1,1,3],[B-1,h-1,1,3]]:[[h-1,0,3,1],[h-1,B-1,3,1]]);
 // the ground outside each door is clear, so the way runs through the shelter
 for(const[i,j,w,hh]of flat?[[x-2,y+h-1,2,3],[x+B,y+h-1,2,3]]:[[x+h-1,y-2,3,2],[x+h-1,y+B,3,2]])M.each(i,j,w,hh,(a,b,n)=>{if(M.t[n]&&M.t[n]!==HULL){M.t[n]=0;if(!M.fl[n])M.fl[n]=FL.HALL}});
 return r}
{const si=settleIn;settleIn=function(M,z,E,spot,clearAt){
 const r0=M.rooms.find(r=>r.k==='depot')||M.rooms[0],[sx,sy]=midT(r0),gx=AR.x-1,gy=AR.y+(AR.h>>1);let D=pgSteps(M,sx,sy+1),tot=D[gy*W+gx];
 if(tot>20){const n=M.rooms.filter(r=>r.k==='depot').length;if(n<3){const s=pgShelter(M,D,tot,pgWay(D,gx,gy));if(s){const m=mid(s);M.props.push({k:'depot',x:m.x,y:m.y-20});openWay(M,gx,gy,sx,sy+1);D=pgSteps(M,sx,sy+1);tot=D[gy*W+gx]}}}
 const n0=E.length,pgParts=typeof spCount==='function'?spCount(z):1,pgPart=typeof spNow==='function'?min(spNow(),pgParts-1):0;si.apply(this,arguments);if(!(tot>20))return;
 const mild=k=>!['bastion','pillar','breacher','bulwark','mule','hound','conductor','headsman','twoup','drag'].includes(k)&&!(WEIGHT_[k]>=2),inQ=new Map;
 for(let i=E.length-1;i>=n0;i--){const e=E[i],f=FOES[e.k];if(!f||f.boss||e.mini)continue;const r=M.rooms.find(r=>inRoom(r,e.x/T,e.y/T));if(r?.k==='arena')continue;
  const u=(pgPart+pgAlong(D,tot,floor(e.x/T),floor(e.y/T)))/pgParts,keep=PG.keep0+(PG.keep1-PG.keep0)*clamp(u/PG.full,0,1);let drop=random()>keep;
  if(!drop&&u<PG.quiet){if(!mild(e.k)||e.el)drop=true;else{const c=(inQ.get(r)||0)+1;inQ.set(r,c);if(c>PG.cap)drop=true}}
  if(drop)E.splice(i,1)}}}

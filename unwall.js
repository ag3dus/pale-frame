// ===== UNWALL: no machine starts the stage shut in. Loaded after every stage file that wraps buildZone =====
// The room fillers can stack steel, crates and panels round a machine, so you meet it only once you break in (about 1 Halls map in 8).
// Lava counts as floor here: you can wade it, so a machine on a lava island stays where the stage put it.
// After a stage is built, a machine standing where you can't walk to is moved to the nearest floor you can reach, at most 6 tiles away.
const UNWALL={far:6};
const uwBuild=buildZone;buildZone=function(){const r=uwBuild.apply(this,arguments);try{unwall()}catch(x){console.warn('unwall',x)}return r};
function unwall(){if(!S.E?.length||S.zone===TOWN)return 0;const open=n=>!S.t[n]||S.t[n]===GATE,on=new Uint8Array(W*H),q=[floor(S.p.y/T)*W+floor(S.p.x/T)];on[q[0]]=1;
 for(let a=0;a<q.length;a++){const X=q[a]%W,Y=(q[a]-X)/W;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=(Y+j)*W+X+i;if(X+i>=0&&X+i<W&&Y+j>=0&&Y+j<H&&!on[m]&&open(m)){on[m]=1;q.push(m)}}}
 let moved=0;for(const e of S.E){const f=FOES[e.k];if(!f||f.boss||f.giant||f.post||f.piece||e.own)continue;const X=floor(e.x/T),Y=floor(e.y/T);if(on[Y*W+X])continue;
  let best=null,bd=1e9;for(let j=-UNWALL.far;j<=UNWALL.far;j++)for(let i=-UNWALL.far;i<=UNWALL.far;i++){const x=X+i,y=Y+j;if(x<1||y<1||x>=W-1||y>=H-1||!on[y*W+x]||inRoom(AR,x,y))continue;const d=i*i+j*j;if(d<bd){bd=d;best=[x,y]}}
  if(best){e.x=best[0]*T+8;e.y=best[1]*T+8;moved++}}
 return moved}

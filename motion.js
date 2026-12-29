// ===== MOTION: weight and follow-through for the giants =====
// A giant's moves set where its parts go. On top of that its body now carries weight, the way the player's does:
// it breathes, it sways after it moves and settles past the spot, it drops onto the legs that stay down when one lifts,
// and it bounces when a foot comes down hard. Springs that overshoot a little, so nothing stops dead.
// The springs live outside the save (a WeakMap) and move once per tick of the world clock.
const MO={k:70,c:7.5,          // spring stiffness and damping: a little under critical, so it settles with one small overshoot
 breathe:[2.6,1.2],            // how far the body rises and sinks at rest, and how fast (cycles a second)
 lean:.16,leanMax:10,           // lean into the way it walks, per pixel a second, up to this much
 lift:6,                     // how far the body drops when one leg is in the air
 land:-12,                      // the kick a foot gives the body when it comes down hard
 roll:.1};                    // how far it rolls towards the side whose leg is up
const moAll=new WeakMap;
function moSpring(s,dt,target){const a=MO.k*(target-s.x)-MO.c*s.v;s.v+=a*dt;s.x+=s.v*dt;return s.x}
// the body's state for a giant this tick: in = what moves it ({vx, up:[side, how far a leg is up 0..1], hard:landings this tick})
function moBody(G,inp){let m=moAll.get(G);if(!m){m={t:clock,x:G.x,h:{x:0,v:0},l:{x:0,v:0},r:{x:0,v:0},vx:0,up:[]};moAll.set(G,m)}
 const dt=clock-m.t;if(dt<=0||dt>.2){m.t=clock;m.x=G.x;return m}m.t=clock;
 const vx=(G.x-m.x)/dt;m.x=G.x;m.vx+=(vx-m.vx)*min(1,dt*6);
 if(still||G.dead||paused)return m;
 const lifted=inp.up.reduce((a,[s,u])=>a+u,0),side=inp.up.reduce((a,[s,u])=>a+s*u,0);
 for(let i=0;i<inp.hard;i++)m.h.v+=MO.land*8;
 const br=sin(clock*PI*2*MO.breathe[1]/2)*MO.breathe[0]*(G.st==='walk'||G.st==='idle'?1:.4);
 moSpring(m.h,dt,br-lifted*MO.lift);moSpring(m.l,dt,clamp(m.vx*MO.lean,-MO.leanMax,MO.leanMax)-side*2);moSpring(m.r,dt,side*MO.roll);
 return m}
// Gantry Two: four legs, a hull that hangs between them
{const D=GIANTS.gantry,v0=D.vec,feet=new WeakMap;D.vec=G=>{const v=v0(G);if(!G.F)return v;
 const z=G.F.map(f=>f[2]||0),was=feet.get(G)||z,hard=z.filter((q,i)=>was[i]>6&&q<1.5).length;if(clock!==feet.get(G)?.t){const w=z.slice();w.t=clock;feet.set(G,w)}
 const m=moBody(G,{up:z.map((q,i)=>[Math.sign(GAN.hip[i][0])||1,clamp(q/30,0,1)]),hard});
 v[0]+=m.h.x;v[1]+=m.l.x;v[24]=(v[24]||0)+m.r.x;return v}}
// The Choir: a torso out of the pit. It breathes, the body leans after its hands, a hand coming down on the floor shakes the whole torso
{const D=GIANTS.choir,v0=D.vec,last=new WeakMap;if(D&&v0)D.vec=G=>{const v=v0(G);if(!G.W)return v;
 const z=G.W.map(w=>w[2]||0),was=last.get(G)||z,hard=clock!==was.t?z.filter((q,i)=>was[i]>8&&q<2).length:0;if(clock!==was.t){const w=z.slice();w.t=clock;last.set(G,w)}
 const reach=((G.W[0][0]+G.W[1][0])/2-G.x)||0,m=moBody(G,{up:[[Math.sign(reach)||1,clamp(abs(reach)/120,0,1)*.6]],hard});
 v[0]+=m.h.x*.8;v[1]+=m.l.x*.6;return v}}
// The Majority: two feet, a trunk that bows. Weight onto the standing foot, bounce on a step, breathing in the bow
{const D=GIANTS.major,v0=D?.vec,last=new WeakMap;if(D&&v0)D.vec=G=>{const v=v0(G);if(!G.F)return v;
 const z=G.F.map(f=>f[2]||0),was=last.get(G)||z,hard=clock!==was.t?z.filter((q,i)=>was[i]>6&&q<1.5).length:0;if(clock!==was.t){const w=z.slice();w.t=clock;last.set(G,w)}
 const m=moBody(G,{up:z.map((q,i)=>[i?1:-1,clamp(q/24,0,1)]),hard});
 v[2]+=m.h.x;v[3]+=m.l.x;v[4]+=m.r.x*.6;return v}}
// The Long Row: a ripple runs down the worm from the head, so the segments that are up never hold still
{const D=GIANTS.row,v0=D?.vec;if(D&&v0)D.vec=G=>{const v=v0(G);if(still||paused||G.dead)return v;for(let i=0;i<=LR.n;i++){const k=3+i*3+2;if(v[k]>4)v[k]+=sin(clock*4.2-i*.7)*2.2*clamp(v[k]/20,0,1)}return v}}
// The giants built with the kit: [x, y, height, low, ...] and, for those that walk, their feet from the seventh number on
const moFeet=new WeakMap;
function moKit(k,f0,o={}){const D=GIANTS[k],v0=D?.vec;if(!D||!v0)return;D.vec=G=>{const v=v0(G);if(G.st==='enter'&&!G.met)return v;
 let up=[],hard=0;if(G.F&&f0!=null){const z=G.F.map(f=>f[2]||0),was=moFeet.get(G)||z;if(clock!==was.t){hard=z.filter((q,i)=>was[i]>6&&q<1.5).length;const w=z.slice();w.t=clock;moFeet.set(G,w)}up=z.map((q,i)=>[Math.sign((G.F[i][0]-G.x)||(i%2?1:-1)),clamp(q/(o.lift||24),0,1)])}
 const m=moBody(G,{up,hard});v[2]+=m.h.x*(o.h??1);v[0]+=m.l.x*(o.l??.5);return v}}
moKit('tern',6,{l:.4});moKit('perennial',6);moKit('porter',6,{lift:30});moKit('board',6,{h:.6,l:.3});moKit('first',6,{h:.8,l:.4});moKit('attending',null,{h:1.2,l:.3});
// the Twins: each of the two breathes on its own beat
{const D=GIANTS.twins,v0=D?.vec;if(D&&v0)D.vec=G=>{const v=v0(G);if(still||paused||G.dead||!G.T?.length)return v;const n=3+(G.T[0].q?.length||0)+1;G.T.forEach((t,i)=>{const k=3+i*n+2;v[k]+=sin(clock*2.4+i*1.9)*1.8});return v}}

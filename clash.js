// ===== CLASH: what a parry looks like. The rules are in fight.js, the numbers are PARRY in data.js =====
// ---- the pose: drop low behind the weapon, meet the blow, smash it aside, stand wide open for a moment ----
// Four angles for each view: at rest, guard, contact, thrown wide. They keep turning one way, so the weapon never doubles back.
const SWEEP={side:[2.66,1.15,.25,-2.05],front:[1.05,-.95,-.1,2.1],back:[2.09,-1,-.1,1.75]},outQ=u=>1-(1-clamp(u,0,1))**3;
const sweepOf=(w,F,s)=>{const side=abs(cos(F))>.5,up=sin(F)<0,q=SWEEP[side?'side':up?'back':'front'],a0=w.kind!=='arc'?0:w===WEAPONS.claw?(side?.8:up?-.05:.77):q[0];return{side,A:o=>side?F+s*o:F-s*o,a0,a1:side&&a0===q[0]?a0-PI*2:a0,g:q[1],m:q[2],e:q[3]}};
// the rules tick 60 times a second, so in slow motion the drawing fills in the time between two ticks
const between=()=>slowT>0&&freeze<=0?acc:0;
const sweptTo=(q,u)=>q.A(mix(q.e,q.a1,ease(u,.68,1))); // on the way back down from a parry
function parryPose(p,w,F,s){const q=sweepOf(w,F,s),r={a:0,out:3,up:0,fr:'',hot:0,beat:p.pf>0},low=q.side&&q.a1!==q.a0?-3:3;
 if(p.pf>0){const u=1-max(0,p.pf-between())/PARRY.beat,k=outQ(u/.24),d=ease(u,.68,1);r.a=u>.68?sweptTo(q,u):q.A(mix(q.m,q.e,k));r.out=mix(mix(13,5,k),low,d);r.up=mix(mix(2,q.side?9:4,k),0,d);r.hot=u>0&&u<.32;r.fr=u<.04?'g1':u<.66?'g2':'';return r}
 const t=PARRY.t-p.par,k=t<D.par?outQ(t/.075):1-ease(t,D.par,PARRY.t);r.a=q.A(mix(q.a0,q.g,k));r.out=mix(low,9,k);r.up=q.side?-k:k;r.hot=t<.075;r.fr=k>.35?'g0':'';return r}
// how far a parried machine is thrown open: up in a tenth of a second, then it sags
const reelT=e=>PARRY.reel-e.rk+(e.rk<PARRY.reel?between():0),reelOf=e=>e.rk>0?outQ(reelT(e)/.1)*min(1,e.rk/.16):0;
const hopOf=e=>e.rk>0&&!FOES[e.k].boss&&!FOES[e.k].fly?sin(clamp(reelT(e)/.3,0,1)*PI)*6:0;
function reelStep(e,dt){const f=FOES[e.k],t=e.rk-(PARRY.reel-.3);e.rk-=dt;if(f.fly)return;if(t>0&&t<=dt){fx.dust(e.x,e.y+f.r,f.boss?14:6);snd('stomp')}else if(t<=0&&e.rk>.1&&random()<dt*25)fx.dust(e.x,e.y+f.r,1)}

// ---- the flash where the two weapons meet. It runs on real time, so it burns while everything else holds still ----
// n = 0 a round, 1 a blow, 2 the full treatment
let clashes=[];
function clash(x,y,a,n){trail=[];const N=[8,18,30][n];
 clashes.push({x,y,a:a+PI/2+rr(-.3,.3),n,t:0,sh:Array.from({length:[5,9,15][n]},()=>[random()*6.283,rr(.5,1.15),rr(4,9+4*n)])});
 for(let k=0;k<N&&sparksL.length<200;k++){const b=a+(k%3?(k%2?1:-1)*PI/2+rr(-.5,.5):rr(-.8,.8)),v=rr(90,250+60*n);sparksL.push({x,y,vx:cos(b)*v,vy:sin(b)*v-30,t:rr(.1,.24+.1*n)})}
 for(let k=0;k<[0,4,9][n]&&parts.length<800;k++){const b=random()*6.283,v=rr(20,70);parts.push({x,y:y+GUNZ,z:GUNZ,vx:cos(b)*v,vy:sin(b)*v*.7,vz:rr(40,130),c:k%2?'#c98f45':'#8a8776',s:1})}}
const CLIFE=[.14,.2,.32],clashLight=c=>{const u=c.t/CLIFE[c.n];return still?0:(1-u)**2*[.6,.8,1][c.n]};
function drawClashes(dt){clashes=clashes.filter(c=>{if(!paused)c.t+=dt;const u=c.t/CLIFE[c.n];if(u>=1)return false;const n=c.n,q=(1-u)**1.4,
 ray=(b,L,w)=>{L*=.35+.65*q;for(let d=-L;d<=L;d++){const k=1-abs(d)/L,h=max(1,round(w*k*q));box(k>.5?'#fff':k>.22?'#ffe3a6':'#f0a24a',c.x+cos(b)*d-h/2,c.y+sin(b)*d*.9-h/2,h,h)}};
 ray(c.a,26+16*n,3+n);ray(c.a+PI/2,12+8*n,2+n);if(u<.45)disk(c.x,c.y,(3+2*n)*(1-u*1.6),'#fff');
 g.globalAlpha=(1-u)*.65;circ(c.x,c.y,6+(16+11*n)*outQ(u),'#ffeecb',u<.12&&n?2:1);g.globalAlpha=1;
 for(const[b,v,l]of c.sh){const r=7+(20+16*n)*v*outQ(u),L=l*(1-u);for(let d=0;d<L;d++)box(u<.4?'#fff':d<L/2?'#ffe3a6':'#d98a3a',c.x+cos(b)*(r+d),c.y+sin(b)*(r+d)*.9,1,1)}
 return true})}

// ---- impact frames: for a sixth of a second there is nothing but the two of them in black and white ----
// Dark, light, dark. That is one flash, and PARRY.gap keeps the next set seconds away.
const IMPT=[.045,.06,.05],PAPER=0xffd6e7ec,BLACK=0xff0b0e0e,REDS=0xff2034ce;
let impact=null,impAt=-99,impN=0,bare=0;
// Not every time: always when a boss goes off balance and on the first parry you land, then now and again
function impDue(kind){impN++;if(!dbg.imp&&kind!=='break'&&!(clock-impAt>PARRY.gap&&(impAt<0||impN>=PARRY.most||random()<PARRY.odds*(kind==='shot'?.4:1))))return false;impAt=clock;impN=0;return true}
function impMap(draw,ox,oy){const c=mk(VW,VH),x=c.getContext('2d',{willReadFrequently:true}),G=g,T_=trail;trail=[];bare=1;g=x;g.setTransform(1,0,0,1,-ox,-oy);try{draw()}finally{g=G;trail=T_;bare=0}
 const d=x.getImageData(0,0,VW,VH).data,o=new Uint8Array(VW*VH),h=new Uint32Array(256);let n=0;const L=i=>(d[i]*3+d[i+1]*6+d[i+2])/10|0;
 for(let i=0,k=0;k<o.length;k++,i+=4){if(d[i+3]<230)continue;const v=L(i);if(GLOWS.has(d[i]<<16|d[i+1]<<8|d[i+2])||d[i]>250&&d[i+2]<200)o[k]=4;else if(v<26)o[k]=1;else{o[k]=2;h[v]++;n++}}
 let hi=255,lo=0;for(let s=0;hi>0&&s<n*.24;hi--)s+=h[hi];for(let s=0;lo<255&&s<n*.3;lo++)s+=h[lo];
 for(let i=0,k=0;k<o.length;k++,i+=4)if(o[k]===2){const v=L(i);o[k]=v>hi?3:v<lo?1:2}return o} // 1 line and shade, 2 plate, 3 lit edge, 4 lens
// the picture jumps in close, with the clash in the middle of the screen
function impSheet(dark,fig,X,Y,a,step,Z){const cx=VW/2,cy=VH/2,c=mk(VW,VH),q=c.getContext('2d',{willReadFrequently:true}),bg=dark?'#0e0e0b':'#ece7d6',fg=dark?'#ece7d6':'#0e0e0b',R=hypot(VW,VH);q.fillStyle=bg;q.fillRect(0,0,VW,VH);q.fillStyle=fg;
 for(let k=0,n=dark?40:58;k<n;k++){const b=(k+random()*.9)/n*6.283,w=rr(.005,.022)*(random()<.18?2.4:1),r=rr(66,128)+step*9;q.beginPath();q.moveTo(cx+cos(b)*r*1.3,cy+sin(b)*r);q.lineTo(cx+cos(b-w)*R,cy+sin(b-w)*R);q.lineTo(cx+cos(b+w)*R,cy+sin(b+w)*R);q.fill()}
 const im=q.getImageData(0,0,VW,VH),p=new Uint32Array(im.data.buffer);
 for(let j=0,k=0;j<VH;j++){const sj=round(Y+(j-cy)/Z)*VW;for(let i=0;i<VW;i++,k++){const si=round(X+(i-cx)/Z),n=si<0||si>=VW?-1:sj+si;let v=(p[k]&255)>120?PAPER:BLACK;for(const f of fig){const m=f[n];if(m)v=m===4?REDS:m===1?BLACK:dark||m===3?PAPER:BLACK}p[k]=v}}
 q.putImageData(im,0,0);
 const st=(R_,col)=>{q.fillStyle=col;q.beginPath();for(let k=0;k<18;k++){const b=a+PI/2+k/9*PI,L=k%2?R_*.16:R_*(.4+.6*abs(cos(b-a-PI/2))**2)*rr(.75,1.15);q.lineTo(cx+cos(b)*L,cy+sin(b)*L)}q.fill()};
 st([44,62,80][step],dark?'#ece7d6':'#ce3420');st([18,32,26][step],dark?'#ce3420':'#ece7d6');return c}
function impPic(ox,oy,dt){const q=impact,cx=q.x-ox,cy=q.y-oy;if(!q.im){const F=[impMap(drawHero,ox,oy)];if(q.e&&!q.e.dead)F.push(impMap(()=>drawFoe(q.e),ox,oy));if(q.e&&q.e.y<S.p.y)F.reverse();const big=q.e&&FOES[q.e.k].boss;q.im=[1,0,1].map((d,i)=>impSheet(d,F,round(cx),round(cy),q.a,i,(big?1.45:2.4)+i*(big?.2:.3)))}
 let k=0,t=q.t;while(k<3&&t>=IMPT[k])t-=IMPT[k++];if(!paused)q.t+=dt;if(k>2){impact=null;return null}return q.im[k]}

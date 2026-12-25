// ===== FOCUS: the world drops to a crawl and you don't. It burns stamina, and it ends when that runs out =====
// Swings and shots cost nothing extra while it runs.
// rate = how fast everything else runs, sta = stamina a second, min = what it takes to start, keep = what it leaves you with, rest = seconds before stamina comes back afterwards
const FOCUS={rate:.3,sta:24,min:15,keep:5,rest:.9};
let inFocus=0,mine=0,lag=0,foc=0,thumpT=0,eyeAt=null,eyes=[],rim=null; // your own clock, how much of a world tick is owed, how deep the picture is in it, the next heartbeat, and the streak your eye leaves
const rateNow=()=>inFocus&&S&&!cut&&!S.p.over?FOCUS.rate:1;
const due=()=>lag+rateNow()>=1;              // does the world move on this tick?
const since=()=>(lag+acc*60*rateNow())/60;   // seconds of world time since it last did
function focusing(on){if(on===!!inFocus)return;const p=S.p;lag=0;
 if(on){if((p.sta??D.sta)<FOCUS.min&&!(p.slip>0)){snd('empty');return}inFocus=1;thumpT=.3;snd('focusin')}
 else{inFocus=0;if(!(p.slip>0))p.sr=max(p.sr||0,FOCUS.rest);p.slip=0;snd('focusout')}muffle(inFocus)}
function focusStep(dt){const p=S.p;if(want.foc){want.foc=0;focusing(!inFocus)}
 if(!inFocus){if(!S.foc1&&!(radioT>0)&&S.E.filter(e=>!e.dead&&e.st!=='idle'&&hypot(e.x-p.x,e.y-p.y)<120).length>1){S.foc1=1;say('focus')}return}S.foc1=1; // told once, and only if you haven't found it yet
 if((thumpT-=dt)<=0){thumpT=.74;snd('heart')}
 if(p.slip>0){if((p.slip-=dt)<=0)focusing(false);return} // Overclock: it costs nothing while it lasts
 p.sta=(p.sta??D.sta)-FOCUS.sta*dt;p.sr=max(p.sr||0,FOCUS.rest);if(p.sta<=FOCUS.keep)focusing(false)}
// colour drains out of the picture, the edges close in, and the light in your eye drags behind you
function drawFocus(dt,ox,oy){foc+=((inFocus&&!cut?1:0)-foc)*(1-Math.exp(-dt*(inFocus?16:9)));if(foc<.02){foc=0;eyes=[];return}
 if(!rim||rim.width!==VW||rim.height!==VH){rim=onChip(VW,VH);const c=rim.getContext('2d'),R=hypot(VW,VH)/2,q=c.createRadialGradient(VW/2,VH/2,R*.42,VW/2,VH/2,R);q.addColorStop(0,'#05080a00');q.addColorStop(1,'#05080ab0');c.fillStyle=q;c.fillRect(0,0,VW,VH)}
 g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='saturation';g.globalAlpha=.8*foc;g.fillStyle='#808080';g.fillRect(0,0,VW,VH);
 g.globalCompositeOperation='multiply';g.globalAlpha=.36*foc;g.fillStyle='#93aebd';g.fillRect(0,0,VW,VH);g.globalCompositeOperation='source-over';g.globalAlpha=foc;g.drawImage(rim,0,0);
 if(eyeAt&&dt)eyes.push({x:eyeAt[0],y:eyeAt[1],t:EYET});eyes=eyes.filter(q=>(q.t-=dt)>0);const c=MECH.hero.eye;
 for(let i=1;i<eyes.length;i++){const a=eyes[i-1],b=eyes[i],n=max(1,ceil(max(abs(b.x-a.x),abs(b.y-a.y)))),u=b.t/EYET;if(n>60)continue;for(let k=0;k<n;k++){const x=a.x+(b.x-a.x)*k/n-ox,y=a.y+(b.y-a.y)*k/n-oy;g.globalAlpha=foc*u*u*.85;box(c,x,y,1,1);if(u>.55){g.globalAlpha=foc*u*.3;box(c,x-1,y-1,3,3)}}}
 if(eyeAt){const x=eyeAt[0]-ox,y=eyeAt[1]-oy;for(const[r,a]of[[5,.1],[3,.18]]){g.globalAlpha=a*foc;disk(x,y,r,c)}g.globalAlpha=foc;box('#fff',x,y,1,1)}g.restore();g.globalAlpha=1}
const EYET=.24; // seconds the streak lasts

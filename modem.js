// ===== MODEM: how the machines scream, and the filth on the edge of a parry =====
// Every piece is something a modem really does on a phone line: dialling, the answer tone and its flips, two channels of chatter, test tones, scrambled data.
const SCREAM=.08;                                                                           // how loud, before each one picks its own strength
const FSK=[[980,1180],[1650,1850],[1070,1270],[2025,2225]],DTMF=[[697,770,852,941],[1209,1336,1477]];
let bits7=null,screamT=-9,lastCry=-1,hush=0;
// a phone line: nothing low, nothing high, and only a few bits to say it with
function phone(to,drive=1,lo=320,hi=3300){const f=(ty,v,n)=>{const b=ac.createBiquadFilter();b.type=ty;b.frequency.value=v;b.Q.value=.7;b.connect(n);return b},w=ac.createWaveShaper(),g=ac.createGain();
 if(!bits7){bits7=new Float32Array(1025);for(let i=0;i<1025;i++)bits7[i]=round(Math.tanh((i/512-1)*1.6)*7)/7}w.curve=bits7;g.gain.value=drive;g.connect(w);w.connect(f('highpass',lo,f('lowpass',hi,to)));return g}
// one call on that line. pt = pitch, sp = tempo, lean = whether it rushes (above 0) or drags towards the end
function caller(to,t,d,pt,sp,lean){const end=t+d,bend=ac.createConstantSource();bend.offset.setValueAtTime(0,t);bend.start(t);bend.stop(end+.05);
 const vol=(v,a,b)=>{const g=ac.createGain(),r=min(.006,(b-a)/4);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,a+r);g.gain.setValueAtTime(v,b-r);g.gain.linearRampToValueAtTime(0,b);g.connect(to);return g};
 return{t,d,end,pt,sp,bend,vol,to,
  osc(ty,f,v,a,b,g=vol(v,a,b)){const o=ac.createOscillator();o.type=ty;o.frequency.setValueAtTime(f*pt,a);bend.connect(o.detune);o.connect(g);o.start(a);o.stop(b+.01);return o},
  hiss(f,q,v,a,b,g=vol(v,a,b)){const s=ac.createBufferSource(),b_=ac.createBiquadFilter();s.buffer=nb;s.loop=true;b_.type='bandpass';b_.frequency.value=f*pt;b_.Q.value=q;s.connect(b_);b_.connect(g);s.start(a,random()*.5);s.stop(b+.01);return g},
  beat(q,l){return l/(sp*(1+lean*(q-t)/d))}}}                                               // how long one tick lasts at time q
const CALL={
 dial(c,a,b){for(let q=a;q<b-.025;){const l=min(b-q-.001,c.beat(q,rr(.045,.085)));for(const r of DTMF)c.osc('sine',pick(r),.5,q,q+l);q+=l+c.beat(q,rr(.012,.03))}},
 // a hard whistle. Turning it upside down makes it snap, the way the real one does
 answer(c,a,b){const g=c.vol(.75,a,b);c.osc('sine',2100,0,a,b,g);c.osc('square',15*c.sp/c.pt,0,a,b,(()=>{const m=ac.createGain();m.gain.value=.2;m.connect(g.gain);return m})());
  let s=-1;for(let q=a+c.beat(a,.13);q<b-.02;q+=c.beat(q,rr(.09,.2))){g.gain.setValueAtTime(.75*s,q);s=-s}},
 chat(c,a,b){const u=floor(random()*2)*2,lo=c.osc('square',FSK[u][0],.42,a,b),hi=c.osc('triangle',FSK[u+1][0],.7,a,b);for(let q=a;q<b;q+=c.beat(q,rr(.008,.02))){lo.frequency.setValueAtTime(pick(FSK[u])*c.pt,q);hi.frequency.setValueAtTime(pick(FSK[u+1])*c.pt,q)}},
 probe(c,a,b){const up=random()<.6?1.7:.55,n=6;for(let i=0;i<n;i++){const f=450+i*450,o=c.osc('sine',f,.26,a,b),S=ceil((b-a)/c.beat(a,.035));for(let k=1;k<S;k++)o.frequency.setValueAtTime(f*c.pt*up**(k/S),a+(b-a)*k/S)}},
 wash(c,a,b){const g=c.hiss(1800,.9,1.1,a,b),m=ac.createGain();m.gain.value=.55;m.connect(g.gain);c.osc('square',pick([75,100,150])/c.pt,0,a,b,m);c.osc('sine',1200,.24,a,b);c.osc('sine',2400,.2,a,b)},
 // the carrier goes, and what is left winds down with the motor
 sag(c,a,b){const o=c.osc('sawtooth',300,.55,a,b),h=c.osc('square',FSK[0][0],.3,a,b);let q=a;for(let k=0;q<b;k++){const u=(q-a)/(b-a);o.frequency.setValueAtTime(300*c.pt*2**(-1.9*u),q);h.frequency.setValueAtTime(pick(FSK[0])*c.pt*2**(-1.3*u),q);q+=.012+.05*u}}};
const CRIES=[['answer','chat','wash'],['wash','chat','wash'],['dial','chat','wash'],['probe','wash','sag'],['chat','probe','wash'],['answer','wash','sag'],['wash','sag'],['dial','wash','sag'],['chat','wash','chat','wash']];
// who gets to scream: a bit under half, and never more than two silent deaths in a row
const cries=()=>random()<.4||++hush>2?(hush=0,true):false;
// size 1 = a normal frame, lower is bigger. voice 0 = no head left, so no mouth. slow = it died in slow motion
function scream(size=1,voice=1,long=1,slow=0){if(!ac||mute||ac.state!=='running'||ac.currentTime-screamT<1.3)return;screamT=ac.currentTime;const d=screamAt(ac.currentTime,size,voice,long,slow);duck(.4,d*1.25)}
// Every one is put together on the spot: which calls, in what order, how fast, how high, how hard, how long
function screamAt(t,size=1,voice=1,long=1,slow=0){let k;do k=floor(random()*CRIES.length);while(k===lastCry);lastCry=k;
 const sp=2**rr(-.75,.95)*(slow?.7:1),lean=rr(-.65,.9),force=rr(.65,1.3),pt=(.7+.3*size)*2**rr(-.32,.3),d=clamp(rr(.75,1.35)/sqrt(sp),.5,1.6)*long,end=t+d,V=SCREAM*(.7+.35*force);
 const out=ac.createGain(),e=out.gain;out.connect(mixer(1,long>1?.4:.15));e.setValueAtTime(0,t);e.linearRampToValueAtTime(V*rr(.6,1),t+.02);e.linearRampToValueAtTime(V,t+d*rr(.25,.6));
 for(let q=t+d*rr(.6,.85),v=V;q<end-.03;v*=.86){e.setValueAtTime(v,q);q+=rr(.025,.08);e.setValueAtTime(0,q);q+=rr(.01,.04)}e.setValueAtTime(0,end);                      // the line breaking up
 const line=phone(out,.8+force*.9),src=ac.createGain(),dry=ac.createGain();dry.gain.value=voice?.6:1;src.connect(dry);dry.connect(line);
 if(voice){const[a,b]=pick([[[620,840],[380,420]],[[1250,1700],[820,900]],[[540,760],[1150,980]]]);for(const[f,w]of[[a,1.2],[b.map(x=>x*1.9),.9]]){const m=ac.createBiquadFilter(),g=ac.createGain();m.type='bandpass';m.Q.value=4;m.frequency.setValueAtTime(f[0],t);m.frequency.linearRampToValueAtTime(f[1],t+d*rr(.2,.5));m.frequency.linearRampToValueAtTime(f[0]*.65,end);g.gain.value=w;src.connect(m);m.connect(g);g.connect(line)}} // the mouth
 const c=caller(src,t,d,pt,sp,lean),plan=CRIES[k],w=plan.map(()=>rr(.55,1.5)),sum=w.reduce((a,b)=>a+b);let q=t;plan.forEach((n,i)=>{const l=d*w[i]/sum;CALL[n](c,q,min(end,q+l+.02));q+=l});
 const way=pick([[0,260,-500],[150,0,-900],[-200,300,500],[0,-150,-300],[300,-200,-1100]]);for(let i=0;i<9;i++){const u=i/8,b=u<.5?mix(way[0],way[1],u*2):mix(way[1],way[2],u*2-1);c.bend.offset.setValueAtTime(round((b*force-(slow?max(0,1-u*d/.45)*1100:0))/50)*50,t+d*u)} // pitch moves in steps, never a glide: a machine, not a throat
 const m=c.osc('sawtooth',150,.24,t,end);[.2,.38,.55,.7,.85].forEach((u,i)=>m.frequency.setValueAtTime([168,150,126,106,84][i]*pt,t+d*u));                                 // a flat motor drone where the voice would be
 return d}
// a mouthful of the same noise, for steel meeting steel
function spit(d,v,o=bus,t=ac.currentTime,pt=1.45){const out=ac.createGain();out.gain.setValueAtTime(v,t);out.gain.setValueAtTime(v,t+d*.55);out.gain.exponentialRampToValueAtTime(v*.15,t+d);out.gain.setValueAtTime(0,t+d);out.connect(o);
 const c=caller(phone(out,1.5,700,6200),t,d,pt*2**rr(-.2,.25),2**rr(-.4,1),rr(-.6,1)),a=pick(['chat','chat','probe','answer','dial']),k=t+d*rr(.3,.65);CALL[a](c,t,k);CALL.wash(c,k-.01,t+d)}
// A clang, not a bell. A bell is a few tones in step (2:3:4), in beating pairs, ringing on. This is ten that agree on nothing, driven until they grind, and gone in a quarter of a second. It never lands on the same spot twice
const PLATE=[1,1.41,1.87,2.23,2.71,3.19,3.86,4.47,5.21,6.03];
function clang(f,d,v,o=bus,t=ac.currentTime){const w=ac.createWaveShaper(),h=ac.createBiquadFilter(),g=ac.createGain(),s=ac.createGain();if(!grit)crunch(800,.01,.0001,o,t);w.curve=grit;h.type='highpass';h.frequency.value=f*.75;s.gain.value=.5;s.connect(w);w.connect(h);h.connect(g);g.connect(o);
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(v*.32,t+d*.28);g.gain.exponentialRampToValueAtTime(.0004,t+d);
 PLATE.forEach((r,i)=>{const F=f*r*rr(.965,1.035),L=d*rr(.55,1.05)*(1-i*.055);if(F>15000)return;const c=ac.createOscillator(),q=ac.createGain();c.type=i%3?'sine':'square';c.frequency.setValueAtTime(F*1.012,t);c.frequency.exponentialRampToValueAtTime(F*.99,t+L);q.gain.setValueAtTime(rr(.12,.5)*(i%3?1:.5),t);q.gain.exponentialRampToValueAtTime(.001,t+L);c.connect(q);q.connect(s);c.start(t);c.stop(t+L+.01)})}

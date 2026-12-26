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

// ---- lightning: a call cut to ribbons ----
// Scrambled data, two-tone chatter, test tones and looped scraps, in packets a few thousandths of a second long. Hard on, hard off, with more and more nothing between them, and the weight of the strike underneath.
// d = seconds. gap = how much of it is silence at the start and at the end. low = how hard it hits, from one pitch down to another in ld seconds. snap = the first cracks. up = it builds instead of falling apart
const RIBBON={bolt:{n:10,d:.2,gap:[.0,.62],low:.95,from:220,to:50,ld:.085,snap:2,pt:1.1},big:{n:7,d:.38,gap:[.0,.68],low:1.35,from:180,to:36,ld:.17,snap:3,pt:.92},zap:{n:8,d:.28,gap:[.02,.7],low:1,from:200,to:44,ld:.11,snap:2,pt:1.02},
 set:{n:7,d:.36,gap:[.0,.64],low:1.2,from:180,to:36,ld:.16,snap:4,pt:1.25,pops:[0,.05,.105]},sky:{n:7,d:.26,gap:[.02,.66],low:1,from:160,to:42,ld:.12,snap:2,pt:.9},fall:{n:4,d:.95,gap:[.0,.82],low:1.5,from:130,to:25,ld:.6,snap:5,pt:.78},
 call:{n:4,d:.62,gap:[.86,.05],low:0,from:60,to:60,ld:.1,snap:0,pt:.8,up:1.9},line:{n:5,d:.5,gap:[.3,.72],low:.25,from:120,to:58,ld:.2,snap:1,pt:.85}},ribbons={};
function ribbon(K){const sr=ac.sampleRate,N=floor(sr*K.d),b=ac.createBuffer(1,N,sr),x=b.getChannelData(0),pt=K.pt*2**rr(-.28,.28),hum=pick([75,100,150,200]),tail=K.d*.12;let i=0,from=0,len=0;
 while(i<N){const u=i/N,L=floor(sr*(K.up?rr(.004,.02-.012*u):rr(.004,.018-.009*u)));if(random()<mix(K.gap[0],K.gap[1],u**.7)&&i>sr*.012){i+=floor(L*rr(.5,1.7));continue}                                  // nothing on the line
  const k=random(),end=min(N,i+L),lift=pt*(K.up?K.up**(floor(u*7)/7):1),v=rr(.62,1);
  if(k<.18&&len>60){const w=floor(sr*rr(.0017,.0052)),a=from;for(let q=i;q<end;q++)x[q]=x[a+(q-i)%min(w,len)]||0}                                                                                          // a scrap of the last packet, stuck
  else if(k<.55){const s=floor(random()*2)*2,B=floor(sr/pick([1200,1800,2400])),A=FSK[s],C=FSK[s+1];let p=random(),r=random(),f=0,h=0;for(let q=i;q<end;q++){if((q-i)%B===0){f=pick(A)*lift/sr;h=pick(C)*lift/sr}p+=f;r+=h;x[q]=v*((p%1<.5?.52:-.52)+(r%1<.5?.42:-.42))}} // chatter, far too fast
  else if(k<.9){const H=max(2,floor(sr/(rr(4600,9800)*lift)));let n=0;for(let q=i;q<end;q++){if((q-i)%H===0)n=(random()*2-1)*1.25;x[q]=v*n}}                                                               // scrambled data at a fraction of the rate
  else{const f=pick([1200,2100,2400,...DTMF[1]])*lift/sr,F=floor(sr*.0026);for(let q=i;q<end;q++)x[q]=v*sin((q-i)*f*2*PI)*(floor((q-i)/F)&1?-1:1)*.9}                                                  // the answer tone, turned over and over
  from=i;len=end-i;i=end}
 let h1=0,h2=0,l1=0,l2=0,pk=0;const H=1-Math.exp(-2*PI*240/sr),L=1-Math.exp(-2*PI*6800/sr),pops=K.pops||[0];
 for(let q=0;q<N;q++){const t=q/sr,u=t/K.d;let y=round(x[q]*5)/5*((t*hum)%1<.6?1:.5);h1+=(y-h1)*H;y-=h1;h2+=(y-h2)*H;y-=h2;l1+=(y-l1)*L;l2+=(l1-l2)*L;y=l2*(K.up?.25+.75*u*u:(1-u)**.75+.12);                       // few bits, a mains hum chopping it, nothing low and nothing shrill
  for(const p of pops)if(t>=p){const w=t-p;if(w<K.ld)y+=sin(2*PI*K.from*K.ld/Math.log(K.from/K.to+1e-6)*(1-(K.to/K.from)**(w/K.ld))||0)*K.low*(1-w/K.ld)**1.6*(p<pops[pops.length-1]?.6:1)}
  x[q]=y}
 for(let k=0,t=0;k<K.snap;k++){const a=floor(t*sr),n=floor(sr*rr(.0009,.0022));for(let q=a;q<a+n&&q<N;q++)x[q]+=(random()<.5?-1:1)*(1-.13*k);t+=pops[k+1]?pops[k+1]-pops[k]:rr(.006,.03)}                                                // the air going: one bit loud
 for(let q=0;q<N;q++){x[q]=Math.tanh(x[q]*1.35);pk=max(pk,abs(x[q]))}for(let q=0;q<N;q++)x[q]*=.96/pk*min(1,(N-q)/(sr*.004));return b}
// play one. New takes are made as they are needed, one at a time, and after that they come round in no order
function crackle(k,v,o=bus,t=ac.currentTime){const K=RIBBON[k],l=ribbons[k]||(ribbons[k]=[]);let b;if(l.length<K.n)l.push(b=ribbon(K));else{do b=pick(l);while(b===K.last);}K.last=b;const s=ac.createBufferSource(),a=ac.createGain();s.buffer=b;s.playbackRate.value=rr(.93,1.09);a.gain.value=v*rr(.88,1.08);s.connect(a);a.connect(o);s.start(t)}

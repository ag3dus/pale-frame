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
const RIBBON={bolt:{n:10,d:.2,st:3,every:[.0005,.0085],low:.12,from:260,to:80,ld:.022,talk:.2,pt:2.8},big:{n:7,d:.4,st:5,every:[.0004,.0085],low:.3,from:200,to:48,ld:.065,talk:.2,pt:2.4},zap:{n:8,d:.3,st:4,every:[.0005,.009],low:.13,from:220,to:64,ld:.03,talk:.2,pt:2.7},
 set:{n:7,d:.4,st:6,every:[.0004,.0085],low:.28,from:200,to:46,ld:.07,talk:.2,pt:2.8,pops:[0,.05,.105]},sky:{n:7,d:.28,st:3,every:[.0005,.0095],low:.16,from:180,to:54,ld:.04,talk:.18,pt:2.4},fall:{n:4,d:1.1,st:9,every:[.0004,.013],low:.5,from:130,to:28,ld:.32,talk:.18,pt:2.1},
 cut:{n:8,d:.1,st:2,every:[.0005,.006],low:0,from:200,to:60,ld:.02,talk:.3,pt:2.4},
 call:{n:4,d:.62,st:1,every:[.024,.0011],low:0,from:60,to:60,ld:.1,talk:.24,pt:1.9,up:2},line:{n:5,d:.5,st:6,every:[.0016,.014],low:.05,from:120,to:58,ld:.12,talk:.26,pt:2.2}},ribbons={};
// Crackle is not noise. It is a row of shocks: the air jumps in one sample and falls back slower, always the same way round, with nothing in between. A few are big and most are small.
// (Listeners call a sound crackle by the skewness of its slope: over 1 now and then, over 3 all the time. physics.byu.edu/docs/publication/3145)
function ribbon(K){const sr=ac.sampleRate,N=floor(sr*K.d),b=ac.createBuffer(1,N,sr),x=b.getChannelData(0),pt=K.pt*2**rr(-.3,.3),first=K.pops?.length||1,jumps=K.pops?[...K.pops]:[0];while(jumps.length<K.st)jumps.push(jumps[jumps.length-1]+K.d*rr(.55,1.35)/K.st);
 const shock=(i,v)=>{const w=sr*(.00005+.0002*v*random()+(v>.9?.00016:0));for(let q=0;q<w*8&&i+q<N;q++)x[i+q]+=v*Math.exp(-q/w)};
 // a scrap of the line, bright and cut off square. Each turn of it jumps up and slides down, so it bites like the rest
 const scrap_=(i,v)=>{const L=floor(sr*rr(.0012,.005)),e=min(N,i+L);if(random()<.65){const s=floor(random()*2)*2,B=max(8,floor(sr/pick([2400,3600,4800])));let p=0,f=0;for(let q=i;q<e;q++){if((q-i)%B===0)f=pick(FSK[s+floor(random()*2)])*pt/sr;p+=f;x[q]+=v*(1-(p%1))}}else{const H=max(3,floor(sr/rr(6000,12000)));let n=0;for(let q=i;q<e;q++){if((q-i)%H===0)n=random()**2*1.6;x[q]+=v*n;n*=.72}}return e};
 for(let j=0;j<jumps.length;j++){const t0=jumps[j]*sr,t1=j+1<jumps.length?jumps[j+1]*sr:N,V=K.up?.3:j<first?1:.85*(1-jumps[j]/K.d)**.6;let i=floor(t0);if(i>=N)break;
  if(!K.up){shock(i,V);i+=floor(sr*rr(.0018,.0034))}                                                    // the snap stands alone for a moment, then the rest tears after it
  while(i<t1){const u=K.up?i/N:min(1,(i-t0)/(sr*max(.04,K.d*.32))),fade=K.up?.2+.8*u*u:(1-u*.45)*(1-i/N)**.5,v=V*.8*fade*min(1,.2*(random()+.004)**-.6);if(i<N)shock(i,v);if(random()<K.talk)i=scrap_(i,v*.45);
   i+=max(4,floor(K.every[0]*(K.every[1]/K.every[0])**(K.up?u**.6:u)*-Math.log(1-random()*.96)*sr))}}
 // no body under it, more edge on top, and the biggest ones pressed down a little so the rest come up
 let h1=0,h2=0,m=0,l=0,pk=0;const H=1-Math.exp(-2*PI*650/sr),M=1-Math.exp(-2*PI*3200/sr),L=1-Math.exp(-2*PI*17000/sr);
 for(let q=0;q<N;q++){let y=x[q];h1+=(y-h1)*H;y-=h1;h2+=(y-h2)*H*.5;y-=h2;m+=(y-m)*M;y+=(y-m)*1.6;l+=(y-l)*L;x[q]=l;pk=max(pk,abs(l))}
 for(let q=0;q<N;q++){const t=q/sr;let y=Math.tanh(x[q]/pk*2.5)/.987;for(const p of K.pops||[0]){const w=t-p-.0015;if(w>0&&w<K.ld)y+=sin(2*PI*K.from*K.ld/Math.log(K.from/K.to+1e-6)*(1-(K.to/K.from)**(w/K.ld))||0)*K.low*(1-w/K.ld)**1.5}x[q]=y*.9*min(1,(N-q)/(sr*.003))}return b}
// ---- a cut in slow motion: a line sawn through while it is still talking ----
// Two-tone chatter, a run of test tones or a burst of dialling, full of holes, and then the carrier hangs on one note until it drops dead. Every cut in a row lands one step higher.
// The steps are a five-note minor scale in the key of the song that is playing, so no two of them grate, and the two tones that chatter are this step and the next: as far apart as a real modem's (980 and 1180 Hz)
const RUNGS=[0,3,5,7,10],ROOT={one:62,title:62,two:69,town:69,three:66,giant:69},rung=i=>hz((ROOT[songHere()]||62)+12*floor(i/5)+RUNGS[(i%5+5)%5]);
function severed(i,v,o=bus,t=ac.currentTime){const lo=rung(i),up=rung(i+1),d=rr(.23,.34),end=t+d,k=t+d*rr(.36,.56),out=ac.createGain(),e=out.gain;out.connect(o);e.setValueAtTime(v,t);
 for(let q=t+rr(.012,.03);q<k-.012;q+=rr(.018,.05)){e.setValueAtTime(0,q);q+=rr(.003,.009);e.setValueAtTime(v,min(q,k))}e.setValueAtTime(v,k);e.setValueAtTime(v*.8,end-.05);e.setValueAtTime(0,end);
 const c=caller(phone(out,1.6,420,6800),t,d,1,2**rr(-.2,1),rr(-.3,.9)),way=random();
 if(way<.55){const a=c.osc('square',lo,.42,t,k),b=c.osc('triangle',up*2,.6,t,k);for(let q=t;q<k;q+=c.beat(q,rr(.009,.02))){a.frequency.setValueAtTime(random()<.5?lo:up,q);b.frequency.setValueAtTime((random()<.5?lo:up)*2,q)}}
 else if(way<.8){const S=5,a=c.osc('square',lo,.4,t,k),b=c.osc('sine',lo*2,.6,t,k);for(let j=0;j<S;j++){const q=t+(k-t)*j/S,f=rung(i-S+1+j);a.frequency.setValueAtTime(f,q);b.frequency.setValueAtTime(f*2,q)}}
 else for(let q=t;q<k-.02;){const l=min(k-q,c.beat(q,rr(.03,.055)));c.osc('sine',rung(i+floor(random()*2))*2,.55,q,q+l);c.osc('sine',rung(i+3+floor(random()*2))*2,.5,q,q+l);q+=l+c.beat(q,.012)}
 c.hiss(clamp(lo*5,2600,6200),1,.55,t,k);
 const g=c.vol(.75,k,end),m=ac.createGain();c.osc('sine',lo*2,0,k,end,g);c.osc('square',lo,.24,k,end);m.gain.value=.2;m.connect(g.gain);c.osc('square',15*c.sp,0,k,end,m);let s=-1;for(let q=k+rr(.04,.08);q<end-.03;q+=rr(.05,.1)){g.gain.setValueAtTime(.75*s,q);s=-s}}
// play one. New takes are made as they are needed, one at a time, and after that they come round in no order
function crackle(k,v,o=bus,t=ac.currentTime,rate=1){const K=RIBBON[k],l=ribbons[k]||(ribbons[k]=[]);let b;if(l.length<K.n)l.push(b=ribbon(K));else{do b=pick(l);while(b===K.last);}K.last=b;const s=ac.createBufferSource(),a=ac.createGain();s.buffer=b;s.playbackRate.value=rr(.93,1.09)*rate;a.gain.value=v*rr(.88,1.08);s.connect(a);a.connect(o);s.start(t)}

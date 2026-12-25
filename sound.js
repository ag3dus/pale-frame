// ===== SOUND: everything is synthesised, no audio files =====
let ac,mute=false,nb,bus;
function audio(){if(ac){ac.resume();return}try{ac=new AudioContext;bus=ac.createGain();bus.gain.value=mute?0:.8;bus.connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1;musicOn()}catch{}}
function tone(f,f2,d,v,ty,t=ac.currentTime){const o=ac.createOscillator(),a=ac.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(bus);o.start(t);o.stop(t+d)}
function noise(f,d,v,ty,t=ac.currentTime){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=nb;s.loop=true;b.type=ty||'lowpass';b.frequency.value=f;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(a).connect(bus);s.start(t,random()*.5);s.stop(t+d)}
// ---- struck steel. A real bar rings at these overtones (not a chord), and the high ones die first. Two of each, a hair apart, so it shimmers ----
const BAR=[[1,.6,1],[2.756,1,.8],[5.404,.55,.5],[8.933,.28,.28]];
let verb=null; // a big empty hall for the loud moments
function hall(){if(verb&&verb.context===ac)return verb;const n=floor(ac.sampleRate*1.3),b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){const u=i/n;l+=(random()*2-1-l)*(.6-.45*u);d[i]=l*(1-u)**3}}verb=ac.createConvolver();verb.buffer=b;verb.connect(bus);return verb}
function mixer(v=1,wet=0){const o=ac.createGain();o.gain.value=v;o.connect(bus);if(wet){const w=ac.createGain();w.gain.value=wet;o.connect(w);w.connect(hall())}return o}
function steel(f,d,v,o=bus,t=ac.currentTime){for(const[r,a,l]of BAR)for(const s of[-1,1]){const F=f*r*(1+s*.0032),L=d*l;if(F>14000)continue;const c=ac.createOscillator(),q=ac.createGain();c.frequency.setValueAtTime(F,t);c.frequency.exponentialRampToValueAtTime(F*.986,t+L);q.gain.setValueAtTime(.0001,t);q.gain.linearRampToValueAtTime(v*a*.5,t+.0015);q.gain.exponentialRampToValueAtTime(.0004,t+L);c.connect(q);q.connect(o);c.start(t);c.stop(t+L+.02)}}
// a blade dragged through the air or along another blade: a band of noise sliding from f to f2. up = how much of it is spent swelling
function scrape(f,f2,d,v,q=2,o=bus,t=ac.currentTime,up=0){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=nb;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(up?.001:v,t);if(up)a.gain.exponentialRampToValueAtTime(v,t+d*up);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b);b.connect(a);a.connect(o);s.start(t,random()*.5);s.stop(t+d+.02)}
let grit=null;const crunch=(f,d,v,o=bus,t=ac.currentTime)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),w=ac.createWaveShaper(),a=ac.createGain();if(!grit){grit=new Float32Array(513);for(let i=0;i<513;i++)grit[i]=Math.tanh((i/256-1)*5)}w.curve=grit;s.buffer=nb;s.loop=true;b.type='lowpass';b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(max(60,f*.25),t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b);b.connect(w);w.connect(a);a.connect(o);s.start(t,random()*.5);s.stop(t+d+.02)};
// the music steps back for a moment so the hit has the room to itself
function duck(k,d){if(!mbus)return;const g=mbus.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(mgain()*k,t);g.setValueAtTime(mgain()*k,t+d*.35);g.linearRampToValueAtTime(mgain(),t+d)}
// what you hear while time is slowed: a low drone, a heartbeat, and a hiss that climbs until time comes back
let humming=null;
function hum(on,d=3.2){if(humming){const h=humming,t=ac.currentTime;humming=null;h.o.gain.cancelScheduledValues(t);h.o.gain.setValueAtTime(h.o.gain.value,t);h.o.gain.linearRampToValueAtTime(0,t+.07);for(const n of h.l)n.stop(t+.09)}
 if(!on||!ac||mute||ac.state==='suspended')return;const t=ac.currentTime,o=mixer(1,.35),l=[],lp=ac.createBiquadFilter(),g=ac.createGain();o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(1,t+.25);lp.type='lowpass';lp.frequency.setValueAtTime(110,t);lp.frequency.linearRampToValueAtTime(260,t+d);g.gain.value=.13;lp.connect(g);g.connect(o);
 for(const f of[41.2,41.9,61.8]){const c=ac.createOscillator();c.type='sawtooth';c.frequency.value=f;c.connect(lp);c.start(t);c.stop(t+d+1);l.push(c)}
 const s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=nb;s.loop=true;b.type='bandpass';b.Q.value=5;b.frequency.setValueAtTime(260,t);b.frequency.exponentialRampToValueAtTime(3400,t+d);a.gain.setValueAtTime(.004,t);a.gain.linearRampToValueAtTime(.09,t+d);s.connect(b);b.connect(a);a.connect(o);s.start(t);s.stop(t+d+1);l.push(s);
 for(let q=.3,k=0;q<d;q+=max(.42,.78-k++*.07))for(const[w,v]of[[0,.34],[.17,.22]]){const c=ac.createOscillator(),e=ac.createGain();c.frequency.setValueAtTime(74,t+q+w);c.frequency.exponentialRampToValueAtTime(36,t+q+w+.14);e.gain.setValueAtTime(.0001,t+q+w);e.gain.linearRampToValueAtTime(v,t+q+w+.012);e.gain.exponentialRampToValueAtTime(.001,t+q+w+.2);c.connect(e);e.connect(o);c.start(t+q+w);c.stop(t+q+w+.22);l.push(c)}
 humming={o,l}}
const lastS={};
function snd(k,m){if(!ac||mute||ac.state!=='running')return;const n=ac.currentTime;if(n-(lastS[k]||0)<.035)return;lastS[k]=n;SFX(.9+random()*.2,n,m)[k]?.()}
const SFX=(f,n,m)=>({
 // time slows: everything drops an octave or three, and the hall opens up
 slowin(){const o=mixer(1,.6);duck(.25,3);tone(124,25,1.2,.38,'sine');tone(330,36,.95,.09,'sawtooth');scrape(6200,210,1,.14,1,o);steel(147,2.6,.045,o);steel(208,1.9,.025,o)},
 // each cut: edge, meat, then a blade ringing one step higher than the last
 slice(){const o=mixer(1,.7),b=294*2**(min(m||0,14)/12);scrape(9500,1500,.2,.24,1,o);noise(7200,.03,.14,'highpass');crunch(1500,.12,.04,o);noise(620,.2,.28,'bandpass');tone(185,40,.24,.32,'sine');steel(b*f**.15,1.1,.05,o,n+.012);steel(b*1.498,.7,.02,o,n+.03)},
 core(){const o=mixer(1,.7);tone(330,990,.25,.1,'triangle');steel(660,1.4,.035,o);steel(990,1.1,.025,o,n+.06);tone(90,30,.5,.34,'sine')},
 // time comes back and the whole machine drops to the floor in bits
 apart(){const o=mixer(1,.55);duck(.3,1.1);scrape(500,8200,.13,.2,1,o,n,.9);const t=n+.1;tone(118,22,1.1,.42,'sine',t);crunch(2600,.4,.16,o,t);noise(380,.5,.26,'lowpass',t);noise(1100,.24,.24,'bandpass',t);steel(131,1.6,.06,o,t);for(let i=0;i<min(12,3+(m||0));i++){const q=t+.16+random()**1.3*.85;steel(rr(380,1250),rr(.07,.2),rr(.014,.034),o,q);noise(rr(700,2600),.05,rr(.04,.09),'bandpass',q)}},
 chunk(){noise(620*f,.07,.1);steel(rr(420,900),.08,.016);tone(130*f,52,.06,.07,'sine')},
flesh(){noise(520,.09,.2);tone(150*f,48,.07,.09,'sine')},tear(){noise(900,.28,.34,'bandpass');noise(380,.34,.3);tone(120*f,36,.26,.2,'sawtooth')},mag(){noise(4200,.03,.1);tone(310,190,.05,.05)},chain(){noise(2600,.045,.13);tone(170*f,60,.05,.12)},scatter(){noise(1700,.3,.42);tone(120*f,30,.22,.34,'sine');noise(5200,.05,.2)},rifle(){noise(3600,.12,.34);noise(900,.4,.22);tone(210*f,34,.2,.28,'sine')},shell(){noise(600,.24,.34);tone(100*f,30,.26,.34,'sine')},step(){noise(420,.05,.035)},stomp(){noise(260,.14,.16);tone(62*f,34,.14,.14,'sine')},hit(){noise(3400,.05,.16);tone(300*f,90,.08,.12);tone(120,50,.1,.16,'sine')},slam(){tone(88*f,30,.3,.42,'sine');noise(900,.16,.3);tone(190*f,60,.09,.12);noise(3800,.04,.14)},whoosh(){noise(620,.2,.12,'bandpass')},servo(){tone(150,250,.16,.035,'sawtooth');noise(700,.2,.06)},thump(){tone(130,45,.16,.25,'sine');noise(1200,.1,.12)},thud(){tone((m===CONC?300:170)*f,70,.07,.07);noise(1500,.06,.12)},break(){noise(m===CONC?2600:1800,.18,.22);tone(140*f,45,.12,.1)},boom(){noise(700,.5,.5);tone(95,28,.4,.32,'sine')},swing(){noise(900,.09,.06)},rivet(){noise(3200,.05,.12);tone(240*f,90,.05,.07)},dash(){noise(3200,.16,.1,'highpass')},guard(){noise(1500,.07,.08,'bandpass');tone(210,300,.07,.04,'triangle')},
 // a round turned aside: a hard ping and a whine going away
 ping(){const o=mixer(1,.3);noise(7600,.014,.26,'highpass');steel(1180*f,.5,.05,o);scrape(5600,1900,.26,.06,7,o);tone(150,58,.1,.2,'sine')},
 // a blade beaten aside: crack, steel, the edge sliding off, and a kick under it
 parry(){const o=mixer(1,.55);duck(.35,.55);noise(6800,.02,.22,'highpass');crunch(3200,.05,.05,o);steel(466*f**.4,1.5,.085,o);steel(699*f**.4,1.1,.035,o);scrape(2300,8200,.26,.09,1.6,o,n+.01);tone(172,38,.32,.36,'sine')},
 // the big one: lower, longer, two blows deep, and the hall answers
 clash(){const o=mixer(1,.95);duck(.15,1.3);noise(6200,.03,.24,'highpass');crunch(4200,.1,.06,o);steel(311*f**.3,2.8,.095,o);steel(466*f**.3,2,.045,o);steel(932*f**.3,.9,.02,o,n+.07);scrape(1700,9200,.45,.1,1.3,o,n+.015);tone(146,24,.75,.38,'sine');tone(73,30,.6,.1,'triangle');noise(420,.3,.12)},
 // a fist landing. m = how much is behind it, 1 to 3
 punch(){const k=m||1;tone((118+k*14)*f,34,.09+k*.045,.2+k*.045,'sine');noise(560-k*60,.05+k*.03,.16+k*.03);noise(2600,.018,.12+k*.02,'highpass');if(k>1){crunch(900+k*200,.05+k*.02,.035+k*.013);steel(196*f,.12+k*.08,.01*k)}},
 whip(){noise(1100*f,.08,.07,'bandpass')},
 // a click right on the beat: a small bright tick, one step higher every time in a row
 beat(){const b=880*2**([0,2,4,7,9,12][min(m||0,5)]/12);tone(b,b,.07,.035,'triangle');tone(b*2,b*2,.035,.014,'sine')},
 // the guard taking a hit: dull, short, heavy
 block(){noise(2300,.035,.26,'bandpass');crunch(1500,.07,.14);steel(247*f,.3,.11,mixer(1,.15));tone(138,44,.17,.36,'sine')},
 broke(){const o=mixer(1,.5);crunch(2200,.35,.09,o);steel(196,.9,.06,o);scrape(3600,420,.55,.13,1,o);tone(220,34,.5,.2,'sawtooth');tone(110,28,.4,.3,'sine')},
 // a power attack fully wound
 peak(){const o=mixer(1,.4);steel(1397,.45,.03,o);scrape(2600,9000,.2,.06,2,o,n,.7)},
cue(){tone(1760,1640,.1,.04,'triangle')},warn(){tone(330,250,.16,.05,'square')},crack(){noise(2700,.07,.24);tone(560*f,130,.08,.12)},clank(){tone(620*f,240,.1,.07);noise(3000,.05,.1)},wreck(){noise(2200,.22,.2);tone(210*f,50,.2,.1)},coin(){tone(920*f,1500,.06,.03)},gear(){tone(440,660,.08,.06);noise(4000,.04,.08)},growl(){tone(74,44,.5,.16,'sawtooth')},ouch(){tone(260,80,.2,.13,'sawtooth')},buzz(){tone(58,54,.5,.16,'sawtooth');noise(5200,.35,.14,'highpass');tone(1900*f,240,.09,.05)},lance(){noise(1300,.16,.42);noise(3600,.4,.16,'highpass');tone(150,34,.2,.34,'sine');tone(900,300,.12,.06)},empty(){tone(130,110,.09,.07)},valve(){tone(190,50,.12,.3,'square');noise(1800,.12,.3);tone(96,34,.9,.14,'sawtooth')},chest(){[392,523,659].forEach((q,i)=>tone(q,q,.18,.05,'square',n+i*.07))},level(){[330,415,494,659].forEach((q,i)=>tone(q,q,.3,.06,'square',n+i*.09))}});
// A dying machine: a modem handshake pushed through a throat. Answer tone, two channels of chatter, the wash of data, then the line drops.
// The only human part is the mouth shape: two vowel filters that open and close over the line noise. All of it is squeezed into a phone line.
// size 1 = a normal frame, lower is bigger. voice 0 = no head left, so no mouth.
const SCREAM=.085; // how loud
let screamT=-9;
function scream(size=1,voice=1,long=1){if(!ac||mute||ac.state!=='running'||ac.currentTime-screamT<2.2)return;screamT=ac.currentTime;screamAt(ac.currentTime,size,voice,long)}
function screamAt(t,size,voice,long){const d=rr(.8,1.15)*long,end=t+d,pt=.7+.3*size,G=(v,to)=>{const a=ac.createGain();a.gain.setValueAtTime(v,t);a.connect(to);return a},O=(ty,f,to)=>{const o=ac.createOscillator();o.type=ty;o.frequency.setValueAtTime(f*pt,t);o.connect(to);o.start(t);o.stop(end+.02);return o},F=(ty,f,q,to)=>{const b=ac.createBiquadFilter();b.type=ty;b.frequency.setValueAtTime(f,t);b.Q.value=q;b.connect(to);return b},ramp=(p,...l)=>{for(const[u,v]of l)p.linearRampToValueAtTime(v,t+d*u)};
 const out=G(0,bus),e=out.gain;ramp(e,[.03,SCREAM],[.6,SCREAM]);
 for(let k=0,q=t+d*.72;q<end-.03;k++){e.setValueAtTime(SCREAM*(1-k*.13),q);q+=rr(.03,.07);e.setValueAtTime(0,q);q+=rr(.012,.035)}e.setValueAtTime(0,end); // the line breaking up
 const line=F('highpass',320,.7,F('lowpass',3300,.7,out)),crush=ac.createWaveShaper(),c=new Float32Array(1025);for(let i=0;i<1025;i++)c[i]=round(Math.tanh((i/512-1)*1.6)*7)/7;crush.curve=c;crush.connect(line); // phone line, few bits
 const dry=G(voice?.5:.9,crush),src=G(1,dry);if(voice)for(const[a,b,w]of[[620,380,1.5],[1250,820,1.3]]){const f=F('bandpass',a,4,G(w,crush));ramp(f.frequency,[.18,a*1.35],[.5,a*1.2],[1,b]);src.connect(f)} // the mouth
 const an=G(.5,src);ramp(an.gain,[.2,.5],[.24,0]);O('square',15/pt,G(.18,an.gain));O('sine',2100,an); // answer tone
 const fk=G(0,src);ramp(fk.gain,[.16,0],[.2,.42],[.6,.42],[.75,.2],[1,.12]);const lo=O('square',1070,G(.45,fk)),up=O('triangle',2025,G(.7,fk));for(let q=t+d*.16;q<end;q+=rr(.007,.016)){lo.frequency.setValueAtTime((random()<.5?1070:1270)*pt,q);up.frequency.setValueAtTime((random()<.5?2025:2225)*pt,q)} // chatter
 const ws=G(0,src);ramp(ws.gain,[.42,0],[.56,.75],[1,.8]);const n=ac.createBufferSource();n.buffer=nb;n.loop=true;const ng=G(.9,ws);n.connect(F('bandpass',1800,.9,ng));n.start(t,random()*.5);n.stop(end);O('square',75,G(.5,ng.gain));O('sine',1200,G(.25,ws));O('sine',2400,G(.2,ws)); // data
 const gr=G(0,src);ramp(gr.gain,[.05,.22],[.5,.3],[1,.1]);const b=O('sawtooth',150,gr);[.2,.38,.55,.7,.85].forEach((u,k)=>b.frequency.setValueAtTime([168,150,126,106,84][k]*pt,t+d*u))} // a flat motor drone where the voice would be

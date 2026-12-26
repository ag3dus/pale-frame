// ===== SOUND: everything is synthesised, no audio files =====
let ac,mute=false,nb,bus,wool;
function audio(){if(ac){ac.resume();return}try{ac=new AudioContext;bus=ac.createGain();bus.gain.value=mute?0:.8;wool=ac.createBiquadFilter();wool.type='lowpass';wool.frequency.value=ac.sampleRate/2;bus.connect(wool);wool.connect(ac.destination);nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=random()*2-1;musicOn()}catch{}}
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
// in focus everything sounds as if it came through a wall
function muffle(on){if(wool)wool.frequency.setTargetAtTime(on?1900:ac.sampleRate/2,ac.currentTime,on?.05:.12)}
function hum(on,d=3.2){if(humming){const h=humming,t=ac.currentTime;humming=null;h.o.gain.cancelScheduledValues(t);h.o.gain.setValueAtTime(h.o.gain.value,t);h.o.gain.linearRampToValueAtTime(0,t+.07);for(const n of h.l)n.stop(t+.09)}
 if(!on||!ac||mute||ac.state==='suspended')return;const t=ac.currentTime,o=mixer(1,.35),l=[],lp=ac.createBiquadFilter(),g=ac.createGain();o.gain.setValueAtTime(0,t);o.gain.linearRampToValueAtTime(1,t+.25);lp.type='lowpass';lp.frequency.setValueAtTime(110,t);lp.frequency.linearRampToValueAtTime(260,t+d);g.gain.value=.13;lp.connect(g);g.connect(o);
 for(const f of[41.2,41.9,61.8]){const c=ac.createOscillator();c.type='sawtooth';c.frequency.value=f;c.connect(lp);c.start(t);c.stop(t+d+1);l.push(c)}
 const s=ac.createBufferSource(),b=ac.createBiquadFilter(),a=ac.createGain();s.buffer=nb;s.loop=true;b.type='bandpass';b.Q.value=5;b.frequency.setValueAtTime(260,t);b.frequency.exponentialRampToValueAtTime(3400,t+d);a.gain.setValueAtTime(.004,t);a.gain.linearRampToValueAtTime(.09,t+d);s.connect(b);b.connect(a);a.connect(o);s.start(t);s.stop(t+d+1);l.push(s);
 for(let q=.3,k=0;q<d;q+=max(.42,.78-k++*.07))for(const[w,v]of[[0,.34],[.17,.22]]){const c=ac.createOscillator(),e=ac.createGain();c.frequency.setValueAtTime(74,t+q+w);c.frequency.exponentialRampToValueAtTime(36,t+q+w+.14);e.gain.setValueAtTime(.0001,t+q+w);e.gain.linearRampToValueAtTime(v,t+q+w+.012);e.gain.exponentialRampToValueAtTime(.001,t+q+w+.2);c.connect(e);e.connect(o);c.start(t+q+w);c.stop(t+q+w+.22);l.push(c)}
 humming={o,l}}
const lastS={};
function snd(k,m){if(!ac||mute||ac.state!=='running')return;const n=ac.currentTime;if(n-(lastS[k]||0)<.035)return;lastS[k]=n;SFX(.9+random()*.2,n,m)[k]?.()}
const SFX=(f,n,m)=>({
 jab(){const o=mixer(1,.2);tone(170,38,.2,.34,'sine');crunch(2200,.07,.08,o);steel(392*f,.2,.04,o);scrape(5200,700,.42,.08,1.3,o,n+.04);tone(74,34,.14,.22,'sine',n+.32);tone(70,32,.15,.15,'sine',n+.49)},heart(){tone(78,34,.13,.3,'sine');tone(70,32,.15,.2,'sine',n+.17)},focusin(){scrape(4200,170,.45,.12,1);tone(160,36,.55,.26,'sine')},focusout(){scrape(260,3800,.26,.09,1.2,bus,n,.8);tone(48,120,.2,.18,'sine')},
 // time slows: everything drops an octave or three, and the hall opens up
 slowin(){const o=mixer(1,.6);duck(.25,3);tone(124,25,1.2,.38,'sine');tone(330,36,.95,.09,'sawtooth');scrape(6200,210,1,.14,1,o);steel(147,2.6,.045,o);steel(208,1.9,.025,o)},
 // each cut: a crack, the edge, the meat, and the line screaming one step higher than the last. See severed in modem.js
 slice(){const o=mixer(1,.3),i=min(m||1,14)-1;crackle('cut',.4,o,n,2**(i*.045));scrape(9500,1500,.14,.13,1,o);crunch(1500,.12,.04,o);noise(620,.2,.24,'bandpass');tone(185,40,.24,.32,'sine');severed(i,.098*.985**i,o,n+.006)},
 core(){const o=mixer(1,.7),b=rung(min(m||1,14)-1);tone(b,b*3,.25,.1,'triangle');steel(b*2,1.4,.035,o);steel(b*3,1.1,.025,o,n+.06);tone(90,30,.5,.34,'sine')},
 // time comes back and the whole machine drops to the floor in bits
 apart(){const o=mixer(1,.55);duck(.3,1.1);scrape(500,8200,.13,.2,1,o,n,.9);const t=n+.1;tone(118,22,1.1,.42,'sine',t);crunch(2600,.4,.16,o,t);noise(380,.5,.26,'lowpass',t);noise(1100,.24,.24,'bandpass',t);steel(131,1.6,.06,o,t);for(let i=0;i<min(12,3+(m||0));i++){const q=t+.16+random()**1.3*.85;steel(rr(380,1250),rr(.07,.2),rr(.014,.034),o,q);noise(rr(700,2600),.05,rr(.04,.09),'bandpass',q)}},
 chunk(){noise(620*f,.07,.1);steel(rr(420,900),.08,.016);tone(130*f,52,.06,.07,'sine')},
flesh(){noise(520,.09,.2);tone(150*f,48,.07,.09,'sine')},tear(){noise(900,.28,.34,'bandpass');noise(380,.34,.3);tone(120*f,36,.26,.2,'sawtooth')},armgun(){const o=mixer(1,.12);noise(5200,.018,.4,'highpass');crunch(1900,.06,.07,o);tone(190*f,40,.13,.3,'sine');noise(900,.1,.2)},armchain(){noise(2300,.05,.15);tone(150*f,52,.06,.14);noise(6800,.012,.12,'highpass')},mag(){noise(4200,.03,.1);tone(310,190,.05,.05)},chain(){noise(2600,.045,.13);tone(170*f,60,.05,.12)},scatter(){noise(1700,.3,.42);tone(120*f,30,.22,.34,'sine');noise(5200,.05,.2)},rifle(){noise(3600,.12,.34);noise(900,.4,.22);tone(210*f,34,.2,.28,'sine')},shell(){noise(600,.24,.34);tone(100*f,30,.26,.34,'sine')},smg(){noise(3100,.05,.2);tone(230*f,70,.06,.16)},cannon(){const o=mixer(1,.3);noise(2900,.06,.4);noise(700,.3,.34);tone(150*f,28,.3,.42,'sine');crunch(1800,.08,.05,o)},needle(){noise(6400,.03,.07,'highpass');tone(1500*f,420,.05,.035,'triangle');noise(900,.04,.05)},harpoon(){noise(1500,.1,.28);tone(260*f,90,.14,.2);scrape(900,4200,.3,.06,2,bus,n+.03)},reel(){scrape(3800,900,.4,.09,3);for(let i=0;i<7;i++)noise(2600,.012,.09,'bandpass',n+i*.045);tone(120,190,.35,.08,'sawtooth')},
 // a railgun fills up: two whines climbing past each other. Then it lets go
 railup(){tone(130,1040,.62,.045,'sawtooth');tone(196,1580,.6,.03,'triangle',n+.02);scrape(400,6200,.6,.05,2)},rail(){const o=mixer(1,.55);duck(.4,.5);noise(8200,.02,.5,'highpass');crunch(2400,.16,.1,o);tone(210*f,22,.55,.5,'sine');noise(480,.5,.34);scrape(9000,300,.5,.16,1,o);steel(311*f,.9,.03,o)},
 step(){noise(420,.05,.035)},stomp(){noise(260,.14,.16);tone(62*f,34,.14,.14,'sine')},hit(){noise(3400,.05,.16);tone(300*f,90,.08,.12);tone(120,50,.1,.16,'sine')},slam(){tone(88*f,30,.3,.42,'sine');noise(900,.16,.3);tone(190*f,60,.09,.12);noise(3800,.04,.14)},whoosh(){noise(620,.2,.12,'bandpass')},servo(){tone(150,250,.16,.035,'sawtooth');noise(700,.2,.06)},thump(){tone(130,45,.16,.25,'sine');noise(1200,.1,.12)},thud(){if(m===GLASS||m===FENCE){noise(5200,.03,.07,'bandpass');return}if(m===MEAT){noise(480,.08,.16);return}if(m===STEEL||m===FUEL||m===COIL){steel(rr(230,420),.12,.022);noise(1700,.04,.1);return}tone((m===CONC?300:170)*f,70,.07,.07);noise(1500,.06,.12)},
 break(){if(m===GLASS){noise(6800,.12,.2,'highpass');for(let k=0;k<5;k++)steel(rr(2100,4300),rr(.05,.16),.012,bus,n+random()*.16);return}if(m===FENCE){noise(4200,.08,.12,'bandpass');steel(rr(700,1100),.16,.02);return}if(m===MEAT){noise(520,.2,.26);tone(130*f,40,.18,.12);return}if(m===STEEL||m===FUEL||m===COIL){steel(rr(150,260),.4,.035);crunch(1700,.14,.06);noise(1100,.2,.16,'bandpass');return}noise(m===CONC?2600:1800,.18,.22);tone(140*f,45,.12,.1)},
 // the train. Five notes of a horn, twice, from far off; then the wheels over the joints. m = how near you are
 horn(){const o=mixer(.55*(m||1),.5),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700+900*(m||1);lp.connect(o);for(const[t,d]of[[0,.95],[1.25,1.5]])for(const q of[233,277,349,415,466]){const c=ac.createOscillator(),e=ac.createGain();c.type='sawtooth';c.frequency.setValueAtTime(q*.985,n+t);c.frequency.linearRampToValueAtTime(q,n+t+.12);e.gain.setValueAtTime(.0001,n+t);e.gain.linearRampToValueAtTime(.05,n+t+.1);e.gain.setValueAtTime(.05,n+t+d-.2);e.gain.linearRampToValueAtTime(.0001,n+t+d);c.connect(e);e.connect(lp);c.start(n+t);c.stop(n+t+d+.02)}},
 rails(){const k=m||1;noise(150,.24,.5*k);noise(1500,.035,.12*k,'bandpass');noise(1300,.035,.1*k,'bandpass',n+.06);tone(58*f,40,.2,.16*k,'sine')},
 blip(){const q=m||260;tone(q,q*.93,.05,.022,'triangle')},hiss(){scrape(3200,7800,.5,.2,.8,bus,n,.8);tone(300,900,.45,.03,'triangle')},pop(){noise(4200,.05,.3);tone(420*f,60,.12,.2,'sine')},sizzle(){noise(5200,.26,.07,'highpass')},
 // the arena door: the bolts let go, then it drags along its track
 unbolt(){const o=mixer(1,.35);tone(120*f,40,.16,.28,'sine');crunch(1500,.08,.07,o);steel(180*f,.3,.035,o);steel(236*f,.2,.025,o,n+.13);tone(92,36,.12,.2,'sine',n+.14)},slide(){const o=mixer(1,.3);scrape(130,230,1.05,.17,4,o,n+.12);scrape(620,880,.95,.03,8,o,n+.16);tone(50,72,1.05,.08,'sawtooth',n+.1)},
 // steel giving way, slowly, then all of it hitting the ground
 creak(){const o=mixer(1,.3);scrape(240,90,.7,.24,9,o);scrape(520,180,.6,.12,12,o,n+.1);tone(92,54,.6,.05,'sawtooth')},crash(){const o=mixer(1,.45);crunch(2100,.3,.12,o);for(let k=0;k<7;k++)steel(rr(120,620),rr(.15,.6),rr(.015,.04),o,n+random()*.3);noise(500,.4,.24)},boom(){noise(700,.5,.5);tone(95,28,.4,.32,'sine')},swing(){noise(900,.09,.06)},rivet(){noise(3200,.05,.12);tone(240*f,90,.05,.07)},dash(){noise(3200,.16,.1,'highpass')},guard(){noise(1500,.07,.08,'bandpass');tone(210,300,.07,.04,'triangle')},
 // a round turned aside: a hard ping and a whine going away
 ping(){const o=mixer(1,.2);noise(8200,.012,.26,'highpass');clang(2500*f**2,rr(.09,.17),.07,o);spit(rr(.1,.2),.05,o,n+.012,1.9);scrape(6400,2300,.2,.05,7,o);tone(150,58,.08,.18,'sine')},
 // a blade beaten aside: steel on steel, high and ugly, and the modem spitting down the line behind it
 parry(){const o=mixer(.78,.22);duck(.35,.5);noise(7400,.014,.26,'highpass');crunch(4600,.03,.05,o);clang(1700*f**2,rr(.26,.46),.12,o);if(random()<.45)clang(2350*f**2,rr(.12,.22),.07,o,n+rr(.03,.075));spit(rr(.22,.5),rr(.075,.115),o,n+rr(.01,.04));tone(172,42,.2,.34,'sine')},
 // the big one: two blows deep, and the whole call goes down with it
 clash(){const o=mixer(1,.55);duck(.15,1.1);noise(6800,.025,.26,'highpass');crunch(4600,.09,.07,o);clang(1250*f**2,rr(.3,.45),.12,o);clang(1900*f**2,rr(.2,.32),.09,o,n+rr(.06,.11));spit(rr(.45,.75),.1,o,n+.02,1.15);scrape(1700,9200,.4,.09,1.3,o,n+.015);tone(146,24,.7,.38,'sine');tone(73,30,.55,.1,'triangle');noise(420,.3,.12)},
 // a fist landing. m = how much is behind it, 1 to 3
 punch(){const k=m||1;tone((118+k*14)*f,34,.09+k*.045,.2+k*.045,'sine');noise(560-k*60,.05+k*.03,.16+k*.03);noise(2600,.018,.12+k*.02,'highpass');if(k>1){crunch(900+k*200,.05+k*.02,.035+k*.013);steel(196*f,.12+k*.08,.01*k)}},
 whip(){noise(1100*f,.08,.07,'bandpass')},
 // a click right on the beat: a small bright tick, one step higher every time in a row
 beat(){const b=880*2**([0,2,4,7,9,12][min(m||0,5)]/12);tone(b,b,.07,.035,'triangle');tone(b*2,b*2,.035,.014,'sine')},
 // the guard taking a hit: dull, short, heavy
 block(){noise(2300,.035,.26,'bandpass');crunch(1500,.07,.14);steel(247*f,.3,.11,mixer(1,.15));tone(138,44,.17,.36,'sine')},
// a shield beaten out of the way
 smash(){const o=mixer(1,.25);crunch(2600,.1,.08,o);clang(880*f**2,rr(.25,.38),.12,o);noise(1300,.16,.2,'bandpass');tone(150,40,.24,.34,'sine')},
 broke(){const o=mixer(1,.5);crunch(2200,.35,.09,o);steel(196,.9,.06,o);scrape(3600,420,.55,.13,1,o);tone(220,34,.5,.2,'sawtooth');tone(110,28,.4,.3,'sine')},
 // a power attack fully wound
 peak(){const o=mixer(1,.4);steel(1397,.45,.03,o);scrape(2600,9000,.2,.06,2,o,n,.7)},
 // ---- classes ----
 // lightning: see crackle in modem.js
 zap(){crackle('zap',.66,mixer(1,.07))},
 // a meter that has just filled
 full(){tone(196,588,.13,.06,'triangle');tone(784,784,.16,.022,'triangle',n+.1);noise(3800,.03,.08,'bandpass',n+.1)},
 // everything you took, let out
 pay(){const o=mixer(1,.45);duck(.35,.5);tone(132,24,.55,.42,'sine');crunch(1900,.24,.13,o);noise(420,.32,.3);clang(520*f,rr(.2,.3),.07,o);scrape(3200,240,.35,.09,1.1,o)},
 hot(){noise(4600,.025,.18);tone(480,960,.08,.06,'triangle');noise(3000,.03,.16,'bandpass',n+.06);tone(240*f,120,.06,.12,'square',n+.06)},
 toss(){scrape(500,2400,.2,.11,1.1,bus,n,.6)},draw_(){scrape(2400,8600,.17,.11,2.4,mixer(1,.2),n,.75);noise(6800,.015,.1,'highpass',n+.13)},catch(){noise(2400,.035,.2);tone(210*f,84,.07,.16,'sine');steel(430*f,.1,.03)},
 // bent light: the power runs down out of hearing. Coming back it runs up and pops
 cloak(){scrape(5600,240,.42,.08,1.5);for(let k=0;k<5;k++)tone(900-k*150,760-k*150,.06,.028,'sine',n+k*.06);tone(74,38,.4,.12,'sine')},uncloak(){scrape(280,6200,.17,.09,1.5,bus,n,.8);tone(180,1040,.13,.035,'sine');noise(5200,.02,.14,'highpass',n+.15)},
 call(){crackle('call',.6,mixer(1,.07))},setoff(){crackle('set',.68,mixer(1,.12))},
 strike(){const b=m===2;if(b)duck(.45,.7);crackle(b?'fall':'sky',b?.68:.54,mixer(1,b?.3:.09));if(b)noise(480,.7,.14)},
 bolt(){const b=m===2;crackle(b?'big':'bolt',b?.78:.66,mixer(1,b?.08:.05))},
 rewire(){const o=mixer(1,.2);SFX(f,n,m).zap();spit(.42,.07,o,n+.08,1.2);tone(90,360,.5,.05,'sawtooth',n+.06)},
 magnet(){tone(44,98,1.3,.2,'triangle');scrape(120,1100,1.3,.1,5,bus,n,.85);tone(88,196,1.2,.03,'sawtooth')},snap(){const o=mixer(1,.4);tone(320,26,.42,.42,'sine');crunch(3200,.12,.1,o);noise(7000,.03,.24,'highpass');for(let k=0;k<5;k++)steel(rr(300,900),rr(.06,.16),.018,o,n+random()*.12)},
 chaff(){noise(3800,.05,.26);tone(300*f,70,.1,.18,'sine');scrape(8800,5400,.7,.07,1,bus,n+.04,.2)},
cue(){tone(1760,1640,.1,.04,'triangle')},warn(){tone(330,250,.16,.05,'square')},crack(){noise(2700,.07,.24);tone(560*f,130,.08,.12)},clank(){tone(620*f,240,.1,.07);noise(3000,.05,.1)},wreck(){noise(2200,.22,.2);tone(210*f,50,.2,.1)},coin(){tone(920*f,1500,.06,.03)},gear(){tone(440,660,.08,.06);noise(4000,.04,.08)},growl(){tone(74,44,.5,.16,'sawtooth')},ouch(){tone(260,80,.2,.13,'sawtooth')},buzz(){tone(58,54,.5,.07,'sawtooth');crackle('line',.6)},lance(){noise(1300,.16,.42);noise(3600,.4,.16,'highpass');tone(150,34,.2,.34,'sine');tone(900,300,.12,.06)},empty(){tone(130,110,.09,.07)},valve(){tone(190,50,.12,.3,'square');noise(1800,.12,.3);tone(96,34,.9,.14,'sawtooth')},chest(){[392,523,659].forEach((q,i)=>tone(q,q,.18,.05,'square',n+i*.07))},level(){[330,415,494,659].forEach((q,i)=>tone(q,q,.3,.06,'square',n+i*.09))}});

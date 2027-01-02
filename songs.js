// ===== SONGS: every track but the first, note for note, written as words. The first one and the player are in music.js =====
// A line is notes in even steps: A4 is struck, - holds it, . is silence, | only helps the eye. 16 steps to a bar.
const keyNo=w=>{const m=/^([A-G]#?)(\d)$/.exec(w);return'C C#D D#E F F#G G#A A#B '.indexOf(m[1].padEnd(2))/2+12*(+m[2]+1)};
const notesOf=(st,s,from=0)=>{const l=[];s.trim().split(/[\s|]+/).forEach((w,i)=>{if(w==='-'){if(l.length)l[l.length-1][2]+=st}else if(w!=='.')l.push([from+i*st,keyNo(w),st,1])});return l};
// a row of hits, one sign for every sixteenth: x is full, 1 to 9 is quieter
const hitsOf=s=>[...s.replace(/[\s|]/g,'')].flatMap((c,i)=>c==='.'?[]:[[i,0,1,c==='x'?1:c/9]]);
const again=(l,by,k,n)=>l.map(([s,q,L,x])=>[(s+by)%n,q,L,x*k]);                              // the same line later and quieter
const every=(st,q,L,bars,x=1)=>Array.from({length:bars*16/st},(_,i)=>[i*st,q,L,x]);
const track=(v,g,bars,...l)=>{const at={};for(const q of l.flat())(at[q[0]]||(at[q[0]]=[])).push(q);return{v,g,n:bars*16,at}}; // voice, loudness, how many bars until it starts over, notes

// ---- the voices. Each is a few layers: [wave, loudness, its level over time, its pitch over time, extras] ----
// waves: p12 p25 p50 are pulses, tri is a triangle of 16 levels, n16 n9 n5 are noise at that many kilohertz, z9 z4 is noise that repeats every 93 steps and rings like sheet metal
const ebb=(k,a=1)=>t=>a*Math.exp(-t/k),evenly=()=>1,atKey=n=>()=>hz(n);
// step, note, how many steps it takes to slide there. The second voice has its own row, a third above in the key all the way, but G is held on while the first drops to F and E. Its first long note is a G sharp in the track. Against the D and the A below it that jars on a chip, so here it is the A of the chord
const LEAD178=[[0,74],[2,77,6],[18,76,7],[48,74,6],[64,72,5],[88,79,10],[112,81,5],[160,79,8],[192,77,8],[224,76,8]],OVER178=[[0,77],[2,81,6],[18,79,7],[48,77,6],[64,76,5],[88,82,10],[112,84,5],[160,82,8],[192,79,8]];
const leadAt=(s,row=LEAD178)=>{let v=row[0][1];for(const[a,n,k]of row)if(s>=a)v=k?v+(n-v)*min(1,(s-a)/k):n;return v};
// the city: where its siren is on each step of two bars, and its lead: plain, with an answer, and over the F sharp
const RAID=[[0,72],[.01,74,8],[8,77,6],[14,81,6],[20,74,7],[27,53,5]],CROON=[[[0,65],[.01,67,2],[6,68.6],[6.01,69,.6],[8,65,4],[12.2,64,.4],[14,65,.4]]];
CROON[1]=[...CROON[0],[24,64],[24.01,62,2],[26,60.5,1.4],[27.6,62,.9]];CROON[1].more=1;CROON[2]=[[0,64],[.01,66,2],[6,68.6],[6.01,69,.6],[8,66,4],[12.2,64,.4],[14,66,.4]];
const MOUTH={g1:[560,520,0],g2:[310,235,-.6],g3:[620,250,-2],g4:[235,205,-1.5],g5:[480,390,-2]};  // what the big voice in the title track says: where its mouth is at the start and the end of a note, and how far it sinks
const growl=(n,L,k)=>{const[a,b,d]=MOUTH[k],f=hz(n),y=t=>2**(d*max(0,(t/L-.6)/.4)**2/12),lp=t=>a*(b/a)**min(1,t/L);
 return[['tri',1,evenly,t=>f*y(t)],['p50',.75,evenly,t=>f*2*y(t),{lp,q:13}],['p25',.5,evenly,t=>f*3.005*y(t),{lp,q:13}],['p12',.5,evenly,t=>f*3.99*y(t),{lp:t=>lp(t)*2.2,q:8}]]};
const VOX={g1:growl,g2:growl,g3:growl,g4:growl,g5:growl,
 // drums
 kick:()=>[['tri',1,t=>t<.07?1:1-(t-.07)/.2,t=>37*(1+5*Math.exp(-t/.034)),{d:.27}],['n9',.4,evenly,,{d:.02}]],
 knock:()=>[['tri',1,t=>t<.05?1:1-(t-.05)/.12,t=>50*(1+4.4*Math.exp(-t/.024)),{d:.17}],['n9',.4,evenly,,{d:.02}]],
 snare:()=>[['n9',.8,t=>.72*Math.exp(-t/.07)+.3*Math.exp(-t/.26),,{d:.6}],['tri',.7,ebb(.06),t=>185*(1+.9*Math.exp(-t/.02)),{d:.16}]],
 crack:()=>[['n9',.75,ebb(.075),,{d:.28}],['p50',.36,ebb(.06),t=>294*(1-t*.8),{d:.14}],['p50',.24,ebb(.05),t=>220*(1-t*.8),{d:.12}]],
 clap:()=>[['n9',.8,t=>t<.016?.7:t<.033?.3:Math.exp(-(t-.033)/.06),,{d:.25}],['p25',.16,ebb(.04),atKey(64),{d:.1}],['p25',.14,ebb(.04),atKey(67),{d:.1}]],
 hat:()=>[['n16',1,ebb(.022),,{d:.06,hp:7000}]],ride:()=>[['n16',.8,ebb(.075),,{d:.24,hp:6000}],['z9',.3,ebb(.05),,{d:.12,hp:3000}]],
 tom:n=>[['tri',1,t=>t<.05?1:1-(t-.05)/.15,t=>hz(n)*(1+.4*Math.exp(-t/.03)),{d:.2}],['p50',.26,ebb(.05),t=>hz(n)*(1+.4*Math.exp(-t/.03)),{d:.14}],['n5',.25,evenly,,{d:.02}]],
 crash:()=>[['n16',.7,ebb(.42),,{d:1.5,hp:2500}],['z4',.3,ebb(.16),,{d:.5}],['tri',1,ebb(.3),t=>30+90*Math.exp(-t/.09),{d:.9}]],
 rise:(n,L)=>[['n16',.8,t=>(t/L)**2,,{lp:t=>300*30**(t/L),q:4}]],
 // tunes
 pluck:n=>[['p12',1,ebb(.06),atKey(n),{d:.34,lp:()=>hz(n)*4.2,q:9}],['p25',.2,ebb(.07),atKey(n),{d:.34}],['p25',.5,ebb(.045),atKey(n+24),{d:.2}]], // the track's own pluck: loudest two octaves up, gone within an eighth
 pad:(n,L)=>[['p50',.6,t=>sin(PI*min(1,t/L)),atKey(n),{lp:()=>900}],['p25',.35,t=>sin(PI*min(1,t/L)),t=>hz(n)*1.004,{lp:()=>1400}]],
 hold:(n,L)=>[['tri',1,evenly,atKey(n)],['p50',.4,evenly,atKey(n+12),{lp:t=>260+500*t/L,q:8}]],
 lead:(n,L,k,row)=>{const f=t=>hz(leadAt(n+t*178/15,row)+(t>.4?.03*sin(t*34):0)),l=t=>t<.034?.6:1;return[['p50',.5,l,t=>f(t)*1.0025],['p25',.45,l,t=>f(t)*.9975],['p50',.24,l,t=>f(t)/2]]},
 lead2:(n,L)=>VOX.lead(n,L,'',OVER178),
 // the village's: everything round and far away
 round:(n,L)=>{const l=t=>min(1,t/.02)*(.25+.75*Math.exp(-t/.28))*(t>L-.03?.3:1);return[['tri',1,l,atKey(n)],['p50',.2,l,atKey(n+12),{lp:()=>1100}]]},
 bell:n=>[['tri',.9,ebb(.4),atKey(n),{d:1.3}],['p25',.22,ebb(.16),atKey(n+12),{d:.6,lp:()=>1500}]],
 mist:(n,L)=>{const l=t=>min(1,t/.7,(L-t)/.35)*(.86+.14*sin(t*3.1+n));return[['p50',.5,l,t=>hz(n)*1.003,{lp:t=>620+260*sin(t*.7)}],['p25',.4,l,t=>hz(n)*.997,{lp:()=>900}]]},
 floor_:(n,L)=>{const l=t=>min(1,t/.02,(L-t)/.05);return[['tri',1,l,atKey(n)],['p50',.34,l,atKey(n),{lp:t=>300+90*sin(t*2.2),q:2}]]},
 gate:(n,L)=>{const l=t=>t<L*.7?1-.5*t/L:0;return[['p50',.5,l,t=>hz(n)*1.002,{lp:()=>2400}],['p25',.4,l,t=>hz(n)*.998]]},
 // the two stages'
 low:(n,L)=>{const l=t=>min(1,t/.008,(L-t)/.02)*(1-.25*t/L);return[['tri',1,l,atKey(n)],['p50',.5,l,atKey(n),{lp:t=>300+600*Math.exp(-t/.1),q:3}],['p25',.24,t=>l(t)*(.55+.45*Math.exp(-t/.15)),atKey(n+12),{lp:t=>700+1200*Math.exp(-t/.12)}]]},
 stab:(n,L)=>{const l=t=>t<L-.02?1-.35*t/L:0;return[['p25',.55,l,atKey(n)],['p50',.34,l,t=>hz(n)*1.004,{lp:t=>1200+2600*Math.exp(-t/.05)}]]},
 snarl:(n,L)=>{const l=t=>t<L-.02?1-.3*t/L:0,lp=t=>2500+6000*Math.exp(-t/.12);return[['p04',1,l,atKey(n),{lp}],['p12',.3,l,atKey(n+12),{lp}],['p12',.22,l,atKey(n+24),{lp}]]},
 chime:(n,L)=>{const l=t=>.18+.82*Math.exp(-t/.13);return[['p25',.5,t=>t>L-.02?0:l(t),atKey(n)],['p50',.26,t=>t>L-.02?0:l(t),t=>hz(n-12)*1.003]]},
 blip:n=>[['p12',.5,ebb(.05),atKey(n),{d:.12}],['p25',.22,ebb(.04),atKey(n-12),{d:.12}]],
 keys:n=>{const l=t=>t<.03?1:.8*Math.exp(-(t-.03)/.12);return[['p25',.6,l,atKey(n),{d:.36}],['p50',.3,l,t=>hz(n)*1.005,{d:.36}],['p12',.2,ebb(.04),atKey(n+12),{d:.1}]]},
 glass:n=>[['p12',.42,ebb(.16),atKey(n),{d:.55}],['tri',.5,ebb(.24),atKey(n),{d:.7}]],
 boom:()=>[['tri',1,t=>t<.1?1:1-(t-.1)/.2,t=>42*(1+4*Math.exp(-t/.03)),{d:.3}],['n9',.4,evenly,,{d:.02}]],
 open:()=>[['n16',.75,ebb(.13),,{d:.3,hp:6500}]],
 // the city's: a bass that leans into its next note, a tuned snare, two alarm notes that sag, a siren far off, and the line that never quite lands on a key
 sagu:(n,L,k)=>VOX.sag(n,L,k),sagd:(n,L,k)=>VOX.sag(n,L,k),sag:(n,L,w)=>{const k=w==='sagu'?2:w==='sagd'?-1:0,l=t=>min(1,t/.008,(L-t)/.02)*(1-.2*t/L),f=t=>hz(n+k*max(0,(t/L-.35)/.65));return[['tri',1,l,f],['p50',.5,l,f,{lp:t=>360+700*Math.exp(-t/.1),q:3}],['p25',.24,t=>l(t)*(.5+.5*Math.exp(-t/.16)),t=>f(t)*2,{lp:t=>800+1300*Math.exp(-t/.12)}]]},
 smack:()=>[['n9',.72,ebb(.08),,{d:.3}],['tri',.5,t=>min(1,t/.02)*Math.exp(-t/.11),atKey(69),{d:.32}],['p50',.34,ebb(.05),t=>262*(1-t*1.7),{d:.16}]],
 alarm:(n,L)=>{const l=t=>min(1,t/.012,(L-t)/.02)*(1-.25*t/L),b=t=>2*(1-min(1,t/L/.92)),lp=()=>3400;return[['p50',.42,l,t=>hz(n+b(t)),{lp}],['p25',.42,l,t=>hz(n+7+b(t))*1.002,{lp}],['p12',.2,l,t=>hz(n+b(t))*.995]]},
 raid:(n,L)=>{const f=t=>hz(leadAt(t*10,RAID)+n),l=t=>max(0,min(1,t/.2,(L-t)/.12));return[['p50',.4,l,t=>f(t)*1.007,{lp:()=>2100}],['p25',.4,l,t=>f(t)*.993,{lp:()=>2100}],['p25',.2,l,t=>f(t)*2.004,{lp:()=>2600}],['n5',.1,l,,{lp:t=>f(t)*2,q:6}]]},
 croon1:(n,L,k)=>VOX.croon(n,L,k),croon2:(n,L,k)=>VOX.croon(n,L,k),croon:(n,L,k)=>{const R=CROON[+k[5]||0],f=t=>hz(leadAt(t*10,R)+n+(t%1.6>.95?.05*sin(t*36):0)),l=t=>{const s=t*10;return(s<2||s>=6&&s<16||R.more&&s>=24&&s<30)?1:0};return[['tri',.8,l,f],['p50',.36,l,t=>f(t)*1.0025,{lp:()=>2400}],['p25',.2,l,t=>f(t)*.9975]]},
 // the giant's: a bass that is struck on every eighth, the air over it, the theme in bare fifths, and the riff
 thrum:(n,L)=>{const l=t=>t<L*.78?1-.4*t/L:0;return[['tri',1,l,atKey(n)],['p25',.5,l,atKey(n)],['p12',.32,l,atKey(n+12)]]},
 thud:(n,L)=>{const l=t=>t<L*.78?1-.4*t/L:0,lp=()=>380;return[['tri',1,l,atKey(n)],['p25',.6,l,atKey(n),{lp,q:6}]]},
 air:(n,L)=>{const l=t=>sin(PI*min(1,t/L))**1.5;return[['p12',.5,l,atKey(n)],['p12',.4,l,t=>hz(n)*1.006],['p25',.12,l,t=>hz(n+24)*(1+.004*sin(t*30))]]},
 theme:(n,L)=>{const l=t=>t>L-.03?.15:.42+.58*Math.exp(-t/.22);return[['p50',.5,l,atKey(n)],['p25',.42,l,t=>hz(n+7)*1.002],['p25',.36,l,t=>hz(n+12)*.998],['tri',.4,l,atKey(n-12)]]},
 far:(n,L)=>{const l=t=>min(1,t/.15)*(.5+.5*Math.exp(-t/.8));return[['p25',.4,l,atKey(n+12)],['p12',.34,l,t=>hz(n+19)*1.003],['p12',.3,l,t=>hz(n+24)*.997],['tri',.5,l,atKey(n)]]},
 riff:n=>{const l=t=>t<.034?1:.78*Math.exp(-(t-.034)/.13);return[['p25',.6,l,atKey(n),{d:.34}],['p50',.46,l,t=>hz(n+12)*1.002,{d:.34}],['p12',.2,ebb(.05),atKey(n+24),{d:.14}]]},
 // the Drydock's and the Long Gallery's: a lead that sings and wavers once it is held, a broken chord struck short, and three little drums: a clave, a cracked knock and a click
 // every note of these starts and ends on a short slope, so none of them clicks
 sing:(n,L)=>{const f=t=>hz(n)*(1+(t>.18?.006*sin(t*34):0)),l=t=>t>L-.03?.1:.3+.7*Math.exp(-t/.5),s={soft:4};return[['p50',.6,l,f,s],['p25',.32,l,t=>f(t)*1.003,s],['p50',.22,l,t=>f(t)*2,s]]}, // a square, as the track's lead is, with its octave
 hook:(n,L)=>{const E=L+.035,l=t=>t<L?.8+.2*Math.exp(-t/.04):.8*max(0,1-(t-L)/.035),x={d:E,lp:()=>hz(n)*1.8,q:-3,soft:4};return[['p50',.6,l,atKey(n),x],['p25',.5,l,atKey(n+12),x]]}, // the Drydock's riff: two octaves, held the whole note, then gone in 35 ms, and dark like the track's
 ride_:(n,L)=>{const E=L+.025,l=t=>t<L?.6+.4*Math.exp(-t/.06):.6*max(0,1-(t-L)/.025),x={d:E,lp:()=>hz(n)*5,q:-3,soft:3};return[['p25',.55,l,atKey(n),x],['p50',.3,l,t=>hz(n)*1.003,x]]}, // the broken chord: every sixteenth held into the next
 thick:(n,L)=>{const E=L+.03,l=t=>t<L?.85:.85*max(0,1-(t-L)/.03),x={d:E,lp:()=>1500,q:1,soft:3};return[['p12',.5,l,atKey(n),x],['p50',.5,l,t=>hz(n)*1.004,x],['tri',.6,l,atKey(n-12),{d:E,soft:3}]]}, // the Gallery's bass: bright, and never lets a sixteenth go quiet
 ep:n=>{const l=t=>min(1,t/.008)*(.25+.75*Math.exp(-t/.16)),x={d:.3,soft:2};return[['p25',.5,l,atKey(n),x],['tri',.5,l,atKey(n),x],['p50',.16,t=>l(t)*Math.exp(-t/.05),atKey(n+12),x]]}, // the electric piano: round, with a little bite on top
 bellp:n=>{const x={d:.5,soft:2};return[['p12',.36,ebb(.16),atKey(n),x],['tri',.5,ebb(.24),atKey(n),{d:.6,soft:2}]]},
 sub:()=>[['sin',1,t=>t<.03?1:Math.exp(-(t-.03)/.11),t=>45*(1+2.6*Math.exp(-t/.018)),{d:.38,soft:1}],['sin',.35,t=>Math.exp(-t/.025),t=>90*(1+1.5*Math.exp(-t/.012)),{d:.08,soft:1}]],   // a punchy thud: a pure tone that drops from about 160 to 45 hertz in a few hundredths, with nothing sharp on top
 blip2:n=>{const x={d:.1,soft:2};return[['p25',.5,ebb(.05),atKey(n),x],['p12',.22,ebb(.04),atKey(n-12),x]]},
 clave:()=>[['tri',.9,ebb(.03),atKey(91),{d:.09}],['p50',.3,ebb(.02),atKey(103),{d:.05}]],
 rim:()=>[['z9',.6,ebb(.035),,{d:.1,hp:1800}],['p25',.28,ebb(.025),t=>330*(1-t*2),{d:.06}]],
 click:()=>[['n16',.9,ebb(.006),,{d:.025,hp:8000}],['p12',.25,ebb(.008),atKey(96),{d:.02}]]};
const DRUMS=new Set(['kick','smack','knock','boom','snare','crack','clap','hat','ride','tom','crash','rise','open','clave','rim','click','sub']); // everything else makes room when the kick lands

// ---- "dirtbeat": the title. 178 beats a minute, D minor, in rounds of sixteen bars: eight on D, four on A sharp, four on C ----
const DIRT=(()=>{const say=[[0,14.5,'g1'],[16,14.5,'g2'],[32,12.5,'g3'],[48,6.5,'g4'],[56,6.5,'g5']],talk=(...r)=>r.flatMap((up,i)=>say.map(([s,L,v])=>[i*64+s,26+up,L,1,v]));
 const kick=track('kick',.62,4,hitsOf('x.....x.....x... ....x.......x... x.....x.....x... x...........x...')),snare=track('snare',.36,1,hitsOf('........x.......')),ride=track('ride',.2,1,hitsOf('x...7...x...7...'));
 const run=notesOf(2,'D3 F3 A3 D4 '.repeat(16)+'A#2 D3 F3 A#3 '.repeat(8)+'C3 E3 G3 C4 '.repeat(8));       // the chord, from the bottom up, for all sixteen bars. What sounds like more notes on top of it in the track is overtones
 const pads=[[0,'A3 D4 F4'],[32,'A3 D4 F4'],[64,'A3 D4 F4'],[96,'A3 D4 F4'],[128,'A#3 D4 F4'],[160,'A#3 D4 F4'],[192,'G3 C4 E4'],[224,'G3 C4 E4']].flatMap(([s,c])=>c.split(' ').map(w=>[s,keyNo(w),32,1]));
 const plucks=g=>track('pluck',g,16,run),round_=track('g1',.21,16,talk(0,0,8,10)),lead=v=>track(v,v==='lead'?.27:.16,16,[[0,0,128,1],[128,128,128,1]]);
 return{bpm:178,vol:.68,first:'drums',next:{drums:'growl',growl:'groove',groove:'break',break:'big',big:'top',top:'groove'},parts:{
  drums:{n:4,t:[kick,snare]},growl:{n:8,t:[kick,snare,track('g1',.21,8,talk(0,0))]},groove:{n:16,t:[kick,snare,round_]},
  break:{n:16,t:[plucks(.5),track('pad',.15,16,pads),track('hold',.2,16,[[192,36,60,1]]),track('rise',.16,16,[[192,0,62,1]])]},
  big:{n:16,t:[kick,snare,ride,round_,lead('lead'),plucks(.2)]},top:{n:16,t:[kick,snare,ride,round_,lead('lead'),lead('lead2'),plucks(.2)]}}}})();

// ---- "big boss fight": the giants. 166 beats a minute, in A, with a floor that drops to F ----
const BIG=(()=>{const A=33,FL=29,tom=(s,bars)=>s.map(([q,n=49,x=1])=>[q,n,1,x]);
 const bass=(v,g,n)=>track(v,g,1,every(2,n,2,1)),toms=track('tom',.5,2,tom([[0],[6],[12],[14,50,.5],[16,50,.35],[20],[24],[28],[30,50,.5]])),toms2=track('tom',.5,2,tom([[2],[8],[10,50,.6],[16],[20],[24],[26,50,.6],[28]]));
 const clap=track('clap',.26,1,hitsOf('..x.......x.....')),hats=track('hat',.15,2,hitsOf('..6...3.x.x...x. x.6...x.x.6...x.')),four=track('knock',.55,1,hitsOf('x...x...x...x...')),eight=track('knock',.5,1,hitsOf('x.7.x.7.x.7.x.7.')),crack=track('crack',.3,1,hitsOf('....x.......x...'));
 const quart=track('ride',.13,1,hitsOf('x...x...x...x...')),tick=track('ride',.17,1,hitsOf('x.x.x.x.x.x.x.x.')),air=track('air',.13,4,[[0,57,32,1],[32,52,32,1],[0,52,32,.6],[32,57,32,.6]]);
 const slow=track('far',.15,4,[[0,57,12,1],[12,64,16,1],[28,65,16,1],[44,62,16,1],[60,57,4,1]]),fast=track('theme',.16,2,[[6,64,8,1],[14,65,8,1],[22,62,8,1],[30,57,8,1]]);
 const riff=track('riff',.21,2,notesOf(2,'A4 . . . A4 . . F4 | . F4 . G#4 . G#4 . G#4')),riffd=track('riff',.21,2,notesOf(2,'A4 . . . A4 . . F4 | . F4 . D4 . D4 . D4'));
 return{bpm:166,first:'drone',cut:1,next:{drone:'drone',toms:'turn',turn:'low',low:'toms',theme:'theme2',theme2:'theme',riffd:'riff',riff:'edge',edge:'peak',peak:'riffd',fall:'fall',last:'last',end:'end'},
  // the notes a fight can call for. Each mood is the part it starts with, and whether it can't wait for the beat
  moods:{wait:['drone'],p0:['toms',1],p1:['theme',1],p2:['riffd',1],down:['fall'],open:['last',1],gone:['end',1]},parts:{
  drone:{n:8,t:[bass('thud',.42,A),air]},toms:{n:16,t:[bass('thrum',.36,A),toms,clap,hats]},turn:{n:2,t:[bass('thrum',.36,A),toms,clap,hats,track('rise',.16,2,[[0,0,32,1]])]},
  low:{n:8,t:[bass('thrum',.32,A),four,quart,slow]},theme:{n:8,t:[bass('thrum',.36,FL),four,crack,quart,fast]},theme2:{n:8,t:[bass('thrum',.36,FL),toms2,crack,hats,fast]},
  riffd:{n:4,t:[bass('thrum',.36,FL),four,crack,quart,riffd]},riff:{n:12,t:[bass('thrum',.36,A),four,crack,quart,riff]},edge:{n:4,t:[bass('thrum',.36,FL),four,crack,quart,riffd,track('rise',.16,4,[[0,0,64,1]])]},peak:{n:16,t:[bass('thrum',.36,A),eight,crack,tick,riff]},
  fall:{n:4,t:[bass('thud',.42,A),four,fast]},last:{n:8,t:[bass('thud',.42,A),slow,air]},end:{n:4,t:[]}}}})();
// ---- "aikms": the village. 178 beats a minute that feel like 89. F, G, A minor, C, in rounds of sixteen bars, and no tune at all, only broken octaves that walk over it ----
const AIKMS=(()=>{const CH=[[0,4,'F3 F4 A3 A4','A3 C4 E4',29],[4,4,'G3 G4 B3 B4','B3 D4 E4',31],[8,4,'A3 A4 C4 C5','C4 E4 A4',33],[12,3,'C4 C5 E4 E5','C4 E4 G4',36],[15,1,'E3 E4 G3 G4','B3 E4 G4',28]]; // first bar, bars, the walk, the chord, the bass
 const bars_=f=>CH.flatMap(([b,n,w,c,r])=>Array.from({length:n},(_,i)=>f((b+i)*16,w.split(' ').map(keyNo),c.split(' ').map(keyNo),r,i)).flat());
 const walk=track('round',.5,16,bars_((s,w)=>w.map((n,i)=>[s+i*4,n,4,i%2?.42:1]))),bell=track('bell',.24,2,[[0,64,8,1]]),bell2=track('bell',.2,2,[[0,64,8,.8],[4,67,8,1]]);
 const mist=g=>track('mist',g*2.3,16,CH.flatMap(([b,n,,c])=>c.split(' ').map(w=>[b*16,keyNo(w),n*16,1]))),bass=track('floor_',.42,16,CH.map(([b,n,,,r])=>[b*16,r,n*16-1,1]));
 const between=(g,up)=>track('round',g*2,16,bars_((s,w,c,r,i)=>[[s+2,w[1]+up,2,.8],[s+6,w[3],2,i%2?1:.6],[s+10,c[2],2,.9],[s+14,w[3]+up,2,.7]])); // the eighths that fall between the quarters
 const tops=[69,71,72,74,74],low=[64,62,64,67,67],eighths=(v,g,top,all)=>track(v,g*2,16,CH.flatMap(([b,n,,c],k)=>Array.from({length:n*8},(_,i)=>[b*16+i*2,top[k],2,i%4?i%2?.7:.85:1]).concat(all?Array.from({length:n*8},(_,i)=>c.split(' ').slice(0,2).map(w=>[b*16+i*2,keyNo(w),2,i%2?.34:.5])).flat():[])));
 const hats=track('hat',.2,1,hitsOf('x.x.x.x.x.x.x.x.')),kick=track('kick',.5,1,hitsOf('x...............')),clap=track('clap',.3,1,hitsOf('........x.......'));
 const start=track('kick',.5,4,hitsOf('................ ................ x.......x......7 x.......x.....76')),clap2=track('clap',.24,4,hitsOf('........x....... ........x....... ........x....... ........x.......')),half=track('floor_',.42,16,bars_((s,w,c,r)=>[[s+8,r,8,1]]));
 const held=track('floor_',.42,16,CH.flatMap(([b,n,,,r])=>n>1?[[b*16,r,31,1]]:[]).concat([[240,28,15,1]]));
 return{bpm:178,first:'calm',next:{calm:'float',float:'wide',wide:'near',near:'step',step:'walk',walk:'high',high:'rest',rest:'float'},moods:{home:['calm'],duel:['walk']},parts:{
  calm:{n:16,t:[walk,bell,mist(.045)]},float:{n:16,t:[walk,bell,mist(.07),bass,between(.1,0)]},wide:{n:16,t:[walk,bell,mist(.1),bass,between(.13,12)]},near:{n:16,t:[walk,bell,mist(.07),bass]},
  step:{n:16,t:[held,start,clap2,hats,bell2,mist(.05),eighths('gate',.12,tops,1)]},walk:{n:16,t:[kick,clap,hats,half,bell2,mist(.06),eighths('gate',.12,low,1)]},high:{n:16,t:[kick,clap,hats,half,bell2,walk,mist(.05),eighths('gate',.1,tops)]},rest:{n:16,t:[walk,bell,mist(.06)]}}}})();
// ---- "eviley": the second stage. 97 beats a minute, four bars that go round and round while more and more joins in ----
// fight = what an encounter calls for, by how bad it is. keep = how many bars a round has: these parts lie on top of each other, so one takes over from the next without missing a step
const EVILEY=(()=>{const sub=track('low',.5,4,[[0,26,16.12,1],[16,33,16.12,1],[32,32,16.12,1],[48,30,8.12,1],[56,29,8.12,1]]), // the bass never lets go: each note runs a hair into the next
 kick=track('kick',.52,1,hitsOf('x...4...x...4...')),snare=track('snare',.56,1,hitsOf('....x.......x...'));
 const hats=track('hat',.38,1,hitsOf('..x...x...x.....')),open=track('open',.24,1,hitsOf('..............x.')),busy=track('hat',.32,1,hitsOf('7.xx7xx.xxxxxx..')),open2=track('open',.22,1,hitsOf('.7.....x......x.'));
 const CH=[26,33,32,30,29],stab=track('snarl',.62,4,Array.from({length:16},(_,i)=>[i*4,CH[i<12?i>>2:i<14?3:4],2.1,1])); // the bass itself, torn open on every beat. It sounds like a chord because all its overtones are up, none of them is a note of its own
 const tune=[0,1,2,3].flatMap(b=>[[0,91,1,.7],[1,89,4.5,.9],[6,91,1.5,1],[8,93,2,1],[11,86,1.5,1],[13,89,2.5,.9]].map(([s,n,L,x])=>[b*16+s,n,L,x])),mel=[track('chime',.36,4,tune),track('chime',.08,4,again(tune,3,1,64))];
 const fall=[1,.85,1,.9,.85,.95,1,.85,.7,.65,.5,.42,.6,.5,.4,.3],high=track('blip',.42,4,[81,80,84,83].flatMap((n,b)=>fall.map((x,i)=>[b*16+i,b===3&&i>11?84:n,1,b===3&&i>11?x*1.5:x])));
 return{bpm:97,duck:.62,first:'calm',keep:4,fight:['calm','stabs','tune','full'],next:{calm:'calm',stabs:'tune',tune:'full',full:'tune'},parts:{
  calm:{n:4,t:[kick,sub]},stabs:{n:8,t:[kick,snare,hats,open,sub,stab]},tune:{n:8,t:[kick,snare,hats,open,sub,stab,...mel]},full:{n:8,t:[kick,snare,busy,open2,sub,stab,...mel,high]}}}})();

// ---- "anotherone_2": the third stage. 166 beats a minute, eight bars on F sharp and eight on C, and a bass that limps across every two of them ----
const ANOTHER=(()=>{const halves=f=>[0,2,4,6,8,10,12,14].flatMap(b=>f(b*16,b<8?42:36)),bass=track('low',.52,16,halves((s,r)=>[[0,r,6],[6,r+12,2,.8],[8,r,2],[12,r,4],[18,r,4],[24,r,2],[28,r,4]].map(([q,n,L,x=1])=>[s+q,n,L*.97,x])));
 const kick=track('boom',.6,2,hitsOf('x.....x.......x. ....x...x...x...')),clap=track('clap',.62,2,hitsOf('........x....... ........x.....x.')),hats=track('hat',.4,1,hitsOf('x...x...x...x...')),off=track('hat',.28,2,hitsOf('..x...x.......x. ......x...x...x.'));
 const lead=notesOf(2,'F#5 A5 C#6 F#5 C6 C#6 A5 C6 | F5 A5 F#5 . . F#5 A5 C6 | F#5 A5 C6 . . C6 A5 . | F5 A5 F#5 . . F#5 . A5'),keys=[track('keys',.52,4,lead),track('keys',.15,4,again(lead,6,1,64))];
 const N=[[0,93],[8,92],[16,93],[24,95]],bells=track('glass',.5,2,N.flatMap(([s,n])=>[[s,n,2,1],[s+6,n,2,.55]])),steps=track('keys',.5,2,N.flatMap(([s,n])=>[[s+2,n-12,2,.8],[s+6,n-24,2,1]])),echo=track('keys',.16,2,N.flatMap(([s,n])=>[[s+5,n-12,2,.8],[(s+9)%32,n-24,2,1]]));
 return{bpm:166,vol:.88,first:'calm',keep:16,fight:['calm','lead','bells','steps'],next:{calm:'calm',lead:'bells',bells:'steps',steps:'bare',bare:'lead'},parts:{
  calm:{n:16,t:[bass,track('boom',.34,2,hitsOf('x.....x.......x. ....x...x...x...'))]},lead:{n:16,t:[bass,kick,clap,hats,...keys]},bells:{n:16,t:[bass,kick,clap,hats,off,bells]},steps:{n:16,t:[bass,kick,clap,hats,off,bells,steps,echo]},bare:{n:8,t:[bass,kick,clap]}}}})();
// ---- "rankupbeat_2": the city. 150 beats a minute on one low F. An alarm of two notes, a siren that takes two bars to go up and come down, and a line that slides ----
const CITY=(()=>{const F1=29,low=(up,r=F1)=>[[0,r,8],[8,r,4],[12,r,4],[16,r,6],[22,r,4],[26,r,6,1,up],[32,r,8],[40,r,4],[44,r,4],[48,r,6],[54,r,6],[60,r,4]].map(([s,n,L,x=1,k='sag'])=>[s,n,L*.97,x,k]),bass=track('sag',.45,4,low('sagu')),bassd=track('sag',.45,4,low('sagd'));
 const step=(r,s)=>[[0,8],[8,4],[12,4],[16,6],[22,4],[26,6]].map(([q,L])=>[s+q,r,L*.97,1]),bassT=track('sag',.45,16,[...step(31,0),...step(30,32),...[64,128,192].flatMap(s=>low('sagd').map(([q,...o])=>[q+s,...o]))]);
 const kick=track('boom',.56,4,hitsOf('x...........x... x.....x......... x...........x... x.....x.....x...')),kick2=track('boom',.56,4,hitsOf('x...........x... ..x...x......... x...........x... ..x...x.....x...')),snare=track('smack',.52,1,hitsOf('........x.......')),hats=track('hat',.36,1,hitsOf('....x...546.x...')),off=track('hat',.2,2,hitsOf('..x...x...x...x. ..x...x...x..xx.'));
 const horn=(bars,on)=>track('alarm',.16,bars,on.flatMap(b=>[[b*16+2,84,9,1],[b*16+12,84,6,.28]])),raid=track('raid',.2,2,[[0,0,32,1]]),pad=track('mist',.3,4,[[0,69,64,1],[0,64,64,.8],[0,60,64,.6]]);
 const croon=(g,rows)=>track('croon',g,16,rows.map(([k,up],i)=>[i*32,up,32,1,k?'croon'+k:'croon'])),beeps=track('blip',.46,16,Array.from({length:64},(_,i)=>[i*4,i<8?77:i<16?76:74,1,i%2?.7:1]));
 return{bpm:150,vol:1.02,first:'calm',keep:16,fight:['calm','alarm','croon','top'],next:{calm:'calm',alarm:'raid',raid:'alarm',croon:'top',top:'raid2',raid2:'croon'},parts:{
  calm:{n:16,t:[bass,track('boom',.34,4,hitsOf('x...........x... x.....x......... x...........x... x.....x.....x...'))]},
  alarm:{n:16,t:[bass,kick,snare,hats,horn(1,[0])]},raid:{n:8,t:[bassd,kick2,snare,hats,raid]},
  croon:{n:16,t:[bassd,kick2,snare,hats,off,horn(4,[0,1,2]),croon(.34,[[0,0],[0,0],[1,0],[0,0],[0,12],[0,12],[1,12],[0,12]])]},
  raid2:{n:8,t:[bass,kick2,snare,hats,off,raid,pad]},
  top:{n:16,t:[bassT,kick2,snare,hats,off,horn(16,[4,5,6,8,9,10,12,13,14]),beeps,croon(.34,[[0,12],[2,12],[0,0],[0,0],[1,0],[0,0],[0,12],[1,12]])]}}}})();
// ---- "drydock": the Drydock. 100 beats a minute, a bass that walks down D, C sharp, C, B and starts over, a broken chord over it in sixteenths, and a line that climbs into every bar ----
// A note can start between two sixteenths: its sixth number is how far past the step it waits, in sixteenths. The climbs in the lead are played like that, the way they are in the track
const notesAt=(l,k=1)=>l.map(([s,n,L,x=1])=>[floor(s),n,L,x*k,undefined,s-floor(s)]);          // notes written at any step, even between two
const DRYDOCK=(()=>{const R=[50,49,48,47],four=f=>R.flatMap((r,b)=>f(b*16,r,b));
 const bass=track('hook',.45,4,four((s,r)=>[0,2,4,6,9,10,12,14].map(q=>[s+q,r,q===9?.75:1,1]))),held=track('hook',.4,4,four((s,r)=>[[s,r,16,1]]));  // the riff, D3 and D4 as the MIDI has it
 const kick=track('sub',.7,1,hitsOf('x...x...x...x...')),snare=track('snare',.5,1,hitsOf('....x.......x...')),hats=track('hat',.22,1,hitsOf('x5x5x5x5x5x5x5x5'));
 const UP=[[62,57],[61,57],[60,57],[59,56]],broken=(v,g,L)=>track(v,g,4,UP.flatMap(([a,b],k)=>[53,53,a,b,65,65,a+12,b+12,53,53,a,b,65,65,a+12,b+12].map((n,i)=>[k*16+i,n,L,i%2?.8:1])));
 const arp=broken('ride_',.45,1),arpL=arp;
 const climb=[[0,62,1.25],[1.29,65,.75],[2,69,.75],[2.83,71,.5],[3.29,72,4.5],[8,62,1.25],[9.29,65,.75],[10,69,.75],[10.79,71,3.25],[14,69,2]];       // the lead sounds an octave under where the MIDI writes it
 const bars4=[climb,[[0,62,1.25],[1.29,65,.75],[2,67,.75],[2.83,68,.5],[3.29,69,4.5],[8,62,1.25],[9.29,65,.75],[10,67,.75],[10.83,68,.5],[11.29,69,2.5],[14,65,2]],
  [[0,64,2],[2,65,.25],[2.29,67,1],[3.17,68,.75],[4,69,4],[8,64,2],[10,65,.5],[10.29,67,.75],[11.17,68,.75],[12,69,2.5],[14.29,67,1.5]],
  [[0,65,2],[2,67,.75],[2.83,68,.5],[3.29,69,4.75],[8,65,2],[10,67,.75],[10.83,68,.5],[11.29,69,2.75],[14,67,2]]].flatMap((b,k)=>b.map(([s,n,L])=>[k*16+s,n,L]));
 const leadA=track('sing',.55,1,notesAt(climb)),lead=track('sing',.55,4,notesAt(bars4)),high=track('sing',.32,4,notesAt([[0,77,15],[15,79,1],[16,76,4],[20,74,8],[28,72,4],[32,81,8],[40,77,4],[44,76,4],[48,79,8],[56,76,4],[60,74,4]]));
 return{bpm:100,vol:1.15,smooth:1,first:'calm',keep:4,fight:['calm','lead','drive','peak'],next:{calm:'calm',lead:'drive',drive:'swell',swell:'peak',peak:'bare',bare:'lift',lift:'drive'},parts:{
  calm:{n:4,t:[kick,bass]},lead:{n:8,t:[kick,snare,bass,arp,leadA]},drive:{n:8,t:[kick,snare,hats,bass,arp,lead]},swell:{n:4,t:[kick,snare,hats,held,arpL,lead]},
  peak:{n:8,t:[kick,snare,hats,held,arpL,lead,high]},bare:{n:4,t:[snare,hats,bass,arp,high]},lift:{n:4,t:[kick,snare,hats,bass,arp,high]}}}})();
// ---- "gallery": the Long Gallery. 90 beats a minute in G minor, a bass that ticks on every sixteenth and drops to F sharp every other bar, a clave, a click and a cracked little knock, and a slow tune on top ----
const GALLERY=(()=>{const tick_=(r,bars=1)=>Array.from({length:bars*16},(_,i)=>[i,r[floor(i/16)],i%2?1:.25,i%2?1:.6]);  // as the MIDI has it: a short dead note, then a held one, so the bass pulses
 const bass=track('thick',.38,1,tick_([43])),bass2=track('thick',.38,2,tick_([43,42],2));
 const kick=track('sub',.75,2,hitsOf('x.....x...x..x.. x..x.x....x..x.x')),snare=track('snare',.46,1,hitsOf('....x.......x...')),hats=track('hat',.12,1,hitsOf('x8x8x8x8x8x8x8x8'));
 const clave=track('clave',.3,2,hitsOf('..x........x..x. ......x....x..x.')),rim=track('rim',.34,1,hitsOf('.x......x.......')),click=track('click',.3,2,hitsOf('...x...x.......x .......x.......x'));
 const drums=[kick,snare,clave,rim,click];
 const keys_=track('ep',.3,2,[[55,58,62,58],[55,57,61,57]].flatMap((c,b)=>Array.from({length:16},(_,i)=>[b*16+i,c[i%4],.5,i%4?.75:1])));  // the electric piano, where the MIDI writes it
 const pl=[[[0,67],[1,69],[2,70],[4,74],[6,70],[7,67],[8,67],[10,67],[11,69],[12,67],[14,67]],[[0,67],[1,69],[2,70],[4,73],[6,67],[7,62],[8,69],[10,69],[11,69],[12,69],[14,69]]];
 const pluck2=(up,from=0,bars=2)=>notesAt(pl.flatMap((b,k)=>b.flatMap(([s,n])=>[[from*16+k*16+s,n,.5,1],...up?[[from*16+k*16+s+.5,n+12,.25,.7]]:[]]))); // a second voice an octave over it, half a sixteenth late
 const glass=track('bellp',.3,2,pluck2(0)),glassUp=track('bellp',.3,2,pluck2(1));
 const tune=[[0,70,5],[5,72,1],[6,74,6],[12,79,3],[15,77,1],[16,73,3],[19,72,5],[24,70,3.25],[27.25,72,4.75],[32,70,3],[35,69,2],[37,70,2],[39,74,2],[41,67,2],[43,69,2],[45,70,3],[48,69,3],[51,67,2],[53,70,2],[55,73,2],[57,67,2],[59,69,2],[61,70,3]];
 const over=[[0,79,5],[5,81,1],[6,82,6],[12,84,3],[15,82,1],[16,81,3],[19,77,5],[24,74,3.25],[27.25,75,4.75],[32,74,3],[35,72,2],[37,74,2],[39,77,2],[41,70,2],[43,72,2],[45,74,3],[48,74,3],[51,72,2],[53,74,2],[55,77,2],[57,75,2],[59,77,2],[61,79,3]];
 const melody=track('sing',.22,4,notesAt(tune)),harmony=track('sing',.13,4,notesAt(over));
 const rise=track('blip2',.34,4,notesAt(Array.from({length:20},(_,i)=>[48+11+i*.25,70,.25,.16+.82*i/19])));                  // A sharp in thirty-seconds, swelling into the next part
 // the tune plays bare once, then again with the harmony over it
 return{bpm:90,vol:1.1,duck:.7,smooth:1,first:'calm',keep:4,fight:['calm','lead','keys','peak'],next:{calm:'calm',lead:'keys',keys:'climb',climb:'peak',peak:'peak2',peak2:'tail',tail:'lead'},parts:{
  calm:{n:8,t:[kick,bass]},lead:{n:8,t:[...drums,hats,bass,keys_]},keys:{n:8,t:[...drums,hats,bass,keys_,glass]},climb:{n:8,t:[...drums,bass2,glassUp,rise]},
  peak:{n:4,t:[...drums,bass2,melody]},peak2:{n:4,t:[...drums,bass2,melody,harmony,glass]},tail:{n:8,t:[...drums,hats,bass]}}}})();
const SONGS={title:DIRT,giant:BIG,town:AIKMS,two:EVILEY,three:ANOTHER,city:CITY,dock:DRYDOCK,gallery:GALLERY};

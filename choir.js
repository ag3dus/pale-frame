// ===== THE CHOIR: the giant of the Generator Halls. A body as wide as the hall, up to its waist in a hole of its own making =====
const CHO=['#d2d2c7','#999c93','#666a65','#3b3f3e'],AMBER=['#ffe2ae','#f0a94e','#8a4f1e','#2b1c12'],VOID=['#0c0c0b','#0c0c0b','#0c0c0b','#0c0c0b'];
const mirror=(P,r,o)=>{slabOf(P,r,o);slabOf(P.map(([x,y])=>[-x,y]),r,{...o,s:o?.s===undefined?undefined:o.s+7})};
// forty lamps behind its ribs. They go out one by one, in no order anybody has worked out
const LAMPS=Array.from({length:40},(_,i)=>[i,rnd(i,91,4)]).sort((a,b)=>a[1]-b[1]).map(q=>q[0]);
// the pipes on its back: they stand up behind the shoulders like the front of an organ. sing = how hard they blow
function choirPipes(sing=0){for(const m of[-1,1])for(let i=5;i>=0;i--){const x=m*(27+i*12),h=[206,199,185,166,143,116][i],w=i>3?4:5,a=x-m*w,b=x+m*w,s=60+i*2+(m>0?1:0);
 slabOf([[a,-h-6],[b,-h+7],[b,-70],[a,-70]],i%2?RAMP.soot:GUNM,{s,m,cut:.62,run:.1});slabOf([[a,-h-6],[b,-h+7],[b,-h+17],[a,-h+4]],CHO,{m,cut:.62,run:.1});strokeOf(a,-h+52,b,-h+58,LINE);
 slabOf([[x-1,-h+21],[x+2,-h+21],[x+2,-h+46],[x-1,-h+46]],VOID,{flat:1});if(sing>.05){const n=round(min(1,sing)*22);box(AMBER[2],x-1,-h+46-n,3,n);box(sing>.6?AMBER[0]:AMBER[1],x,-h+46-n,1,n)}}
 // the blades of the collar stand in front of them
 pairOf([[-50,-160],[-41,-146],[-19,-122],[-34,-114],[-46,-134]],CHO,{s:80,cut:.6,run:.3});pairOf([[-34,-143],[-26,-137],[-14,-119],[-28,-117]],GUNM,{s:82});}
// the body from the edge of the hole up. d = how much is shot away, open = the doors on its chest, lamps = how many are lit, blow = the light behind them
function choirBody(d,open,lamps,blow=0){const M=CHO,dk=RAMP.soot,fl=RAMP.flesh,bn=PALE;
 for(const[x,r]of[[-25,SINW],[-17,dk],[17,dk],[25,SINW],[-32,dk],[32,dk]])cord(x*.8,-46,x*1.3,12,x>0?5:3,r,4);
 // the waist: a bare spine, and a blade of plate on each side
 slabOf([[-13,-48],[13,-48],[10,12],[-10,12]],dk);for(let y=-42;y<10;y+=9)slabOf([[-10,y],[10,y],[6,y+6],[-6,y+6]],bn,{cut:.7,run:.3});
 pairOf([[-40,-54],[-15,-48],[-13,-32],[-20,-8],[-24,-2],[-34,-28]],M,{s:71,cut:.66,run:.2});pairOf([[-24,-44],[-14,-42],[-13,-30],[-17,-22]],GUNM,{});
 slabOf([[-62,-118],[62,-118],[70,-96],[52,-56],[30,-42],[-30,-42],[-52,-56],[-70,-96]],dk);
 for(const m of[-1,1])for(let i=0;i<4;i++)cord(m*(60-i*5),-88+i*12,m*(34-i*2),-80+i*13,2,i%2?SINW:dk,4);
 // what the doors keep in
 slabOf([[-32,-112],[32,-112],[30,-50],[-30,-50]],['#4a1713','#2e0f0d','#1e0a09','#120807'],{cut:.5,run:0});
 if(open>.04){for(const m of[-1,1])for(let i=0;i<4;i++){const y=-106+i*14;strokeOf(m*2,y+4,m*20,y,LINE,5);strokeOf(m*20,y,m*29,y+7,LINE,5);strokeOf(m*2,y+4,m*20,y,bn[1],3);strokeOf(m*20,y,m*29,y+7,bn[2],3)}choirHeart(0,-80,lamps,blow)}
 // the two doors: five ribs in each, and the lamps show between them
 const o=round(open*27);for(const m of[-1,1]){const k=o*.8;slabOf([[m*(1+o),-114],[m*(31+k),-112],[m*(34+k),-86],[m*(26+k),-52],[m*(9+o),-43],[m*(1+o),-46]],M,{s:75+m,m,cut:.7,run:.4});strokeOf(m*(2+o),-113,m*(2+o),-47,M[m<0?2:0]);
  for(let r=0;r<5;r++){const y=-101+r*11,X=c=>round(m*(5+c*5.8+o*(1-c*.05))),W_=r===4?.8:1,yy=c=>round(y-c*2.2*W_);strokeOf(X(0),yy(0),X(4)-m,yy(4),LINE,5);strokeOf(X(0),yy(0)+3,X(4)-m,yy(4)+3,M[0]);
   for(let c=0;c<4;c++){const i=(m>0?20:0)+r*4+c,on=LAMPS.indexOf(i)<lamps,q=on&&!still&&floor(clock*9+i*7)%23===0?0:on;strokeOf(X(c)+m,yy(c+.2),X(c+1)-m,yy(c+1),q?AMBER[1]:AMBER[3],3);if(q)strokeOf(X(c)+m,yy(c+.2),X(c+1)-m,yy(c+1),AMBER[0])}}}
 // breast plates that sweep up into the shoulders
 pairOf([[-74,-118],[-44,-126],[-33,-116],[-35,-72],[-49,-55],[-58,-64],[-70,-92]],M,{s:77,cut:.6,run:.35});for(const m of[-1,1]){strokeOf(m*40,-104,m*60,-112,M[3],2);strokeOf(m*40,-105,m*60,-113,M[0]);strokeOf(m*40,-92,m*62,-98,M[3],2);strokeOf(m*40,-93,m*62,-99,M[0]);cube(m*42,-68,3)}
 slabOf([[-40,-123],[40,-123],[30,-112],[8,-108],[-8,-108],[-30,-112]],GUNM,{s:79,cut:.7,run:.2});
 if(d>0){for(let i=0;i<18;i++){const y=-62-rnd(i,6,22)*50,x=(i%2?1:-1)*(38+rnd(i,5,22)*(y>-76?8:y>-92?16:24));box(LINE,x-1,y-1,5,4);box(fl[i%3],x,y,3,2)}slabOf([[44,-122],[58,-120],[62,-104],[48,-98]],[fl[1],fl[2],fl[3],'#1a0b0a'])}
 if(d>1){slabOf([[-60,-90],[-42,-94],[-40,-72],[-50,-66]],[fl[1],fl[2],fl[3],'#1a0b0a']);for(let i=0;i<4;i++)strokeOf(-58+i*3,-87+i*6,-41,-90+i*6,PALE[1],2);for(const[a,b,c,e]of[[44,-112,58,-88],[58,-88,46,-70]])strokeOf(a,b,c,e,LINE)}}
// what the ribs keep in
// lamps under zero = somebody took it: only the ends of its cords are left
function choirHeart(x,y,lamps,blow){if(lamps<0){x=round(x);y=round(y);for(const[u,v]of[[-24,-18],[24,-16],[-25,12],[25,14],[-8,-30],[9,-30],[-10,28],[12,28]])cord(x+u*.62,y+v*.62+3,x+u,y+v,3,u>0?RAMP.flesh:RAMP.soot,2);return}const u=still?.6:.55+.45*sin(clock*3.1)*sin(clock*1.3),k=clamp(blow+u*.5,0,1),fl=RAMP.flesh;x=round(x);y=round(y);for(const[a,b]of[[-24,-18],[24,-16],[-25,12],[25,14],[-8,-30],[9,-30],[-10,28],[12,28]])cord(x,y,x+a,y+b,3,a>0?fl:RAMP.soot,4);
 slabOf([[x-15,y-17],[x-5,y-23],[x+6,y-23],[x+15,y-16],[x+17,y+6],[x+9,y+20],[x-8,y+20],[x-17,y+7]],fl,{s:88});slabOf([[x-8,y-14],[x+8,y-14],[x+10,y+4],[x,y+14],[x-10,y+4]],[AMBER[0],k>.5?AMBER[1]:'#c9853a',AMBER[2],AMBER[3]]);
 for(let i=0;i<20;i++){const X=x-7+(i%5)*3.4,Y=y-10+floor(i/5)*4.6;box(i<lamps/2?'#6b3517':'#2b1a10',X,Y,2,3)}for(const a of[-9,0,9])strokeOf(x+a,y-14,x+a,y+10,LINE)}
// the head: a tall hood of plate with three slits in it, and under that a throat full of cords. Its neck joint is at 0, 0
function choirHead(eye,open,d){const M=CHO,dk=RAMP.soot,fl=RAMP.flesh,j=round(open*13);
 for(let i=-2;i<3;i++)cord(i*5,-16,i*6,7,i,i%2?SINW:dk,4);
 // two long blades that lie back along the hood
 pairOf([[-25,-104],[-18,-88],[-14,-62],[-17,-44],[-22,-52],[-25,-76]],GUNM,{s:81,cut:.6,run:.2});
 // the throat: every voice is a cord
 slabOf([[-13,-30],[13,-30],[10,-2+j],[-10,-2+j]],['#4a1713','#2e0f0d','#1e0a09','#120807'],{cut:.5,run:0});for(let i=-3;i<4;i++){const s=open>.08&&!still?sin(clock*31+i*2)*open*1.2:0;strokeOf(i*3+s,-24,i*2.4,-6+j,i%2?SINW[1]:SINW[0],2)}if(open>.3)box(AMBER[1],-5,-22,10,1+round(open*2));
 // the jaw is one pale wedge
 slabOf([[-13,-17+j],[13,-17+j],[11,-3+j],[4,8+j],[-4,8+j],[-11,-3+j]],dk,{});slabOf([[-10,-14+j],[10,-14+j],[8,-4+j],[2,10+j],[-2,10+j],[-8,-4+j]],PALE,{s:82,cut:.64,run:.25});strokeOf(0,-13+j,0,8+j,PALE[2]);
 // the hood
 slabOf([[-4,-100],[4,-100],[14,-76],[20,-50],[17,-30],[10,-19],[-10,-19],[-17,-30],[-20,-50],[-14,-76]],M,{s:83,cut:.78,run:.36});slabOf([[-3,-100],[3,-100],[5,-70],[-5,-70]],GUNM,{s:85,cut:.7,run:.1});
 slabOf([[-9,-70],[9,-70],[15,-52],[13,-32],[7,-24],[-7,-24],[-13,-32],[-15,-52]],VOID,{flat:1});
 {const c=eye>.6?[AMBER[0],AMBER[1]]:eye>.03?[AMBER[1],'#a8622a']:['#3a2413','#241810'],w=eye>.6;box(c[1],-2,-67,5,38);box(c[0],-1,-65,3,34);if(w)box('#fff4dc',0,-62,1,28);for(const m of[-1,1]){const x=m<0?-11:9;box(c[1],x,-54,3,18);box(c[0],m<0?x+1:x,-52,2,14)}}
 // the brow and the two plates of the cheeks
 for(const m of[-1,1]){slabOf([[m*3,-73],[m*9,-72],[m*17,-52],[m*15,-49],[m*8,-61],[m*3,-67]],M,{m});slabOf([[m*6,-28],[m*15,-40],[m*20,-46],[m*17,-26],[m*9,-15],[m*6,-19]],M,{s:84+m,m,cut:.62,run:.3});cord(m*16,-24,m*22,2,m*2,SINW,3)}
 if(d>0)for(let i=0;i<7;i++){const x=-14+rnd(i,7,31)*28,y=-88+rnd(i,8,31)*16;box(LINE,x-1,y-1,4,3);box(fl[i%2],x,y,2,1)}
 // a plate has gone. There is more face behind the face
 if(d>1){slabOf([[7,-54],[18,-58],[19,-36],[12,-26],[8,-34]],[fl[1],fl[2],fl[3],'#140807']);slabOf([[10,-50],[16,-51],[16,-39],[12,-35],[10,-40]],RAMP.bone,{s:86});box('#17100d',12,-46,3,2);strokeOf(-8,-86,-13,-68,LINE);strokeOf(-13,-68,-9,-58,LINE)}}
// upper arm and forearm. S, E, W = shoulder, elbow and wrist on the screen, m = side, q = how whole the forearm still is
function choirUpper(S,E,m){const M=CHO,dk=RAMP.soot,F=alongOf(S,E);cord(...F.at(4,-10*m),...F.at(F.L-4,-9*m),-4,SINW,4);plateOn(F,m,[[0,-9],[1,-7],[1,7],[0,9]],dk);sinew(F,m,.55,.96,7);cord(...F.at(6,11*m),...F.at(F.L-2,9*m),5,SINW,3);
 plateOn(F,m,[[.06,-11],[.4,-15],[.74,-9],[.7,5],[.44,11],[.1,10]],M,{s:91,cut:.7,run:.35});strokeOf(...F.at(F.L*.18,-4*m),...F.at(F.L*.66,-4*m),M[3])}
function choirFore(E,W,m,q){const M=CHO,dk=RAMP.soot,fl=RAMP.flesh,F=alongOf(E,W);
 cord(...F.at(2,-9*m),...F.at(F.L-2,-11*m),-3,SINW,4);cord(...F.at(2,9*m),...F.at(F.L-2,11*m),4,dk,3);plateOn(F,1,[[0,-7],[1,-9],[1,9],[0,7]],dk);sinew(F,m,.05,q>.34?.24:.86,6);if(q<=.67)sinew(F,m,.5,.86,7);
 // a blade off the outside of it, then the gauntlet: thin at the elbow, wide at the wrist
 if(q>.34)plateOn(F,m,[[.18,-9],[.02,-25],[.42,-26],[.74,-15]],GUNM,{s:92});
 if(q>.34)plateOn(F,m,[[.14,-8],[.3,-14],q>.67?[.94,-20]:[.52,-15],q>.67?[1,-17]:[.44,-3],q>.67?[1,17]:[.56,6],q>.67?[.92,19]:[.46,13],[.24,10],[.14,6]],M,{s:93,cut:.72,run:.3});if(q>.67){strokeOf(...F.at(F.L*.28,-3*m),...F.at(F.L*.84,-6*m),M[3]);plateOn(F,m,[[.5,4],[.74,-3],[1,-12],[1,13],[.8,12]],PALE,{s:94,cut:.7,run:.2})}else plateOn(F,m,[[.84,-15],[1,-17],[1,17],[.84,15]],GUNM,{s:95});
 if(q<=.67)for(let i=0;i<5;i++){const[x,y]=F.at(F.L*(.52+i*.07),(i%2?6:-6)*m);box(fl[i%2],x,y,3,3)}
 plateOn(alongOf(E,[E[0]+m*17,E[1]-24]),m,[[-.2,-9],[.5,-7],[1,-1],[1,1],[.5,8],[-.2,10]],M,{s:96});hub(...E,9,dk,0);cube(E[0],E[1],4)}
// what is left of an arm: at the wrist, or at the elbow
function choirStump(x,y,a,r){const F=alongOf([x,y],[x+cos(a)*10,y+sin(a)*10]),fl=RAMP.flesh;for(let i=0;i<6;i++){const p=F.at(-2,(i-2.5)*r*.34),q=F.at(8+rnd(i,3,55)*10,(i-2.5)*r*.44);cord(...p,...q,3,i%2?fl:RAMP.steel,i%2?3:2)}for(let i=0;i<14;i++){const p=F.at(-3+rnd(i,4,55)*6,(rnd(i,5,55)-.5)*r*1.9);box(fl[i%3],p[0]-1,p[1]-1,3,3)}}
// a shoulder, over the top of the arm: two plates, and the upper one sweeps up into a wing
function choirShoulder(m){const M=CHO,X=q=>q.map(([x,y])=>[x*m,y]);slabOf(X([[-20,0],[30,-8],[36,8],[24,22],[6,30],[-10,20]]),GUNM,{s:98,m,cut:.62,run:.3});cube(m*10,19,3);
 slabOf(X([[-26,2],[-18,-16],[4,-28],[24,-34],[46,-58],[45,-26],[38,0],[18,12],[-8,14]]),M,{s:97,m,cut:.6,run:.12});strokeOf(-20*m,-4,34*m,-14,M[3],2);strokeOf(-20*m,-6,34*m,-16,M[0]);strokeOf(24*m,-31,31*m,4,M[3])}
// a hand. a = where the fingers point, c = how far they are curled, sp = how far spread, m = which one it is. Its wrist is at 0, 0
function choirHand(a,c,sp,m,q=1,tap=0){const M=CHO,dk=RAMP.soot,fl=RAMP.flesh,F=alongOf([0,0],[cos(a)*10,sin(a)*10]);
 // a finger: dark underneath, a pale plate on each bone, and a claw
 const finger=(u,v,b,L,w,i,c0=c)=>{const c=c0,l=[L*(1-c*.3),L*.82*(1-c*.62),L*.9*(1-c*.6)],J=[F.at(u,v)];for(const k of l){const p=J[J.length-1];J.push([p[0]+cos(b)*k,p[1]+sin(b)*k])}const G=k=>alongOf(J[k],J[k+1]);
  for(let k=0;k<2;k++){const H=G(k),n=w-k*.6;slabOf([H.at(-1,-n+1),H.at(H.L+1,-n+1.4),H.at(H.L+1,n-1.4),H.at(-1,n-1)],dk,{flat:1})}
  {const H=G(2);slabOf([H.at(-1,-w+1),H.at(H.L*.45,-w+.8),H.at(H.L+3,-.7),H.at(H.L+3,.7),H.at(H.L*.45,w-.8),H.at(-1,w-1)],GUNM,{cut:.6,run:.2})}
  for(let k=0;k<2;k++){const H=G(k),n=w-k*.6;if(H.L>4)slabOf([H.at(1,-n+.8),H.at(H.L*.6,-n),H.at(H.L-1,-n+1.6),H.at(H.L-1,n-1.6),H.at(H.L*.6,n),H.at(1,n-.8)],M,{s:i+k,cut:.62,run:.2})}};
 // thumb first: it is under the rest
 finger(7,15*m,a+m*(1.05-.5*c),13,5,31);
 slabOf([[0,-13],[14,-19],[27,-17],[29,0],[27,17],[14,18],[0,13]].map(([u,v])=>F.at(u,v*m)),dk);for(let i=3;i>=0;i--)finger(24-abs(i-1.4)*1.8,(i-1.5)*9.4*m,a+(i-1.5)*sp*.2*m,[13,15,14.5,12][i],4.8,20+i,c+(tap?.55*max(0,1-abs((1-tap)*5-.7-i)):0)); // tap: one finger after the other lifts and comes down
 // the back of it is one plate with a ridge to every finger
 slabOf([[0,-9],[11,-17],[22,-17],[27,-6],[28,3],[24,16],[12,16],[0,9]].map(([u,v])=>F.at(u,v*m)),M,{s:33+m,cut:.7,run:.4});for(let i=0;i<3;i++)strokeOf(...F.at(13,(i-1)*7*m),...F.at(25,(i-1)*9.4*m),M[3]);strokeOf(...F.at(5,-10*m),...F.at(5,10*m),M[3]);
 if(q<.67){for(let i=0;i<7;i++){const[x,y]=F.at(3+rnd(i,5,40)*22,(rnd(i,6,40)-.5)*28);box(LINE,x-2,y-2,5,4);box(fl[i%3],x-1,y-1,3,2)}}if(q<.34){slabOf([[6,-9],[18,-12],[20,-2],[9,1]].map(([u,v])=>F.at(u,v*m)),[fl[1],fl[2],fl[3],'#1a0b0a']);strokeOf(...F.at(16,2*m),...F.at(24,9*m),LINE)}}
// the hole it stands in: the whole top end of the hall, a floor below that, and another one below that. u = how far it has opened
function choirPit(u=1){const im=giantPic('pit'+round(u*12),HW.x1-HW.x0,96,()=>{const W_=HW.x1-HW.x0,y0=-96;for(let i=0;i<W_;i++){const x=HW.x0+i,e=round((pitY()-HW.y0+lipOf(x))*u);if(e<3)continue;const X=i-(W_>>1),r=(a,b)=>rnd(x,a,b);
  box('#070808',X,y0,1,e);const s=5+floor(r(1,5)*2);box(r(2,5)<.3?'#54564e':'#474940',X,y0,1,min(e,s));if(r(3,5)<.12)box('#6b6d63',X,y0+1,1,2);box('#1a1b18',X,y0+s,1,1);
  if(x%9===4&&e>16)box('#6e4530',X,y0+s,1,3+floor(r(4,5)*5));if(e>30){box('#22241f',X,y0+27,1,4);box('#111210',X,y0+31,1,1)}if(e>50)box('#141512',X,y0+50,1,3);
  // the broken edge on your side
  if(u>.2){box('#8d8b7a',X,y0+e,1,1);box(r(6,5)<.4?'#5a5a50':'#4a4a42',X,y0+e+1,1,2+floor(r(7,5)*2));box('#1a1b18',X,y0+e+4,1,1);if(x%11===5)box('#7a4a32',X,y0+e-3-floor(r(8,5)*4),1,5)}}
  for(const[row,h,c]of[[14,3,'#9a6b2f'],[37,3,'#6a4a22'],[57,2,'#3c2b16']])for(let i=6;i<W_-4;i+=8){if(rnd(i,row,9)<.42)continue;const x=HW.x0+i,e=(pitY()-HW.y0+lipOf(x))*u;if(row+5<e){box('#050505',i-(W_>>1)-1,y0+row-1,4,h+2);box(c,i-(W_>>1),y0+row,2,h);if(row<20)box('#d99a4a',i-(W_>>1),y0+row,1,1)}}});
 g.drawImage(im,HW.x0,HW.y0)}

// ===== RULES. It stands in one place and the hall is its reach. Sections: two hands, two forearms, the face, the chest, and what is behind the doors =====
const HW={x0:(AR.x+2)*T,x1:(AR.x+AR.w-2)*T,y0:(AR.y+2)*T,y1:(AR.y+AR.h-2)*T,cx:(AR.x+AR.w/2)*T};
const CHR={sink:-56,low:-72,neck:122,bones:[82,98],span:86,
 slam:{v:215,up:98,raise:.72,hold:.3,fall:.1,stuck:1.35,rx:29,ry:20},sweep:{back:.8,go:.6,gap:.42,rest:1.05},clap:{out:.9,hold:.34,go:.24,stuck:1.7},
 grab:{T:1.6,v:165,hold:.36,snap:.1,keep:2.3,need:9,rest:1},sing:{up:1,gap:.76,rest:.6},live:{n:6,warn:1,on:.42},butt:{back:.72,go:.12,rest:1.35,r:26},crash:{up:1.1,fall:.17,lie:2.9,rx:122,ry:42},slump:4.6};
const pitY=()=>HW.y0+34,lipOf=x=>{const u=(x-HW.cx)/152;return 25-7*u*u+round(rnd(floor(x/9),3,77)*5-2)}; // how far in front of it the floor starts again
const armSide=i=>i?1:-1;
// two bones that slide out a little when the arm has to stretch. The elbow goes out to the side and up
function choirElbow(S,W,m){const d=[W[0]-S[0],W[1]-S[1],W[2]-S[2]],L=hypot(...d)||1,[t0,s0]=CHR.bones,k=max(.74,L*1.04/(t0+s0)),t=t0*k,s=s0*k,a=(t*t+L*L-s*s)/(2*L),h=sqrt(max(0,t*t-a*a)),n=d.map(v=>v/L);
 let q=[m*.92,.22,.38];const c=q[0]*n[0]+q[1]*n[1]+q[2]*n[2];q=q.map((v,i)=>v-n[i]*c);const l=hypot(...q)||1;return S.map((v,i)=>v+n[i]*a+q[i]/l*h)}
const segGap=(q,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((q.x-a[0])*dx+(q.y-a[1])*dy)/(dx*dx+dy*dy||1),0,1);return hypot(q.x-a[0]-dx*t,q.y-a[1]-dy*t)};
// any button at all counts while it has you
function mashed(){let n=0;for(const k of['hit','shot','bolt'])if(want[k]>=.35){n=1;want[k]=0}for(const k of['dash','par','use'])if(want[k]>=1){n=1;want[k]=0}return n}
DO.held=(o,p,dt)=>{p.inv_t=max(p.inv_t,.2);p.face=PI/2;p.vx=p.vy=p.ux=p.uy=0;const G=ownerOf({own:o.g});if(!o.out&&(!G||G.st!=='hold')){o.out=[0,60];o.vz=40}
 if(o.out){o.z+=o.vz*dt;o.vz-=560*dt;move(p,o.out[0]*dt,o.out[1]*dt,4.5);if(o.z<=0){o.z=0;doing=null;p.lnd=LAND;fx.dust(p.x,p.y+3,12);snd('slam');if(o.d){p.inv_t=0;fx.crater(p.x,p.y+2,13);fx.shake(8);fx.stop(.07);hurtHero(o.d,p.x,p.y-20,0,null,1)}else p.inv_t=.6}return}
 if(mashed()){o.m++;fx.sparks(p.x+rr(-10,10),p.y-o.z-20+rr(-10,10),random()*6,5);fx.shake(1.6);snd('hit')}o.m=max(0,o.m-dt*1.1)};

GIANTS.choir={at:36,
make(G){G.x=HW.cx;G.y=pitY();Object.assign(G,{h:-250,vh:0,lean:0,hd:[0,14,-150],jaw:0,eye:0,doors:0,blow:0,lamps:0,on:[1,1],hn:[1,1],stk:[0,0],W:[[G.x-98,G.y-14,-70],[G.x+98,G.y-14,-70]],A:[PI/2,PI/2],C:[.6,.6],Sp:[.6,.6],arm:0,at:0,gh:60,nm:0,cds:3,far:1.14,fs:1,lv:null,pu:0,down:0});
 for(const i of[0,1]){section(G,'chand',i);section(G,'cfore',i)}section(G,'cface',0);section(G,'cheart',0);section(G,'cbody',0);this.place(G)},
vec:G=>[G.h,G.lean,...G.hd,G.jaw,G.eye,G.doors,G.blow,...G.W[0],...G.W[1],...G.A,...G.C,...G.Sp,...(G.sh||[0,0]),G.pl||0],
palm(G,i){const W=G.W[i],a=G.A[i],l=G.hn[i]?20:4;return[W[0]+cos(a)*l,W[1]+sin(a)*l]},
joints(G,i){const m=armSide(i),q=[G.x+G.lean+m*CHR.span,G.y+2,104+G.h+(G.sh?.[i]||0)],W=G.W[i],E=choirElbow(q,W,m);if(G.st==='enter'){E[2]=max(E[2],24);E[1]=min(E[1],G.y+6)}return[q,E,W]},
place(G){for(const e of partsOf(G)){const i=e.part,x=G.x+G.lean;e.st=G.st==='enter'?'under':'up';e.stuck=0;
 if(e.k==='chand'){const W=G.W[i],[a,b]=this.palm(G,i);e.x=a;e.y=b;e.z=W[2]+4;e.hi=W[2]>30?1:0;e.box=[18+round(abs(cos(G.A[i]))*7),-W[2]-28,-W[2]+22];e.stuck=G.stk[i]}
 else if(e.k==='cfore'){const[,E,W]=this.joints(G,i),q=E.map((v,j)=>mix(v,W[j],.6));e.x=q[0];e.y=q[1];e.z=q[2];e.hi=q[2]>50?1:0;e.box=[max(13,abs(W[0]-E[0])*.26),-q[2]-24,-q[2]+22];e.stuck=G.stk[i]}
 else if(e.k==='cface'){const z=G.hd[2];e.x=x+G.hd[0];e.y=G.y+G.hd[1];e.z=z+20;e.hi=z>30?1:0;e.box=[20,-z-86,-z+6]}
 else if(e.k==='cheart'){e.x=x;e.y=G.y+6;e.z=80+G.h;e.hi=G.h>-34?1:0;e.box=[20,-G.h-108,-G.h-54];if(G.doors<.55)e.st='under'}
 else{e.x=x;e.y=G.y+6;e.z=76+G.h;e.hi=G.h>-34?1:0;e.box=[60,-G.h-118,min(18,-G.h-44)]}}},
// weight: a shoulder goes up with its arm and takes the blow when that lands, the side it leans to sinks, and the pipes on its back come after
weigh(G,dt){G.sh||(G.sh=[0,0]);G.vs||(G.vs=[0,0]);G.oz||(G.oz=G.W.map(w=>w[2]));for(const i of[0,1]){const m=armSide(i),z=G.W[i][2],hit=G.oz[i]>14&&z<4?1:0;G.oz[i]=z;if(hit)G.vs[i]-=110;const to_=G.on[i]?clamp(z/98,0,1.1)*8-m*G.lean*.3+sin(G.at*1.6-.8)*1.6:-5;G.vs[i]+=((to_-G.sh[i])*90-G.vs[i]*9)*dt;G.sh[i]=clamp(G.sh[i]+G.vs[i]*dt,-9,12)}
 const x=G.lean+G.h*.12,v=clamp((x-(G.ol??x))/dt,-80,80);G.ol=x;G.vp=(G.vp||0)+((v*.07-(G.pl||0))*70-(G.vp||0)*5)*dt;G.pl=clamp((G.pl||0)+G.vp*dt,-6,6)},
arms:G=>G.on[0]+G.on[1],
calm(G,t){G.st='loom';G.wait=t??rr(.75,1.25);G.n=0;G.tm=0;G.stk=[0,0];G.lv=null;G.hot=0},
goto(G,s,t,o){G.st=s;G.n=0;G.tm=t;G.hot=0;G.stk=[0,0];G.lv=null;Object.assign(G,o)},
warnAt(G,x,y,z,ok){G.gx=[x,y,z];G.g2=null;warn(G,ok)},
// everything drifts to where the pose wants it
pose(G,dt,o,k=7){const q=1-Math.exp(-dt*k);for(const n of['lean','jaw','eye','doors','blow'])if(o[n]!==undefined)G[n]+=(o[n]-G[n])*q;if(o.h!==undefined){G.vh+=((o.h-G.h)*k*k*.8-G.vh*k*1.5)*dt;G.h+=G.vh*dt}if(o.hd)G.hd=G.hd.map((v,i)=>v+(o.hd[i]-v)*q)},
to(G,i,q,dt,k,a,c,s){const u=1-Math.exp(-dt*k),W=G.W[i];for(let j=0;j<3;j++)if(q[j]!==null)W[j]+=(q[j]-W[j])*u;if(a!==undefined){G.A[i]+=(a-G.A[i])*u;G.C[i]+=(c-G.C[i])*u;G.Sp[i]+=(s-G.Sp[i])*u}},
hang:(G,p,z=-26)=>[clamp((p.x-G.x)*.17,-24,24),22,CHR.neck+z+G.h],
rest(G,dt,p,i,k=5){if(!G.on[i])return;const m=armSide(i);this.to(G,i,[G.x+m*98+clamp((p.x-G.x)*.12,-14,14),G.y+30+sin(G.at*1.3+i*2)*2,max(0,sin(G.at*1.3+i*2)*1.5)],dt,k,PI/2-m*.1,.12+.1*sin(G.at*2+i),.8)},
grip(G,dt,i,k=9){if(!G.on[i])return;const m=armSide(i);this.to(G,i,[G.x+m*96,G.y+29,0],dt,k,PI/2-m*.1,.5,.6);G.stk[i]=1},
keep:(x,y)=>[clamp(x,HW.x0+18,HW.x1-18),clamp(y,pitY()+27,HW.y1-32)],
// something of it meets the floor, and throws you clear
fling(x,v=270){const p=S.p,s=x>HW.x1-60?-1:x<HW.x0+60?1:p.x>=x?1:-1;p.vx+=s*v;p.vy+=v*.45},
pound(G,x,y,pw,o={}){const p=S.p,near=clamp(1.3-hypot(p.x-x,p.y-y)/330,.4,1);for(const k of[-16,0,16])circleTiles(x+k,y,15,99);fx.crater(x,y,o.r||22);fx.dust(x,y+3,20);fx.bits(x,y,ZONES[S.zone].rock,14);fx.shake((o.s||9)*near);fx.stop(o.f||.045);snd('boom',near);snd('slam',near);
 if(pw&&!p.over&&!(p.jump>0)&&inOval(p,x,y,o.rx||CHR.slam.rx,o.ry||CHR.slam.ry)){this.fling(x);hurtHero(pw*(o.d||1.5),x,y,0,null,1)};if(o.R)quake(x,y,150,o.R,pw*.7)},
step(G,dt,pw,p=S.p){const me=S.p,sp=[1,1.13,1.28][G.ph];G.tm-=dt*sp;G.wait-=dt*sp;G.open=max(0,G.open-dt);G.at+=dt*(G.st==='enter'&&S.trg?HURRY:1);G.pu=max(0,G.pu-dt*2.2);
 this[G.st](G,dt,pw,{p,sp,n:this.arms(G),dx:p.x-G.x,dy:p.y-G.y});this.weigh(G,dt);if(G.st!=='enter')G.lamps+=(clamp(G.hp/G.mx*40,G.hp>0?1:0,40)-G.lamps)*min(1,dt*4);this.place(G);if(G.dead)return;
 // nobody falls in, and nobody stands inside a hand or under the chin
 if(S.pit&&!me.over&&doing?.k!=='held'){const out=(x,y_,rx,ry)=>{const a=(me.x-x)/rx,b=(me.y-y_)/ry,q=hypot(a,b);if(q<1&&q>.01)move(me,a/q*(1-q)*rx*.4,max(0,b/q*(1-q)*ry*.4),4.5)};
  for(const i of[0,1])if(G.on[i]&&G.W[i][2]<16&&!(G.st==='grab'&&G.n<3))out(...this.palm(G,i),29,21);if(G.hd[2]<18)out(G.x+G.lean+G.hd[0],G.y+G.hd[1],23,13)}
 if(G.hp<G.mx*.5&&random()<dt*8)fx.smoke(G.x+rr(-70,70),G.y-G.h-rr(70,120));for(const i of[0,1])if(random()<dt*7&&!(G.on[i]&&G.hn[i])&&G.st!=='enter'){const[,E,W]=this.joints(G,i),q=G.on[i]?W:E;fx.blood(q[0],q[1],PI/2+rr(-.8,.8),1,max(2,q[2]))}},
turnUp(G){if(G.ph<2&&G.hp<G.mx*[.66,.33][G.ph]){G.ph++;this.goto(G,'roar',.55);return true}return false},

// first the floor hums, then it is not there any more
enter(G,dt,pw,{p}){const t=G.at,K=CHR;if(t<1){if(random()<dt*30)fx.dust(G.x+rr(-140,140),G.y+rr(-24,22),2);if((t%.34)<dt)fx.shake(2+t*2.5)}else if(!G.dug){G.dug=1;this.breakIn(G)}
 G.h=mix(-250,K.sink,ease(t,2.15,3.45));G.vh=0;G.hd=[0,14,K.neck-30+G.h];if(t>2.2&&t<3.5&&random()<dt*40)fx.dust(G.x+rr(-90,90),G.y+lipOf(G.x)+rr(-4,4),2);
 for(const i of[0,1]){const u=(t-[1.35,1.9][i])/.46,m=armSide(i),W=G.W[i];if(u<0)continue;if(u<1){W[2]=u<.5?mix(-70,58,pow2(u*2)):mix(58,0,((u-.5)*2)**2);W[1]=G.y-14+44*ease(u,.25,.95);G.C[i]=.6*(1-ease(u,.2,.7));G.Sp[i]=1}else if(!(G.down>>i&1)){G.down|=1<<i;W[1]=G.y+30;W[2]=0;G.C[i]=.3;this.pound(G,...this.palm(G,i),pw,{d:1});G.far=[1.2,1.28][i]}else{G.C[i]+=(.6-G.C[i])*dt*4;W[1]=G.y+30+sin(t*7)*(t>2.15&&t<3.45?1.2:0)}}
 if(t>3.6){if(!G.eye){G.eye=1;G.far=1.36;reveal(G);snd('growl');voices('rise');fx.shake(7);gust(G.x,G.y+26,60)}G.lamps=40*clamp((t-3.6)/.7,0,1);G.jaw=clamp(1-(t-4)*1.4,0,1);G.blow=clamp(1.4-(t-3.6)*1.2,.1,1)}if(t>5.5){G.at=0;this.calm(G,.5)}},
breakIn(G){const had=S.pit;S.pit=1;if(!had){for(let j=AR.y+2;j<AR.y+7;j++)for(let i=AR.x+2;i<AR.x+AR.w-2;i++){const m=at(i,j);if(m&&m!==HULL&&(j<AR.y+6||at(i,j-1)===0)){S.t[j*W+i]=0;S.hp[j*W+i]=0;redraw(i,j);fx.bits(i*T+8,j*T+8,ZONES[S.zone].rock,8)}}pathOld=true;
  for(let k=0;k<9;k++){const x=G.x-136+k*34;fx.bits(x,G.y+rr(-12,20),ZONES[S.zone].floor,14);fx.dust(x,G.y+rr(0,24),9);gibs.push({x,y:G.y+rr(18,26),z:rr(4,20),im:slabBit(k),vx:rr(-60,60),vy:rr(20,70),vz:rr(90,190),r:random()*6,vr:rr(-10,10),bit:1})}
  const low=q=>{if(q.x>HW.x0-9&&q.x<HW.x1+9&&q.y>HW.y0-9&&q.y<G.y+40)q.y=G.y+42+rr(0,14)};S.items.forEach(low);wrecks.forEach(low);S.props.forEach(low)}
 gust(G.x,G.y+20,80);fx.shake(had?7:13);fx.stop(.1);fx.punch(.05);snd('boom');snd('slam');if(!had)snd('break',CONC)},

loom(G,dt,pw,{p,n}){this.pose(G,dt,{h:CHR.sink+sin(G.at*1.6)*2.5,lean:clamp((p.x-G.x)*.09,-11,11),hd:this.hang(G,p),jaw:.08+.06*sin(G.at*3),doors:0,blow:.12,eye:1});for(const i of[0,1])this.rest(G,dt,p,i);if(this.turnUp(G)||G.wait>0||p.over)return;this.choose(G,p,n)},
// it shows you each trick once, then mixes them
choose(G,p,n){const h=[0,1].filter(i=>G.on[i]&&G.hn[i]).length,near=p.y-G.y<72&&abs(p.x-G.x)<80,ok=m=>m==='clap'?h===2:m==='grab'?h>0:m==='crash'?n<2:m==='slam'||m==='sweep'?n>0:true;
 const l=[...(n>1?['slam','slam','sweep','sweep','clap','clap','grab','grab']:n?['slam','slam','sweep','grab','butt','butt','crash']:['butt','butt','crash','crash']),...(near?['butt','butt']:[]),...(G.cds<=0?['sing','sing','live','live']:[])].filter(ok);
 let m=['slam','sweep','clap','live','grab'][G.nm++],k=0;if(!m||!ok(m))do m=pick(l);while(m===G.last&&++k<5);G.last=m;G.cds=m==='sing'||m==='live'?3:G.cds-1;const K=CHR,arm=(need)=>{const w=p.x>G.x?1:0,c=[w,1-w].filter(i=>G.on[i]&&(!need||G.hn[i]));return abs(p.x-G.x)<34&&c.length>1?1-G.arm:c[0]??0};snd('servo');
 if(m==='slam')this.goto(G,m,K.slam.raise,{arm:arm(),left:G.ph});
 else if(m==='sweep')this.goto(G,m,K.sweep.back,{arm:arm(),left:G.ph?1:0,sd:1});
 else if(m==='clap')this.goto(G,m,K.clap.out);
 else if(m==='grab')this.goto(G,m,K.grab.T,{arm:arm(1)});
 else if(m==='sing')this.goto(G,m,K.sing.up,{left:3+G.ph});
 else if(m==='live')this.goto(G,m,.35,{left:4+G.ph});
 else if(m==='butt')this.goto(G,m,K.butt.back);
 else this.goto(G,'crash',K.crash.up)},

slam(G,dt,pw,{p,sp}){const K=CHR.slam,i=G.arm,m=armSide(i),W=G.W[i];this.rest(G,dt,p,1-i);if(!G.on[i]){this.calm(G);return}this.pose(G,dt,{h:CHR.sink+(G.n<2?9:-5),lean:m*(G.n<2?-9:7),hd:this.hang(G,p),jaw:G.n<2?.35:.1,doors:0,blow:.15,eye:1});
 if(G.n<2){const a=PI/2-m*.08;if(!G.n){const u=1-max(0,G.tm)/K.raise,[x,y]=this.keep(p.x-cos(a)*20,p.y-20),dx=x-W[0],dy=y-W[1],d=hypot(dx,dy)||1,s=min(d,K.v*sp*dt*min(1,u*2.4));W[0]+=dx/d*s;W[1]+=dy/d*s;this.to(G,i,[null,null,K.up*ease(u,0,.7)],dt,16,a,.35,1)}else this.to(G,i,[null,null,K.up+9],dt,12,a,.1,1.1);
  if(G.tm<=0){if(!G.n){G.n=1;G.tm=K.hold;this.warnAt(G,...this.palm(G,i),W[2],0)}else{G.n=2;G.tm=K.fall;G.z0=W[2];snd('whoosh')}}return}
 if(G.n===2){W[2]=max(0,G.z0*max(0,G.tm)/K.fall);G.C[i]=0;if(G.tm<=0){W[2]=0;this.pound(G,...this.palm(G,i),pw,{R:86+G.ph*16});G.n=3;G.stk[i]=1;G.tm=G.left>0?.45:K.stuck}return}
 G.Sp[i]=1.1;if(G.tm<=0){G.stk[i]=0;if(G.left-->0){if(G.on[1-i])G.arm=1-i;G.n=0;G.tm=K.raise*.86}else this.calm(G)}},

sweep(G,dt,pw,{p,sp}){const K=CHR.sweep,i=G.arm,m=armSide(i),W=G.W[i];this.rest(G,dt,p,1-i);if(!G.on[i]){this.calm(G);return}const X0=clamp(G.x+m*138,HW.x0+14,HW.x1-14),X1=G.x-m*112,at_=u=>{const v=G.sd>0?u:1-u;return[mix(X0,X1,v),G.sy+sin(v*PI)*16,PI/2-m*.6+m*1.2*v]};
 this.pose(G,dt,{h:CHR.sink-7,lean:clamp((W[0]-G.x)*.1,-13,13),hd:this.hang(G,p),jaw:.25,doors:0,blow:.15,eye:1});
 if(G.n===0||G.n===2){if(G.tm>.22||G.sy===undefined)G.sy=clamp(p.y-20,G.y+32,HW.y1-46);const[x,y,a]=at_(0);this.to(G,i,[x,y,9],dt,9,a,.4,.9);if(G.tm<CUE.lead&&!G.hot){G.hot=1;this.warnAt(G,...this.palm(G,i),16,1)}if(G.tm<=0){G.n=1;G.tm=K.go;G.hot=0;snd('whoosh')}}
 else if(G.n===1){const u=1-max(0,G.tm)/K.go,[x,y,a]=at_(ease(u,0,1)),dx=x-W[0];W[0]=x;W[1]=y;W[2]=1;G.A[i]=a;G.C[i]=.35;const[,E]=this.joints(G,i),A=[mix(W[0],E[0],.3),mix(W[1],E[1],.3)],l=G.hn[i]?40:10,B=[W[0]+cos(a)*l,W[1]+sin(a)*l],q_=this.palm(G,i);G.at_=q_;circleTiles(...q_,16,99);if(abs(dx)>1){fx.dust(q_[0],q_[1]+8,1);if(random()<.7)fx.sparks(q_[0]+rr(-9,9),q_[1]+16,dx>0?PI-.5:.5,1)}
  if(!G.hot){const r=swat(G,p,pw*1.25,q=>segGap(q,A,B)<17);if(r){G.hot=1;if(r==='p')return}}
  if(G.tm<=0){G.hot=0;if(G.left-->0){G.n=2;G.tm=K.gap;G.sd=-G.sd}else{G.n=3;G.tm=K.rest;G.stk[i]=1}}}
 else if(G.tm<=0){G.stk[i]=0;this.calm(G)}},

clap(G,dt,pw,{p}){const K=CHR.clap,me=S.p;if(!(G.on[0]&&G.on[1]&&G.hn[0]&&G.hn[1])){this.calm(G);return}this.pose(G,dt,{h:CHR.sink+(G.n<2?10:-6),lean:0,hd:this.hang(G,p),jaw:G.n<2?.5:.1,doors:0,blow:.2,eye:G.n<2?1.4:1});
 if(G.n<2){if(!G.n){G.tx=clamp(p.x,HW.x0+66,HW.x1-66);G.ty=clamp(p.y-20,G.y+30,HW.y1-44)}for(const i of[0,1]){const m=armSide(i);this.to(G,i,[clamp(G.tx+m*122,HW.x0+12,HW.x1-12),G.ty,20],dt,7,PI/2-m*.12,.06,.25)}
  if(G.tm<=0){if(!G.n){G.n=1;G.tm=K.hold;this.warnAt(G,...this.palm(G,0),20,0);G.g2=[...this.palm(G,1),20]}else{G.n=2;G.tm=K.go;G.hot=0;G.fr=[G.W[0][0],G.W[1][0]];snd('whoosh')}}return}
 if(G.n===2){const u=1-max(0,G.tm)/K.go;for(const i of[0,1]){const W=G.W[i];W[0]=mix(G.fr[i],G.tx+armSide(i)*15,u*u);W[1]=G.ty;W[2]=mix(20,3,u);circleTiles(W[0],W[1]+18,15,99)}
  if(!G.hot&&!me.over&&!(me.jump>0)&&!(me.dash>0)&&[0,1].some(i=>abs(me.x-G.W[i][0])<25&&abs(me.y-G.ty-20)<23)){G.hot=1;this.fling(G.tx,330);hurtHero(pw*1.35,G.tx,G.ty+20,0,null,1)}
  if(G.tm<=0){G.n=3;G.tm=K.stuck;G.stk=[1,1];fx.shake(11);fx.stop(.08);fx.punch(.03);snd('clank');snd('boom');snd('slam');for(let k=0;k<16;k++)fx.sparks(G.tx,G.ty+16-rr(0,26),random()*6.3,2);fx.dust(G.tx,G.ty+22,20);fx.crater(G.tx,G.ty+22,20);quake(G.tx,G.ty+20,165,112+G.ph*10,pw*.6)}return}
 if(G.tm<=0){G.stk=[0,0];this.calm(G)}},

// an open hand comes after you over the floor. If it closes round you, hit anything until it lets go
grab(G,dt,pw,{p,sp}){const K=CHR.grab,i=G.arm,W=G.W[i],me=S.p;this.rest(G,dt,p,1-i);if(!G.on[i]||!G.hn[i]){this.calm(G);return}const[hx,hy]=this.palm(G,i);this.pose(G,dt,{h:CHR.sink-3,lean:clamp((W[0]-G.x)*.1,-12,12),hd:this.hang(G,p),jaw:.3,doors:0,blow:.1,eye:1.2});
 if(G.n===0){const u=1-max(0,G.tm)/K.T,[x,y]=this.keep(p.x,p.y-20),dx=x-W[0],dy=y-W[1],d=hypot(dx,dy)||1,s=min(d,K.v*sp*dt*min(1,u*4));W[0]+=dx/d*s;W[1]+=dy/d*s;this.to(G,i,[null,null,15+3*sin(G.at*11)],dt,10,PI/2,.12+.14*sin(G.at*11),1.15);if(d<8&&u>.3||G.tm<=0){G.n=1;G.tm=K.hold;this.warnAt(G,hx,hy,24,1);snd('servo')}}
 else if(G.n===1){this.to(G,i,[null,null,26],dt,14,PI/2,0,1.4);if(G.tm<=0){G.n=2;G.tm=K.snap}}
 else if(G.n===2){this.to(G,i,[null,null,1],dt,34,PI/2,.8,.3);if(G.tm<=0){const safe=me.dash>0||me.inv_t>0||me.jump>0;G.at_=[hx,hy];const r=swat(G,p,pw*.3,q=>inOval(q,hx,hy,25,19));if(r==='p')return;if(r==='h'&&!safe&&!me.over){doing=null;G.st='hold';G.n=0;G.tm=K.keep;G.sq=.4;G.C[i]=.8;take({k:'held',T:99,g:G.id,z:2,m:0});snd('clank');snd('growl');fx.shake(6);fx.stop(.08);if(!G.got){G.got=1;toast('It has you. Hit any button until it lets go','boss')}}else{G.n=3;G.tm=K.rest;G.stk[i]=1;snd('clank');fx.dust(hx,hy,9);fx.shake(4)}}}
 else if(G.tm<=0){G.stk[i]=0;this.calm(G)}},
hold(G,dt,pw,{p}){const K=CHR.grab,i=G.arm,m=armSide(i),me=S.p,o=doing?.k==='held'&&!doing.out?doing:null,W=G.W[i];this.rest(G,dt,me,1-i);if(me.over)doing=null;
 if(G.n<2&&(!o||me.over||!G.hn[i])){this.calm(G);return}
 if(G.n===0){this.pose(G,dt,{h:CHR.sink+12,lean:-m*6,hd:[m*6,24,CHR.neck-28+G.h],jaw:.55+.45*sin(G.at*10),blow:.4,eye:1.5});this.to(G,i,[G.x+m*88,G.y+62,66],dt,6,PI/2+m*1.2,.8,.12);if((G.sq-=dt)<=0){G.sq=.5;hurtHero(pw*.2,me.x,me.y-9,1);fx.hurt();fx.shake(3);fx.blood(me.x,me.y,PI/2,5,o.z+16);snd('servo');fx.num(me.x,me.y-o.z-58,'Mash!','#ffd9a0')}
  if(o.m>=K.need){const e=partsOf(G).find(e=>e.k==='chand'&&e.part===i);o.out=[m*10,90];o.vz=70;G.C[i]=0;fx.stop(.09);fx.shake(8);snd('snap');fx.blood(me.x,me.y,PI/2,40,o.z+20);fx.num(me.x,me.y-o.z-58,'Broke free','#ffeec2');if(e)hurtFoe(e,e.mx*.36,{from:me,heavy:1});if(G.hn[i]&&G.st==='hold'){this.goto(G,'daze',1.8);G.open=1.8}return}
  if(G.tm<=0){G.n=1;G.tm=.46;snd('growl')}}
 else if(G.n===1){this.pose(G,dt,{h:CHR.sink+16,lean:m*8,hd:[-m*6,18,CHR.neck-20+G.h],jaw:1,blow:.6});this.to(G,i,[G.x+m*96,G.y+18,128],dt,9,PI/2+m*1.35,.8,.12);if(G.tm<=0){o.out=[-m*rr(40,110),250];o.vz=-60;o.d=pw*1.45;G.n=2;G.tm=.7;snd('whoosh')}}
 else{this.pose(G,dt,{h:CHR.sink-10,lean:-m*8,hd:this.hang(G,me),jaw:.2,blow:.2});this.to(G,i,[G.x+m*40,G.y+64,30],dt,16,PI/2,0,1.2);if(G.tm<=0)this.calm(G)}
 if(G.n<2&&o){const[x,y]=this.palm(G,i);me.x=x;me.y=y+4;o.z=max(2,W[2]-3)}},

// it opens its chest and sings: rings of broken floor run the whole length of the hall. Roll through them
sing(G,dt,pw,{p}){const K=CHR.sing;for(const i of[0,1])this.grip(G,dt,i);G.open=G.doors>.55?.12:G.open;
 if(G.n===0){this.pose(G,dt,{h:-30,lean:0,hd:[0,8,CHR.neck-31],jaw:.45,doors:1,blow:.5,eye:1.6},5.5);if(random()<dt*30)fx.dust(G.x+rr(-90,90),G.y+rr(26,32),1);if(G.tm<.34&&!G.hot){G.hot=1;this.warnAt(G,G.x,G.y+6,52,0)}if(G.tm<=0){G.n=1;G.tm=0;G.hot=0}}
 else if(G.n===1){this.pose(G,dt,{h:-30+2*G.pu,lean:sin(G.at*40)*1.2,hd:[0,8,CHR.neck-31+4*G.pu],jaw:1,doors:1,blow:.45+.55*G.pu,eye:1.6},14);if(G.tm<=0){if(G.left-->0){G.tm=K.gap;G.pu=1;quake(G.x,G.y+8,142+G.ph*8,345,pw*.75);fx.shake(6);voices('ring');gust(G.x,G.y+30,26)}else{G.n=2;G.tm=K.rest}}}
 else{this.pose(G,dt,{h:CHR.sink,lean:0,hd:this.hang(G,p),jaw:.1,doors:0,blow:.1,eye:1});if(G.tm<=0)this.calm(G)}},
// it grips the edge and puts its own power through the floor, one set of strips and then the other
live(G,dt,pw,{p}){const K=CHR.live,me=S.p;for(const i of[0,1])this.grip(G,dt,i);this.pose(G,dt,{h:CHR.sink-6,lean:0,hd:[0,24,CHR.neck-34+G.h],jaw:.2+.3*G.pu,doors:.3,blow:.1+.5*G.pu,eye:G.lv?.on?1.8:1});
 if(G.tm<=0){if(!G.lv||G.lv.on){if(G.left--<=0){this.calm(G);return}const old=G.lv?.s||[],sets=G.ph?[[0,2,4],[1,3,5],[0,1,4,5],[2,3],[0,1,3,4],[1,2,4,5]]:[[0,2,4],[1,3,5]];let s;do s=pick(sets);while(s.join()===old.join());G.lv={s,on:0,hit:0,t:K.warn};G.tm=K.warn;snd('buzz')}else{G.lv.on=1;G.tm=K.on;G.pu=1;fx.shake(5);snd('zap');voices('hum')}}
 if(G.lv?.on&&!G.lv.hit&&!me.over&&!(me.jump>0)&&!(me.dash>0)&&me.inv_t<=0){const c=floor((me.x-HW.x0)/(HW.x1-HW.x0)*K.n);if(G.lv.s.includes(c)){G.lv.hit=1;for(let k=0;k<5;k++)fx.arc(me.x+rr(-14,14),me.y+rr(-4,6),me.x+rr(-6,6),me.y-rr(12,38));hurtHero(pw*.95,me.x,me.y-1,0,null,1)}}},

butt(G,dt,pw,{p}){const K=CHR.butt;for(const i of[0,1])this.rest(G,dt,p,i);
 if(G.n===0){if(G.tm>.18||G.bx===undefined){G.bx=clamp(p.x,G.x-108,G.x+108);G.by=clamp(p.y-4,G.y+36,G.y+112)}this.pose(G,dt,{h:CHR.sink+16,lean:(G.bx-G.x)*.17,hd:[(G.bx-G.x)*.3,4,CHR.neck+12+G.h],jaw:1,doors:0,blow:.5,eye:1.5},9);if(G.tm<CUE.lead&&!G.hot){G.hot=1;this.warnAt(G,G.x+G.lean+G.hd[0],G.y+G.hd[1],G.hd[2]+44,1)}if(G.tm<=0){G.n=1;G.tm=K.go;G.hot=0;G.from=[...G.hd];snd('whoosh')}}
 else if(G.n===1){const u=1-max(0,G.tm)/K.go,e=u*u;G.hd=[mix(G.from[0],G.bx-G.x-G.lean,e),mix(G.from[1],G.by-G.y,e),mix(G.from[2],1,e)];G.h=mix(G.h,CHR.sink-10,.2);const x=G.x+G.lean+G.hd[0],y=G.y+G.hd[1];G.at_=[x,y];if(!G.hot&&u>.5){const r=swat(G,p,pw*1.4,q=>hypot(q.x-x,(q.y-y-3)*1.1)<K.r);if(r){G.hot=1;if(r==='p')return}}if(G.tm<=0){this.pound(G,x,y+3,0,{r:18,s:8});G.n=2;G.tm=K.rest;G.open=K.rest}}
 else{if(G.tm<.4)this.pose(G,dt,{h:CHR.sink,lean:0,hd:this.hang(G,p),jaw:.1,blow:.1,eye:1},6);else G.jaw=.3+.2*sin(G.at*9);if(G.tm<=0)this.calm(G)}},
// it stands up as far as it can and lets itself fall
crash(G,dt,pw,{p}){const K=CHR.crash;for(const i of[0,1])if(G.n<2)this.grip(G,dt,i);
 if(G.n===0){this.pose(G,dt,{h:-14,lean:clamp((p.x-G.x)*.12,-14,14),hd:[0,-2,CHR.neck-10],jaw:1,doors:.15,blow:1,eye:1.6},5);if(G.tm<.34&&!G.hot){G.hot=1;this.warnAt(G,G.x+G.lean,G.y+4,70,0)}if(G.tm<=0){G.n=1;G.tm=K.fall;G.fs=p.x>G.x?-1:1;G.from=[G.h,...G.hd];G.hot=0;snd('whoosh')}}
 else if(G.n===1){const u=(1-max(0,G.tm)/K.fall)**2;G.h=mix(G.from[0],CHR.low-6,u);G.vh=0;G.hd=[mix(G.from[1],G.fs*46,u),mix(G.from[2],36,u),mix(G.from[3],1,u)];G.doors=u;if(G.tm<=0){this.fell(G,pw,1);G.n=2;G.tm=K.lie}}
 else if(G.n===2){this.lie(G,dt);if(G.tm<=0){G.n=3;G.tm=.8;snd('servo')}}else{this.rise(G,dt,p);if(G.tm<=0)this.calm(G)}},
fell(G,pw,big){const K=CHR.crash;G.open=G.tm+9;G.vh=30;fx.punch(.04);for(const k of[-1,1])this.pound(G,G.x+k*58,G.y+44,0,{r:24,s:12,f:.07});gust(G.x,G.y+34,90);const p=S.p;if(pw&&!p.over&&!(p.jump>0)&&inOval(p,G.x,G.y+40,K.rx,K.ry))hurtHero(pw*(big?1.8:.9),G.x,G.y+20,0,null,1);if(!p.over&&p.y<G.y+92)p.vy+=230;if(big)quake(G.x,G.y+34,165,215,pw*.7)},
lie(G,dt,d=1){G.open=.12;this.pose(G,dt,{h:CHR.low+(random()<.04?3:0),lean:G.fs*5,hd:[G.fs*46,36,1],jaw:.35+.25*sin(G.at*4),doors:d,blow:0,eye:.5+.4*sin(G.at*13)},9);for(const i of[0,1])if(G.on[i]){const m=armSide(i);this.to(G,i,[G.x+m*(i===(G.fs>0?1:0)?122:104),G.y+38,0],dt,9,PI/2-m*.5,.45,.6);G.stk[i]=1}},
rise(G,dt,p){this.pose(G,dt,{h:CHR.sink,lean:0,hd:this.hang(G,p),jaw:.1,doors:0,blow:.1,eye:1},5.5);for(const i of[0,1]){G.stk[i]=0;this.rest(G,dt,p,i)}},
// it has lost a piece of itself, or its grip
slump(G,dt,pw,{p}){if(G.n===0){const u=(1-max(0,G.tm)/.3)**2;if(!G.from)G.from=[G.h,...G.hd];G.h=mix(G.from[0],CHR.low-6,u);G.vh=0;G.hd=[mix(G.from[1],G.fs*46,u),mix(G.from[2],36,u),mix(G.from[3],1,u)];G.doors=max(G.doors,u);if(G.tm<=0){this.fell(G,pw*.5);G.from=null;G.n=1;G.tm=G.lt||CHR.slump}}
 else if(G.n===1){this.lie(G,dt);if(G.tm<=0){G.n=2;G.tm=.95;snd('servo');snd('growl')}}else{this.rise(G,dt,p);if(G.tm<=0)this.calm(G,.5)}},
daze(G,dt,pw,{p}){this.pose(G,dt,{h:-56,lean:sin(G.at*4)*6,hd:[sin(G.at*3)*9,34,3],jaw:.6,doors:0,blow:0,eye:.35+.3*sin(G.at*20)},9);for(const i of[0,1])this.rest(G,dt,p,i,7);if(G.tm<=0)this.calm(G,.6)},
roar(G,dt,pw,{p}){const me=S.p;for(const i of[0,1])this.grip(G,dt,i);if(!G.n){this.pose(G,dt,{h:CHR.sink-14,lean:0,hd:[0,30,CHR.neck-44+G.h],jaw:0,doors:0,blow:0,eye:.3});if(G.tm<=0){G.n=1;G.tm=1.35;fx.shake(10);voices('rise');gust(G.x,G.y+30,90);if(!me.over&&me.y<G.y+170)me.vy+=300;toast(G.ph>1?'A few of them are left, and they are louder':'Some of the voices have stopped','boss')}}
 else{this.pose(G,dt,{h:-28,lean:sin(G.at*60)*1.6,hd:[0,6,CHR.neck-26],jaw:1,doors:0,blow:1,eye:1.8},8);if(random()<dt*20)fx.dust(G.x+rr(-90,90),G.y+rr(26,34),2);if(G.tm<=0){G.cds=3;this.goto(G,G.ph>1?'live':'sing',G.ph>1?.35:.35,{left:G.ph>1?6:3+G.ph})}}},

uses(G,e){const arm=e.k==='chand'||e.k==='cfore';return['slam','sweep','grab','hold'].includes(G.st)?arm&&e.part===G.arm:['clap','live'].includes(G.st)?arm:G.st==='loom'||!arm},
parried(G){G.pos=(G.pos||0)+1;const big=G.pos>=PARRY.boss;if(big)G.pos=0;fx.shake(big?11:7);snd('clank');snd('growl');fx.sparks(...(G.at_||[G.x,G.y+30]),PI/2,14);if(big){this.goto(G,'slump',.3,{from:null,lt:3.8,fs:random()<.5?-1:1});toast('The Choir loses its grip. Go for what is behind the doors','boss')}else{this.goto(G,'daze',1.9);G.open=1.9;fx.num(S.p.x,S.p.y-58,`Parry ${G.pos} of ${PARRY.boss}`,'#e9e6d8')}},
crack(G,e){fx.bits(e.x,e.y-e.z,[CHO[0],CHO[1],CHO[2],'#fff'],16);fx.blood(e.x,e.y,random()*6,18,e.z);fx.stop(.05);fx.shake(4);snd('smash');for(let k=0;k<3;k++)gibs.push({x:e.x+rr(-6,6),y:e.y+2,z:e.z+rr(-8,8),im:choBit(k),vx:rr(-80,80),vy:rr(0,50),vz:rr(60,130),r:random()*6,vr:rr(-12,12),bit:1})},
bust(G,e,o){if(e.k!=='chand'&&e.k!=='cfore')return;const i=e.part,m=armSide(i),fore=e.k==='cfore',[,E,W]=this.joints(G,i),x=clamp(fore?(E[0]+W[0])/2:W[0],HW.x0+16,HW.x1-16),y=max(G.y+38,W[1]+6),z=max(6,fore?(E[2]+W[2])/2:W[2]+8);if(doing?.k==='held'&&G.arm===i&&!doing.out){doing.out=[0,70];doing.vz=60}
 if(G.hn[i]){G.hn[i]=0;gibs.push({x:W[0],y:max(G.y+34,W[1]+8),z:W[2]+10,im:giantPic('chandoff'+i,76,70,()=>{g.translate(0,-54);choirHand(PI/2,.4,.8,m,.2)}),vx:m*rr(20,50),vy:rr(24,50),vz:rr(120,160),r:0,vr:m*rr(2.4,3.4),big:1});for(const q of partsOf(G))if(q.k==='chand'&&q.part===i)q.dead=1}
 if(fore){G.on[i]=0;gibs.push({x,y,z,im:giantPic('cforeoff'+i,120,64,()=>{g.translate(0,-30);choirFore([-50,0],[46,4],m,.2)}),vx:m*rr(30,60),vy:rr(14,34),vz:rr(100,150),r:atan2(W[1]-W[2]-E[1]+E[2],W[0]-E[0]),vr:m*rr(1.6,2.6),big:1})}
 fx.slow(.6);fx.stop(.17);fx.shake(13);fx.punch(.07);snd('snap');snd('boom');voices('hurt');fx.blood(x,y,m>0?PI*.2:PI*.8,90,z+10);fx.pool(x,y+4,20);scrap(x,y+8,22+e.lvl*2);dropItem(mkItem(e.lvl,.24),clamp(x,HW.x0+20,HW.x1-20),y+12);if(random()<.65)S.items.push({k:'heal',x,y:y+16});
 toast(fore?this.arms(G)?'That arm is gone':'Both arms gone. It still has the rest of itself':'A hand comes off','boss');this.goto(G,'slump',.3,{from:null,lt:0,fs:-m})},
opens(G){G.stk=[0,0];G.lv=null;G.from=null;G.dn=0;G.fs=G.fs||1;if(doing?.k==='held'&&!doing.out){doing.out=[0,70];doing.vz=60}},
hand:52,
// health is gone: the doors stay open, and one after the other the windows go dark
open(G,dt,pw,{p}){if(!G.dn){G.dn=1;G.from=[G.h,...G.hd];G.u=0}if(G.u<1){G.u=min(1,G.u+dt/.34);const u=G.u*G.u;G.h=mix(G.from[0],CHR.low-6,u);G.vh=0;G.hd=[mix(G.from[1],G.fs*50,u),mix(G.from[2],37,u),mix(G.from[3],1,u)];G.doors=max(G.doors,u);if(G.u>=1)this.fell(G,0)}else this.lie(G,dt);G.open=1;G.eye=max(0,.4+.4*sin(G.at*17)-max(0,6-G.tm)*.1);
 if(G.tm<8&&!G.core){G.core=1;S.props.push({k:'core',x:G.x,y:G.y+44,g:G.id});hear(RADIO.core,6)}if(random()<dt*6){const x=G.x+rr(-70,70),y=G.y-rr(0,60);fx.sparks(x,y,-PI/2,5);if(random()<.3){fx.blast(x,y,9);snd('crack')}}if(random()<dt*24)fx.blood(G.x+rr(-26,26),G.y+14,PI/2+rr(-1,1),2,12);
 if(!(doing?.k==='pull')&&G.tm<=0)giantDies(G)}
};
Object.assign(GIANTS.choir,{
// where every joint is between two ticks
look(G){const v=gMix(G,this.vec(G)),P=Object.create(G);P.h=v[0];P.lean=v[1];P.hd=v.slice(2,5);P.jaw=v[5];P.eye=v[6];P.doors=v[7];P.blow=v[8];P.W=[v.slice(9,12),v.slice(12,15)];P.A=v.slice(15,17);P.C=v.slice(17,19);P.Sp=v.slice(19,21);P.sh=v.slice(21,23);P.pl=v[23]||0;return P},
// where the camera looks while it climbs out, where its light is, and where you walk to meanwhile
gaze(G){return[G.x,G.y-14-34*clamp((G.at-2)/1.4,0,1)]},lamp(G){return[G.x+G.lean+G.hd[0],G.y+G.hd[1]-G.hd[2]-43]},
back(G,p){const d=G.y+122-p.y;return d>0?[solid(floor(p.x/T),floor((p.y+16)/T))?p.x>G.x?1:-1:0,1]:[0,0]},
// keeps you at the bottom of the picture and as much of it as fits above
frame(G){const p=S.p,top=G.y-132,h=p.y+38-top;return[clamp((G.x-eye.x)*.72,64-VW/2,VW/2-64),h<=VH?(top+p.y+38)/2-eye.y:38-VH/2]},
floor(G){const P=this.look(G),L=G.lv;
 for(const i of[0,1])if(G.on[i]&&(G.st!=='enter'||P.W[i][2]>0)){const W=P.W[i],a=P.A[i],u=clamp(1-W[2]/130,0,1),l=G.hn[i]?16:2;g.globalAlpha=.26+.4*u;oval(W[0]+cos(a)*l,W[1]+sin(a)*l+2,20+9*(1-u),12+5*(1-u),INK,1);g.globalAlpha=1}
 if(P.hd[2]<60){g.globalAlpha=.4*(1-P.hd[2]/60);oval(G.x+P.lean+P.hd[0],G.y+P.hd[1]+2,24,9,INK,1);g.globalAlpha=1}
 // the strips it is about to put its power through, and the ones that have it
 if(L){const w=(HW.x1-HW.x0)/CHR.live.n,y0=round(pitY()+34),u=L.on?1:1-max(0,G.tm)/CHR.live.warn,f=still?0:floor(clock*(L.on?24:9));for(const s of L.s){const x=round(HW.x0+s*w);
  const H_=HW.y1-y0,X0=x+2,W_=round(w)-4;g.globalAlpha=L.on?.3:.08+.24*u;box('#4fa3d8',X0,y0,W_,H_);
  for(let j=0;j*16+y0<HW.y1;j++)for(let i=0;i<3;i++){const q=rnd(i+s*9,j,f);if(q>(L.on?.42:.16+.2*u))continue;g.globalAlpha=L.on?.55:.25+.4*u;box(q<.1?'#f2fbff':'#8fd0ec',X0+i*16,y0+j*16,15,15)}
  // current runs down it, thin at first, then all of it
  for(let k=0;k<(L.on?4:1+(u>.5));k++){let X=X0+rnd(s,k,f)*W_;g.globalAlpha=L.on?1:.35+.55*u;for(let y=y0;y<HW.y1;y+=5){X=clamp(X+(rnd(s*7+k,y,f)-.5)*11,X0+1,X0+W_-3);if(!L.on&&rnd(k,y>>4,f)>.3+.4*u)continue;if(L.on)box('#4fa3d8',X-1,y,4,6);box(k&1?'#cfeaf6':'#ffffff',X,y,L.on?2:1,6)}}
  g.globalAlpha=L.on?1:.5+.5*u;for(const X of[x+1,x+round(w)-3])for(let y=y0;y<HW.y1;y+=6)box(L.on?'#ffffff':'#8fd0ec',X,y,2,L.on?6:3+u*2);g.globalAlpha=1}}},
layers(G){const L=[],P=this.look(G),X=P.x+P.lean,Y=P.y,h=P.h,E={};for(const e of partsOf(G))E[e.k+e.part]=e;
 // Lighting a piece is what costs. So each one is kept on a shelf and lit again only when it has changed by most of a pixel (v = what its shape hangs on, in pixels), or every few frames for the lamps around it
 const mark=[G.on,G.hn,G.ph,G.lamps|0,G.hulk?1:0,G.st==='enter'?1:0].join(),blow=[P.blow*6];let nth=0;if(!bare)shelfN++;
 // one piece: x, y = where it stands, R wide to each side, U up, D_ down
 const piece=(e,x,y,R,U,D_,draw,veil_,v=[0])=>{const j=!still&&e?.fl>0?floor(clock*40)&1?1:-1:0;x=round(x);y=round(y);const a0=g.globalAlpha,me=S.p;if(veil_&&!me.over&&doing?.k!=='held'&&me.y<veil_&&abs(me.x-x)<R+4&&me.y>y-U+8&&me.y-40<y+D_)g.globalAlpha=.45;const n=nth++,k=mark+(e?.crk||0)+(fine?'f':''),K=shelf[n]||(shelf[n]={c:onChip(228,188),k:'',v:[]});R=min(114,ceil(R));U=min(149,ceil(U));D_=min(39,ceil(D_));
  if(!bare&&!(e?.fl>0)&&K.k===k&&(shelfN+n)%(G.hulk?8:4)&&v.length===K.v.length&&!v.some((q,i)=>abs(q-K.v[i])>.7)){g.drawImage(K.c,x-114,y-149);towerPut(K.c,0,0,228,188,x-114,y-149);plateShow(K,x-114,y-149)}
  else{lit(x+j,y,()=>{if(j)g.translate(j,0);draw()},0,R,U,{ly:max(y,Y+30)},D_);if(!bare){const q=K.c.getContext('2d');q.clearRect(0,0,228,188);q.drawImage(lay,LX-R,LY-U,R*2,U+D_,114-R,149-U,R*2,U+D_);plateKeep(K,114,149,228,188);K.k=e?.fl>0?'':k;K.v=v}}
  if(e?.fl>0&&!bare){g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=.35;g.drawImage(lay,x+j-LX,y-LY);g.restore()}g.globalAlpha=a0},from=(x,y,f)=>()=>{g.translate(round(x),round(y));f()};
 const under=f=>within(lipPath(),f),d=G.ph||0,B=[X,Y-h];
 L.push([Y-9,()=>under(()=>piece(null,X-P.pl,Y-h-92,100,120,24,from(X-P.pl,Y-h,()=>choirPipes(P.blow)),0,blow))]);
 L.push([Y,()=>under(()=>piece(E.cbody0,X,Y-h+4,76,146,16,from(...B,()=>choirBody(d,P.doors,G.lamps,P.blow)),0,[P.doors*30,(G.hr||0)*20,...blow]))]);
 for(const i of[0,1]){const m=armSide(i),[s,e,w]=this.joints(P,i).map(flat_),W=P.W[i],deep_=G.st==='enter'&&W[2]<0,wrap=deep_?under:f=>f();
  if(G.on[i]){if(G.st==='enter'&&G.at<[1.35,1.9][i])continue;const cf=E['cfore'+i],q=G.hulk?.2:[1,.5,.2][cf?.crk||0];
   {const b=max(s[1],e[1])+12,t=min(s[1],e[1])-16;L.push([Y+28,()=>wrap(()=>under(()=>piece(cf,(s[0]+e[0])/2,b-14,abs(s[0]-e[0])/2+26,b-t,16,()=>choirUpper(s,e,m),0,[e[0]-s[0],e[1]-s[1]])))])}
   L.push([Y+28.5,()=>under(()=>piece(null,s[0],s[1]+14,52,78,20,from(s[0],s[1],()=>choirShoulder(m))))]);
   {const b=max(e[1],w[1])+20,t=min(e[1],w[1])-22;L.push([max(Y+29,W[1]),()=>wrap(()=>piece(cf,(e[0]+w[0])/2,b-20,abs(e[0]-w[0])/2+32,b-t-6,22,()=>choirFore(e,w,m,q),max(Y+29,W[1]),[w[0]-e[0],w[1]-e[1]]))])}
   // the air behind a hand that comes down
   if(!paused&&G.st==='slam'&&i===G.arm&&(G.n===2||G.n===3&&G.tm>CHR.slam.stuck*(G.left>0?.5:1)-.09)&&W[2]<90)L.push([W[1]-2,()=>{const q=G.n===2?1:.5;for(let k=0;k<64;k+=2){g.globalAlpha=.28*q*(1-k/64);const v=21-k*.24;box('#cfc7ab',w[0]-v,w[1]-8-k,v*2,2)}g.globalAlpha=1}]);
   if(G.hn[i]){const hold=G.st==='hold'&&G.n<2,tap=!still&&G.st==='loom'&&W[2]<4?max(0,1-((G.at+i*1.9)%3.8)/.9):0,ch=E['chand'+i];L.push([hold?S.p.y+1:max(Y+29.5,W[1]+18),()=>wrap(()=>piece(ch,w[0],w[1]+22,62,64,39,from(w[0],w[1],()=>choirHand(P.A[i],P.C[i],P.Sp[i],m,G.hulk?.5:[1,.5,.2][ch?.crk||0],tap)),max(Y+29.5,W[1]+18),[P.A[i]*28,P.C[i]*16,P.Sp[i]*16,tap*40]))])}
   else L.push([max(Y+29.5,W[1]+2),()=>piece(null,w[0],w[1]+10,30,40,24,from(w[0],w[1],()=>choirStump(0,0,atan2(w[1]-e[1],w[0]-e[0]),11)),0,[atan2(w[1]-e[1],w[0]-e[0])*12])])}
  else L.push([Y+28,()=>under(()=>piece(null,s[0],s[1]+20,54,84,32,from(s[0],s[1],()=>{choirStump(m*16,10,PI/2-m*.7,12);choirShoulder(m)})))])}
 const[hx,hy,hz_]=P.hd,q=[X+hx,Y+hy-hz_],roll=clamp(1-(hz_-1)/40,0,1)*clamp(abs(hx)/40,0,1),nx=X+Math.sign(hx)*27*roll,ny=Y-h-116,dn=hz_<22&&G.st!=='enter'; // roll = the head hangs over one shoulder, and its neck with it, so what is behind the doors stays in sight
 L.push([Y+26,()=>under(()=>piece(null,(nx+q[0])/2,max(ny,q[1])+4,abs(nx-q[0])/2+24,abs(ny-q[1])+22,8,()=>{for(let i=-2;i<3;i++)cord(nx+i*mix(8,4,roll),ny,q[0]+i*5,q[1]-8,abs(i)*2+2,i%2?RAMP.flesh:RAMP.soot,4)},0,[nx-q[0],ny-q[1],roll*8]))]);
 L.push([dn?Y+hy+3:Y+30,()=>(dn?f=>f():under)(()=>piece(E.cface0,q[0],q[1]+8,34,118,26,from(q[0],q[1],()=>choirHead(P.eye,P.jaw,d)),dn?Y+hy+3:Y+30,[P.eye*6,P.jaw*22]))]);
 if(G.gl>0&&!bare)for(const q of[G.gx,G.g2])if(q)glints.push([q[0],q[1]-q[2],G.gl,G.gc]);return L},
draw(G){for(const q of this.layers(G).sort((a,b)=>a[0]-b[0]))q[1]()},
secs(G){const E=partsOf(G),s=(k,i)=>{const e=E.find(e=>e.k===k&&e.part===i);return!e?'x':S.time-(e.hc??-9)<.16?'h':''+(e.crk||0)};return'Hands '+s('chand',0)+s('chand',1)+'|Arms '+s('cfore',0)+s('cfore',1)},
// the last voice stops. What is left of it stays where it fell, half out of its hole
burst(G){const x=G.x+G.lean,y=G.y;S.hulk={...JSON.parse(JSON.stringify(G)),id:-1,st:'gone',hulk:1,ph:2,h:CHR.low-8,hd:[G.fs*46,37,1],jaw:.5,eye:0,doors:1,blow:0,lamps:-1,gl:0,lv:null};voices('end');
 for(let k=0;k<9;k++){const a=rr(.2,2.9);gibs.push({x:x+rr(-60,60),y:y+rr(20,40),z:rr(20,90),im:choBit(k),vx:cos(a)*rr(60,150),vy:sin(a)*rr(30,90),vz:rr(90,190),r:random()*6,vr:rr(-12,12),bit:1})}for(let k=0;k<9;k++)fx.blast(x+rr(-70,70),y-rr(-10,80),rr(14,28));fx.blood(x,y+34,PI/2,160,40);fx.pool(x,y+52,40);G.y+=70}});
const shelf=[];let shelfN=0;
// everything behind the broken edge: what stands in the hole is cut off along it
let lipShape=null;
function lipPath(){if(lipShape)return lipShape;const q=lipShape=new Path2D,y0=pitY();q.moveTo(HW.x0-60,y0-500);q.lineTo(HW.x0-60,y0+lipOf(HW.x0)+1);for(let x=HW.x0;x<HW.x1;x++){const y=round(y0+lipOf(x))+1;q.lineTo(x,y);q.lineTo(x+1,y)}q.lineTo(HW.x1+60,y0+lipOf(HW.x1)+1);q.lineTo(HW.x1+60,y0-500);q.closePath();return q}
const choBit=k=>giantPic('cbit'+k%4,18,14,()=>slabOf([[[-8,-11],[3,-13],[8,-4],[-3,-1]],[[-7,-8],[6,-12],[7,-3],[-6,-2]],[[-5,-12],[5,-11],[8,-6],[-2,-1],[-8,-5]],[[-8,-6],[0,-12],[7,-8],[2,-2]]][k%4],CHO,{s:k})),
 slabBit=k=>giantPic('sbit'+k%3,34,24,()=>{const P=[[[-14,-16],[6,-21],[15,-9],[2,-2],[-12,-5]],[[-13,-9],[-2,-20],[13,-15],[11,-4],[-6,-2]],[[-15,-12],[-3,-17],[14,-13],[6,-3],[-9,-3]]][k%3];slabOf(P.map(([x,y])=>[x,y+2]),['#3f3f38','#33332d','#2a2a25','#1c1c18']);slabOf(P,['#8d8b7a','#6f6d60','#55534a','#3a3933'],{s:k+50})});
// the hole is there for good once it is there: nobody walks into it
function pitEdge(p){if(p.over||doing?.k==='held'||p.x<HW.x0-8||p.y>HW.y1)return;const y=pitY()+lipOf(clamp(p.x,HW.x0,HW.x1-1))+7;if(p.y<y&&p.y>HW.y0-20)move(p,0,min(y-p.y,7),4.5)}
function hulkLayer(L){if(S.hulk)L.push(...asOne(GIANTS.choir.layers(S.hulk)))}
// ---- its voice: a room full of people on one phone line. Every one is a reed of its own, a hair out of tune, and all of them go through the same two shapes of a mouth ----
// at = seconds, v = how loud, n = how many voices, up = where the pitch ends, open = which mouth: 0 = "oo", 1 = "ah"
const VOICES={rise:{at:2.1,v:.075,n:12,from:.5,up:1,open:[0,1],hold:.7},hum:{at:.5,v:.04,n:8,from:1,up:1,open:[0,0],hold:.4},hurt:{at:1.2,v:.075,n:10,from:1.12,up:.6,open:[1,.2],hold:.25},ring:{at:.72,v:.05,n:9,from:1,up:.97,open:[.8,1],hold:.45},end:{at:3.4,v:.07,n:12,from:1,up:.5,open:[1,0],hold:.9}};
const CHORD=[1,1.5,2,2.4,3,4],HYMN=[1,1.2,1.125,.9,1,1.35,1.2,.8]; // it moves by one step of an old tune every time a ring goes out
let voxT=-9,voxN=0;
function voices(k){if(!ac||mute||ac.state!=='running')return;const t=ac.currentTime,q=VOICES[k];if(t-voxT<.2)return;voxT=t;const end=t+q.at,out_=ac.createGain(),e=out_.gain,line_=phone(out_,1.1,170,2900);out_.connect(mixer(1,.5));
 e.setValueAtTime(0,t);e.linearRampToValueAtTime(q.v,t+min(.09,q.at*.2));e.setValueAtTime(q.v,t+q.at*q.hold);e.linearRampToValueAtTime(0,end);if(k==='rise'||k==='end')duck(.5,q.at);
 // two mouths side by side: the low one opens from 330 to 760, the high one from 850 to 1250
 const src=ac.createGain();for(const[a,b,w,Q]of[[330,760,1.2,5],[850,1250,.8,7],[2300,2600,.22,8]]){const f=ac.createBiquadFilter(),x=ac.createGain();f.type='bandpass';f.Q.value=Q;f.frequency.setValueAtTime(mix(a,b,q.open[0]),t);f.frequency.linearRampToValueAtTime(mix(a,b,q.open[1]),t+q.at*.7);x.gain.value=w;src.connect(f);f.connect(x);x.connect(line_)}
 const root=110*(k==='ring'?HYMN[voxN++%HYMN.length]:1);for(let i=0;i<q.n;i++){const o=ac.createOscillator(),a=ac.createGain(),f=root*CHORD[i%CHORD.length]*2**(rr(-.22,.22)/12),s=t+rr(0,.05)+(k==='rise'?i*.045:0),z=k==='end'?t+q.at*(1-(i/q.n)**1.4*.85):end;
  o.type='sawtooth';o.frequency.setValueAtTime(f*q.from,s);o.frequency.exponentialRampToValueAtTime(f*(k==='rise'?q.up:mix(q.from,q.up,.3)),s+q.at*.35);o.frequency.exponentialRampToValueAtTime(f*q.up,end);a.gain.setValueAtTime(0,s);a.gain.linearRampToValueAtTime(.34/sqrt(1+(i%6)*.6),s+.04);a.gain.setValueAtTime(.34/sqrt(1+(i%6)*.6),max(s+.05,z-.03));a.gain.linearRampToValueAtTime(0,z);
  const l=ac.createOscillator(),d=ac.createGain();l.frequency.value=rr(4.6,6.2);d.gain.value=f*.007;l.connect(d);d.connect(o.frequency);for(const n of[l,o]){n.start(s);n.stop(z+.02)}o.connect(a);a.connect(src)}
 // the line itself: the carrier under the voices
 const c=caller(line_,t,q.at,1,rr(.8,1.3),0);CALL.wash({...c,vol:(v,a,b)=>c.vol(v*.12,a,b)},t,end)}

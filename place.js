// ===== PLACES: what the stages are made of. Floors, rock, and every built thing that stands around =====
// Everything here comes as two pictures: its colours, and which way each pixel of its surface faces (red = left to right, green = up to down), so the lamps can light it.
const TX=128,FLAT_='rgb(128,128,0)',NRM=(a,b)=>`rgb(${128+a*127|0},${128+b*127|0},0)`;
const hexes=k=>k.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
// Noise that joins up with itself at the edge of a texture, so floors never show a seam
function grain(seed,cell){const n=TX/cell,v=new Float32Array(n*n);for(let i=0;i<n*n;i++)v[i]=rnd(i%n,floor(i/n),seed);
 return(x,y)=>{const a=x/cell,b=y/cell,i=floor(a),j=floor(b),u=a-i,w=b-j,s=u*u*(3-2*u),t=w*w*(3-2*w),g_=(p,q)=>v[((q%n+n)%n)*n+(p%n+n)%n];return(g_(i,j)*(1-s)+g_(i+1,j)*s)*(1-t)+(g_(i,j+1)*(1-s)+g_(i+1,j+1)*s)*t}}
// Loose stones packed together: height of the nearest one, and which one it is
function stones(seed,cell){const n=TX/cell,px=new Float32Array(n*n),py=new Float32Array(n*n);for(let i=0;i<n*n;i++){px[i]=.15+.7*rnd(i%n,floor(i/n),seed);py[i]=.15+.7*rnd(i%n,floor(i/n),seed+1)}
 return(x,y)=>{const a=x/cell,b=y/cell,I=floor(a),J=floor(b);let d1=9,d2=9,id=0;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const i=((I+p)%n+n)%n,j=((J+q)%n+n)%n,k=j*n+i,d=hypot(I+p+px[k]-a,J+q+py[k]-b);if(d<d1){d2=d1;d1=d;id=k}else if(d<d2)d2=d}return[min(1,(d2-d1)*1.7),rnd(id,3,seed+2),d1]}}
// f(x,y) gives [height 0..1, shade 0..1]: the shade picks a colour, the height gives the surface its slopes
function weave(pal,f,k=2,extra){const im=mk(TX,TX),nm=mk(TX,TX),c=im.getContext('2d'),n=nm.getContext('2d'),I=c.createImageData(TX,TX),J=n.createImageData(TX,TX),h=new Float32Array(TX*TX),C_=hexes(pal),L=C_.length;
 const ix=new Uint8Array(TX*TX);for(let y=0,o=0;y<TX;y++)for(let x=0;x<TX;x++,o++){const[a,b]=f(x,y);h[o]=a;ix[o]=clamp(floor(b*L),0,L-1)}
 const iA=(x,y)=>ix[((y+TX)%TX)*TX+(x+TX)%TX];for(let y=0,o=0;y<TX;y++)for(let x=0;x<TX;x++,o++){const v=ix[o],N=[iA(x-1,y),iA(x+1,y),iA(x,y-1),iA(x,y+1)];if(N.every(u=>u!==v)){const k=N.map(u=>N.filter(w=>w===u).length);ix[o]=N[k.indexOf(max(...k))]}const q=C_[ix[o]];I.data[o*4]=q[0];I.data[o*4+1]=q[1];I.data[o*4+2]=q[2];I.data[o*4+3]=255} // a lone pixel of another shade takes the shade round it: no specks
 const at_=(x,y)=>h[((y+TX)%TX)*TX+(x+TX)%TX];for(let y=0,o=0;y<TX;y++)for(let x=0;x<TX;x++,o++){J.data[o*4]=128+127*clamp((at_(x-1,y)-at_(x+1,y))*k,-.8,.8);J.data[o*4+1]=128+127*clamp((at_(x,y-1)-at_(x,y+1))*k,-.8,.8);J.data[o*4+3]=255}
 c.putImageData(I,0,0);n.putImageData(J,0,0);extra?.(c,n);return{im,nm}}

// Every floor and rock, made the first time a stage needs it
const texC={},tex=k=>texC[k]||(texC[k]=TEXTURES[k]());
const seams=(c,n,col,hi,step,w=TX)=>{for(let k=step-1;k<TX;k+=step){c.fillStyle=col;c.fillRect(0,k,TX,1);n.fillStyle=NRM(0,.45);n.fillRect(0,k-1,TX,1);n.fillStyle=NRM(0,-.45);n.fillRect(0,(k+1)%TX,TX,1);c.fillStyle=hi;c.fillRect(0,(k+1)%TX,TX,1)}
 for(let k=w-1;k<TX;k+=w){c.fillStyle=col;c.fillRect(k,0,1,TX);n.fillStyle=NRM(.45,0);n.fillRect(k-1,0,1,TX);n.fillStyle=NRM(-.45,0);n.fillRect((k+1)%TX,0,1,TX)}};
const TEXTURES={
 // ash over gravel, blown into drifts
 ash(){const a=grain(3,32),b=grain(5,8),s=stones(9,4);return weave(['#37382f','#403f37','#48473e','#514f45','#5b594e','#666356'],(x,y)=>{const d=a(x,y)*.75+b(x,y)*.25,[h,t]=s(x,y),g_=d<.47?h*.5:0;return[d*.9+g_*.3,d<.47?.14+t*.24+(h>.3?.06:-.06):.3+(d-.47)*1.05]},1.35)},
 // the bed under the rails
 ballast(){const s=stones(21,8),q=stones(27,4),b=grain(4,16);return weave(['#23241f','#33342d','#42423a','#504f46','#5f5d52'],(x,y)=>{const[h,t]=s(x,y),[u]=q(x,y);return[h*.8+u*.2,h<.22?.04:.2+t*.42+b(x,y)*.18]},1.7)},
 // cast concrete, stained and cracked
 slab(){const a=grain(11,32),b=grain(12,4),d=grain(14,16);return weave(['#44463f','#4c4e46','#52544b','#585a50','#5f6156'],(x,y)=>[b(x,y)*.12+a(x,y)*.1,a(x,y)*.55+b(x,y)*.22+d(x,y)*.18],1.4,(c,n)=>seams(c,n,'#2f312a','#63655a',32,32))},
 slag(){const s=stones(31,16),q=stones(33,8),b=grain(35,4);return weave(['#2a2a24','#3a3931','#4a483d','#59564a','#6a6657','#7d7867'],(x,y)=>{const[h,t]=s(x,y),[u,v]=q(x,y);return[h*.7+u*.25+b(x,y)*.12,h<.14?.04:.12+h*.28+t*.22+u*.14+(b(x,y)-.5)*.25+v*.06]},2.8)},
 // the halls: small tiles, some gone, some cracked
 tiles(){const a=grain(41,32),b=grain(42,4),d=grain(44,8);return weave(['#2c2520','#3f362e','#4a4037','#54493f','#5e5247','#695c4f'],(x,y)=>{const i=x>>3,j=y>>3,t=rnd(i,j,45),e=(x&7)===7||(y&7)===7,gone=t<.045+.12*max(0,a(x,y)-.62)*4;return gone?[b(x,y)*.25,.04+b(x,y)*.24]:e?[.32,.06]:[.6+(t-.5)*.1,.36+(rnd(i,j,46)-.5)*.2+a(x,y)*.34+(d(x,y)-.5)*.2]},1.5)},
 brick(){const a=grain(51,16),b=grain(52,4);return weave(['#2a231d','#40362d','#54473b','#655749','#756554','#857360'],(x,y)=>{const j=y>>4,X=(x+(j&1)*16)%TX,i=X>>5,e=(X&31)>30||(y&15)>14,t=rnd(i,j,53),m=min(X&31,31-(X&31),y&15,15-(y&15));return e?[.2,.04]:[.5+min(3,m)*.08+b(x,y)*.12,.26+t*.24+a(x,y)*.26+(b(x,y)-.5)*.22]},2.2)},
 dirt(){const a=grain(61,16),s=stones(63,4),b=grain(65,32);return weave(['#29211a','#352b23','#41352b','#4c3f33','#584a3c'],(x,y)=>{const[h,t]=s(x,y),v=a(x,y)*.5+b(x,y)*.5;return[v*.6+h*.25,v*.62+t*.2+h*.12]},2.2)},
 // the shaft: split rock underfoot, and the wall it was cut from
 cave(){const s=stones(71,16),q=stones(73,8),b=grain(75,8);return weave(['#1c1c1a','#282825','#33322f','#3d3c38','#484641'],(x,y)=>{const[h,t]=s(x,y),[u,v]=q(x,y);return[b(x,y)*.5+min(.3,h)*.8+u*.08,(h<.09?.04:.22)+t*.18+b(x,y)*.36+v*.06]},1.5)},
 deep(){const s=stones(81,32),q=stones(83,16),b=grain(85,4);return weave(['#151413','#232220','#32302d','#413e39','#524e47','#656056'],(x,y)=>{const[h,t]=s(x,y),[u,v]=q(x,y);return[h*.75+u*.3+b(x,y)*.12,h<.08||u<.07?.03:.1+h*.26+t*.2+u*.2+v*.08+(b(x,y)-.5)*.2]},3)},
 // what is growing down there: fibres pulled tight over something
 growth(){const a=grain(91,16),b=grain(92,32),d=grain(94,4);return weave(['#260e0e','#3a1615','#50201d','#692c27','#823b33','#9b5146'],(x,y)=>{const w=b(x,y)*26+a(x,y)*9,f=.5+.5*sin((x*.5+y*.9+w*2.2)*.42),v=.5+.5*sin((x-y*.4+w*3)*.16);return[f*.5+v*.5,f*.42+v*.3+a(x,y)*.2+(d(x,y)-.5)*.14]},1.6)},
 crust(){const s=stones(101,16),b=grain(103,8);return weave(['#ffcf7a','#f08a34','#b04420','#4a2018','#2a1714','#1d1413'],(x,y)=>{const[h,t]=s(x,y),v=h+(b(x,y)-.5)*.3;return[min(.5,v),v<.05?.02:v<.12?.2:v<.19?.38:v<.27?.52:.7+t*.28]},1.4)}};

// ---- colours: base, lit, dark, in between ----
const CK={rust:['#6b4632','#8a6045','#3a261b','#553727'],olive:['#5a5c45','#777a5c','#30332a','#484a38'],slate:['#535a5e','#737b7f','#2b3033','#424a4e'],steel:['#6d6f68','#90928a','#363833','#53554f'],dark:['#3e403b','#585a53','#1f201d','#2f312d'],cream:['#8a8471','#a8a28d','#4d493d','#6b6656'],
 iron:['#4a4843','#66645d','#252421','#383733'],blue:['#4a5963','#677883','#26303a','#3a474f'],mustard:['#7a683c','#98844e','#433820','#5d4f2e'],meat:['#6b2f2c','#944540','#331413','#4e211f'],bone:['#a39a84','#c2baa4','#5a5446','#7e7663'],wood:['#5f4e3b','#7b6750','#322920','#493c2e'],clay:['#77523f','#a27558','#3d291f','#5a3d2f'],sick:['#5d6b5c','#7d8c79','#30382f','#475246']};
// A bench to build things on. Every shape puts down its colours and its slopes together
function bench(w,h){const im=mk(w,h),nm=mk(w,h),c=im.getContext('2d'),n=nm.getContext('2d');n.fillStyle=FLAT_;n.fillRect(0,0,w,h);
 const P={im,nm,c,n,w,h,q(col,x,y,w,h=1,a,b){c.fillStyle=col;c.fillRect(x,y,w,h);if(a!==undefined){n.fillStyle=NRM(a,b);n.fillRect(x,y,w,h)}},
  // a block seen from above and in front: the lid, then the side that faces you
  slab(x,y,w,lid,face,k){P.q(INK,x,y,w,lid+face);P.q(k[0],x+1,y+1,w-2,lid-1,0,0);P.q(k[1],x+1,y+1,w-2,1,0,-.6);P.q(k[1],x+1,y+1,1,lid-1,-.6,0);P.q(k[3],x+w-2,y+1,1,lid-1,.6,0);if(face>0){P.q(k[1],x+1,y+lid,w-2,1,0,.45);P.q(k[2],x+1,y+lid+1,w-2,face-2,0,.8);P.q(k[3],x+1,y+lid+1,w-2,max(1,floor((face-2)*.4)),0,.75)}},
  // a pipe lying down, and one standing up
  tube(x,y,w,h,k,e=0){for(let j=0;j<h;j++){const u=(j+.5)/h*2-1;P.q(u<-.86||u>.9?INK:u<-.5?k[1]:u<.1?k[0]:u<.55?k[3]:k[2],x,y+j,w,1,0,u*.95)}if(e){P.q(INK,x,y+1,1,h-2);P.q(INK,x+w-1,y+1,1,h-2)}},
  stack(x,y,w,h,k){for(let i=0;i<w;i++){const u=(i+.5)/w*2-1;P.q(i===0||i===w-1?INK:u<-.45?k[1]:u<.15?k[0]:u<.6?k[3]:k[2],x+i,y,1,h,u*.95,0)}},
  drum(x,y,w,h,k){const r=max(2,round(w*.22));P.stack(x,y+r,w,h-r,k);for(let j=0;j<r*2;j++){const u=(j+.5)/r-1,a=round(w/2*sqrt(max(0,1-u*u)));P.q(INK,x+w/2-a,y+j,a*2,1);if(a>1)P.q(k[0],x+w/2-a+1,y+j,a*2-2,1,0,0)}P.q(k[1],x+w/2-floor(w*.3),y+1,floor(w*.6),1,0,-.5)},
  dots(col,x,y,w,step,y2){for(let i=0;i<w;i+=step){P.q(col,x+i,y,1,1,-.3,-.3);if(y2)P.q(col,x+i,y2,1,1,-.3,-.3)}},
  // rust that ran down from (x,y); same seed, same streak
  run(x,y,h,s=1){P.q('#5e3f2b',x,y,s+1,h);P.q('#7a4d30',x,y,s,ceil(h*.6))},
  wear(m,x,y,w,h,col='#2a2822'){for(let i=0;i<m;i++){const a=floor(rnd(i,w,m+x)*w),b=floor(rnd(i,h,m+y+7)*h);c.globalAlpha=.5;P.q(col,x+a,y+b,min(w-a,2+floor(rnd(i,3,m)*5)),1);c.globalAlpha=1}},
  haz(x,y,w,h){P.q('#1f1f1a',x,y,w,h);for(let i=0;i<w+h;i++)for(let j=0;j<h;j++)if((i%8)<4){const X=x+i-j;if(X>=x&&X<x+w)P.q('#93793d',X,y+j,1,1)}},
  // stencilled letters, worn
  word(s,x,y,col,a=.7){for(const ch of String(s)){const G=SLIM[ch];if(G)G.forEach((r,j)=>{for(let b=0;b<5;b++)if(r>>(4-b)&1&&rnd(x+b,y+j,5)>.14){c.globalAlpha=a;P.q(col,x+b,y+j,1,1)}});x+=6}c.globalAlpha=1}};return P}

// ---- the built things. w, h = tiles it covers, m = what it is made of, d = how it is painted ----
const nums3=v=>String(100+floor(rnd(v,4,8)*899));
const BUILT={
 boxcar:{w:5,h:2,m:STEEL,d(P,v){const k=CK[['rust','olive','slate'][v%3]];P.slab(0,0,80,19,11,k);for(let x=5;x<77;x+=6){P.q(k[1],x,2,1,16,-.5,0);P.q(k[2],x+1,2,1,16,.5,0)}P.q(CK.wood[0],2,8,76,3,0,0);P.q(CK.wood[1],2,8,76,1,0,-.4);for(let x=4;x<78;x+=9)P.q(CK.wood[2],x,8,1,3);
  for(let x=4;x<78;x+=8)P.q(k[2],x,21,1,8,.5,.6);P.q(INK,30,19,20,10);P.q(k[0],31,20,18,8,0,.8);P.q(k[1],31,20,18,1);P.q(k[2],39,20,1,8);P.q(k[2],45,23,2,2);P.word(nums3(v),7,20,'#b5ae98',.55);for(const x of[7,60]){P.q(INK,x,29,14,3);for(const i of[1,8]){P.q(CK.iron[1],x+i,30,4,1);P.q(CK.iron[0],x+i,31,4,1)}}P.run(24,20,7);P.run(56,2,14);P.run(70,20,8);P.wear(14,2,2,76,16)}},
 tankcar:{w:5,h:2,m:FUEL,d(P,v){const k=CK[v%2?'dark':'cream'];P.q(INK,2,26,76,5);P.q(CK.iron[0],3,27,74,2,0,.6);P.tube(1,1,78,26,k);P.q(INK,0,4,1,20);P.q(INK,79,4,1,20);for(const x of[6,38,72]){P.q(k[2],x,2,1,24);P.q(k[1],x+1,2,1,24)}P.q('#8c3b28',14,2,7,24);P.q('#a9563c',14,6,7,5);P.q('#5a2419',14,20,7,6);P.drum(44,3,12,11,k);P.q(CK.iron[1],29,1,1,25);P.q(CK.iron[1],33,1,1,25);for(let y=3;y<26;y+=3)P.q(CK.iron[1],30,y,3,1);
  P.word('07'+v%9,53,15,v%2?'#8d8773':'#39382f',.6);for(const x of[7,60]){P.q(INK,x,29,14,3);for(const i of[1,8])P.q(CK.iron[1],x+i,30,4,1)}P.run(26,12,11);P.run(66,9,15);P.run(48,13,9);P.wear(10,2,3,74,20)}},
 gondola:{w:5,h:2,m:STEEL,d(P,v){const k=CK[v%2?'slate':'rust'];P.slab(0,0,80,20,10,k);P.q('#1b1b17',3,3,74,16);for(let i=0;i<60;i++){const x=4+floor(rnd(i,v,3)*68),y=3+floor(rnd(i,v,4)*13),w=2+floor(rnd(i,v,5)*7),q=CK[['steel','rust','iron','dark'][i%4]];P.q(INK,x-1,y,min(w+2,77-x),3);P.q(q[0],x,y,min(w,76-x),2,rnd(i,v,6)-.5,rnd(i,v,7)-.6);P.q(q[1],x,y,min(w,76-x),1)}for(let x=6;x<78;x+=12){P.q(k[1],x,21,1,8,-.4,.6);P.q(k[2],x+1,21,1,8,.4,.6)}for(const x of[7,60]){P.q(INK,x,29,14,3);for(const i of[1,8])P.q(CK.iron[1],x+i,30,4,1)}P.run(20,20,9);P.run(47,20,7)}},
 loco:{w:6,h:2,m:STEEL,d(P,v){const k=CK.slate;P.slab(0,2,70,17,11,k);P.slab(68,0,28,18,12,k);P.q(INK,72,20,18,6);P.q('#8fa3a2',73,21,7,4,0,.7);P.q('#5b6a6b',82,21,7,4,0,.7);P.q('#b9c8c6',73,21,3,1);for(let x=6;x<60;x+=4){P.q(k[2],x,5,2,11);P.q(k[1],x+2,5,1,11,-.5,0)}for(let i=0;i<3;i++){P.q(INK,10+i*18,6,10,9);for(let r=0;r<4;r++)P.q(r%2?k[3]:k[2],11+i*18+r,7+r,8-r*2,7-r*2)}P.haz(0,23,8,5);P.q(k[1],2,21,64,1);P.word(nums3(v+5),24,21,'#b5ae98',.6);for(const x of[6,40,78]){P.q(INK,x,30,14,2);for(const i of[1,8])P.q(CK.iron[1],x+i,30,4,1)}P.run(16,20,8);P.run(62,3,14);P.wear(12,2,3,66,14)}},
 stackL:{w:3,h:3,m:STEEL,d(P,v){const C_=['blue','rust','olive','slate','mustard'],k=CK[C_[v%5]],q=CK[C_[(v+1+(v>>1)%3)%5]];P.slab(0,14,48,18,16,q);P.slab(0,0,48,16,16,k);for(let x=3;x<46;x+=3){P.q(k[1],x,2,1,13,-.55,0);P.q(k[3],x+1,2,1,13,.55,0);P.q(k[2],x,18,1,12,-.4,.7);P.q(k[3],x+1,18,1,12,.4,.7);P.q(q[2],x,34,1,12,-.4,.7);P.q(q[3],x+1,34,1,12,.4,.7)}P.q(INK,0,31,48,2);
  for(const b of[1,28,33,44])for(const a of[1,44])P.q(CK.steel[3],a,b,3,3,0,0);P.q(k[0],14,20,20,7,0,.8);P.word(nums3(v+9),16,20,'#c0b9a2',.6);P.q(q[0],6,36,14,7,0,.8);P.word(nums3(v+4),7,36,'#c0b9a2',.5);P.run(8,17,11);P.run(39,33,10);P.run(27,33,7);P.wear(10,2,2,44,13)}},
 crateL:{w:3,h:2,m:STEEL,d(P,v){const k=CK[['blue','rust','olive','slate','mustard'][v%5]];P.slab(0,0,48,18,14,k);for(let x=3;x<46;x+=3){P.q(k[1],x,2,1,15,-.55,0);P.q(k[3],x+1,2,1,15,.55,0);P.q(k[2],x,20,1,10,-.4,.7);P.q(k[3],x+1,20,1,10,.4,.7)}for(const[a,b]of[[1,1],[44,1],[1,28],[44,28]])P.q(CK.steel[3],a,b,3,3,0,0);P.q(k[0],14,21,20,7,0,.8);P.word(nums3(v+9),16,21,'#c0b9a2',.6);P.run(8,19,9);P.run(38,19,11);P.wear(10,2,2,44,15)}},
 crateS:{w:2,h:2,m:STEEL,d(P,v){const k=CK[['olive','blue','rust','slate'][v%4]];P.slab(0,2,32,16,14,k);for(let x=3;x<30;x+=3){P.q(k[1],x,4,1,13,-.55,0);P.q(k[3],x+1,4,1,13,.55,0)}P.q(INK,15,20,1,11);for(const x of[5,10,21,26]){P.q(CK.steel[1],x,20,1,10);P.q(CK.steel[0],x-1,24,2,2)}P.run(7,20,9);P.wear(6,2,4,28,12)}},
 sleepers:{w:2,h:1,m:STUFF,d(P,v){for(let r=0;r<3;r++)for(let i=0;i<2;i++){const y=r*4+1;P.q(INK,0,y,32,5)}for(let r=0;r<3;r++){const y=r*4+1,o=r%2*2;P.q(CK.wood[0],1+o,y+1,28,2,0,-.2);P.q(CK.wood[1],1+o,y+1,28,1,0,-.5);P.q(CK.wood[2],1+o,y+3,28,1,0,.7);P.q(CK.iron[1],6+o,y+1,2,1);P.q(CK.iron[1],22+o,y+1,2,1)}P.q(CK.wood[2],2,13,27,2,0,.7);P.q(INK,2,15,27,1)}},
 spool:{w:2,h:2,m:STUFF,d(P,v){P.drum(3,3,26,27,CK.wood);for(let y=17;y<27;y+=2){P.q(CK.dark[0],5,y,22,1,0,.8);P.q(CK.dark[2],5,y+1,22,1,0,.8)}P.q(INK,4,15,24,1);P.q(CK.wood[1],5,27,22,1,0,.4);P.q(INK,13,8,6,4);P.q('#0d0e0a',14,9,4,2);for(let a=0;a<6;a++)P.q(CK.wood[2],16+round(cos(a)*9),9+round(sin(a)*4),2,1)}},
 cases:{w:1,h:1,m:STUFF,d(P,v){const k=[CK.wood,CK.clay,CK.slate,CK.olive],a=k[v%4],b=k[(v+1)%4];P.slab(1,2,9,5,7,a);P.q(CK.bone[0],4,1,3,1);P.q(CK.bone[2],2,9,7,1);P.slab(8,6,7,4,6,b);P.q(CK.bone[0],10,5,3,1);if(v%3===0){P.slab(3,10,7,2,4,k[(v+2)%4])}}},
 seats:{w:2,h:1,m:STUFF,d(P,v){P.slab(0,2,32,3,3,CK.steel);P.slab(0,8,32,4,3,CK.steel);for(let x=7;x<32;x+=8){P.q(INK,x,2,1,11)}for(const x of[3,27]){P.q(INK,x,14,2,2)}P.run(12,9,4)}},
 buffer:{w:1,h:2,m:STEEL,d(P,v){P.slab(3,2,11,20,8,CK.iron);P.haz(4,4,8,7);P.haz(4,14,8,6);P.q(INK,0,7,3,6);P.q(INK,0,17,3,6);P.q(CK.steel[1],0,8,3,3,-.6,0);P.q(CK.steel[1],0,18,3,3,-.6,0)}},
 lever:{w:1,h:1,m:STUFF,d(P,v){P.q(INK,3,9,10,6);P.q(CK.iron[0],4,10,8,3,0,0);P.q(CK.iron[2],4,13,8,1,0,.8);P.q(INK,7,1,4,10);P.q(CK.steel[1],8,2,2,8,-.4,0);P.q('#a9402b',7,1,4,3,0,-.3)}},
 mast:{w:1,h:1,m:STEEL,d(P,v){P.slab(2,4,12,6,5,CK.steel);P.q(INK,5,4,6,6);P.q(CK.iron[1],6,5,4,4,0,0);P.dots(CK.steel[1],3,5,11,9,8)}},
 pylon:{w:2,h:2,m:STEEL,d(P,v){for(const[x,y]of[[0,2],[22,2],[0,18],[22,18]]){P.slab(x,y,10,6,5,CK.steel);P.q(INK,x+3,y+1,4,4);P.q(CK.iron[1],x+4,y+2,2,2)}P.q(CK.iron[2],8,6,16,2);P.q(CK.iron[2],8,22,16,2);P.q(CK.iron[2],4,10,2,10);P.q(CK.iron[2],26,10,2,10)}},
 // generator halls
 turbine:{w:8,h:3,m:STEEL,d(P,v){const k=CK.steel,j=CK.sick;P.slab(0,34,128,6,8,CK.iron);P.haz(1,41,126,2);P.tube(6,3,30,36,j,1);P.tube(36,0,34,42,k,1);P.tube(70,5,30,32,j,1);P.tube(100,9,26,24,CK.clay,1);for(const[x,y,h]of[[34,0,42],[68,0,42],[98,5,33],[4,5,31]]){P.tube(x,y,4,h,CK.dark);P.dots(k[1],x+1,y+4,2,3);for(let q=y+4;q<y+h-3;q+=5)P.q(k[1],x+1,q,1,1)}for(let x=41;x<66;x+=5){P.q(k[2],x,3,1,34);P.q(k[1],x+1,3,1,30)}for(let x=103;x<124;x+=3){P.q(CK.clay[2],x,10,1,22);P.q(CK.clay[1],x+1,10,1,18)}
   P.q(INK,13,14,14,9);P.q('#13140f',14,15,12,7);P.q('#b98a43',15,17,3+v%6,1);P.q('#59674f',15,19,6,1);P.word('T'+(1+v%8),78,14,'#c7bfa8',.6);P.q(INK,48,0,10,5);P.q(CK.clay[0],49,0,8,4,0,-.4);P.run(44,30,10,2);P.run(76,28,8);P.run(20,29,9);P.wear(20,8,6,112,28)}},
 trafo:{w:2,h:2,m:COIL,d(P,v){const k=CK.sick;P.slab(1,8,30,10,13,k);for(let x=4;x<29;x+=3){P.q(k[2],x,20,1,10,-.5,.6);P.q(k[1],x+1,20,1,10,.5,.6)}for(const x of[5,13,21]){P.q(INK,x,0,6,13);for(let y=1;y<12;y+=2){P.q(CK.clay[1],x+1,y,4,1,0,-.4);P.q(CK.clay[2],x+(y%4===1?0:1),y+1,y%4===1?6:4,1,0,.5)}P.q(CK.steel[1],x+2,0,2,1)}P.q('#c9a23b',14,22,5,5,0,.7);P.q(INK,16,23,1,3);P.run(8,19,8)}},
 desk:{w:3,h:1,m:MACH,d(P,v){const k=CK.cream;P.slab(0,2,48,7,7,k);for(let i=0;i<3;i++){const x=3+i*15;P.q(INK,x,1,12,6);const on=rnd(v,i,3);P.q(on<.4?'#22301f':'#161813',x+1,2,10,4,0,.3);if(on<.4){P.q(on<.2?'#8fa88a':'#b98a43',x+2,3,3+floor(on*16),1);P.q('#59674f',x+2,5,5,1)}}for(let x=3;x<46;x+=3){P.q([CK.iron[2],'#7d4a2b','#5f6f5a','#8a8a78'][floor(rnd(x,v,2)*4)],x,8,2,1)}P.run(30,9,5)}},
 cabinet:{w:2,h:1,m:MACH,d(P,v){const k=CK[['sick','cream','slate'][v%3]];P.slab(0,0,32,5,11,k);for(let i=0;i<2;i++){const x=2+i*15;P.q(k[2],x+13,6,1,9);P.q(INK,x+2,7,8,3);P.q(rnd(v,i,6)<.5?'#8f3a26':'#5d7a58',x+3,8,2,1);P.q('#7f7b69',x+6,8,3,1);for(let y=11;y<15;y+=2)P.q(INK,x+2,y,8,1)}P.run(12,6,8)}},
 pump:{w:2,h:2,m:STEEL,d(P,v){P.slab(0,20,32,5,6,CK.iron);P.drum(1,2,17,24,CK.blue);P.tube(17,9,14,12,CK.clay,1);for(let x=19;x<30;x+=2)P.q(CK.clay[2],x,10,1,9);P.q(INK,6,6,7,4);P.q(CK.steel[1],8,7,3,1);P.run(5,16,8);P.run(24,19,6)}},
 beam:{w:4,h:1,m:STEEL,d(P,v){const k=CK.rust;P.q(INK,0,3,64,12);P.q(k[0],1,4,62,3,0,-.3);P.q(k[1],1,4,62,1,0,-.6);P.q(k[2],1,7,62,4,0,.2);P.q(k[3],1,11,62,3,0,.7);for(let x=6;x<62;x+=9)P.q(INK,x,8,4,2);P.dots(k[1],3,12,58,5);P.wear(6,2,4,58,8)}},
 duct:{w:3,h:1,m:PIPE,d(P,v){P.tube(0,1,48,14,CK.clay);for(const x of[0,22,44]){P.tube(x,0,4,16,CK.steel);P.q(CK.steel[1],x+1,3,1,1);P.q(CK.steel[1],x+1,10,1,1)}P.run(12,8,5,2);P.run(34,7,6)}},
 // the shaft
 drill:{w:5,h:3,m:STEEL,d(P,v){const k=CK.mustard;P.slab(26,12,54,20,14,k);P.tube(18,8,14,34,CK.steel,1);for(let i=0;i<18;i++){const h=40-i*1.7;P.q(INK,17-i,24-h/2,1,h);P.q(i%5<2?CK.steel[1]:i%5<4?CK.steel[0]:CK.steel[2],17-i,25-h/2,1,h-2,-.75,0);for(let y=24-h/2+2+(i%4);y<24+h/2-3;y+=7)P.q(CK.bone[0],17-i,y,1,3,-.5,-.4)}P.q(INK,44,8,20,14);P.q(k[0],45,9,18,8,0,0);P.q('#7f9392',46,17,16,4,0,.7);P.q('#b9c8c6',46,17,5,1);P.haz(66,34,12,8);for(let x=30;x<78;x+=11){P.q(INK,x,44,9,4);P.q(CK.iron[1],x+1,45,7,1)}P.tube(56,3,20,8,CK.dark,1);P.run(70,14,12);P.run(40,32,10);P.wear(14,28,14,50,18)}},
 cart:{w:2,h:1,m:STEEL,d(P,v){const k=CK.iron;P.slab(1,0,30,9,5,k);P.q('#141411',3,2,26,6);for(let i=0;i<12;i++){const x=4+floor(rnd(i,v,3)*20);P.q(CK[i%3?'dark':v%2?'meat':'rust'][i%2],x,2+floor(rnd(i,v,4)*4),4,2,rnd(i,v,6)-.5,-.4)}for(const x of[5,22]){P.q(INK,x-1,13,6,3);P.q(CK.steel[1],x+1,14,2,1)}P.run(13,9,4)}},
 crusher:{w:3,h:2,m:STEEL,d(P,v){const k=CK.iron;P.slab(0,0,48,20,12,k);P.q('#0f100d',4,3,40,14);for(let r=0;r<2;r++)for(let x=4;x<44;x+=5){P.q(CK.steel[0],x+(r?2:0),5+r*6,3,4,-.3,-.4);P.q(CK.steel[1],x+(r?2:0),5+r*6,3,1)}P.haz(1,21,46,3);P.run(9,24,7);P.run(33,24,7);P.q('#6b2f2c',14,15,7,2);P.q('#6b2f2c',16,17,2,6)}},
 bunk:{w:2,h:1,m:STUFF,d(P,v){P.slab(0,2,32,8,5,CK.iron);P.q(CK.bone[2],2,3,28,6,0,-.1);P.q(CK.bone[3],2,3,20+v%7,6,0,-.2);P.q(CK.bone[0],25,3,5,6,0,-.3);P.q(CK.wood[2],2,5+v%3,14,1);P.q(INK,1,14,2,2);P.q(INK,29,14,2,2)}},
 locker:{w:2,h:1,m:STUFF,d(P,v){const k=CK[v%2?'sick':'slate'];P.slab(0,0,32,4,12,k);for(let i=0;i<4;i++){const x=1+i*8,o=rnd(v,i,3)<.22;if(o){P.q('#121310',x,5,6,10);P.q(CK.bone[2],x+2,8,2,6)}else{P.q(k[3],x,5,6,10,0,.8);P.q(k[2],x+1,7,4,1);P.q(k[2],x+1,9,4,1);P.q(CK.bone[1],x+1,11,3,1)}P.q(INK,x+7,5,1,10)}}},
 rib_:{w:1,h:1,m:CONC,d(P,v){P.slab(1,0,14,8,8,CK.iron);P.q(CK.rust[0],3,2,10,3,0,0);P.dots(CK.steel[1],3,10,10,3,13);P.run(4,9,5)}},
 pod:{w:1,h:1,m:MEAT,d(P,v){P.drum(1,1,14,15,CK.meat);P.q(CK.meat[1],4,7,2,7,-.6,.3);P.q('#d8794a',6,4,4,3,0,-.2);P.q('#f0b070',7,4,2,1);P.q(CK.meat[2],3,12,10,1);P.q('#b9564b',11,9,1,5)}},
 pods:{w:2,h:2,m:MEAT,d(P,v){P.drum(2,3,28,28,CK.meat);for(let i=0;i<5;i++){const x=6+i*4+(i%2),y=12+(i*7)%9;P.q(CK.meat[2],x,y,1,12);P.q('#8d3f38',x+1,y,1,10,-.5,.3)}P.q('#e08a52',10,7,11,6,0,-.2);P.q('#f7c384',12,8,6,2);P.q('#a5493c',9,9,1,3);P.q(CK.bone[3],4,22,3,5,-.4,.4);P.q(CK.bone[3],25,20,3,6,.4,.4)}}};
// pictures that lie flat on the floor: nothing stops on them
const MATS={
 word:{w:3,h:2,d(P,v,s){const t=String(s.t||'03');[...t].forEach((ch,i)=>{const G=FAT[ch]||SLIM[ch];if(!G)return;const w=FAT[ch]?7:5;G.forEach((r,j)=>{for(let b=0;b<w;b++)if(r>>(w-1-b)&1&&rnd(b+i*9,j,v)>.12){P.c.globalAlpha=.42;P.q('#b7b09a',4+i*20+b*2.5|0,6+j*3,3,3);P.c.globalAlpha=1}})})}},
 boots:{w:3,h:1,d(P,v){for(let i=0;i<7;i++){if(rnd(i,v,3)<.12)continue;const x=2+i*6.4|0,y=6+(rnd(i,v,4)<.2?1:0);for(const a of[0,3]){P.q(INK,x+a-0,y,2,5);P.q(CK[['wood','dark','iron'][i%3]][1],x+a,y,2,3,0,-.2)}}}},
 drain:{w:1,h:1,d(P,v){P.q(INK,2,3,12,10);for(let x=3;x<13;x+=2)P.q('#5b5c53',x,4,1,8,-.4,0);P.q('#6d6e64',2,3,12,1)}},
 oil:{w:2,h:2,d(P,v){for(let j=0;j<32;j++)for(let i=0;i<32;i++){const a=atan2(j-16,i-16),r=hypot(i-16,(j-16)*1.4),R=11+3*sin(a*3+v)+2*sin(a*5+v*2);if(r<R){P.c.globalAlpha=.6;P.q('#12130f',i,j,1,1);P.c.globalAlpha=1}else if(r<R+1&&(i+j)%3===0){P.c.globalAlpha=.3;P.q('#12130f',i,j,1,1);P.c.globalAlpha=1}}}},
 tally:{w:2,h:1,d(P,v){P.c.globalAlpha=.55;for(let g_=0;g_<3;g_++)for(let i=0;i<4;i++)P.q('#c9c3ae',2+g_*10+i*2,4+(i%2),1,7);for(let g_=0;g_<2+v%2;g_++)for(let i=0;i<8;i++)P.q('#c9c3ae',1+g_*10+i,10-(i*.8|0),1,1);P.c.globalAlpha=1}},
 plates:{w:2,h:3,d(P,v){for(let j=0;j<3;j++){P.q(INK,0,j*16,32,16);P.q(CK.steel[3],1,j*16+1,30,14,0,0);P.q(CK.steel[0],1,j*16+1,30,1,0,-.4);for(let x=3;x<30;x+=5)for(let y=3;y<14;y+=4)P.q(CK.steel[0],x+(y%8?2:0),j*16+y,2,1)}}},
 ring:{w:12,h:12,d(P,v){const C_=96;for(let y=0;y<192;y++)for(let x=0;x<192;x++){const d=hypot(x-C_,y-C_);if(d>92&&d<95||d>84&&d<85.4){P.c.globalAlpha=.7;P.q('#1b1c17',x,y,1,1);P.c.globalAlpha=1}else if(d>=85&&d<=92&&(floor(atan2(y-C_,x-C_)/PI*24)&1)){P.c.globalAlpha=.4;P.q('#93793d',x,y,1,1);P.c.globalAlpha=1}else if(d<26&&d>24||d<9){P.c.globalAlpha=.6;P.q('#1b1c17',x,y,1,1);P.c.globalAlpha=1}}}}};

// Which built thing stands on a tile. The list itself is part of the save, this look-up is made again when a stage starts
let builtAt=new Int16Array(W*H),matAt=new Map;
function mapBuilt(){builtAt.fill(0);matAt=new Map;(S.st||[]).forEach((s,i)=>{const b=BUILT[s.k]||MATS[s.k];for(let y=0;y<b.h;y++)for(let x=0;x<b.w;x++){const n=(s.y+y)*W+s.x+x;if(BUILT[s.k])builtAt[n]=i+1;else{const l=matAt.get(n);l?l.push(i):matAt.set(n,[i])}}})}
const artC={};
function artOf(s){const id=s.k+'.'+(s.v||0)+(s.t||'');let a=artC[id];if(!a){const b=BUILT[s.k]||MATS[s.k];a=bench(b.w*T,b.h*T);b.d(a,s.v||0,s);unspeck(a.c,0,0,a.w,a.h);artC[id]=a}return a}
const builtOn=(x,y)=>S.st&&x>=0&&y>=0&&x<W&&y<H&&builtAt[y*W+x]?S.st[builtAt[y*W+x]-1]:null;
// one tile's worth of a built thing. Where the tile beside it has been knocked out, the metal is torn open
function builtTile(c,n,s,x,y,X,Y){const A=artOf(s),b=BUILT[s.k],i=x-s.x,j=y-s.y;c.drawImage(A.im,i*T,j*T,T,T,X,Y,T,T);n.drawImage(A.nm,i*T,j*T,T,T,X,Y,T,T);
 const wet=b.m===MEAT,k=wet?CK.meat:CK.iron,gone=(a,q)=>a>=0&&q>=0&&a<b.w&&q<b.h&&!solid(s.x+a,s.y+q);
 for(const[a,q]of[[-1,0],[1,0],[0,-1],[0,1]])if(gone(i+a,j+q))for(let u=0;u<16;u++){const d=1+floor(rnd(x*16+u*(a?0:1),y*16+u*(a?1:0),77)*5);for(let r=0;r<=d;r++){const px=a?a<0?r:15-r:u,py=a?u:q<0?r:15-r;c.fillStyle=r<d-1?wet?'#2a0f0e':'#0f100c':r<d?k[u%3?2:3]:k[u%4?1:0];c.fillRect(X+px,Y+py,1,1);n.fillStyle=NRM(a*.6,q*.6);n.fillRect(X+px,Y+py,1,1)}}}

// ---- one tile of the map ----
// Floors, by number: 1 room, 2 passage, 3 boss arena, 4 open ground, 5 6 7 the three rows of a railway track, 8 platform, 9 water, 10 grating over the drop, 11 bare rock, 12 lava, 13 to 16 conveyor belt running right, left, down, up, 17 growth, 18 dirt
const FL={ROOM:1,HALL:2,ARENA:3,OPEN:4,RAIL:5,EDGE:8,WATER:9,GRID:10,CAVE:11,LAVA:12,BELT:13,GROW:17,DIRT:18},LOOKS={yards:{room:'slab',open:'ash',rock:'slag',wild:1},halls:{room:'tiles',open:'dirt',rock:'brick'},shaft:{room:'slab',open:'cave',rock:'deep',wild:1,dug:'CAVE'}};
const flAt=(x,y)=>x<0||y<0||x>=W||y>=H?0:S.fl[y*W+x];
const TILES={}; // floors that bring their own drawing, by number (floorKind in kit.js)
function floorTile(c,n,x,y,X,Y,f){const Z=ZONES[S.zone],K_=LOOKS[S.zone],put=(k,a=1)=>{const t=tex(k),u=x*T%TX,w=y*T%TX;c.globalAlpha=a;c.drawImage(t.im,u,w,T,T,X,Y,T,T);c.globalAlpha=1;n.drawImage(t.nm,u,w,T,T,X,Y,T,T)},q=(col,a,b,w,h,p,r)=>{c.fillStyle=col;c.fillRect(X+a,Y+b,w,h);if(p!==undefined){n.fillStyle=NRM(p,r);n.fillRect(X+a,Y+b,w,h)}},same=(i,j)=>flAt(x+i,y+j)===f;
 if(TILES[f])TILES[f](c,n,x,y,X,Y,f,put,q);else if(!f||f===FL.OPEN)put(K_.open);else if(f===FL.CAVE)put('cave');else if(f===FL.DIRT)put('dirt');else if(f>=FL.ROAD)cityFloor(c,n,x,y,X,Y,f,put,q);
 else if(f===FL.HALL){q(Z.floor[0],0,0,16,16,0,0);q(Z.joint,0,15,16,1);q(Z.joint,15,0,1,16);for(let k=0;k<3;k++){q(Z.joint,3+k*4,4,2,1,0,.5);q(Z.joint,5+k*4,10,2,1,0,.5);q(Z.hi,3+k*4,5,2,1,0,-.5)}}
 else if(f>=5&&f<=7){put('ballast');const top=f===5?6:0,bot=f===7?10:16;for(const a of[5]){q('#1f1d18',a,top,7,bot-top);q('#4f4436',a+1,top,5,bot-top,0,0);q('#645743',a+1,top,1,bot-top,-.5,0);q('#352d23',a+5,top,1,bot-top,.5,0);if(rnd(x,y-f,9)<.4)q('#2b251d',a+3,top+2,1,bot-top-4)}
  const r=f===5?11:f===7?3:-1;const on=S.train&&y-f+6===S.train.r;if(r>=0){q('#1a1a16',0,r-1,16,5);q(on?'#c3c6bb':'#8b8d84',0,r,16,1,0,-.7);q(on?'#8f928a':'#6c6f67',0,r+1,16,1,0,0);q(on?'#5d6059':'#4b3527',0,r+2,16,1,0,.7);q('#45463e',7,r-1,3,1);q('#45463e',7,r+3,3,1)}if(on&&f!==6&&x%2){q('#8c7a45',2,f===5?1:13,9,2,0,0)}{const a=on?max(3-x+(S.train.a??0),x-(S.train.b??60)+4):0;if(a>0){c.globalAlpha=min(.95,a*.3);q('#070705',0,0,16,16);c.globalAlpha=1}}}
 else if(f===FL.EDGE){put('slab');if(!same(0,1)){q('#8c7a45',0,9,16,3,0,0);q('#1f1f1a',0,12,16,4,0,.8);q('#5f6156',0,12,16,1,0,.5);for(let k=1;k<16;k+=5)q('#2f2f28',k,9,1,3)}if(!same(0,-1)){q('#8c7a45',0,3,16,3,0,0);q('#63655a',0,0,16,1,0,-.6);for(let k=1;k<16;k+=5)q('#2f2f28',k,3,1,3)}}
 else if(f===FL.WATER){q('#1b2324',0,0,16,16,0,0);const w=tex('ash');c.globalAlpha=.16;c.drawImage(w.im,y*T%TX,x*T%TX,T,T,X,Y,T,T);c.globalAlpha=1;for(let k=0;k<3;k++){const a=floor(rnd(x,y,k+80)*12),b=floor(rnd(x,y,k+84)*15);q('#2b3839',a,b,4,1,0,-.35)}if(!same(0,-1)){q('#0d1211',0,0,16,4,0,.7);q('#3b3f38',0,0,16,1)}if(!same(-1,0)){q('#11181a',0,0,2,16)}if(!same(1,0))q('#2f3a39',15,0,1,16);if(!same(0,1))q('#374342',0,15,16,1)}
 else if(f===FL.GRID){q('#0b0c0a',0,0,16,16,0,0);for(let k=0;k<16;k+=4){q(Z.floor[2],k,0,1,16,-.5,0);q(Z.floor[0],0,k,16,1,0,-.5)}if(x%2){q(Z.hi,15,0,1,16,-.4,0);q(Z.joint,14,0,1,16)}if(y%2){q(Z.hi,0,15,16,1,0,-.4);q(Z.joint,0,14,16,1)}if(rnd(x,y,31)<.06){q('#0b0c0a',4,4,7,6);q(Z.accent,3,4,1,5);q(Z.floor[1],10,9,3,1)}}
 else if(f===FL.LAVA){put('crust');for(const[i,j,a,b,w,h]of[[-1,0,0,0,3,16],[1,0,13,0,3,16],[0,-1,0,0,16,4],[0,1,0,14,16,2]])if(!same(i,j)&&flAt(x+i,y+j)!==0){q('#171310',a,b,w,h,-i*.6,-j*.6);for(let u=0;u<16;u+=2){const d=rnd(x*16+u,y*16+i*3+j,88)*3|0;i?q('#241b16',i<0?w:a-d,u,d,2):q('#241b16',u,j<0?h:b-d,2,d)}}}
 else if(f>=13&&f<=16){const v=f>14;q('#22221e',0,0,16,16,0,0);const e=(i,j)=>{const g_=flAt(x+i,y+j);return g_<13||g_>16};if(!v){if(e(0,-1)){q('#14140f',0,0,16,4);q('#6d6f68',0,1,16,2,0,-.5)}if(e(0,1)){q('#14140f',0,12,16,4);q('#6d6f68',0,13,16,1,0,-.4);q('#3a3c36',0,14,16,2,0,.8)}}else{if(e(-1,0)){q('#14140f',0,0,3,16);q('#6d6f68',0,0,2,16,-.5,0)}if(e(1,0)){q('#14140f',13,0,3,16);q('#53554f',14,0,2,16,.5,0)}}}
 else if(f===FL.GROW){put(K_.open);const t=tex('growth'),u0=x*T%TX,w0=y*T%TX;for(let j=0;j<16;j+=2)for(let i=0;i<16;i+=2){const e=min(same(-1,0)?9:i,same(1,0)?9:15-i,same(0,-1)?9:j,same(0,1)?9:15-j);if(e<rnd(x*8+(i>>1),y*8+(j>>1),93)*7)continue;c.drawImage(t.im,u0+i,w0+j,2,2,X+i,Y+j,2,2);n.drawImage(t.nm,u0+i,w0+j,2,2,X+i,Y+j,2,2)}}
 else{put(K_.room);if(f===FL.ARENA){const e=min(x-AR.x-2,AR.x+AR.w-3-x,y-AR.y-2,AR.y+AR.h-3-y);if(e===1)for(let k=0;k<16;k+=8){c.globalAlpha=.55;q(Z.accent,k,6,4,3);c.globalAlpha=1}}}}
// what lies about on a floor: grit, cracks, weeds, stains
function litterTile(c,n,x,y,X,Y,f){const Z=ZONES[S.zone],q=(col,a,b,w,h)=>{c.fillStyle=col;c.fillRect(X+a,Y+b,w,h)},wet=f===FL.WATER||f===FL.LAVA||f===FL.GRID||f>=13&&f<=16,rail=f>=5&&f<=7;if(wet||Z.clean&&(f===1||f===3||f===8))return; // clean = polished floors: no stains or grit indoors
 const s=rnd(x>>1,y>>1,21);if(f===1||f===3||f===8){c.globalAlpha=.24;if(s<.2)q(LINE_,0,0,16,16);else if(s<.34)q('#5b4630',rnd(x,y,22)*6,2,10,12);c.globalAlpha=1}
 if(rnd(x,y,23)<(S.zone===TOWN?rail?.05:.012:rail?.05:f===4||f===11?.08:f===19||f===20?.015:.05)){let a0=-9,b0=-9;for(let k=0;k<2;k++){const a=1+floor(rnd(x,y,k+30)*10),b=2+floor(rnd(x,y,k+40)*9),w=3+floor(rnd(x,y,k+50)*2),h=2+floor(rnd(x,y,k+55)*2);if(abs(a-a0)<7&&abs(b-b0)<5)continue;a0=a;b0=b;q(LINE_,a,b+1,w+1,h);q(Z.rock[0],a,b,w,h);q(Z.rock[1],a,b,w-1,1);q(Z.rock[2],a+1,b+h-1,w-1,1);n.fillStyle=NRM(0,-.5);n.fillRect(X+a,Y+b,w,1);n.fillStyle=NRM(0,.55);n.fillRect(X+a,Y+b+h-1,w,1)}}
 if((f===1||f===3||f===8)&&rnd(x,y,24)<(S.zone===TOWN?.03:.05)){let a=1,b=4+floor(rnd(x,y,27)*7);const d_=rnd(x,y,28)<.5?-.5:.5;b=d_<0?11:3;let sl=0;for(let k=0;k<14;k++){if(k%3===0)sl=d_+[-.5,0,.5][floor(rnd(x,k,y)*3)];const B=round(b);c.fillStyle=LINE_;c.fillRect(X+a,Y+B,1,1);c.fillStyle=Z.hi;c.globalAlpha=.5;c.fillRect(X+a,Y+B+1,1,1);c.globalAlpha=1;a++;b=clamp(b+sl,1,13)}}
 if(rnd(x,y,25)<(f===4?.05:f===1?.02:0)){const L_=S.zone==='yards'?['#8a8259','#6d6547','#4a452f']:['#76745a','#5c5a44','#3d3c2e'],o=floor(rnd(x,y,26)*5);q(L_[2],3+o,13,9,1);for(const[dx,dy,s]of[[-4,-4,0],[-2,-7,0],[-1,-9,0],[1,-8,1],[2,-6,1],[4,-4,1]]){const N=max(abs(dx),abs(dy));for(let t=0;t<N;t++)q(L_[s],7+o+round(dx*t/N),12-round(-dy*t/N),1,1)}}}
// Solid rock. Out in the open its corners are knocked off and stones have rolled down in front of it
function rockTile(c,n,x,y,X,Y,m,L,U,B,R){const Z=ZONES[S.zone],K_=LOOKS[S.zone],t=tex(K_.rock),u=x*T%TX,w=y*T%TX,q=(col,a,b,w,h,p,r)=>{c.fillStyle=col;c.fillRect(X+a,Y+b,w,h);if(p!==undefined){n.fillStyle=NRM(p,r);n.fillRect(X+a,Y+b,w,h)}};
 const cut=(i,j)=>{if(!K_.wild)return false;const a=min(i,15-i),b=min(j,15-j),l=i<8,up=j<8;return(l?!L:!R)&&(up?!U:!B)&&a+b<3+rnd(x*2+l,y*2+up,17)*4||(!U&&j<rnd(x*16+i>>1,y,18)*2.4)||(!L&&i<rnd(x,y*16+j>>1,19)*2.4)||(!R&&15-i<rnd(x,y*16+j>>1,20)*2.4)};
 if(!K_.wild||L&&U&&B&&R){c.drawImage(t.im,u,w,T,T,X,Y,T,T);n.drawImage(t.nm,u,w,T,T,X,Y,T,T)}
 else for(let j=0;j<16;j++)for(let i=0;i<16;i++)if(!cut(i,j)){c.drawImage(t.im,u+i,w+j,1,1,X+i,Y+j,1,1);n.drawImage(t.nm,u+i,w+j,1,1,X+i,Y+j,1,1)}
 if(!U)for(let i=0;i<16;i++)if(!cut(i,2))q(Z.rock[1],i,2,1,1,0,-.6);
 if(!B){const h0=K_.wild?6:8;for(let i=0;i<16;i++){const h=h0+(K_.wild?rnd(x*16+i>>1,y,27)*3|0:0);for(let j=h;j<16;j++)if(!cut(i,j)){c.globalAlpha=j===h?0:.42+.02*(j-h);q('#0b0b09',i,j,1,1);c.globalAlpha=1;n.fillStyle=NRM(0,.75);n.fillRect(X+i,Y+j,1,1)}if(!cut(i,h))q(Z.rock[1],i,h,1,1,0,.35)}q(INK,K_.wild?2:0,15,K_.wild?12:16,1)}
 if(!K_.wild){if(!L)q(Z.rock[1],0,0,1,16,-.6,0);if(!R)q(Z.rock[2],15,0,1,16,.6,0)}
 if(m===VEIN)for(let i=0;i<4;i++){const a=1+floor(rnd(x,y,i+40)*11),b=1+floor(rnd(x,y,i+50)*8);q(INK,a-1,b-1,6,4);q(S.zone==='shaft'?'#f0a24e':'#a9a898',a,b,4,1,-.3,-.4);q(S.zone==='shaft'?'#c8622c':Z.accent,a,b+1,3,1);q('#5c5d52',a+3,b+1,1,1)}}
// a wire fence, or a wall of glass: you see right through both
function screenTile(c,n,x,y,X,Y,m){const q=(col,a,b,w,h,p,r)=>{c.fillStyle=col;c.fillRect(X+a,Y+b,w,h);if(p!==undefined){n.fillStyle=NRM(p,r);n.fillRect(X+a,Y+b,w,h)}},wide=at(x-1,y)===m||at(x+1,y)===m||at(x,y-1)!==m&&at(x,y+1)!==m,post=(wide?x:y)%2===0;
 c.globalAlpha=.35;q(INK,0,13,16,3);c.globalAlpha=1;
 if(m===FENCE){if(wide){for(let j=1;j<13;j++)for(let i=0;i<16;i++)if((i+j)%4===0||(i-j+16)%4===0)q((i+j)%8===0?'#7a7c73':'#5b5d55',i,j,1,1);q('#1b1c17',0,0,16,1);q('#8b8d84',0,1,16,1,0,-.6);q('#4b4d46',0,13,16,1,0,.5);for(let i=1;i<16;i+=5){q('#8b8d84',i,-0,1,1);q('#6b6d65',i+1,0,1,1)}}else{q('#1b1c17',6,0,4,16);q('#6f7169',7,0,2,16,0,0);for(let j=0;j<16;j+=3)q('#3a3b35',7,j,2,1)}if(post){q('#1b1c17',6,0,4,16);q('#80827a',7,0,2,15,-.4,0)}}
 else{if(wide){c.globalAlpha=.3;q('#9fb8b4',0,1,16,10,0,.7);c.globalAlpha=.5;for(let k=0;k<5;k++)q('#dfeae6',(x*5%9)+k,9-k*2,2,2);c.globalAlpha=1;q('#1b1c17',0,0,16,1);q('#77796f',0,1,16,1,0,-.6);q('#1b1c17',0,11,16,5);q('#6b6656',0,11,16,2,0,-.3);q('#4d493d',0,13,16,2,0,.8)}else{q('#1b1c17',5,0,6,16);q('#77796f',6,0,1,16,-.5,0);c.globalAlpha=.45;q('#9fb8b4',7,0,2,16,0,0);c.globalAlpha=1;q('#4d493d',9,0,1,16,.5,0)}if(post){q('#1b1c17',6,0,4,16);q('#8a8c82',7,0,2,15,-.4,0)}}}
const CLEAR=m=>m===FENCE||m===GLASS;
// two colours mixed: t=0 gives a, t=1 gives b. The walls take their in-between shades from the stage's own paint
const wMix=(()=>{const C={};return(a,b,t)=>{const id=a+b+t;if(C[id])return C[id];const A=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),B_=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return C[id]='#'+A.map((v,i)=>clamp(round(v+(B_[i]-v)*t),0,255).toString(16).padStart(2,'0')).join('')}})();
function drawTile(c,n,x,y,X,Y){
 const Z=ZONES[S.zone],m0=at(x,y),m=m0===GATE?0:m0,f=S.fl[y*W+x],q=(col,a,b,w,h,u,v)=>{c.fillStyle=col;c.fillRect(X+a,Y+b,w,h);if(u!==undefined){n.fillStyle=NRM(u,v);n.fillRect(X+a,Y+b,w,h)}},so=(a,b)=>{const v=at(a,b);return v!==0&&v!==GATE&&!CLEAR(v)},L=so(x-1,y),U=so(x,y-1),B=so(x,y+1),R=so(x+1,y);
 if(m!==ROCK&&m!==VEIN||LOOKS[S.zone].wild&&!(L&&U&&B&&R)){floorTile(c,n,x,y,X,Y,f);if(!m&&doorway(x,y))doorFloor(q,x>AR.x);else if(!m||m>=STEEL)litterTile(c,n,x,y,X,Y,f);const l=matAt.get(y*W+x);if(l)for(const i of l){const s=S.st[i],A=artOf(s);c.drawImage(A.im,(x-s.x)*T,(y-s.y)*T,T,T,X,Y,T,T)}}
 if(!m||m>=STEEL){c.globalAlpha=.4;if(U)q(INK,0,0,16,5);if(L)q(INK,0,0,3,16);c.globalAlpha=1;if(!m)return}
 const near=(n_)=>{n.fillStyle=FLAT_;n.fillRect(X,Y,16,16);n.fillStyle=NRM(0,-.6);if(!U)n.fillRect(X,Y,16,2);n.fillStyle=NRM(-.6,0);if(!L)n.fillRect(X,Y,1,16);n.fillStyle=NRM(.6,0);if(!R)n.fillRect(X+15,Y,1,16);if(!B){n.fillStyle=NRM(0,.45);n.fillRect(X,Y+7,16,1);n.fillStyle=NRM(0,.8);n.fillRect(X,Y+8,16,8)}};
 if(m===ROCK||m===VEIN)rockTile(c,n,x,y,X,Y,m,L,U,B,R);
 else if(CLEAR(m)){screenTile(c,n,x,y,X,Y,m)}
 else if(builtAt[y*W+x])builtTile(c,n,S.st[builtAt[y*W+x]-1],x,y,X,Y);
 else{near();if(m===PANEL||m===PIPE||m===CONC||m===HULL){
   const k=m===CONC?Z.conc||['#807f75','#9b998c','#504f47','#6b6a60']:m===HULL?Z.hull||['#3b3d38','#54574f','#23251f','#2d2f2a']:Z.panel; // a stage can give its own blocks and walls
   q(k[0],0,0,16,16);
   if(m===PANEL){const px=x%3,py=y%3,H=B?16:7,hi=wMix(k[0],k[1],.55),lo=wMix(k[0],k[3],.8);
    // each plate catches the light on its upper left and falls off toward its lower right, in two clean steps
    if(!L&&!R){q(hi,1,0,4,H);q(lo,11,0,4,H)} // a wall one tile thick: lit on its left side, shaded on its right
    else{for(let j=0;j<H;j++){const P=py*16+j,a=clamp(30-P-px*16,0,16),e=clamp(64-P-px*16,0,16);if(a>1)q(hi,0,j,a,1);if(e<15)q(lo,e,j,16-e,1)}
    if(px===2)q(k[3],14,0,2,H)}if(py===2&&B)q(k[3],0,14,16,2); // the plate's lower and right rims turn away from the light
    if(px===0){q(k[2],0,0,1,16);q(k[1],1,0,1,16)}if(py===0){q(k[2],0,0,16,1);q(k[1],0,1,16,1)}
    const hatch=B&&px!==0&&py!==0&&rnd(x,y,7)<.16;if(hatch){q(k[2],3,3,10,1);q(k[2],3,3,1,9);q(k[1],4,11,9,1);q(k[1],12,4,1,8);q(k[3],4,4,8,7);q(k[2],5,6,6,2);q(k[1],5,8,6,1)}
    else if(B&&px===1&&py===1&&rnd(x,y,9)<.3){q(k[2],3,4,10,1);q(k[2],3,4,1,8);q(k[1],4,11,9,1);q(k[1],12,5,1,6);for(let r=0;r<3;r++){q(k[1],4,5+r*2,8,1);q(wMix(k[2],INK,.4),4,6+r*2,8,1)}}} // a recessed vent: slats lit on top, dark under
   if(m===PANEL||m===PIPE||m===HULL){const n=rnd(x,y,60),top=m===PANEL?y%3===0?2:-1:m===PIPE?0:-1;if(top>=0&&n<(m===PANEL?.34:.2)&&!Z.clean){const a=3+floor(rnd(x,y,61)*9),L=4+floor(rnd(x,y,62)*7);q('#5e3f2b',a,top,2,L);q('#7a4d30',a,top,1,L-2);q('#5e3f2b',a+1,top+L,1,2)}}
   if(m===CONC){const o=y%2?8:0,H=B?16:7,tone=b=>{const v=rnd(b,y,90);return v<.3?wMix(k[0],k[1],.25):v>.75?wMix(k[0],k[3],.4):k[0]};
    // each block its own shade, so the courses read as separate stones
    if(o){q(tone(x-1),0,0,8,H);q(tone(x),8,0,8,H)}else q(tone(x),0,0,16,H);
    q(k[1],0,0,16,1);q(wMix(k[0],k[1],.5),0,1,16,1);if(B){q(wMix(k[0],k[3],.6),0,13,16,2);q(k[3],0,15,16,1)} // lit top course, shaded foot
    q(k[3],o,1,1,H-1);q(k[1],o+1,1,1,H-1);if(o)q(k[3],7,1,1,H-1);
    if(!Z.clean&&rnd(x,y,63)<.16){const a=o?2:4,L=4+floor(rnd(x,y,64)*6);q('#5e3f2b',a,1,2,L);q('#7a4d30',a,1,1,L-2)}}
   if(m===HULL){q(k[3],0,0,16,1);q(k[3],0,0,1,16);q(k[1],2,2,12,1);q(k[1],2,2,1,12);q(k[2],3,13,11,1);q(k[2],13,3,1,11);
    if(B){q(wMix(k[0],k[1],.3),3,3,10,3);q(wMix(k[0],k[2],.3),3,10,10,3)} // light falls on the top of the inner plate, the foot is in shade
    q(k[3],4,4,8,1);q(k[3],4,4,1,8);if(B){q(k[1],5,12,8,1);q(k[1],12,5,1,7)}}
   if(!U)q(k[1],0,0,16,2);if(!L)q(k[1],0,0,1,16);if(!R)q(k[2],15,0,1,16);
   if(!B){q(k[2],0,8,16,8);q(k[1],0,7,16,1);q(m===PANEL||m===PIPE?k[3]:k[0],0,9,16,1);q(INK,0,15,16,1);
    if(m!==PIPE){const f1=wMix(k[3],k[1],.45),f2=k[3],f3=wMix(k[3],k[2],.5);q(wMix(k[2],INK,.35),0,8,16,1);q(f1,0,9,16,1);q(f2,0,10,16,1);q(f3,0,11,16,1);q(k[2],0,12,16,1);q(LINE_,0,13,16,1);q(wMix(k[2],INK,.3),0,14,16,1); // light from above fades down the face
     if(m===PANEL){if(x%3===0){q(LINE_,0,8,1,6);q(f1,1,9,1,4)}
      if(x%3===2&&rnd(x,y,70)<.25){q(LINE_,3,9,10,4);q(f1,4,10,8,1);q(f3,4,11,8,1);q(k[1],3,13,10,1)}} // a louvre in the face
     if(m===CONC){const o=y%2?8:0;q(LINE_,o,9,1,4);q(f1,o+1,9,1,3)}}}
   if(m===PIPE){q(INK,0,2,16,10);q('#3a3c35',0,3,16,3);q('#62655a',0,3,16,1);q('#7a4a2b',0,7,16,3);q('#a9693d',0,7,16,1);if(x%2){q('#8d8c7e',6,2,4,10);q('#55574d',6,10,4,2);q('#a9d3f5',7,5,2,2)}else if(rnd(x,y,64)<.5){q('#b8924a',4,7,3,3);q(INK,5,7,1,3)}}}
  else if(m===CRATE){q(LINE_,0,1,16,15);q('#5f6148',1,2,14,8);q('#7c7d61',1,2,14,1);q('#3d3f2e',1,10,14,5);q('#7c7d61',1,9,14,1);q('#a29c80',3,4,5,1);q('#a29c80',3,6,3,1);q('#3d3f2e',7,2,2,8);q(LINE_,6,12,4,1);if(rnd(x,y,65)<.6)q('#6e4429',11,3,2,5);q('#565841',2,12,2,2);q('#565841',12,12,2,2)}
  else if(m===TANK){q(LINE_,2,0,12,16);q('#8c3b28',3,1,10,14);q('#a9563c',4,2,2,12);q('#5a2419',11,2,2,13);q('#b3a987',3,6,10,3);q(LINE_,6,7,4,1);q('#bd7a5e',5,1,5,1);q('#4c4d45',6,0,4,1);q('#4b2c1f',8,10,3,4)}
  else if(m===MACH){q(LINE_,0,0,16,16);q('#51544b',1,1,14,9);q('#6f7266',1,1,14,1);q('#2e302a',1,10,14,5);q('#171812',3,3,7,5);const on=rnd(x,y,5);if(on<.35){q(on<.2?'#8fa88a':'#b98a43',4,4,on*12,1);q('#59674f',4,6,2,1)}else{q('#3a3c34',4,4,3,1);q('#6e4429',8,3,2,4)}q('#7d5d2f',12,3,2,2);q('#6f7266',3,12,10,1);q('#6e4429',12,7,2,6)}
}
 const M=MAT[m].hp,dm=M===Infinity?0:1-S.hp[y*W+x]/M;if(dm>0){c.fillStyle='#16170f';for(let r=0;r<2+dm*4;r++){let a=8,b=7,an=rnd(x,y,r+60)*6.3;for(let k=0;k<4+dm*5;k++){c.fillRect(X+round(a),Y+round(b),1,1);if(r%2)c.fillRect(X+round(a)+1,Y+round(b),1,1);a=clamp(a+cos(an),0,14);b=clamp(b+sin(an),0,14);an+=rnd(k,r,x+y)*1.4-.7}}}
}
// A pixel that stands out from all eight around it is a speck: it takes the colour of the neighbour nearest its own. Lines, slanted ones too, and shapes two pixels or more across are left alone
function unspeck(c,X,Y,w,h){const W_=c.canvas.width,H_=c.canvas.height,x0=max(0,X-1),y0=max(0,Y-1),x1=min(W_,X+w+1),y1=min(H_,Y+h+1),w2=x1-x0,h2=y1-y0,I=c.getImageData(x0,y0,w2,h2),d=I.data,L=new Float32Array(w2*h2);for(let i=0,o=0;i<L.length;i++,o+=4)L[i]=d[o]*.3+d[o+1]*.59+d[o+2]*.11;
 let hit=0;const sx=X-x0,sy=Y-y0;for(let y=max(1,sy);y<min(h2-1,sy+h);y++)for(let x=max(1,sx);x<min(w2-1,sx+w);x++){const i=y*w2+x,l=L[i];if(abs(L[i-w2-1]-l)<=10||abs(L[i-w2+1]-l)<=10||abs(L[i+w2-1]-l)<=10||abs(L[i+w2+1]-l)<=10)continue;let m=999,b=-1,e; // no arrays made per pixel: this runs on every pixel of a chunk
  if((e=abs(L[i-1]-l))<m){m=e;b=i-1}if((e=abs(L[i+1]-l))<m){m=e;b=i+1}if((e=abs(L[i-w2]-l))<m){m=e;b=i-w2}if((e=abs(L[i+w2]-l))<m){m=e;b=i+w2}if(m>10){const o=i*4,q=b*4;d[o]=d[q];d[o+1]=d[q+1];d[o+2]=d[q+2];L[i]=L[b];hit++}}
 if(hit)c.putImageData(I,x0,y0);return hit}
// the same lighter and darker dots the art already has, read as bumps and dents
function emboss(c,n,w,h,X=0,Y=0){const I=pixels(c.canvas,X,Y,w,h),J=pixels(n.canvas,X,Y,w,h),a=I.data,b=J.data,l=new Float32Array(w*h);for(let i=0,o=0;i<l.length;i++,o+=4)l[i]=a[o]*.3+a[o+1]*.59+a[o+2]*.11;
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){const p=(x?l[i-1]:l[i])-(x<w-1?l[i+1]:l[i]),q=(y?l[i-w]:l[i])-(y<h-1?l[i+w]:l[i]);b[i*4]=clamp(b[i*4]+clamp(p*.55,-34,34),18,238);b[i*4+1]=clamp(b[i*4+1]+clamp(q*.55,-34,34),18,238)}n.putImageData(J,X,Y)}

// ===== RELIEF: floors, walls and everything built are lit pixel by pixel from the lamps, your headlamp, blasts and sparks =====
// The graphics chip does the sums. A browser without one simply shows the flat picture.
const RL=16;let rel=null,relOff=false,relN=RL,relT=0,relF=0; // relN = how many lights this computer can manage, from how long a frame of it takes
const face_=onChip(10,10),fc_=face_.getContext('2d');
const REL_V='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',
 REL_F=`precision highp float;varying vec2 v;uniform sampler2D A,B;uniform vec2 R;uniform vec4 L[${RL}];uniform vec4 C[${RL}];uniform vec3 H;uniform int n;
void main(){vec2 p=floor(v*R)+.5;vec4 a=texture2D(A,v);vec2 q=texture2D(B,v).xy*2.-1.;q*=step(.03,abs(q));vec3 m=vec3(q,sqrt(max(.06,1.-min(.94,dot(q,q)))));
 vec3 s=vec3(.5),f=vec3(.5);
 for(int i=0;i<${RL};i++){if(i>=n)break;vec3 d=vec3(L[i].xy-p,L[i].z);float r=length(d.xy)/L[i].w;if(r>=1.)continue;float I=C[i].w*pow(1.-r,1.2);if(i==0){float h=dot(normalize(-d.xy+.01),H.xy);I*=mix(.55,1.35,smoothstep(H.z-.1,H.z+.1,h));}
  vec3 u=normalize(d);s+=C[i].rgb*I*max(0.,dot(m,u));f+=vec3(I)*max(0.,u.z);}
 vec3 e=s/f;float k=dot(e,vec3(.34)),w=mod(p.x+p.y,2.)*.5-.25,t=floor(k*7.+.5+w)/7.;gl_FragColor=vec4(min(vec3(1.),a.rgb*e*(clamp(t,.3,2.1)/max(k,.05))),1.);}`;
function relStart(){const c=document.createElement('canvas'),G=c.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true,premultipliedAlpha:false});if(!G)return null;
 const sh=(t,s)=>{const o=G.createShader(t);G.shaderSource(o,s);G.compileShader(o);if(!G.getShaderParameter(o,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(o));return o},p=G.createProgram();G.attachShader(p,sh(G.VERTEX_SHADER,REL_V));G.attachShader(p,sh(G.FRAGMENT_SHADER,REL_F));G.linkProgram(p);if(!G.getProgramParameter(p,G.LINK_STATUS))throw Error('link');G.useProgram(p);
 G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),G.STATIC_DRAW);const a=G.getAttribLocation(p,'a');G.enableVertexAttribArray(a);G.vertexAttribPointer(a,2,G.FLOAT,false,0,0);
 const tx=[0,1].map(i=>{const t=G.createTexture();G.activeTexture(G.TEXTURE0+i);G.bindTexture(G.TEXTURE_2D,t);for(const k of[G.TEXTURE_MIN_FILTER,G.TEXTURE_MAG_FILTER])G.texParameteri(G.TEXTURE_2D,k,G.NEAREST);for(const k of[G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,k,G.CLAMP_TO_EDGE);return t});
 const u=n=>G.getUniformLocation(p,n);G.uniform1i(u('A'),0);G.uniform1i(u('B'),1);c.addEventListener('webglcontextlost',e=>{e.preventDefault();rel=null;relOff=true});return{c,G,tx,R:u('R'),L:u('L'),C:u('C'),H:u('H'),n:u('n')}}
// Everything that shines near the screen, strongest first. The first one is always you
function shining(ox,oy){const p=S.p,L=[],add=(x,y,z,r,I,c,a=1)=>{const X=x-ox,Y=y-oy;if(X<-r||Y<-r||X>VW+r||Y>VH+r)return;L.push([X,Y,z,r,I*a,c,I*r])};
 for(const[l,a]of lampsNow)add(l.x,l.y+(l.k==='wall'?7:0),l.k==='sky'?60:l.k==='lava'?9:24,l.r*1.2,1.7,lampC(l).split(',').map(v=>v/190),a);
 for(const b of blasts)add(b.x,b.y,20,b.r*3.6,2.6*max(0,1-b.t),[1.35,.95,.55]);for(const q of flashL)add(q.x,q.y+8,14,q.r*2.2,2,[1.3,1,.65]);for(const c of clashes)add(c.x,c.y+8,16,[70,110,170][c.n],2*clashLight(c),[1.3,1.02,.7]);
 for(const j of S.jets)add(j.x,j.y,8,80,1.6,[.7,1,1.4]);for(const c of S.clouds)add(c.x,c.y,10,c.r*1.8,.9,c.foe?[.7,1,1.4]:volt().light);for(const o of S.props)if(!o.done)add(o.x,o.y,16,o.k==='depot'?84:48,.8,[.8,1.1,.85]);
 let k=0;for(const s of S.shots)if(k++<5)add(s.x,s.y,10,38,1,[1.3,.85,.5]);if(craneOn()&&S.crane.st!=='dead')add(S.crane.x,S.crane.y+4,40,80,1.1,[1.25,1.1,.8]);if(S.train?.on){const R=S.train;add(R.x+R.d*26,R.y,14,190,3,[1.25,1.1,.8]);for(let q=60;q<R.L;q+=120)add(R.x-R.d*q,R.y+20,16,70,.9,[1.2,.9,.6])}
 return[[p.x-ox,p.y-oy-3,26,215,1.15,[1.02,1,.94]],...L.sort((a,b)=>b[6]-a[6]).slice(0,relN-1)]}
function relief(ox,oy){if(relOff||bare)return;const t0=performance.now();try{rel=rel||relStart();if(!rel){relOff=true;return}
  const{c,G,tx}=rel;if(c.width!==VW||c.height!==VH){c.width=face_.width=VW;c.height=face_.height=VH;G.viewport(0,0,VW,VH)}
  fc_.setTransform(1,0,0,1,0,0);fc_.fillStyle=FLAT_;fc_.fillRect(0,0,VW,VH);for(let j=max(0,floor(oy/T/C));j<=min(CH-1,floor((oy+VH)/T/C));j++)for(let i=max(0,floor(ox/T/C));i<=min(CW-1,floor((ox+VW)/T/C));i++){const b=bumps[j*CW+i];if(b)fc_.drawImage(b,i*C*T-ox,j*C*T-oy)}
  drawTrain(fc_,1,ox,oy);drawDoor(fc_,1,ox,oy);
  const up=(i,src)=>{G.activeTexture(G.TEXTURE0+i);G.bindTexture(G.TEXTURE_2D,tx[i]);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,src)};up(0,scene);up(1,face_);
  const Q=shining(ox,oy),l=new Float32Array(RL*4),k=new Float32Array(RL*4);Q.forEach((q,i)=>{l.set([q[0],q[1],q[2],q[3]],i*4);k.set([...q[5],q[4]],i*4)});G.uniform2f(rel.R,VW,VH);G.uniform4fv(rel.L,l);G.uniform4fv(rel.C,k);G.uniform3f(rel.H,cos(S.p.face),sin(S.p.face),.84);G.uniform1i(rel.n,Q.length);G.drawArrays(G.TRIANGLE_STRIP,0,4);
  g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(c,0,0);g.restore();relT+=performance.now()-t0;if(++relF>=50){const q=relT/relF;relT=relF=0;if(q>4.5){if(relN>4)relN=max(4,floor(relN*.6));else if(q>10)relOff=true}}}catch(e){relOff=true;console.warn('no relief',e)}}

// ===== FINE: the more detailed picture (16-bit). The game is drawn as always, then the graphics chip draws it again with twice the dots =====
// Slanted edges are cut finer, plates get bevels, seams, rivets and scratches, lines in the floor get a lit lip, and there are far more shades.
const FSET='drysteam-1-graphics';let fine=0,fin=null,finOff=false;try{fine=localStorage.getItem(FSET)==='16'?1:0}catch{}
function setFine(v){fine=v?1:0;finLean=finS=finN=0;if(fine&&!fin){try{fin=finStart()}catch(e){console.warn('no fine picture',e)}finOff=!fin;if(finOff)fine=0}try{localStorage.setItem(FSET,fine?'16':'8')}catch{}size()}
const FS=2; // dots of the fine picture per dot of the plain one
// plateC = for every dot of a machine: where on its own plate it lies, and how big that plate is. Details hang on the plate, so they walk along with it
const plateC=onChip(10,10),plateG=plateC.getContext('2d'),plateL=desk(LW,LH),plateD=plateL.getContext('2d').createImageData(LW,LH),plateP=new Uint32Array(plateD.data.buffer);
function plateNew(){if(fine&&!finOff)blank(plateC,plateG)}
function platePut(px,N,l,r,t,b,x0,y0,w,h,X,Y){plateAt=null;if(g.canvas!==scene||finOff||bare||veil<.9||g.globalAlpha<.9)return;plateAt=[x0,y0,w,h];for(let j=t;j<=b;j++)for(let i=l,o=j*N;i<=r;i++){const n=o+i;plateP[(j-t)*LW+i-l]=px[n]>>>24>200?mask[n]?runH[n]|0xff000000:0xff000000:0}
 plate2.putImageData(plateD,0,0,0,0,w,h);const M=g.getTransform();plateG.globalCompositeOperation='source-over';plateG.drawImage(plateL,0,0,w,h,X+M.e,Y+M.f,w,h)}
// a giant's pieces are lit only now and then, so their plates are kept next to them
let plateAt=null;
function plateKeep(K,R,U,w,h){if(!fine)return;const c=K.p||(K.p=onChip(w,h)),q=c.getContext('2d');q.clearRect(0,0,w,h);if(plateAt){const[x,y,a,b]=plateAt;q.drawImage(plateL,0,0,a,b,x-LX+R,y-LY+U,a,b)}}
function plateShow(K,x,y){if(!fine||!K.p||g.canvas!==scene)return;const M=g.getTransform();plateG.drawImage(K.p,x+M.e,y+M.f)}
const plate2=plateL.getContext('2d');
const FIN_F=`precision highp float;varying vec2 v;uniform sampler2D A,P,B;uniform vec2 R,O;uniform float L;
vec3 t(vec2 c){return texture2D(A,(c+.5)/R).rgb;}
vec4 pl(vec2 c){return texture2D(P,(c+.5)/R);}
float Y(vec3 c){return dot(c,vec3(.3,.59,.11));}
float d(vec3 a,vec3 b){vec3 e=abs(a-b);return dot(e,vec3(.4,.6,.3));}
float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
void main(){vec2 q=floor(v*R*${FS}.)+.5,fp=q/${FS}.,c=floor(fp),f=fract(fp)-.5,s=vec2(f.x<0.?-1.:1.,f.y<0.?-1.:1.),X=vec2(s.x,0.),Z=vec2(0.,s.y);
 vec3 E=t(c),F=t(c+X),H=t(c+Z),I=t(c+s),C=t(c+X-Z),G=t(c-X+Z),b=t(c-Z),D=t(c-X);
 float e=d(E,C)+d(E,G)+d(I,t(c+2.*Z))+d(I,t(c+2.*X))+4.*d(H,F),i=d(H,D)+d(H,t(c+X+2.*Z))+d(F,t(c+2.*X+Z))+d(F,b)+4.*d(E,I);
 vec3 o=E;vec4 p=pl(c);float dF=d(E,F),dH=d(E,H),mn=min(dF,dH);bool thin=Y(E)>max(Y(F),Y(H))+.05&&((d(E,D)>.1&&dF>.1)||(d(E,b)>.1&&dH>.1)),cut=e<i&&mn>.05&&d(H,F)<.6*mn&&!thin;
 if(cut){bool k=d(E,F)<=d(E,H);o=k?F:H;p=pl(k?c+X:c+Z);}
 float y=Y(o),yF=Y(F),yH=Y(H),yE=Y(E),yD=Y(D),yB=Y(b);
 if(!cut){
  // more shades: neighbours of nearly the same colour run into each other
  float a=1.-smoothstep(.03,.12,d(E,F)),g=1.-smoothstep(.03,.12,d(E,H)),w=(1.-smoothstep(.03,.12,d(E,I)))*min(a,g);vec3 m=E*.5+F*.22*a+H*.22*g+I*.06*w;o=m/(.5+.22*a+.22*g+.06*w);
  bool M=p.a>.5;vec3 k=floor(p.rgb*255.+.5);
  // an outline is one dot thick on the outside and takes the colour of the plate on the inside
  float inY=max(yF,yH);if(yE<.16&&M){vec3 n=yF>yH?F:H;o=mix(o,n*.42,.8*smoothstep(.06,.14,inY-yE)*step(min(yD,yB),.22));}
  // bevels: the lit lip up and to the left, the dark one down and to the right
  else if(yE>.1){float T_=yE*.66,up=step(s.y,0.)*smoothstep(T_,T_*.75,yH),le=step(s.x,0.)*smoothstep(T_,T_*.75,yF),dn=step(0.,s.y)*smoothstep(T_,T_*.75,yH),ri=step(0.,s.x)*smoothstep(T_,T_*.75,yF);o*=1.+.3*max(up,le*.7)-.24*max(dn,ri*.8);}
  if(M&&k.b>0.){ // on a plate: U, V = where, in fine dots from its left and top edge. wh, wv = how big it is
   float wh=floor(k.b/16.)*2.,wv=(k.b-floor(k.b/16.)*16.)*2.,U=k.r*2.+(s.x>0.?1.:0.),V=k.g*2.+(s.y>0.?1.:0.),bU=wh>=30.?99.:wh-1.-U,bV=wv>=30.?99.:wv-1.-V,m=min(min(U,bU),min(V,bV)),lo=min(wh,wv);
   // seams only run along straight edges. On a slope they would turn into a staircase
   vec4 pR=pl(c+vec2(1,0)),pL=pl(c-vec2(1,0)),pU=pl(c-vec2(0,1)),pD=pl(c+vec2(0,1));vec2 bR=floor(vec2(pR.g,pR.b)*255.+.5),bL=floor(vec2(pL.g,pL.b)*255.+.5);
   bool hT=bR.x==k.g&&bL.x==k.g,hB=mod(bR.y,16.)-bR.x==mod(k.b,16.)-k.g&&mod(bL.y,16.)-bL.x==mod(k.b,16.)-k.g,vL=floor(pU.r*255.+.5)==k.r&&floor(pD.r*255.+.5)==k.r,
    vR=floor(floor(pU.b*255.+.5)/16.)-floor(pU.r*255.+.5)==floor(k.b/16.)-k.r&&floor(floor(pD.b*255.+.5)/16.)-floor(pD.r*255.+.5)==floor(k.b/16.)-k.r;
   float mx=min(U,bU),my=min(V,bV);bool flatY=V<bV?hT:hB,flatX=U<bU?vL:vR;
   if(lo>=16.){if(my==4.&&mx>=4.&&flatY||mx==4.&&my>=4.&&flatX)o*=.68;else if(my==5.&&mx>=5.&&flatY&&V<bV||mx==5.&&my>=5.&&flatX&&U<bU)o*=1.2;else if(my==3.&&mx>=3.&&flatY&&V>bV||mx==3.&&my>=3.&&flatX&&U>bU)o*=1.14;
    else if(mx>=7.&&mx<=8.&&my>=7.&&my<=8.&&(flatX||flatY))o*=mx==7.&&my==7.?1.35:.6;}
   else if(lo>=10.){if(flatY&&bV==4.)o*=.68;else if(flatY&&bV==3.)o*=1.2;}
   else if(wv>=16.&&wh>=5.&&hT){if(V==8.)o*=.66;else if(V==9.)o*=1.2;}
   if(lo>=8.){float z=h2(vec2(floor(U/3.)+7.,V+wh));if(z>.98)o*=1.22;else if(z<.016)o*=.74;}o*=.97+.06*h2(vec2(U,V));}
  else if(!M){vec2 w=O*2.+q;float n=vn(w*.21)*.6+vn(w*.6)*.4;o*=.93+.14*n+(h2(w)-.5)*.07;}
 }
 // grime and shade gather where something stands: a little darker beside dark things
  if(L<.5){float n4=Y(t(c+3.*X))+Y(t(c+3.*Z))+Y(t(c-3.*X))+Y(t(c-3.*Z))+Y(t(c+vec2(2.,2.)))+Y(t(c-vec2(2.,2.)))+Y(t(c+vec2(2.,-2.)))+Y(t(c+vec2(-2.,2.)));
  if(p.a<.5&&max(max(dF,dH),max(d(E,D),d(E,b)))<.16)o*=1.-.3*smoothstep(.03,.26,yE-n4*.125);}
 // what burns bright throws a little light on what is round it
 if(L<.5){vec3 g=vec3(0.);for(int k=0;k<8;k++){float a=float(k)*.7854;vec2 u=vec2(cos(a),sin(a));for(int j=1;j<3;j++){vec3 l=t(floor(fp+u*float(j)*2.2));float m=max(l.r,max(l.g,l.b)),n=min(l.r,min(l.g,l.b));g+=l*smoothstep(.7,.95,m)*smoothstep(.2,.5,m-n)*(1.2-float(j)*.4);}}
 o+=g*.06*(1.-o);}
 gl_FragColor=vec4(o,1.);}`;
function finStart(){const c=document.createElement('canvas'),G=c.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:false,premultipliedAlpha:false});if(!G)return null;
 const sh=(t,s)=>{const o=G.createShader(t);G.shaderSource(o,s);G.compileShader(o);if(!G.getShaderParameter(o,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(o));return o},p=G.createProgram();G.attachShader(p,sh(G.VERTEX_SHADER,REL_V));G.attachShader(p,sh(G.FRAGMENT_SHADER,FIN_F));G.linkProgram(p);if(!G.getProgramParameter(p,G.LINK_STATUS))throw Error('link');G.useProgram(p);
 G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),G.STATIC_DRAW);const a=G.getAttribLocation(p,'a');G.enableVertexAttribArray(a);G.vertexAttribPointer(a,2,G.FLOAT,false,0,0);
 const tx=[0,1,2].map(i=>{const t=G.createTexture();G.activeTexture(G.TEXTURE0+i);G.bindTexture(G.TEXTURE_2D,t);for(const k of[G.TEXTURE_MIN_FILTER,G.TEXTURE_MAG_FILTER])G.texParameteri(G.TEXTURE_2D,k,G.NEAREST);for(const k of[G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,k,G.CLAMP_TO_EDGE);return t});
 const u=n=>G.getUniformLocation(p,n);['A','P','B'].forEach((n,i)=>G.uniform1i(u(n),i));c.addEventListener('webglcontextlost',e=>{e.preventDefault();fin=null;finOff=true});return{c,G,tx,R:u('R'),O:u('O'),L:u('L')}}
// a slow graphics chip leaves out the glow and the grime. Counted from frame to frame, pauses left out
let finT=0,finN=0,finS=0,finLean=0;
function lean(){const t=performance.now(),q=t-finT;finT=t;if(q<120&&!finLean){finS+=q;if(++finN>=120){if(finS/finN>23)finLean=1;finS=finN=0}}return finLean}
// the fine picture of what is in `scene` now, or nothing when this browser can't
function fineOf(ox,oy){if(!fine||finOff)return null;try{fin=fin||finStart();if(!fin){finOff=true;return null}const{c,G,tx}=fin;if(c.width!==VW*FS||c.height!==VH*FS){c.width=VW*FS;c.height=VH*FS;G.viewport(0,0,c.width,c.height)}
  [scene,plateC,face_].forEach((im,i)=>{G.activeTexture(G.TEXTURE0+i);G.bindTexture(G.TEXTURE_2D,tx[i]);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,im)});G.uniform2f(fin.R,VW,VH);G.uniform2f(fin.O,ox,oy);G.uniform1f(fin.L,lean());G.drawArrays(G.TRIANGLE_STRIP,0,4);return c}catch(e){finOff=true;console.warn('no fine picture',e);return null}}
// the same for a picture on a menu page, worked out by hand: the shapes and the bevels, without the glow
const finePics=new WeakMap;
function finePic(im,keep=1){if(keep&&finePics.has(im))return finePics.get(im);const w=im.width,h=im.height,P=im.px,o=mk(w*2,h*2),Q=o.px,at_=(x,y)=>x<0||y<0||x>=w||y>=h?0:P[y*w+x],
  Y=c=>(c&255)*.3+(c>>8&255)*.59+(c>>16&255)*.11,d=(a,b)=>a===b?0:!(a>>>24)!==!(b>>>24)?400:abs((a&255)-(b&255))*.4+abs((a>>8&255)-(b>>8&255))*.6+abs((a>>16&255)-(b>>16&255))*.3,
  k_=(c,k)=>(c&0xff000000|min(255,(c>>16&255)*k)<<16|min(255,(c>>8&255)*k)<<8|min(255,(c&255)*k))>>>0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const E=at_(x,y);for(let q=0;q<4;q++){const s=q&1?1:-1,t=q>>1?1:-1,F=at_(x+s,y),H=at_(x,y+t),I=at_(x+s,y+t),b=at_(x,y-t),D=at_(x-s,y);let c=E;
   if(F!==E||H!==E){const dF=d(E,F),dH=d(E,H),mn=min(dF,dH),fh=d(H,F),thin=E>>>24&&(d(E,D)>25&&dF>25||d(E,b)>25&&dH>25)&&Y(E)>max(Y(F),Y(H))+12;
    if(mn>12&&fh<.6*mn&&!thin&&d(E,at_(x+s,y-t))+d(E,at_(x-s,y+t))+d(I,at_(x,y+2*t))+d(I,at_(x+2*s,y))+4*fh<d(H,D)+d(H,at_(x+s,y+2*t))+d(F,at_(x+2*s,y+t))+d(F,b)+4*d(E,I))c=dF<=dH?F:H;
    else if(E>>>24){const e=Y(E),f=F>>>24?Y(F):e,g_=H>>>24?Y(H):e;if(e<40){const n=max(f,g_);if(n>e+20&&min(Y(D),Y(b))<56)c=k_(f>g_?F:H,.42)}else if(t<0&&g_<e*.6)c=k_(E,1.28);else if(s<0&&f<e*.6)c=k_(E,1.2);else if(t>0&&g_<e*.6)c=k_(E,.76);else if(s>0&&f<e*.6)c=k_(E,.82)}}
   Q[(y*2+(q>>1))*w*2+x*2+(q&1)]=c}}
 if(keep)finePics.set(im,o);return o}
// puts a picture on a page: im from x, y on, w by h
function showPic(c,im,x=0,y=0,w=im.width,h=im.height,keep=1){const k=fine&&im instanceof Leaf?2:1,q=k>1?finePic(im,keep):im;c.width=w*k;c.height=h*k;c.getContext('2d').drawImage(q,-x*k,-y*k)}
// the switch on the menu page
function fineRow(){return`<div class="vol gfx">Graphics<div class="segs">${[['8',0],['16',1]].map(([n,v])=>`<button data-gx="${v}" class="${fine===v?'on':''}" aria-pressed="${fine===v}">${n}-bit</button>`).join('')}</div></div>${finOff?'<p>This browser can only draw the 8-bit picture.</p>':''}`}
function fineWire(b){b.querySelectorAll('[data-gx]').forEach(q=>q.onclick=()=>{setFine(+q.dataset.gx);snd('gear');render();safely(()=>draw(0))})}

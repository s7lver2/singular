/* Singular · fondos en semitono, para escritorio y móvil. Formas abstractas con puntos a 45°.
   Dos pasadas: la forma se calcula una vez por punto en una textura y luego se dibujan los puntos a la resolución de la pantalla.
   Un solo lienzo WebGL pinta todos; cada pantalla copia su trozo. Usa la variable global RM (reducir movimiento). */
const FONDOS=[['singularidad', 'Singularidad'],['seda', 'Seda'],['eclipse', 'Eclipse'],['dunas', 'Dunas'],['mercurio', 'Mercurio'],['ondas', 'Ondas'],['humo', 'Humo'],['aurora', 'Aurora'],['galaxia', 'Galaxia'],['relieve', 'Relieve'],['cristal', 'Cristal'],['tunel', 'Túnel'],['cascada', 'Cascada'],['corola', 'Corola'],['oceano', 'Océano'],['anillo', 'Anillo'],['caustica', 'Cáustica']];
const FI=k=>Math.max(0,FONDOS.findIndex(f=>f[0]===k));
const GLF=(()=>{
const COM=`precision highp float;uniform vec2 R,O,TS;uniform float T,S,D,M,V,H,A,G;uniform int K0,K1;uniform vec3 F,P;uniform vec4 C;uniform vec3 Y;uniform sampler2D X;
`,FORMA=COM+`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
/* disco girando alrededor de un vacío, con el anillo de luz doblada */
float singularidad(vec2 n,vec2 z){vec2 d=n-vec2(z.x*C.x,z.y*C.y);d/=C.z;float l=length(d);d=rt(.42+.06*sin(T*.2))*d;vec2 e=vec2(d.x,d.y/.3);float r=length(e),a=atan(e.y,e.x);
 float st=fb(vec2(r*9.-T*.12,0.)+2.4*vec2(cos(a+2.6/r-T*.55),sin(a+2.6/r-T*.55)))*.75+.35*ns(vec2(r*38.,a*1.5+6./r-T));
 float k=smoothstep(.25,.36,r)*exp(-(r-.3)*2.1)*(.1+1.5*st*st)*(1.+.65*cos(a+.5));
 float lo=length(d*vec2(1.,1.06)),an=exp(-abs(lo-.262)*46.)*1.1+exp(-abs(lo-.32)*13.)*.5*(.4+.6*st)*(1.+.5*cos(a+.5));
 float v=lo<.245&&d.y<0.?0.:k;return max(v,lo<.235?0.:an);}
float sh(vec2 q){float a=sin(q.x*1.7+q.y*1.1+1.5*sin(q.y*1.25-T*.33)+T*.22);a+=.55*sin(q.x*3.1-q.y*2.2+1.7*sin(q.x*1.1+T*.27)-T*.18);a+=.16*sin(q.x*7.+q.y*5.5+2.*a+T*.4);return a;}
/* tela doblándose: la luz sale de la pendiente */
float seda(vec2 n){vec2 q=rt(.5)*n*2.1;float e=.02,h=sh(q);vec2 g=vec2(sh(q+vec2(e,0))-h,sh(q+vec2(0,e))-h)/e;float l=dot(normalize(vec3(-g*.42,1.)),normalize(vec3(-.65,-.6,.45)));return pow(max(0.,l),1.9)*1.15*(.35+.65*smoothstep(.25,.65,fb(n*1.5+T*.03)+.12));}
float eclipse(vec2 n,vec2 z){vec2 d=n-vec2(z.x*C.x,z.y*C.y);float r=.44*C.z,l=length(d)/r,b=T*.16-2.3;vec3 L=normalize(vec3(cos(b),-.55,.35+.55*sin(b)));if(l<1.){vec3 N=vec3(d/r,sqrt(1.-l*l));vec2 s=vec2(N.x/(.45+N.z*.6)+T*.03,N.y*1.5);float t=fb(s*3.1),f=max(0.,dot(N,L));return pow(f,.85)*(.35+1.15*t*t*1.6)+pow(1.-N.z,5.)*.4*max(0.,dot(N.xy,L.xy)+.35);}
 float s=h1(floor(rt(.7854)*n*R.y/S*1.2)*.317);return exp(-(l-1.)*7.)*.42*max(0.,dot(d/length(d),L.xy)+.25)+(s>.988?.3*(.5+.5*sin(T*1.5+s*900.)):0.);}
float dunas(vec2 n,vec2 z){float v=0.;for(int i=0;i<8;i++){float f=float(i),y=z.y*(.16+f*.112),a=.10+.012*f;vec2 s=vec2(n.x*(1.9-.1*f)+f*7.3+T*(.02+.013*f),f*3.1+T*.05);float h=ns(s),e=ns(s+vec2(.05,0))-h,c=y-(h-.3)*a*2.6-.03*sin(n.x*9.+f*2.+T*.3)*h;if(n.y>c){float b=n.y-c;v=exp(-b*(13.-f*.8))*(.5+clamp(-e*9.,-.42,.75))*1.15+.05*ns(n*vec2(30.,70.)+f);}}return v;}
/* gotas que se funden, con brillo metálico */
float mb(vec2 n,vec2 z){float m=0.;for(int i=0;i<6;i++){float f=float(i);vec2 c=z*vec2(C.x,C.y)+C.z*vec2(.38*sin(T*(.21+.05*f)+f*2.4),.3*cos(T*(.17+.06*f)+f*1.7));float r=C.z*(.12+.045*sin(f*3.1));vec2 d=n-c;m+=r*r/(dot(d,d)+.0012);}return m;}
float mercurio(vec2 n,vec2 z){float m=mb(n,z);if(m<1.)return pow(max(0.,m),5.)*.16;float e=.006;vec2 g=-vec2(mb(n+vec2(e,0),z)-m,mb(n+vec2(0,e),z)-m)/e;float k=1./(1.+(m-1.)*1.1);vec3 N=normalize(vec3(g/length(g+1e-5)*k*1.25,.75));float a=dot(N,normalize(vec3(-.5,-.75,.5)));return clamp(.1+pow(max(0.,a),2.2)*1.05+.45*smoothstep(.72,.95,sin(N.y*7.+N.x*3.+T*.3))*(1.-N.z),0.,1.1);}
float ondas(vec2 n,vec2 z){float s=0.;for(int i=0;i<2;i++){float f=float(i);vec2 c=vec2(z.x*(.86-.62*f)+.1*sin(T*.13+f*2.),z.y*(.2+.3*f)+.08*cos(T*.17+f));float d=length((n-c)*vec2(1.,1.7));s+=sin(d*27.-T*(1.3+.2*f))*exp(-d*1.5)*(1.-.35*f);}return pow(clamp(.46+.56*s,0.,1.),2.4)*(.25+.95*smoothstep(1.25,.1,length(n-z*vec2(.85,.3))));}
float humo(vec2 n){vec2 q=n*1.9+vec2(0.,T*.11);vec2 w=vec2(fb(q+vec2(0.,T*.05)),fb(q+vec2(5.2,1.3)-T*.04));vec2 u=vec2(fb(q+3.6*w+vec2(1.7,9.2)),fb(q+3.6*w+vec2(8.3,2.8)));float f=fb(q+3.2*u);float k=abs(f-.5)*2.;return (smoothstep(.36,.0,k)*.55*smoothstep(.4,.75,w.x+.12)+pow(smoothstep(.5,.78,f),1.4)*.9)*smoothstep(.22,.62,fb(n*1.3+vec2(T*.03,T*.06))+.04);}
float es(vec2 n,float u){float s=h1(floor(rt(.7854)*n*R.y/S*1.2)*.317);return s>u?.3*(.5+.5*sin(T*1.5+s*900.)):0.;}
/* cortinas de luz con rayos finos */
float aurora(vec2 n,vec2 z){float v=0.;for(int i=0;i<4;i++){float f=float(i),x=n.x*(1.+.2*f)+f*3.7,y=z.y*(.80-.15*f)+.13*sin(x*1.7+T*.17+f*2.)+.3*(ns(vec2(x*1.5-T*.05,f*9.+T*.06))-.5),d=y-n.y,r=ns(vec2(x*34.+5.*sin(x*2.+T*.2),T*.4+f*5.))*.65+.45*ns(vec2(x*9.-T*.2,f*3.));float c=d>0.?exp(-d*(8.5-6.*r))*smoothstep(0.,.035,d)+.9*exp(-d*60.)*smoothstep(0.,.012,d):exp(d*26.)*.16;v+=c*(.1+r*r*1.5)*smoothstep(.3,.8,ns(vec2(x*1.1-T*.06,f*4.+T*.03)))*(1.05-.16*f);}return v+es(n,.991);}
float galaxia(vec2 n,vec2 z){vec2 d=rt(-.5)*(n-z*C.xy)/C.z;d.y/=.5;float r=length(d),a=atan(d.y,d.x),w=log(r+.06);float p=fb(rt(2.1*w-T*.07)*d*7.),q=.5+.5*cos(2.*a-4.6*w-T*.14*2.+p*1.3);
 return exp(-r*r*34.)*1.2+exp(-r*2.7)*(.12+1.5*q*q*(.25+1.5*p*p))*smoothstep(1.25,.5,r)+.5*step(.985,h1(floor(d*90.)))*exp(-r*2.2)+es(n,.991);}
/* curvas de nivel sobre un terreno que se mueve */
float th(vec2 q){q+=.35*vec2(ns(q*1.3+T*.05),ns(q*1.3+7.-T*.04));return ns(q)*.62+ns(q*2.1+4.)*.27+ns(q*4.3+9.)*.07;}
float relieve(vec2 n){vec2 q=n*1.7+vec2(T*.03,-T*.018);float e=.02,h=th(q);vec2 g=vec2(th(q+vec2(e,0))-h,th(q+vec2(0,e))-h)/e;float l=clamp(.5-dot(g,vec2(.6,.8))*.62,0.,1.),m=h*26.-T*.1,k=abs(fract(m)-.5),w=clamp(length(g)*.11,.035,.34);return (1.-smoothstep(w,w+.1,k))*(.14+1.1*l*l)*(abs(mod(floor(m),5.))<.5?1.5:.8)+.34*pow(l,3.2);}
/* facetas: cada celda refleja a su tiempo */
float cristal(vec2 n){vec2 q=rt(.35)*n*3.1+vec2(T*.03,0.),i=floor(q),f=fract(q),b=vec2(0),m=vec2(0);float a=9.,c=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),k=i+o,r=o+.5+.42*sin(T*.22+6.28*vec2(h1(k),h1(k+31.7)))-f;float d=dot(r,r);if(d<a){c=a;a=d;b=r;m=k;}else if(d<c)c=d;}
 float h=h1(m+3.1),t=h*6.283,e=sqrt(c)-sqrt(a);float l=pow(.5+.5*sin(T*.45+h*40.+dot(b,vec2(cos(t),sin(t)))*2.6),2.6);return (l*1.05+.06)*smoothstep(.02,.07,e)+(.34*exp(-pow((e-.1)/.035,2.)))*(.3+l);}
float tunel(vec2 n,vec2 z){vec2 d=n-z*C.xy-.05*vec2(sin(T*.21),cos(T*.17));float r=length(d)/C.z,a=atan(d.y,d.x)/6.2832,u=.5/(r+.02)+T*.5,w=a*36.+u*.9;vec2 k=vec2(mod(floor(w),36.),floor(u*3.)),f=vec2(fract(w),fract(u*3.));float b=smoothstep(0.,.14,f.x)*smoothstep(1.,.86,f.x)*smoothstep(0.,.14,f.y)*smoothstep(1.,.86,f.y),h=h1(k+.7);return b*(.04+1.25*pow(h,5.)+.6*pow(.5+.5*sin(a*12.566+u*1.1-T*1.1),5.)*(.4+.6*h))*smoothstep(.05,.45,r)*(1.25-.35*r);}
float cascada(vec2 n,vec2 z){float v=0.;for(int i=0;i<3;i++){float f=float(i),x=n.x+.10*sin(n.y*2.2+f*2.+T*.12)*(.4+n.y),c=floor(x*(58.-13.*f)),h=h1(vec2(c,f+2.)),y=n.y*(.75+.2*f)-T*(.10+.22*h)-h*9.,p=pow(fract(y),4.2);v+=p*(.2+1.1*h*h)*smoothstep(.34,.72,ns(vec2(c/(58.-13.*f)*2.3+f*4.,T*.05+f)));}return v*(1.-.25*n.y)+.55*smoothstep(z.y*.45,z.y*1.05,n.y)*pow(fb(n*2.6+vec2(T*.05,T*.12)),2.)*1.4;}
/* capas de pétalos, de fuera adentro */
float corola(vec2 n,vec2 z){vec2 d=(n-z*C.xy)/C.z;float r=length(d),a=atan(d.y,d.x),v=0.;for(int i=0;i<8;i++){float f=float(i),q=a*(i<4?5.:4.)*.5+f*1.1+sin(T*.16+f*.5)*.3,R0=(.66-.077*f)*(.80+.2*pow(abs(cos(q)),.55))*(1.+.035*sin(T*.5-f*.8));float e=R0-r;if(e>0.){float l=.52+.48*cos(a+2.2+.25*f);v=pow(clamp(1.-e/(.2-.014*f),0.,1.),2.1)*(.14+1.1*l*l)*(.86+.14*sin(a*64.+f*9.))+.02;v*=.62+.38*pow(abs(cos(q)),.4);}}return v;}
float oceano(vec2 n,vec2 z){float y=z.y*.40,x=n.x-z.x*C.x;vec2 m=vec2(x,n.y-y+.17*C.z);float r=length(m)/(.25*C.z);if(n.y<y){float o=r<1.?(.62+.75*(fb(m*9.+3.)-.35))*smoothstep(1.,.9,r)*(.75-.35*m.x/(.25*C.z)):0.;return o+exp(-max(0.,r-1.)*2.6)*.2*step(1.,r)+es(n,.989);}
 float k=1./(n.y-y+.028),w=ns(vec2(x*k*.9+T*.12,k*2.4+T*.55))*.6+.55*ns(vec2(x*k*2.3-T*.2,k*5.5+T*.9)),g=exp(-pow(x/(.14*C.z+.42*(n.y-y)),2.));return smoothstep(.56-.16*g,.95,w)*(.12+1.35*g)+.05*g;}
/* anillo macizo, con surcos */
float sd(vec3 p){float a=T*.32,c=cos(a),s=sin(a);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(.9+.3*sin(T*.2));s=sin(.9+.3*sin(T*.2));p.yz=mat2(c,-s,s,c)*p.yz;vec2 q=vec2(length(p.xy)-.74,p.z);float t=atan(p.y,p.x),u=atan(q.y,q.x);return length(q)-.31-.018*sin(u*8.+t*5.);}
float anillo(vec2 n,vec2 z){vec2 d=(n-z*C.xy)/C.z*2.3;if(length(d)>1.5)return es(n,.992);vec3 o=vec3(d,-2.5),p;float t=1.2,h=1.;for(int i=0;i<42;i++){p=o+vec3(0,0,t);h=sd(p);t+=h*.8;if(h<.003||t>4.2)break;}if(h>.02)return es(n,.992);vec2 e=vec2(.004,0);vec3 N=normalize(vec3(sd(p+e.xyy)-sd(p-e.xyy),sd(p+e.yxy)-sd(p-e.yxy),sd(p+e.yyx)-sd(p-e.yyx)));float l=max(0.,dot(N,normalize(vec3(-.55,-.7,-.45)))),f=pow(1.+min(0.,N.z),3.);return .02+pow(l,1.5)*.95+pow(l,22.)*.5+f*.34*max(0.,N.x+.4);}
/* luz en el fondo del agua */
float caustica(vec2 n){vec2 p=mod(n*4.4,6.2832)-250.,i=p;float c=1.;for(int k=0;k<5;k++){float t=(T*.35+23.)*(1.-3.5/float(k+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005)));}c=1.17-pow(c/5.,1.4);return min(1.1,pow(abs(c),7.)*1.1)*(.25+.95*smoothstep(.25,.65,fb(n*1.2+T*.04)));}
float fld(int k,vec2 n,vec2 z){if(k==0)return singularidad(n,z);if(k==1)return seda(n);if(k==2)return eclipse(n,z);if(k==3)return dunas(n,z);if(k==4)return mercurio(n,z);if(k==5)return ondas(n,z);if(k==6)return humo(n);if(k==7)return aurora(n,z);if(k==8)return galaxia(n,z);if(k==9)return relieve(n);if(k==10)return cristal(n);if(k==11)return tunel(n,z);if(k==12)return cascada(n,z);if(k==13)return corola(n,z);if(k==14)return oceano(n,z);if(k==15)return anillo(n,z);if(k==16)return caustica(n);return 0.;}
void main(){float g=S*.7071;vec2 id=floor(gl_FragCoord.xy)+O+.5,c=mat2(.7071,.7071,-.7071,.7071)*id*g;gl_FragColor=vec4(0);if(c.x<-g||c.y<-g||c.x>R.x+g||c.y>R.y+g)return;
 float B=min(R.x,R.y*1.15),hs=h1(id*.137);vec2 n=c/B,z=R/B;
 vec2 o=c-F.xy;float fd=length(o),fk=exp(-fd*fd/5200.)*F.z;n-=o/B*fk*.45;
 float rd=length(c-P.xy)/length(R),w=M*1.5-rd-hs*.22;float v=w>0.?fld(K1,n,z):fld(K0,n,z);if(M<1.)v+=exp(-w*w*260.)*.55*step(.001,M);
 float rp=P.z<3.?exp(-pow((length(c-P.xy)-P.z*330.)/24.,2.))*exp(-P.z*1.7):0.;v+=rp*(.22+v*.9)+fk*(.05+v*.35);
 v*=1.-smoothstep(Y.x,Y.y,(c.y+hs*14.)/R.y);v*=1.-Y.z*(1.-smoothstep(.0,1.,length((c-vec2(60.,26.))/vec2(170.,66.))));
 v*=clamp(V*2.2-hs*.8-rd*.5,0.,1.);gl_FragColor=vec4(clamp(v*(.93+.14*hs),0.,1.12)/1.12);}`,
PUNTOS=COM+`void main(){vec2 p=vec2(gl_FragCoord.x,H-gl_FragCoord.y)/D;float g=S*.7071,a=0.,e=.5/D;vec2 q=mat2(.7071,-.7071,.7071,.7071)*p/g,b=floor(q-.5);
 for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec2 k=b+vec2(i,j);float v=texture2D(X,(k-O+.5)/TS).r*1.12;float r=g*.69*sqrt(v);a=max(a,smoothstep(r+e,r-e,length(q-k-.5)*g)*smoothstep(.008,.03,v));}
 gl_FragColor=vec4(G,G,G,1.)*a;}`;
let g=null,c,A,B,tx,fb,ts=0;
const prog=f=>{const mk=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},p=g.createProgram();g.attachShader(p,mk(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(p,mk(g.FRAGMENT_SHADER,f));g.bindAttribLocation(p,0,'a');g.linkProgram(p);const U={};return{p,u:n=>n in U?U[n]:U[n]=g.getUniformLocation(p,n)}};
const init=()=>{c=document.createElement('canvas');c.width=c.height=2;g=c.getContext('webgl',{alpha:true,antialias:false});if(!g){g=0;return}ts=0;A=prog(FORMA);B=prog(PUNTOS);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  tx=g.createTexture();fb=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,tx);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();g=null})};
return(x,o)=>{if(g===null)init();if(!g)return;const W=x.canvas.width,h=x.canvas.height,rw=W/o.d,rh=h/o.d,N=Math.ceil((rw+rh)/o.s)+4,oy=Math.floor(-rw/o.s)-2;
  if(c.width<W||c.height<h){c.width=Math.max(c.width,W);c.height=Math.max(c.height,h)}
  if(N>ts){ts=N;g.texImage2D(g.TEXTURE_2D,0,g.RGBA,ts,ts,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tx,0)}
  const f=(q,n,...v)=>g['uniform'+v.length+'f'](q.u(n),...v);
  g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,N,N);g.useProgram(A.p);f(A,'R',rw,rh);f(A,'O',-2,oy);f(A,'T',o.t);f(A,'S',o.s);f(A,'M',o.m);f(A,'V',o.v);f(A,'F',...o.f);f(A,'P',...o.p);f(A,'C',...o.c,0);f(A,'Y',...o.y);g.uniform1i(A.u('K0'),o.a);g.uniform1i(A.u('K1'),o.b);g.drawArrays(g.TRIANGLES,0,3);
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.useProgram(B.p);f(B,'O',-2,oy);f(B,'TS',ts,ts);f(B,'S',o.s);f(B,'D',o.d);f(B,'H',h);f(B,'G',o.ink);g.drawArrays(g.TRIANGLES,0,3);
  x.clearRect(0,0,W,h);x.drawImage(c,0,c.height-h,W,h,0,0,W,h)}})();
/* k: nombre · o.s: paso del punto en px (número o función) · o.c: [x, y, tamaño] de la forma · o.y: desde dónde hasta dónde se apaga · o.touch: quién recibe el puntero */
function fondo(cv,k,o={}){if(!cv)return{set(){}};const x=cv.getContext('2d'),host=o.touch||cv.parentElement;let l=0,a=FI(k),b=a,m=1,v=RM?1:0,key='',fx=0,fy=0,fz=0,on=0,px=-1,py=0,pt=-9,T0=Math.random()*60;
  const mv=e=>{const r=cv.getBoundingClientRect();fx=e.clientX-r.left;fy=e.clientY-r.top;on=1},no=()=>on=0;
  if(!o.mini){host.addEventListener('pointerdown',e=>{mv(e);px=fx;py=fy;pt=performance.now()/1000});host.addEventListener('pointermove',mv);['pointerup','pointercancel','pointerleave'].forEach(t=>host.addEventListener(t,e=>{if(t!=='pointerup'||e.pointerType!=='mouse')no()}))}
  const F={get k(){return FONDOS[b][0]},set(n){const i=FI(n);if(i===b)return;a=b;b=i;m=RM?1:0;if(performance.now()/1000-pt>.6){px=cv.clientWidth*.8;py=cv.clientHeight*.3}key=''}};
  (function fr(t){if(!cv.isConnected)return;requestAnimationFrame(fr);if(t-l<(o.mini?60:15)||document.hidden)return;const light=document.documentElement.dataset.theme==='light',s=(typeof o.s==='function'?o.s():o.s)||5,d=Math.min(3,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight,k2=[w,h,d,light,b,s].join();if(!w||!h||(RM&&k2===key))return;if(l){if(cv.closest('[inert]'))return;const r=cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return}
    const dt=l?Math.min(.1,(t-l)/1000):.03;l=t;key=k2;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
    v=RM?1:Math.min(1.1,v+dt*.75);m=Math.min(1,m+dt*.8);fz+=((on?1:0)-fz)*(1-Math.exp(-dt*6));if(px<0){px=w*.8;py=h*.3}
    GLF(x,{d,t:(RM?20:t/1000)+T0,s,m,v,a,b,f:[fx,fy,fz],p:[px,py,t/1000-pt],c:o.c||[.72,.42,1],y:typeof o.y==='function'?o.y(h):o.y||[2,3,0],ink:light&&!o.dark?.1:.94})})(performance.now());return F}

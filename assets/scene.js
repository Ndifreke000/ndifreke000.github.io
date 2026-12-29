// Live 3D background: thousands of lit cubes that form 15 data visuals in turn. Plain WebGL2, no library.
{
const cv=document.getElementById('sky'),gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});
const root=document.documentElement,$=id=>document.getElementById(id),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const {sin,cos,abs,floor,PI,sqrt,min,max}=Math,T2=PI*2,fr=x=>x-floor(x),h=(i,s)=>fr(sin(i*127.1+s*311.7)*43758.5453);
let hy=-.15;const small=innerWidth<700,N=small?2000:3700;
const A=new Float32Array(N),B=new Float32Array(N),C=new Float32Array(N);for(let i=0;i<N;i++){A[i]=h(i,1);B[i]=h(i,2);C[i]=h(i,3)}
const O_=[...Array(N).keys()].sort((a,b)=>h(a,9)-h(b,9)); // shuffled, so drawing fewer cubes thins every shape evenly
const sph=(k,n)=>{const y=1-2*(k+.5)/n,r=sqrt(1-y*y),p=k*2.39996;return[cos(p)*r,y,sin(p)*r]};
// Points sampled from drawn letters
const word=(s,wide)=>{const c=document.createElement('canvas'),W=c.width=420,H=c.height=wide?130:300,x=c.getContext('2d',{willReadFrequently:true});x.font=`900 ${wide?100:270}px "Schibsted Grotesk",Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(s,W/2,H/2);const d=x.getImageData(0,0,W,H).data,P=[];for(let v=0;v<H;v+=2)for(let u=0;u<W;u+=2)if(d[(v*W+u)*4+3]>128)P.push([(u-W/2),(H/2-v)]);const m=max(...P.map(p=>abs(p[0])))||1,k=(wide?1.9:1.25)/m;return P.map(p=>[p[0]*k,p[1]*k])};
const letters=(s,wide)=>{let P;return(i,t,o)=>{P=P||word(s,wide);const p=P[floor(A[i]*P.length)];o[0]=p[0];o[1]=p[1]+.05*sin(t*2+p[0]*2.5);o[2]=(B[i]-.5)*(wide?.4:.55);o[3]=wide?.034:.045;o[4]=(p[0]+2)/4}};
const nodes=[...Array(34)].map((_,k)=>{const p=sph(k,34),r=1.1+.6*h(k,7);return p.map(v=>v*r)}),edges=[];nodes.forEach((a,i)=>nodes.map((b,j)=>[j,(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2]).filter(e=>e[0]!==i).sort((a,b)=>a[1]-b[1]).slice(0,3).forEach(e=>edges.push([i,e[0]])));
const LAY=[5,8,8,3],neu=(l,k)=>[(l-1.5)*1.05,((k+.5)/LAY[l]-.5)*2.6,.35*sin(k*2.1+l)];
// Each visual: name, background, three cube colours, position function (x, y, z, size, colour 0 to 1)
const V=[
['Bar chart',[.10,.05,.26],['#ff5d8f','#ffb443','#ffe66d'],(i,t,o)=>{const b=i%64,x=b%8,z=floor(b/8),q=floor(i/64),L=N/64/4,l=floor(q/4)/L,e=.35+1.05*(1+sin(t*1.1+x*.7)*cos(t*.7+z*.8));o[0]=(x-3.5)*.4+(q%2-.5)*.12;o[2]=(z-3.5)*.4+(floor(q/2)%2-.5)*.12;o[1]=-1.2+l*e*1.25;o[3]=.058;o[4]=l*e/2.4}],
['World of data',[.01,.12,.25],['#1de9b6','#40c4ff','#ffffff'],(i,t,o)=>{const p=sph(i,N),w=sin(p[0]*4+t)*cos(p[1]*5-t*.6)+sin(p[2]*4),u=max(0,w),r=1.5+.16*u;o[0]=p[0]*r;o[1]=p[1]*r;o[2]=p[2]*r;o[3]=.018+.03*u;o[4]=u/1.6}],
['Customer groups',[.20,.03,.17],['#ff4fa3','#ffd23f','#3ddcff'],(i,t,o)=>{const k=i%5,a=k/5*T2+t*.25,g=sqrt(-2*Math.log(A[i]+.001))*.21,p=sph(floor(B[i]*400),400);o[0]=cos(a)*1.25+p[0]*g;o[1]=sin(a*2+t*.3)*.75+p[1]*g;o[2]=sin(a)*1.25+p[2]*g;o[3]=.03+.02*C[i];o[4]=k/4}],
['Live surface',[.02,.14,.20],['#00c2ff','#7cf5c4','#fff07a'],(i,t,o)=>{const s=floor(sqrt(N)),x=(i%s)/s-.5,z=floor(i/s)/s-.5,r=sqrt(x*x+z*z);o[0]=x*4;o[2]=z*4;o[1]=.42*sin(r*13-t*2.2)*(1.15-r)+.2*sin(x*7+t);o[3]=.028;o[4]=.5+o[1]*.95}],
['Network',[.13,.04,.28],['#b388ff','#ff80ab','#ffe57f'],(i,t,o)=>{if(i%3===0){const k=floor(i/3)%34,p=sph(floor(A[i]*200),200),r=.085+.03*sin(t*3+k);o[0]=nodes[k][0]+p[0]*r;o[1]=nodes[k][1]+p[1]*r;o[2]=nodes[k][2]+p[2]*r;o[3]=.032;o[4]=.9}else{const e=edges[i%edges.length],q=fr(A[i]+t*.12),a=nodes[e[0]],b=nodes[e[1]];for(let d=0;d<3;d++)o[d]=a[d]+(b[d]-a[d])*q;o[3]=.013;o[4]=.35*q}}],
['Pattern in the code',[.02,.16,.17],['#64ffda','#ff8a65','#fff59d'],(i,t,o)=>{const k=i/N,y=(k-.5)*3.6,a=y*2.6+t*.9,s=i%2?0:PI;if(i%5===4){const q=B[i]*2-1,l=floor(k*24)/24*3.6-1.8,b=l*2.6+t*.9;o[0]=cos(b)*.8*q;o[1]=l;o[2]=sin(b)*.8*q;o[3]=.022;o[4]=1}else{o[0]=cos(a+s)*.8+(A[i]-.5)*.16;o[1]=y+(B[i]-.5)*.1;o[2]=sin(a+s)*.8+(C[i]-.5)*.16;o[3]=.036;o[4]=i%2?0:.5}}],
['Donut chart',[.24,.06,.07],['#ff6b4a','#ffc54d','#ffffff'],(i,t,o)=>{const u=A[i],s=u<.42?0:u<.7?1:u<.88?2:3,m=[.21,.56,.79,.94][s]*T2,a=u*T2*.985,p=max(0,sin(t*1.2-s*PI/2))*.32,b=B[i]*T2,r=.36*sqrt(C[i]),R=1.15+cos(b)*r;o[0]=cos(a)*R+cos(m)*p;o[1]=sin(a)*R+sin(m)*p;o[2]=sin(b)*r;o[3]=.04;o[4]=s/3}],
['Trends over time',[.03,.09,.27],['#5ce1ff','#c4ff61','#ff7ac6'],(i,t,o)=>{const k=i%6,x=floor(i/6)/(N/6),u=x*7+t*.9+k*9;o[0]=(x-.5)*4.2;o[1]=.42*sin(u*.9)+.24*sin(u*2.1+k)+.1*sin(u*4.7)+(x-.5)*.9;o[2]=(k-2.5)*.42+(C[i]-.5)*.16;o[3]=.032;o[4]=k/5}],
['Galaxy of records',[.09,.03,.19],['#7c9bff','#ff9ee5','#fff3b0'],(i,t,o)=>{const r=.12+2*A[i]**.75,a=(i%4)/4*T2+r*2.3-t*.5/(r+.35)+(B[i]-.5)*.55;o[0]=cos(a)*r;o[2]=sin(a)*r;o[1]=(C[i]-.5)*.55*Math.exp(-r)+.05*sin(a*2+t);o[3]=.015+.022*C[i];o[4]=1-A[i]**.6}],
['Neural network',[.02,.13,.29],['#4dd0ff','#ffd54f','#ff6e9c'],(i,t,o)=>{if(i%3===0){const l=floor(i/3)%4,k=floor(i/12)%LAY[l],c=neu(l,k),p=sph(floor(A[i]*300),300),r=.11+.03*sin(t*3-l*1.2+k);o[0]=c[0]+p[0]*r;o[1]=c[1]+p[1]*r;o[2]=c[2]+p[2]*r;o[3]=.028;o[4]=.5}else{const l=i%3-1+(i%2),q=fr(C[i]+t*.35),a=neu(l,floor(A[i]*LAY[l])),b=neu(l+1,floor(B[i]*LAY[l+1]));for(let d=0;d<3;d++)o[d]=a[d]+(b[d]-a[d])*q;o[3]=.013;o[4]=q}}],
['Data cube',[.22,.04,.21],['#ff5fd2','#8c7bff','#5ff2ff'],(i,t,o)=>{const s=Math.ceil(Math.cbrt(N)),x=i%s,y=floor(i/s)%s,z=floor(i/s/s),g=.16*(1+.55*sin(t*1.1)),e=(floor(y/4)-1.5)*.24*max(0,sin(t*.8));const k=2.3/s;o[0]=(x-s/2)*k+(floor(x/4)-1.5)*g*.6;o[1]=(y-s/2)*k+e;o[2]=(z-s/2)*k+(floor(z/4)-1.5)*g*.6;o[3]=.05;o[4]=(x+y+z)/s/3}],
['Open book',[.18,.09,.03],['#ffb35c','#fff4d6','#ff6f61'],(i,t,o)=>{const p=i%6,u=A[i],v=B[i]-.5;let a;if(p<4)a=p%2?.22+.05*floor(p/2):PI-.22-.05*floor(p/2);else a=.3+fr(t*.22+(p-4)*.5)*(PI-.6);const w=1.65,bend=.22*sin(u*PI);o[0]=cos(a)*u*w-sin(a)*bend*(p<4?0:.8);o[1]=-.55+sin(a)*u*w+(p<4?bend*.7:cos(a)*bend*.5);o[2]=v*2.2;o[3]=.028;o[4]=p<4?.5-.5*(floor(v*14)%2===0&&u>.15&&u<.85?1:0):.95}],
['Naira',[.02,.18,.13],['#3dffa2','#d8ff5e','#ffffff'],letters('₦',false)],
['Funnel',[.05,.10,.28],['#ff6f91','#ffc75f','#6ff7ff'],(i,t,o)=>{const k=fr(A[i]+t*.09),r=.16+1.45*(1-k)**1.7,a=B[i]*T2+t*1.2+k*7;o[0]=cos(a)*r;o[2]=sin(a)*r;o[1]=1.35-k*2.8;o[3]=.022+.018*C[i];o[4]=k}],
['Hire me',[.25,.03,.12],['#ffffff','#ffd84d','#ff8fb1'],letters('HIRE ME',true)]];
const rgb=c=>[1,3,5].map(j=>parseInt(c.slice(j,j+2),16)/255);V.forEach(v=>v[4]=v[2].map(rgb));
$('vn').textContent=V[0][0];
let cur=0,prev=0,clock=still?1.2:0,since=9,paused=still,HOLD=5.5,MORPH=1.7,boom=0,ry=.5,rx=.28,vy=0,vx=0,drag=null,mx=0,my=0;
const label=()=>{$('vn').textContent=V[cur][0];$('vc').textContent=`${cur+1} of ${V.length}`;root.style.setProperty('--hot',V[cur][2][1])};
const go=d=>{prev=cur;cur=(cur+d+V.length)%V.length;since=0;label();if(still||!gl)since=9;dirty=true};let dirty=true;
$('vp').onclick=()=>go(-1);$('vx').onclick=()=>go(1);
const pz=()=>{$('vs').textContent=paused?'Play':'Pause'};$('vs').onclick=()=>{paused=!paused;pz();dirty=true};pz();label();
if(!gl){root.classList.add('flat');$('vh').textContent='Your browser cannot show the 3D view.'}else{
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,`#version 300 es
precision highp float;layout(location=0)in vec3 v;layout(location=1)in vec3 n;layout(location=2)in vec4 p;layout(location=3)in vec3 c;
uniform vec4 R;uniform vec4 F;uniform vec2 O;uniform float tm;out vec3 col;out float dep;
vec3 rot(vec3 a){a=vec3(a.x*R.x+a.z*R.y,a.y,-a.x*R.y+a.z*R.x);return vec3(a.x,a.y*R.z-a.z*R.w,a.y*R.w+a.z*R.z);}
void main(){vec3 w=rot(p.xyz+v*p.w),N=rot(n);float z=F.z-w.z;gl_Position=vec4(w.x*F.x+O.x*z,w.y*F.y+O.y*z,(z-1.)*1.05-.1,z);
vec3 L=normalize(vec3(.5,.9,.7));float d=max(dot(N,L),0.),s=pow(max(dot(reflect(-L,N),vec3(0,0,1)),0.),12.);col=c*(.34+.78*d)+s*.3;dep=clamp((z-F.z+2.)/4.4,0.,1.);}`));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision mediump float;in vec3 col;in float dep;uniform vec3 bg;uniform float dim;out vec4 o;void main(){o=vec4(mix(mix(col,bg,dep*.72),bg,dim),1.);}`));
gl.linkProgram(pr);gl.useProgram(pr);const U=n=>gl.getUniformLocation(pr,n),uR=U('R'),uF=U('F'),uO=U('O'),ub=U('bg'),ud=U('dim');
const q=[];for(const [a,s] of [[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]]){const n=[0,0,0];n[a]=s;const f=(u,w)=>{const p=[0,0,0];p[a]=s;p[(a+1)%3]=u*s;p[(a+2)%3]=w;q.push(...p,...n)};f(-1,-1);f(1,-1);f(1,1);f(-1,-1);f(1,1);f(-1,1)}
const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(q),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);
const D=new Float32Array(N*7),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);gl.bufferData(gl.ARRAY_BUFFER,D.byteLength,gl.DYNAMIC_DRAW);
for(const [l,n,o] of [[2,4,0],[3,3,16]]){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,gl.FLOAT,false,28,o);gl.vertexAttribDivisor(l,1)}
gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);
let W,H,live=small?1300:2300,ox=0,oy=0,dm=0;const size=()=>{const r=min(devicePixelRatio||1,small?1.5:1);W=innerWidth;H=innerHeight;const hl=document.querySelector('.hero .lead')?.getBoundingClientRect(),hs=document.querySelector('.hero .side')?.getBoundingClientRect();if(hl&&hs)hy=1-(hl.bottom+hs.top+2*scrollY)/H;cv.width=W*r;cv.height=H*r;gl.viewport(0,0,cv.width,cv.height);dirty=true};size();addEventListener('resize',size);addEventListener('scroll',()=>dirty=true,{passive:true});
const ramp=(c,k,j)=>{k=k<0?0:k>1?1:k;return k<.5?c[0][j]+(c[1][j]-c[0][j])*k*2:c[1][j]+(c[2][j]-c[1][j])*(k*2-1)};
const hero=$('top');hero.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input,p,h1'))return;drag={x:e.clientX,y:e.clientY,m:0}});
addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5;if(drag){const a=e.clientX-drag.x,b=e.clientY-drag.y;drag.m+=abs(a)+abs(b);vy=a*.007;vx=b*.004;ry+=vy;rx=max(-1.2,min(1.2,rx+vx));drag.x=e.clientX;drag.y=e.clientY;dirty=true}});
addEventListener('pointerup',()=>{if(drag&&drag.m<6&&!still)boom=1;drag=null});addEventListener('pointercancel',()=>drag=null);
let OV=null;const a=[0,0,0,0,0],b=[0,0,0,0,0];let last=0,slow=0,ls=-1e9;addEventListener('scroll',()=>ls=performance.now(),{passive:true});
// 30 frames a second on the first screen, 15 behind the content, and none while the page is scrolling
const frame=now=>{requestAnimationFrame(frame);const hero=scrollY<H*.7;if(document.hidden||(!OV&&(now-last<(hero?30:62)||(!hero&&now-ls<180))))return;const raw=OV?0:(now-last)/1000,dt=min(.1,raw);last=now;
 const moving=!paused||since<MORPH||boom>.01||abs(vy)>.0005;if(!moving&&!dirty)return;dirty=false;
 if(hero&&raw>.05&&raw<.5)slow++;else slow=max(0,slow-1);if(slow>15){slow=0;if(live>1000)live=floor(live*.75);else dispatchEvent(new Event('slowpc'))}
 since+=dt;if(!paused){clock+=dt;if(since>HOLD+MORPH&&!drag)go(1)}boom*=Math.exp(-dt*1.9);if(boom<.01)boom=0;
 if(!drag){vy*=.94;vx*=.9;ry+=vy+(paused?0:dt*.22);rx+=vx+(.28-rx)*dt*.6}
 const m=since/MORPH,P=V[prev],Q=V[cur],t=clock,flat=cur===12||cur===14,fp=prev===12||prev===14;
 for(let n=0;n<live;n++){const i=O_[n];Q[3](i,t,b);let x=b[0],y=b[1],z=b[2],s=b[3],e=1;
  if(m<1.4){e=max(0,min(1,m*1.5-A[i]*.5));e=e*e*(3-2*e);if(e<1){P[3](i,t,a);const w=sin(e*PI)*.9;x=a[0]+(x-a[0])*e+(B[i]-.5)*w*2;y=a[1]+(y-a[1])*e+(C[i]-.5)*w*2;z=a[2]+(z-a[2])*e+(A[i]-.5)*w*2;s=a[3]+(s-a[3])*e}}
  if(boom){const k=boom*boom*1.6;x+=(A[i]-.5)*k*4;y+=(B[i]-.5)*k*4;z+=(C[i]-.5)*k*4}
  const j=n*7;D[j]=x;D[j+1]=y;D[j+2]=z;D[j+3]=OV&&!small?s:s*(small?1.4:1.13);for(let c=0;c<3;c++){const v=ramp(Q[4],b[4],c);D[j+4+c]=e<1?ramp(P[4],a[4],c)*(1-e)+v*e:v}}
 const g=min(1,m),bg=[0,1,2].map(c=>P[1][c]*(1-g)+Q[1][c]*g);
 const sc=scrollY/H,wide=W>900,tx=wide?.5*sin(max(0,sc-.35)*1.05):0,ty=wide?(sc<.4?-.2+sc*.5:0):sc<.5?hy+sc*2:0,td=min(.62,max(0,(sc-.35)*.9)),es=still?1:min(1,dt*5);ox+=(tx-ox)*es;oy+=(ty-oy)*es;dm+=(td-dm)*es;if(OV){ox=OV.ox??ox;oy=OV.oy??oy;dm=OV.dm??0}else if(abs(td-dm)>.004||abs(tx-ox)>.004||abs(ty-oy)>.004)dirty=true;
 // Letters sway instead of spinning, so they stay readable
 const sway=.42*sin(t*.7),yy=(flat?g:fp?1-g:0),near=Math.atan2(sin(ry),cos(ry)),yaw=(near*(1-yy)+sway*yy)+mx*.35,pit=rx*(1-yy*.7)+my*.25;
 const f=wide?2.35:2.35*max(.8,W/H*1.15),k=wide?min(1,W/H/1.5)*(sc<.4?.74+sc*.65:1):.43;gl.clearColor(...bg,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.uniform4f(uR,cos(yaw),sin(yaw),cos(pit),sin(pit));gl.uniform4f(uF,f*k*H/W,f*k,6,0);gl.uniform2f(uO,ox,oy);gl.uniform3f(ub,...bg);gl.uniform1f(ud,dm);
 gl.bufferSubData(gl.ARRAY_BUFFER,0,D,0,live*7);gl.drawArraysInstanced(gl.TRIANGLES,0,36,live);
 window.SCENE={cur,live,name:V[cur][0]}};
// Used to render stills and video: SCENE_SET(visual, previous, seconds since change, clock, turn)
window.SCENE_SET=(c,p,s,t,r,o={})=>{cur=c;prev=p;since=s;clock=t;ry=r;rx=o.rx??.28;vx=vy=0;boom=o.boom||0;live=N;paused=true;OV=o;dirty=true};
document.fonts?.load('900 100px "Schibsted Grotesk"').catch(()=>{});requestAnimationFrame(frame)}
}

// Fond néon animé (WebGL), avec repli en dégradé simple
const Fond=(()=>{
 const cv=document.getElementById('fond'); let gl,pr,U={},ok=false;
 const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
 let cible=['#330d9e','#8c1adb','#ff299e','#19f0ff'].map(rgb), fo=1, foc=1; const cur=cible.map(c=>c.slice());
 const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const FS=`precision highp float;uniform vec2 r;uniform float t,k,e,m,s,n;uniform vec3 a,b,c,d;
 float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
 mat2 R(float x){float s=sin(x),q=cos(x);return mat2(q,-s,s,q);}
 float trait(vec2 p,float ang,float pos,float w){p=R(ang)*p;float x=abs(p.x-pos);return exp(-x*x/(w*w));}
 void main(){
  vec2 u=gl_FragCoord.xy/r, q=(gl_FragCoord.xy-.5*r)/r.x;
  float g=u.y+.10*sin(q.x*2.2+t*.22)+.06*sin(q.x*5.-t*.31);
  vec3 col=mix(c,b,smoothstep(-.05,.52,g)); col=mix(col,a,smoothstep(.45,1.08,g));
  // grandes formes transparentes qui dérivent
  for(int i=0;i<5;i++){float f=float(i);
   vec2 o=vec2(sin(t*.07*(1.+f*.23)+f*2.1)*.52,cos(t*.055*(1.+f*.17)+f*1.7)*.95);
   vec2 w=R(t*.04*(f-2.)+f)*(q-o);
   float s2=.30+.09*f+.05*k; float los=abs(w.x)+abs(w.y)-s2, cer=length(w)-s2*.86, tri=max(abs(w.x)*.866+w.y*.5,-w.y)-s2*.55, vag=abs(q.y+.62-.26*f+.05*sin(q.x*5.+t*(.5+.2*f)+f*2.))-.004;
   float di=s<.5?los:s<1.5?cer:s<2.5?tri:vag, ci=length(q-o.yx*vec2(.6,1.1))-s2*.8;
   col+=(1.-n)*mix(b,d,.35)*(.055*smoothstep(.006,-.006,di)+.045*smoothstep(.006,-.006,ci))*(.7+.6*e);
   col+=(1.-n)*d*(.0016/(abs(di)+.006))*(.25+.55*k)*e*m;
  }
  // rayons néon
  float ry=0.; for(int i=0;i<4;i++){float f=float(i); float x=fract(t*(.035+.02*f)*(1.+e)+f*.31)*2.6-1.3; ry+=trait(q,.62-.41*f,x,.010+.004*f)*(.6+.4*sin(t*.7+f*2.));}
  col+=d*ry*(.16+.55*e*m+.35*k*m)*(1.-.72*n);
  // poussière d'étoiles qui monte
  for(int i=0;i<2;i++){float f=float(i),z=11.+9.*f; vec2 g2=q*z+vec2(0.,-t*(.5+.9*e)*(1.+f)); vec2 id=floor(g2); float n=h(id+f*17.);
   if(n>.80){vec2 cc=fract(g2)-.5-.3*vec2(h(id+3.)-.5,h(id+7.)-.5); float dd=length(cc); col+=vec3(1.)*(.010/(dd+.02))*smoothstep(.35,.0,dd)*(.35+.65*sin(t*3.+n*60.)*sin(t*3.+n*60.))*(.5+.8*k*m);}}
  // battement : lueur basse et latérale
  col+=mix(c,d,.4)*k*m*(.30*exp(-u.y*4.5)+.16*pow(abs(q.x)*2.,3.));
  col*=1.-.32*pow(length(vec2(q.x*1.1,(u.y-.5)*.95))*1.25,2.6);
  col=mix(col,vec3(dot(col,vec3(.3,.5,.2))),-.10);
  gl_FragColor=vec4(col+(h(gl_FragCoord.xy+t)-.5)*.012,1.);}`;
 try{
  gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});
  const S=(ty,s)=>{const x=gl.createShader(ty);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
  pr=gl.createProgram();gl.attachShader(pr,S(gl.VERTEX_SHADER,VS));gl.attachShader(pr,S(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
  for(const n of 'rtkemsnabcd')U[n]=gl.getUniformLocation(pr,n); ok=true;
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;repli()});
 }catch(e){console.warn('fond',e);ok=false;repli()}
 function repli(){cv.style.background='linear-gradient(#3a0fa8,#9a1fd6 50%,#ff2fa6)'}
 let q=.75,nu=0;
 function taille(w,h){cv.width=Math.round(w*q);cv.height=Math.round(h*q);if(ok)gl.viewport(0,0,cv.width,cv.height)}
 return{palette(c,f){cible=c.map(rgb);if(f!==undefined)fo=f},qualite(x){q=x},taille,
  dessine(t,k,e,m,dt){ for(let i=0;i<4;i++)for(let j=0;j<3;j++)cur[i][j]+=(cible[i][j]-cur[i][j])*Math.min(1,dt*2.6);
   if(!ok)return; gl.uniform2f(U.r,cv.width,cv.height);gl.uniform1f(U.t,t);gl.uniform1f(U.k,k);gl.uniform1f(U.e,e);gl.uniform1f(U.m,m);foc=fo;gl.uniform1f(U.s,foc);nu+=((fo===4?1:0)-nu)*Math.min(1,dt*1.6);gl.uniform1f(U.n,nu);
   gl.uniform3fv(U.a,cur[0]);gl.uniform3fv(U.b,cur[1]);gl.uniform3fv(U.c,cur[2]);gl.uniform3fv(U.d,cur[3]);gl.drawArrays(gl.TRIANGLES,0,3)}};
})();

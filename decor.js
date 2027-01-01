/* ---------- décors de conte : le château la nuit (fée Dragée), l'atelier du sorcier (Apprenti sorcier) ----------
   Le décor fixe est dessiné une fois ; à chaque image on ne bouge que les lumières. Tout arrive et repart en douceur. */
const Decor=(()=>{
 const cv=document.getElementById('scene'),x=cv.getContext('2d');let W=0,H=0,Q=1.25,op=0,opA=-1,genre='chateau',pret=null,nuit=0,fete=0,pair=0,reste=0,panne=false,bat=0;
 const al=(s=>()=>(s=(s*16807)%2147483647)/2147483647),doux=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)},toile=(w,h,S=Q)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*S));c.height=Math.max(1,Math.ceil(h*S));const g=c.getContext('2d');g.scale(S,S);g.lineJoin='round';return[c,g]};
 function taille(){W=innerWidth;H=innerHeight;Q=Math.min(devicePixelRatio||1,1.25);cv.width=Math.round(W*Q);cv.height=Math.round(H*Q);pret=null}
 // ---- château original : des tours, des toits pointus, un pont, des fenêtres dorées
 function prepare(){ const r=al(97),u=PW/393,sol=LY+18,C=[],F=[[],[],[]];const[cc,g]=toile(W,H);
  const mur=(h)=>{const d=g.createLinearGradient(0,h,0,sol);d.addColorStop(0,'#3a2a9c');d.addColorStop(.55,'#241670');d.addColorStop(1,'#140a48');return d};
  const trait=(c,l,b)=>{g.strokeStyle=c;g.lineWidth=l;g.shadowColor=c;g.shadowBlur=b*Q;g.stroke();g.shadowBlur=0};
  const fen=(X,Y,w,h)=>F[Math.floor(r()*3)].push([X,Y,w,h]);
  // corps crénelé
  const corps=(a,b,t,cr)=>{g.beginPath();g.moveTo(a,sol+4);g.lineTo(a,t);if(cr){const n=Math.max(2,Math.round((b-a)/(11*u))),p=(b-a)/(2*n-1);for(let i=0;i<2*n-1;i++){const y=i%2?t+5*u:t;g.lineTo(a+i*p,y);g.lineTo(a+(i+1)*p,y)}}else g.lineTo(b,t);g.lineTo(b,sol+4);g.closePath();g.fillStyle=mur(t);g.fill();trait('#a58bff',1.5*u,7)};
  const toit=(X,w,b,h,c)=>{g.beginPath();g.moveTo(X-w*.64,b+2*u);g.quadraticCurveTo(X-w*.16,b-h*.34,X,b-h);g.quadraticCurveTo(X+w*.16,b-h*.34,X+w*.64,b+2*u);g.closePath();const d=g.createLinearGradient(0,b-h,0,b);d.addColorStop(0,'#c05cff');d.addColorStop(1,'#4a1a9c');g.fillStyle=d;g.fill();trait(c||'#ff9be6',1.7*u,9);g.beginPath();g.moveTo(X,b-h);g.lineTo(X,b-h-9*u);trait('#ffe7a8',1.3*u,6);g.beginPath();g.arc(X,b-h-10*u,1.8*u,0,7);g.fillStyle='#fff3c8';g.fill()};
  const tour=(X,w,t,h,o={})=>{const a=X-w/2;corps(a,a+w,t,o.cr);if(o.col){g.beginPath();g.rect(a-3*u,t,w+6*u,5*u);g.fillStyle='#46329f';g.fill();trait('#a58bff',1.2*u,5)}if(h)toit(X,w+(o.col?6*u:0),t,h,o.c);const n=Math.floor((sol-t-20*u)/(25*u)),L=w>30*u?[-.24,.24]:[0];for(let i=0;i<n;i++)for(const k of L)if(r()<.74)fen(X+k*w,t+(18+i*25)*u,5.2*u,9.5*u)};
  const X=v=>PX+PW*v,Y=v=>sol-v*(sol-ST)/660;
  // arrière-plan
  for(const[a,w,h,t]of[[.10,24,300,52],[.315,20,352,58],[.70,22,330,56],[.90,22,262,48]])tour(X(a),w*u,Y(h),t*u,{c:'#c79bff'});
  corps(X(.03),X(.42),Y(168),1);corps(X(.60),X(.99),Y(150),1);
  // pont et arches au milieu, derrière la danseuse
  g.beginPath();g.moveTo(X(.40),Y(112));g.lineTo(X(.62),Y(112));g.lineTo(X(.62),sol+4);g.lineTo(X(.40),sol+4);g.closePath();g.fillStyle=mur(Y(112));g.fill();trait('#a58bff',1.5*u,6);
  for(let i=0;i<3;i++){const a=X(.425+.067*i),w=PW*.046;g.beginPath();g.moveTo(a,sol+4);g.lineTo(a,Y(52));g.arc(a+w/2,Y(52),w/2,Math.PI,0);g.lineTo(a+w,sol+4);g.closePath();g.fillStyle='#0b0532';g.fill();trait('#8a6bff',1.2*u,4)}
  // grandes tours
  tour(X(.20),46*u,Y(296),96*u,{col:1});tour(X(.045),34*u,Y(214),66*u,{col:1});tour(X(.36),32*u,Y(222),62*u,{col:1});
  tour(X(.815),44*u,Y(276),92*u,{col:1});tour(X(.66),30*u,Y(206),60*u,{col:1});tour(X(.965),34*u,Y(196),60*u,{col:1});
  // rosace et horloge, sur les deux grandes tours
  for(const[a,y]of[[.20,266],[.815,248]]){const o=X(a),z=Y(y);g.beginPath();g.arc(o,z,10*u,0,7);g.fillStyle='#ffe9a8';g.shadowColor='#ffc24a';g.shadowBlur=18*Q;g.fill();g.shadowBlur=0;g.strokeStyle='#5a2a9c';g.lineWidth=1.4*u;g.stroke();g.beginPath();if(a<.5){for(let i=0;i<6;i++){g.moveTo(o,z);g.lineTo(o+Math.cos(i*1.047)*10*u,z+Math.sin(i*1.047)*10*u)}}else{g.moveTo(o,z-7*u);g.lineTo(o,z);g.lineTo(o+4.5*u,z+2*u)}g.stroke()}
  // colline et lac
  g.beginPath();g.moveTo(0,sol+2);for(let i=0;i<=24;i++){const k=i/24;g.lineTo(W*k,sol-3*u+5*u*Math.sin(k*9+1)+3*u*Math.sin(k*23))}g.lineTo(W,H);g.lineTo(0,H);g.closePath();let d=g.createLinearGradient(0,sol,0,H);d.addColorStop(0,'#1a0d56');d.addColorStop(.25,'#150a52');d.addColorStop(1,'#2a1280');g.fillStyle=d;g.fill();trait('#8a6bff',1.5*u,8);
  // trois groupes de fenêtres, pour qu'elles vivent séparément
  const fe=F.map(L=>{const[c,k]=toile(W,H);k.fillStyle='#ffe08a';k.shadowColor='#ffae3a';k.shadowBlur=11*Q;for(const[a,b,w,h]of L){k.beginPath();k.moveTo(a-w/2,b+h/2);k.lineTo(a-w/2,b-h*.15);k.arc(a,b-h*.15,w/2,Math.PI,0);k.lineTo(a+w/2,b+h/2);k.closePath();k.fill();k.globalAlpha=.16;k.fillRect(a-w*.5,2*sol-b+14*u,w,h*1.8);k.globalAlpha=1}return c});
  // lune
  const R=PW*.092,[lu,l]=toile(R*6,R*6);d=l.createRadialGradient(R*3,R*3,R*.6,R*3,R*3,R*3);d.addColorStop(0,'#cfd8ff70');d.addColorStop(.35,'#9fa8ff2e');d.addColorStop(1,'#9fa8ff00');l.fillStyle=d;l.fillRect(0,0,R*6,R*6);d=l.createRadialGradient(R*2.7,R*2.7,R*.1,R*3,R*3,R);d.addColorStop(0,'#fffdf0');d.addColorStop(.8,'#e6e4ff');d.addColorStop(1,'#b9b8ff');l.beginPath();l.arc(R*3,R*3,R,0,7);l.fillStyle=d;l.fill();l.fillStyle='#a9a6ee55';for(const[a,b,k]of[[-.3,-.2,.2],[.25,.3,.26],[.35,-.35,.13],[-.2,.42,.14]]){l.beginPath();l.arc(R*(3+a),R*(3+b),R*k,0,7);l.fill()}
  // étoiles fixes, deux groupes qui scintillent
  const et=[0,1].map(()=>{const[c,k]=toile(W,sol*.72);for(let i=0;i<46;i++){const a=r()*W,b=r()*sol*.70,s=(.5+r()*r()*1.9)*u;k.globalAlpha=.5+.5*r();k.fillStyle=['#fff','#cfe0ff','#ffe6f6'][i%3];k.beginPath();k.arc(a,b,s,0,7);k.fill();if(s>1.5*u){k.globalAlpha=.5;k.fillRect(a-s*4,b-.4*u,s*8,.8*u);k.fillRect(a-.4*u,b-s*4,.8*u,s*8)}}return c});
  // bougie et flamme
  const[bo,b]=toile(22*u,64*u);d=b.createLinearGradient(4*u,0,18*u,0);d.addColorStop(0,'#c9a9ee');d.addColorStop(.4,'#fff6e6');d.addColorStop(1,'#a688d8');b.fillStyle=d;b.beginPath();b.moveTo(5*u,8*u);b.quadraticCurveTo(7*u,3*u,11*u,5*u);b.quadraticCurveTo(15*u,2*u,17*u,8*u);b.lineTo(17*u,24*u);b.quadraticCurveTo(18.5*u,30*u,16.5*u,31*u);b.lineTo(16*u,58*u);b.quadraticCurveTo(11*u,62*u,6*u,58*u);b.lineTo(6*u,20*u);b.quadraticCurveTo(3.5*u,16*u,5*u,8*u);b.fill();d=b.createLinearGradient(0,0,0,34*u);d.addColorStop(0,'#ffcf6ad0');d.addColorStop(1,'#ffcf6a00');b.globalCompositeOperation='source-atop';b.fillStyle=d;b.fillRect(0,0,22*u,40*u);
  const[fl,f]=toile(20*u,34*u);f.beginPath();f.moveTo(10*u,1*u);f.bezierCurveTo(13*u,11*u,18*u,17*u,16*u,25*u);f.bezierCurveTo(15*u,32*u,5*u,32*u,4*u,25*u);f.bezierCurveTo(2*u,17*u,8*u,12*u,10*u,1*u);d=f.createRadialGradient(10*u,24*u,1*u,10*u,20*u,17*u);d.addColorStop(0,'#fffef2');d.addColorStop(.42,'#ffe27a');d.addColorStop(.85,'#ff9a2a');d.addColorStop(1,'#ff6a2a00');f.fillStyle=d;f.fill();
  const[ha,a]=toile(120*u,120*u);d=a.createRadialGradient(60*u,60*u,0,60*u,60*u,60*u);d.addColorStop(0,'#ffd98a90');d.addColorStop(.3,'#ffb04a3c');d.addColorStop(1,'#ff9a3a00');a.fillStyle=d;a.fillRect(0,0,120*u,120*u);
  // places des bougies : surtout sur les côtés, trois profondeurs
  const B=[];for(let i=0;i<20;i++){const c=i%2,z=[.62,.82,1.05][i%3];B.push({x:PX+PW*(c?.60+.37*r():.03+.37*r()),y:sol*(.17+.33*((i*.382+.1*r())%1)),z,p:r()*6.28,q:.45+.35*r(),s:i<12?i*.055:2+(i-12)*.10,l:0})}B.sort((m,n)=>m.z-n.z);
  pret={cc,fe,lu,R,et,bo,fl,ha,B,u,sol} }
 const files=[],feux=[];
 function filante(f){if(files.length>5)return;const g=Math.random()<.5?1:-1;files.push({x:PX+PW*(g>0?-.05+.5*Math.random():1.05-.5*Math.random()),y:H*(.04+.26*Math.random()),vx:g*PW*(1.0+.5*Math.random()),vy:H*(.22+.12*Math.random()),t:0,d:.75+.35*Math.random(),f})}
 function bouquetEtoiles(){const X=PX+PW*(.14+.72*Math.random()),Y=H*(.12+.24*Math.random()),c=['#ffe27a','#ff9be6','#9df4ff','#d3b8ff'][Math.floor(Math.random()*4)],n=S.doux?12:26;for(let i=0;i<n&&feux.length<130;i++){const a=i/n*6.283+Math.random()*.2,v=PW*(.16+.20*Math.random());feux.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,d:1.1+.6*Math.random(),c,s:.9+1.3*Math.random()})}}
 // gerbes d'étoiles du final
 function etincelles(dt,t,u){for(let i=feux.length-1;i>=0;i--){const s=feux[i];s.t+=dt;if(s.t>s.d){feux.splice(i,1);continue}const w=Math.exp(-dt*1.9);s.vx*=w;s.vy=s.vy*w+H*.045*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const q=1-s.t/s.d;x.globalAlpha=q*(.7+.3*Math.sin(t*22+i));x.fillStyle=s.c;x.beginPath();x.arc(s.x,s.y,s.s*u*(.6+.7*q),0,7);x.fill()}}
 // ==================== L'atelier du sorcier : fioles, chaudron, escalier, et des balais qui se multiplient ====================
 function prepareA(){ const r=al(53),u=PW/393,sol=LY+18,X=v=>PX+PW*v,Y=v=>sol-v*(sol-ST)/660,F=[[],[],[]];const[cc,g]=toile(W,H);
  const trait=(c,l,b,k=g)=>{k.strokeStyle=c;k.lineWidth=l*u;k.shadowColor=c;k.shadowBlur=b*Q;k.stroke();k.shadowBlur=0};
  let d=g.createLinearGradient(0,0,0,sol);d.addColorStop(0,'#04102e66');d.addColorStop(.35,'#061a40b8');d.addColorStop(1,'#08224ce0');g.fillStyle=d;g.fillRect(0,0,W,H);
  // pierres du mur
  for(let y=Y(620),i=0;y<sol;y+=24*u,i++)for(let a=-1;a<11;a++){if(r()<.55)continue;const bx=PX+(a+(i%2)*.5)*44*u,w=(34+r()*6)*u;rr(g,bx,y,w,18*u,4*u);g.fillStyle=`rgba(90,190,230,${.03+.05*r()})`;g.fill();g.strokeStyle=`rgba(125,233,255,${.07+.09*r()})`;g.lineWidth=u;g.stroke()}
  // grande fenêtre gothique, avec la nuit derrière
  const fx=X(.5),fw=PW*.21,fb=Y(292),ft=Y(520),ogive=(k,w,b,t)=>{k.beginPath();k.moveTo(fx-w,b);k.lineTo(fx-w,t);k.quadraticCurveTo(fx-w,t-w*1.05,fx,t-w*1.65);k.quadraticCurveTo(fx+w,t-w*1.05,fx+w,t);k.lineTo(fx+w,b);k.closePath()};
  ogive(g,fw+9*u,fb+7*u,ft);g.fillStyle='#0c2c5e';g.fill();trait('#5fd0ff',1.8,9);ogive(g,fw,fb,ft);d=g.createLinearGradient(0,ft-fw*1.6,0,fb);d.addColorStop(0,'#0a1a6a');d.addColorStop(.6,'#3a2fae');d.addColorStop(1,'#a04ad0');g.fillStyle=d;g.fill();
  g.save();ogive(g,fw,fb,ft);g.clip();for(let i=0;i<34;i++){g.globalAlpha=.4+.6*r();g.fillStyle=i%4?'#fff':'#ffe6a8';g.beginPath();g.arc(fx+(r()-.5)*2*fw,ft-fw*1.5+r()*(fb-ft+fw*1.2),(.5+1.3*r()*r())*u,0,7);g.fill()}g.globalAlpha=1;
  g.beginPath();g.arc(fx+fw*.42,ft-fw*.30,17*u,0,7);g.fillStyle='#fff6d8';g.shadowColor='#ffe9a8';g.shadowBlur=26*Q;g.fill();g.shadowBlur=0;
  g.beginPath();g.moveTo(fx-fw,fb);for(let i=0;i<=8;i++)g.lineTo(fx-fw+i*fw/4,fb-(8+18*r())*u-(i%3===1?16*u:0));g.lineTo(fx+fw,fb);g.fillStyle='#120a48';g.fill();g.restore();
  g.beginPath();g.moveTo(fx,fb);g.lineTo(fx,ft-fw*1.65);for(const k of[.33,.68]){g.moveTo(fx-fw,fb+(ft-fb)*k);g.lineTo(fx+fw,fb+(ft-fb)*k)}g.moveTo(fx-fw,ft);g.quadraticCurveTo(fx-fw*.2,ft-fw*.5,fx,ft-fw*1.65);g.moveTo(fx+fw,ft);g.quadraticCurveTo(fx+fw*.2,ft-fw*.5,fx,ft-fw*1.65);trait('#8fe3ff',1.5,6);ogive(g,fw,fb,ft);trait('#c8f4ff',1.8,10);
  // étagères et fioles
  const COL=['#3dffd0','#ff6fd6','#ffc94a','#8f9bff','#9dff6a','#ff8a5a'];
  const fiole=(a,b,w,h,f,c)=>{const P=k=>{k.beginPath();const n=w*.20,e=h*.36;if(f===0){k.arc(a,b-w*.5,w*.5,-1.1,Math.PI+1.1);k.lineTo(a-n,b-h);k.lineTo(a+n,b-h)}else if(f===1){k.moveTo(a-n,b-h);k.lineTo(a-n,b-h+e);k.lineTo(a-w*.5,b-2*u);k.lineTo(a+w*.5,b-2*u);k.lineTo(a+n,b-h+e);k.lineTo(a+n,b-h)}else{k.moveTo(a-n,b-h);k.lineTo(a-n,b-h+e*.6);k.quadraticCurveTo(a-w*.42,b-h+e*.7,a-w*.42,b-h*.45);k.lineTo(a-w*.42,b-1*u);k.lineTo(a+w*.42,b-1*u);k.lineTo(a+w*.42,b-h*.45);k.quadraticCurveTo(a+w*.42,b-h+e*.7,a+n,b-h+e*.6);k.lineTo(a+n,b-h)}k.closePath()};
   P(g);g.fillStyle='#0a2a55b0';g.fill();g.save();P(g);g.clip();g.fillStyle=c+'70';g.fillRect(a-w,b-h*.56,2*w,h);g.restore();P(g);trait(c,1.4,7);g.fillStyle='#e8c48a';g.fillRect(a-w*.17,b-h-4*u,w*.34,5*u);F[Math.floor(r()*3)].push([P,a,b,w,h,c])};
  const planche=(a,b,y,n)=>{g.beginPath();g.rect(a,y,b-a,6*u);g.fillStyle='#4a2c6a';g.fill();trait('#c79bff',1.3,5);for(const k of[.12,.88]){g.beginPath();g.moveTo(a+(b-a)*k,y+6*u);g.lineTo(a+(b-a)*k,y+17*u);g.lineTo(a+(b-a)*(k<.5?k+.12:k-.12),y+6*u);trait('#c79bff',1.1,3)}let p=a+9*u;for(let i=0;i<n;i++){const s=(b-a-14*u)/n,w=Math.min(s*.82,(15+9*r())*u);if(r()<.24){for(let j=0;j<3;j++){const h=(22+8*r())*u;g.beginPath();g.rect(p+j*7*u,y-h,6*u,h);g.fillStyle=['#3a2a8a','#7a2a7a','#1a5a7a'][j];g.fill();trait(['#a58bff','#ff8fd6','#7de9ff'][j],1,3)}}else fiole(p+s*.42,y,w,(28+15*r())*u,Math.floor(r()*3),COL[Math.floor(r()*6)]);p+=s}};
  planche(X(.02),X(.26),Y(238),4);planche(X(.02),X(.23),Y(318),3);planche(X(.02),X(.26),Y(398),4);planche(X(.76),X(.98),Y(424),4);planche(X(.79),X(.98),Y(502),3);
  // escalier de pierre, l'eau le dévalera
  const M=[];let ex=X(1.02),ey=Y(330);M.push([ex,ey]);for(let i=0;i<8;i++){const w=PW*(.052),h=(Y(18)-Y(330))/8;ex-=w;M.push([ex,ey]);ey+=h;M.push([ex,ey])}M.push([ex-PW*.03,ey]);
  g.beginPath();g.moveTo(X(1.04),sol+4);M.forEach(p=>g.lineTo(p[0],p[1]));g.lineTo(M[M.length-1][0],sol+4);g.closePath();d=g.createLinearGradient(0,Y(330),0,sol);d.addColorStop(0,'#1f4a7e');d.addColorStop(1,'#0c2450');g.fillStyle=d;g.fill();trait('#5fb8ff',1.6,7);
  g.beginPath();g.moveTo(X(.845),sol+3);g.lineTo(X(.845),Y(84));g.quadraticCurveTo(X(.845),Y(128),X(.905),Y(134));g.quadraticCurveTo(X(.965),Y(128),X(.965),Y(84));g.lineTo(X(.965),sol+3);g.closePath();d=g.createLinearGradient(0,Y(134),0,sol);d.addColorStop(0,'#ffb04a');d.addColorStop(1,'#a03a6a');g.fillStyle='#2a1038';g.fill();g.globalAlpha=.55;g.fillStyle=d;g.fill();g.globalAlpha=1;trait('#ffcf7a',1.6,10);g.beginPath();g.moveTo(X(.905),sol);g.lineTo(X(.905),Y(134));g.moveTo(X(.845),Y(60));g.lineTo(X(.965),Y(60));trait('#ffcf7a',1,4);
  // dallage
  d=g.createLinearGradient(0,sol,0,H);d.addColorStop(0,'#0e2c5c');d.addColorStop(1,'#061436');g.fillStyle=d;g.fillRect(0,sol,W,H-sol);g.beginPath();g.moveTo(0,sol);g.lineTo(W,sol);for(let i=0;i<=8;i++){const a=(i-4)/4;g.moveTo(X(.5)+a*PW*.55,sol);g.lineTo(X(.5)+a*PW*1.05,H)}for(const k of[26,62,112]){g.moveTo(0,sol+k*u);g.lineTo(W,sol+k*u)}g.globalAlpha=.5;trait('#4a9ae0',1,3);g.globalAlpha=1;
  // chaudron
  const hx=X(.155),hy=sol-2*u;g.beginPath();g.moveTo(hx-37*u,hy-58*u);g.bezierCurveTo(hx-58*u,hy-18*u,hx-36*u,hy-3*u,hx,hy-3*u);g.bezierCurveTo(hx+36*u,hy-3*u,hx+58*u,hy-18*u,hx+37*u,hy-58*u);g.closePath();d=g.createLinearGradient(hx-50*u,0,hx+50*u,0);d.addColorStop(0,'#123a4a');d.addColorStop(.35,'#1d5a66');d.addColorStop(1,'#0a2038');g.fillStyle=d;g.fill();trait('#6affd8',1.7,9);for(const k of[-26,26]){g.beginPath();g.moveTo(hx+k*u,hy-9*u);g.lineTo(hx+k*1.25*u,hy+5*u);trait('#6affd8',2.4,5)}
  g.beginPath();g.ellipse(hx,hy-58*u,42*u,9*u,0,0,7);g.fillStyle='#39ffb8';g.shadowColor='#39ffb8';g.shadowBlur=24*Q;g.fill();g.shadowBlur=0;trait('#eafff6',1.5,8);
  // lumière des fioles, trois groupes qui respirent
  const fe=F.map(L=>{const[c,k]=toile(W,H);for(const[P,a,b,w,h,cl]of L){k.save();P(k);k.clip();k.fillStyle=cl;k.fillRect(a-w,b-h*.56,2*w,h);k.restore();const z=k.createRadialGradient(a,b-h*.3,0,a,b-h*.3,w*1.7);z.addColorStop(0,cl+'66');z.addColorStop(1,cl+'00');k.fillStyle=z;k.fillRect(a-2*w,b-h*.3-2*w,4*w,4*w)}return c});
  // cercle magique qui tourne derrière la danseuse
  const R=PW*.40,[ro,m]=toile(R*2.3,R*2.3,Math.min(Q,1));m.translate(R*1.15,R*1.15);const tm=(c,l,b)=>{m.strokeStyle=c;m.lineWidth=l*u;m.shadowColor=c;m.shadowBlur=b;m.stroke();m.shadowBlur=0};m.beginPath();m.arc(0,0,R,0,7);tm('#ffe7ae',3,14);m.beginPath();m.arc(0,0,R*.80,0,7);tm('#ffe09a',2.2,11);m.beginPath();for(let i=0;i<=7;i++){const a=i*3*6.28319/7-1.5708;m[i?'lineTo':'moveTo'](Math.cos(a)*R*.80,Math.sin(a)*R*.80)}tm('#ff9be6',1.9,11);
  for(let i=0;i<14;i++){m.save();m.rotate(i*6.28319/14);m.translate(0,-R*.90);const s=8*u;m.beginPath();const z=i%7;if(z===0){m.arc(0,0,s*.6,0,7);m.moveTo(0,-s);m.lineTo(0,s)}else if(z===1){m.moveTo(-s*.7,s*.8);m.lineTo(0,-s*.8);m.lineTo(s*.7,s*.8);m.moveTo(-s*.4,s*.2);m.lineTo(s*.4,s*.2)}else if(z===2){m.arc(s*.2,0,s*.8,.9,5.4)}else if(z===3){m.moveTo(-s*.7,-s*.7);m.lineTo(s*.7,-s*.7);m.lineTo(-s*.7,s*.7);m.lineTo(s*.7,s*.7)}else if(z===4){m.moveTo(0,s);m.lineTo(0,-s);m.moveTo(-s*.7,-s*.2);m.lineTo(0,-s);m.lineTo(s*.7,-s*.2)}else if(z===5){m.moveTo(-s*.8,0);m.quadraticCurveTo(-s*.4,-s,0,0);m.quadraticCurveTo(s*.4,s,s*.8,0)}else{m.rect(-s*.5,-s*.5,s,s);m.moveTo(0,0);m.arc(0,0,s*.15,0,7)}tm('#fff6d8',2.4,10);m.restore()}
  // un balai : manche, liens, brins, deux yeux ; le seau pend à part
  const[ba,b]=toile(64*u,152*u,Q*1.15);b.lineCap='round';const tb=(c,l,k)=>{b.strokeStyle=c;b.lineWidth=l*u;b.shadowColor=c;b.shadowBlur=k*Q;b.stroke();b.shadowBlur=0};b.beginPath();b.moveTo(32*u,70*u);b.lineTo(36*u,8*u);tb('#7a3f1c',7,0);b.beginPath();b.moveTo(29*u,70*u);b.lineTo(33*u,7*u);b.quadraticCurveTo(36*u,3*u,39.5*u,7.5*u);b.lineTo(35.5*u,70*u);tb('#ffdf9a',1.5,6);
  b.beginPath();b.moveTo(25*u,68*u);b.quadraticCurveTo(13*u,104*u,9*u,144*u);b.quadraticCurveTo(32*u,151*u,55*u,144*u);b.quadraticCurveTo(51*u,104*u,39*u,68*u);b.closePath();d=b.createLinearGradient(0,68*u,0,146*u);d.addColorStop(0,'#ffcf6a');d.addColorStop(.6,'#e88a2e');d.addColorStop(1,'#a8481e');b.fillStyle=d;b.fill();tb('#ffc24d',1.9,9);b.beginPath();for(const[a,c]of[[28,17],[31,26],[33,38],[36,47]]){b.moveTo(a*u,84*u);b.quadraticCurveTo((a+c)/2*u,110*u,c*u,143*u)}b.globalAlpha=.55;tb('#fff0b8',1.1,0);b.globalAlpha=1;
  for(const y of[71,78]){b.beginPath();b.moveTo((24.5-(y-71)*.2)*u,y*u);b.quadraticCurveTo(32*u,(y+3)*u,(39.5+(y-71)*.2)*u,y*u);tb('#ff5fb8',3.4,6)}
  for(const a of[25.5,38.5]){b.beginPath();b.ellipse(a*u,98*u,4.6*u,6*u,0,0,7);b.fillStyle='#fff';b.shadowColor='#fff';b.shadowBlur=7*Q;b.fill();b.shadowBlur=0;b.beginPath();b.arc((a+1)*u,99*u,2.3*u,0,7);b.fillStyle='#2a0a4a';b.fill()}b.beginPath();b.arc(32*u,108*u,4*u,.25,2.9);tb('#7a2a1a',1.5,0);
  const[se,s]=toile(44*u,56*u,Q*1.15);s.beginPath();s.moveTo(9*u,26*u);s.quadraticCurveTo(22*u,-20*u,35*u,26*u);s.strokeStyle='#cfe8ff';s.lineWidth=1.6*u;s.stroke();s.beginPath();s.moveTo(6*u,25*u);s.lineTo(11*u,51*u);s.quadraticCurveTo(22*u,55*u,33*u,51*u);s.lineTo(38*u,25*u);s.closePath();d=s.createLinearGradient(6*u,0,38*u,0);d.addColorStop(0,'#1f6ad0');d.addColorStop(.4,'#5ab4ff');d.addColorStop(1,'#1a3f9a');s.fillStyle=d;s.fill();s.strokeStyle='#9df0ff';s.lineWidth=1.7*u;s.shadowColor='#4fd8ff';s.shadowBlur=8*Q;s.stroke();s.beginPath();s.ellipse(22*u,25*u,16*u,4*u,0,0,7);s.fillStyle='#c8fffb';s.fill();s.shadowBlur=0;s.beginPath();s.moveTo(8*u,36*u);s.quadraticCurveTo(22*u,40*u,36*u,36*u);s.lineWidth=1.2*u;s.stroke();
  // lanterne
  const[la,l]=toile(40*u,58*u);l.beginPath();l.moveTo(20*u,0);l.lineTo(20*u,10*u);l.moveTo(11*u,16*u);l.lineTo(20*u,9*u);l.lineTo(29*u,16*u);l.closePath();l.strokeStyle='#ffd98a';l.lineWidth=1.8*u;l.stroke();rr(l,10*u,16*u,20*u,30*u,5*u);l.fillStyle='#5a2a1a80';l.fill();l.stroke();l.beginPath();l.ellipse(20*u,33*u,5*u,9*u,0,0,7);l.fillStyle='#fff3c0';l.shadowColor='#ffae3a';l.shadowBlur=14*Q;l.fill();l.fill();l.shadowBlur=0;
  const[ha,a]=toile(120*u,120*u);d=a.createRadialGradient(60*u,60*u,0,60*u,60*u,60*u);d.addColorStop(0,'#ffe2a890');d.addColorStop(.3,'#ffb86a3c');d.addColorStop(1,'#ff9a3a00');a.fillStyle=d;a.fillRect(0,0,120*u,120*u);
  // dix balais : deux rangs, chacun son tour
  const B=[[0,.18],[1,.62],[0,.70],[0,.44],[1,.20],[1,.92],[0,.96],[1,.42],[0,.57],[1,.77],[1,.06],[0,.31],[1,.52]].map(([av,p],i)=>({av,p,z:av?.74:1.02,f:i*1.7,l:0}));
  pret={cc,fe,ro,R,ba,se,la,ha,B,M,u,sol,hx,hy,d:[],b:[],eau:0,pas:0,bx:bT} }
 function dessineA(dt,t,o,jeu,joue,P,v,k){ const u=o.u,fi=fete>.5||mode==='final',z=joue?bT:(o.bx=o.bx||0);if(joue)o.bx=bT;
  const fr=z-Math.floor(z),q=clamp(fr/.62,0,1),av=Math.floor(z)+q*q*(3-2*q),saut=Math.sin(Math.PI*q),tasse=fr>.62?Math.exp(-(fr-.62)*13):0;
  const but=!jeu||fi?0:[0,0,.16,.42,.80][v];o.eau+=(but-o.eau)*(1-Math.exp(-dt*(but<o.eau?(fi?2.6:1.1):.42)));const eau=o.eau,surf=o.sol+30*u-eau*H*.30,nb=!jeu||fi?0:[1,1,3,7,13][v];
  x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(o.cc,0,0,W,H);
  x.globalCompositeOperation='lighter';o.fe.forEach((c,i)=>{x.globalAlpha=clamp(.26+.30*nuit+.20*Math.sin(t*(.8+.27*i)+i*2.1)+.26*k*nuit+.30*fete,0,1);x.drawImage(c,0,0,W,H)});
  // lanternes qui se balancent
  [[.33,92,1],[.70,62,.8],[.93,118,1.1]].forEach(([a,h,s],i)=>{const X=PX+PW*a,y=ST+(h+64)*u,an=.07*Math.sin(t*(.9+.15*i)+i*2)+.05*saut*(i%2?1:-1)*nuit;x.save();x.translate(X,ST+40*u);x.rotate(an);x.globalAlpha=.6;x.strokeStyle='#ffd98a';x.lineWidth=1.2*u;x.beginPath();x.moveTo(0,-60*u);x.lineTo(0,y-ST-40*u);x.stroke();x.globalAlpha=.55+.25*k;const g=(120+24*k)*u*s;x.drawImage(o.ha,-g/2,y-ST-40*u+30*u*s-g/2,g,g);x.globalAlpha=1;x.drawImage(o.la,-20*u*s,y-ST-40*u,40*u*s,58*u*s);x.restore()});
  // cercle magique
  const ce=clamp((nuit-.42)*1.7,0,.85)+.35*fete;if(ce>.02){const s=o.R*2.3*(1+.03*k+.25*fete*(mode==='final'?1:.4));x.save();x.translate(PX+PW/2,o.sol-236*u);x.rotate(t*.16);x.globalAlpha=ce*(.55+.45*k);x.drawImage(o.ro,-s/2,-s/2,s,s);x.restore()}
  // l'eau dévale l'escalier
  const ca=clamp(eau*3-.2,0,1);if(ca>.02){x.lineJoin='round';x.lineCap='round';for(const[w,c,a,ds,vi]of[[9,'#1fa8ff',.34,0,0],[5,'#5ff0ff',.55,[16,13],150],[2,'#ffffff',.75,[7,24],210]]){x.beginPath();o.M.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]-2*u));x.setLineDash(ds?ds.map(n=>n*u):[]);x.lineDashOffset=-t*vi*u;x.globalAlpha=ca*a;x.strokeStyle=c;x.lineWidth=w*u;x.stroke()}x.setLineDash([])}
  // bulles du chaudron
  if(Math.random()<dt*(3+9*nuit)&&o.b.length<26)o.b.push({x:o.hx+(Math.random()-.5)*62*u,y:o.hy-58*u,r:(2+5*Math.random())*u,t:0,d:1.3+1.4*Math.random(),p:Math.random()*6});
  for(let i=o.b.length-1;i>=0;i--){const b=o.b[i];b.t+=dt;if(b.t>b.d){o.b.splice(i,1);continue}const f=b.t/b.d;x.globalAlpha=Math.sin(Math.PI*Math.min(1,f*1.05))*.9;x.strokeStyle=i%3?'#8fffdc':'#ffd0f0';x.lineWidth=1.3*u;x.beginPath();x.arc(b.x+7*u*Math.sin(b.t*3+b.p),b.y-f*105*u,b.r*(.7+.5*f),0,7);x.stroke()}
  // vagues : un rang derrière les balais, un rang devant
  const vague=(y0,A,ph,c0,c1,a,cr)=>{if(a<.02)return;x.beginPath();for(let i=0;i<=26;i++){const X=W*i/26,Y=y0+A*(Math.sin(X/u*.021+t*1.5+ph)+.55*Math.sin(X/u*.043-t*2.1+ph*2)-.5*k*Math.cos(X/u*.03+ph));x[i?'lineTo':'moveTo'](X,Y)}x.globalCompositeOperation='lighter';x.strokeStyle=cr;x.globalAlpha=a*.30;x.lineWidth=8*u;x.stroke();x.globalAlpha=a*.95;x.lineWidth=2*u;x.stroke();x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.globalCompositeOperation='source-over';const d=x.createLinearGradient(0,y0,0,y0+H*.34);d.addColorStop(0,c0);d.addColorStop(1,c1);x.fillStyle=d;x.globalAlpha=a;x.fill()};
  const ea=clamp(eau*6,0,1),A=(3+7*eau)*u;
  const L=PW+150*u,rang=r=>{for(let i=0;i<o.B.length;i++){const c=o.B[i];if(c.av!==r)continue;const on=i<nb?1:0;c.l+=(on-c.l)*(1-Math.exp(-dt*(on?2.6:2.2)));if(c.l<.02)continue;
    const sens=c.av?-1:1,X=PX-75*u+(((c.p*L+sens*av*36*u)%L)+L)%L,flot=clamp((o.sol-surf)/(30*u),0,1),s=c.z*u*(.35+.65*c.l),base=Math.min(o.sol-(c.av?34:-3)*u,surf+(c.av?4:22)*u+4*u*Math.sin(t*2+c.f)),Y=base-saut*(1-.55*flot)*(c.av?17:25)*u*c.l,ro=sens*.07*saut+.05*Math.sin(t*1.7+c.f)*(1+flot),sy=1+.07*saut-.12*tasse,sx=1-.04*saut+.09*tasse;
    x.save();x.translate(X,Y);x.rotate(ro);x.scale(s/u*sx*sens,s/u*sy);x.globalCompositeOperation='source-over';x.globalAlpha=Math.min(1,c.l*1.4)*(c.av?.82:1);x.drawImage(o.ba,-32*u,-148*u,64*u,152*u);x.translate(5*u,-136*u);x.rotate(-ro+.20*Math.sin(z*Math.PI+c.f*.3)*(joue?1:.3));x.drawImage(o.se,-6*u,-3*u,44*u,56*u);x.restore();
    if(joue&&c.l>.7&&Math.floor(z)!==o.pas&&o.d.length<70)for(let j=0;j<(S.doux?1:3);j++)o.d.push({x:X+sens*22*u,y:Y-104*s,vx:(sens*30+(Math.random()-.5)*70)*u,vy:-(60+90*Math.random())*u,t:0,r:(1.2+1.9*Math.random())*u})}};
  vague(surf-9*u,A,0,'#1a78d8a8','#0a2a80c8',ea*.85,'#5fd8ff');rang(1);rang(0);o.pas=Math.floor(z);
  x.globalCompositeOperation='lighter';x.fillStyle='#b8fbff';for(let i=o.d.length-1;i>=0;i--){const d=o.d[i];d.t+=dt;d.vy+=420*u*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;if(d.t>1.1||d.y>Math.max(surf,o.sol-40*u)){o.d.splice(i,1);continue}x.globalAlpha=.9*(1-d.t/1.1);x.beginPath();x.ellipse(d.x,d.y,d.r*.8,d.r*1.25,0,0,7);x.fill()}
  vague(surf+12*u,A*1.15,2.2,'#2fc8e88c','#123a9ab8',ea*.92,'#b8fff6');
  x.globalCompositeOperation='lighter';etincelles(dt,t,u);
  if(fete>.02){const X=PX+PW/2,y=o.sol-430*u,g=x.createRadialGradient(X,y,0,X,y,H*.62);g.addColorStop(0,'#fff6d0');g.addColorStop(.3,'#ffd98a88');g.addColorStop(1,'#ffd98a00');x.globalAlpha=fete*(.26+.12*k);x.fillStyle=g;x.fillRect(0,0,W,H)}
  x.globalAlpha=1;x.globalCompositeOperation='source-over' }
 function trace(dt,t){ const ici=G&&G.part&&G.m&&G.m.decor&&['jeu','bande','final','compte','rate','pause'].includes(mode);if(ici&&G.m.decor!==genre&&op===0){genre=G.m.decor;pret=null}
  const jeu=ici&&G.m.decor===genre,but=jeu?1:0;
  op+=(but-op)*(1-Math.exp(-dt*(but?1.5:4)));if(!but&&op<.012)op=0;if(Math.abs(op-opA)>.004||op===0&&opA!==0){cv.style.opacity=op.toFixed(3);opA=op}if(op===0){files.length=feux.length=0;return}
  if(Danse.niveau()>=2&&(pair^=1)){reste=dt;return}dt+=reste;reste=0;if(!pret)genre==='atelier'?prepareA():prepare();
  const P=jeu?G.part:null,joue=jeu&&mode==='jeu',v=joue?P.zone(bT)[2]:1,k=joue?(1-(bT-Math.floor(bT)))**2:.3*(.5+.5*Math.sin(t*2));let fi=0;
  if(P){if(P.fe===undefined){const L=P.parts.filter(o=>o[1]!=='end');P.fe=genre==='atelier'?L[L.length-1][0]:Math.max(L[L.length-1][0],P.fin-60)}fi=mode==='final'||joue&&(G.tour>0||G.mode!=='infini'&&bT>=P.fe)?1:0}
  fete+=(fi-fete)*(1-Math.exp(-dt*1.1));nuit+=((v<=1?.35:v<=3?.7:1)-nuit)*(1-Math.exp(-dt*1.4));
  const b=joue?Math.floor(bT):-1;if(b!==bat&&b>=0){bat=b;const pas=v>=4?4:v>=2?8:12;if(b%pas===0&&genre==='chateau')filante(1);if(fi&&b%4===2)bouquetEtoiles()}else if(jeu&&mode==='final'&&Math.random()<dt*2.6)bouquetEtoiles();
  const o=pret,u=o.u;x.setTransform(Q,0,0,Q,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);if(genre==='atelier')return dessineA(dt,t,o,jeu,joue,P,v,k);
  o.et.forEach((c,i)=>{x.globalAlpha=.55+.40*Math.sin(t*(.9+.35*i)+i*2.4);x.drawImage(c,0,0,W,o.sol*.72)});
  x.globalAlpha=1;const mx=PX+PW*.885,my=Math.max(ST+104,H*.18)+3*Math.sin(t*.2);x.drawImage(o.lu,mx-3*o.R,my-3*o.R,6*o.R,6*o.R);
  x.globalCompositeOperation='lighter';x.lineCap='round';
  for(let i=files.length-1;i>=0;i--){const s=files[i];s.t+=dt;if(s.t>s.d){files.splice(i,1);continue}const q=s.t/s.d,a=Math.sin(Math.PI*q),X=s.x+s.vx*s.t,Y=s.y+s.vy*s.t,l=.17;const d=x.createLinearGradient(X,Y,X-s.vx*l,Y-s.vy*l);d.addColorStop(0,'#ffffff');d.addColorStop(.25,'#ffe9b0');d.addColorStop(1,'#9fb4ff00');x.globalAlpha=a;x.strokeStyle=d;x.lineWidth=2.4*u;x.beginPath();x.moveTo(X,Y);x.lineTo(X-s.vx*l,Y-s.vy*l);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(X,Y,2.2*u,0,7);x.fill()}
  etincelles(dt,t,u);
  x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(o.cc,0,0,W,H);
  x.globalCompositeOperation='lighter';o.fe.forEach((c,i)=>{x.globalAlpha=clamp(.30+.34*nuit+.16*Math.sin(t*(.55+.2*i)+i*2.1)+.22*k*nuit+.25*fete,0,1);x.drawImage(c,0,0,W,H)});
  // reflets sur le lac
  for(let i=0;i<9;i++){const y=o.sol+(16+i*15)*u,a=.5+.5*Math.sin(t*(.8+.07*i)+i*1.7);if(y>H)break;x.globalAlpha=(.05+.13*a)*(1+.5*k);x.fillStyle=i%3?'#b9a4ff':'#ffd98a';const w=PW*(.10+.20*a);x.fillRect(PX+PW*((i*.37+.02*Math.sin(t*.4+i))%1)-w/2,y,w,1.5*u)}
  // bougies : elles s'allument une à une, d'autres arrivent quand la musique monte
  const T=jeu?(joue||mode==='final'?1.25*nuit+1.3*fete:.6):0;
  for(const c of o.B){const on=T*1.9>c.s?1:0;c.l+=(on-c.l)*(1-Math.exp(-dt*(on?1.3:.8)));if(c.l<.02)continue;const z=c.z*u,X=c.x+5*u*Math.sin(t*c.q*.6+c.p),Y=c.y+(7*Math.sin(t*c.q+c.p*1.7)+(1-c.l)*46)*u,a=1+.10*Math.sin(t*11+c.p*3)+.06*Math.sin(t*17.3+c.p)+.16*k*nuit,i=c.z>1?1:c.z>.7?.86:.66;
   x.globalCompositeOperation='source-over';x.globalAlpha=c.l*i;x.drawImage(o.bo,X-11*z,Y,22*z,64*z);x.globalCompositeOperation='lighter';x.globalAlpha=c.l*i*(.62+.38*k*nuit);const g=120*z*(.86+.14*a);x.drawImage(o.ha,X-g/2,Y-13*z-g/2,g,g);x.globalAlpha=c.l*i;const fh=34*z*a*.82,fw=20*z*.72;x.drawImage(o.fl,X-fw/2+.8*z*Math.sin(t*9+c.p),Y+5*z-fh,fw,fh)}
  x.globalAlpha=1;x.globalCompositeOperation='source-over' }
 return{taille,debut(){bat=-1;fete=0;files.length=feux.length=0;if(pret)for(const c of pret.B)c.l=0},image(dt,t){if(panne)return;try{trace(dt,t)}catch(e){panne=true;cv.style.opacity=0;console.warn('décor',e)}},etat:()=>({op,panne,fete,nuit,genre,eau:pret&&pret.eau})}
})();

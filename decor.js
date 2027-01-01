/* ---------- décor de conte : château la nuit, bougies flottantes, étoiles filantes ----------
   Le château est dessiné une fois ; à chaque image on ne bouge que les lumières. Tout arrive et repart en douceur. */
const Decor=(()=>{
 const cv=document.getElementById('scene'),x=cv.getContext('2d');let W=0,H=0,Q=1.25,op=0,opA=-1,pret=null,nuit=0,fete=0,pair=0,reste=0,panne=false,bat=0;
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
 function trace(dt,t){ const jeu=G&&G.part&&G.m&&G.m.decor==='chateau'&&['jeu','bande','final','compte','rate','pause'].includes(mode),but=jeu?1:0;
  op+=(but-op)*(1-Math.exp(-dt*(but?1.5:4)));if(!but&&op<.012)op=0;if(Math.abs(op-opA)>.004||op===0&&opA!==0){cv.style.opacity=op.toFixed(3);opA=op}if(op===0){files.length=feux.length=0;return}
  if(Danse.niveau()>=2&&(pair^=1)){reste=dt;return}dt+=reste;reste=0;if(!pret)prepare();
  const P=jeu?G.part:null,joue=jeu&&mode==='jeu',v=joue?P.zone(bT)[2]:1,k=joue?(1-(bT-Math.floor(bT)))**2:.3*(.5+.5*Math.sin(t*2));let fi=0;
  if(P){if(P.fe===undefined){const L=P.parts.filter(o=>o[1]!=='end');P.fe=Math.max(L[L.length-1][0],P.fin-60)}fi=mode==='final'||joue&&(G.tour>0||G.mode!=='infini'&&bT>=P.fe)?1:0}
  fete+=(fi-fete)*(1-Math.exp(-dt*1.1));nuit+=((v<=1?.35:v<=3?.7:1)-nuit)*(1-Math.exp(-dt*1.4));
  const b=joue?Math.floor(bT):-1;if(b!==bat&&b>=0){bat=b;const pas=v>=4?4:v>=2?8:12;if(b%pas===0)filante(1);if(fi&&b%4===2)bouquetEtoiles()}else if(jeu&&mode==='final'&&Math.random()<dt*2.6)bouquetEtoiles();
  const o=pret,u=o.u;x.setTransform(Q,0,0,Q,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);
  o.et.forEach((c,i)=>{x.globalAlpha=.55+.40*Math.sin(t*(.9+.35*i)+i*2.4);x.drawImage(c,0,0,W,o.sol*.72)});
  x.globalAlpha=1;const mx=PX+PW*.885,my=Math.max(ST+104,H*.18)+3*Math.sin(t*.2);x.drawImage(o.lu,mx-3*o.R,my-3*o.R,6*o.R,6*o.R);
  x.globalCompositeOperation='lighter';x.lineCap='round';
  for(let i=files.length-1;i>=0;i--){const s=files[i];s.t+=dt;if(s.t>s.d){files.splice(i,1);continue}const q=s.t/s.d,a=Math.sin(Math.PI*q),X=s.x+s.vx*s.t,Y=s.y+s.vy*s.t,l=.17;const d=x.createLinearGradient(X,Y,X-s.vx*l,Y-s.vy*l);d.addColorStop(0,'#ffffff');d.addColorStop(.25,'#ffe9b0');d.addColorStop(1,'#9fb4ff00');x.globalAlpha=a;x.strokeStyle=d;x.lineWidth=2.4*u;x.beginPath();x.moveTo(X,Y);x.lineTo(X-s.vx*l,Y-s.vy*l);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(X,Y,2.2*u,0,7);x.fill()}
  for(let i=feux.length-1;i>=0;i--){const s=feux[i];s.t+=dt;if(s.t>s.d){feux.splice(i,1);continue}const w=Math.exp(-dt*1.9);s.vx*=w;s.vy=s.vy*w+H*.045*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const q=1-s.t/s.d;x.globalAlpha=q*(.7+.3*Math.sin(t*22+i));x.fillStyle=s.c;x.beginPath();x.arc(s.x,s.y,s.s*u*(.6+.7*q),0,7);x.fill()}
  x.globalCompositeOperation='source-over';x.globalAlpha=1;x.drawImage(o.cc,0,0,W,H);
  x.globalCompositeOperation='lighter';o.fe.forEach((c,i)=>{x.globalAlpha=clamp(.30+.34*nuit+.16*Math.sin(t*(.55+.2*i)+i*2.1)+.22*k*nuit+.25*fete,0,1);x.drawImage(c,0,0,W,H)});
  // reflets sur le lac
  for(let i=0;i<9;i++){const y=o.sol+(16+i*15)*u,a=.5+.5*Math.sin(t*(.8+.07*i)+i*1.7);if(y>H)break;x.globalAlpha=(.05+.13*a)*(1+.5*k);x.fillStyle=i%3?'#b9a4ff':'#ffd98a';const w=PW*(.10+.20*a);x.fillRect(PX+PW*((i*.37+.02*Math.sin(t*.4+i))%1)-w/2,y,w,1.5*u)}
  // bougies : elles s'allument une à une, d'autres arrivent quand la musique monte
  const T=jeu?(joue||mode==='final'?1.25*nuit+1.3*fete:.6):0;
  for(const c of o.B){const on=T*1.9>c.s?1:0;c.l+=(on-c.l)*(1-Math.exp(-dt*(on?1.3:.8)));if(c.l<.02)continue;const z=c.z*u,X=c.x+5*u*Math.sin(t*c.q*.6+c.p),Y=c.y+(7*Math.sin(t*c.q+c.p*1.7)+(1-c.l)*46)*u,a=1+.10*Math.sin(t*11+c.p*3)+.06*Math.sin(t*17.3+c.p)+.16*k*nuit,i=c.z>1?1:c.z>.7?.86:.66;
   x.globalCompositeOperation='source-over';x.globalAlpha=c.l*i;x.drawImage(o.bo,X-11*z,Y,22*z,64*z);x.globalCompositeOperation='lighter';x.globalAlpha=c.l*i*(.62+.38*k*nuit);const g=120*z*(.86+.14*a);x.drawImage(o.ha,X-g/2,Y-13*z-g/2,g,g);x.globalAlpha=c.l*i;const fh=34*z*a*.82,fw=20*z*.72;x.drawImage(o.fl,X-fw/2+.8*z*Math.sin(t*9+c.p),Y+5*z-fh,fw,fh)}
  x.globalAlpha=1;x.globalCompositeOperation='source-over' }
 return{taille,debut(){bat=-1;fete=0;files.length=feux.length=0;if(pret)for(const c of pret.B)c.l=0},image(dt,t){if(panne)return;try{trace(dt,t)}catch(e){panne=true;cv.style.opacity=0;console.warn('décor',e)}},etat:()=>({op,panne,fete,nuit})}
})();

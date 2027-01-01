'use strict';
const $=i=>document.getElementById(i), clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const AUTO=/auto/.test(location.search+location.hash);
const cadre=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const appli=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
const iOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);

/* ---------- sauvegarde : la première version (un seul morceau) est reprise telle quelle ---------- */
const CLE='valentune.v2'; const NEUVE={n:1,doux:false,deca:0,vib:true,tout:false,detente:false,best:{},st:{tuiles:0,parf:0,parties:0,serie:0,sans:0,prec:0,temps:0},xp:0,succes:{},defis:{},jour:{d:'',fait:'',suite:0,max:0},inf:{s:0,t:0},peau:'turquoise',dernier:'elise',vus:{},mots:'en',danse:true,cal:0,dn:0,secret:0,gd:0,bas:0};const te=()=>TERMES[S.mots]||TERMES.en,lisible=t=>t.replace('« Parfait »',`« ${te().p} »`).replace('« Bien »',`« ${te().b} »`);
let S=JSON.parse(JSON.stringify(NEUVE));
try{ const t=localStorage.getItem(CLE), v=localStorage.getItem('valentune.v1');
 if(t){const x=JSON.parse(t);S={...S,...x,st:{...S.st,...x.st},jour:{...S.jour,...x.jour},inf:{...S.inf,...x.inf}}}
 else if(v){const x=JSON.parse(v);for(const k of['n','doux','deca','vib'])if(k in x)S[k]=x[k];if(x.best&&Object.keys(x.best).length)S.best['roi-montagne']=x.best}
 else if(matchMedia('(prefers-reduced-motion: reduce)').matches)S.doux=true }catch(e){}
const sauve=()=>{try{localStorage.setItem(CLE,JSON.stringify(S))}catch(e){}};

/* ---------- écran ---------- */
const cv=$('jeu'),g=cv.getContext('2d'); let W=0,H=0,R=2,PX=0,PW=0,LW=0,LY=0,ST=0,SB=0,HH=0,PB=0,PB0=0;
const NIV=[{pb:.25,hb:.62,tard:.46,nom:'Facile'},{pb:.275,hb:.5,tard:.40,nom:'Normal'},{pb:.32,hb:.5,tard:.31,nom:'Expert'}];
const sonde=document.createElement('div');sonde.style.cssText='position:fixed;visibility:hidden;padding:var(--st) 0 var(--sb)';document.body.append(sonde);
let qual=Math.min(devicePixelRatio||1,2);
function taille(){ W=innerWidth;H=innerHeight;R=qual;cv.width=Math.round(W*R);cv.height=Math.round(H*R);Fond.taille(W,H);
 const c=getComputedStyle(sonde);ST=parseFloat(c.paddingTop)||0;SB=parseFloat(c.paddingBottom)||0;
 PW=Math.min(W,H*.62);PX=(W-PW)/2;LW=PW/4;LY=Math.round((H-SB)*.775);tuiles();Danse.taille();Decor.taille();if(window.placeLogo)placeLogo() }
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*R);c.height=Math.ceil(h*R);const x=c.getContext('2d');x.scale(R,R);c.w=w;c.h=h;return[c,x]};
function rr(x,a,b,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
const SP={}, PAD=22; let PEAU=[];
function peau(){const p=TUILES.find(t=>t.id===S.peau)||TUILES[0];return p.arc?ARC.map(a=>({b:a[0],h:a[1],a:a[2],f:TUILES[0].f})):[p,p,p,p]}
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
function tuiles(){ const d=G?G.dif:S.n,N=NIV[d],vit=G&&G.part?G.part.vit||1:1; PB0=PB=H*N.pb*vit; HH=H*N.pb*N.hb*.985; const w=LW-3; PEAU=peau(); SP.tap=[];SP.on=[];SP.fais=[];SP.halo=[];
 PEAU.forEach((P,i)=>{ if(i&&P===PEAU[0]){for(const k of['tap','on','fais','halo'])SP[k][i]=SP[k][0];return}
  {const[c,x]=toile(w+PAD*2,HH+PAD*2);x.translate(PAD,PAD);const q=x.createLinearGradient(0,0,0,HH);P.f.forEach((z,k)=>q.addColorStop([0,.45,1][k],z));
   x.shadowColor=P.h;x.shadowBlur=17*R;rr(x,1.5,1.5,w-3,HH-3,9);x.fillStyle=q;x.fill();x.shadowBlur=0;x.lineWidth=2.5;x.strokeStyle=P.b;x.stroke();
   x.save();rr(x,3,3,w-6,HH-6,7);x.clip();const b=x.createLinearGradient(0,0,w,HH*.5);b.addColorStop(0,'#ffffff4d');b.addColorStop(.5,'#ffffff00');x.fillStyle=b;x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(0,HH*.55);x.fill();
   const l=x.createLinearGradient(0,HH-26,0,HH);l.addColorStop(0,rgba(P.h,0));l.addColorStop(1,rgba(P.h,.5));x.fillStyle=l;x.fillRect(0,HH-26,w,26);x.restore();SP.tap[i]=c}
  {const[c,x]=toile(w+PAD*2,HH+PAD*2);x.translate(PAD,PAD);x.shadowColor=P.b;x.shadowBlur=20*R;const q=x.createLinearGradient(0,0,0,HH);P.a.forEach((z,k)=>q.addColorStop(k/2,z));rr(x,1.5,1.5,w-3,HH-3,9);x.fillStyle=q;x.fill();SP.on[i]=c}
  {const[c,x]=toile(LW,LY);const q=x.createLinearGradient(0,0,0,LY);q.addColorStop(0,rgba(P.h,0));q.addColorStop(.55,rgba(P.h,.18));q.addColorStop(1,rgba(P.a[0],.75));x.fillStyle=q;x.fillRect(0,0,LW,LY);SP.fais[i]=c}
  SP.halo[i]=halo(P.h) });
 {const[c,x]=toile(w+PAD*2,HH+PAD*2);x.translate(PAD,PAD);x.shadowColor='#ff2050';x.shadowBlur=22*R;rr(x,1.5,1.5,w-3,HH-3,9);x.fillStyle='#ff2e5b';x.fill();x.shadowBlur=0;x.lineWidth=3;x.strokeStyle='#ffd0da';x.stroke();SP.ko=c}
 SP.hT=halo('#19f0ff');SP.hB=halo('#ffffff');SP.hO=halo('#ffd23c');SP.hR=halo('#ff3cb4'); for(const k in MOTS)delete MOTS[k] }
function halo(h){const s=120,[c,x]=toile(s,s),q=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);q.addColorStop(0,rgba(h,1));q.addColorStop(.22,rgba(h,.55));q.addColorStop(1,rgba(h,0));x.fillStyle=q;x.fillRect(0,0,s,s);return c}
const im=(c,x,y,w=c.w,h=c.h)=>g.drawImage(c,x,y,w,h);
const POLICE='Unbounded,Outfit,sans-serif', MOTS={};
function mot(t,s,cols){const k=t+s+cols;if(MOTS[k])return MOTS[k];g.save();g.font=`900 ${s}px ${POLICE}`;let w=g.measureText(t).width;g.restore();if(w>PW-26){s*=(PW-26)/w;w=PW-26}
 const p=s*.55,[c,x]=toile(w+p*2,s*1.25+p*2);x.font=`900 ${s}px ${POLICE}`;x.textBaseline='middle';x.lineJoin='round';const y=c.h/2,q=x.createLinearGradient(p,0,p+w,0);cols.split(' ').forEach((z,i,a)=>q.addColorStop(a.length>1?i/(a.length-1):0,z));
 x.shadowColor=cols.split(' ')[0];x.shadowBlur=s*.45*R;x.lineWidth=s*.17;x.strokeStyle='#ffffff';x.strokeText(t,p,y);x.shadowBlur=0;x.fillStyle=q;x.fillText(t,p,y);return MOTS[k]=c}
const ETO=new Path2D('M0-1 .3-.36 1-.29.47.19.63.87 0 .5-.63.87-.47.19-1-.29-.3-.36Z'), COU=new Path2D('M-1-.5-.52-.02 0-.86.52-.02 1-.5.78.7-.78.7Z');
function forme(P,x,y,s,col,rot=0){g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(s,s);g.fillStyle=col;g.fill(P);g.restore()}

/* ---------- partie ----------
   G.mode : parcours, detente, defi, jour, infini   |   G.r : règles spéciales   |   G.but : objectif d'un défi */
let mode='debut',G=null,parts=[],ondes=[],pops=[],traces=[],coul=[0,0,0,0],flash=0,flashC='255,255,255',secoue=0,tic=0,compte=null,dern=0,sT=0,bT=0,etude=0;
const TAUX=[0,2,4,5].map(s=>2**(s/12)), score=n=>Math.round(n).toLocaleString('fr-FR');
const latence=()=>Math.min(.35,Son.ctx.outputLatency||0), decal=()=>{const l=latence();return(l>.06?l:l*.35)+S.deca/1000};
async function lancer(o){ // o : {m, n, mode, r, but, defi}
 const j=++etude; Son.reveil(); $('charge').classList.toggle('on',!Son.pret(o.m)); $('cTxt').textContent='Chargement du morceau';
 try{ await Promise.all([Son.charge(o.m),Son.chargePiano()]) }catch(e){ $('cTxt').textContent='Pas de réseau. Réessaie dans un instant.'; setTimeout(()=>{$('charge').classList.remove('on');if(j===etude)accueil()},1900); return }
 if(j!==etude)return; $('charge').classList.remove('on'); Son.net();
 const r=o.r||{}; G={o,m:MOR[o.m],dif:o.n,mode:o.mode||'parcours',r,but:o.but||null,tour:0,base:r.eclair?TAUX[1]:1,taux:r.eclair?TAUX[1]:1,score:0,serie:0,maxS:0,combo:0,touches:0,parf:0,bien:0,vie:!r.seule&&o.mode!=='detente',repris:false,eto:0,cou:0,zone:'',cd:9,duree:0,ecart:0,credit:{t:0,p:0},fini:false,part:Son.prendre(o.m)};
 parts=[];ondes=[];pops=[];traces=[]; tuiles(); Danse.debut(o.m);Decor.debut(); G.dec=decal();G.lent=latence()>.045; S.dernier=o.m;S.st.parties++;sauve();
 G.guide=S.gd<3||S.bas?1:0;if(G.guide&&S.gd<3){S.gd++;sauve()}
 if(G.mode==='infini'){G.seg=0;G.file=o.file;segment(0,Son.ctx.currentTime+.1)} else {G.t=monte(0,1e9);va('jeu');Son.joue(0,G.taux)}
}
function monte(b0,b1){return G.part.charts[G.dif].filter(t=>t[0]>=b0-1e-6&&t[0]<b1-1e-6).map(([b,h,l,n])=>({b,h:Math.min(h,Math.max(0,b1-b-.3)),l:G.r.miroir?3-l:l,n,t:G.part.b2t(b),e:0,k:0}))}
/* mode infini : on enchaîne les meilleurs passages de tous les morceaux, un peu plus vite à chaque fois */
function segment(i,quand){ const id=G.file[i%G.file.length]; G.m=MOR[id];G.part=Son.prendre(id);G.seg=i; G.taux=Math.min(1.6,1+.035*i);
 const P=G.part,L=[]; P.parts.forEach((x,k)=>{const f=P.parts[k+1]?P.parts[k+1][0]:P.end;if(x[2]>=2&&f<=P.end&&f-x[0]>=8)L.push([x[0],f])}); const[a,f]=L[Math.floor(Math.random()*L.length)]; let l=f-a,s=P.b2t(f)-P.b2t(a); while(s/G.taux>27&&l>24){l-=12;s=P.b2t(a+l)-P.b2t(a)}
 G.b0=a;G.b1=a+l;G.zone='';G.saut=false;tuiles();G.t=monte(a,G.b1-.2);if(mode!=='jeu')va('jeu'); Son.joue(P.b2t(a),G.taux,quand,.03);Son.dec=null;
 dire(G.m.nom,26,'#19d8ff #8a3cff #ff2fa6',H*.36,1.7); const s2=G.file[(i+1)%G.file.length]; Son.charge(s2).catch(()=>{}) }
function clic(x,y,quand,id){ // un doigt se pose : on cherche la tuile visée, où qu'elle soit à l'écran
 if(mode!=='jeu')return; const n=performance.now(); if(!(quand<=n+2&&n-quand<150))quand=n; // horodatage douteux sur certains téléphones
 const P=G.part,t=Son.temps(quand/1000+Son.dec)-G.dec*G.taux,b=P.t2b(t),col=zone(x),vu=[0,0,0,0],traine=16+PB*(P.t2b(t+.09)-b)*G.taux; let c=null,cd=0,note=9; // le doigt vise la tuile là où l'oeil l'a vue un instant plus tôt
 if(y!==null)traces.push({x,y,t:0});
 for(const q of G.t){ const dt=(q.t-t)/G.taux; if(dt>3.4)break; if(q.e!==0)continue; const suivante=vu[q.l]++; // la première de chaque colonne, ou celle qui est exactement sous le doigt
  const gx=PX+q.l*LW,dx=Math.max(0,gx-x,x-gx-LW)/LW; if(dx>.26)continue; // le doigt peut déborder d'un quart de colonne
  const cy=LY-(q.b-b)*PB,ht=q.h?cy-q.h*PB:cy-HH/2,direct=y!==null&&y>ht-traine&&y<cy+HH/2+30;
  if(!direct&&(dt>.32||suivante))continue; if(!direct&&dt>.12&&n-(G['d'+q.l]||-999)<75)continue; // rebond du même doigt
  const pile=direct&&!dx&&y>ht-6&&y<cy+HH/2+6,s=dx*1.6+Math.abs(dt)*(direct?.35:1)-(pile?2:0); // doigt posé en plein sur une tuile : c'est elle, sans discussion
  if(s<note){note=s;c=q;cd=dt} }
 if(c)return touche(c,cd,id);
 for(const q of G.t)if(q.h&&q.e===1&&q.l===col&&!q.plein&&b<q.b+q.h){q.e=2;q.id=id;return} // on peut rattraper une tenue lâchée
 if(G.dif===0||G.mode==='detente'||n-(G['d'+col]||-999)<260)return; let q0=null;for(const q of G.t)if(q.e===0){if(!q0)q0=q;if(q.l===col){if((q.t-t)/G.taux<1.2)return;break}}
 if(q0&&Math.abs(q0.t-t)/G.taux<.15)faute(q0,col) }
// sur les téléphones dont le son sort avec du retard, la note est préparée d'avance pour tomber juste
function davance(A){const t=Son.temps(A);for(const x of G.t){const d=(x.t-t)/G.taux;if(d>.14)break;if(x.e===0&&!x.s&&d>-.05)sonne(x,Son.seg.t+(x.t-Son.seg.off)/G.taux)}}
function sonne(c,q){c.s=1;for(const[d,m,v]of c.n)Son.note(m,v,d===0?q:Son.seg.t+(G.part.b2t(c.b+d)-Son.seg.off)/G.taux,G.taux)}
const mult=()=>G.mode==='infini'?1+G.seg*.1:1+G.tour;
function touche(c,dt,id){
 // Perfect = la ligne traverse la tuile, telle qu'on la voit ; l'habitude du joueur (ou le retard de son écran) est rattrapée petit à petit
 const vu_=(G.part.b2t(c.b+HH*.52/PB)-c.t)/G.taux,fen=clamp(vu_,.09,.16),a=Math.min(Math.abs(dt),Math.abs(dt-S.cal)),q=a<=fen?2:a<=fen+.09?1:0;
 if(Math.abs(dt)<.36&&id!=='auto')S.cal=clamp(S.cal+clamp(dt-S.cal,-.04,.04)*.14,-.18,.10);G.ecart+=clamp(dt,-.5,.5); G['d'+c.l]=performance.now();c.e=c.h?2:1;c.id=id;c.k=tic;
 // en avance : la note tombe pile sur le temps, avec un petit toc tout de suite ; à l'heure ou en retard : elle part aussitôt
 if(!c.s)sonne(c,dt>0?Son.seg.t+(c.t-Son.seg.off)/G.taux:Son.ctx.currentTime);if(dt>.11)Son.toc();
 if(S.vib&&navigator.vibrate&&!AUTO)try{navigator.vibrate(q===2?14:9)}catch(e){}
 G.touches++;G.combo++;if(q===2){G.parf++;G.serie++;G.maxS=Math.max(G.maxS,G.serie)}else G.serie=0;
 G.score+=([40,70,100][q]+Math.min(50,G.serie))*mult();G.pulse=1;
 const x=PX+(c.l+.5)*LW,y=clamp(LY-(c.b-bT)*PB,HH*.4,LY+HH*.3);coul[c.l]=1;ondes.push({x,y,t:0,c:q===2?rgba(PEAU[c.l].h,1).slice(5,-3):'255,120,210'});eclats(x,y,q===2?15:9,q);G.note={q,t:0,s:G.serie};
 if(q===0){G.bien++;if(G.r.tolere!==undefined&&G.bien>G.r.tolere)return faute(c,c.l)}
 const M=te().serie[G.combo];if(M){dire(M,40,'#8a3cff #ff2fa6 #ffb02e',H*.40);boum(.35)}
}
function relache(id){if(!G||!G.t)return;for(const x of G.t)if(x.e===2&&x.id===id)finTenue(x)}
// la jauge part dès l'appui et se remplit en un peu plus de la moitié de la durée : vif au départ, plus doux à la fin
const jauge=x=>1-(1-Math.min(1,x.j||0))**1.7;
function remplit(x,dt){const d=(G.part.b2t(x.b+x.h)-x.t)/G.taux;x.j=Math.min(1,(x.j||0)+dt/Math.max(.2,d*.52));if(x.j>=1)finTenue(x)}
function finTenue(x){const p=jauge(x);x.e=1;x.k=tic;x.p=p;const b=Math.round(100*Math.max(0,p-(x.a||0)));x.a=Math.max(x.a||0,p);G.score+=b*mult();if(p>.93){x.plein=1;const X=PX+(x.l+.5)*LW,Y=clamp(LY-(x.b+x.h-bT)*PB,HH*.5,LY);ondes.push({x:X,y:Y,t:0,c:'255,255,255'});eclats(X,Y,18,3);coul[x.l]=1;pops.push({c:mot('+100',24,'#19d8ff #7b3cff'),x:X,y:Math.max(ST+230,Y-LW*.5),t:0,v:.7,m:-40})}}
const CONF=['#fff','#7dfbff','#ff7bd0','#ffe46b','#b78aff'];
function eclats(x,y,n,q,f=1){if(S.doux)n=n>>1;for(let i=0;i<n&&parts.length<300;i++){const a=-Math.PI/2+(Math.random()-.5)*(f>1?6.28:2.5),v=(120+Math.random()*430)*(f>1?1.15:1);parts.push({x:x+(Math.random()-.5)*LW*.7/f,y:y-Math.random()*26/f,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6,w:(Math.random()-.5)*12,s:3+Math.random()*(q>1?8:5),t:0,v:(.5+Math.random()*.6)*f,f:i%3===0?1:0,c:CONF[(Math.random()*(q>1?5:3))|0]})}}
function dire(t,s,c,y,v=1.0){pops=pops.filter(p=>!p.gros);pops.push({c:mot(t,s,c),x:PX+PW/2,y,t:0,v,gros:1})}
function boum(f,c='255,255,255'){flash=Math.max(flash,S.doux?f*.25:f);flashC=c}
function faute(x,col){ if(mode!=='jeu')return;
 if(G.mode==='detente'){x.e=4;G.serie=0;G.combo=0;return} // mode détente : la tuile passe, la musique continue
 mode='bande';G.arret={x,col,b:bT,t:tic};x.ko=1;for(const y of G.t)if(y.e===2)y.e=1;Son.coupe();Son.bande();Son.note(47,.7);Son.note(48,.6);Son.note(53,.45);boum(.5,'255,40,90');secoue=S.doux?.3:1;$('pause').classList.remove('on');const moi=G;
 setTimeout(()=>{if(mode!=='bande'||G!==moi)return;if(!G.vie)return termine(false);
  rangs($('gRate'),G.eto,G.cou);$('gRate').style.display=G.mode==='infini'?'none':'';const p=Math.round(avance()*100);
  $('rTitre').textContent=G.mode==='infini'?'Quel rythme !':G.cou?'Quelle série !':p>85?'Oh non, si près !':p>40?'Belle partie !':'On y retourne ?';
  $('rTexte').textContent='Tu peux reprendre une fois, exactement là où tu étais.';$('reprendre').textContent='Reprendre ici';$('rStop').textContent='Arrêter là';va('rate')},1050) }
const avance=()=>{const P=G.part;return clamp((bT-P.debut)/(P.fin-P.debut),0,1)};
function repart(x){ // compte à rebours puis reprise 4 temps avant la tuile
 const b=Math.max(x.b-4*Math.min(1,1/(G.part.vit||1)),G.mode==='infini'?G.b0-2:0);x.ko=0;for(const y of G.t)if(y.b>=x.b-.001&&y.e!==1){y.e=0;y.s=0}if(x.e!==1){x.e=0;x.s=0}
 va('jeu');mode='compte';$('pause').classList.remove('on');bT=b;sT=G.part.b2t(b);compte={b,t:0,n:4};parts=[];ondes=[] }
function pause(){ if(mode!=='jeu')return;mode='pause';Son.stop();Son.coupe();for(const y of G.t)if(y.e===2)y.e=1;const x=G.t.find(y=>y.e===0);G.arret={x:x||G.t[G.t.length-1],b:bT};rangs($('gRate'),G.eto,G.cou);$('gRate').style.display=G.mode==='infini'?'none':'';$('rTitre').textContent='Pause';$('rTexte').textContent=G.m.nom+', '+score(G.score)+' points';$('reprendre').textContent='Continuer';$('rStop').textContent='Quitter';va('rate');mode='pause' }
$('pause').onclick=pause;
$('reprendre').onclick=()=>{Son.reveil();if(mode!=='pause'){G.vie=false;G.repris=true}repart(G.arret.x)};
$('rRejouer').onclick=()=>{if(G.touches)solde(false);lancer(G.mode==='infini'?{...G.o,m:(G.o.file=melange())[0]}:G.o)};
$('rStop').onclick=()=>termine(false);
/* fin d'un passage : le bouquet final, puis le bilan */
function bouquet(){ mode='final';G.fini=true;G.tFin=tic;G.nb=0;$('pause').classList.remove('on');const p=G.parf/Math.max(1,G.touches);boum(.7);dire(G.tour?te().cou[G.tour]:te().fin[p>.9?2:p>.7?1:0],54,G.tour?'#ffb02e #ffe04a #ff2fa6':'#ff2fa6 #ffb02e #19f0ff',H*.40,2.4) }
function gagneBut(){ const b=G.but;if(!b)return null;const p=100*G.parf/Math.max(1,G.touches);switch(b.t){case'serie':return G.maxS>=b.v;case'score':return G.score>=b.v;case'temps':return G.duree>=b.v;case'precision':return G.fini&&p>=b.v;default:return G.fini}}
function continuer(){ G.tour++;G.taux=TAUX[G.tour]*G.base;G.fini=false;G.zone='';G.vie=!G.repris;G.t=monte(G.part.boucle,1e9);parts=[];ondes=[];va('jeu');Son.net();Son.joue(G.part.b2t(G.part.boucle),G.taux,Son.ctx.currentTime+1.1);Son.souffle(1.1);Son.dec=null;dire(te().vite,50,'#ffb02e #ff2fa6 #8a3cff',H*.38,1.5) }
const svgE='<svg viewBox="-1.1 -1.1 2.2 2.2"><path d="M0-1 .3-.36 1-.29.47.19.63.87 0 .5-.63.87-.47.19-1-.29-.3-.36Z"/></svg>',svgC='<svg viewBox="-1.1 -1.1 2.2 2.2"><path d="M-1-.5-.52-.02 0-.86.52-.02 1-.5.78.7-.78.7Z"/></svg>';
function rangs(el,e,c){el.innerHTML=svgE.repeat(3)+svgC.repeat(3);[...el.children].forEach((s,i)=>{if(i<3?i<e:i-3<c){s.classList.add('ok');s.style.animationDelay=i*.09+'s'}})}

/* ---------- image ---------- */
function image(ms){ requestAnimationFrame(image);const dt=Math.min(.05,(ms-dern)/1000||.016);mesure(ms-dern);dern=ms;tic+=dt;let k=0,e=.25;
 if(mode==='jeu'){const A=Son.maintenant();G.dec+=(decal()-G.dec)*Math.min(1,dt);sT=Son.temps(A)-G.dec*G.taux;bT=G.part.t2b(sT);G.duree+=dt;G.pas=dt;PB=G.r.vagues?PB0*(1+.38*Math.sin(bT*Math.PI/8)):PB0;if(G.lent)davance(A);avanceJeu()}
 else if(mode==='bande'){const u=Math.min(1,(tic-G.arret.t)/.8);bT=G.arret.b+.5*(1-(1-u)**2)}
 else if(mode==='compte'){compte.t+=dt;const n=3-Math.floor(compte.t/.6);if(n!==compte.n){compte.n=n;if(n>0){Son.note(71,.5);pops.push({c:mot(''+n,120,'#19f0ff #8a3cff #ff2fa6'),x:PX+PW/2,y:H*.42,t:0,v:.55,gros:1})}else{Son.net();Son.joue(G.part.b2t(compte.b),G.taux,0,.25);Son.dec=null;mode='jeu';$('pause').classList.add('on')}}}
 else if(mode==='final'){const u=tic-G.tFin;if(Math.floor(u/.17)>G.nb&&u<2.1){G.nb++;const x=PX+PW*(.12+.76*Math.random()),y=H*(.14+.42*Math.random());ondes.push({x,y,t:0,c:['25,240,255','255,60,180','255,220,80'][G.nb%3]});eclats(x,y,30,3,1.5);if(G.nb%3===0)boum(.22,['25,240,255','255,60,180','255,220,80'][G.nb%9/3|0])}if(u>2.5)termine(true)}
 if(G&&(mode==='jeu'||mode==='bande'||mode==='final')){const v=G.part.zone(bT)[2];e=[.2,.35,.6,.78,1][v];const fr=((bT%1)+1)%1;k=bT<0||mode==='bande'?0:Math.exp(-fr*4.2)*[.2,.4,.75,.9,1][v]}
 else if(mode!=='compte'&&mode!=='pause'&&mode!=='rate'){k=.3*Math.exp(-((tic*2.1)%1)*3);e=.45}
 Fond.dessine(tic,k,e,S.doux?.35:1,dt);Decor.image(dt,tic);Danse.image(dt,tic);
 g.setTransform(R,0,0,R,0,0);g.clearRect(0,0,W,H);
 if(G&&(mode==='jeu'||mode==='bande'||mode==='compte'||mode==='final'||mode==='rate'||mode==='pause'))scene(dt,k,e);
 doigts(dt);particules(dt);
 if(flash>.01){g.fillStyle=`rgba(${flashC},${flash*.8})`;g.fillRect(0,0,W,H);flash*=Math.exp(-dt*7)}else flash=0 }
function decor(z){ const c=G.m.c,v=z[2];if(G.tour&&z[0]===G.part.boucle)Fond.palette(PALCOURONNE,G.m.forme);else Fond.palette(v<=1?c[0]:v<=3?c[1]:c[2],G.m.forme) }
function avanceJeu(){
 const P=G.part,z=P.zone(bT);if(z[1]!==G.zone){const a=G.zone;G.zone=z[1];decor(z);if(a&&z[2]===4){boum(.9);if(!P.zoneDite){P.zoneDite=0}if(z[1]!=='coda'){dire(te().fond,52,'#ff2fa6 #ffb02e #19f0ff',H*.36,1.2);for(let i=0;i<4;i++)eclats(PX+(i+.5)*LW,LY,18,3)}}else if(a&&z[2]>=2)boum(.4,'255,120,220')}
 if(G.mode!=='infini'&&G.tour===0&&bT<P.debut){const n=Math.floor(bT-(P.debut-4));if(n>=0&&n!==G.cd&&n<4){G.cd=n;pops.push({c:mot(n===3?te().go:''+(3-n),n===3?96:120,'#19f0ff #8a3cff #ff2fa6'),x:PX+PW/2,y:H*.42,t:0,v:.55,gros:1})}}
 const N=NIV[G.dif];
 for(const x of G.t){const d=(sT-x.t)/G.taux;if(d<-1.8)break;
  if(x.e===0){if(AUTO&&d>=-.012+((x.b*7919)%13)*.002){touche(x,-d,'auto');continue}if(d>N.tard){faute(x,x.l);if(mode!=='jeu')return}}
  else if(x.e===2){const X=PX+(x.l+.5)*LW,Y=Math.min(LY,LY-(x.b-bT)*PB);if(Math.random()<.5)parts.length<240&&parts.push({x:X+(Math.random()-.5)*LW*.8,y:Y-10,vx:(Math.random()-.5)*90,vy:-160-Math.random()*300,r:0,w:5,s:2+Math.random()*5,t:0,v:.6,f:0,c:Math.random()<.5?'#fff':PEAU[x.l].b});if(bT>=x.b+x.h)x.j=1;remplit(x,G.pas)}}
 if(G.mode==='infini'){ if(bT>=G.b1&&!G.saut){G.saut=true;const n=G.seg+1,id=G.file[n%G.file.length];Son.stop(.06);Son.souffle(.95);boum(.45,'25,240,255');
   if(Son.pret(id))segment(n,Son.ctx.currentTime+1.05);else{G.file.splice(n%G.file.length,0,G.m.id);segment(n,Son.ctx.currentTime+1.05)}} return }
 if(G.r.chrono&&G.duree>=G.r.chrono){Son.stop(.2);return bouquet()}
 if(G.but&&G.but.t==='temps'&&G.duree>=G.but.v){Son.stop(.2);return bouquet()}
 if(G.tour===0&&G.mode!=='detente'){const p=avance(),n=p>=1?3:p>=2/3?2:p>=1/3?1:0;if(n>G.eto){G.eto=n;gainFx(n-1)}}
 if(bT>=P.fin&&!G.fini){if(G.tour>0){G.cou=G.tour;gainFx(2+G.tour)}bouquet()} }
function gainFx(i){const[x,y]=posGain(i);G.gx={i,t:tic};boum(.4,'255,220,90');for(let j=0;j<26;j++)parts.push({x,y,vx:(Math.random()-.5)*420,vy:(Math.random()-.4)*360,r:0,w:8,s:4+Math.random()*8,t:0,v:.9,f:1,c:Math.random()<.6?'#ffe04a':'#fff'})}
function posGain(i){const a=PX+72,b=PX+PW-24;return[a+(b-a)*(i+1)/6,ST+30]}
function scene(dt,k,e){
 g.save();if(secoue>.01){g.translate((Math.random()-.5)*16*secoue,(Math.random()-.5)*12*secoue);secoue*=Math.exp(-dt*6)}
 if(PW<W){g.fillStyle='#0d033070';g.fillRect(0,0,PX,H);g.fillRect(PX+PW,0,PX,H)}
 for(let i=0;i<=4;i++){g.fillStyle=`rgba(255,255,255,${.26+.25*k})`;g.fillRect(PX+i*LW-.75,0,1.5,H)}
 g.globalCompositeOperation='lighter';for(let i=0;i<4;i++)if(coul[i]>.02){g.globalAlpha=coul[i]*(S.doux?.4:.9);im(SP.fais[i],PX+i*LW,0,LW,LY);coul[i]*=Math.exp(-dt*9)}g.globalAlpha=1;g.globalCompositeOperation='source-over';
 for(const x of G.t){const cy=LY-(x.b-bT)*PB;if(cy<-HH)break;if(cy-x.h*PB>H+HH&&!x.ko)continue;let a=1;if(x.e===0&&!x.ko){if(G.r.nuit)a=clamp((cy-LY*.40)/(LY*.14),0,1);else if(G.r.fantome)a=1-clamp((cy-LY*.44)/(LY*.22),0,1)}if(a>.02)dessineTuile(x,cy,a)}
 g.globalCompositeOperation='lighter';g.globalAlpha=.55+.45*k;im(SP.hT,PX-20,LY-26-10*k,PW+40,52+20*k);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#fff';g.fillRect(PX,LY-1.5,PW,3);if(G.guide)guide(dt);
 g.globalCompositeOperation='lighter';for(const o of ondes){o.t+=dt;const u=o.t/.42;if(u>=1)continue;const r=LW*(.25+.95*u);g.lineWidth=7*(1-u);g.strokeStyle=`rgba(${o.c},${.9*(1-u)})`;g.beginPath();g.arc(o.x,o.y,r,0,7);g.stroke();g.globalAlpha=(1-u)*(S.doux?.4:.85);im(SP.hB,o.x-LW*.8,o.y-LW*.8,LW*1.6,LW*1.6);g.globalAlpha=1}
 ondes=ondes.filter(o=>o.t<.42);g.globalCompositeOperation='source-over';
 if(G.arret&&G.arret.col!==undefined&&(mode==='bande'||mode==='rate')&&G.arret.col!==G.arret.x.l){g.fillStyle='#ff2e5b66';g.fillRect(PX+G.arret.col*LW,0,LW,H)}
 g.restore();if(mode!=='rate'&&mode!=='pause')tableau(dt) }
// premières parties : on montre où tombe le Perfect
function guide(dt){const b=mode==='jeu'?bT-(G.mode==='infini'?G.b0:G.part.debut):0;G.gA=(G.gA||0)+((b>16?0:1)-(G.gA||0))*Math.min(1,dt*3);if(b>16&&G.gA<.02){G.guide=0;return}
 const t=te().p+' : la ligne traverse la tuile',s=Math.min(17,PW/21),p=.5+.5*Math.sin(tic*5),y=LY+44;g.save();g.globalAlpha=G.gA*(.16+.16*p);g.fillStyle='#ffe46b';g.fillRect(PX,LY-HH*.18,PW,HH*.36);g.globalAlpha=G.gA;g.font=`700 ${s}px Outfit,sans-serif`;const w=g.measureText(t).width+34;g.fillStyle='#14033cd9';rr(g,PX+PW/2-w/2,y-19,w,38,19);g.fill();g.beginPath();g.moveTo(PX+PW/2-9,y-18);g.lineTo(PX+PW/2,y-30);g.lineTo(PX+PW/2+9,y-18);g.fill();g.fillStyle='#ffe46b';g.textAlign='center';g.textBaseline='middle';g.fillText(t,PX+PW/2,y+1);g.restore()}
function dessineTuile(x,cy,A){const X=PX+x.l*LW+1.5,w=LW-3,P=PEAU[x.l];g.globalAlpha=A;
 if(x.e===4)g.globalAlpha=.25;
 if(!x.h){if(x.ko)im(SP.ko,X-PAD,cy-HH/2-PAD);else if(x.e===0||x.e===4)im(SP.tap[x.l],X-PAD,cy-HH/2-PAD);
  else{const u=(tic-x.k)/.2;if(u<1){const s=1+.14*u;g.globalAlpha=(1-u)*(1-u);im(SP.on[x.l],X-PAD-(s-1)*(w/2+PAD),cy-HH/2-PAD-(s-1)*(HH/2+PAD),SP.on[x.l].w*s,SP.on[x.l].h*s)}}g.globalAlpha=1;return}
 const bas=cy+HH/2,haut=cy-x.h*PB+3,h=bas-haut;if(x.e===1){const al=1-(tic-x.k)/(x.plein?.45:.25);if(al<=0){g.globalAlpha=1;return}g.globalAlpha=al}
 const q=g.createLinearGradient(0,haut,0,bas);if(x.ko){q.addColorStop(0,'#8a1030');q.addColorStop(1,'#ff2e5b')}else{q.addColorStop(0,P.h);q.addColorStop(.12,rgba(P.h,.72));q.addColorStop(.5,P.f[0]);q.addColorStop(1,P.f[1])}
 rr(g,X+1.5,haut,w-3,h,9);if(!x.ko){g.fillStyle=P.f[1];g.fill()}g.fillStyle=q;g.fill();g.lineWidth=9;g.strokeStyle=rgba(P.h,.22);g.stroke();g.lineWidth=2.5;g.strokeStyle=x.ko?'#ffd0da':P.b;g.stroke();
 const mx=X+w/2;g.fillStyle='#ffffffb0';g.fillRect(mx-1,haut+16,2,Math.max(0,h-HH*.5-28));
 if(x.e===0){g.lineWidth=3.5;g.strokeStyle='#fff';g.beginPath();g.arc(mx,cy,LW*.17,0,7);g.stroke();g.fillStyle=P.h;g.beginPath();g.arc(mx,cy,LW*.08+1.5*Math.sin(tic*9),0,7);g.fill()}
 if(x.e===2||(x.e===1&&x.p>0)){const f=clamp(bas-h*(x.e===2?jauge(x):x.p),haut,bas-Math.min(h,LW*.34)),r=Math.min(w/2-2,(bas-f)*.9,Math.max(8,(f-haut)*.6+9));
  g.save();rr(g,X+2,haut,w-4,h,8);g.clip();g.beginPath();g.moveTo(X+2,bas);g.lineTo(X+2,f+r);g.quadraticCurveTo(X+2,f,mx,f);g.quadraticCurveTo(X+w-2,f,X+w-2,f+r);g.lineTo(X+w-2,bas);g.closePath();const z=g.createLinearGradient(0,f,0,bas);z.addColorStop(0,P.a[0]);z.addColorStop(.18,P.a[1]);z.addColorStop(1,P.a[2]);g.fillStyle=z;g.fill();g.restore();
  if(x.e===2){g.globalCompositeOperation='lighter';const s=LW*(1.15+.14*Math.sin(tic*26));im(SP.halo[x.l],mx-s/2,f-s/2,s,s);im(SP.hB,mx-s*.24,f-s*.24,s*.48,s*.48);g.globalCompositeOperation='source-over'}}
 g.globalAlpha=1 }
function ecris(t,x,y,s,al='center',p=800){g.textAlign=al;g.textBaseline='middle';g.font=`${p} ${s}px ${POLICE}`;g.fillStyle='#1b075299';g.fillText(t,x,y+2);g.fillStyle='#fff';g.fillText(t,x,y)}
function tableau(dt){const cx=PX+PW/2,a=PX+72,b=PX+PW-24,y=ST+30;
 if(G.mode==='infini'){ecris(G.touches+' tuiles',PX+62,y,18,'left');ecris('×'+G.taux.toFixed(2).replace('.',','),b+8,y,18,'right')}
 else{ let p=G.mode==='detente'?avance():G.tour===0?avance()*.5:.5+(G.tour-1+clamp((bT-G.part.boucle)/(G.part.fin-G.part.boucle),0,1))/6;const B=G.but;let lib='';
  if(B){lib=B.t==='serie'?`Série ${Math.min(G.serie,B.v)} sur ${B.v}`:B.t==='score'?`${Math.max(0,Math.ceil(G.r.chrono-G.duree))} s, objectif ${score(B.v)}`:B.t==='temps'?`Encore ${Math.max(0,Math.ceil(B.v-G.duree))} s`:B.t==='precision'?`${te().p} ${Math.round(100*G.parf/Math.max(1,G.touches))} % sur ${B.v} %`:G.r.tolere!==undefined?`« ${te().b} » : ${G.bien} sur ${G.r.tolere}`:'';p=B.t==='serie'?Math.max(G.maxS>=B.v?1:0,G.serie/B.v):B.t==='score'?G.score/B.v:B.t==='temps'?G.duree/B.v:avance()}
  p=clamp(p,0,1);g.fillStyle='#12053a80';rr(g,a-8,y-3,b-a+12,6,3);g.fill();g.fillStyle='#fff';rr(g,a-8,y-3,Math.max(6,(b-a)*p+8),6,3);g.fill();
  if(lib)ecris(lib,cx+18,ST+52,15.5);
  if(!B&&G.mode!=='detente')for(let i=0;i<6;i++){const[x]=posGain(i),ok=i<3?i<G.eto:i-3<G.cou;let s=i<3?12.5:11.5;if(G.gx&&G.gx.i===i){const u=tic-G.gx.t;if(u<.7)s*=1+1.6*Math.sin(Math.PI*Math.min(1,u/.7))}
   if(ok){g.globalCompositeOperation='lighter';im(SP.hO,x-24,y-24,48,48);g.globalCompositeOperation='source-over'}forme(i<3?ETO:COU,x,y+1.5,s+2,'#1b0752b0');forme(i<3?ETO:COU,x,y,s,ok?'#ffe04a':'#ffffff')} }
 G.pulse=(G.pulse||0)*Math.exp(-dt*12);ecris(score(G.score),cx,ST+(G.but?93:88),46*(1+.10*G.pulse));
 if(G.note){G.note.t+=dt;const u=G.note.t;if(u<.75){const c=mot(te().note[G.note.q],30,['#19b8ff #8a3cff','#ff4fc0 #8a3cff','#a24dff #ff4fb0 #ff9a4a'][G.note.q]),z=u<.08?.7+u/.08*.45:1.15-.15*Math.min(1,(u-.08)/.1);g.globalAlpha=u>.5?1-(u-.5)/.25:1;im(c,cx-c.w*z/2,ST+138-c.h*z/2,c.w*z,c.h*z);if(G.note.s>1&&!(G.but&&G.but.t==='serie'))ecris('×'+G.note.s,cx,ST+174,25);g.globalAlpha=1}}
 for(const o of pops){o.t+=dt;const u=o.t/o.v;if(u>=1)continue;const z=u<.14?.4+u/.14*.75:1.15-.15*Math.min(1,(u-.14)/.12);g.globalAlpha=u>.7?1-(u-.7)/.3:1;const Y=o.y+(o.m||0)*u;im(o.c,o.x-o.c.w*z/2,Y-o.c.h*z/2,o.c.w*z,o.c.h*z);g.globalAlpha=1}pops=pops.filter(o=>o.t<o.v) }
function doigts(dt){if(!traces.length)return;g.globalCompositeOperation='lighter';for(const o of traces){o.t+=dt;const u=o.t/.22;if(u<1){g.globalAlpha=.5*(1-u);const s=LW*(.5+.5*u);im(SP.hB,o.x-s/2,o.y-s/2,s,s)}}g.globalAlpha=1;g.globalCompositeOperation='source-over';traces=traces.filter(o=>o.t<.22)}
function particules(dt){if(!parts.length)return;g.globalCompositeOperation='lighter';for(const p of parts){p.t+=dt;p.vy+=760*dt;p.vx*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.w*dt;const u=1-p.t/p.v;if(u<=0)continue;g.globalAlpha=u;if(p.f)forme(ETO,p.x,p.y,p.s*1.1,p.c,p.r);else{g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/2,p.s,p.s);g.restore()}}g.globalAlpha=1;g.globalCompositeOperation='source-over';parts=parts.filter(p=>p.t<p.v&&p.y<H+40)}
// si l'appareil peine, on allège la finesse avant que ça saccade ; 30 images/s régulières = mode économie d'énergie, on ne touche à rien
let cumul=0,vus=0,calme=0;function mesure(d){if(d>200)return;if(mode!=='jeu'){if(mode!=='debut'&&mode!=='fin'&&!Danse.visible)calme=calme?calme+(d-calme)*.02:d;return}cumul+=d;if(++vus<100)return;const m=cumul/vus;cumul=vus=0;if((m>19.5&&m<31)||m>37||calme&&calme<22&&m>calme*1.25){if(Danse.allege())return;if(qual<=1.2)return;qual=Math.max(1.2,qual-.4);Fond.qualite(.5);taille()}}

/* ---------- doigts et clavier ---------- */
const zone=x=>clamp(Math.floor((x-PX)/LW),0,3);
cv.addEventListener('touchstart',e=>{e.preventDefault();for(const t of e.changedTouches)clic(t.clientX,t.clientY,e.timeStamp,t.identifier)},{passive:false});
for(const n of['touchend','touchcancel'])cv.addEventListener(n,e=>{e.preventDefault();for(const t of e.changedTouches)relache(t.identifier)},{passive:false});
cv.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
let souris=false;cv.addEventListener('mousedown',e=>{souris=true;clic(e.clientX,e.clientY,e.timeStamp,'s')});addEventListener('mouseup',()=>{if(souris){souris=false;relache('s')}});
const TCH={KeyD:0,KeyF:1,KeyJ:2,KeyK:3};
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code in TCH&&mode==='jeu')clic(PX+(TCH[e.code]+.5)*LW,null,e.timeStamp,e.code);else if((e.code==='Escape'||e.code==='Space')&&mode==='jeu'){e.preventDefault();pause()}});
addEventListener('keyup',e=>{if(e.code in TCH)relache(e.code)});
for(const n of['gesturestart','contextmenu','dblclick'])document.addEventListener(n,e=>e.preventDefault());

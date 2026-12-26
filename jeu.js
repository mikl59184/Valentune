'use strict';
const $=i=>document.getElementById(i), clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const AUTO=/auto/.test(location.search+location.hash);
const cadre=(()=>{try{return window.self!==window.top}catch(e){return true}})();
const appli=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
const iOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);

/* ---------- sauvegarde ---------- */
const CLE='valentune.v1'; let S={n:1,doux:false,deca:0,vib:true,best:{}};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(CLE)||'{}'))}catch(e){}
const sauve=()=>{try{localStorage.setItem(CLE,JSON.stringify(S))}catch(e){}};
if(matchMedia('(prefers-reduced-motion: reduce)').matches&&!localStorageA())S.doux=true;
function localStorageA(){try{return !!localStorage.getItem(CLE)}catch(e){return false}}

/* ---------- son ---------- */
const NOTES=['F#2','A2','C3','D#3','F#3','A3','C4','D#4','F#4','A4','C5','D#5','F#5','A5','C6','D#6','F#6','A6'];
const DEMI={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11};
const midi=s=>12*(+s.slice(-1)+1)+DEMI[s.slice(0,-1)];
const KEYS=NOTES.map(midi), CASE=3.1;
const Son={ctx:null,fond:null,piano:null,pret:false,part:null,
 init(){ if(this.ctx)return; try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){} const A=window.AudioContext||window.webkitAudioContext; const c=this.ctx=new A({latencyHint:'interactive'});
  this.sortie=c.createDynamicsCompressor(); const o=this.sortie; o.threshold.value=-7;o.ratio.value=5;o.attack.value=.004;o.release.value=.14;o.knee.value=6;
  this.gen=c.createGain();this.gen.gain.value=.88; o.connect(this.gen).connect(c.destination);
  this.gFond=c.createGain();this.gFond.gain.value=.8; this.filtre=c.createBiquadFilter();this.filtre.type='lowpass';this.filtre.frequency.value=20000; this.gFond.connect(this.filtre).connect(o);
  this.gPiano=c.createGain();this.gPiano.gain.value=.64;this.gPiano.connect(o);
  const n=Math.floor(c.sampleRate*1.5),ir=c.createBuffer(2,n,c.sampleRate); for(let k=0;k<2;k++){const d=ir.getChannelData(k);let y=0;for(let i=0;i<n;i++){const x=(Math.random()*2-1)*Math.exp(-i/c.sampleRate*4.6);y+=(x-y)*.55;d[i]=(x-y*.55)*Math.min(1,i/400)}}
  const rv=c.createConvolver();rv.buffer=ir;const gr=c.createGain();gr.gain.value=.17;this.gPiano.connect(rv).connect(gr).connect(o);
  c.onstatechange=()=>{if(c.state!=='running'&&mode==='jeu')pause()}; },
 async charge(){ this.init(); const f=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u);return r.arrayBuffer()};
  const [a,b,j]=await Promise.all([f('audio/roi-montagne.mp3'),f('audio/piano.mp3'),fetch('audio/roi-montagne.json').then(r=>r.json())]);
  this.part=j; prepare(j); const dec=x=>new Promise((ok,ko)=>{const p=this.ctx.decodeAudioData(x,ok,ko);if(p&&p.catch)p.catch(ko)});
  this.piano=await dec(b); this.zP=this.zero(this.piano); this.fond=await dec(a); this.zF=this.zero(this.fond); this.pret=true; },
 // un top très court en tête de fichier donne le zéro exact, quel que soit le navigateur
 zero(b){const d=b.getChannelData(0),n=Math.floor(b.sampleRate*.2);let m=0,k=0;for(let i=0;i<n;i++){const v=Math.abs(d[i]);if(v>m){m=v;k=i}}return k/b.sampleRate+.2-.0004},
 reveil(){ try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){} this.init(); if(this.ctx.state!=='running')return this.ctx.resume().catch(()=>{}); },
 voix:[],
 note(m,v,quand=0,taux=1){ if(!this.piano)return; const c=this.ctx,t=Math.max(quand,c.currentTime); let k=0;for(let i=1;i<KEYS.length;i++)if(Math.abs(KEYS[i]-m)<Math.abs(KEYS[k]-m))k=i;
  const s=c.createBufferSource(),g=c.createGain(); s.buffer=this.piano;s.playbackRate.value=2**((m-KEYS[k])/12)*taux; const G0=Math.pow(v,1.5);
  g.gain.setValueAtTime(G0,t);g.gain.setTargetAtTime(0,t+1.05,.26); s.connect(g).connect(this.gPiano); s.start(t,this.zP+k*CASE,2.6);
  const o={g,t,m,s};s.onended=()=>{const i=this.voix.indexOf(o);if(i>=0)this.voix.splice(i,1)};
  for(const x of this.voix)if(x.m===m&&x.t<t-.01)x.g.gain.setTargetAtTime(0,t,.03);
  this.voix.push(o); if(this.voix.length>28){const x=this.voix.shift();x.g.gain.cancelScheduledValues(0);x.g.gain.setTargetAtTime(0,c.currentTime,.03)} },
 coupe(){const t=this.ctx.currentTime;for(const x of this.voix)if(x.t>t+.005){x.g.gain.cancelScheduledValues(0);x.g.gain.setValueAtTime(0,t);try{x.s.stop(t+.01)}catch(e){}}},
 toc(){ const c=this.ctx,t=c.currentTime; if(!this.bToc){const n=Math.floor(c.sampleRate*.03),b=this.bToc=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++){const u=i/c.sampleRate;d[i]=(Math.sin(6.283*1850*u)*.6+(Math.random()*2-1)*.4)*Math.exp(-u*230)*Math.min(1,i/20)}}
  const s=c.createBufferSource(),g=c.createGain();s.buffer=this.bToc;g.gain.value=.10;s.connect(g).connect(this.sortie);s.start(t) },
 // horloge lissée : la montre de l'écran recalée en douceur sur celle du son
 dec:null, maintenant(){const p=performance.now()/1000,r=this.ctx.currentTime;if(this.dec===null||Math.abs(r-p-this.dec)>.06)this.dec=r-p;else this.dec+=(r-p-this.dec)*.04;return p+this.dec},
 src:null,seg:null,
 joue(off,taux=1,quand=0,fondu=.02){ this.stop(); const c=this.ctx,t=Math.max(quand,c.currentTime+.06),s=this.src=c.createBufferSource(); s.buffer=this.fond;s.playbackRate.value=taux;
  const g=this.gSrc=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+fondu);s.connect(g).connect(this.gFond);s.start(t,this.zF+off);this.seg={t,off,taux}; },
 temps(t){return this.seg?this.seg.off+(t-this.seg.t)*this.seg.taux:0},
 stop(d=.03){ if(this.src){const s=this.src,g=this.gSrc,c=this.ctx;try{g.gain.cancelScheduledValues(0);g.gain.setTargetAtTime(0,c.currentTime,d);s.stop(c.currentTime+d*6)}catch(e){}this.src=null} },
 bande(){ // arrêt façon platine
  const s=this.src,c=this.ctx,t=c.currentTime; if(!s)return; try{s.playbackRate.cancelScheduledValues(0);s.playbackRate.setValueAtTime(s.playbackRate.value,t);s.playbackRate.linearRampToValueAtTime(.05,t+.75);this.gSrc.gain.setTargetAtTime(0,t+.45,.12);s.stop(t+1.3)}catch(e){} this.src=null },
 ambiance(on){ const c=this.ctx,f=this.filtre.frequency,g=this.gFond.gain,t=c.currentTime; f.cancelScheduledValues(0);g.cancelScheduledValues(0);
  if(on){ if(!this.fond)return; this.stop(); const s=this.src=c.createBufferSource();s.buffer=this.fond;s.loop=true;s.loopStart=this.zF+b2t(D.s2);s.loopEnd=this.zF+b2t(D.build);
   this.gSrc=c.createGain();this.gSrc.gain.setValueAtTime(0,t);this.gSrc.gain.linearRampToValueAtTime(1,t+1.5);s.connect(this.gSrc).connect(this.gFond);s.start(t,s.loopStart);this.seg=null;f.setValueAtTime(420,t);g.setValueAtTime(.62,t); this.amb={t} }
  else{f.setValueAtTime(20000,t);g.setValueAtTime(.8,t);this.amb=null} }
};

/* ---------- partition : battements <-> secondes ---------- */
let SEC=[],D={},CH=[];
function prepare(j){let t=0;SEC=j.secs.map(([n,b,l,a,c])=>{const o={n,b,l,a,c,t};t+=a===c?60*l/a:60*l/(c-a)*Math.log(c/a);D[n]=b;return o});CH=j.charts}
function b2t(b){let s=SEC[0];for(const x of SEC)if(b>=x.b)s=x;const d=b-s.b;return s.a===s.c||d<0?s.t+60*d/s.a:s.t+60*s.l/(s.c-s.a)*Math.log((s.a+(s.c-s.a)*Math.min(d,s.l)/s.l)/s.a)+Math.max(0,d-s.l)*60/s.c}
function t2b(t){let s=SEC[0];for(const x of SEC)if(t>=x.t)s=x;const d=t-s.t;return s.a===s.c||d<0?s.b+d*s.a/60:s.b+s.a*s.l/(s.c-s.a)*(Math.exp(d*(s.c-s.a)/(60*s.l))-1)}
const secA=b=>{let s=SEC[0];for(const x of SEC)if(b>=x.b)s=x;return s.n};

/* ---------- écran ---------- */
const cv=$('jeu'),g=cv.getContext('2d'); let W=0,H=0,R=2,PX=0,PW=0,LW=0,LY=0,ST=0,SB=0,HH=0,PB=0;
const NIV=[{pb:.25,hb:.62,tard:.46,nom:'Facile'},{pb:.275,hb:.5,tard:.40,nom:'Normal'},{pb:.32,hb:.5,tard:.31,nom:'Expert'}];
const sonde=document.createElement('div');sonde.style.cssText='position:fixed;visibility:hidden;padding:var(--st) 0 var(--sb)';document.body.append(sonde);
let qual=Math.min(devicePixelRatio||1,2);
function taille(){ W=innerWidth;H=innerHeight;R=qual;cv.width=Math.round(W*R);cv.height=Math.round(H*R);Fond.taille(W,H);
 const c=getComputedStyle(sonde);ST=parseFloat(c.paddingTop)||0;SB=parseFloat(c.paddingBottom)||0;
 PW=Math.min(W,H*.62);PX=(W-PW)/2;LW=PW/4;LY=Math.round((H-SB)*.775);tuiles();placeLogo(false) }
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*R);c.height=Math.ceil(h*R);const x=c.getContext('2d');x.scale(R,R);c.w=w;c.h=h;return[c,x]};
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
const SP={}; const PAD=22;
function tuiles(){ const N=NIV[G?G.dif:S.n]; PB=H*N.pb; HH=PB*N.hb*.985; const w=LW-3;
 // tuile à toucher : noir laqué, liseré néon
 {const[c,x]=toile(w+PAD*2,HH+PAD*2);x.translate(PAD,PAD);const q=x.createLinearGradient(0,0,0,HH);q.addColorStop(0,'#2b1487');q.addColorStop(.45,'#12063f');q.addColorStop(1,'#06021c');
  x.shadowColor='#19f0ff';x.shadowBlur=17*R;rr(x,1.5,1.5,w-3,HH-3,9);x.fillStyle=q;x.fill();x.shadowBlur=0;x.lineWidth=2.5;x.strokeStyle='#6ff8ff';x.stroke();
  x.save();rr(x,3,3,w-6,HH-6,7);x.clip();const b=x.createLinearGradient(0,0,w,HH*.5);b.addColorStop(0,'#ffffff4d');b.addColorStop(.5,'#ffffff00');x.fillStyle=b;x.beginPath();x.moveTo(0,0);x.lineTo(w,0);x.lineTo(0,HH*.55);x.fill();
  const l=x.createLinearGradient(0,HH-26,0,HH);l.addColorStop(0,'#19f0ff00');l.addColorStop(1,'#19f0ff80');x.fillStyle=l;x.fillRect(0,HH-26,w,26);x.restore();SP.tap=c}
 {const[c,x]=toile(w+PAD*2,HH+PAD*2);x.translate(PAD,PAD);x.shadowColor='#8dfcff';x.shadowBlur=20*R;const q=x.createLinearGradient(0,0,0,HH);q.addColorStop(0,'#ffffff');q.addColorStop(.5,'#8ffbff');q.addColorStop(1,'#19e6ff');rr(x,1.5,1.5,w-3,HH-3,9);x.fillStyle=q;x.fill();SP.on=c}
 {const[c,x]=toile(w+PAD*2,HH+PAD*2);x.translate(PAD,PAD);x.shadowColor='#ff2050';x.shadowBlur=22*R;rr(x,1.5,1.5,w-3,HH-3,9);x.fillStyle='#ff2e5b';x.fill();x.shadowBlur=0;x.lineWidth=3;x.strokeStyle='#ffd0da';x.stroke();SP.ko=c}
 // faisceau de colonne
 {const h=LY;const[c,x]=toile(LW,h);const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#19f0ff00');q.addColorStop(.55,'#4df3ff2e');q.addColorStop(1,'#c8ffffc0');x.fillStyle=q;x.fillRect(0,0,LW,h);SP.fais=c}
 for(const[k,a]of[['hT','25,240,255'],['hR','255,60,180'],['hB','255,255,255'],['hO','255,210,60']]){const s=120,[c,x]=toile(s,s),q=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);q.addColorStop(0,`rgba(${a},1)`);q.addColorStop(.22,`rgba(${a},.55)`);q.addColorStop(1,`rgba(${a},0)`);x.fillStyle=q;x.fillRect(0,0,s,s);SP[k]=c}
 for(const k in MOTS)delete MOTS[k];
}
const im=(c,x,y,w=c.w,h=c.h)=>g.drawImage(c,x,y,w,h);
const POLICE='Unbounded,Outfit,sans-serif';
const MOTS={}; // textes dégradés mis en cache
function mot(t,s,cols){const k=t+s+cols;if(MOTS[k])return MOTS[k];g.save();g.font=`900 ${s}px ${POLICE}`;let w=g.measureText(t).width;g.restore();if(w>PW-26){s*=(PW-26)/w;w=PW-26}
 const p=s*.55,[c,x]=toile(w+p*2,s*1.25+p*2);x.font=`900 ${s}px ${POLICE}`;x.textBaseline='middle';x.lineJoin='round';const y=c.h/2;const q=x.createLinearGradient(p,0,p+w,0);cols.split(' ').forEach((z,i,a)=>q.addColorStop(a.length>1?i/(a.length-1):0,z));
 x.shadowColor=cols.split(' ')[0];x.shadowBlur=s*.45*R;x.lineWidth=s*.17;x.strokeStyle='#ffffff';x.strokeText(t,p,y);x.shadowBlur=0;x.fillStyle=q;x.fillText(t,p,y);return MOTS[k]=c}
const ETO=new Path2D('M0-1 .3-.36 1-.29.47.19.63.87 0 .5-.63.87-.47.19-1-.29-.3-.36Z'), COU=new Path2D('M-1-.5-.52-.02 0-.86.52-.02 1-.5.78.7-.78.7Z');
function forme(P,x,y,s,col,rot=0){g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(s,s);g.fillStyle=col;g.fill(P);g.restore()}

/* ---------- partie ---------- */
let mode='debut',G=null,parts=[],ondes=[],pops=[],traces=[],coul=[0,0,0,0],flash=0,flashC='255,255,255',secoue=0,tic=0,compte=null,dern=0;
const SEMI=[0,2,4,5], TAUX=SEMI.map(s=>2**(s/12));
function nouvelle(dif){ G={dif,tour:0,taux:1,score:0,serie:0,maxS:0,combo:0,touches:0,parf:0,vie:true,eto:0,cou:0,sec:'',cd:9,fini:false}; tuiles(); G.t=monte(0); parts=[];ondes=[];pops=[] }
function monte(b0){return CH[G.dif].filter(t=>t[0]>=b0).map(([b,h,l,n])=>({b,h,l,n,t:b2t(b),e:0,k:0}))}
function lance(){ if(!Son.pret)return; Son.ambiance(false); nouvelle(S.n); G.dec=decal(); G.lent=latence()>.045; va('jeu'); Son.joue(0,1); G.pre=true }
const latence=()=>Math.min(.35,Son.ctx.outputLatency||0), decal=()=>{const l=latence();return (l>.06?l:l*.35)+S.deca/1000};
let sT=0,bT=0;
function clic(x,y,quand,id){ // un doigt se pose : on cherche la tuile visée, où qu'elle soit à l'écran
 if(mode!=='jeu')return; const n=performance.now(); if(!(quand<=n+2&&n-quand<150))quand=n; // horodatage douteux sur certains téléphones
 const t=Son.temps(quand/1000+Son.dec)-G.dec*G.taux, b=t2b(t), col=zone(x), vu=[0,0,0,0], traine=16+PB*(t2b(t+.09)-b)*G.taux; let c=null,cd=0,note=9;
 if(y!==null)traces.push({x,y,t:0});
 for(const q of G.t){ const dt=(q.t-t)/G.taux; if(dt>2.6)break; if(q.e!==0)continue; const suivante=vu[q.l]++; // la première de chaque colonne, ou celle qui est exactement sous le doigt
  const gx=PX+q.l*LW, dx=Math.max(0,gx-x,x-gx-LW)/LW; if(dx>.26)continue; // le doigt peut déborder d'un quart de colonne
  const cy=LY-(q.b-b)*PB, direct=y!==null&&y>(q.h?cy-q.h*PB:cy-HH/2)-traine&&y<cy+HH/2+30;
  if(!direct&&(dt>.32||suivante))continue; if(!direct&&dt>.12&&n-(G['d'+q.l]||-999)<75)continue; // rebond du même doigt
  const pile=direct&&!dx&&y>(q.h?cy-q.h*PB:cy-HH/2)-6&&y<cy+HH/2+6, s=dx*1.6+Math.abs(dt)*(direct?.35:1)-(pile?2:0); // doigt posé en plein sur une tuile : c'est elle, sans discussion
  if(s<note){note=s;c=q;cd=dt} }
 if(c)return touche(c,cd,id);
 for(const q of G.t)if(q.h&&q.e===1&&q.l===col&&!q.plein&&b<q.b+q.h){q.e=2;q.id=id;return} // on peut rattraper une tenue lâchée
 if(G.dif===0||n-(G['d'+col]||-999)<260)return; let q0=null; for(const q of G.t)if(q.e===0){if(!q0)q0=q;if(q.l===col){if((q.t-t)/G.taux<1.2)return;break}}
 if(q0&&Math.abs(q0.t-t)/G.taux<.15)faute(q0,col);
}
// sur les téléphones dont le son sort avec du retard, la note est préparée d'avance pour tomber juste
function davance(A){ const t=Son.temps(A); for(const x of G.t){ const d=(x.t-t)/G.taux; if(d>.14)break; if(x.e===0&&!x.s&&d>-.05)sonne(x,Son.seg.t+(x.t-Son.seg.off)/G.taux) } }
function sonne(c,q){ c.s=1; for(const[d,m,v]of c.n)Son.note(m,v,d===0?q:Son.seg.t+(b2t(c.b+d)-Son.seg.off)/G.taux,G.taux) }
function touche(c,dt,id){
 const a=Math.abs(dt),q=a<=.09?2:a<=.17?1:0; G['d'+c.l]=performance.now(); c.e=c.h?2:1;c.id=id;c.k=tic;
 // en avance : la note tombe pile sur le temps, avec un petit toc tout de suite ; à l'heure ou en retard : elle part aussitôt
 if(!c.s)sonne(c,dt>0?Son.seg.t+(c.t-Son.seg.off)/G.taux:Son.ctx.currentTime); if(dt>.11)Son.toc();
 if(S.vib&&navigator.vibrate&&!AUTO)try{navigator.vibrate(q===2?14:9)}catch(e){}
 G.touches++;G.combo++; if(q===2){G.parf++;G.serie++;G.maxS=Math.max(G.maxS,G.serie)}else G.serie=0;
 G.score+=([40,70,100][q]+Math.min(50,G.serie))*(1+G.tour); G.pulse=1;
 const x=PX+(c.l+.5)*LW,y=clamp(LY-(c.b-bT)*PB,HH*.4,LY+HH*.3); coul[c.l]=1; ondes.push({x,y,t:0,c:q===2?'25,240,255':'255,120,210'}); eclats(x,y,q===2?15:9,q);
 G.note={q,t:0,s:G.serie};
 const P={15:'SUPER !',40:'GÉNIAL !',80:'INCROYABLE !',130:'MAGIQUE !',200:'LÉGENDAIRE !',300:'INARRÊTABLE !',420:'IRRÉELLE !'}[G.combo]; if(P){dire(P,40,'#8a3cff #ff2fa6 #ffb02e',H*.40);boum(.35)}
}
function relache(id){ if(!G)return; for(const x of G.t)if(x.e===2&&x.id===id){finTenue(x)} }
function finTenue(x){ const p=clamp((bT-x.b)/x.h,0,1); x.e=1;x.k=tic;x.p=p; const b=Math.round(100*Math.max(0,p-(x.a||0))); x.a=Math.max(x.a||0,p); G.score+=b*(1+G.tour); if(p>.93){x.plein=1;const X=PX+(x.l+.5)*LW;ondes.push({x:X,y:LY,t:0,c:'255,255,255'});eclats(X,LY-20,16,3);pops.push({c:mot('+100',24,'#19d8ff #7b3cff'),x:X,y:LY-LW*.9,t:0,v:.7,m:-40})} }
function eclats(x,y,n,q){ if(S.doux)n=n>>1; for(let i=0;i<n&&parts.length<240;i++){const a=-Math.PI/2+(Math.random()-.5)*2.5,v=120+Math.random()*430;parts.push({x:x+(Math.random()-.5)*LW*.7,y:y-Math.random()*26,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6,w:(Math.random()-.5)*12,s:3+Math.random()*(q>1?8:5),t:0,v:.5+Math.random()*.6,f:i%3===0?1:0,c:['#fff','#7dfbff','#ff7bd0','#ffe46b'][(Math.random()*(q>1?4:3))|0]})} }
function dire(t,s,c,y,v=1.0){pops=pops.filter(p=>!p.gros);pops.push({c:mot(t,s,c),x:PX+PW/2,y,t:0,v,gros:1})}
function boum(f,c='255,255,255'){flash=Math.max(flash,S.doux?f*.25:f);flashC=c}
function faute(x,col){ if(mode!=='jeu')return; mode='bande';G.arret={x,col,b:bT,t:tic};x.ko=1;for(const y of G.t)if(y.e===2)y.e=1; Son.coupe();Son.bande();Son.note(47,.7);Son.note(48,.6);Son.note(53,.45);boum(.5,'255,40,90');secoue=S.doux?.3:1;$('pause').classList.remove('on');
 setTimeout(()=>{ if(mode!=='bande')return; mode='rate'; rangs($('gRate'),G.eto,G.cou); const p=Math.round(avance()*100);
  $('rTitre').textContent=G.cou?'Quelle série !':p>85?'Oh non, si près !':p>40?'Belle partie !':'On y retourne ?';
  $('rTexte').textContent=G.vie?'Tu peux reprendre une fois, exactement là où tu étais.':score(G.score)+' points. Ta reprise a déjà servi.';
  $('reprendre').textContent=G.vie?'Reprendre ici':'Rejouer'; $('rRejouer').style.display=G.vie?'':'none'; if(!G.vie)record(); va('rate')},1050) }
const avance=()=>clamp((bT-D.s1)/(D.end-D.s1),0,1);
const score=n=>Math.round(n).toLocaleString('fr-FR');
function repart(x){ // compte à rebours puis reprise 4 temps avant la tuile
 const b=Math.max(x.b-4,0); x.ko=0; for(const y of G.t)if(y.b>=x.b-.001&&y.e!==1){y.e=0;y.s=0} if(x.e!==1){x.e=0;x.s=0}
 va('jeu');mode='compte';bT=b;sT=b2t(b);compte={b,t:0,n:4};parts=[];ondes=[] }
function pause(){ if(mode!=='jeu')return; mode='pause';Son.stop();Son.coupe();for(const y of G.t)if(y.e===2)y.e=1; const x=G.t.find(y=>y.e===0); G.arret={x:x||G.t[G.t.length-1],b:bT}; rangs($('gRate'),G.eto,G.cou);$('rTitre').textContent='Pause';$('rTexte').textContent=score(G.score)+' points';$('reprendre').textContent='Continuer';$('rRejouer').style.display='';va('rate');mode='pause' }
function record(){ const b=S.best[G.dif]||(S.best[G.dif]={s:0,e:0,c:0}),neuf=G.score>b.s&&b.s>0; b.s=Math.max(b.s,G.score);b.e=Math.max(b.e,G.eto);b.c=Math.max(b.c,G.cou);sauve();return neuf }
function gagne(){ mode='fin'; const n=record(); $('fTitre').textContent='Perfection !'; rangs($('gFin'),G.eto,G.cou); $('fScore').textContent=score(G.score); $('fRecord').textContent=n?'Nouveau record !':'Niveau '+NIV[G.dif].nom.toLowerCase()+' entièrement terminé';
 $('sPar').textContent=Math.round(100*G.parf/Math.max(1,G.touches))+' %';$('sSer').textContent=G.maxS;$('sNot').textContent=G.touches; va('fin'); Son.stop(.4) }
const svgE='<svg viewBox="-1.1 -1.1 2.2 2.2"><path d="M0-1 .3-.36 1-.29.47.19.63.87 0 .5-.63.87-.47.19-1-.29-.3-.36Z"/></svg>',svgC='<svg viewBox="-1.1 -1.1 2.2 2.2"><path d="M-1-.5-.52-.02 0-.86.52-.02 1-.5.78.7-.78.7Z"/></svg>';
function rangs(el,e,c,extra=''){el.innerHTML=svgE.repeat(3)+svgC.repeat(3)+extra;[...el.querySelectorAll('svg')].forEach((s,i)=>{if(i<3?i<e:i-3<c){s.classList.add('ok');s.style.animationDelay=i*.09+'s'}})}

/* ---------- image ---------- */
function image(ms){ requestAnimationFrame(image); const dt=Math.min(.05,(ms-dern)/1000||.016);mesure(ms-dern);dern=ms;tic+=dt; let k=0,e=.25;
 if(mode==='jeu'){ const A=Son.maintenant(); G.dec+=(decal()-G.dec)*Math.min(1,dt); sT=Son.temps(A)-G.dec*G.taux; bT=t2b(sT); if(G.lent)davance(A); avanceJeu() }
 else if(mode==='bande'){const u=Math.min(1,(tic-G.arret.t)/.8);bT=G.arret.b+.5*(1-(1-u)**2);}
 else if(mode==='compte'){compte.t+=dt;const n=3-Math.floor(compte.t/.6);if(n!==compte.n){compte.n=n;if(n>0){Son.note(71,.5);pops.push({c:mot(''+n,120,'#19f0ff #8a3cff #ff2fa6'),x:PX+PW/2,y:H*.42,t:0,v:.55,gros:1})}else{Son.joue(b2t(compte.b),G.taux,0,.25);Son.dec=null;mode='jeu';$('pause').classList.add('on')}}}
 if(G&&(mode==='jeu'||mode==='bande')){ const s=secA(bT); e={intro:.2,s1:.3+.3*clamp((bT-D.s1)/64,0,1),s2:.7,build:.4,s3:1,coda:1,end:.5}[s]; const fr=((bT%1)+1)%1; k=bT<0?0:Math.exp(-fr*4.2)*({intro:.25,s1:.35+.4*clamp((bT-D.s1)/64,0,1),build:bT>D.build+8?0:.6,end:0}[s]??1); if(mode==='bande')k=0 }
 else if(mode==='accueil'||mode==='debut'){k=.35*Math.exp(-((tic*2.1)%1)*3);e=.45}
 Fond.dessine(tic,k,e,S.doux?.35:1,dt);
 g.setTransform(R,0,0,R,0,0);g.clearRect(0,0,W,H);
 if(G&&mode!=='accueil'&&mode!=='debut')scene(dt,k,e);
 doigts(dt);particules(dt);
 if(flash>.01){g.fillStyle=`rgba(${flashC},${flash*.8})`;g.fillRect(0,0,W,H);flash*=Math.exp(-dt*7)}else flash=0;
}
function avanceJeu(){
 const s=secA(bT); if(s!==G.sec){ const a=G.sec;G.sec=s; Fond.palette(G.tour&&s==='build'?'couronne':s==='end'?'coda':s); if(s==='s2'&&a)boum(.45,'255,120,220'); if(s==='s3'){boum(.95);dire('À FOND !',52,'#ff2fa6 #ffb02e #19f0ff',H*.36,1.2);for(let i=0;i<4;i++)eclats(PX+(i+.5)*LW,LY,18,3)} if(s==='coda')boum(.5,'25,240,255') }
 if(G.tour===0&&bT<8){const n=Math.floor(bT);if(n>=4&&n!==G.cd&&n<8){G.cd=n;pops.push({c:mot(n===7?'GO !':''+(7-n),n===7?96:120,'#19f0ff #8a3cff #ff2fa6'),x:PX+PW/2,y:H*.42,t:0,v:.55,gros:1})}}
 const N=NIV[G.dif];
 for(const x of G.t){ const d=(sT-x.t)/G.taux; if(d<-1.6)break;
  if(x.e===0){ if(AUTO&&d>=-.012+((x.b*7919)%13)*.002){touche(x,-d,'auto');continue} if(d>N.tard)return faute(x,x.l) }
  else if(x.e===2){ const X=PX+(x.l+.5)*LW,Y=Math.min(LY,LY-(x.b-bT)*PB); if(Math.random()<.5)parts.length<240&&parts.push({x:X+(Math.random()-.5)*LW*.8,y:Y-10,vx:(Math.random()-.5)*90,vy:-160-Math.random()*300,r:0,w:5,s:2+Math.random()*5,t:0,v:.6,f:0,c:Math.random()<.5?'#fff':'#7dfbff'}); if(bT>=x.b+x.h)finTenue(x) } }
 // étoiles puis couronnes
 if(G.tour===0){const p=avance(),n=p>=1?3:p>=2/3?2:p>=1/3?1:0;if(n>G.eto){G.eto=n;gainFx(n-1)}}
 if(bT>=D.end&&!G.fini){ G.fini=true; if(G.tour>0){G.cou=G.tour;gainFx(2+G.tour)} record(); if(G.tour<3)dire('PLUS VITE !',50,'#ffb02e #ff2fa6 #8a3cff',H*.38,1.6); }
 if(G.fini&&bT>=D.end+2.6){ if(G.tour>=3)return gagne(); G.tour++;G.taux=TAUX[G.tour];G.t=monte(D.build);G.fini=false;G.sec='';Son.joue(b2t(D.build),G.taux);Son.dec=null }
}
function gainFx(i){ const[x,y]=posGain(i);G.gx={i,t:tic};boum(.4,'255,220,90');for(let j=0;j<26;j++)parts.push({x,y,vx:(Math.random()-.5)*420,vy:(Math.random()-.4)*360,r:0,w:8,s:4+Math.random()*8,t:0,v:.9,f:1,c:Math.random()<.6?'#ffe04a':'#fff'}) }
function posGain(i){const a=PX+72,b=PX+PW-24,y=ST+30;return[a+(b-a)*(i+1)/6,y]}
function scene(dt,k,e){
 g.save(); if(secoue>.01){g.translate((Math.random()-.5)*16*secoue,(Math.random()-.5)*12*secoue);secoue*=Math.exp(-dt*6)}
 if(PW<W){g.fillStyle='#0d033070';g.fillRect(0,0,PX,H);g.fillRect(PX+PW,0,PX,H)}
 // colonnes
 for(let i=0;i<=4;i++){g.fillStyle=`rgba(255,255,255,${.26+.25*k})`;g.fillRect(PX+i*LW-.75,0,1.5,H)}
 g.globalCompositeOperation='lighter'; for(let i=0;i<4;i++){if(coul[i]>.02){g.globalAlpha=coul[i]*(S.doux?.4:.9);im(SP.fais,PX+i*LW,0,LW,LY);coul[i]*=Math.exp(-dt*9)}} g.globalAlpha=1;
 g.globalCompositeOperation='source-over';
 for(const x of G.t){ const cy=LY-(x.b-bT)*PB; if(cy<-HH)break; if(cy-x.h*PB>H+HH&&!x.ko)continue; dessineTuile(x,cy) }
 // ligne de jeu
 g.globalCompositeOperation='lighter';g.globalAlpha=.55+.45*k;im(SP.hT,PX-20,LY-26-10*k,PW+40,52+20*k);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#fff';g.fillRect(PX,LY-1.5,PW,3);
 g.globalCompositeOperation='lighter';for(const o of ondes){o.t+=dt;const u=o.t/.42;if(u>=1)continue;const r=LW*(.25+.95*u);g.lineWidth=7*(1-u);g.strokeStyle=`rgba(${o.c},${.9*(1-u)})`;g.beginPath();g.arc(o.x,o.y,r,0,7);g.stroke();g.globalAlpha=(1-u)*(S.doux?.4:.85);im(SP.hB,o.x-LW*.8,o.y-LW*.8,LW*1.6,LW*1.6);g.globalAlpha=1}
 ondes=ondes.filter(o=>o.t<.42);g.globalCompositeOperation='source-over';
 if(G.arret&&G.arret.col!==undefined&&(mode==='bande'||mode==='rate')&&G.arret.col!==G.arret.x.l){g.fillStyle='#ff2e5b66';g.fillRect(PX+G.arret.col*LW,0,LW,H)}
 g.restore(); if(mode!=='rate'&&mode!=='fin'&&mode!=='pause')tableau(dt);
}
function dessineTuile(x,cy){ const X=PX+x.l*LW+1.5,w=LW-3;
 if(!x.h){ if(x.ko)return im(SP.ko,X-PAD,cy-HH/2-PAD); if(x.e===0)return im(SP.tap,X-PAD,cy-HH/2-PAD);
  const u=(tic-x.k)/.2;if(u<1){const s=1+.14*u;g.globalAlpha=(1-u)*(1-u);im(SP.on,X-PAD-(s-1)*(w/2+PAD),cy-HH/2-PAD-(s-1)*(HH/2+PAD),SP.on.w*s,SP.on.h*s);g.globalAlpha=1}return }
 const bas=cy+HH/2,haut=cy-x.h*PB+3,h=bas-haut; let al=1; if(x.e===1){al=1-(tic-x.k)/.25;if(al<=0)return} g.globalAlpha=al;
 const q=g.createLinearGradient(0,haut,0,bas);if(x.ko){q.addColorStop(0,'#8a1030');q.addColorStop(1,'#ff2e5b')}else{q.addColorStop(0,'#1b8dff');q.addColorStop(.5,'#1b2fc0');q.addColorStop(1,'#0a0433')}
 rr(g,X+1.5,haut,w-3,h,9);g.fillStyle=q;g.fill();g.lineWidth=9;g.strokeStyle='#19f0ff38';g.stroke();g.lineWidth=2.5;g.strokeStyle=x.ko?'#ffd0da':'#6ff8ff';g.stroke();
 const mx=X+w/2; g.fillStyle='#d6ffffb0';g.fillRect(mx-1,haut+16,2,Math.max(0,h-HH*.5-28));
 if(x.e===0){g.lineWidth=3.5;g.strokeStyle='#fff';g.beginPath();g.arc(mx,cy,LW*.17,0,7);g.stroke();g.fillStyle='#19f0ff';g.beginPath();g.arc(mx,cy,LW*.08+1.5*Math.sin(tic*9),0,7);g.fill()}
 if(x.e===2||(x.e===1&&x.p>0)){ const f=x.e===2?Math.max(haut,Math.min(bas-HH*.62,LY-LW*.42)):Math.max(haut,bas-h*x.p); const r=Math.min(w/2-2,(bas-f)*.9,Math.max(8,(f-haut)*.6+9));
  g.save();rr(g,X+2,haut,w-4,h,8);g.clip();g.beginPath();g.moveTo(X+2,bas);g.lineTo(X+2,f+r);g.quadraticCurveTo(X+2,f,mx,f);g.quadraticCurveTo(X+w-2,f,X+w-2,f+r);g.lineTo(X+w-2,bas);g.closePath();const z=g.createLinearGradient(0,f,0,bas);z.addColorStop(0,'#e4ffff');z.addColorStop(.18,'#3ff2ff');z.addColorStop(1,'#00c3ff');g.fillStyle=z;g.fill();g.restore();
  if(x.e===2){g.globalCompositeOperation='lighter';const s=LW*(1.15+.14*Math.sin(tic*26));im(SP.hT,mx-s/2,f-s/2,s,s);im(SP.hB,mx-s*.24,f-s*.24,s*.48,s*.48);g.globalCompositeOperation='source-over'} }
 g.globalAlpha=1 }
function tableau(dt){ const cx=PX+PW/2;
 // barre d'étoiles et de couronnes
 const a=PX+72,b=PX+PW-24,y=ST+30; let p=G.tour===0?avance()*.5:.5+(G.tour-1+clamp((bT-D.build)/(D.end-D.build),0,1))/6; if(G.fini&&G.tour)p=.5+G.tour/6;
 g.fillStyle='#12053a80';rr(g,a-8,y-3,b-a+12,6,3);g.fill();g.fillStyle='#fff';rr(g,a-8,y-3,Math.max(6,(b-a)*p+8),6,3);g.fill();
 for(let i=0;i<6;i++){const[x]=posGain(i),ok=i<3?i<G.eto:i-3<G.cou;let s=i<3?12.5:11.5;if(G.gx&&G.gx.i===i){const u=tic-G.gx.t;if(u<.7)s*=1+1.6*Math.sin(Math.PI*Math.min(1,u/.7))}
  if(ok){g.globalCompositeOperation='lighter';im(SP.hO,x-24,y-24,48,48);g.globalCompositeOperation='source-over'} forme(i<3?ETO:COU,x,y+1.5,s+2,'#1b0752b0');forme(i<3?ETO:COU,x,y,s,ok?'#ffe04a':'#ffffff')}
 // score et jugement
 G.pulse=(G.pulse||0)*Math.exp(-dt*12);const s=46*(1+.10*G.pulse);g.textAlign='center';g.textBaseline='middle';g.font=`800 ${s}px ${POLICE}`;const t=score(G.score);g.fillStyle='#1b075299';g.fillText(t,cx,ST+88+2.5);g.fillStyle='#fff';g.fillText(t,cx,ST+88);
 if(G.note){G.note.t+=dt;const u=G.note.t;if(u<.75){const c=mot(['BIEN','SUPER','PARFAIT'][G.note.q],30,['#19b8ff #8a3cff','#ff4fc0 #8a3cff','#a24dff #ff4fb0 #ff9a4a'][G.note.q]),z=u<.08?.7+u/.08*.45:1.15-.15*Math.min(1,(u-.08)/.1);g.globalAlpha=u>.5?1-(u-.5)/.25:1;im(c,cx-c.w*z/2,ST+138-c.h*z/2,c.w*z,c.h*z);
   if(G.note.s>1){g.font=`800 25px ${POLICE}`;const n='×'+G.note.s;g.fillStyle='#1b075299';g.fillText(n,cx,ST+174+2);g.fillStyle='#fff';g.fillText(n,cx,ST+174)}g.globalAlpha=1}}
 for(const o of pops){o.t+=dt;const u=o.t/o.v;if(u>=1)continue;const z=u<.14?.4+u/.14*.75:1.15-.15*Math.min(1,(u-.14)/.12);g.globalAlpha=u>.7?1-(u-.7)/.3:1;const Y=o.y+(o.m||0)*u;im(o.c,o.x-o.c.w*z/2,Y-o.c.h*z/2,o.c.w*z,o.c.h*z);g.globalAlpha=1} pops=pops.filter(o=>o.t<o.v) }
function doigts(dt){ if(!traces.length)return; g.globalCompositeOperation='lighter';for(const o of traces){o.t+=dt;const u=o.t/.22;if(u<1){g.globalAlpha=.5*(1-u);const s=LW*(.5+.5*u);im(SP.hB,o.x-s/2,o.y-s/2,s,s)}} g.globalAlpha=1;g.globalCompositeOperation='source-over';traces=traces.filter(o=>o.t<.22) }
function particules(dt){ if(!parts.length)return; g.globalCompositeOperation='lighter'; for(const p of parts){p.t+=dt;p.vy+=760*dt;p.vx*=.985;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.w*dt;const u=1-p.t/p.v;if(u<=0)continue;g.globalAlpha=u;if(p.f)forme(ETO,p.x,p.y,p.s*1.1,p.c,p.r);else{g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/2,p.s,p.s);g.restore()}} g.globalAlpha=1;g.globalCompositeOperation='source-over';parts=parts.filter(p=>p.t<p.v&&p.y<H+40) }
// si l'appareil peine, on allège la finesse avant que ça saccade
let cumul=0,vus=0;function mesure(d){ if(mode!=='jeu'||d>200)return; cumul+=d;if(++vus<180)return; const m=cumul/vus;cumul=vus=0; if(((m>19.5&&m<31)||m>37)&&qual>1.2){qual=Math.max(1.2,qual-.4);Fond.qualite(.5);taille()} } // 30 images/s régulières = mode économie d'énergie, on ne touche à rien

/* ---------- doigts et clavier ---------- */
const zone=x=>clamp(Math.floor((x-PX)/LW),0,3);
cv.addEventListener('touchstart',e=>{e.preventDefault();for(const t of e.changedTouches)clic(t.clientX,t.clientY,e.timeStamp,t.identifier)},{passive:false});
for(const n of['touchend','touchcancel'])cv.addEventListener(n,e=>{e.preventDefault();for(const t of e.changedTouches)relache(t.identifier)},{passive:false});
cv.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
let souris=false;cv.addEventListener('mousedown',e=>{souris=true;clic(e.clientX,e.clientY,e.timeStamp,'s')});addEventListener('mouseup',()=>{if(souris){souris=false;relache('s')}});
const TCH={KeyD:0,KeyF:1,KeyJ:2,KeyK:3};
addEventListener('keydown',e=>{if(e.repeat)return;if(e.code in TCH&&mode==='jeu'){clic(PX+(TCH[e.code]+.5)*LW,null,e.timeStamp,e.code)}else if(e.code==='Escape'||e.code==='Space'){if(mode==='jeu'){e.preventDefault();pause()}}});
addEventListener('keyup',e=>{if(e.code in TCH)relache(e.code)});
for(const n of['gesturestart','contextmenu','dblclick'])document.addEventListener(n,e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();if(Son.ctx&&Son.amb)Son.stop()}else if(Son.ctx&&mode!=='debut'){Son.reveil();if(mode==='accueil')setTimeout(()=>mode==='accueil'&&Son.ambiance(true),150)}});
addEventListener('pointerdown',()=>{if(Son.ctx&&mode!=='debut'&&Son.ctx.state!=='running')Son.reveil()});

/* ---------- vues ---------- */
function va(v){ for(const x of document.querySelectorAll('.vue:not(.feuille):not(#paysage)'))x.classList.toggle('on',x.id===v); mode=v; $('pause').classList.toggle('on',v==='jeu'); $('logo').classList.toggle('off',v!=='debut'&&v!=='accueil'); if(v==='accueil'){Fond.palette('accueil');majAcc()} }
function majAcc(){ const b=S.best[S.n]||{s:0,e:0,c:0}; rangs($('gAcc'),b.e,b.c,b.s?`<b>${score(b.s)}</b>`:''); for(const x of $('niv').children)x.setAttribute('aria-pressed',+x.dataset.n===S.n); $('jouer').disabled=!Son.pret;$('jouer').textContent=Son.pret?'Jouer':erreur?'Réessayer':'Chargement…';if(erreur)$('jouer').disabled=false; $('ajout').style.display=appli?'none':'' }
function accueil(){ G=null;parts=[];ondes=[];pops=[];va('accueil');Son.ambiance(true) }
for(const x of $('niv').children)x.onclick=()=>{S.n=+x.dataset.n;sauve();majAcc();Son.note([71,73,74][S.n],.55)};
$('jouer').onclick=()=>{Son.reveil();if(erreur){charger();majAcc();return}lance()};
$('pause').onclick=pause; $('rRejouer').onclick=$('fRejouer').onclick=()=>{if(G)record();Son.reveil();lance()}; $('rAccueil').onclick=$('fAccueil').onclick=()=>{if(G)record();accueil()};
$('reprendre').onclick=()=>{Son.reveil();if(mode==='pause')return repart(G.arret.x);if(!G.vie)return lance();G.vie=false;repart(G.arret.x)};
// raccourci plein écran
const icoP='<svg viewBox="0 0 24 24"><path d="M12 15V3m0 0L8 7m4-4 4 4M7 11H5v10h14V11h-2"/></svg>',icoQ='<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/></svg>',icoM='<svg viewBox="0 0 24 24"><path d="M12 5v.01M12 12v.01M12 19v.01" stroke-width="3.4"/></svg>';
let invite=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();invite=e});
$('ajout').onclick=async()=>{ if(invite){invite.prompt();invite=null;return}
 const E=iOS||!/Android/.test(navigator.userAgent)?[[icoP,'Dans Safari, touche Partager. Si tu ne le vois pas, il est derrière les trois points.'],[icoQ,"Choisis « Sur l'écran d'accueil »."],['<img src="icons/icon-180.png" alt="">',"Laisse « Ouvrir comme app web » activé si l'option s'affiche, puis touche Ajouter."]]:[[icoM,'Dans Chrome, ouvre le menu, les trois points en haut à droite.'],[icoQ,"Choisis « Ajouter à l'écran d'accueil »."],['<img src="icons/icon-180.png" alt="">','Confirme : Valentune arrive avec son icône.']];
 $('etapes').innerHTML=E.map(([i,t])=>`<div class="etape"><i>${i}</i><span>${t}</span></div>`).join('');
 $('noteAjout').textContent=cadre?"Le raccourci fonctionnera une fois le jeu en ligne à sa propre adresse. Ici, c'est un aperçu.":"Ajoute-le avant de jouer : les scores de l'icône sont séparés de ceux de Safari."; $('fAjout').classList.add('on') };
$('okAjout').onclick=()=>$('fAjout').classList.remove('on');
$('reglages').onclick=()=>{majReg();$('fReg').classList.add('on')};$('okReg').onclick=()=>$('fReg').classList.remove('on');
for(const f of['fAjout','fReg'])$(f).addEventListener('click',e=>{if(e.target===$(f))$(f).classList.remove('on')});
function majReg(){$('deca').value=S.deca;$('vDeca').textContent=(S.deca>0?'+':'')+S.deca+' ms';$('doux').setAttribute('aria-pressed',!!S.doux);$('vib').setAttribute('aria-pressed',!!S.vib);$('vib').style.display=navigator.vibrate&&!iOS?'':'none'}
$('deca').oninput=e=>{S.deca=+e.target.value;majReg();sauve()};$('vib').onclick=()=>{S.vib=!S.vib;majReg();sauve();if(S.vib)try{navigator.vibrate(14)}catch(e){}};$('doux').onclick=()=>{S.doux=!S.doux;majReg();sauve()};

/* ---------- logo : Valentine devient Valentune ---------- */
const Logo={},LET=[...'VALENTINE'],TUNE=[...'TUNE'],NT=[71,73,74,76];
(()=>{const l=$('logo');Logo.l=LET.map(c=>{const s=document.createElement('span');s.className='L';s.textContent=c;l.append(s);return s});Logo.u=document.createElement('span');Logo.u.className='L';Logo.u.textContent='U';l.append(Logo.u);
 Logo.t=TUNE.map((c,i)=>{const d=document.createElement('div');d.className='tuile';d.textContent=c;l.append(d);const f=e=>{e.preventDefault();Son.reveil();Son.note(NT[i],.85);d.classList.remove('joue');void d.offsetWidth;d.classList.add('joue');const r=d.getBoundingClientRect();eclats(r.left+r.width/2,r.top+20,14,3)};d.addEventListener('pointerdown',f);return d})})();
let logoFait=false;
function placeLogo(anime){ if(!W)return; const L=Math.min(W-40,430),x0=(W-L)/2; g.save();g.setTransform(1,0,0,1,0,0);g.font=`800 100px ${POLICE}`;const av=[...LET,'U'].map(c=>g.measureText(c).width);g.restore();
 const s1=L/av.slice(0,9).reduce((a,b)=>a+b)*100,y1=H*.40-s1/2,p1=[];let x=x0;for(let i=0;i<9;i++){p1.push(x);x+=av[i]*s1/100}
 const s2=L/av.slice(0,5).reduce((a,b)=>a+b)*100,top=ST+Math.max(26,H*.062),p2=[];x=x0;for(let i=0;i<5;i++){p2.push(x);x+=av[i]*s2/100}
 const ec=9,tw=(L-3*ec)/4,th=Math.min(tw*1.85,H*.19),ty=top+s2*1.12; Object.assign(Logo,{s1,y1,p1,av,s2,p2,top,tw,th,ty,x0,ec});
 const T=(e,X,Y,k,tr)=>{e.style.transition=tr||'none';e.style.transform=`translate(${X}px,${Y}px) scale(${k})`};
 Logo.T=T; Logo.l.forEach((e,i)=>{e.style.fontSize=s2+'px';if(!logoFait){T(e,p1[i],y1,s1/s2);e.style.opacity=1}else if(i<5)T(e,p2[i],top,1);else e.style.opacity=0});
 Logo.u.style.fontSize=s2+'px'; T(Logo.u,p1[6]+(av[6]-av[9])*s1/200,-s2*2,s1/s2);Logo.u.style.opacity=logoFait?0:1;
 Logo.t.forEach((d,i)=>{d.style.width=tw+'px';d.style.height=th+'px';d.style.fontSize=tw*.56+'px';if(logoFait){T(d,x0+i*(tw+ec),ty,1);d.style.opacity=1}else d.style.opacity=0}) }
const att=ms=>new Promise(r=>setTimeout(r,ms));
async function ouverture(){ if(mode!=='debut'||Logo.go)return;Logo.go=true;$('debut').classList.remove('on');const{T,s1,s2,p1,y1,av,tw,th,ty,x0,ec,p2,top}=Logo,z=s1/s2;
 // le I tombe
 const I=Logo.l[6];I.style.transition='transform .6s cubic-bezier(.5,-.3,.9,.6),opacity .25s .42s';I.style.transform=`translate(${p1[6]+14}px,${H+60}px) rotate(38deg) scale(${z})`;Son.note(59,.6);await att(330);
 // le U prend sa place
 const w=s1/100,dx=(av[9]-av[6])*w;for(let i=0;i<9;i++)if(i!==6)T(Logo.l[i],p1[i]+(i<6?-dx/2:dx/2),y1,z,'transform .4s cubic-bezier(.3,1.5,.5,1)');T(Logo.u,p1[6]-dx/2,y1,z,'transform .42s cubic-bezier(.4,1.35,.6,1)');await att(330);Son.note(66,.75);Son.note(54,.5);boum(.35,'255,120,220');eclats(p1[6]+av[6]*w/2,y1+s1*.5,22,3);await att(520);
 // les quatre tuiles s'allument
 const src=[Logo.l[5],Logo.u,Logo.l[7],Logo.l[8]],px=[p1[5]-dx/2,p1[6]-dx/2,p1[7]+dx/2,p1[8]+dx/2];
 for(let i=0;i<5;i++)T(Logo.l[i],p2[i],top,1,`transform .75s cubic-bezier(.3,1.2,.4,1) ${.12*i}s`);
 for(let i=0;i<4;i++){const d=Logo.t[i];T(d,px[i],y1-10,.42);d.style.opacity=0;void d.offsetWidth;d.style.transition='transform .55s cubic-bezier(.3,1.45,.5,1),opacity .12s';d.style.opacity=1;d.style.transform=`translate(${x0+i*(tw+ec)}px,${ty}px) scale(1)`;src[i].style.transition='opacity .1s';src[i].style.opacity=0;Son.note(NT[i],.85);Son.note(NT[i]-12,.45);boum(.16,'25,240,255');eclats(x0+i*(tw+ec)+tw/2,ty+th*.3,14,3);await att(215)}
 Son.note(78,.8);Son.note(71,.5);Son.note(66,.5);Son.note(59,.55);logoFait=true;await att(520);va('accueil');await att(350);if(mode==='accueil')Son.ambiance(true) }
addEventListener('pointerup',()=>{if(mode==='debut'){Son.reveil();ouverture()}});
addEventListener('touchend',()=>{if(Son.ctx&&Son.ctx.state!=='running')Son.reveil()},{passive:true});
addEventListener('keydown',()=>{if(mode==='debut'){Son.reveil();ouverture()}});

/* ---------- démarrage ---------- */
let erreur=false;
function charger(){erreur=false;return Son.charge().then(()=>{majAcc();if(mode==='accueil'&&!Son.amb)Son.ambiance(true)}).catch(e=>{console.warn(e);erreur=true;majAcc()})}
addEventListener('resize',()=>{const p=mode==='jeu';if(p)pause();taille()});
taille();requestAnimationFrame(image);
Promise.all(['800 40px Unbounded','900 40px Unbounded','500 16px Outfit'].map(f=>document.fonts.load(f,'VALENTUNE É'))).then(taille).catch(()=>{});
charger();
if('serviceWorker'in navigator&&!cadre&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

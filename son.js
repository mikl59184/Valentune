'use strict';
/* ---------- partition : battements <-> secondes ---------- */
class Partition{
 constructor(j){Object.assign(this,j);let t=0;this.S=j.secs.map(([n,b,l,a,c])=>{const o={n,b,l,a,c,t};t+=a===c?60*l/a:60*l/(c-a)*Math.log(c/a);return o})}
 b2t(b){let s=this.S[0];for(const x of this.S)if(b>=x.b)s=x;const d=b-s.b;return s.a===s.c||d<0?s.t+60*d/s.a:s.t+60*s.l/(s.c-s.a)*Math.log((s.a+(s.c-s.a)*Math.min(d,s.l)/s.l)/s.a)+Math.max(0,d-s.l)*60/s.c}
 t2b(t){let s=this.S[0];for(const x of this.S)if(t>=x.t)s=x;const d=t-s.t;return s.a===s.c||d<0?s.b+d*s.a/60:s.b+s.a*s.l/(s.c-s.a)*(Math.exp(d*(s.c-s.a)/(60*s.l))-1)}
 zone(b){let s=this.parts[0];for(const x of this.parts)if(b>=x[0]-1e-6)s=x;return s}
 fort(){let r=null;for(const x of this.parts)if(x[2]>=4&&!r)r=x;return(r||this.parts[Math.floor(this.parts.length/2)])[0]}
}
/* ---------- son ---------- */
const NOTES=['F#2','A2','C3','D#3','F#3','A3','C4','D#4','F#4','A4','C5','D#5','F#5','A5','C6','D#6','F#6','A6'];
const DEMI={C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11};
const KEYS=NOTES.map(s=>12*(+s.slice(-1)+1)+DEMI[s.slice(0,-1)]), CASE=3.1;
const Son={ctx:null,piano:null,part:null,actuel:null,gp:1,surArret:null,
 init(){ if(this.ctx)return; try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){} const A=window.AudioContext||window.webkitAudioContext, c=this.ctx=new A({latencyHint:'interactive'});
  const o=this.sortie=c.createDynamicsCompressor(); o.threshold.value=-7;o.ratio.value=5;o.attack.value=.004;o.release.value=.14;o.knee.value=6;
  this.gen=c.createGain();this.gen.gain.value=.88;o.connect(this.gen).connect(c.destination);
  this.gFond=c.createGain();this.gFond.gain.value=.8;this.filtre=c.createBiquadFilter();this.filtre.type='lowpass';this.filtre.frequency.value=20000;this.gFond.connect(this.filtre).connect(o);
  this.gPiano=c.createGain();this.gPiano.gain.value=.64;this.gPiano.connect(o);
  const n=Math.floor(c.sampleRate*1.5),ir=c.createBuffer(2,n,c.sampleRate); for(let k=0;k<2;k++){const d=ir.getChannelData(k);let y=0;for(let i=0;i<n;i++){const x=(Math.random()*2-1)*Math.exp(-i/c.sampleRate*4.6);y+=(x-y)*.55;d[i]=(x-y*.55)*Math.min(1,i/400)}}
  const rv=c.createConvolver();rv.buffer=ir;const gr=c.createGain();gr.gain.value=.17;this.gPiano.connect(rv).connect(gr).connect(o);
  c.onstatechange=()=>{if(c.state!=='running'&&this.surArret)this.surArret()} },
 dec1(x){return new Promise((ok,ko)=>{const p=this.ctx.decodeAudioData(x,ok,ko);if(p&&p.catch)p.catch(ko)})},
 async lis(u){const r=await fetch(u);if(!r.ok)throw Error(u);return r.arrayBuffer()},
 chargePiano(){this.init();return this.pPiano||(this.pPiano=this.lis('audio/piano.mp3').then(b=>this.dec1(b)).then(b=>{this.piano=b;this.zP=this.zero(b)}).catch(e=>{this.pPiano=null;throw e}))},
 // deux morceaux décodés au maximum : au-delà, un téléphone manque vite de mémoire
 cache:new Map(),
 charge(id){ this.init(); let e=this.cache.get(id); if(e){this.cache.delete(id);this.cache.set(id,e);return e.p}
  e={}; e.p=Promise.all([this.lis('audio/'+id+'.mp3').then(b=>this.dec1(b)),fetch('audio/'+id+'.json').then(r=>{if(!r.ok)throw Error(id);return r.json()})]).then(async([b,j])=>{if(j.son)await this.chargeBanc(j.son);Object.assign(e,{b,z:this.zero(b),part:new Partition(j),ok:true});return e}).catch(x=>{this.cache.delete(id);throw x});
  this.cache.set(id,e); this.menage(id); return e.p },
 menage(garde){for(const k of[...this.cache.keys()]){if(this.cache.size<=2)break;if(k!==garde&&k!==this.actuel)this.cache.delete(k)}},
 // les bancs de sons que plus aucun morceau en mémoire n'utilise sont rendus au téléphone
 trie(garde){const u=new Set([garde,this.part&&this.part.son]);for(const e of this.cache.values())if(e.part)u.add(e.part.son);for(const k in this.bancs)if(!u.has(k))delete this.bancs[k]},
 pret(id){const e=this.cache.get(id);return !!(e&&e.ok&&this.piano)},
 // autres instruments (célesta, basson), chargés seulement par les morceaux qui les demandent
 bancs:{},chargeBanc(n){const B=this.bancs;if(!B[n]){const o=B[n]={};o.p=this.lis('audio/'+n+'.mp3').then(b=>this.dec1(b)).then(b=>{o.z=this.zero(b);o.b=b;this.trie(n)}).catch(e=>{delete B[n];throw e})}return B[n].p},
 prendre(id){const e=this.cache.get(id);this.actuel=id;this.fond=e.b;this.zF=e.z;this.part=e.part;this.gp=e.part.gp||1;return e.part},
 // un top très court en tête de fichier donne le zéro exact, quel que soit le navigateur
 zero(b){const d=b.getChannelData(0),n=Math.floor(b.sampleRate*.2);let m=0,k=0;for(let i=0;i<n;i++){const v=Math.abs(d[i]);if(v>m){m=v;k=i}}return k/b.sampleRate+.2-.0004},
 reveil(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}this.init();if(this.ctx.state!=='running')return this.ctx.resume().catch(()=>{})},
 voix:[],
 note(m,v,quand=0,taux=1){ if(!this.piano)return; const c=this.ctx,t=Math.max(quand,c.currentTime);let k=0;for(let i=1;i<KEYS.length;i++)if(Math.abs(KEYS[i]-m)<Math.abs(KEYS[k]-m))k=i;
  const bc=this.part&&this.part.son&&this.bancs[this.part.son],cl=bc&&bc.b,s=c.createBufferSource(),g=c.createGain();s.buffer=cl?bc.b:this.piano;s.playbackRate.value=2**((m-KEYS[k])/12)*taux;
  g.gain.setValueAtTime(Math.pow(v,1.5)*this.gp,t);g.gain.setTargetAtTime(0,t+1.05,.26);s.connect(g).connect(this.gPiano);s.start(t,(cl?bc.z:this.zP)+k*CASE,2.6);
  const o={g,t,m,s};s.onended=()=>{const i=this.voix.indexOf(o);if(i>=0)this.voix.splice(i,1)};
  for(const x of this.voix)if(x.m===m&&x.t<t-.01)x.g.gain.setTargetAtTime(0,t,.03);
  this.voix.push(o);if(this.voix.length>28){const x=this.voix.shift();x.g.gain.cancelScheduledValues(0);x.g.gain.setTargetAtTime(0,c.currentTime,.03)} },
 coupe(){const t=this.ctx.currentTime;for(const x of this.voix)if(x.t>t+.005){x.g.gain.cancelScheduledValues(0);x.g.gain.setValueAtTime(0,t);try{x.s.stop(t+.01)}catch(e){}}},
 toc(f=1850,v=.10){const c=this.ctx,t=c.currentTime,n=Math.floor(c.sampleRate*.03);if(!this.bToc){const b=this.bToc=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++){const u=i/c.sampleRate;d[i]=(Math.sin(6.283*1850*u)*.6+(Math.random()*2-1)*.4)*Math.exp(-u*230)*Math.min(1,i/20)}}
  const s=c.createBufferSource(),g=c.createGain();s.buffer=this.bToc;s.playbackRate.value=f/1850;g.gain.value=v;s.connect(g).connect(this.sortie);s.start(t)},
 souffle(d=.9,haut=true){ // montée ou retombée de bruit entre deux morceaux
  const c=this.ctx,t=c.currentTime,n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(haut?i/n:1-i/n);
  const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(haut?400:7000,t);f.frequency.exponentialRampToValueAtTime(haut?7000:300,t+d);g.gain.value=.22;s.connect(f).connect(g).connect(this.sortie);s.start(t)},
 // horloge lissée : la montre de l'écran recalée en douceur sur celle du son
 dec:null,maintenant(){const p=performance.now()/1000,r=this.ctx.currentTime;if(this.dec===null||Math.abs(r-p-this.dec)>.06)this.dec=r-p;else this.dec+=(r-p-this.dec)*.04;return p+this.dec},
 src:null,seg:null,amb:null,
 joue(off,taux=1,quand=0,fondu=.02){ this.stop();const c=this.ctx,t=Math.max(quand,c.currentTime+.06),s=this.src=c.createBufferSource();s.buffer=this.fond;s.playbackRate.value=taux;
  const g=this.gSrc=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+fondu);s.connect(g).connect(this.gFond);s.start(t,Math.max(0,this.zF+off));this.seg={t,off,taux} },
 temps(t){return this.seg?this.seg.off+(t-this.seg.t)*this.seg.taux:0},
 stop(d=.03){if(this.src){const s=this.src,g=this.gSrc,c=this.ctx;try{g.gain.cancelScheduledValues(0);g.gain.setTargetAtTime(0,c.currentTime,d);s.stop(c.currentTime+d*6)}catch(e){}this.src=null}},
 bande(){const s=this.src,c=this.ctx,t=c.currentTime;if(!s)return;try{s.playbackRate.cancelScheduledValues(0);s.playbackRate.setValueAtTime(s.playbackRate.value,t);s.playbackRate.linearRampToValueAtTime(.05,t+.75);this.gSrc.gain.setTargetAtTime(0,t+.45,.12);s.stop(t+1.3)}catch(e){}this.src=null},
 net(){const t=this.ctx.currentTime;for(const[p,v]of[[this.filtre.frequency,20000],[this.gFond.gain,.8]]){p.cancelScheduledValues(0);p.setValueAtTime(v,t)}this.amb=null;this.jeton++},
 // musique des menus : étouffée sur l'accueil, en clair quand on choisit un morceau
 jeton:0,async ambiance(id,clair){ const j=++this.jeton; if(this.amb&&this.amb.id===id){this.amb.clair=clair;return this.teinte(clair)}
  let e;try{e=await this.charge(id)}catch(x){return} if(j!==this.jeton||!this.ctx)return; const c=this.ctx,t=c.currentTime,p=e.part;this.stop(.08);
  const s=this.src=c.createBufferSource();s.buffer=e.b;s.loop=true;s.loopStart=e.z+p.b2t(p.fort());s.loopEnd=e.z+p.b2t(p.end);this.gSrc=c.createGain();this.gSrc.gain.setValueAtTime(0,t);this.gSrc.gain.linearRampToValueAtTime(1,t+(clair?.25:1.4));s.connect(this.gSrc).connect(this.gFond);s.start(t,s.loopStart);this.seg=null;this.amb={id,clair};this.teinte(clair,true) },
 teinte(clair,net){const t=this.ctx.currentTime,f=this.filtre.frequency,g=this.gFond.gain;for(const p of[f,g]){p.cancelScheduledValues(0)}if(net){f.setValueAtTime(clair?16000:420,t);g.setValueAtTime(clair?.62:.6,t)}else{f.setTargetAtTime(clair?16000:420,t,.25);g.setTargetAtTime(clair?.62:.6,t,.2)}},
 silence(){this.jeton++;this.amb=null;this.stop(.12)}
};

'use strict';
const I=(d,x='')=>`<svg class="i" viewBox="0 0 24 24" ${x}>${d}</svg>`;
const ICO={maison:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4Z"/>',note:'<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.6"/><circle cx="17.5" cy="16" r="2.6"/>',eclair:'<path d="M13 3 5 14h6l-1 7 8-11h-6Z"/>',coupe:'<path d="M7 4h10v5a5 5 0 0 1-10 0ZM7 6H4c0 3 1 5 3.5 5M17 6h3c0 3-1 5-3.500 5M12 14v3m-4 3h8"/>',infini:'<path d="M7.500 8.500c-5 0-5 7 0 7 4 0 5-7 9-7 5 0 5 7 0 7-4 0-5-7-9-7Z"/>',reglages:'<path d="M4 7h9m5 0h2M4 17h2m5 0h9"/><circle cx="15.500" cy="7" r="2.500"/><circle cx="8.500" cy="17" r="2.500"/>',cadenas:'<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',partage:'<path d="M12 15V3m0 0L8 7m4-4 4 4M7 11H5v10h14V11h-2"/>',plus:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.500v7M8.500 12h7"/>',points:'<path d="M12 5v.01M12 12v.01M12 19v.01" stroke-width="3.400"/>',ok:'<path d="m5 12.500 4.500 4.500L19 7.500" stroke-width="3"/>',soleil:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.600 5.600 7 7m10 10 1.400 1.400m0-12.800L17 7M7 17l-1.400 1.400"/>',flamme:'<path d="M12 3c1 4 5 5.500 5 10.500A5 5 0 0 1 7 13.500c0-2 1-3 2-4 .500 1.500 1.200 2 2 2.300C11.500 9 10.500 6 12 3Z"/>'};
const ETOILE='<svg viewBox="-1.1 -1.1 2.2 2.2"><path d="M0-1 .3-.36 1-.29.47.19.63.87 0 .5-.63.87-.47.19-1-.29-.3-.36Z"/></svg>';
const degr=c=>`background:linear-gradient(165deg,${c[1][0]},${c[1][1]} 50%,${c[1][2]})`;
const jourDe=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`, hier=()=>{const d=new Date();d.setDate(d.getDate()-1);return jourDe(d)};

/* ---------- progression ---------- */
const liste=()=>S.secret?[...MORCEAUX,SECRET]:MORCEAUX, niv=m=>m.expert?2:S.n;
const etoiles=()=>maxDe(S,'e'), ouvert=m=>m.expert?!!S.secret:S.tout||etoiles()>=m.etoiles, meilleur=(id,n)=>(S.best[id]||{})[n]||{s:0,e:0,c:0};
function niveau(x=S.xp){let n=1,b=250;while(x>=b){x-=b;n++;b=250+(n-1)*180}return{n,x,b,nom:TITRES[Math.min(TITRES.length,n)-1]}}
const suiteJour=()=>S.jour.fait===jourDe()||S.jour.fait===hier()?S.jour.suite:0;
function defiDuJour(){const d=jourDe();let h=7;for(const c of d)h=(h*31+c.charCodeAt(0))>>>0;const R=['miroir','nuit','fantome','eclair','vagues','seule'],r=R[(h>>>3)%R.length],J=d<'2027-01-02'?MORCEAUX.filter(z=>z.id!=='fee'&&z.id!=='sorcier'):MORCEAUX,m=J[(h>>>7)%J.length];return{id:'jour',nom:REGLES[r].nom,m:m.id,n:S.n,r:{[r]:1},but:{t:'finir'},txt:`Termine « ${m.nom} ». ${REGLES[r].txt}`}}
function suggestion(){const L=MORCEAUX.filter(ouvert);return L.find(m=>meilleur(m.id,S.n).e<3)||L.find(m=>meilleur(m.id,S.n).c<3)||L[Math.floor(Math.random()*L.length)]}
const melange=()=>{const a=liste().map(m=>m.id);for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}const k=a.findIndex(x=>Son.pret(x));if(k>0)[a[0],a[k]]=[a[k],a[0]];return a};
const lettre=p=>p>=95?'S':p>=85?'A':p>=70?'B':p>=50?'C':'D';

/* on enregistre ce qui vient d'être joué ; appelable plusieurs fois dans une même partie sans rien compter en double */
function solde(fini){
 const xp0=S.xp,av=niveau(),of=MORCEAUX.filter(ouvert).map(m=>m.id),dT=G.touches-G.credit.t,dP=G.parf-G.credit.p,o={rec:false,neuf:[],ok:null};G.credit={t:G.touches,p:G.parf};let xp=dT+Math.round(dP*.5);const p=100*G.parf/Math.max(1,G.touches);
 S.st.tuiles+=dT;S.st.parf+=dP;S.st.serie=Math.max(S.st.serie,G.maxS);
 if(G.mode==='parcours'){const B=S.best[G.o.m]||(S.best[G.o.m]={}),b=B[G.dif]||(B[G.dif]={s:0,e:0,c:0});xp+=Math.max(0,G.eto-b.e)*30+Math.max(0,G.cou-b.c)*60;o.rec=G.score>b.s&&b.s>0;b.s=Math.max(b.s,Math.round(G.score));b.e=Math.max(b.e,G.eto);b.c=Math.max(b.c,G.cou);if(fini)b.p=Math.max(b.p||0,Math.round(p))}
 if(G.mode==='infini'){o.rec=G.touches>S.inf.t&&S.inf.t>0;S.inf.t=Math.max(S.inf.t,G.touches);S.inf.s=Math.max(S.inf.s,Math.round(G.score))}
 const entier=fini&&!G.r.chrono&&!(G.but&&G.but.t==='temps');if(entier&&G.tour===0&&!G.solde&&G.touches>20){if(G.mode==='detente')S.st.zen=1;else{if(!G.repris)S.st.sans++;S.st.prec=Math.max(S.st.prec,Math.round(p))}const h=new Date().getHours();if(h>=22||h<5)S.st.nuit=1}
 if(G.but&&!G.solde){o.ok=!!gagneBut();if(o.ok){if(G.mode==='jour'){const d=jourDe();if(S.jour.fait!==d){S.jour.suite=S.jour.fait===hier()?S.jour.suite+1:1;S.jour.fait=d;S.jour.max=Math.max(S.jour.max,S.jour.suite);xp+=60}}else if(!S.defis[G.o.defi]){S.defis[G.o.defi]=1;xp+=80}}}
 if(!S.secret&&etExpert(S)>=SECRET.expert){S.secret=1;o.secret=true}
 if(fini)G.solde=true; S.xp+=xp; for(const s of SUCCES)if(!S.succes[s.id]&&s.v(S)>=s.m){S.succes[s.id]=Date.now();S.xp+=s.x;o.neuf.push(['coupe','Succès : '+s.nom])}
 const ap=niveau();if(ap.n>av.n){o.neuf.unshift(['eclair',`Niveau ${ap.n} : ${ap.nom}`]);for(const t of TUILES)if(t.niv>av.n&&t.niv<=ap.n)o.neuf.push(['plus',`Nouvelles tuiles : ${t.nom}`])}
 for(const m of MORCEAUX)if(ouvert(m)&&!of.includes(m.id))o.neuf.unshift(['note',`Nouveau morceau : ${m.nom}`]);
 S.bas=G.touches>15?(p<30?1:0):S.bas||0;o.av=av;o.ap=ap;o.xp=S.xp-xp0;sauve();return o }

/* ---------- bilan de fin ---------- */
function termine(fini){ if(!G)return;const moi=G,o=solde(fini),p=Math.round(100*G.parf/Math.max(1,G.touches)),M=G.mode;Son.stop(.5);Son.coupe();
 const defi=M==='defi'||M==='jour';
 $('fTitre').textContent=defi?(o.ok?'Défi réussi !':'Défi manqué'):M==='infini'?'Fin de la course':!fini?'Fin de partie':G.tour===3?'Perfection !':G.tour?`${G.tour} couronne${G.tour>1?'s':''} !`:'Morceau terminé !';
 $('fQuoi').textContent=M==='infini'?`Mode infini, ${NIV[G.dif].nom}`:`${G.m.nom}, ${M==='detente'?'détente':NIV[G.dif].nom}`;
 $('gFin').style.display=M==='parcours'?'':'none';rangs($('gFin'),G.eto,G.cou); $('fRecord').textContent=o.rec?'Nouveau record !':'';
 $('fStats').innerHTML=(M==='infini'?[[score(G.touches),'tuiles'],['×'+G.taux.toFixed(2).replace('.',','),'vitesse'],[G.seg+1,G.seg?'passages':'passage'],[G.maxS,'série']]:[[fini||p?p+' %':'0 %',te().ps],[G.maxS,'série'],[G.touches,'tuiles'],[fini?lettre(p):Math.round(avance()*100)+' %',fini?'lettre':'parcouru']]).map(([a,b])=>`<div${b==='lettre'?' class="lien" role="button"':''}><b>${a}</b><span>${b}</span></div>`).join('');
 const n=o.ap;$('fXp').innerHTML=`<div><span>Niveau ${n.n}, ${n.nom}</span><span>+ ${score(o.xp)} points</span></div><div class="barre"><i style="width:${o.ap.n>o.av.n?0:100*o.av.x/o.av.b}%;transition:width .9s .4s"></i></div>`;requestAnimationFrame(()=>requestAnimationFrame(()=>{const i=$('fXp').querySelector('i');if(i)i.style.width=100*n.x/n.b+'%'}));
 $('fNeuf').innerHTML=o.neuf.map(([i,t],k)=>`<div class="neuf1" style="animation-delay:${.5+k*.18}s">${I(ICO[i])}<span></span></div>`).join('');[...$('fNeuf').querySelectorAll('span')].forEach((e,k)=>e.textContent=o.neuf[k][1]);
 // trop tôt ou trop tard : on le dit, avec le remède
 {const e=G.ecart/Math.max(1,G.touches),A=$('fAstuce');A.textContent='';if(p<45&&G.touches>15){if(Math.abs(S.deca)>=50){A.textContent=`Le décalage des tuiles est réglé sur ${S.deca} ms, ça gêne les ${te().p}. `;const b=document.createElement('button');b.textContent='Remettre à 0';b.onclick=()=>{S.deca=0;S.cal=0;sauve();A.textContent='C\'est fait, rejoue pour voir.'};A.append(b)}else A.textContent=e>.11?`Tu touches un peu tôt. ${te().p}, c'est quand la ligne blanche traverse la tuile.`:e<-.11?`Tu touches un peu tard. ${te().p}, c'est quand la ligne blanche traverse la tuile.`:`Vise le moment où la ligne blanche traverse la tuile.`}}
 // que faire ensuite
 const suiv=MORCEAUX[(MORCEAUX.indexOf(MOR[G.o.m])+1)%MORCEAUX.length],peut=ouvert(suiv),A=$('fPlus'),B=$('fRejouer');const met=(b,t,s,f)=>{b.innerHTML='';b.append(t);if(s){const x=document.createElement('small');x.textContent=s;b.append(x)}b.onclick=()=>{Son.reveil();f()}};
 const re=()=>lancer(M==='infini'?{...moi.o,...(f=>({file:f,m:f[0]}))(melange())}:moi.o),sv=()=>lancer({m:suiv.id,n:S.n,mode:M});B.style.display='';
 if(M==='parcours'&&fini&&G.tour<3){met(A,'Tenter la couronne','La suite repart, un peu plus vite',continuer);if(peut)met(B,'Morceau suivant','',sv);else met(B,'Rejouer','',re)}
 else if((M==='parcours'||M==='detente')&&fini&&peut){met(A,'Morceau suivant',suiv.nom,sv);met(B,'Rejouer','',re)}
 else if(M==='defi'&&o.ok){const k=DEFIS.find(d=>!S.defis[d.id]);if(k){met(A,'Défi suivant',k.nom,()=>{va('defis');ouvreDefi(k)});met(B,'Rejouer','',re)}else{met(A,'Retour aux défis','',()=>va('defis'));met(B,'Rejouer','',re)}}
 else if(M==='jour'&&o.ok){met(A,'Continuer',S.jour.suite>1?`${S.jour.suite} jours de suite`:'Reviens demain pour le suivant',()=>va('defis'));B.style.display='none'}
 else{met(A,defi?'Réessayer':'Rejouer','',re);B.style.display='none'}
 if(o.secret)setTimeout(()=>{if(mode==='fin'&&G===moi)revele()},2600);
 va('fin');Fond.palette(G.m.c[1],G.m.forme);const fin=G.score,t0=performance.now();(function c(){if(mode!=='fin'||G!==moi)return;const u=Math.min(1,(performance.now()-t0)/900);$('fScore').textContent=score(fin*(1-(1-u)**3));if(u<1)requestAnimationFrame(c)})();
 if(o.neuf.length)setTimeout(()=>{if(mode==='fin'){Son.note(83,.5);Son.note(90,.45,Son.ctx.currentTime+.12)}},700);
 setTimeout(()=>{if(mode==='fin'&&G===moi)Son.ambiance(moi.o.m,false)},M==='infini'||!fini?300:1200) }

/* ---------- navigation ---------- */
const ONGLETS=[['accueil','Accueil','maison'],['morceaux','Morceaux','note'],['defis','Défis','eclair'],['succes','Succès','coupe']];
$('onglets').innerHTML=ONGLETS.map(([v,t,i])=>`<button data-v="${v}">${I(ICO[i])}<span>${t}</span><i></i></button>`).join('');for(const b of $('onglets').children)b.onclick=()=>{Son.reveil();Son.toc(2400,.07);va(b.dataset.v)};
const MENU=['accueil','morceaux','defis','succes'];
function va(v){ for(const x of document.querySelectorAll('.vue:not(.feuille):not(#paysage)'))x.classList.toggle('on',x.id===v);const dav=mode;mode=v;$('pause').classList.toggle('on',v==='jeu');$('logo').classList.toggle('off',v!=='debut'&&v!=='accueil');$('onglets').classList.toggle('off',!MENU.includes(v));
 for(const b of $('onglets').children)b.setAttribute('aria-current',b.dataset.v===v);for(const f of document.querySelectorAll('.feuille.on'))f.classList.remove('on');
 if(MENU.includes(v)){G=null;parts=[];ondes=[];pops=[];({accueil:dAccueil,morceaux:dMorceaux,defis:dDefis,succes:dSucces})[v]();if(v!=='morceaux'){Fond.palette(PALACCUEIL,1);Son.ctx&&Son.ambiance(S.dernier,false)}}
 if(!iOS&&!cadre&&v!==dav){if(v==='accueil'){}else if(dav==='accueil')try{history.pushState({v},'')}catch(e){}} }
const accueil=()=>va('accueil');
addEventListener('popstate',()=>{if(mode==='jeu'){pause();try{history.pushState({},'')}catch(e){}}else if(mode!=='debut')accueil()});
$('fMenu').onclick=()=>{const m=G.mode;va(m==='defi'||m==='jour'?'defis':m==='infini'?'accueil':'morceaux')};
let tAvis=0;function avis(t){$('avis').innerHTML=`<div class="neuf1">${I(ICO.coupe)}<span></span></div>`;$('avis').querySelector('span').textContent=t;$('avis').classList.add('on');clearTimeout(tAvis);tAvis=setTimeout(()=>$('avis').classList.remove('on'),2800)}

/* ---------- accueil ---------- */
const total=()=>`${ETOILE}<span>${etoiles()}</span>`;
function anneau(n){const c=2*Math.PI*19;return`<svg class="anneau" viewBox="0 0 46 46"><circle cx="23" cy="23" r="19" stroke="#ffffff33"/><circle cx="23" cy="23" r="19" stroke="#ff6fc4" stroke-linecap="round" stroke-dasharray="${c*n.x/n.b} ${c}" transform="rotate(-90 23 23)"/><text x="23" y="28.500">${n.n}</text></svg>`}
function dAccueil(){const n=niveau(),s=suggestion(),j=defiDuJour(),fait=S.jour.fait===jourDe();
 $('aNiv').innerHTML=`${anneau(n)}<span><b>${n.nom}</b><small>Niveau ${n.n}</small></span>`;$('aEt').innerHTML=total();$('reglages').innerHTML=I(ICO.reglages);
 $('jouer').innerHTML=`Jouer<small></small>`;$('jouer').querySelector('small').textContent=s.nom;$('jouer').onclick=()=>lancer({m:s.id,n:S.n,mode:'parcours'});
 $('mInfini').innerHTML=`${I(ICO.infini)}<span><b>Infini</b><small>${S.inf.t?`Record : ${score(S.inf.t)} tuiles`:'Tous les airs, sans fin'}</small></span>`;
 $('mJour').innerHTML=`${I(ICO[fait?'ok':'soleil'])}<span><b>Défi du jour</b><small>${fait?`Réussi, ${S.jour.suite} jour${S.jour.suite>1?'s':''} de suite`:j.nom}</small></span>`;
 if(mode==='accueil'&&!S.secret&&etExpert(S)>=SECRET.expert){S.secret=1;S.succes.secret=S.succes.secret||Date.now();sauve();setTimeout(()=>{if(mode==='accueil')revele()},900)}
 {const b=$('mSecret'),r=meilleur('galop',2);b.style.display=S.secret?'':'none';if(S.secret){b.innerHTML=`<span class="v">${ART('galop')}</span><span><b>Galop infernal</b><small>${r.s?'Record : '+score(r.s):'Expert, à toute vitesse'}</small></span><span class="gains"></span>`;rangs(b.querySelector('.gains'),r.e,0);[...b.querySelector('.gains').children].slice(3).forEach(x=>x.remove())}}
 $('ajout').innerHTML=I(ICO.partage)+"Ajouter à l'écran d'accueil";$('ajout').style.display=appli?'none':'';if(logoFait)placeLogo() }
/* le morceau caché */
const galop=()=>lancer({m:'galop',n:2,mode:'parcours'});
function revele(){va('secret');$('sCarte').innerHTML=ART('galop');$('sCarte').style.cssText=degr(SECRET.c);Fond.palette(SECRET.c[2],2);boum(.7,'255,200,80');if(Son.ctx){[62,66,69,74,78,81,86].forEach((n,i)=>Son.note(n,.45+.05*i,Son.ctx.currentTime+i*.085));Son.note(50,.6)}for(let k=0;k<3;k++)setTimeout(()=>{if(mode==='secret')eclats(PX+PW*(.2+.3*k),H*.30,40,3,1.5)},250+k*220);setTimeout(()=>{if(mode==='secret'&&Son.ctx)Son.ambiance('galop',true)},1500)}
$('sJouer').onclick=$('mSecret').onclick=()=>{Son.reveil();galop()};$('sTard').onclick=()=>accueil();
$('mInfini').onclick=()=>{const f=melange();lancer({m:f[0],n:S.n,mode:'infini',file:f})};
$('mJour').onclick=()=>ouvreDefi(defiDuJour());$('aNiv').onclick=()=>va('succes');$('reglages').onclick=()=>{majReg();$('fReg').classList.add('on')};

/* ---------- morceaux ---------- */
let choisi=null,tExt=0; const cartes=$('cartes');
function poseCartes(){cartes.innerHTML=liste().map(m=>`<button class="carte" data-id="${m.id}" style="${degr(m.c)}">${ART(m.id)}</button>`).join('');for(const c of cartes.children)c.setAttribute('aria-label',MOR[c.dataset.id].nom);
 for(const c of cartes.children)c.onclick=()=>{if(c.classList.contains('ici'))$('mJouer').click();else cartes.scrollTo({left:c.offsetLeft-(cartes.clientWidth-c.offsetWidth)/2,behavior:'smooth'})}}
poseCartes();
function dMorceaux(){ $('mEt').innerHTML=total();if(cartes.children.length!==liste().length)poseCartes();for(const c of cartes.children){const m=MOR[c.dataset.id],b=meilleur(m.id,niv(m));c.querySelectorAll('.clef,.med').forEach(x=>x.remove());if(!ouvert(m)){const r=m.etoiles-etoiles();c.insertAdjacentHTML('beforeend',`<div class="clef">${I(ICO.cadenas)}Encore ${r} étoile${r>1?'s':''}</div>`)}else if(b.p)c.insertAdjacentHTML('beforeend',`<div class="med">${lettre(b.p)}</div>`);else if(m.neuf&&![0,1,2].some(d=>meilleur(m.id,d).s))c.insertAdjacentHTML('beforeend','<div class="med neuf">Nouveau</div>')}
 const id=choisi||S.dernier,c=cartes.querySelector(`[data-id="${id}"]`);requestAnimationFrame(()=>{cartes.scrollLeft=c.offsetLeft-(cartes.clientWidth-c.offsetWidth)/2;choisi=null;centre()}) }
function centre(){const x=cartes.scrollLeft+cartes.clientWidth/2;let b=null,bd=1e9;for(const c of cartes.children){const d=Math.abs(c.offsetLeft+c.offsetWidth/2-x);if(d<bd){bd=d;b=c}}if(b&&b.dataset.id!==choisi)prend(b.dataset.id)}
cartes.addEventListener('scroll',()=>{if(mode==='morceaux')centre()},{passive:true});
function prend(id){choisi=id;for(const c of cartes.children)c.classList.toggle('ici',c.dataset.id===id);dFiche();const m=MOR[id];Fond.palette(m.c[1],m.forme);clearTimeout(tExt);tExt=setTimeout(()=>{if(mode==='morceaux'&&choisi===id&&Son.ctx)Son.ambiance(id,true)},420)}
function dFiche(){const m=MOR[choisi],b=meilleur(m.id,niv(m)),o=ouvert(m);$('mNom').textContent=m.nom;$('mPar').textContent=`${m.par}, ${m.style.toLowerCase()}`;rangs($('mGains'),b.e,b.c);$('mRec').textContent=b.s?`Record : ${score(b.s)}`:'Pas encore joué à ce niveau';
 for(const x of $('niv').children){x.setAttribute('aria-pressed',+x.dataset.n===niv(m));x.disabled=!!m.expert}$('niv').classList.toggle('fixe',!!m.expert);$('detente').setAttribute('aria-pressed',!!S.detente);$('mJouer').disabled=!o;$('mJouer').textContent=o?'Jouer':`Encore ${m.etoiles-etoiles()} étoile${m.etoiles-etoiles()>1?'s':''}`}
for(const x of $('niv').children)x.onclick=()=>{S.n=+x.dataset.n;sauve();dFiche();Son.note([71,73,74][S.n],.5)};
$('detente').onclick=()=>{S.detente=!S.detente;sauve();dFiche()};$('mJouer').onclick=()=>{if(ouvert(MOR[choisi]))lancer({m:choisi,n:niv(MOR[choisi]),mode:S.detente?'detente':'parcours'})};

/* ---------- défis ---------- */
function dDefis(){const j=defiDuJour(),fait=S.jour.fait===jourDe(),s=suiteJour(),n=DEFIS.filter(d=>S.defis[d.id]).length;$('dTot').textContent=`${n} / ${DEFIS.length}`;
 $('dListe').innerHTML=`<div class="jour"><div class="l"><span>Défi du jour</span><span style="display:flex;gap:5px;align-items:center">${I(ICO.flamme)}${s} jour${s>1?'s':''}</span></div><h2>${j.nom}</h2><div id="jTxt"></div><button class="gros" id="jGo">${fait?'Réussi, rejouer':'Relever le défi'}</button></div>`+DEFIS.map(d=>`<button class="defi" data-d="${d.id}"><span class="v" style="${degr(MOR[d.m].c)}">${ART(d.m)}</span><span><b>${d.nom}</b><small></small></span><span class="ok">${S.defis[d.id]?I(ICO.ok):''}</span></button>`).join('');
 $('jTxt').textContent=j.txt;$('jGo').onclick=()=>ouvreDefi(j,true);for(const b of $('dListe').querySelectorAll('.defi')){const d=DEFIS.find(x=>x.id===b.dataset.d);b.querySelector('small').textContent=lisible(d.txt);b.onclick=()=>ouvreDefi(d)} }
function ouvreDefi(d,direct){const go=()=>{$('fDefi').classList.remove('on');lancer({m:d.m,n:d.n,mode:d.id==='jour'?'jour':'defi',r:d.r,but:d.but,defi:d.id})};if(direct)return go();
 $('dNom').textContent=d.nom;$('dTxt').textContent=lisible(d.txt);$('dRegles').innerHTML=[['note',MOR[d.m].nom],['eclair','Niveau '+NIV[d.n].nom],...Object.keys(d.r).filter(k=>REGLES[k]).map(k=>['reglages',REGLES[k].nom+' : '+REGLES[k].txt])].map(([i,t])=>`<div class="etape"><i>${I(ICO[i])}</i><span>${t}</span></div>`).join('');$('dGo').onclick=go;$('fDefi').classList.add('on')}

/* ---------- succès et profil ---------- */
// un succès secret n'apparaît nulle part, pas même dans le total, tant qu'il n'est pas obtenu
function dSucces(){const n=niveau(),vis=SUCCES.filter(s=>!s.secret||S.succes[s.id]),k=vis.filter(s=>S.succes[s.id]).length;$('sTot').textContent=`${k} / ${vis.length}`;S.vus.succes=k;sauve();$('onglets').children[3].classList.remove('neuf');
 $('sListe').innerHTML=`<div class="moi"><div class="niveau">${anneau(n)}<span><b>${n.nom}</b><small>Encore ${Math.round(n.b-n.x)} points pour le niveau ${n.n+1}</small></span></div><div class="barre"><i style="width:${100*n.x/n.b}%"></i></div><div class="chif">${[[score(S.st.tuiles),'tuiles jouées'],[S.st.serie,'meilleure série'],[maxDe(S,'c'),'couronnes'],[S.st.parties,'parties']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div></div>
 <div class="sous">Mes tuiles</div><div class="peaux">${TUILES.map(t=>{const o=n.n>=t.niv||S.tout;return`<button class="peau" data-p="${t.id}" aria-pressed="${S.peau===t.id}" ${o?'':'disabled'}><u style="background:${t.arc?'linear-gradient(135deg,#ff7bd0,#ffe04a 38%,#3ff2ff 68%,#c79bff)':`linear-gradient(${t.f[0]},${t.f[2]})`};box-shadow:0 0 0 2px ${t.arc?'#fff':t.b} inset,0 0 14px ${t.arc?'#ff7bd0':t.h}88;${o?'':'opacity:.4'}">${o?'':I(ICO.cadenas)}</u>${o?t.nom:'Niveau '+t.niv}</button>`}).join('')}</div>
 <div class="sous">Tous les succès</div>`+[...vis].sort((a,b)=>!!S.succes[b.id]-!!S.succes[a.id]).map(s=>{const o=S.succes[s.id],v=Math.min(s.m,s.v(S));return`<div class="succes ${o?'ok':''}"><span class="p">${I(ICO[o?'coupe':'cadenas'])}</span><span><b>${s.nom}</b><small>${lisible(s.txt)}${!o&&s.m>1?`, ${score(v)} sur ${score(s.m)}`:''}</small>${o||s.m===1?'':`<div class="barre"><i style="width:${100*v/s.m}%"></i></div>`}</span></div>`}).join('');
 for(const b of $('sListe').querySelectorAll('.peau'))b.onclick=()=>{S.peau=b.dataset.p;sauve();tuiles();Son.note(83,.5);const y=$('sListe').scrollTop;dSucces();$('sListe').scrollTop=y} }

/* ---------- réglages et raccourci ---------- */
for(const b of document.querySelectorAll('[data-mots]'))b.onclick=()=>{S.mots=b.dataset.mots;sauve();majReg();Son.note(83,.4);if(mode==='defis')dDefis();if(mode==='succes')dSucces()};
function majReg(){for(const b of document.querySelectorAll('[data-mots]'))b.setAttribute('aria-pressed',(TERMES[S.mots]?S.mots:'en')===b.dataset.mots);$('decaZ').disabled=!S.deca;$('vDeca').textContent=(S.deca>0?'+':'')+S.deca+' ms';for(const k of['doux','vib','tout'])$(k).setAttribute('aria-pressed',!!S[k]);$('danser').setAttribute('aria-pressed',S.danse!==false);$('vib').style.display=navigator.vibrate&&!iOS?'':'none'}
$('danser').onclick=()=>{S.danse=S.danse===false;majReg();sauve();Danse.reglage();Son.note(83,.4)};
{const d=n=>{S.deca=n?clamp(S.deca+n,-200,300):0;S.cal=0;majReg();sauve();Son.note(83,.35)};$('decaM').onclick=()=>d(-10);$('decaP').onclick=()=>d(10);$('decaZ').onclick=()=>d(0)}
for(const k of['doux','vib','tout'])$(k).onclick=()=>{S[k]=!S[k];majReg();sauve();if(k==='vib'&&S.vib)try{navigator.vibrate(14)}catch(e){}if(k==='tout')dAccueil()};
for(const f of document.querySelectorAll('.feuille')){f.addEventListener('click',e=>{if(e.target===f||e.target.closest('[data-ferme]'))f.classList.remove('on')})}
let invite=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();invite=e});
$('ajout').onclick=()=>{ if(invite){invite.prompt();invite=null;return}
 const img='<img src="icons/icon-180.png" alt="">',E=iOS||!/Android/.test(navigator.userAgent)?[[I(ICO.partage),'Dans Safari, touche Partager. Si tu ne le vois pas, il est derrière les trois points.'],[I(ICO.plus),"Choisis « Sur l'écran d'accueil »."],[img,"Laisse « Ouvrir comme app web » activé si l'option s'affiche, puis touche Ajouter."]]:[[I(ICO.points),'Dans Chrome, ouvre le menu, les trois points en haut à droite.'],[I(ICO.plus),"Choisis « Ajouter à l'écran d'accueil »."],[img,'Confirme : Valentune arrive avec son icône.']];
 $('etapes').innerHTML=E.map(([i,t])=>`<div class="etape"><i>${i}</i><span>${t}</span></div>`).join('');$('noteAjout').textContent=cadre?"Le raccourci fonctionnera une fois le jeu en ligne à sa propre adresse. Ici, c'est un aperçu.":"Ajoute-le avant de jouer : les scores de l'icône sont séparés de ceux du navigateur.";$('fAjout').classList.add('on') };

/* ---------- comment on marque des points : les vraies règles du jeu, avec les mots choisis par le joueur ---------- */
function ouvrePoints(){const n=te().note,c=['#1a7fd0','#d4249a','#7a2af0'],L=[['S','95 %'],['A','85 %'],['B','70 %'],['C','50 %'],['D','moins']],l=(t,b)=>`<div><span>${t}</span>${b}</div>`;
 $('pCorps').innerHTML=`<h3>La lettre</h3><p>C'est ta part de « ${te().p} » quand tu vas au bout d'un morceau.</p><div class="lettres">${L.map(([a,b])=>`<div class="${a}"><b>${a}</b>${b}</div>`).join('')}</div><p class="note">Ta meilleure lettre reste sur la pochette. Il y en a une par difficulté : Facile, Normal et Expert.</p>
 <h3>Les points</h3><div class="pts">${[2,1,0].map(q=>l(`<i style="color:${c[q]}">${n[q].replace(/\s*!$/,'')}</i>${['<br>Un peu trop tôt ou trop tard.','<br>Presque sur la ligne.','<br>La ligne traverse la tuile.'][q]}`,`<b>${[40,70,100][q]}</b>`)).join('')}${l(`<i>Série</i><br>Chaque « ${te().p} » d'affilée rapporte 1 point de plus que le précédent. Un autre mot, et la série repart de zéro.`,'<b>+ 50 max</b>')}${l('<i>Tuile longue</i><br>Garde le doigt dessus pour remplir la jauge.','<b>+ 100</b>')}</div>
 <h3>Étoiles et couronnes</h3><div class="pts">${l("<i>3 étoiles</i><br>Une à chaque tiers du morceau. Elles ouvrent les morceaux suivants.",`<span class="e">${ETOILE}</span>`)}${l('<i>3 couronnes</i><br>Après la fin, la musique repart plus vite. Une couronne par tour réussi, et tes points comptent double, triple, puis quadruple.','<b>× 2 3 4</b>')}</div>
 <h3>Ton niveau</h3><p>Chaque tuile te fait grandir. Les nouvelles étoiles, les couronnes, les défis et les succès rapportent le plus. En montant de niveau, tu gagnes de nouvelles couleurs de tuiles.</p>`;
 for(const f of document.querySelectorAll('.feuille.on'))f.classList.remove('on');$('fPoints').classList.add('on');$('fPoints').firstElementChild.scrollTop=0;Son.ctx&&Son.toc(2400,.07)}
for(const b of document.querySelectorAll('[data-points]'))b.onclick=ouvrePoints;
// toucher la lettre d'une pochette, ou la note de fin de partie, ouvre la même page
cartes.addEventListener('click',e=>{const m=e.target.closest('.med');if(m&&!m.classList.contains('neuf')&&m.parentNode.classList.contains('ici')){e.stopPropagation();ouvrePoints()}},true);
$('fStats').addEventListener('click',e=>{if(e.target.closest('.lien'))ouvrePoints()});

/* ---------- logo : Valentine devient Valentune ---------- */
const Logo={},LET=[...'VALENTINE'],TUNE=[...'TUNE'],NT=[71,73,74,76];let secret=0,logoFait=false;
(()=>{const l=$('logo');Logo.l=LET.map(c=>{const s=document.createElement('span');s.className='L';s.textContent=s.dataset.c=c;s.style.setProperty('--i',Logo.k=(Logo.k||0)+1);l.append(s);return s});Logo.u=document.createElement('span');Logo.u.className='L b';Logo.u.textContent=Logo.u.dataset.c='U';l.append(Logo.u);
 Logo.t=TUNE.map((c,i)=>{const d=document.createElement('div');d.className='tuile';d.innerHTML=`<span data-c="${c}">${c}</span>`;l.append(d);d.addEventListener('pointerdown',e=>{e.preventDefault();Son.reveil();Son.note(NT[i],.85);d.classList.remove('joue','bat');void d.offsetWidth;d.classList.add('joue');setTimeout(()=>d.classList.remove('joue'),230);const r=d.getBoundingClientRect();eclats(r.left+r.width/2,r.top+20,14,3);secret=i===secret?secret+1:i===0?1:0;if(secret===4){secret=0;Son.note(78,.8,Son.ctx.currentTime+.2);if(!S.st.logo){S.st.logo=1;S.succes.logo=Date.now();S.xp+=40;sauve();avis('Succès : Mélodie secrète');dAccueil()}}});return d})})();
function placeLogo(){ if(!W)return;const L=Math.min(W-40,430),x0=(W-L)/2;g.save();g.setTransform(1,0,0,1,0,0);g.font='400 100px Monoton,Unbounded,sans-serif';const av=[...LET,'U'].map(c=>g.measureText(c).width);g.restore();
 const s1=L/av.slice(0,9).reduce((a,b)=>a+b)*100,y1=H*.40-s1/2,p1=[];let x=x0;for(let i=0;i<9;i++){p1.push(x);x+=av[i]*s1/100}
 const s2=L/av.slice(0,5).reduce((a,b)=>a+b)*100,top=ST+12+46+Math.max(16,H*.026),p2=[];x=x0;for(let i=0;i<5;i++){p2.push(x);x+=av[i]*s2/100}
 const ec=9,tw=(L-3*ec)/4,ty=top+s2*1.10,bas=document.querySelector('#accueil .bas'),lim=bas?bas.getBoundingClientRect().top-ty-12:1e9,th=Math.max(tw*.86,Math.min(tw*2.15,H*.205,lim)); // les tuiles laissent toujours la place aux boutons
 Object.assign(Logo,{s1,y1,p1,av,s2,p2,top,tw,th,ty,x0,ec});
 const T=Logo.T=(e,X,Y,k,tr)=>{e.style.transition=tr||'none';e.style.transform=`translate(${X}px,${Y}px) scale(${k})`};
 if(logoFait)$('logo').classList.remove('allume');
 Logo.l.forEach((e,i)=>{e.style.fontSize=s2+'px';if(!logoFait){T(e,p1[i],y1,s1/s2);e.style.opacity=1}else if(i<5)T(e,p2[i],top,1);else e.style.opacity=0});
 Logo.u.style.fontSize=s2+'px';T(Logo.u,p1[6]+(av[6]-av[9])*s1/200,-s2*2,s1/s2);Logo.u.style.opacity=logoFait?0:1;
 Logo.t.forEach((d,i)=>{d.style.width=tw+'px';d.style.height=th+'px';d.style.fontSize=Math.min(tw*.70,th*.62)+'px';if(logoFait){T(d,x0+i*(tw+ec),ty,1);d.style.opacity=1}else d.style.opacity=0}) }
window.placeLogo=placeLogo;
const att=ms=>new Promise(r=>setTimeout(r,ms));
async function ouverture(){ if(mode!=='debut'||Logo.go)return;Logo.go=true;$('debut').classList.remove('on');const{T,s1,s2,p1,y1,av,tw,th,ty,x0,ec,p2,top}=Logo,z=s1/s2;
 const F=Logo.l[6];F.style.transition='transform .6s cubic-bezier(.5,-.3,.9,.6),opacity .25s .42s';F.style.transform=`translate(${p1[6]+14}px,${H+60}px) rotate(38deg) scale(${z})`;Son.note(59,.6);$('logo').classList.remove('allume');await att(330);
 const w=s1/100,dx=(av[9]-av[6])*w;for(let i=0;i<9;i++)if(i!==6)T(Logo.l[i],p1[i]+(i<6?-dx/2:dx/2),y1,z,'transform .4s cubic-bezier(.3,1.5,.5,1)');T(Logo.u,p1[6]-dx/2,y1,z,'transform .42s cubic-bezier(.4,1.35,.6,1)');await att(330);Son.note(66,.75);Son.note(54,.5);boum(.35,'255,120,220');eclats(p1[6]+av[6]*w/2,y1+s1*.5,22,3);await att(520);
 const src=[Logo.l[5],Logo.u,Logo.l[7],Logo.l[8]],px=[p1[5]-dx/2,p1[6]-dx/2,p1[7]+dx/2,p1[8]+dx/2];for(let i=0;i<5;i++)T(Logo.l[i],p2[i],top,1,`transform .75s cubic-bezier(.3,1.2,.4,1) ${.12*i}s`);
 for(let i=0;i<4;i++){const d=Logo.t[i];T(d,px[i],y1-10,.42);d.style.opacity=0;void d.offsetWidth;d.style.transition='transform .55s cubic-bezier(.3,1.45,.5,1),opacity .12s';d.style.opacity=1;d.style.transform=`translate(${x0+i*(tw+ec)}px,${ty}px) scale(1)`;src[i].style.transition='opacity .1s';src[i].style.opacity=0;Son.note(NT[i],.85);Son.note(NT[i]-12,.45);boum(.16,'25,240,255');eclats(x0+i*(tw+ec)+tw/2,ty+th*.3,14,3);await att(215)}
 Son.note(78,.8);Son.note(71,.5);Son.note(66,.5);Son.note(59,.55);logoFait=true;await att(480);accueil() }
addEventListener('pointerup',()=>{if(mode==='debut'){Son.reveil();ouverture()}});
addEventListener('touchend',()=>{if(Son.ctx&&Son.ctx.state!=='running')Son.reveil()},{passive:true});
addEventListener('keydown',()=>{if(mode==='debut'){Son.reveil();ouverture()}});
Son.surArret=()=>{if(mode==='jeu')pause()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();if(Son.ctx)Son.silence()}else if(Son.ctx&&mode!=='debut'){Son.reveil();setTimeout(()=>{if(mode==='morceaux')Son.ambiance(choisi,true);else if(MENU.includes(mode)||mode==='fin')Son.ambiance(mode==='fin'?G.o.m:S.dernier,false)},200)}});

let batt=0;setInterval(()=>{if(mode!=='accueil'||S.doux||document.hidden)return;const d=Logo.t[batt%4];batt++;if(!d.classList.contains('joue')){d.classList.remove('bat');void d.offsetWidth;d.classList.add('bat')}if(batt%14===9){const l=Logo.l[Math.floor(Math.random()*5)];l.classList.remove('gresille');void l.offsetWidth;l.classList.add('gresille')}},480);

/* ---------- démarrage ---------- */
addEventListener('resize',()=>{if(mode==='jeu')pause();taille()});
dAccueil();taille();requestAnimationFrame(image);
Promise.all(['400 40px Monoton','800 40px Unbounded','900 40px Unbounded','500 16px Outfit'].map(f=>document.fonts.load(f,'VALENTUNE É'))).then(taille).catch(()=>{});
Son.chargePiano().then(()=>Son.charge(S.dernier)).catch(e=>console.warn(e));
if(SUCCES.filter(s=>S.succes[s.id]).length>(S.vus.succes||0))$('onglets').children[3].classList.add('neuf');
if('serviceWorker'in navigator&&!cadre&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

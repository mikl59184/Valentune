'use strict';
/* ---------- les morceaux : c = [calme, vif, explosion], chacun haut, milieu, bas, trait lumineux ---------- */
const MORCEAUX=[
 {id:'elise',nom:'La Lettre à Élise',par:'Beethoven',style:'Synthwave romantique',forme:1,etoiles:0,c:[['#2a0a5e','#7a16b4','#d92a9e','#ff8fd6'],['#5a10b8','#d01fb0','#ff3d8f','#4df0ff'],['#1746e0','#c21fd8','#ff2f7e','#6ff6ff']]},
 {id:'fee',nom:'Danse de la fée Dragée',par:'Tchaïkovski',style:'Magie au château',forme:4,etoiles:0,decor:'chateau',neuf:1,c:[['#050a34','#141a66','#3a2a96','#cfd8ff'],['#0a0f4a','#2a2390','#5a35b8','#ffe0a0'],['#101a78','#4a2fc0','#9a4ad8','#ffe9a8']]},
 {id:'sorcier',nom:"L'Apprenti sorcier",par:'Paul Dukas',style:'Balais en folie',forme:4,etoiles:0,decor:'atelier',neuf:1,c:[['#040e2c','#0e3460','#1f5f80','#ffd98a'],['#06184a','#125a90','#1f9aa4','#9dffe6'],['#0a2878','#1a78c8','#2fd0c4','#fff3b8']]},
 {id:'canon',nom:'Canon en ré',par:'Pachelbel',style:'Trance lumineuse',forme:1,etoiles:0,c:[['#1a1470','#5a35c8','#c86ae0','#ffd9f4'],['#3420b8','#a53ae6','#ff86c4','#fff0a8'],['#0f6ae0','#8a4cff','#ff9ac0','#fff3b0']]},
 {id:'roi-montagne',nom:"Dans l'antre du roi de la montagne",par:'Edvard Grieg',style:'Électro qui accélère',forme:0,etoiles:0,c:[['#240875','#5c17cc','#ad26e6','#ff4ddb'],['#6110cc','#cc1cc7','#ff3899','#4df2ff'],['#0557eb','#7524ff','#ff24a8','#33ffff']]},
 {id:'gymno',nom:'Gymnopédie n° 1',par:'Erik Satie',style:'Lo-fi sous la pluie',forme:3,etoiles:2,c:[['#1d1650','#5b3a9c','#e07aa0','#ffd0a0'],['#2c1c70','#8a45b4','#ff8c86','#ffd9a8'],['#3a2290','#b04cc4','#ff9a78','#fff0c0']]},
 {id:'turca',nom:'Marche turque',par:'Mozart',style:'Big room festif',forme:2,etoiles:4,c:[['#4a0a4e','#a3165e','#e8472a','#ffd05a'],['#7a0f6a','#e0245a','#ff7a1a','#ffe46b'],['#a01090','#ff2a5e','#ffa01a','#fff08a']]},
 {id:'entertainer',nom:'The Entertainer',par:'Scott Joplin',style:'Électro swing',forme:2,etoiles:6,c:[['#3a0838','#8e1348','#d8322e','#ffc24d'],['#5c0b52','#c91d50','#ff5a36','#ffe27a'],['#780f7a','#f0285c','#ff7a2e','#7dfbff']]},
 {id:'clair',nom:'Clair de lune',par:'Claude Debussy',style:'Chillwave étoilée',forme:3,etoiles:9,c:[['#060a3a','#1c2a86','#5a4cc4','#cfe4ff'],['#0a1458','#2f43b8','#8a5ae0','#9df4ff'],['#101c7a','#4a4ce0','#c46cf0','#d8ffff']]},
 {id:'orage',nom:"L'Orage, l'Été",par:'Vivaldi',style:'Drum and bass électrique',forme:0,etoiles:12,c:[['#08082e','#20206e','#4a2f9e','#b9c8ff'],['#0b0d48','#2a2fae','#7a2fd0','#fff27a'],['#04206e','#2a3cff','#a020ff','#fffbd0']]},
 {id:'campanella',nom:'La Campanella',par:'Franz Liszt',style:'Trance de cristal',forme:1,etoiles:15,c:[['#0a1c5a','#1c5aa8','#7a5ad0','#c8fff8'],['#0c2f8a','#1f8ad0','#a45cf0','#eaffff'],['#0a50c0','#19b8e0','#c85cff','#ffffff']]},
 {id:'bourdon',nom:'Le Vol du bourdon',par:'Rimski-Korsakov',style:'Drum and bass furieux',forme:2,etoiles:18,c:[['#2a0a3c','#6e1a52','#c8661a','#ffd23a'],['#3c0a5a','#a81a5a','#ff8a14','#ffe94d'],['#5a0a9a','#e01a6a','#ffb014','#ffffa0']]}
];
/* morceau caché : il n'apparaît nulle part avant 18 étoiles gagnées en Expert, et ne se joue qu'en Expert */
const SECRET={id:'galop',nom:'Galop infernal',par:'Jacques Offenbach',style:'Cancan déchaîné',forme:2,etoiles:0,expert:18,c:[['#3a0530','#a30f52','#f03a2a','#ffc24a'],['#6a0a4a','#e01a5a','#ff6a1a','#ffe46b'],['#8a0a8a','#ff1f5e','#ff8a14','#fff08a']]};
const etExpert=S=>MORCEAUX.reduce((a,m)=>a+(((S.best[m.id]||{})[2]||{}).e||0),0);
const MOR=Object.fromEntries([...MORCEAUX,SECRET].map(m=>[m.id,m]));
const PALCOURONNE=['#b814eb','#ff2999','#ff8533','#fff28c'], PALACCUEIL=['#330d9e','#8c1adb','#ff299e','#19f0ff'];
/* ---------- illustrations des pochettes ---------- */
const ART=(()=>{const n=(d,c='#fff',w=4,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-opacity=".22" stroke-width="${w*3.6}" ${x}/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>`;
 const et=(x,y,r,o=1)=>`<path d="M${x} ${y-r}L${x+r*.22} ${y-r*.22} ${x+r} ${y} ${x+r*.22} ${y+r*.22} ${x} ${y+r} ${x-r*.22} ${y+r*.22} ${x-r} ${y} ${x-r*.22} ${y-r*.22}Z" fill="#fff" opacity="${o}"/>`;
 const F={
 galop:()=>'<path d="M0 400V300q24-54 40-6 20-84 46-8 22-58 40 0 26-92 50 0 20-60 42 4 26-78 44 0 18-44 38 6v104Z" fill="#ffb02e" opacity=".5"/>'+Danse.affiche('cancan',3,'lou',300,122,346,'#4a0838')+'<path d="M0 400v-34q26-40 46 0 26-54 52 2 24-46 48 0 26-54 52-2 26-42 50 0 24-34 52 4v30Z" fill="#fff08a" opacity=".85"/>'+et(40,46,13)+et(222,60,13)+et(262,118,9)+et(196,104,7),
 fee:()=>'<circle cx="214" cy="92" r="46" fill="#cfd8ff" opacity=".22"/><circle cx="214" cy="92" r="32" fill="#fff8e0"/><path d="M0 400V332H22V262l-6 0 22-50 22 50-6 0v40h22V212l-9 0 33-76 33 76-9 0v76h20V248l-6 0 22-52 22 52-6 0v40h22V222l-8 0 30-68 30 68-8 0v110H300V400Z" fill="#1d1262" stroke="#a58bff" stroke-width="4" stroke-linejoin="round"/><path d="M16 262l22-50 22 50ZM67 212l33-76 33 76ZM137 248l22-52 22 52ZM189 222l30-68 30 68Z" fill="#8a35d8" stroke="#ff9be6" stroke-width="4" stroke-linejoin="round"/>'+[[38,286],[38,318],[88,240],[112,240],[88,276],[112,276],[100,312],[159,276],[159,312],[208,250],[230,250],[208,286],[230,286],[219,322]].map(([a,b])=>`<path d="M${a-5} ${b+9}v-12a5 5 0 0 1 10 0v12Z" fill="#ffd66b"/>`).join('')+'<path d="M44 372Q120 300 176 352T276 300" fill="none" stroke="#ff6fd6" stroke-width="16" stroke-linecap="round" opacity=".3"/><path d="M44 372Q120 300 176 352T276 300" fill="none" stroke="#fff3c4" stroke-width="5" stroke-linecap="round"/>'+et(276,300,26)+et(120,330,8)+et(44,372,7)+et(60,70,10)+et(130,64,7)+et(262,172,7),
 sorcier:()=>'<path d="M96 96q54-58 108 0v76H96Z" fill="#3a2fae" stroke="#8fe3ff" stroke-width="4"/><path d="M150 62v110M96 132h108" stroke="#8fe3ff" stroke-width="3"/><circle cx="178" cy="100" r="13" fill="#fff6d8"/>'+n('M150 92a98 98 0 1 0 .1 0Z','#ffe09a',3,'stroke-dasharray="14 9"')+'<path d="M0 400V318q30-22 60 0t60 0 60 0 60 0 60 0v82Z" fill="#1a78d8" opacity=".75"/>'+n('M0 318q30-22 60 0t60 0 60 0 60 0 60 0','#7df0ff',4)+'<g transform="rotate(9 150 220)">'+n('M147 224L153 92','#ffdf9a',8,'stroke-linecap="round"')+'<path d="M134 218q-26 56-34 118 50 14 100 0-8-62-34-118Z" fill="#e88a2e" stroke="#ffc24d" stroke-width="5" stroke-linejoin="round"/><path d="M142 246q-10 40-16 88M150 246v92M158 246q10 40 16 88" fill="none" stroke="#fff0b8" stroke-width="3" opacity=".7"/>'+n('M133 222q17 8 34 0M130 236q20 8 40 0','#ff5fb8',6)+'<ellipse cx="136" cy="270" rx="10" ry="13" fill="#fff"/><ellipse cx="164" cy="270" rx="10" ry="13" fill="#fff"/><circle cx="138" cy="272" r="5" fill="#2a0a4a"/><circle cx="166" cy="272" r="5" fill="#2a0a4a"/><path d="M142 292q8 8 16 0" fill="none" stroke="#7a2a1a" stroke-width="4" stroke-linecap="round"/></g>'+n('M178 104q26-34 52 20','#cfe8ff',3)+'<path d="M172 122l12 54q20 8 40 0l12-54Z" fill="#2f8bff" stroke="#9df0ff" stroke-width="4" stroke-linejoin="round"/><ellipse cx="204" cy="122" rx="32" ry="8" fill="#c8fffb"/>'+[[236,104,5],[250,84,4],[178,98,4],[262,122,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#b8fbff"/>`).join('')+'<path d="M0 400v-52q30-18 60 0t60 0 60 0 60 0 60 0v52Z" fill="#2fc8e8" opacity=".62"/>'+n('M0 348q30-18 60 0t60 0 60 0 60 0 60 0','#d8fff8',4)+et(50,70,13)+et(246,50,10)+et(44,214,9)+et(262,230,11),
 elise:n('M150 215C150 262 146 300 132 344M146 278c-34-4-52-26-54-50 30-2 50 16 56 40M144 304c26-8 48-28 50-54-28 2-46 18-52 42','#7dfbff',4)+'<circle cx="150" cy="140" r="78" fill="#ff2f8e" opacity=".5"/>'+n('M150 218c-48 0-82-32-82-74 0-20 8-36 20-46 6 20 18 30 34 34-14-30-2-62 28-80 30 18 42 50 28 80 16-4 28-14 34-34 12 10 20 26 20 46 0 42-34 74-82 74Z','#ffd0ea',4)+n('M122 132c4 24 16 36 28 40 12-4 24-16 28-40M136 96c-6 26 2 44 14 52 12-8 20-26 14-52','#fff',4)+et(62,64,12)+et(240,82,16)+et(224,226,9),
 canon:[96,72,48].map((r,i)=>`<circle cx="150" cy="170" r="${r+18}" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="16"/><circle cx="150" cy="170" r="${r+18}" fill="none" stroke="${['#ffd9f4','#fff0a8','#9df4ff'][i]}" stroke-width="4"/>`).join('')+'<circle cx="150" cy="170" r="30" fill="#fff"/>'+[[150,56,13,'#ffd9f4'],[228,216,15,'#fff0a8'],[108,221,12,'#9df4ff']].map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r*1.9}" fill="${c}" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('')+et(52,70,13)+et(250,60,10)+et(250,308,14)+et(56,300,9),
 'roi-montagne':'<circle cx="206" cy="92" r="44" fill="#fff" opacity=".9"/><circle cx="206" cy="92" r="66" fill="#ff7be0" opacity=".3"/><path d="M0 330 74 190l40 58 60-122 62 108 24-34 40 70v90H0Z" fill="#12063f"/>'+n('M0 330 74 190l40 58 60-122 62 108 24-34 40 70','#6ff8ff',4)+n('M150 176l24-50 26 46-14 14-12-12-12 14Z','#fff',3)+n('M150 318v-42a24 24 0 0 1 48 0v42','#ffe04a',4)+'<path d="M150 318v-42a24 24 0 0 1 48 0v42Z" fill="#ffb02e" opacity=".55"/>'+n('M140 96l12 20 22-30 22 30 12-20-6 42h-56Z','#ffe04a',4)+et(60,70,12)+et(98,122,8),
 gymno:'<circle cx="150" cy="168" r="82" fill="#ffd9a8"/><circle cx="150" cy="168" r="108" fill="#ff9a78" opacity=".32"/>'+[176,194,212,230].map((y,i)=>`<rect x="50" y="${y}" width="200" height="${4+i*2.6}" fill="#8a45b4"/>`).join('')+'<path d="M0 246h300v154H0Z" fill="#241560" opacity=".9"/>'+[262,284,308,334].map((y,i)=>n(`M${66-i*20} ${y}q14-9 28 0t28 0 28 0 28 0 28 0${i>1?' 28 0 28 0':''}`,['#ffd9a8','#ffb38c','#e07ad0','#9a8cff'][i],3.4)).join('')+[[60,60],[112,92],[212,52],[250,104],[40,124]].map(([x,y])=>`<path d="M${x} ${y}l-8 26" stroke="#cfe4ff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`).join(''),
 turca:n('M150 62l26 50 54-18-18 54 50 26-50 26 18 54-54-18-26 50-26-50-54 18 18-54-50-26 50-26-18-54 54 18Z','#ffe46b',5)+'<path d="M150 98l20 36 38-12-12 38 36 20-36 20 12 38-38-12-20 36-20-36-38 12 12-38-36-20 36-20-12-38 38 12Z" fill="#ff7a1a" opacity=".6"/>'+n('M176 140a42 42 0 1 0 0 68 34 34 0 1 1 0-68Z','#fff',4)+et(190,174,15)+n('M30 340q30-30 60 0t60 0 60 0 60 0','#ff5ea0',4)+et(50,62,11)+et(252,72,13),
 entertainer:'<path d="M150 0 40 330h220Z" fill="#ffe27a" opacity=".2"/><ellipse cx="150" cy="322" rx="112" ry="20" fill="#ffe27a" opacity=".5"/><path d="M96 124h108l-8 108h-92Z" fill="#2a0630"/>'+n('M96 124h108l-8 108h-92Z','#ffc24d',4)+n('M58 236q92 34 184 0','#ffc24d',6)+'<path d="M102 196h97l-3 24h-91Z" fill="#ff2f6e"/>'+n('M214 316 98 262M98 262a13 13 0 1 1-6-20','#fff',5)+et(64,92,13)+et(238,120,17)+et(226,60,9),
 clair:'<circle cx="150" cy="146" r="112" fill="#9d8cff" opacity=".2"/><path d="M186 58a94 94 0 1 0 38 134A78 78 0 0 1 186 58Z" fill="#fff"/><path d="M186 58a94 94 0 1 0 38 134A78 78 0 0 1 186 58Z" fill="none" stroke="#cfe4ff" stroke-opacity=".35" stroke-width="16"/>'+n('M36 268h92m18 0h118M70 294h158M104 320h86M130 344h38','#9df4ff',4,'stroke-linecap="round"')+et(212,86,15)+et(248,146,9)+et(224,196,11)+et(52,62,10)+et(88,40,6),
 orage:'<path d="M78 178a42 42 0 0 1 6-84 58 58 0 0 1 110-12 48 48 0 0 1 28 96Z" fill="#20206e"/>'+n('M78 178a42 42 0 0 1 6-84 58 58 0 0 1 110-12 48 48 0 0 1 28 96Z','#b9c8ff',5)+'<path d="M164 160 108 256h38l-24 92 86-122h-42l32-66Z" fill="#fff27a"/><path d="M164 160 108 256h38l-24 92 86-122h-42l32-66Z" fill="none" stroke="#fff27a" stroke-opacity=".3" stroke-width="18"/>'+[[60,214],[84,266],[50,310],[232,220],[252,276],[222,322]].map(([x,y])=>`<path d="M${x} ${y}l-10 30" stroke="#9df4ff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`).join(''),
 campanella:'<circle cx="150" cy="178" r="112" fill="#7dfbff" opacity=".16"/><path d="M150 72c46 0 62 38 64 84 2 40 10 60 26 78H60c16-18 24-38 26-78 2-46 18-84 64-84Z" fill="#19b8e0" opacity=".5"/>'+n('M150 72c46 0 62 38 64 84 2 40 10 60 26 78H60c16-18 24-38 26-78 2-46 18-84 64-84Z','#eaffff',5)+n('M138 70a13 13 0 1 1 24 0M84 206h132','#eaffff',4)+'<circle cx="150" cy="258" r="18" fill="#fff"/>'+n('M44 120q-20 40 0 84M256 120q20 40 0 84M22 104q-28 56 0 116M278 104q28 56 0 116','#c8fff8',3)+et(108,132,13)+et(204,92,17)+et(222,300,12)+et(74,306,15),
 bourdon:[[70,80],[118,80],[94,121],[230,300],[206,341],[254,341]].map(([x,y])=>n(`M${x} ${y-27}l23 13.5v27l-23 13.5-23-13.5v-27Z`,'#ffd23a',3)).join('')+n('M34 316c40-60 90 20 58 34s-30-60 34-108','#fff',3.4,'stroke-dasharray="3 11" stroke-linecap="round"')+'<g transform="rotate(-24 168 190)"><ellipse cx="150" cy="140" rx="24" ry="46" fill="#fff" opacity=".6" transform="rotate(-24 150 140)"/><ellipse cx="192" cy="138" rx="24" ry="46" fill="#fff" opacity=".6" transform="rotate(20 192 138)"/><ellipse cx="168" cy="196" rx="66" ry="42" fill="#ffd23a"/><path d="M146 156v80M172 154v84M198 159v74" stroke="#2a0a3c" stroke-width="13"/><circle cx="222" cy="184" r="6.5" fill="#2a0a3c"/><path d="M226 162q10-22 26-20M216 158q2-22 18-28" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>'+et(246,86,13)};
 return id=>`<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${typeof F[id]==='function'?F[id]():F[id]}</svg>`})();
/* ---------- règles spéciales et défis ---------- */
const REGLES={miroir:{nom:'Miroir',txt:'Les colonnes sont inversées.'},nuit:{nom:'Dans le noir',txt:'Les tuiles ne se montrent qu\'au dernier moment.'},fantome:{nom:'Fantôme',txt:'Les tuiles disparaissent avant la ligne.'},eclair:{nom:'Éclair',txt:'Le morceau est joué plus vite.'},vagues:{nom:'Montagnes russes',txt:'La vitesse des tuiles monte et descend.'},seule:{nom:'Une seule vie',txt:'Aucune reprise.'}};
const DEFIS=[
 {id:'concert',nom:'Premier concert',m:'canon',n:0,r:{seule:1},but:{t:'finir'},txt:'Termine le Canon en Facile, sans reprise.'},
 {id:'miroir',nom:'Miroir magique',m:'elise',n:0,r:{miroir:1},but:{t:'finir'},txt:'Termine la Lettre à Élise avec les colonnes inversées.'},
 {id:'serie',nom:'Série en or',m:'turca',n:1,r:{},but:{t:'serie',v:40},txt:'Enchaîne 40 « Parfait » dans la Marche turque.'},
 {id:'nuit',nom:'Nuit sans lune',m:'clair',n:1,r:{nuit:1},but:{t:'finir'},txt:'Termine Clair de lune dans le noir.'},
 {id:'minute',nom:'La minute folle',m:'entertainer',n:1,r:{chrono:60},but:{t:'score',v:12000},txt:'Fais 12 000 points en 60 secondes.'},
 {id:'fantome',nom:'Notes fantômes',m:'gymno',n:1,r:{fantome:1},but:{t:'finir'},txt:'Termine la Gymnopédie, les tuiles s\'effacent avant la ligne.'},
 {id:'russes',nom:'Montagnes russes',m:'roi-montagne',n:1,r:{vagues:1},but:{t:'finir'},txt:'Termine le Roi de la montagne avec une vitesse qui varie.'},
 {id:'foudre',nom:'Coup de foudre',m:'orage',n:1,r:{eclair:1},but:{t:'finir'},txt:'Termine l\'Orage à vitesse Éclair.'},
 {id:'cristal',nom:'Doigts de cristal',m:'campanella',n:1,r:{},but:{t:'precision',v:85},txt:'Termine la Campanella avec 85 % de « Parfait ».'},
 {id:'ruche',nom:'Dans la ruche',m:'bourdon',n:2,r:{seule:1},but:{t:'temps',v:45},txt:'Tiens 45 secondes dans le Bourdon en Expert.'},
 {id:'zero',nom:'Zéro défaut',m:'canon',n:1,r:{tolere:2,seule:1},but:{t:'finir'},txt:'Termine le Canon avec 2 « Bien » au maximum.'},
 {id:'ultime',nom:"L'ultime défi",m:'roi-montagne',n:2,r:{miroir:1,eclair:1,seule:1},but:{t:'finir'},txt:'Roi de la montagne : Expert, miroir, Éclair, une seule vie.'}
];
/* ---------- niveaux et tuiles à débloquer ---------- */
const TITRES=['Première note','Apprentie pianiste','Doigts agiles','Reine du tempo','Étoile montante','Virtuose','Prodige','Maestra','Diva du piano','Légende'];
const TUILES=[
 {id:'turquoise',nom:'Turquoise',niv:1,b:'#6ff8ff',h:'#19f0ff',a:['#e4ffff','#3ff2ff','#00c3ff'],f:['#2b1487','#12063f','#06021c']},
 {id:'rose',nom:'Rose vif',niv:2,b:'#ff9ae0',h:'#ff2fa6',a:['#fff0fa','#ff7bd0','#ff2fa6'],f:['#5a0f6e','#2c0540','#12021c']},
 {id:'soleil',nom:'Soleil',niv:3,b:'#ffe98a',h:'#ffb300',a:['#fffbe0','#ffe04a','#ffa800'],f:['#5e1f3a','#300a2a','#160312']},
 {id:'lilas',nom:'Lilas',niv:5,b:'#d3b8ff',h:'#9a5cff',a:['#f7f0ff','#c79bff','#8a3cff'],f:['#2a1a9a','#130a4e','#06031e']},
 {id:'cristal',nom:'Cristal',niv:7,b:'#ffffff',h:'#bfeaff',a:['#ffffff','#e8f8ff','#a8dcff'],f:['#3a4ab0','#151a5a','#070a26']},
 {id:'arc',nom:'Arc-en-ciel',niv:9,arc:1}
];
const ARC=[['#ff9ae0','#ff2fa6',['#fff0fa','#ff7bd0','#ff2fa6']],['#ffe98a','#ffb300',['#fffbe0','#ffe04a','#ffa800']],['#6ff8ff','#19f0ff',['#e4ffff','#3ff2ff','#00c3ff']],['#d3b8ff','#9a5cff',['#f7f0ff','#c79bff','#8a3cff']]];
/* ---------- succès : v(S) donne la progression, m l'objectif, x les points ---------- */
const maxDe=(S,k)=>MORCEAUX.reduce((a,m)=>a+Math.max(0,...Object.values(S.best[m.id]||{}).map(b=>b[k])),0);
const finis=(S,n)=>MORCEAUX.filter(m=>Object.entries(S.best[m.id]||{}).some(([d,b])=>(n===undefined||+d===n)&&b.e>=3)).length;
const SUCCES=[
 {id:'premier',nom:'Première scène',txt:'Termine un morceau',m:1,x:60,v:S=>finis(S)},
 {id:'secret',secret:1,nom:'Porte des enfers',txt:'Gagne 18 étoiles en Expert et ouvre le morceau caché',m:18,x:300,v:S=>etExpert(S)},
 {id:'cancan',secret:1,nom:'Reine du cancan',txt:'Termine le Galop infernal',m:3,x:600,v:S=>((S.best.galop||{})[2]||{}).e||0},
 {id:'logo',secret:1,nom:'Mélodie secrète',txt:'Joue T, U, N, E dans l\'ordre sur l\'accueil',m:1,x:40,v:S=>S.st.logo||0},
 {id:'e10',nom:'Ciel étoilé',txt:'Gagne 10 étoiles',m:10,x:100,v:S=>maxDe(S,'e')},
 {id:'e30',nom:'Galaxie',txt:'Gagne les 30 étoiles',m:30,x:400,v:S=>maxDe(S,'e')},
 {id:'c1',nom:'Couronnée',txt:'Gagne une couronne',m:1,x:80,v:S=>maxDe(S,'c')},
 {id:'c10',nom:'Tête couronnée',txt:'Gagne 10 couronnes',m:10,x:250,v:S=>maxDe(S,'c')},
 {id:'c30',nom:'Reine absolue',txt:'Gagne les 30 couronnes',m:30,x:800,v:S=>maxDe(S,'c')},
 {id:'s30',nom:'Sur un nuage',txt:'30 « Parfait » d\'affilée',m:30,x:60,v:S=>S.st.serie},
 {id:'s100',nom:'En transe',txt:'100 « Parfait » d\'affilée',m:100,x:200,v:S=>S.st.serie},
 {id:'s250',nom:'Inhumaine',txt:'250 « Parfait » d\'affilée',m:250,x:500,v:S=>S.st.serie},
 {id:'sans',nom:'Sans filet',txt:'Termine un morceau sans reprise',m:1,x:100,v:S=>S.st.sans},
 {id:'p95',nom:'Orfèvre',txt:'Termine un morceau à 95 % de « Parfait »',m:95,x:200,v:S=>S.st.prec},
 {id:'t1000',nom:'Échauffement',txt:'Joue 1 000 tuiles',m:1000,x:60,v:S=>S.st.tuiles},
 {id:'t10000',nom:'Marathon',txt:'Joue 10 000 tuiles',m:10000,x:300,v:S=>S.st.tuiles},
 {id:'t50000',nom:'Mille soirées',txt:'Joue 50 000 tuiles',m:50000,x:800,v:S=>S.st.tuiles},
 {id:'dix',nom:'Tour du monde',txt:'Termine les 10 morceaux',m:10,x:300,v:S=>finis(S)},
 {id:'x1',nom:'Cour des grands',txt:'Termine un morceau en Expert',m:1,x:150,v:S=>finis(S,2)},
 {id:'x10',nom:'Conservatoire',txt:'Termine les 10 morceaux en Expert',m:10,x:800,v:S=>finis(S,2)},
 {id:'d1',nom:'Goût du risque',txt:'Réussis un défi',m:1,x:80,v:S=>Object.keys(S.defis).length},
 {id:'d6',nom:'Casse-cou',txt:'Réussis 6 défis',m:6,x:200,v:S=>Object.keys(S.defis).length},
 {id:'d12',nom:'Imbattable',txt:'Réussis les 12 défis',m:12,x:600,v:S=>Object.keys(S.defis).length},
 {id:'j3',nom:'Fidèle au poste',txt:'Défi du jour 3 jours de suite',m:3,x:120,v:S=>S.jour.max||0},
 {id:'j7',nom:'Semaine parfaite',txt:'Défi du jour 7 jours de suite',m:7,x:350,v:S=>S.jour.max||0},
 {id:'i150',nom:'Sans fin',txt:'150 tuiles en mode Infini',m:150,x:80,v:S=>S.inf.t},
 {id:'i500',nom:'Insatiable',txt:'500 tuiles en mode Infini',m:500,x:250,v:S=>S.inf.t},
 {id:'i1000',nom:'Au-delà du réel',txt:'1 000 tuiles en mode Infini',m:1000,x:600,v:S=>S.inf.t},
 {id:'lune',nom:'Oiseau de nuit',txt:'Termine un morceau après 22 h',m:1,x:50,v:S=>S.st.nuit||0},
 {id:'zen',nom:'Tout en douceur',txt:'Termine un morceau en mode Détente',m:1,x:40,v:S=>S.st.zen||0}
];

/* mots affichés pendant le jeu, au choix dans les réglages */
const TERMES={
 en:{note:['GOOD','GREAT','PERFECT'],serie:{15:'AWESOME!',40:'AMAZING!',80:'INCREDIBLE!',130:'MAGICAL!',200:'LEGENDARY!',300:'UNSTOPPABLE!',420:'UNREAL!',600:'DIVINE!'},go:'GO!',fond:"LET'S GO!",vite:'FASTER!',cou:['','CROWN!','2 CROWNS!','3 CROWNS!'],fin:['COMPLETE!','BRAVO!','SPECTACULAR!'],p:'Perfect',b:'Good',ps:'perfect'},
 fr:{note:['BIEN','SUPER','PARFAIT'],serie:{15:'SUPER !',40:'GÉNIAL !',80:'INCROYABLE !',130:'MAGIQUE !',200:'LÉGENDAIRE !',300:'INARRÊTABLE !',420:'IRRÉELLE !',600:'DIVINE !'},go:'GO !',fond:'À FOND !',vite:'PLUS VITE !',cou:['','COURONNE !','2 COURONNES !','3 COURONNES !'],fin:['TERMINÉ !','BRAVO !','SPECTACULAIRE !'],p:'Parfait',b:'Bien',ps:'parfaits'}};

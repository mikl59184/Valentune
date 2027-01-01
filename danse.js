/* ---------- la danseuse, ses traînées et le public ----------
   Tout le mouvement tient dans un vecteur de nombres (appuis, bassin, buste, bras, mains) : une pose est un point, une choré une courbe
   qui passe par ces points sans à-coup. Quand la musique saute (reprise, passage suivant), l'écart est résorbé en douceur. */
const Danse=(()=>{
 const NOMS=['x','y','air','fgx','fgl','fga','fdx','fdl','fda','sg','sd','dos','cam','ep','ha','cou','tete','g1','g2','g3','d1','d2','d3','gE','gI','gA','gP','dE','dI','dA','dP','nrj'],N=NOMS.length,I={};NOMS.forEach((n,i)=>I[n]=i);
 const MAIN={libre:[.18,.78,.80,.7],ouverte:[1,1,1,1],pointe:[.1,1.12,.12,.45],poing:[0,.10,.10,.25]};
 const BASE={x:0,y:.02,air:0,fgx:-.105,fgl:0,fga:-76,fdx:.105,fdl:0,fda:76,sg:-.38,sd:.38,dos:0,cam:0,ep:0,ha:0,cou:0,tete:0,g1:-22,g2:14,g3:14,d1:22,d2:-14,d3:-14,mg:'libre',md:'libre'};
 const p=o=>{const q={...BASE,...o},v=new Float32Array(N);for(const n of NOMS)if(q[n]!==undefined)v[I[n]]=q[n];MAIN[q.mg].forEach((z,i)=>v[I.gE+i]=z);MAIN[q.md].forEach((z,i)=>v[I.dE+i]=z);return v};
 const PAIRES=[['fgx','fdx',-1],['fgl','fdl',1],['fga','fda',-1],['sg','sd',-1],['g1','d1',-1],['g2','d2',-1],['g3','d3',-1],['gE','dE',1],['gI','dI',1],['gA','dA',1],['gP','dP',1]];
 const mi=v=>{const w=v.slice();for(const[a,b,s]of PAIRES){w[I[a]]=s*v[I[b]];w[I[b]]=s*v[I[a]]}for(const n of['x','dos','cam','ep','ha','cou','tete'])w[I[n]]=-v[I[n]];return w};
 // ---- les pas : [durée en temps, pose]
 const alt=L=>[...L,...L.map(([d,v])=>[d,mi(v)])],MH={mg:'poing',g1:-57,g2:47,g3:30};
 const gr=p({x:-.055,y:.06,dos:6,cam:-.010,ep:-8,ha:9,tete:-7,g1:-34,g2:50,g3:58,d1:40,d2:4,d3:0,mg:'poing',md:'poing',sg:-.45,sd:-.12});
 const ouv={g1:-76,g2:-98,g3:-94,d1:76,d2:98,d3:94,mg:'ouverte',md:'ouverte'},fer={g1:-36,g2:132,g3:150,d1:36,d2:-132,d3:-150};
 const c1=p({...MH,x:-.05,y:.02,dos:8,cam:-.012,ep:-15,ha:12,tete:-12,d1:143,d2:157,d3:160,md:'pointe',fdx:.16,sg:-.2,sd:.30}),c2=p({...MH,x:.05,y:.085,dos:-9,ep:13,ha:-9,tete:11,d1:40,d2:-100,d3:-98,md:'pointe',fdx:.16,sg:-.15,sd:.55});
 const f1=p({x:-.05,y:.07,dos:5,ep:-7,ha:10,tete:-9,g1:-128,g2:-194,g3:-188,d1:122,d2:190,d3:182,mg:'ouverte',md:'ouverte',sg:-.5,sd:-.10}),f2=p({x:-.015,y:.012,g1:-150,g2:-174,g3:-172,d1:150,d2:174,d3:172,mg:'ouverte',md:'ouverte'});
 const n0=p({y:.085,...fer,mg:'poing',md:'poing'}),n1=p({x:-.045,y:0,dos:-8,cam:.012,ep:10,ha:-12,tete:8,fdx:.115,fdl:.215,fda:42,sd:1,g1:-112,g2:-174,g3:-168,d1:52,d2:118,d3:112,mg:'poing',md:'poing',sg:-.25});
 const l0=p({y:.045,...fer}),l1=p({x:-.055,y:.15,fgx:-.16,fdx:.35,dos:-15,ep:-18,ha:8,cou:-8,tete:-15,g1:-104,g2:-98,g3:-94,mg:'ouverte',d1:132,d2:220,d3:236,sg:-1,sd:.12});
 const v1=p({x:-.055,y:.045,dos:6,cam:-.016,ep:-11,ha:13,tete:13,sg:-.45,sd:-.08,g1:-66,g2:-116,g3:-72,d1:112,d2:64,d3:106});
 const h1=p({x:.03,y:.115,dos:23,ep:15,ha:-6,cou:29,tete:40,g1:-26,g2:20,g3:16,d1:34,d2:-18,d3:-10,sg:-.45,sd:.45}),h2=p({x:-.03,y:.01,dos:-7,ep:-9,ha:8,cou:-8,tete:-17,g1:-120,g2:-142,g3:-150,mg:'ouverte',d1:72,d2:36,d3:44});
 const mh={mg:'poing',md:'poing',g1:-57,g2:47,g3:30,d1:57,d2:-47,d3:-30},w1=p({x:-.05,y:.035,dos:-8,ep:-8,ha:9,tete:-10,g1:-150,g2:-164,g3:-170,d1:184,d2:202,d3:206,mg:'ouverte',md:'ouverte',sg:-.4,sd:-.05});
 const s0=p({y:.15,dos:5,g1:-40,g2:-14,d1:40,d2:14,mg:'poing',md:'poing',sg:-.62,sd:.62}),s1=p({y:0,air:.13,fgx:-.18,fgl:.19,fga:-38,fdx:.18,fdl:.19,fda:38,sg:-.85,sd:.85,g1:-138,g2:-160,g3:-162,d1:138,d2:160,d3:162,mg:'ouverte',md:'ouverte'}),s2=p({y:.12,g1:-84,g2:-62,d1:84,d2:62,mg:'ouverte',md:'ouverte',sg:-.58,sd:.58});
 const PAS={groove:alt([[1,gr]]),pas:[[1,p({...ouv,x:.08,y:.03,fdx:.26,ep:-4})],[1,p({...fer,x:.16,y:.06,fgx:.08,fdx:.26,dos:-5,tete:6})],[1,p({...ouv,x:.05,y:.03,fgx:-.13,fdx:.26,ep:4})],[1,p({...fer,x:-.03,y:.06,fdx:.06,dos:4,tete:-5})],[1,p({...ouv,x:-.08,y:.03,fgx:-.26,fdx:.06,ep:4})],[1,p({...fer,x:-.16,y:.06,fgx:-.26,fdx:-.08,dos:5,tete:-6})],[1,p({...ouv,x:-.05,y:.03,fgx:-.26,ep:-4})],[1,p({...fer,x:.03,y:.06,fgx:-.06,dos:-4,tete:5})]],
  ciel:alt([[2,c1],[2,c2],[2,c1],[2,c2]]),fete:alt([[1,f1],[1,f2]]),genou:alt([[1,n0],[1,n1]]),fente:alt([[2,l1],[2,l0]]),vague:alt([[2,v1]]),cheveux:alt([[2,h1],[2,h2]]),
  hanches:[[1,p({...mh,x:-.07,y:.035,ha:12,dos:5,ep:-6,tete:-6,sg:-.4,sd:-.1})],[1,p({...mh,y:.075,sg:-.35,sd:.35})],[1,p({...mh,x:.07,y:.035,ha:-12,dos:-5,ep:6,tete:6,sg:.1,sd:.4})],[1,p({...mh,y:.01})]],balancier:alt([[2,w1]]),saut:[[1,s0],[1,s1],[1,s2],[1,f2]]};
 // cancan : petit saut, genou levé, petit saut, grand coup de pied
 const jp={g1:-62,g2:-22,g3:-10,d1:62,d2:22,d3:10,mg:'poing',md:'poing'},k0=p({...jp,y:.075,sg:-.3,sd:.3}),k1=p({...jp,x:-.04,y:.005,dos:-5,ep:5,ha:-9,tete:7,fgx:-.04,fdx:.12,fdl:.24,fda:20,sg:-.1,sd:1}),k3=p({...jp,x:-.05,y:0,dos:-13,ep:9,ha:-14,cou:-6,tete:4,fgx:-.04,fdx:.40,fdl:.60,fda:128,sg:-.1,sd:.18,g1:-80,g2:-40});
 PAS.cancan=alt([[1,k0],[1,k1],[1,k0],[1,k3]]);
 const CANCAN=[['groove'],['groove','pas'],['cancan','pas'],['cancan','genou','fete'],['cancan','saut','cancan','genou','fente']];
 // sortilèges : la baguette dessine de grands arcs
 const e1=p({x:.045,y:.06,dos:-7,ep:11,ha:-10,tete:10,g1:-74,g2:-98,g3:-104,mg:'ouverte',d1:46,d2:142,d3:164,md:'poing',sg:-.1,sd:.45}),e2=p({x:-.05,y:.01,dos:8,cam:-.012,ep:-14,ha:12,tete:-12,g1:-62,g2:-40,g3:-30,mg:'libre',d1:150,d2:176,d3:160,md:'poing',fdx:.16,sg:-.25,sd:.25}),e3=p({x:-.02,y:.05,dos:4,ep:-4,ha:4,tete:-16,g1:-96,g2:-128,g3:-140,mg:'ouverte',d1:44,d2:200,d3:226,md:'poing',sg:-.35,sd:.3}),e4=p({x:.02,y:.03,dos:-5,ep:6,ha:-6,tete:8,g1:-58,g2:44,g3:30,mg:'poing',d1:66,d2:22,d3:10,md:'poing',fdx:.15});
 const ar0=p({y:.06,g1:-40,g2:-70,d1:40,d2:70,mg:'libre',md:'poing'}),ar1=p({x:-.045,y:0,dos:-13,ep:9,ha:-12,cou:-4,tete:5,fgx:-.04,fdx:.35,fdl:.27,fda:82,sg:-.1,sd:.22,g1:-120,g2:-138,g3:-126,mg:'ouverte',d1:122,d2:166,d3:160,md:'poing'});
 PAS.sort=[[2,e1],[2,e2],[2,e3],[2,e4],[2,e1],[2,e2],[2,e4],[2,e2]];PAS.arabesque=alt([[2,ar0],[2,ar1]]);
 const MAGIE=[['vague','sort'],['sort','vague'],['sort','arabesque','vague'],['sort','arabesque','ciel','pas'],['sort','arabesque','fente','ciel','genou']];
 const SORCIER=[['vague','sort'],['sort','balancier'],['sort','groove','pas'],['sort','pas','ciel','fente'],['sort','fente','saut','ciel','genou']];
 const CHORE=[['hanches','vague','balancier'],['groove','vague','hanches','balancier'],['groove','pas','ciel','hanches','vague'],['ciel','fete','genou','pas','cheveux','fente'],['fente','saut','fete','genou','cheveux','ciel','pas']];
 const FINALE=c1.slice(),REPOS=p({...MH,x:-.03,y:.03,dos:4,ep:-6,ha:8,tete:-6,d1:24,d2:4,d3:0,fdx:.14,sg:-.15,sd:.35});FINALE[I.nrj]=.8;REPOS[I.nrj]=.25;
 // ---- choré complète d'un morceau, toujours la même pour un même morceau
 const ecrites=new Map(),pres=(a,b)=>a-360*Math.round((a-b)/360);
 function ecris_(P){ if(ecrites.has(P))return ecrites.get(P);let h=17;for(const c of P.id||'x')h=(h*31+c.charCodeAt(0))%2147483647;const al=()=>(h=(h*16807)%2147483647)/2147483647;
  const T=[],V=[],F=[];let ut=1;const pousse=(t,v,e,net)=>{const k=T.length,f=k?F[k-1]+(t-T[k-1])/ut:0;F.push(net?Math.round(f):f);const w=v.slice(),a=V[V.length-1];w[I.nrj]=[.3,.45,.7,.9,1][e];if(a)for(const c of'gd'){const m=I[c+'2'],n=I[c+'3'];w[m]=pres(w[m],a[m]);w[n]=pres(w[n],w[m])}T.push(t);V.push(w)};let av='';
  pousse(-40,REPOS,0);
  P.parts.forEach((z,k)=>{ const fin=P.parts[k+1]?P.parts[k+1][0]:P.total,e=z[2];if(z[1]==='intro'){for(let b=0;b<fin-2;b+=4)pousse(b,b%8?mi(REPOS):REPOS,0,!b);return}
   const bpm=60/(P.b2t(z[0]+1)-P.b2t(z[0]));let u=1;while(60*u/bpm>.74)u/=2;while(60*u/bpm<.36)u*=2;const lent=e<=1?(60*u/bpm<.5?2:1.5):1;let un=true;
   for(let b=z[0];b<fin-.4*u;){const C=(({galop:CANCAN,fee:MAGIE,sorcier:SORCIER}[P.id]||CHORE))[e].filter(n=>n!==av),n=C[Math.floor(al()*C.length)];av=n;let L=PAS[n];if(al()<.5&&n!=='sort')L=L.map(([d,v])=>[d,mi(v)]);const tours=Math.max(1,Math.round(16/L.reduce((s,x)=>s+x[0],0)/lent));
    for(let r=0;r<tours;r++)for(const[d,v]of L){if(b>=fin-.4*u)break;pousse(b,v,e,un);un=false;ut=u;b+=d*u*lent}} });
  pousse(P.total+2,REPOS,0);pousse(P.total+60,REPOS,0);
  const D={T,V,F,P};ecrites.set(P,D);return D }
 // courbe continue : les bras suivent le buste avec un léger retard, les mains suivent les bras
 const RET=new Float32Array(N);for(const[n,r]of[['g1',1],['d1',1],['g2',2],['d2',2],['g3',3],['d3',3],['tete',2],['cou',1]])RET[I[n]]=r;for(let i=I.gE;i<=I.dP;i++)RET[i]=2;const QD=[.050,.026,-.008,-.045],TB=[0,0,0,0]; // avance ou retard, en secondes
 const PIED=new Uint8Array(N);for(const n of['fgx','fgl','fga','fdx','fdl','fda'])PIED[I[n]]=1;let ix=0;
 const phase=(D,b)=>{const T=D.T,F=D.F;ix=Math.min(ix,T.length-2);while(ix>0&&T[ix]>b)ix--;while(ix<T.length-2&&T[ix+1]<=b)ix++;return F[ix]+(F[ix+1]-F[ix])*clamp((b-T[ix])/(T[ix+1]-T[ix]),0,1)};
 function courbe(D,b,o){ const T=D.T,V=D.V,sec=D.P.b2t(b);ix=Math.min(ix,T.length-2);for(let k=0;k<4;k++)TB[k]=D.P.t2b(sec+QD[k]);let lg=0,ld=0;for(let i=0;i<N;i++){const t=TB[RET[i]];while(ix>0&&T[ix]>t)ix--;while(ix<T.length-2&&T[ix+1]<=t)ix++;const k=ix,a=T[k],d=T[k+1]-a,s=clamp((t-a)/d,0,1),A=V[k],B=V[k+1],s2=s*s,s3=s2*s;
   if(PIED[i]){o[i]=A[i]+(B[i]-A[i])*(3*s2-2*s3);continue}
   const Z=V[k-1]||A,C=V[k+2]||B,ta=(T[k-1]===undefined?a-d:T[k-1]),tc=(T[k+2]===undefined?T[k+1]+d:T[k+2]),q=.62-.30*A[I.nrj],q2=.62-.30*B[I.nrj],ma=q*(B[i]-Z[i])/(T[k+1]-ta)*d,mb=q2*(C[i]-A[i])/(tc-a)*d;
   o[i]=(2*s3-3*s2+1)*A[i]+(s3-2*s2+s)*ma+(3*s2-2*s3)*B[i]+(s3-s2)*mb;
   if(i===0){const l=.055*Math.sin(Math.PI*s)**2;lg=l*Math.min(1,Math.abs(B[I.fgx]-A[I.fgx])/.14);ld=l*Math.min(1,Math.abs(B[I.fdx]-A[I.fdx])/.14)}}
  o[I.fgl]+=lg;o[I.fdl]+=ld;
  const e=o[I.nrj],f=phase(D,b);o[I.y]+=(.010+.026*e)*(.5+.5*Math.cos(6.2832*f));o[I.tete]+=3*e*Math.sin(3.1416*f);o[I.ep]+=2.2*e*Math.sin(3.1416*f+.8);return o }
 function repos(t,o){for(let i=0;i<N;i++)o[i]=REPOS[i];o[I.x]+=.018*Math.sin(t*1.5);o[I.y]+=.008*Math.sin(t*3);o[I.dos]+=1.6*Math.sin(t*1.5-.5);o[I.tete]+=4*Math.sin(t*.9);o[I.d1]+=4*Math.sin(t*1.5-.9);o[I.d2]+=6*Math.sin(t*1.5-1.3);return o}
 function finale(t,o){for(let i=0;i<N;i++)o[i]=FINALE[i];o[I.y]+=.022*(.5+.5*Math.cos(t*13));o[I.d1]+=3*Math.sin(t*6.5);o[I.d2]+=5*Math.sin(t*6.5-.5);return o}

 // ---- squelette : les pieds sont posés, les genoux se plient tout seuls
 const rad=.0174533,dir=(a,g,l)=>[a[0]+Math.sin(g*rad)*l,a[1]+Math.cos(g*rad)*l],mel=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],L1=.262,L2=.258,CHV=.036;
 const doux=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},mini=(a,b,k)=>{const h=clamp(.5+.5*(b-a)/k,0,1);return b+(a-b)*h-k*h*(1-h)};
 function squelette(v){const J={},V=n=>v[I[n]],x=V('x'),ch=Math.cos(V('ha')*rad)*.040,sh=Math.sin(V('ha')*rad)*.040,ag=[V('fgx'),-V('fgl')-CHV],ad=[V('fdx'),-V('fdl')-CHV];
  const lim=(hx,dy,a)=>{const w=Math.min(.45,Math.abs(hx-a[0]));return Math.sqrt((L1+L2)**2*.998-w*w)-a[1]+dy};let h=.548-V('y')+V('air');h=mini(h,lim(x-ch,-sh,ag),.018);h=mini(h,lim(x+ch,sh,ad),.018);
  J.b=[x,-h];const s=V('dos');J.c=dir(J.b,180-s,.262);J.m=mel(J.b,J.c,.5);J.m[0]+=V('cam');const e=V('ep')*rad,le=.080;J.u=[Math.cos(e),Math.sin(e)];J.v=[Math.cos(V('ha')*rad),Math.sin(V('ha')*rad)];
  J.eg=[J.c[0]-J.u[0]*le,J.c[1]-J.u[1]*le+.012];J.ed=[J.c[0]+J.u[0]*le,J.c[1]+J.u[1]*le+.012];J.hg=[x-ch,-h-sh];J.hd=[x+ch,-h+sh];
  for(const c of'gd'){const o=c==='g'?ag:ad,q=J['h'+c],dx=o[0]-q[0],dy=o[1]-q[1],d=Math.max(.05,Math.hypot(dx,dy)),D=Math.min(d,L1+L2-1e-4),a=(L1*L1-L2*L2+D*D)/(2*D),k=Math.sqrt(Math.max(0,L1*L1-a*a))*clamp(V('s'+c),-1,1),t=a/D;J['ge'+c]=[q[0]+dx*t+dy/d*k,q[1]+dy*t-dx/d*k];J['ch'+c]=o;J['pi'+c]=V('f'+c+'a');J['le'+c]=doux(.085,.125,V('f'+c+'l')-V('air'));
   const E=J['e'+c],C=J['co'+c]=dir(E,V(c+'1'),.152),P=J['po'+c]=dir(C,V(c+'2'),.140);J['ma'+c]=V(c+'3');J['mm'+c]=[V(c+'E'),V(c+'I'),V(c+'A'),V(c+'P')]}
  J.n=dir(J.c,180-(s*.5+V('cou')*.6),.052);J.t=dir(J.n,180-V('tete'),.052);J.at=V('tete');return J}

 // ---- tracés
 let q=null,K=1,OX=0,OY=0,fin=1;
 function poly(P){let s=0;const n=P.length;for(let i=0;i<n;i+=2){const j=(i+2)%n;s+=P[i]*P[j+1]-P[j]*P[i+1]}if(s>=0){q.moveTo(OX+P[0]*K,OY+P[1]*K);for(let i=2;i<n;i+=2)q.lineTo(OX+P[i]*K,OY+P[i+1]*K)}else{q.moveTo(OX+P[n-2]*K,OY+P[n-1]*K);for(let i=n-4;i>=0;i-=2)q.lineTo(OX+P[i]*K,OY+P[i+1]*K)}q.closePath()}
 function rond(c,r,ry=r){q.moveTo(OX+(c[0]+r)*K,OY+c[1]*K);q.ellipse(OX+c[0]*K,OY+c[1]*K,r*K,ry*K,0,0,6.2832)}
 function bout(P,c,ax,ay,r,k){const m=fin?9:5;for(let i=1;i<m;i++){const t=1.5708-i/m*3.1416,x=Math.cos(t)*r*k,s=Math.sin(t),y=(k<1?Math.sign(s)*Math.abs(s)**.45:s)*r;P.push(c[0]+ax*x-ay*y,c[1]+ay*x+ax*y)}}
 function membre(a,b,R,p0=1,p1=1,n=fin?9:5){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1e-4,ax=dx/l,ay=dy/l,P=[],B=[];for(let i=0;i<=n;i++){const t=i/n,k=t*(R.length-1),j=Math.min(R.length-2,Math.floor(k)),u=k-j,r=R[j]+(R[j+1]-R[j])*u*u*(3-2*u),x=a[0]+dx*t,y=a[1]+dy*t;P.push(x-ay*r,y+ax*r);B.push(x+ay*r,y-ax*r)}bout(P,b,ax,ay,R[R.length-1],p1);for(let i=n;i>=0;i--)P.push(B[2*i],B[2*i+1]);bout(P,a,-ax,-ay,R[0],p0);poly(P)}
 const cr=(a,b,c,d,u)=>.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u);
 function boudin(C,R,n){const m=C.length,P=[],B=[],X=[],Y=[],Z=[];for(let i=0;i<=n;i++){const k=i/n*(m-1),j=Math.min(m-2,Math.floor(k)),u=k-j,a=C[Math.max(0,j-1)],b=C[j],c=C[j+1],d=C[Math.min(m-1,j+2)];X.push(cr(a[0],b[0],c[0],d[0],u));Y.push(cr(a[1],b[1],c[1],d[1],u));Z.push(R[j]+(R[j+1]-R[j])*u*u*(3-2*u))}
  let fx=0,fy=0,ax,ay;for(let i=0;i<=n;i++){const i0=Math.max(0,i-1),i1=Math.min(n,i+1);ax=X[i1]-X[i0];ay=Y[i1]-Y[i0];const l=Math.hypot(ax,ay)||1e-6;ax/=l;ay/=l;if(!i){fx=ax;fy=ay}P.push(X[i]-ay*Z[i],Y[i]+ax*Z[i]);B.push(X[i]+ay*Z[i],Y[i]-ax*Z[i])}bout(P,[X[n],Y[n]],ax,ay,Z[n],1);for(let i=n;i>=0;i--)P.push(B[2*i],B[2*i+1]);bout(P,[X[0],Y[0]],-fx,-fy,Z[0],1);poly(P)}
 function lisse(A){const n=A.length,m=fin?5:3,P=[];for(let i=0;i<n;i++){const a=A[(i+n-1)%n],b=A[i],c=A[(i+1)%n],d=A[(i+2)%n];for(let k=0;k<m;k++){const u=k/m;P.push(cr(a[0],b[0],c[0],d[0],u),cr(a[1],b[1],c[1],d[1],u))}}poly(P)}
 function main(p0,ang,[ec,id,au,po]){const a=(90-ang)*rad,ca=Math.cos(a),sa=Math.sin(a),L=(x,y)=>[p0[0]+ca*x-sa*y,p0[1]+sa*x+ca*y];boudin([p0,L(.021,0),L(.037,0)],[.0125,.0185,.0165],6);
  const D=[[-.010,-26,.042,id],[-.0035,-9,.047,au],[.0035,8,.046,au],[.010,24,.040,au]];for(const[y,g,l,k]of D){if(k<.06)continue;const t=g*ec*rad,b=[.030,y],f=l*k;membre(L(b[0],b[1]),L(b[0]+Math.cos(t)*f,b[1]+Math.sin(t)*f),[.0074,.0056],1,1,2)}
  if(po>.1)membre(L(.012,-.011),L(.012+.024*po,-.011-.026*po*(.45+.55*ec)),[.0076,.0058],1,1,2)}
 function pied(c,ang,k){const a=(90-ang)*rad,dx=Math.cos(a),dy=Math.sin(a),f=dx<0?-1:1,L=(x,y)=>[c[0]+k*(dx*x-dy*f*y),c[1]+k*(dy*x+dx*f*y)];lisse([L(-.021,-.036),L(.004,-.037),L(.020,-.030),L(.034,-.016),L(.056,-.008),L(.072,.002),L(.075,.015),L(.074,.024),L(.070,.027),L(.02,.027),L(-.026,.027),L(-.031,.023),L(-.030,.006),L(-.025,-.012)])}

 // ---- tenues et couleurs des tubes
 const R_='#ff3fc0',T_='#19f0ff',J_='#ffd83a',V_='#a56bff',O_='#ff8a3c',B_='#ffffff';
 const TENUES={val:{coif:'queue',haut:'court',pant:'large',bra:1,c:{peau:R_,cheveux:J_,haut:T_,bas:T_,pied:V_,chaus:V_,acc:B_}},
  lou:{coif:'macarons',haut:'normal',pant:'jupe',manche:'courte',chaus:.18,c:{peau:R_,cheveux:T_,haut:J_,bas:V_,pied:T_,chaus:T_,acc:B_}},
  max:{coif:'casquette',haut:'ample',pant:'jogg',manche:'longue',capuche:1,vis:-1,c:{peau:R_,cheveux:J_,haut:T_,bas:V_,pied:J_,chaus:J_,acc:J_}},
  iris:{coif:'long',haut:'court',pant:'short',chaus:.62,c:{peau:R_,cheveux:O_,haut:V_,bas:T_,pied:J_,chaus:J_,acc:B_}},
  fee:{coif:'long',haut:'normal',pant:'jupe',manche:'courte',chaus:.5,cape:1,baguette:1,c:{peau:R_,cheveux:J_,haut:'#c9a2ff',bas:V_,pied:T_,chaus:T_,acc:B_,cape:T_}},
  mage:{coif:'queue',haut:'normal',pant:'large',manche:'courte',cape:1,baguette:1,c:{peau:R_,cheveux:O_,haut:J_,bas:T_,pied:V_,chaus:V_,acc:B_,cape:'#ff6fd6'}},
  sam:{coif:'afro',haut:'normal',pant:'jogg',manche:'courte',bra:1,c:{peau:O_,cheveux:R_,haut:T_,bas:V_,pied:J_,chaus:J_,acc:B_}}};
 const QUI={elise:'val',canon:'iris',clair:'lou',turca:'max',campanella:'val',entertainer:'max','roi-montagne':'sam',orage:'val',gymno:'iris',bourdon:'lou',galop:'lou',fee:'fee',sorcier:'mage'};
 const AB=[.0265,.0245,.0195],AV=[.0195,.0205,.0125];
 const avant=(J,c)=>{membre(J['co'+c],J['po'+c],AV);main(J['po'+c],J['ma'+c],J['mm'+c])};
 const P={// morceaux du corps, chacun trace dans le chemin courant
  cheveuxA(J,t){if(t.coif==='queue')boudin(J.q,[.015,.031,.038,.027,.003],fin?30:14);else if(t.coif==='long')boudin([[J.t[0],J.t[1]-.02],J.q[1],J.q[2],J.q[3]],[.058,.066,.058,.014],fin?26:12)},
  pieds(J,t){for(const c of'gd'){pied([J['ch'+c][0],J['ch'+c][1]+.012],J['pi'+c],1.3);if(t.pant!=='large')membre(mel(J['ge'+c],J['ch'+c],.95),J['ch'+c],[.021,.022],1,1,2)}},
  peau(J){for(const c of'gd'){membre(J['e'+c],J['co'+c],AB);avant(J,c)}buste(J)},
  jambesNues(J){for(const c of'gd')jambeNue(J,c)},
  chaus(J,t){for(const c of'gd')chaus(J,t,c)},
  bas(J,t){bassin(J,t);if(t.pant==='jupe')jupe(J);else for(const c of'gd')jambe(J,t,c)},
  haut(J,t){haut(J,t);if(t.manche)for(const c of'gd')manche(J,t,c,0)},
  tete(J){const R=rep(J);lisse([R(0,-.060),R(.036,-.044),R(.044,-.006),R(.034,.032),R(.013,.056),R(-.013,.056),R(-.034,.032),R(-.044,-.006),R(-.036,-.044)])},
  cheveux(J,t){const R=rep(J);if(t.coif==='queue')lisse([R(0,-.071),R(.038,-.056),R(.051,-.016),R(.045,.008),R(.036,-.020),R(.004,-.036),R(-.034,-.018),R(-.045,.010),R(-.051,-.016),R(-.038,-.056)]);
   if(t.coif==='long')lisse([R(0,-.073),R(.042,-.058),R(.056,-.012),R(.052,.05),R(.040,.045),R(.038,-.006),R(.010,-.038),R(-.026,-.020),R(-.040,.045),R(-.052,.05),R(-.056,-.012),R(-.042,-.058)]);
   if(t.coif==='afro'){for(let i=0;i<13;i++){const a=(-200+i*18.3)*rad;rond(R(Math.cos(a)*.052,Math.sin(a)*.050-.018),.030)}lisse([R(-.05,-.02),R(0,-.075),R(.05,-.02),R(0,-.030)])}
   if(t.coif==='macarons'){rond(R(-.041,-.066),.026);rond(R(.041,-.066),.026);lisse([R(0,-.071),R(.038,-.056),R(.051,-.016),R(.045,.010),R(.034,-.018),R(0,-.030),R(-.034,-.018),R(-.045,.010),R(-.051,-.016),R(-.038,-.056)])}
   if(t.coif==='casquette'){lisse([R(-.047,-.03),R(-.049,.012),R(-.041,.022),R(-.035,-.02)]);lisse([R(.047,-.03),R(.049,.012),R(.041,.022),R(.035,-.02)])}},
  casq(J,t){const R=rep(J),v=t.vis||1;lisse([R(-.052,-.018),R(-.048,-.052),R(-.018,-.076),R(.018,-.076),R(.048,-.052),R(.052,-.018),R(0,-.026)]);lisse([R(v*.020,-.030),R(v*.054,-.034),R(v*.094,-.022),R(v*.092,-.012),R(v*.050,-.016),R(v*.018,-.018)])}};
 const rep=J=>{const c=Math.cos(J.at*rad),s=Math.sin(J.at*rad),h=J.t;return(x,y)=>[h[0]+c*x-s*y,h[1]+s*x+c*y]};
 const px=(J,c,k,y=0)=>[c[0]+J.u[0]*k,c[1]+J.u[1]*k+y],pv=(J,c,k,y=0)=>[c[0]+J.v[0]*k,c[1]+J.v[1]*k+y],niv=J=>({bu:mel(J.m,J.c,.36),wa:mel(J.b,J.m,.80),hi:mel(J.b,J.m,.10)});
 function buste(J){const{bu,wa,hi}=niv(J);membre(mel(J.c,J.m,.1),J.n,[.022,.0185],1,1,3);lisse([px(J,J.c,-.020,-.020),[J.eg[0]-.004,J.eg[1]-.026],[J.eg[0]-.020,J.eg[1]-.006],[J.eg[0]+.006,J.eg[1]+.040],px(J,bu,-.062),pv(J,wa,-.047),pv(J,hi,-.070),pv(J,J.b,0,.03),pv(J,hi,.070),pv(J,wa,.047),px(J,bu,.062),[J.ed[0]-.006,J.ed[1]+.040],[J.ed[0]+.020,J.ed[1]-.006],[J.ed[0]+.004,J.ed[1]-.026],px(J,J.c,.020,-.020)])}
 function bassin(J,t){const{hi}=niv(J),w=mel(J.b,J.m,t.haut==='court'?.62:.5);lisse([pv(J,w,-.052),pv(J,hi,-.077),[J.hg[0]-.044,J.hg[1]+.024],[J.hg[0]-.012,J.hg[1]+.050],[J.b[0],J.b[1]+.050],[J.hd[0]+.012,J.hd[1]+.050],[J.hd[0]+.044,J.hd[1]+.024],pv(J,hi,.077),pv(J,w,.052),pv(J,w,0,.006)])}
 function jambeNue(J,c){membre(J['h'+c],J['ge'+c],[.045,.042,.030]);membre(J['ge'+c],J['ch'+c],[.030,.034,.0165])}
 function chaus(J,t,c){membre(mel(J['ge'+c],J['ch'+c],t.chaus),J['ch'+c],[t.chaus<.3?.0335:.027,.028,.021],.15,1,5)}
 function jambe(J,t,c){const h=J['h'+c],g=J['ge'+c],p=J['ch'+c];if(t.pant==='short')return membre(h,mel(h,g,.62),[.047,.050,.055],1,.12);const lg=t.pant==='large',R=lg?[[.047,.046,.038],[.038,.043,.056]]:[[.049,.047,.038],[.037,.040,.026]];membre(h,g,R[0]);membre(g,mel(g,p,lg?1.02:.93),R[1],1,lg?.10:.15)}
 function jupe(J){const w=mel(J.b,J.m,.60),a=mel(J.hg,J.geg,.46),b=mel(J.hd,J.ged,.46),x0=mini(a[0]-.060,J.hg[0]-.075,.02),x1=-mini(-(b[0]+.060),-(J.hd[0]+.075),.02),P=[],o=J.jb||0,e=(v)=>P.push(v[0],v[1]);e(pv(J,w,-.053));e(pv(J,mel(w,J.b,.6),-.072));for(let i=0;i<=24;i++){const t=i/24;P.push(x0+(x1-x0)*t+o*.6,a[1]+(b[1]-a[1])*t+.004+.030*Math.sin(3.1416*t)+.007*Math.sin(t*18.85+o*30))}e(pv(J,mel(w,J.b,.6),.072));e(pv(J,w,.053));poly(P)}
 function haut(J,t){const{bu,wa}=niv(J),am=t.haut==='ample',ct=t.haut==='court',m=!!t.manche,q0=ct?mel(J.m,J.c,.10):am?pv(J,J.b,0,.012):mel(J.b,J.m,.42),e=.004+(am?.010:0),wq=ct?.052:am?.090:.060,ax=ct||am?px:pv;
  lisse([px(J,J.c,-.026,m?-.024:-.010),[J.eg[0]-.004+(m?0:.018),J.eg[1]-.030],[J.eg[0]-(m?.024:.002),J.eg[1]-.008],[J.eg[0]+.004-e,J.eg[1]+.040],px(J,bu,-.062-e),...(ct?[]:[pv(J,wa,-.047-e*(am?2.6:1))]),ax(J,q0,-wq),ax(J,q0,-wq*.5,.008),ax(J,q0,wq*.5,.008),ax(J,q0,wq),...(ct?[]:[pv(J,wa,.047+e*(am?2.6:1))]),px(J,bu,.062+e),[J.ed[0]-.004+e,J.ed[1]+.040],[J.ed[0]+(m?.024:.002),J.ed[1]-.008],[J.ed[0]+.004-(m?0:.018),J.ed[1]-.030],px(J,J.c,.026,m?-.024:-.010),px(J,J.c,0,m?-.006:.022)]);
  if(t.capuche)boudin([[J.eg[0]+.032,J.eg[1]-.026],px(J,J.c,0,-.024),[J.ed[0]-.032,J.ed[1]-.026]],[.014,.027,.014],10)}
 function manche(J,t,c,av){const e=J['e'+c],k=J['co'+c],p=J['po'+c];if(t.manche==='courte')return membre(e,mel(e,k,.60),[.031,.034,.039],1,.12);if(!av)membre(e,k,[.034,.034,.031]);membre(k,mel(k,p,.93),[.031,.033,.025],1,.2)}

 // ---- un tube : halo coloré, coeur clair, intérieur sombre qui cache ce qui passe derrière
 let lt=5,lb=2,fond_=.5,teint=0;
 function tube(c,f,a=1){ if(a<.02)return;q.beginPath();f();q.globalAlpha=a;q.strokeStyle=c;q.lineWidth=lt;q.stroke();q.strokeStyle='#fff';q.globalAlpha=a*.92;q.lineWidth=lb;q.stroke();
  q.globalCompositeOperation='destination-out';q.globalAlpha=a;q.fill();q.globalCompositeOperation='source-over';q.globalAlpha=a*fond_;q.fillStyle='#12033a';q.fill();if(teint>.01){q.globalAlpha=a*teint;q.fillStyle=c===J_?'#ff6a2a':c;q.fill()}q.globalAlpha=1 }
 const surCorps=(J,c)=>{const m=mel(J['co'+c],J['po'+c],.7),h=dir(J['po'+c],J['ma'+c],.03);let d=9;for(const o of[m,h]){for(let i=0;i<=4;i++){const b=mel(J.b,J.c,i/4);d=Math.min(d,Math.hypot(o[0]-b[0],o[1]-b[1])-(i>2?.075:.068))}d=Math.min(d,Math.hypot(o[0]-J.t[0],o[1]-J.t[1])-.05)}return 1-doux(.045,.095,d)};
 function danseuse(J,t){const C=t.c;if(t.baguette)J.mmd=[.04,.13,.11,.5];if(t.cape&&J.cp){tube(C.cape,()=>cape(J));if(fin){q.fillStyle='#ffe9b0';for(const[k,i,u,w,r]of ETO){const A=J.cp[k][i],B=J.cp[k+1][i],C_=i?J.cp[k][i-1]:J.eg,D_=i?J.cp[k+1][i-1]:J.c,a=mel(mel(C_,A,w),mel(D_,B,w),u);q.globalAlpha=.55;q.beginPath();rond(a,r);q.fill()}q.globalAlpha=1}}
  if(t.coif==='queue'||t.coif==='long')tube(C.cheveux,()=>P.cheveuxA(J,t));if(t.coif==='queue')tube(C.acc,()=>rond(mel(J.q[0],J.q[1],.2),.0165));
  tube(C.pied,()=>P.pieds(J,t));const nu=t.pant==='jupe'||t.pant==='short';if(nu)tube(C.peau,()=>P.jambesNues(J));if(t.chaus)tube(C.chaus,()=>P.chaus(J,t));
  tube(C.peau,()=>P.peau(J));if(t.bra)for(const c of'gd')bracelet(J,t,c,1);
  tube(C.bas,()=>P.bas(J,t));
  for(const c of'gd'){const a=J['le'+c];if(a>.02){if(nu){tube(C.peau,()=>jambeNue(J,c),a);if(t.chaus)tube(C.chaus,()=>chaus(J,t,c),a)}tube(C.pied,()=>{pied([J['ch'+c][0],J['ch'+c][1]+.012],J['pi'+c],1.3)},a);if(t.pant!=='jupe')tube(C.bas,()=>jambe(J,t,c),a);else tube(C.bas,()=>{jupe(J);bassin(J,t)},a)}}
  tube(C.haut,()=>P.haut(J,t));if(t.coif==='afro'){tube(C.cheveux,()=>P.cheveux(J,t));tube(C.peau,()=>P.tete(J))}else{tube(C.peau,()=>P.tete(J));tube(C.cheveux,()=>P.cheveux(J,t))}if(t.coif==='casquette')tube(C.acc,()=>P.casq(J,t));if(t.cape)tube(C.acc,()=>rond(px(J,J.c,0,.004),.0125));if(t.baguette)tube('#ffd98a',()=>membre(pointe(J,-.045),pointe(J,.155),[.0072,.0042],1,1,2));
  for(const c of'gd'){const a=surCorps(J,c);if(a>.02){tube(C.peau,()=>avant(J,c),a);if(t.bra)bracelet(J,t,c,a);if(t.manche==='longue')tube(C.haut,()=>manche(J,t,c,1),a)}} }
 function cape(J){const[g,m,d]=J.cp,mi_=(a,b,y)=>[(a[0]+b[0])/2,Math.max(a[1],b[1])*.5+Math.min(a[1],b[1])*.5+y];lisse([px(J,J.c,-.030,-.030),[J.eg[0]-.022,J.eg[1]-.022],[J.eg[0]-.034,J.eg[1]+.020],g[0],g[1],g[2],mi_(g[2],m[2],-.014),[m[2][0],m[2][1]+.010],mi_(m[2],d[2],-.014),d[2],d[1],d[0],[J.ed[0]+.034,J.ed[1]+.020],[J.ed[0]+.022,J.ed[1]-.022],px(J,J.c,.030,-.030)])}
 const ETO=[[0,0,.3,.6,.006],[0,1,.25,.3,.004],[0,1,.6,.7,.0065],[0,2,.2,.5,.005],[0,2,.7,.35,.004],[0,2,.5,.8,.006],[1,1,.45,.4,.005],[1,1,.8,.7,.0065],[1,2,.35,.3,.004],[1,2,.75,.55,.006],[1,2,.55,.85,.0045],[1,0,.75,.7,.005]];
 // la baguette suit la main, mais se relève vers l'extérieur quand la main revient vers le corps
 const pointe=(J,l)=>{const a=(J.mad-10)*rad,sx=Math.sin(a),cy=Math.cos(a),w=1.9*clamp(-sx*1.6,0,1)*clamp(cy*1.2+.4,0,1),vx=sx+.6*w,vy=cy-.8*w,n=Math.hypot(vx,vy)||1,b=dir(J.pod,J.mad,.026);return[b[0]+vx/n*l,b[1]+vy/n*l]};
 function bracelet(J,t,c,a){tube(t.c.acc,()=>membre(mel(J['co'+c],J['po'+c],.80),mel(J['co'+c],J['po'+c],.93),[.021,.020],.2,.2,2),a)}
 function ombre(J,t){if(t.cape&&J.cp)cape(J);P.cheveuxA(J,t);P.pieds(J,t);P.peau(J);if(t.pant==='jupe'||t.pant==='short'){P.jambesNues(J);if(t.chaus)P.chaus(J,t)}P.bas(J,t);P.haut(J,t);P.tete(J);P.cheveux(J,t);if(t.coif==='casquette')P.casq(J,t)}

 // ---- état
 const cv=document.getElementById('danse'),x=cv.getContext('2d'),voile=document.getElementById('voile');let W=0,H=0,Q=1.5,niveau=0,op=0,opA=-1,voA=-1,tenue=TENUES.val,src='',tr=0,bA=0,echo=0,foule=0,h=400,sol=600,actif=false,pair=0,bb=0;
 const v=new Float32Array(N),v0=new Float32Array(N),v1_=new Float32Array(N),pre=new Float32Array(N),pre2=new Float32Array(N),of=new Float32Array(N),ov=new Float32Array(N);const OE=.30;let ot=9,OT=.75,neuf=true,dtA=.016;
 const cheve=Array.from({length:5},()=>[0,0,0,0]),PANS=Array.from({length:3},()=>Array.from({length:4},()=>[0,0,0,0])),LPAN=[.15,.16,.165];let jb=0,hist=[],xa=null;
 const petit=[2,4,8,16].map(k=>{const c=document.createElement('canvas');return{k,c,g:c.getContext('2d')}});
 function taille_(){W=innerWidth;H=innerHeight;Q=Math.min(devicePixelRatio||1,[1.5,1.25,1,1][niveau]);cv.width=Math.round(W*Q);cv.height=Math.round(H*Q);for(const o of petit){o.c.width=Math.ceil(cv.width/o.k);o.c.height=Math.ceil(cv.height/o.k)}sol=LY+16;h=Math.max(180,Math.min(sol-(ST+192),PW*1.24))*(tenue.cape?.93:1);voile.style.background=`radial-gradient(ellipse ${PW*.72}px ${h*.72}px at 50% ${sol-h*.52}px,#14033ce6,#14033cb0 45%,#14033c00)`}
 // ---- cheveux : une petite chaîne souple, avec un souffle de ventilateur de scène
 function souffle(J,dt,t){const a=J.at*rad,lg=tenue.coif==='long',b=lg?[J.t[0],J.t[1]-.02]:[J.t[0]+Math.sin(a)*.060,J.t[1]-Math.cos(a)*.060],w=Math.tanh(2.2*(Math.sin(t*.37+1)+.5*Math.sin(t*.83)));J.q=[b];const seg=lg?[.062,.060,.052,.02]:[.050,.075,.085,.070];
  if(neuf){let y=b[1];cheve.forEach((c,i)=>{c[0]=c[2]=b[0]-.03*i;c[1]=c[3]=y;y+=seg[Math.min(3,i)]})}
  const n=Math.max(1,Math.min(6,Math.round(dt*120))),s=dt/n;for(let r=0;r<n;r++){const f=(r+1)/n;cheve[0][0]+=(b[0]-cheve[0][0])*f;cheve[0][1]+=(b[1]-cheve[0][1])*f;
   for(let i=1;i<5;i++){const c=cheve[i],vx=(c[0]-c[2])*.972,vy=(c[1]-c[3])*.972;c[2]=c[0];c[3]=c[1];const k=lg?.35:1;c[0]+=vx+(w*4.6*k+.8*Math.sin(t*5+i))*s*s*(1.1-i*.05);c[1]+=vy+(3.4-(lg?0:1.5)*Math.abs(w))*s*s}
   for(let z=0;z<3;z++)for(let i=1;i<5;i++){const A=cheve[i-1],c=cheve[i],dx=c[0]-A[0],dy=c[1]-A[1],d=Math.hypot(dx,dy)||1e-5,e=(d-seg[i-1])/d;if(i===1){c[0]-=dx*e;c[1]-=dy*e}else{c[0]-=dx*e*.6;c[1]-=dy*e*.6;A[0]+=dx*e*.4;A[1]+=dy*e*.4}}
   if(!lg){const c=cheve[1],tx=b[0]+Math.sign(w||1)*.034*Math.min(1,Math.abs(w)*2),ty=b[1]-.030;c[0]+=(tx-c[0])*.10;c[1]+=(ty-c[1])*.10}}
  for(let i=1;i<5;i++)J.q.push([cheve[i][0],cheve[i][1]]);J.q[0]=b }
 function etoffe(J,dt,t,net){const A=[[J.eg[0]-.020,J.eg[1]-.006],[J.c[0],J.c[1]+.01],[J.ed[0]+.020,J.ed[1]-.006]],w=Math.sin(t*.43+.6)+.4*Math.sin(t*1.1);
  PANS.forEach((C,k)=>{const b=A[k],o=k-1;if(net)C.forEach((c,i)=>{c[0]=c[2]=b[0]+o*.03*i;c[1]=c[3]=b[1]+.155*i});
   const n=Math.max(1,Math.min(6,Math.round(dt*120))),s=dt/n;for(let r=0;r<n;r++){const f=(r+1)/n;C[0][0]+=(b[0]-C[0][0])*f;C[0][1]+=(b[1]-C[0][1])*f;
    for(let i=1;i<4;i++){const c=C[i],vx=(c[0]-c[2])*.955,vy=(c[1]-c[3])*.955;c[2]=c[0];c[3]=c[1];c[0]+=vx+(o*2.1+w*.75+.35*Math.sin(t*3.1+i*1.3+k))*s*s;c[1]+=vy+3.5*s*s}
    for(let z=0;z<3;z++)for(let i=1;i<4;i++){const a=C[i-1],c=C[i],dx=c[0]-a[0],dy=c[1]-a[1],d=Math.hypot(dx,dy)||1e-5,e=(d-LPAN[i-1])/d;if(i===1){c[0]-=dx*e;c[1]-=dy*e}else{c[0]-=dx*e*.6;c[1]-=dy*e*.6;a[0]+=dx*e*.4;a[1]+=dy*e*.4}}}});
  J.cp=PANS.map(C=>[1,2,3].map(i=>[C[i][0],Math.min(-.055,C[i][1])])) }
 const plat=cp=>cp.flat(2),relief=(w,o)=>[0,1,2].map(k=>[0,1,2].map(i=>[w[o+k*6+i*2],w[o+k*6+i*2+1]]));
 // ---- public : silhouettes préparées une fois, puis simplement balancées
 let gens=null,panne=false;const alea=(s=>()=>(s=(s*16807)%2147483647)/2147483647);
 function public_(){ gens=[];const al=alea(731),kh=H/852,T=['val','max','iris','sam','lou'],po=[f1,c1,f2,mi(f1),w1,mi(c1),mi(w1)];
  const rang=(n,y,ht,c0,c1_,bord,dec,av)=>{for(let i=0;i<n;i++){const t=TENUES[T[(i*2+dec)%5]],J=squelette(po[(i*3+dec)%7]),hh=ht*kh*(.93+.14*al()),Y=y*kh+(al()-.5)*26*kh,X=PX+(i+.5)*PW/n+(al()-.5)*PW*.04,b=J.t;J.q=[[b[0],b[1]-.06],[b[0]-.05,b[1]-.05],[b[0]-.10,b[1]],[b[0]-.12,b[1]+.07],[b[0]-.12,b[1]+.13]];
    let x0=9,x1=-9,y0=9;for(const k in J){const z=J[k];if(Array.isArray(z)&&z.length===2&&typeof z[0]==='number'&&k!=='u'&&k!=='v'){x0=Math.min(x0,z[0]);x1=Math.max(x1,z[0]);y0=Math.min(y0,z[1])}}x0-=.12;x1+=.12;y0-=.14;const bas=Math.min(0,(H+60*kh-Y)/hh),c=document.createElement('canvas'),S=Math.min(Q,1.5),w=(x1-x0)*hh,hc=(bas-y0)*hh;c.width=Math.ceil(w*S);c.height=Math.ceil(hc*S);const z=c.getContext('2d'),sv=[q,K,OX,OY,fin];q=z;K=hh*S;OX=-x0*K;OY=-y0*K;fin=1;z.lineJoin='round';
    z.beginPath();ombre(J,t);z.shadowColor=bord;z.shadowBlur=14*S;z.strokeStyle=bord;z.lineWidth=4*S;z.stroke();z.shadowBlur=0;z.stroke();const d=z.createLinearGradient(0,0,0,hc*S*.8);d.addColorStop(0,c0);d.addColorStop(1,c1_);z.fillStyle=d;z.fill();[q,K,OX,OY,fin]=sv;
    gens.push({c,x:X+x0*hh,y:Y+y0*hh,w,h:hc,px:X,ph:(al()-.5)*.22,r:.6+.8*al(),d:al()*.35,av})}};
  rang(7,1002,360,'#7a2be8','#4a10b8','#19f0ff',0,0);rang(5,1152,430,'#2a0a80','#160450','#ff5fd0',2,1);
  if(!public_.f)public_.f=['#19f0ff','#ff6fe0','#b06bff'].map(c=>{const k=document.createElement('canvas');k.width=120;k.height=300;const z=k.getContext('2d'),d=z.createImageData(120,300),C=[1,3,5].map(i=>parseInt(c.substr(i,2),16));for(let j=0;j<300;j++){const u=1-j/300,s=5+44*u;for(let i=0;i<120;i++){const o=(j*120+i)*4,a=Math.exp(-1.6*((i-59.5)/s)**2)*(1-u)**1.2*Math.min(1,(1-Math.abs(i-59.5)/60)*4);d.data[o]=C[0];d.data[o+1]=C[1];d.data[o+2]=C[2];d.data[o+3]=255*a}}z.putImageData(d,0,0);return k}) }
 function dessinePublic(n,b,e,avantScene){ if(!gens)public_();const f=b*3.1416,calme=1-e;for(const o of gens){if(o.av!==avantScene)continue;const m=doux(0,1,(n-o.d*.6)/(1-.35*.6)),s=.5-.5*Math.cos(2*(f+o.ph*6)),yy=o.y+(1-m)*H*.42-s*s*(4+15*e)*o.r*H/852,a=Math.sin(f*(calme>.5?.5:1)+o.ph*5)*(.020+.035*calme)*o.r;x.setTransform(Q,0,0,Q,0,0);x.translate(o.px,H+90);x.rotate(a);x.drawImage(o.c,o.x-o.px,yy-H-90,o.w,o.h)}x.setTransform(1,0,0,1,0,0) }
 function faisceaux(n,t){if(!public_.f||n<.01)return;x.globalCompositeOperation='destination-over';public_.f.forEach((c,i)=>{x.setTransform(Q,0,0,Q,0,0);x.translate(PX+PW*(.14+.36*i),H*.86);x.rotate((i-1)*.26+.20*Math.sin(t*.9+i*2.1));x.globalAlpha=n*(S.doux?.3:.62);x.drawImage(c,-PW*.24,-H*.80,PW*.48,H*.82)});x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
 // ---- halo : la même image, réduite puis agrandie plusieurs fois
 function lueur(a){let s=cv;for(const o of petit){o.g.globalCompositeOperation='copy';o.g.drawImage(s,0,0,o.c.width,o.c.height);s=o.c}for(let i=2;i>=1;i--){const o=petit[i];o.g.globalCompositeOperation='lighter';o.g.globalAlpha=.9;o.g.drawImage(petit[i+1].c,0,0,o.c.width,o.c.height);o.g.globalAlpha=1}x.globalCompositeOperation='lighter';x.globalAlpha=a;x.drawImage(petit[1].c,0,0,cv.width,cv.height);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
 // ---- la baguette laisse un ruban de lumière et des paillettes qui retombent
 let ruban=[],grains=[],etoile=null;
 function sortilege(J,dt,t,k,e){const p0=pointe(J,.165),X=OX/Q+p0[0]*h,Y=OY/Q+p0[1]*h,av=ruban[ruban.length-1],v=av?Math.hypot(X-av.x,Y-av.y)/Math.max(.004,dt):0;
  if(!etoile){etoile=document.createElement('canvas');etoile.width=etoile.height=64;const z=etoile.getContext('2d'),d=z.createRadialGradient(32,32,0,32,32,30);d.addColorStop(0,'#fff');d.addColorStop(.14,'#fff3c4');d.addColorStop(.4,'#ffc96a55');d.addColorStop(1,'#ffc96a00');z.fillStyle=d;z.fillRect(0,0,64,64);z.fillStyle='#fffdf0';z.beginPath();for(let i=0;i<8;i++){const a=i*.7854,r=i%2?4:26;z.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}z.fill()}
  if(av&&v>h*14)ruban=[];ruban.push({x:X,y:Y,t});while(ruban.length>1&&t-ruban[0].t>1.15)ruban.shift();
  x.setTransform(Q,0,0,Q,0,0);x.globalCompositeOperation='lighter';x.lineCap='round';const n=ruban.length,C=['#8f6bff','#ff6fd6','#ffc96a','#fff6d0'];
  if(n>2)for(let w=0;w<2;w++)for(let i=2;i<n;i++){const a=ruban[i-2],b=ruban[i-1],c=ruban[i],f=1-(t-c.t)/1.15;if(f<=0)continue;x.globalAlpha=(w?1:.30)*Math.pow(f,1.5);x.strokeStyle=C[Math.min(3,Math.floor(f*4))];x.lineWidth=(w?4.2:17)*(.25+.75*f)*Math.max(.8,h/474);x.beginPath();x.moveTo((a.x+b.x)/2,(a.y+b.y)/2);x.quadraticCurveTo(b.x,b.y,(b.x+c.x)/2,(b.y+c.y)/2);x.stroke()}
  const q=dt*(5+Math.min(46,v*.055))*(niveau?.5:1)*(S.doux?.5:1);for(let i=0;i<4&&Math.random()<q-i;i++)if(grains.length<90)grains.push({x:X+(Math.random()-.5)*6,y:Y+(Math.random()-.5)*6,vx:(Math.random()-.5)*46,vy:-12-Math.random()*26,t:0,d:.8+Math.random()*.9,s:5+Math.random()*11,r:Math.random()*3});
  for(let i=grains.length-1;i>=0;i--){const g=grains[i];g.t+=dt;if(g.t>g.d){grains.splice(i,1);continue}g.vy+=70*dt;g.vx*=1-dt*.9;g.x+=g.vx*dt;g.y+=g.vy*dt;const f=1-g.t/g.d,s=g.s*(.5+.5*f);x.globalAlpha=f*(.65+.35*Math.sin(t*16+g.r*9));x.drawImage(etoile,g.x-s/2,g.y-s/2,s,s)}
  const s=h*(.105+.035*k*k+.012*Math.sin(t*9));x.globalAlpha=.95;x.translate(X,Y);x.rotate(t*.7);x.drawImage(etoile,-s/2,-s/2,s,s);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over' }
 const ECHO=['#ff3fb4','#c23fff','#7b4bff','#2f8bff','#19f0ff'];
 function lisHist(t){let i=hist.length-1;while(i>0&&hist[i-1].t>t)i--;const B=hist[i],A=hist[i-1]||B,u=A===B?0:clamp((t-A.t)/(B.t-A.t),0,1),w=new Float32Array(B.v.length);for(let j=0;j<w.length;j++)w[j]=A.v[j]+(B.v[j]-A.v[j])*u;return w}
 function source(id,b,t,o){return id==='repos'?repos(t,o):id==='final'?finale(t,o):courbe(ecris_(G.part),b,o)}

 // la même danseuse, en dessin fixe, pour une pochette
 function affiche(pas,i,qui,k,ox,oy,fond){const sv=[q,K,OX,OY,fin],r=v=>+v.toFixed(1);let d='',o='',c='',l=0,n=0;q={beginPath(){d='';n=0},moveTo(x,y){d+=`M${r(x)} ${r(y)}`;l=1},lineTo(x,y){d+=`${l?'L':' '}${r(x)} ${r(y)}`;l=0},closePath(){d+='Z'},ellipse(x,y,a,b){d+=`M${r(x-a)} ${r(y)}a${r(a)} ${r(b)} 0 1 0 ${r(2*a)} 0a${r(a)} ${r(b)} 0 1 0 ${r(-2*a)} 0Z`},set strokeStyle(v){if(v!=='#fff')c=v},stroke(){if(!n++)o+=`<path d="${d}" fill="none" stroke="${c}" stroke-opacity=".3" stroke-width="15"/><path d="${d}" fill="${fond}" stroke="${c}" stroke-width="7.5" style="paint-order:stroke"/><path d="${d}" fill="${fond}" stroke="#fff" stroke-width="2.8" style="paint-order:stroke"/>`},fill(){}};
  K=k;OX=ox;OY=oy;fin=0;try{const J=squelette(PAS[pas][i][1]),b=J.t;J.q=[0,1,2,3,4].map(z=>TENUES[qui].coif==='long'?[b[0]-.006*z*z,b[1]-.02+.058*z]:[b[0]-.04*z,b[1]+.02*z]);if(TENUES[qui].cape)J.cp=[-1,0,1].map(o=>[1,2,3].map(i=>[(o<0?J.eg[0]:o?J.ed[0]:J.c[0])+o*(.02+.045*i)+.012*i*i,J.c[1]+.155*i]));danseuse(J,TENUES[qui])}finally{[q,K,OX,OY,fin]=sv}return o}
 return{affiche,
  get actif(){return actif},get visible(){return op>.02},niveau:()=>niveau,
  // l'appareil fatigue : on allège d'abord la danse, jamais le jeu
  allege(){if(!actif||niveau>=3)return false;niveau++;S.dn=niveau;sauve();if(niveau===3)actif=false;taille_();return true},
  taille:()=>{gens=null;taille_()},
  debut(id){ruban=[];grains=[];if(S.dn&&niveau<S.dn){niveau=Math.min(2,S.dn);taille_()}tenue=TENUES[QUI[id]||'val'];hist=[];neuf=true;if(W)taille_();if(niveau<3)actif=S.danse!==false;if(actif&&!gens)public_()},
  reglage(){actif=S.danse!==false;if(actif)niveau=S.dn=0;taille_()},
  etat:()=>({panne,v,src,echo,foule,op,h,sol,J:Danse.J,niveau}),
  image(dt,t){if(panne)return;try{this.trace(dt,t)}catch(e){panne=true;actif=false;cv.style.opacity=voile.style.opacity=0;console.warn('danse',e)}},
  trace(dt,t){
   const enJeu=G&&G.part&&(mode==='jeu'||mode==='bande'||mode==='final'||mode==='compte'||mode==='rate'||mode==='pause'),but=actif&&enJeu?(mode==='rate'||mode==='pause'?.5:1):0;
   op+=(but-op)*(1-Math.exp(-dt*(but>op?2.2:5)));if(but===0&&op<.012)op=0;if(Math.abs(op-opA)>.004||op===0&&opA!==0){cv.style.opacity=op.toFixed(3);opA=op}const vo=op*.62;if(Math.abs(vo-voA)>.004||vo===0&&voA!==0){voile.style.opacity=vo.toFixed(3);voA=vo}
   if(op===0){if(src){src='';x.clearRect(0,0,cv.width,cv.height)}return}
   // appareil un peu juste : une image sur deux suffit au fond
   if(niveau===2&&(pair^=1)){bb=dt;return}dt+=bb;bb=0;
   const id=!enJeu||mode==='rate'||mode==='pause'||mode==='compte'?'repos':mode==='final'?'final':'m'+G.part.id,mus=id[0]==='m';let e=.3,bt=t*1.4;
   if(mus)bt=phase(ecris_(G.part),bT)
   source(id,bT,t,v);
   // changement de source ou saut dans la musique : on part de la pose affichée, avec son élan, et on rejoint la nouvelle en douceur
   const debut_=neuf;if(neuf){ot=9;of.fill(0);ov.fill(0)}else if(id!==src||mus&&Math.abs(bT-bA)>1.2){const d=.03;source(id,mus?bT-d*(G.taux||1)*2.2:bT,t-d,v0);ot=0;OT=mus?.8:.65;for(let i=0;i<N;i++){of[i]=pre[i]-v[i];if(i>=I.g1&&i<=I.d3)of[i]=pres(of[i],0);const a=(pre[i]-pre2[i])/dtA,b=(v[i]-v0[i])/d;const l=i>=I.dos&&i<=I.d3&&i!==I.cam?420:i>=I.gE?6:1.2;ov[i]=clamp((a-b)*OE,-l,l);of[i]+=b*dt}}
   if(ot<OT){ot+=dt;const s=clamp(ot/OT,0,1),s2=s*s,s3=s2*s,A=2*s3-3*s2+1,w=clamp(ot/OE,0,1),B=w*(1-w)*(1-w);for(let i=0;i<N;i++)v[i]+=of[i]*A+ov[i]*B}
   src=id;bA=bT;pre2.set(pre);pre.set(v);if(debut_)pre2.set(v);dtA=Math.max(.004,dt);
   const J=squelette(v);if(neuf)for(let i=0;i<70;i++){souffle(J,.016,t-1.12+i*.016);neuf=false}souffle(J,dt,t);if(tenue.cape)etoffe(J,dt,t,debut_);const jc=-(v[I.x]-(xa===null?v[I.x]:xa))/dtA*.10;xa=v[I.x];jb+=(clamp(jc,-.06,.06)-jb)*Math.min(1,dt*7);J.jb=jb;Danse.J=J;
   // passages forts : les traînées se déploient ; final : le public monte
   let fo=0,pu=0;if(mus||mode==='final'){const P=G.part,z=P.zone(bT),mx=P.mx||(P.mx=Math.max(...P.parts.map(o=>o[2])));e=v[I.nrj];fo=mus&&z[2]===mx?1:0;
    if(G.mode==='infini')pu=G.seg>=4?1:0;else if(G.tour>0)pu=1;else{if(P.pu===undefined){const L=P.parts.filter(o=>o[1]!=='end'),d=L[L.length-1];P.pu=Math.max(d[0],P.fin-40)}pu=bT>=P.pu||mode==='final'?1:0}if(mode==='final')e=1}else pu=foule>.02&&mode!=='compte'?foule:G&&G.tour>0?1:0;if(G&&G.m&&G.m.decor)pu=0;
   echo+=(fo-echo)*(1-Math.exp(-dt*(fo?1.5:1.1)));foule+=clamp(pu-foule,-dt*.7,dt*.42);
   const m=new Float32Array(N+9+(tenue.cape?18:0));if(tenue.cape)m.set(plat(J.cp),N+9);m.set(v);for(let i=1;i<5;i++){m[N+2*i-2]=J.q[i][0];m[N+2*i-1]=J.q[i][1]}m[N+8]=jb;hist.push({t,v:m});while(hist.length>2&&hist[1].t<t-.9)hist.shift();
   // dessin
   x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,cv.width,cv.height);q=x;K=h*Q;OX=(PX+PW/2)*Q;OY=sol*Q;x.lineJoin='round';
   if(echo>.02){fin=0;const nb=niveau?3:5,pas=.075*(.4+.6*echo);for(let i=nb;i>=1;i--){const w=lisHist(t-i*pas*(niveau?1.5:1)),j=squelette(w);const a=j.at*rad;j.q=[tenue.coif==='long'?[j.t[0],j.t[1]-.02]:[j.t[0]+Math.sin(a)*.06,j.t[1]-Math.cos(a)*.06]];for(let k=0;k<4;k++)j.q.push([w[N+2*k],w[N+2*k+1]]);j.jb=w[N+8];if(tenue.cape)j.cp=relief(w,N+9);
     const A=echo*(1-.12*i),c=ECHO[niveau?Math.min(4,i*2-2):i-1];x.beginPath();ombre(j,tenue);x.globalAlpha=A*.85;x.strokeStyle=c;x.lineWidth=2.6*Q;x.stroke();x.globalCompositeOperation='destination-out';x.globalAlpha=A*.86;x.fill();x.globalCompositeOperation='source-over';x.globalAlpha=A*.44;x.fillStyle=c;x.fill()}x.globalAlpha=1}
   fin=1;const T=h/474;lt=5.2*Q*Math.max(.8,T);lb=1.9*Q*Math.max(.8,T);fond_=.50+.10*echo;teint=.16*echo;danseuse(J,tenue);
   if(niveau<2)lueur(.85);if(tenue.baguette)sortilege(J,dt,t,mus?1-(bT-Math.floor(bT)):.3,e);
   if(foule>.004){faisceaux(doux(0,1,foule),t);dessinePublic(foule,bt,e,0);dessinePublic(foule,bt,e,1)}
   } }
})();

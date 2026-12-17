/* 7-G3 Teń qaptallı úshmúyeshlik — 15-, 19-sorawlar */
(function(){
const {R,chizma,burchak}=CHSB;
const rad=g=>g*Math.PI/180;
/* tóbesi A, AB = AC = l */
const teng=(al,l=4)=>({A:[0,0],B:[l*Math.sin(rad(al/2)),-l*Math.cos(rad(al/2))],C:[-l*Math.sin(rad(al/2)),-l*Math.cos(rad(al/2))]});
const UL={B:[.6,1],C:[-.6,1]};
const tRasm=(al,mu)=>chizma({p:teng(al),seg:[['A','B',{t:1}],['A','C',{t:1}],['B','C']],mu,dir:UL});

function gUltan(){
  const b=R.int(25,80),al=180-2*b;
  return{id:`ultan ${al}`,tur:'son',q:`$ABC$ úshmúyeshliginde $AB = AC$, $∠A = ${al}°$. $∠B$ nı tabıń.${tRasm(al,[['B','A','C',al+'°'],['A','B','C','?']])}`,javob:b,birlik:'°',
    yordam:['Ultandaǵı múyeshler teń: $∠B = ∠C$.',`$(180° - ${al}°) : 2$`],yechim:[`$∠B + ∠C = 180° - ${al}° = ${180-al}°$`,`$∠B = ${180-al}° : 2 = ${b}°$`],check(){const t=teng(al);return burchak(t.A,t.B,t.C)}};
}
function gTobe(){
  const b=R.int(25,80),al=180-2*b;
  return{id:`tobe ${b}`,tur:'son',q:`$ABC$ úshmúyeshliginde $AB = AC$, $∠C = ${b}°$. $∠A$ nı tabıń.${tRasm(al,[['A','C','B',b+'°'],['B','A','C','?']])}`,javob:al,birlik:'°',
    yordam:[`$∠B = ∠C = ${b}°$`,`$180° - 2 * ${b}°$`],yechim:[`$∠B = ∠C = ${b}°$`,`$∠A = 180° - ${2*b}° = ${al}°$`],check(){const t=teng(al);return burchak(t.B,t.A,t.C)}};
}
function gSirt(){
  const b=R.int(30,78),al=180-2*b,t=teng(al),K=[t.B[0]+1.8,t.B[1]],s=180-b;
  return{id:`sirt ${s}`,tur:'son',q:`$AB = AC$, $∠ABK = ${s}°$ — sırtqı múyesh. $∠A$ nı tabıń.${chizma({p:{...t,K},seg:[['A','B',{t:1}],['A','C',{t:1}],['C','K']],mu:[['A','B','K',s+'°'],['B','A','C','?']],dir:{B:[0,1],C:[-.6,1],K:[.4,1]}})}`,javob:al,birlik:'°',
    yordam:[`$∠ABC = 180° - ${s}° = ${b}°$ (qońsılas múyeshler).`,`$∠C = ∠ABC = ${b}°$`],yechim:[`$∠ABC = 180° - ${s}° = ${b}°$`,`$∠C = ${b}°$`,`$∠A = 180° - ${2*b}° = ${al}°$`],check(){return 180-2*(180-burchak(t.A,t.B,K))}};
}
function gMed(){
  const al=2*R.int(12,65),t=teng(al),D=[0,t.B[1]],k=R.pick([0,1]),b=90-al/2;
  return{id:`med ${k} ${al}`,tur:'son',q:`$AB = AC$, $D$ — $BC$ kesindisiniń orta noqatı. ${k?`$∠BAC = ${al}°$. $∠BAD$`:`$∠BAD = ${al/2}°$. $∠C$`} nı tabıń.${chizma({p:{...t,D},seg:[['A','B',{t:1}],['A','C',{t:1}],['B','D',{t:2}],['D','C',{t:2}],['A','D',{c:'#e0533d'}]],dir:{...UL,D:[0,1]}})}`,javob:k?al/2:b,birlik:'°',
    yordam:['Ultanǵa túsirilgen mediana bissektrisa da, biyiklik te boladı.',k?`$${al}° : 2$`:`$∠ADB = 90°$ → $∠B = 90° - ${al/2}°$`],
    yechim:k?[`$AD$ — bissektrisa: $∠BAD = ${al}° : 2 = ${al/2}°$`]:[`$AD ⊥ BC$ → $∠B = 90° - ${al/2}° = ${b}°$`,`$∠C = ∠B = ${b}°$`],check(){return k?burchak(t.B,t.A,D):burchak(t.A,t.C,t.B)}};
}
/* shınjır: AP = PQ = QR = …, P,R — AC da, Q,S — AB da */
function zanjir(al,n){const c=Math.cos(rad(al)),d=[0,1];while(d.length<=n)d.push(2*d[d.length-1]*c-d[d.length-2]);
  const on=(v,ac)=>[v*Math.sin(rad(al/2))*(ac?-1:1),-v*Math.cos(rad(al/2))];return d.map((v,i)=>on(v,i%2===1)).concat([d])}
function gQadam(){
  const al=R.int(14,27),z=zanjir(al,3),d=z[4],l=Math.max(d[2],d[3])*1.3,t=teng(al,l),p={A:[0,0],B:t.B,C:t.C,P:z[1],Q:z[2],R:z[3]},k=R.pick([0,1,2]);
  const S=[['∠QPR',['Q','P','R'],2*al],['∠RQB',['R','Q','B'],3*al],['∠PQR',['P','Q','R'],180-4*al]][k];
  const Y=[`$△APQ$: $AP = PQ$ → $∠AQP = ∠A = ${al}°$`,`Sırtqı múyesh: $∠QPR = ${al}° + ${al}° = ${2*al}°$`];
  const J=k===0?Y:k===1?[...Y,`$PQ = QR$ → $∠QRP = ${2*al}°$`,`$∠RQB$ — $AQR$ úshmúyeshliginiń sırtqı múyeshi: $${al}° + ${2*al}° = ${3*al}°$`]:[...Y,`$PQ = QR$ → $∠QRP = ${2*al}°$`,`$∠PQR = 180° - 2 * ${2*al}° = ${180-4*al}°$`];
  return{id:`qadam ${k} ${al}`,tur:'son',q:`Sızılmada $AP = PQ = QR$, $∠A = ${al}°$. $${S[0]}$ nı tabıń.${chizma({p,seg:[['A','B'],['A','C'],['B','C'],['A','P',{t:1}],['P','Q',{t:1}],['Q','R',{t:1}]],mu:[[...S[1],'?',{c:'#e0533d'}]],h:290,dir:{...UL,P:[-1,0],R:[-1,.1],Q:[1,0]}})}`,javob:S[2],birlik:'°',
    yordam:['$△APQ$ teń qaptallı: $∠AQP = ∠A$. Sırtqı múyesh — eki ishki múyeshtiń qosındısı.',`$∠QPR = 2 * ${al}° = ${2*al}°$, $∠QRP = ∠QPR$.`],yechim:J,check(){return burchak(p[S[1][0]],p[S[1][1]],p[S[1][2]])}};
}
/* 15-soraw: tuyıq shınjır */
function tuyiq(n){const al=180/(2*n-1),z=zanjir(al,n-1),d=z[n];return{al,z,d}}
function gZanjir(){
  const n=R.pick([5,5,3]);
  let p,seg,sh,S;
  if(n===5){const{z,d}=tuyiq(5),l=d[4],t=teng(20,l);p={A:[0,0],B:t.B,C:t.C,P:z[1],Q:z[2],R:z[3]};sh='AP = PQ = QR = RB = BC';
    seg=[['A','B'],['A','C'],['A','P',{t:1}],['P','Q',{t:1}],['Q','R',{t:1}],['R','B',{t:1}],['B','C',{t:1}]];
    S=R.pick([['∠A',['B','A','C'],20],['∠A',['B','A','C'],20],['∠C',['A','C','B'],80],['∠PQR',['P','Q','R'],100],['∠QRB',['Q','R','B'],60]])}
  else{const{z,d}=tuyiq(3),t=teng(36,d[2]);p={A:[0,0],B:t.B,C:t.C,P:z[1]};sh='AP = PB = BC';
    seg=[['A','B'],['A','C'],['A','P',{t:1}],['P','B',{t:1}],['B','C',{t:1}]];S=R.pick([['∠A',['B','A','C'],36],['∠C',['A','C','B'],72],['∠APB',['A','P','B'],108]])}
  const v=S[2],Y=n===5?['$∠A = α$ bolsın: $∠AQP = α$, $∠QPR = ∠QRP = 2α$','$∠RQB = ∠RBQ = α + 2α = 3α$ ($AQR$ niń sırtqı múyeshi)','$∠BRC = ∠C = α + 3α = 4α$, $AB = AC$ → $∠B = 4α$','$α + 4α + 4α = 180°$ → $α = 20°$']:['$∠A = α$ bolsın: $∠ABP = α$, $∠BPC = ∠C = 2α$','$AB = AC$ → $∠B = ∠C = 2α$','$α + 2α + 2α = 180°$ → $α = 36°$'];
  if(S[0]!=='∠A')Y.push({'∠C':n===5?'$∠C = 4α = 80°$':'$∠C = 2α = 72°$','∠PQR':'$∠PQR = 180° - 4α = 100°$','∠QRB':'$∠QRB = 180° - 6α = 60°$','∠APB':'$∠APB = 180° - 2α = 108°$'}[S[0]]);
  const o=[v];for(const w of R.shuffle([v+10,v-10,v+5,v-5,v/2]))if(o.length<4&&!o.includes(w))o.push(w);const s=R.shuffle(o);
  return{id:`zanjir ${n} ${S[0]}`,tur:'tanla',q:`$ABC$ úshmúyeshliginde $AB = AC$ hám $${sh}$. Sızılmadan paydalanıp $${S[0]}$ nı tabıń.${chizma({p,seg,h:290,dir:{...UL,P:[-1,0],R:[-1,.1],Q:[1,0]}})}`,variantlar:s.map(x=>`$${x}°$`),javob:s.indexOf(v),
    yordam:['$∠A = α$ dep belgileń hám hár teń qaptallı úshmúyeshlikten múyeshlerdi izbe-iz tabıń.'],yechim:Y,check(){const q=burchak(p[S[1][0]],p[S[1][1]],p[S[1][2]]);return s.findIndex(x=>Math.abs(x-q)<1e-6)}};
}
/* 19-soraw: D — BC ortası, DE = DB */
function gOrta(){
  const b=R.int(50,80),al=180-2*b,t=teng(al),D=[0,t.B[1]],w=t.B[0],bd=2*w*Math.cos(rad(b)),u=[(t.A[0]-t.B[0])/4,(t.A[1]-t.B[1])/4],E=[t.B[0]+u[0]*bd,t.B[1]+u[1]*bd];
  const k=R.pick([0,0,1]),v=k?180-2*b:2*b;
  return{id:`orta ${k} ${al}`,tur:'son',q:`$ABC$ teń qaptallı úshmúyeshliginde $AB = AC$, $D$ — $BC$ kesindisiniń orta noqatı. $E$ noqat $AB$ kesindisinde jatadı hám $DE = DB$. Eger $∠BAC = ${al}°$ bolsa, $${k?'∠EDB':'∠EDC'}$ nıń graduslıq ólshemin tabıń.${chizma({p:{...t,D,E},seg:[['A','B'],['A','C'],['B','D',{t:1}],['D','C',{t:1}],['D','E',{t:1}]],mu:[['B','A','C',al+'°'],[k?'B':'C','D','E','?',{c:'#e0533d',r:16}]],h:250,dir:{...UL,D:[0,1],E:[1,-.2]}})}`,javob:v,birlik:'°',
    yordam:[`$∠B = (180° - ${al}°) : 2 = ${b}°$. $△BDE$ da teń qaptallı: $DE = DB$.`,`$∠DEB = ∠B = ${b}°$ → $∠EDB = 180° - ${2*b}°$`],
    yechim:[`$∠B = ${b}°$`,`$DE = DB$ → $∠DEB = ${b}°$, $∠EDB = 180° - ${2*b}° = ${180-2*b}°$`,...(k?[]:[`$∠EDC = 180° - ${180-2*b}° = ${2*b}°$ (qońsılas múyeshler)`])],check(){return burchak(E,D,k?t.B:t.C)}};
}

CHSB.modul({
  id:'7-G3',sinf:'7',nom:'Teń qaptallı úshmúyeshlik',savol:[15,19],darslik:'Geometriya 14',
  maqsad:'Teń qaptallı úshmúyeshlik qásiyetleri járdeminde múyeshlerdi izbe-iz tabıwdı úyrenemiz: teń tárepler → teń múyeshler → sırtqı múyesh → keyingi úshmúyeshlik.',
  oldingi:['Úshmúyeshlik múyeshleriniń qosındısı $180°$','Sırtqı múyesh = oǵan qońsılas emes eki ishki múyeshtiń qosındısı'],
  tushuntir:[
    {s:'Teń táreplerge qarsı — teń múyeshler',h:`<div class="bx"></div>
      <p class="k" data-k="1">$AB = AC$ → $∠B = ∠C$ (ultandaǵı múyeshler).</p>
      <p class="k" data-k="2">$∠A = 40°$ bolsa: $∠B + ∠C = 140°$.</p>
      <p class="k" data-k="3">$∠B = ∠C = 70°$.</p>
      <div class="k rule" data-k="3">Ultandaǵı múyesh $= (180° - $ tóbesindegi múyesh$) : 2$</div>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=tRasm(40,[['B','A','C','40°'],['A','B','C',k>=3?'70°':''],['A','C','B',k>=3?'70°':'']])}},
    {s:'Sırtqı múyesh',h:`<p class="k" data-k="1">$AP = PQ$, $∠A = α$ → $∠AQP = α$.</p>
      <p class="k" data-k="2">$∠QPC$ — $APQ$ úshmúyeshliginiń sırtqı múyeshi: $α + α = 2α$.</p>
      <div class="bx"></div>
      <div class="k rule" data-k="2">Sırtqı múyesh $=$ oǵan qońsılas emes eki ishki múyeshtiń qosındısı.</div>`,n:2,
      on(k,c){const z=zanjir(25,3),t=teng(25,2.7);c.querySelector('.bx').innerHTML=chizma({p:{A:[0,0],B:t.B,C:t.C,P:z[1],Q:z[2]},seg:[['A','B'],['A','C'],['B','C'],['A','P',{t:1}],['P','Q',{t:1}]],mu:[['B','A','C','α'],...(k>=1?[['A','Q','P','α']]:[]),...(k>=2?[['Q','P','C','2α',{c:'#e0533d'}]]:[])],h:270,dir:{...UL,P:[-1,0],Q:[1,0]}})}},
    {s:'Shınjır: $α$, $2α$, $3α$, $4α$',h:`<div class="bx"></div>
      <p class="k" data-k="1">$AP = PQ$ → $∠AQP = α$, $∠QPR = 2α$.</p>
      <p class="k" data-k="2">$PQ = QR$ → $∠QRP = 2α$, $∠RQB = α + 2α = 3α$.</p>
      <p class="k" data-k="3">$QR = RB$ → $∠RBQ = 3α$, $∠BRC = α + 3α = 4α$.</p>
      <p class="k" data-k="4">$RB = BC$ → $∠C = 4α$. $AB = AC$ → $∠B = 4α$.</p>
      <p class="k" data-k="5">$α + 4α + 4α = 180°$ → $9α = 180°$ → $α = 20°$.</p>
      <div class="k rule" data-k="5">Belgisiz múyeshti $α$ dep belgileń, qalǵanların $α$ arqalı jazıń, aqırında qosındını $180°$ qa teńleń.</div>`,n:5,
      on(k,c){const{z,d}=tuyiq(5),t=teng(20,d[4]);c.querySelector('.bx').innerHTML=chizma({p:{A:[0,0],B:t.B,C:t.C,P:z[1],Q:z[2],R:z[3]},seg:[['A','B'],['A','C'],['A','P',{t:1}],['P','Q',{t:1}],['Q','R',{t:1}],['R','B',{t:1}],['B','C',{t:1}]],
        mu:[['B','A','C','α'],...(k>=1?[['Q','P','R','2α']]:[]),...(k>=2?[['R','Q','B','3α',{c:'#e0533d'}]]:[]),...(k>=3?[['B','R','C','4α',{c:'#11a36a'}]]:[]),...(k>=4?[['R','C','B','4α',{c:'#11a36a'}]]:[])],w:320,h:330,dir:{...UL,P:[-1,0],R:[-1,.1],Q:[1,0]}})}}
  ],
  misol:[
    {masala:'$ABC$ da $AB = AC$, $D$ — $BC$ ortası, $E$ noqat $AB$ da hám $DE = DB$. $∠BAC = 50°$. $∠EDC$ nı tabıń.',qadamlar:[
      {t:'men',h:'$AB = AC$ → $∠B = ∠C$.'},
      {t:'birge',h:'$(180° - 50°) : 2$',q:{q:'$∠B = $ ? (gradus)',javob:65}},
      {t:'birge',h:'$DE = DB$ → $△BDE$ teń qaptallı, $∠DEB = ∠B$.',q:{q:'$∠EDB = $ ? (gradus)',javob:50,yordam:['$180° - 65° - 65°$']}},
      {t:'oz',h:'$∠EDC$ hám $∠EDB$ — qońsılas múyeshler.',q:{q:'$∠EDC = $ ? (gradus)',javob:130,yordam:['$180° - 50°$']}}]},
    {masala:'$ABC$ da $AB = AC$, $P$ noqat $AC$ da, $AP = PB = BC$. $∠A$ nı tabıń.',qadamlar:[
      {t:'men',h:'$∠A = α$. $AP = PB$ → $∠ABP = α$. Sırtqı múyesh: $∠BPC = 2α$.'},
      {t:'men',h:'$PB = BC$ → $∠C = 2α$. $AB = AC$ → $∠B = 2α$.'},
      {t:'birge',h:'Qosındı: $α + 2α + 2α = 180°$. Neshe $α$?',q:{q:'$?α = 180°$',javob:5}},
      {t:'oz',h:'$α$ nı tabıń.',q:{q:'$α = $ ? (gradus)',javob:36,yordam:['$180 : 5$']}}]}
  ],
  xato:[
    {masala:'$AB = AC$, $∠A = 80°$. $∠B$ nı tabıń.',qatorlar:['Teń qaptallı → eki múyesh teń','$∠B = ∠A = 80°$','Juwap: $80°$'],xatoQator:1,
     yordam:'Qaysı múyeshler teń táreplerge qarsı jatadı?',izoh:'$AB$ ǵa qarsı $∠C$, $AC$ ǵa qarsı $∠B$. $∠B = ∠C = (180° - 80°) : 2 = 50°$.'},
    {masala:'$AP = PQ$, $∠A = 25°$. $P$ noqat $AC$ da. $∠QPC$ nı tabıń.',qatorlar:['$∠AQP = ∠A = 25°$','$∠QPC$ — sırtqı múyesh','$∠QPC = 180° - 25° = 155°$'],xatoQator:2,
     yordam:'Sırtqı múyesh neshe ishki múyeshtiń qosındısı?',izoh:'$∠QPC = ∠A + ∠AQP = 25° + 25° = 50°$.'}
  ],
  tekshir:[gUltan,gTobe,gOrta],
  diag:[gOrta],
  mashq:[{d:1,g:gUltan},{d:1,g:gTobe},{d:2,g:gSirt},{d:2,g:gMed},{d:3,g:gQadam},{d:3,g:gOrta},{d:3,g:gZanjir}],
  yakuniy:[gTobe,gSirt,gMed,gOrta,gQadam],
  _gen:{gUltan,gTobe,gSirt,gMed,gQadam,gZanjir,gOrta}
});
})();

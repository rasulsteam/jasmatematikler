/* 7-G5 Búklew hám buriw — 20-soraw */
(function(){
const {R,chizma,burchak}=CHSB;
const rad=g=>g*Math.PI/180;
const bur=(p,o,g)=>{const c=Math.cos(rad(g)),s=Math.sin(rad(g)),x=p[0]-o[0],y=p[1]-o[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c]};
/* p noqattıń ab tuwrısına salıstırǵanda simmetriyalıǵı */
const akis=(p,a,b)=>{const d=[b[0]-a[0],b[1]-a[1]],t=((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/(d[0]**2+d[1]**2),h=[a[0]+d[0]*t,a[1]+d[1]*t];return[2*h[0]-p[0],2*h[1]-p[1]]};
/* AB = AC, ∠A = te ; D ishinde, ∠DAB = ∠DBA = be ; AB → AC etip buriladı, D → D' */
function burilis(te,be){const l=5,A=[0,0],B=bur([0,-l],A,-te/2),C=bur([0,-l],A,te/2),ad=l/2/Math.cos(rad(be)),D=bur([B[0]/l*ad,B[1]/l*ad],A,be),E=bur(D,A,te);return{A,B,C,D,"D'":E}}
const bRasm=(p,mu=[],k=3)=>chizma({p:k>=1?p:{A:p.A,B:p.B,C:p.C,D:p.D},fill:k>=1?[[['A',"D'",'C'],'#ffe9d4']]:[[['A','B','D'],'#ffe9d4']],seg:[['A','B',{d:k>=1?1:0}],['B','C'],['A','C'],['A','D',{t:1}],['B','D',{t:1}],...(k>=1?[['A',"D'",{t:1}],["D'",'C',{t:1}]]:[]),...(k>=2?[['D',"D'",{d:1,c:'#e0533d'}]]:[])],mu,w:330,h:270,dir:{D:[-.3,1],"D'":[1,-.3],B:[-.6,1],C:[.6,1],A:[0,-1]}});
const nusqa=te=>`$AB$ tárepi $AC$ tárepiniń ústine túsetuǵınday etip kóshirildi. Nátiyjede $D$ noqat $D'$ noqatqa ótti`;

function gChsb(){
  const be=R.int(2,9)*5,v=120-2*be,p=burilis(60,be),o=[v];for(const w of R.shuffle([v+10,v-10,v+20,v-20,v+30]))if(o.length<4&&w>0)o.push(w);const s=R.shuffle(o);
  return{id:`ulgi ${be}`,tur:'tanla',q:`$ABC$ teń tárepli úshmúyeshlikten ultanındaǵı múyeshleri $${be}°$ bolǵan $ADB$ teń qaptallı úshmúyeshligi kesip alındı hám ${nusqa(60)}. $∠DD'C$ nı tabıń.${bRasm(p,[['C',"D'",'D','α',{c:'#e0533d'}]])}`,variantlar:s.map(x=>`$${x}°$`),javob:s.indexOf(v),
    yordam:['$AD = AD\'$ hám $∠DAD\' = 60°$ → $△ADD\'$ teń tárepli. Al $∠AD\'C = ∠ADB$.'],
    yechim:[`$∠AD'C = ∠ADB = 180° - 2 * ${be}° = ${180-2*be}°$`,`$AD = AD'$, $∠DAD' = 60°$ → $∠AD'D = 60°$`,`$∠DD'C = ${180-2*be}° - 60° = ${v}°$`],check(){const q=burchak(p.D,p["D'"],p.C);return s.findIndex(x=>Math.abs(x-q)<1e-6)}};
}
function gBurch(){
  const be=R.int(8,50),k=R.pick([0,1,2]),p=burilis(60,be),v=[180-2*be,60,be][k],n=["∠AD'C","∠AD'D","∠CAD'"][k];
  return{id:`burch ${k} ${be}`,tur:'son',q:`$ABC$ — teń tárepli. Ultanındaǵı múyeshleri $${be}°$ bolǵan $ADB$ teń qaptallı úshmúyeshligi kesip alınıp, ${nusqa(60)}. $${n}$ nı tabıń.${bRasm(p)}`,javob:v,birlik:'°',
    yordam:['Kóshirilgende uzınlıqlar da, múyeshler de ózgermeydi.',[`$∠AD'C = ∠ADB = 180° - 2 * ${be}°$`,'$AD = AD\'$, burılıw múyeshi $∠DAD\' = ∠BAC = 60°$.','$∠CAD\'$ — bul burınǵı $∠BAD$.'][k]],
    yechim:[[`$∠AD'C = ∠ADB = 180° - ${2*be}° = ${v}°$`,"$AD = AD'$ hám $∠DAD' = 60°$ → $△ADD'$ teń tárepli → $∠AD'D = 60°$",`$∠CAD' = ∠BAD = ${be}°$`][k]],
    check(){return k===0?burchak(p.A,p["D'"],p.C):k===1?burchak(p.A,p["D'"],p.D):burchak(p.C,p.A,p["D'"])}};
}
function gUmumiy(){
  const te=2*R.int(20,40),be=R.int(8,Math.min(te-6,42)),v=180-2*be-(180-te)/2,p=burilis(te,be);if(v<15)return gUmumiy();
  return{id:`umumiy ${te},${be}`,tur:'son',q:`$ABC$ úshmúyeshliginde $AB = AC$, $∠BAC = ${te}°$. Ultanındaǵı múyeshleri $${be}°$ bolǵan $ADB$ teń qaptallı úshmúyeshligi kesip alınıp, ${nusqa(te)}. $∠DD'C$ nı tabıń.${bRasm(p,[['C',"D'",'D','?',{c:'#e0533d'}]])}`,javob:v,birlik:'°',
    yordam:[`Burılıw múyeshi $∠DAD' = ∠BAC = ${te}°$, $AD = AD'$ → $∠AD'D = (180° - ${te}°) : 2 = ${(180-te)/2}°$.`,`$∠AD'C = ∠ADB = ${180-2*be}°$. Ayırmanı tabıń.`],
    yechim:[`$∠AD'C = 180° - ${2*be}° = ${180-2*be}°$`,`$∠AD'D = (180° - ${te}°) : 2 = ${(180-te)/2}°$`,`$∠DD'C = ${180-2*be}° - ${(180-te)/2}° = ${v}°$`],check(){return burchak(p.D,p["D'"],p.C)}};
}
/* búklew: A tóbesi DE sızıǵı boyınsha búklenedi */
function bukle(A0,m){const B=[0,0],C=[6,0],A=[2.6,5],D=[A[0]+(B[0]-A[0])*.55,A[1]+(B[1]-A[1])*.55],d=Math.atan2(B[1]-A[1],B[0]-A[0]);
  // ∠ADE = m: D dan DA baǵıtın m gradusqa buramız, AC menen kesilisiwi — E
  const u=bur([A[0]-D[0],A[1]-D[1]],[0,0],-m),v=[C[0]-A[0],C[1]-A[1]],w=[A[0]-D[0],A[1]-D[1]],det=-u[0]*v[1]+u[1]*v[0],t=(-w[0]*v[1]+w[1]*v[0])/det,E=[D[0]+u[0]*t,D[1]+u[1]*t];
  return{A,B,C,D,E,"A'":akis(A,D,E)}}
const kRasm=(p,mu=[])=>chizma({p,fill:[[["A'",'D','E'],'#ffe9d4']],seg:[['B','D'],['E','C'],['B','C'],['A','D',{d:1}],['A','E',{d:1}],['D','E',{c:'#2f6bff',w:3}],['D',"A'",{c:'#e0533d'}],['E',"A'",{c:'#e0533d'}]],mu,w:330,h:270,dir:{A:[0,-1],D:[-1,-.2],E:[1,-.2],"A'":[0,1],B:[-.6,1],C:[.6,1]}});
function gBukle(){
  const m=R.int(48,78),k=R.pick([0,1]),p=bukle(0,m),v=k?180-2*m:m;
  return{id:`bukle ${k} ${m}`,tur:'son',q:`$ABC$ qaǵaz úshmúyeshligi $DE$ sızıǵı boyınsha búklendi: $A$ tóbesi $A'$ noqatqa tústi. ${k?`$∠ADE = ${m}°$. $∠BDA'$`:`$∠BDA' = ${180-2*m}°$. $∠ADE$`} nı tabıń.${kRasm(p,k?[['A','D','E',m+'°'],['B','D',"A'",'?',{c:'#e0533d'}]]:[['A','D','E','?',{c:'#e0533d'}],['B','D',"A'",(180-2*m)+'°']])}`,javob:v,birlik:'°',
    yordam:["Búklewde múyesh saqlanadı: $∠ADE = ∠A'DE$.","$B$, $D$, $A$ bir tuwrıda: $∠ADE + ∠A'DE + ∠BDA' = 180°$."],
    yechim:k?[`$∠A'DE = ∠ADE = ${m}°$`,`$∠BDA' = 180° - 2 * ${m}° = ${v}°$`]:[`$∠ADE + ∠A'DE = 180° - ${180-2*m}° = ${2*m}°$`,`$∠ADE = ${2*m}° : 2 = ${m}°$`],check(){return k?burchak(p.B,p.D,p["A'"]):burchak(p.A,p.D,p.E)}};
}
function gQos(){
  const m=R.int(50,68),p=bukle(0,m),A=R.int(35,75);
  // sanlar: ∠BDA' + ∠CEA' = 2·∠A (A' ishte) ; x — bir múyesh
  const x=R.int(15,2*A-15),y=2*A-x,k=R.pick([0,1]);
  return{id:`qos ${k} ${A},${x}`,tur:'son',q:`$ABC$ úshmúyeshliginiń $A$ tóbesi $DE$ boyınsha ishke búklendi ($A → A'$). ${k?`$∠BDA' = ${x}°$, $∠CEA' = ${y}°$. $∠A$ nı`:`$∠A = ${A}°$, $∠BDA' = ${x}°$. $∠CEA'$ nı`} tabıń.${kRasm(p,[['B','D',"A'",''],['C','E',"A'",'']])}<div class="small mut">Sızılma shamalap sızılǵan.</div>`,javob:k?A:y,birlik:'°',
    yordam:["$∠ADE = (180° - ∠BDA') : 2$, $∠AED = (180° - ∠CEA') : 2$.","$△ADE$ da úsh múyeshtiń qosındısı $180°$ → $∠BDA' + ∠CEA' = 2 * ∠A$."],
    yechim:["$∠ADE + ∠AED = 180° - (∠BDA' + ∠CEA') : 2$","$∠A = 180° - ∠ADE - ∠AED = (∠BDA' + ∠CEA') : 2$",k?`$∠A = (${x}° + ${y}°) : 2 = ${A}°$`:`$∠CEA' = 2 * ${A}° - ${x}° = ${y}°$`],
    check(){const s=(180-x)/2;return k?180-s-(180-y)/2:180-2*(180-A-s)}};
}
function gSaat(){
  const a=2*R.int(10,70),k=R.pick([0,1]),O=[0,0],A=[4,0],B=bur(A,O,a);
  return{id:`saat ${k} ${a}`,tur:'son',q:`$A$ noqat $O$ noqat átirapında $${a}°$ qa burılıp, $B$ noqatqa ótti. $${k?'∠AOB':'∠OAB'}$ nı tabıń.${chizma({p:{O,A,B},seg:[['O','A',{t:1}],['O','B',{t:1}],['A','B',{d:1}]],dir:{O:[-.7,.7],A:[.8,.6],B:[.3,-1]}})}`,javob:k?a:(180-a)/2,birlik:'°',
    yordam:['Burıwda uzınlıq saqlanadı: $OA = OB$. Burılıw múyeshi — $∠AOB$.',...(k?[]:[`$△OAB$ teń qaptallı: $(180° - ${a}°) : 2$`])],yechim:k?[`$∠AOB = ${a}°$ — burılıw múyeshi`]:['$OA = OB$ → $∠OAB = ∠OBA$',`$(180° - ${a}°) : 2 = ${(180-a)/2}°$`],check(){return k?burchak(A,O,B):burchak(O,A,B)}};
}

const P20=burilis(60,20);
CHSB.modul({
  id:'7-G5',sinf:'7',nom:'Búklew hám buriw',savol:[20],darslik:'Geometriya 12–16',
  maqsad:'Figura kesip kóshirilgende, burılǵanda yamasa búklengende ne <b>ózgermeytuǵının</b> kóriwdi hám sonıń járdeminde belgisiz múyeshti tabıwdı úyrenemiz.',
  oldingi:['Teń qaptallı úshmúyeshlik (7-G3)','Teń tárepli úshmúyeshliktiń hár múyeshi $60°$'],
  tushuntir:[
    {s:'Ne ózgermeydi?',h:`<div class="bx"></div>
      <p class="k" data-k="1">Burǵanda hárbir noqat oraydan (bul jerde $O$) birdey uzaqlıqta qaladı: $OA = OB$.</p>
      <p class="k" data-k="2">Demek $△OAB$ — <b>teń qaptallı</b>, tóbesindegi múyesh — burılıw múyeshi.</p>
      <div class="k rule" data-k="2">Kóshiriw, buriw, búklewde <b>uzınlıqlar hám múyeshler saqlanadı</b>.</div>`,n:2,
      on(k,c){const O=[0,0],A=[4,0],B=bur(A,O,70);c.querySelector('.bx').innerHTML=chizma({p:{O,A,B},seg:[['O','A',{t:1}],['O','B',{t:k?1:0}],...(k>=2?[['A','B',{d:1}]]:[])],mu:[['A','O','B','70°']],dir:{O:[-.7,.7],A:[.8,.6],B:[.3,-1]}})}},
    {s:'Kesip alıp kóshiremiz',h:`<div class="bx"></div>
      <p class="k" data-k="1">$AB$ tárepi $AC$ ústine tústi: $△ADB$ → $△AD'C$. Teń úshmúyeshlikler!</p>
      <p class="k" data-k="2">$AD = AD'$. Burılıw múyeshi $∠DAD' = ∠BAC = 60°$.</p>
      <p class="k" data-k="3">Teń qaptallı hám tóbesi $60°$ → $△ADD'$ <b>teń tárepli</b> → $∠AD'D = 60°$.</p>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=bRasm(P20,k>=3?[['A',"D'",'D','60°',{c:'#11a36a'}]]:k===2?[['D','A',"D'",'60°',{c:'#11a36a'}]]:[['D','B','A','20°'],['D','A','B','20°']].slice(0,k?0:2),k)}},
    {s:'Múyeshti tabamız',h:`<div class="bx"></div>
      <p class="k" data-k="1">$∠AD'C = ∠ADB = 180° - 20° - 20° = 140°$.</p>
      <p class="k" data-k="2">$∠AD'C = ∠AD'D + ∠DD'C$ → $140° = 60° + ∠DD'C$.</p>
      <p class="k" data-k="3">$∠DD'C = 80°$.</p>
      <div class="k rule" data-k="3">Joba: ① teń úshmúyeshlikler → ② teń tárepli $△ADD'$ → ③ úlken múyeshten $60°$ tı alamız.</div>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=bRasm(P20,k>=3?[['C',"D'",'D','80°',{c:'#e0533d'}]]:k===2?[['A',"D'",'D','60°',{c:'#11a36a'}],['C',"D'",'D','?',{c:'#e0533d'}]]:[])}},
    {s:'Búklew',h:`<div class="bx"></div>
      <p class="k" data-k="1">Qaǵaz $DE$ boyınsha búklense: $∠ADE = ∠A'DE$ — birdey múyesh eki ret.</p>
      <p class="k" data-k="2">$B$, $D$, $A$ bir tuwrıda: $∠BDA' + 2 * ∠ADE = 180°$.</p>
      <p class="k" data-k="3">$∠ADE = 65°$ bolsa, $∠BDA' = 180° - 130° = 50°$.</p>
      <div class="k rule" data-k="3">Búklew sızıǵı — bissektrisa: ol $∠ADA'$ nı teń ekige bóledi.</div>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=kRasm(bukle(0,65),[...(k>=1?[['A','D','E',k>=3?'65°':''],["A'",'D','E','']]:[]),...(k>=2?[['B','D',"A'",k>=3?'50°':'',{c:'#e0533d'}]]:[])])}}
  ],
  misol:[
    {masala:`$ABC$ teń tárepli úshmúyeshlikten ultanındaǵı múyeshleri $25°$ bolǵan $ADB$ teń qaptallı úshmúyeshligi kesilip, $AB$ tárepi $AC$ ústine túsetuǵınday kóshirildi. $∠DD'C$ nı tabıń.${bRasm(burilis(60,25),[['C',"D'",'D','?',{c:'#e0533d'}]])}`,qadamlar:[
      {t:'men',h:"Kóshirilgende múyesh saqlanadı: $∠AD'C = ∠ADB$."},
      {t:'birge',h:'$∠ADB = 180° - 25° - 25°$',q:{q:"$∠AD'C = $ ? (gradus)",javob:130}},
      {t:'birge',h:"$AD = AD'$, $∠DAD' = 60°$. $△ADD'$ qanday úshmúyeshlik?",q:{q:"$∠AD'D = $ ? (gradus)",javob:60,yordam:['Teń tárepli úshmúyeshlik.']}},
      {t:'oz',h:'Ayırmanı tabıń.',q:{q:"$∠DD'C = $ ? (gradus)",javob:70,yordam:['$130° - 60°$']}}]},
    {masala:"Qaǵaz $DE$ boyınsha búklendi, $∠BDA' = 44°$. $∠ADE$ nı tabıń.",qadamlar:[
      {t:'men',h:"$∠ADE = ∠A'DE$, úshewi birge $180°$."},
      {t:'birge',h:'Eki teń múyeshtiń qosındısı:',q:{q:'$180 - 44 = $ ?',javob:136}},
      {t:'oz',h:'Birewi:',q:{q:'$∠ADE = $ ? (gradus)',javob:68}}]}
  ],
  xato:[
    {masala:"Teń tárepli $ABC$, $∠DAB = ∠DBA = 15°$, $△ADB$ kóshirildi: $D → D'$. $∠DD'C$ nı tabıń.",qatorlar:["$∠AD'C = ∠ADB = 150°$","$AD = AD'$ → $∠AD'D = 15°$","$∠DD'C = 150° - 15° = 135°$"],xatoQator:1,
     yordam:"$△ADD'$ tiń tóbesindegi múyesh qansha?",izoh:"$∠DAD' = 60°$ (burılıw múyeshi), sonlıqtan $∠AD'D = 60°$. $∠DD'C = 150° - 60° = 90°$."},
    {masala:"Qaǵaz $DE$ boyınsha búklendi, $∠ADE = 70°$. $∠BDA'$ nı tabıń.",qatorlar:["$∠A'DE = 70°$","$∠BDA' = 180° - 70°$","$∠BDA' = 110°$"],xatoQator:1,
     yordam:'$180°$ tan neshe múyeshti alıw kerek?',izoh:"Eki múyeshti alamız: $180° - 2 * 70° = 40°$."}
  ],
  tekshir:[gSaat,gBukle,gChsb],
  diag:[gChsb],
  mashq:[{d:1,g:gSaat},{d:1,g:gBurch},{d:2,g:gBukle},{d:2,g:gChsb},{d:3,g:gUmumiy},{d:3,g:gQos}],
  yakuniy:[gBurch,gBukle,gChsb,gUmumiy],
  _gen:{gChsb,gBurch,gUmumiy,gBukle,gQos,gSaat}
});
})();

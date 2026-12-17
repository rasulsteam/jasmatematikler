/* 7-G1 Úshmúyeshlik elementleri — 13-soraw */
(function(){
const {R,chizma,burchak}=CHSB;
/* B tóbesinen AC ǵa túsirilgen sızıq: tur = m (mediana), b (bissektrisa), h (biyiklik), p (orta perpendikulyar emes, jay kesindi) */
const T0={A:[0,0],B:[2.2,4],C:[7,0]};
function nuqta(tur,t=T0){const{A,B,C}=t;if(tur==='m')return[(A[0]+C[0])/2,0];if(tur==='h')return[B[0],0];
  const c=Math.hypot(B[0]-A[0],B[1]),a=Math.hypot(C[0]-B[0],B[1]);return[A[0]+(C[0]-A[0])*c/(a+c),0]}
function rasm(tur,nom,t=T0){
  const D=nuqta(tur,t),p={...t,[nom]:D},seg=[['A','B'],['B','C'],['A',nom,{t:tur==='m'?1:0}],[nom,'C',{t:tur==='m'?1:0}],['B',nom,{c:'#e0533d',w:3}]],mu=[];
  if(tur==='b')mu.push(['A','B',nom,''],[nom,'B','C','']);if(tur==='h')mu.push(['B',nom,'C','',{sq:1}]);
  return chizma({p,seg,mu,dir:{[nom]:[0,1]}});
}
const ATI={m:'Mediana',b:'Bissektrisa',h:'Biyiklik',p:'Orta perpendikulyar'};
const FAKT=[
  ['Úshmúyeshliktiń tóbesinen qarama-qarsı tárep jatqan tuwrıǵa túsirilgen perpendikulyar kesindi úshmúyeshliktiń biyikligi dep ataladı.',1,'Bul — biyikliktiń anıqlaması.'],
  ['Úshmúyeshliktiń tóbesin qarama-qarsı táreptiń ortası menen tutastırıwshı kesindi mediana dep ataladı.',1,'Bul — mediananıń anıqlaması.'],
  ['Teń qaptallı úshmúyeshliktiń ultanındaǵı múyeshleri óz-ara teń.',1,'Bul — teń qaptallı úshmúyeshliktiń tiykarǵı qásiyeti.'],
  ['Teń qaptallı úshmúyeshlikte ultanǵa túsirilgen mediana biyiklik te, bissektrisa da boladı.',1,'Teń qaptallı úshmúyeshlikte ultanǵa túsirilgen úsh sızıq bir-birine dus keledi.'],
  ['Úshmúyeshliktiń ishki múyeshleriniń qosındısı $180°$ qa teń.',1,'Hár qanday úshmúyeshlikte sonday.'],
  ['Hár bir úshmúyeshliktiń úsh biyikligi bar.',1,'Hár tóbeden bir biyiklik túsedi.'],
  ['Bissektrisa úshmúyeshliktiń múyeshin teń ekige bóledi.',1,'Bul — bissektrisanıń anıqlaması.'],
  ['Teń tárepli úshmúyeshliktiń hár bir múyeshi $60°$ qa teń.',1,'$180° : 3 = 60°$.'],
  ['Teń qaptallı úshmúyeshliktiń ultanındaǵı múyeshlerden biri tóbesindegi múyeshke teń boladı.',0,'Ultandaǵı eki múyesh bir-birine teń, tóbesindegige emes.'],
  ['Úshmúyeshliktiń medianası hár dayım múyeshti teń ekige bóledi.',0,'Mediana <b>tárepti</b> teń ekige bóledi. Múyeshti bissektrisa bóledi.'],
  ['Úshmúyeshliktiń bissektrisası hár dayım qarama-qarsı tárepti teń ekige bóledi.',0,'Bissektrisa <b>múyeshti</b> teń ekige bóledi. Tárepti mediana bóledi.'],
  ['Úshmúyeshliktiń biyikligi hár dayım úshmúyeshliktiń ishinde jatadı.',0,'Doǵal múyeshli úshmúyeshlikte biyiklik sırtta jatıwı múmkin.'],
  ['Teń qaptallı úshmúyeshlikte ultanı qaptal táreplerine teń bolıwı shárt.',0,'Tek eki qaptal tárep teń bolıwı shárt.'],
  ['Úshmúyeshliktiń biyikligi hár dayım qarama-qarsı tárepti teń ekige bóledi.',0,'Biyiklik tek <b>perpendikulyar</b>. Tárepti mediana teń ekige bóledi.'],
  ['Úshmúyeshlikte eki doǵal múyesh bolıwı múmkin.',0,'Onda qosındı $180°$ tan artıp ketedi.']
];
const dn=v=>v?'durıs':'nadurıs';

function gTas(){
  const[x,y]=R.shuffle(FAKT).slice(0,2),o=R.shuffle([[1,1],[1,0],[0,1],[0,0]]);
  return{id:`tas ${FAKT.indexOf(x)+1},${FAKT.indexOf(y)+1}`,tur:'tanla',q:`Tastıyıqlawlardıń durıs yaki nadurıs ekenligin anıqlań:<div style="margin:6px 0">1) ${x[0]}</div><div style="margin:6px 0">2) ${y[0]}</div>`,
    variantlar:o.map(v=>`1-${dn(v[0])}; 2-${dn(v[1])}`),javob:o.findIndex(v=>v[0]===x[1]&&v[1]===y[1]),
    yordam:['Hár tastıyıqlawdı anıqlama menen salıstırıń: mediana — tárep ortası, bissektrisa — múyesh, biyiklik — $90°$.'],
    yechim:[`<b>${dn(x[1])}.</b> ${x[2]}`,`<b>${dn(y[1])}.</b> ${y[2]}`],check(){const z=f=>FAKT.find(w=>w[0]===f[0])[1];return o.findIndex(v=>v[0]===z(x)&&v[1]===z(y))}};
}
function gTani(){
  const t=R.pick(['m','b','h']),n=R.pick(['D','K','M','E']),o=R.shuffle(['m','b','h','p']);
  return{id:`tani ${t}`,tur:'tanla',q:`Sızılmadaǵı belgilerge qarap anıqlań: $B${n}$ kesindisi $ABC$ úshmúyeshliginiń neshigi?${rasm(t,n)}`,variantlar:o.map(k=>ATI[k]),javob:o.indexOf(t),
    yordam:['Belgi ne kórsetip tur: teń kesindiler me, teń múyeshler me yamasa $90°$ pa?'],
    yechim:[{m:'$AC$ tárepi teń ekige bólingen → mediana.',b:'$B$ múyeshi teń ekige bólingen → bissektrisa.',h:'$AC$ menen $90°$ múyesh jasaydı → biyiklik.'}[t]],check(){return o.indexOf(t)}};
}
function gMed(){
  const a=R.int(3,20),tur=R.pick(['b','y']);
  return{id:`med ${tur} ${a}`,tur:'son',q:tur==='b'?`$BM$ — $ABC$ úshmúyeshliginiń medianası, $AM = ${a}$ sm. $AC$ tárepin tabıń.${rasm('m','M')}`:`$BM$ — $ABC$ úshmúyeshliginiń medianası, $AC = ${2*a}$ sm. $MC$ kesindisin tabıń.${rasm('m','M')}`,javob:tur==='b'?2*a:a,birlik:'sm',
    yordam:['Mediana qarama-qarsı tárepti teń ekige bóledi: $AM = MC$.'],yechim:[`$AM = MC$ → ${tur==='b'?`$AC = 2 * ${a} = ${2*a}$ sm`:`$MC = ${2*a} : 2 = ${a}$ sm`}`],check(){const d=nuqta('m')[0]/7;return tur==='b'?a/d:2*a*d}};
}
function gBis(){
  const a=R.int(15,70),k=R.pick([0,1]);
  return{id:`bis ${k} ${a}`,tur:'son',q:k?`$BK$ — bissektrisa, $∠ABK = ${a}°$. $∠ABC$ nı tabıń.${rasm('b','K')}`:`$BK$ — bissektrisa, $∠ABC = ${2*a}°$. $∠KBC$ nı tabıń.${rasm('b','K')}`,javob:k?2*a:a,birlik:'°',
    yordam:['Bissektrisa múyeshti teń ekige bóledi: $∠ABK = ∠KBC$.'],yechim:[k?`$∠ABC = 2 * ${a}° = ${2*a}°$`:`$∠KBC = ${2*a}° : 2 = ${a}°$`],
    check(){const D=nuqta('b'),r=burchak(T0.A,T0.B,D)/burchak(T0.A,T0.B,T0.C);return k?a/r:2*a*r}};
}
function gBiy(){
  const A=R.int(25,75),C=R.int(25,75),k=R.pick([0,1]),a=A*Math.PI/180,c=C*Math.PI/180,h=4,t={A:[0,0],B:[h/Math.tan(a),h],C:[h/Math.tan(a)+h/Math.tan(c),0]},v=k?90-C:90-A;
  return{id:`biy ${k} ${A},${C}`,tur:'son',q:`$BH$ — biyiklik, ${k?`$∠C = ${C}°$. $∠HBC$`:`$∠A = ${A}°$. $∠ABH$`} múyeshin tabıń.${rasm('h','H',t)}`,javob:v,birlik:'°',
    yordam:['Biyiklik perpendikulyar: $∠BHA = ∠BHC = 90°$.','Úshmúyeshlik múyeshleriniń qosındısı $180°$.'],yechim:[`$180° - 90° - ${k?C:A}° = ${v}°$`],
    check(){const H=[t.B[0],0];return k?burchak(H,t.B,t.C):burchak(t.A,t.B,H)}};
}
function gPer(){
  const a=R.int(5,12),m=R.int(3,9),c=R.int(5,12),P=a+c+2*m;
  if(a+c<=2*m||Math.abs(a-c)>=2*m)return gPer();
  return{id:`per ${a},${c},${m}`,tur:'son',q:`$BM$ — mediana, $AB = ${a}$ sm, $BC = ${c}$ sm, $AM = ${m}$ sm. $ABC$ úshmúyeshliginiń perimetrin tabıń.${rasm('m','M')}`,javob:P,birlik:'sm',
    yordam:['$AC$ ni tabıń: mediana onı teń ekige bóledi.',`$AC = 2 * ${m} = ${2*m}$ sm`],yechim:[`$AC = 2 * ${m} = ${2*m}$ sm`,`$P = ${a} + ${c} + ${2*m} = ${P}$ sm`],check(){return a+c+m+m}};
}
function gHb(){
  let A,C;do{A=R.int(30,80);C=R.int(25,75)}while(A-C<6||A+C>150||(A-C)%2);
  const B=180-A-C,v=B/2-(90-A),a=A*Math.PI/180,c=C*Math.PI/180,t={A:[0,0],B:[4/Math.tan(a),4],C:[4/Math.tan(a)+4/Math.tan(c),0]},H=nuqta('h',t),K=nuqta('b',t);
  if(v<3)return gHb();
  return{id:`hb ${A},${C}`,tur:'son',q:`$ABC$ úshmúyeshliginde $∠A = ${A}°$, $∠C = ${C}°$. $BH$ — biyiklik, $BK$ — bissektrisa. $∠HBK$ nı tabıń.${chizma({p:{...t,H,K},seg:[['A','B'],['B','C'],['A','C'],['B','H',{c:'#2f6bff'}],['B','K',{c:'#e0533d'}]],mu:[['B','H','A','',{sq:1}]],dir:{H:[-.5,1],K:[.5,1]}})}`,javob:v,birlik:'°',
    yordam:[`Aldın $∠B = 180° - ${A}° - ${C}° = ${B}°$. Onıń yarımı: $∠ABK = ${B/2}°$.`,`$∠ABH = 90° - ${A}° = ${90-A}°$. Endi $∠ABK - ∠ABH$.`],
    yechim:[`$∠B = ${B}°$, $∠ABK = ${B/2}°$`,`$∠ABH = 90° - ${A}° = ${90-A}°$`,`$∠HBK = ${B/2}° - ${90-A}° = ${v}°$`],check(){return burchak(H,t.B,K)}};
}

CHSB.modul({
  id:'7-G1',sinf:'7',nom:'Úshmúyeshlik elementleri',savol:[13],darslik:'Geometriya 12, 14',
  maqsad:'Mediana, bissektrisa hám biyiklikti bir-birinen ajıratıwdı, olar haqqındaǵı tastıyıqlawlardı tekseriwdi úyrenemiz.',
  oldingi:['Úshmúyeshliktiń tárepleri, tóbeleri hám múyeshleri','Úshmúyeshlik múyeshleriniń qosındısı $180°$'],
  tushuntir:[
    {s:'Úsh sızıq — úsh wazıypa',h:`<div class="bx"></div>
      <p class="k" data-k="1"><b>Mediana</b> — tárepti teń ekige bóledi: $AM = MC$.</p>
      <p class="k" data-k="2"><b>Bissektrisa</b> — múyeshti teń ekige bóledi: $∠ABK = ∠KBC$.</p>
      <p class="k" data-k="3"><b>Biyiklik</b> — tárepke perpendikulyar: $BH ⊥ AC$.</p>
      <div class="k rule" data-k="4">Mediana → <b>tárep</b>, bissektrisa → <b>múyesh</b>, biyiklik → <b>90°</b>.</div>`,n:4,
      on(k,c){c.querySelector('.bx').innerHTML=k<=1?rasm('m','M'):k===2?rasm('b','K'):rasm('h','H')}},
    {s:'Biyiklik sırtta da bolıwı múmkin',h:`<div class="bx"></div>
      <p class="k" data-k="1">Doǵal múyeshli úshmúyeshlikte biyiklik táreptiń ózine emes, onıń <b>dawamına</b> túsedi.</p>
      <p class="k" data-k="2">Sonlıqtan anıqlamada «tárep jatqan <b>tuwrıǵa</b> túsirilgen perpendikulyar» dep aytıladı.</p>
      <div class="k rule" data-k="2">«Hár dayım», «qálegen» degen sózlerge abay bolıń: bir qarsı mısal jetkilikli, tastıyıqlaw nadurıs boladı.</div>`,n:2,
      on(k,c){c.querySelector('.bx').innerHTML=chizma({p:{A:[0,0],B:[6.6,3.2],C:[4,0],H:[6.6,0]},seg:[['A','B'],['B','C'],['A','C'],...(k?[['C','H',{d:1}],['B','H',{c:'#e0533d',w:3}]]:[])],mu:k?[['B','H','C','',{sq:1}]]:[],nol:k?[]:['H'],dir:{C:[0,1],H:[.6,1]}})}},
    {s:'Teń qaptallı úshmúyeshlikte',h:`<div class="bx"></div>
      <p class="k" data-k="1">$AB = BC$ → ultandaǵı múyeshler teń: $∠A = ∠C$.</p>
      <p class="k" data-k="2">⚠ Teń múyeshler — <b>ultandaǵı ekewi</b>. Tóbesindegi múyesh olarǵa teń bolıwı shárt emes.</p>
      <p class="k" data-k="3">Ultanǵa túsirilgen mediana → biyiklik te, bissektrisa da boladı.</p>
      <div class="k rule" data-k="3">Bul tek <b>ultanǵa</b> túsirilgen sızıq ushın durıs.</div>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=chizma({p:{A:[0,0],B:[2.5,4.4],C:[5,0],...(k>=3?{D:[2.5,0]}:{})},seg:[['A','B',{t:1}],['B','C',{t:1}],...(k>=3?[['A','D',{t:2}],['D','C',{t:2}],['B','D',{c:'#e0533d',w:3}]]:[['A','C']])],mu:[...(k>=1?[['B','A','C',''],['B','C','A','']]:[]),...(k>=3?[['B','D','C','',{sq:1}]]:[])],dir:{D:[0,1]}})}}
  ],
  misol:[
    {masala:`$ABC$ úshmúyeshliginde $BK$ — bissektrisa, $∠A = 50°$, $∠C = 70°$. $∠AKB$ nı tabıń.${chizma({p:{A:[0,0],B:[3.36,4],C:[4.81,0],K:nuqta('b',{A:[0,0],B:[3.36,4],C:[4.81,0]})},seg:[['A','B'],['B','C'],['A','C'],['B','K',{c:'#e0533d',w:3}]],mu:[['A','B','K',''],['K','B','C',''],['B','A','C','50°'],['B','C','A','70°']],dir:{K:[0,1]}})}`,qadamlar:[
      {t:'men',h:'Aldın $∠B$ nı tabamız: úsh múyeshtiń qosındısı $180°$.'},
      {t:'birge',h:'$∠B = 180° - 50° - 70°$',q:{q:'$∠B = $ ? (gradus)',javob:60}},
      {t:'birge',h:'Bissektrisa onı teń ekige bóledi.',q:{q:'$∠ABK = $ ? (gradus)',javob:30,yordam:['$60° : 2$']}},
      {t:'oz',h:'$ABK$ úshmúyeshliginen $∠AKB$ nı tabıń.',q:{q:'$∠AKB = $ ? (gradus)',javob:100,yordam:['$180° - 50° - 30°$']}}]},
    {masala:'«Teń qaptallı úshmúyeshliktiń medianası hár dayım biyiklik te boladı» — durıs pa?',qadamlar:[
      {t:'men',h:'Dıqqat: qaysı tárepke túsirilgen mediana ekeni aytılmaǵan.'},
      {t:'men',h:'Ultanǵa túsirilgen mediana — biyiklik. Biraq <b>qaptal</b> tárepke túsirilgeni — joq.'},
      {t:'oz',h:'Tastıyıqlawdı bahalań: durıs bolsa $1$, nadurıs bolsa $0$ jazıń.',q:{q:'$1$ me yamasa $0$ me?',javob:0,yordam:['Bir qarsı mısal tabılsa — nadurıs.']}}]}
  ],
  xato:[
    {masala:'$BM$ — mediana, $∠ABC = 80°$. $∠ABM$ nı tabıń.',qatorlar:['Mediana teń ekige bóledi','Demek $∠ABM = 80° : 2$','$∠ABM = 40°$'],xatoQator:1,
     yordam:'Mediana neni teń ekige bóledi?',izoh:'Mediana <b>tárepti</b> bóledi, múyeshti emes. Bul maǵlıwmatlar menen $∠ABM$ nı tabıw múmkin emes.'},
    {masala:'Teń qaptallı úshmúyeshlikte $AB = BC$, $∠A = 40°$. $∠B$ nı tabıń.',qatorlar:['$AC$ — ultan','Teń qaptallı → $∠A = ∠B = 40°$','Juwap: $40°$'],xatoQator:1,
     yordam:'Qaysı eki múyesh ultanda jatadı?',izoh:'Ultandaǵı múyeshler — $A$ hám $C$. $∠C = 40°$, $∠B = 180° - 80° = 100°$.'}
  ],
  tekshir:[gTani,gTas,gBiy],
  diag:[gTas],
  mashq:[{d:1,g:gTani},{d:1,g:gMed},{d:1,g:gBis},{d:2,g:gTas},{d:2,g:gBiy},{d:2,g:gPer},{d:3,g:gHb},{d:3,g:gTas}],
  yakuniy:[gTas,gBiy,gTani,gPer,gTas],
  _gen:{gTas,gTani,gMed,gBis,gBiy,gPer,gHb}
});
})();

/* 7-G4 Orta perpendikulyar — 16-soraw */
(function(){
const {R,chizma,burchak}=CHSB;
const rad=g=>g*Math.PI/180,dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
/* AB kesindisi, M — ortası, P — orta perpendikulyardaǵı noqat */
function rasm(h=3.2,o={}){const p={A:[0,0],B:[5,0],M:[2.5,0],P:[2.5,h],Y:[2.5,h+.9],Z:[2.5,-.9]};
  return chizma({p,nol:['Y','Z'],seg:[['A','M',{t:1}],['M','B',{t:1}],['Z','Y',{c:'#2f6bff'}],['P','A',{c:'#e0533d',l:o.a||''}],['P','B',{c:'#e0533d',l:o.b||''}]],mu:[['P','M','B','',{sq:1}],...(o.mu||[])],dir:{P:[1,-.5],M:[.8,.9],A:[-.5,.9],B:[.5,.9]},w:o.w||320,h:230})}
function tenglik(){let a,b,c,e,x,v;do{x=R.int(2,12);a=R.int(2,5);c=a+R.int(1,3);v=R.int(10,50);b=v-a*x;e=v-c*x}while(!b||!e||Math.abs(b)>20||Math.abs(e)>30);
  const t=(k,m)=>`${k}x ${m<0?'-':'+'} ${Math.abs(m)}`;return{x,v,a,b,c,e,L:t(a,b),P:t(c,e)}}
const yech=u=>['$P$ orta perpendikulyarda → $PA = PB$',`$${u.L} = ${u.P}$ ${u.c-u.a>1?`→ $${u.c-u.a}x = ${u.b-u.e}$ `:''}→ $x = ${u.x}$`];
const shart=u=>`$AB$ kesindisiniń orta perpendikulyarında $P$ noqat jatadı. Eger $PA = ${u.L}$, $PB = ${u.P}$ bolsa,`;
const tek=u=>{const x=(u.e-u.b)/(u.a-u.c);return u.c*x+u.e};

function gOddiy(){
  const a=R.int(4,30),k=R.pick([0,1,2]);
  const q=[`$P$ noqat $AB$ nıń orta perpendikulyarında jatadı, $PA = ${a}$ sm. $PB$ nı tabıń.`,`$AB$ nıń orta perpendikulyarı $AB$ nı $M$ noqatta kesedi, $AM = ${a}$ sm. $AB$ nı tabıń.`,`$AB = ${2*a}$ sm. Orta perpendikulyar $AB$ nı $M$ noqatta kesedi. $MB$ nı tabıń.`][k];
  return{id:`oddiy ${k} ${a}`,tur:'son',q:q+rasm(),javob:[a,2*a,a][k],birlik:'sm',
    yordam:['Orta perpendikulyar: kesindini teń ekige bóledi hám onıń hárbir noqatı $A$ hám $B$ dan birdey uzaqlıqta.'],yechim:[[`$PB = PA = ${a}$ sm`,`$AB = 2 * ${a} = ${2*a}$ sm`,`$MB = ${2*a} : 2 = ${a}$ sm`][k]],check(){const p=dist([2.5,3],[0,0])/dist([2.5,3],[5,0]);return k===1?a*5/2.5:k===2?2*a*2.5/5:a*p}};
}
function gX(){const u=tenglik();return{id:`x ${u.L}=${u.P}`,tur:'son',q:`${shart(u)} $x$ ti tabıń.${rasm()}`,javob:u.x,yordam:['Orta perpendikulyardaǵı noqat kesindiniń ushlarınan teń uzaqlıqta: $PA = PB$.',`$${u.L} = ${u.P}$`],yechim:yech(u),check(){return(u.e-u.b)/(u.a-u.c)}}}
function gPB(){const u=tenglik();return{id:`pb ${u.L}=${u.P}`,tur:'son',q:`${shart(u)} $PB$ nıń uzınlıǵın (sm) tabıń.${rasm()}`,javob:u.v,birlik:'sm',
  yordam:[`$PA = PB$: $${u.L} = ${u.P}$`,`$x = ${u.x}$. Biraq $PB$ soralıp tur — ornına qoyıń!`],yechim:[...yech(u),`$PB = ${u.c} * ${u.x} ${u.e<0?'-':'+'} ${Math.abs(u.e)} = ${u.v}$ sm`],check:()=>tek(u)}}
function gChsb(){const u=tenglik(),o=[u.v];for(const w of R.shuffle([u.v-1,u.v+1,u.v+3,u.v-2]).concat([u.v+5]))if(o.length<4&&!o.includes(w)&&w>0)o.push(w);if(!o.includes(u.x)&&R.pick([true,false]))o[3]=u.x;const s=R.shuffle(o);
  return{id:`ulgi ${u.L}=${u.P}`,tur:'tanla',q:`${shart(u)} $PB$ nıń uzınlıǵın tabıń.`,variantlar:s.map(v=>`$${v}$ sm`),javob:s.indexOf(u.v),yordam:['$PA = PB$. $x$ ti tapqannan keyin $PB$ ǵa qoyıń.'],
    yechim:[...yech(u),`$PB = ${u.c} * ${u.x} ${u.e<0?'-':'+'} ${Math.abs(u.e)} = ${u.v}$ sm`],check(){return s.indexOf(Math.round(tek(u)))}}}
/* ABC, AB nıń orta perpendikulyarı BC nı D da kesedi */
function uch(al,be){const A=[0,0],B=[6,0],a=rad(al),b=rad(be),y=6/(1/Math.tan(a)+1/Math.tan(b)),C=[y/Math.tan(a),y],D=[3,3*Math.tan(b)];return{A,B,C,D,M:[3,0]}}
const uchRasm=(p,mu=[],l={})=>chizma({p:{...p,Y:[3,p.D[1]+.8],Z:[3,-.7]},nol:['Y','Z'],seg:[['A','M',{t:1}],['M','B',{t:1}],['A','C',{l:l.ac}],['B','C',{l:l.bc}],['Z','Y',{c:'#2f6bff'}],['A','D',{c:'#e0533d'}]],mu:[['D','M','B','',{sq:1}],...mu],dir:{D:[.9,-.6],M:[.8,.9],A:[-.5,.9],B:[.5,.9],C:[-.3,-1]},w:340,h:240});
function gPer(){
  const ac=R.int(5,14),bc=ac+R.int(1,8),p=uch(72,42),k=R.pick([0,1]);
  return{id:`per ${k} ${ac},${bc}`,tur:'son',q:`$ABC$ úshmúyeshliginde $AB$ nıń orta perpendikulyarı $BC$ nı $D$ noqatta kesedi. ${k?`$AC = ${ac}$ sm, $ADC$ úshmúyeshliginiń perimetri $${ac+bc}$ sm. $BC$ nı`:`$AC = ${ac}$ sm, $BC = ${bc}$ sm. $ADC$ úshmúyeshliginiń perimetrin`} tabıń.${uchRasm(p)}`,javob:k?bc:ac+bc,birlik:'sm',
    yordam:['$D$ orta perpendikulyarda: $DA = DB$.','$P = AD + DC + AC = BD + DC + AC = BC + AC$'],yechim:['$AD = BD$ → $AD + DC = BD + DC = BC$',k?`$BC = ${ac+bc} - ${ac} = ${bc}$ sm`:`$P = BC + AC = ${bc} + ${ac} = ${ac+bc}$ sm`],
    check(){const r=(dist(p.A,p.D)+dist(p.D,p.C))/dist(p.B,p.C);return k?(ac+bc-ac)/r:bc*r+ac}};
}
function gBur(){
  let A,B;do{B=R.int(22,44);A=R.int(B+12,85)}while(A+B>140||A+B<80);const p=uch(A,B),k=R.pick([0,1]);
  return{id:`bur ${k} ${A},${B}`,tur:'son',q:`$AB$ nıń orta perpendikulyarı $BC$ nı $D$ noqatta kesedi. ${k?`$∠B = ${B}°$. $∠ADC$`:`$∠BAC = ${A}°$, $∠B = ${B}°$. $∠CAD$`} nı tabıń.${uchRasm(p,[['A','B','C',B+'°'],k?['A','D','C','?',{c:'#e0533d'}]:['C','A','D','?',{c:'#e0533d'}]])}`,javob:k?2*B:A-B,birlik:'°',
    yordam:[`$DA = DB$ → $△ADB$ teń qaptallı: $∠DAB = ∠B = ${B}°$.`,k?'$∠ADC$ — $ADB$ úshmúyeshliginiń sırtqı múyeshi.':'$∠CAD = ∠BAC - ∠DAB$'],
    yechim:[`$DA = DB$ → $∠DAB = ${B}°$`,k?`$∠ADC = ${B}° + ${B}° = ${2*B}°$`:`$∠CAD = ${A}° - ${B}° = ${A-B}°$`],check(){return k?burchak(p.A,p.D,p.C):burchak(p.C,p.A,p.D)}};
}
function gTobe(){
  const a=R.int(30,75),h=2.5*Math.tan(rad(a)),k=R.pick([0,1]);
  return{id:`tobe ${k} ${a}`,tur:'son',q:`$P$ noqat $AB$ nıń orta perpendikulyarında jatadı. ${k?`$∠PAB = ${a}°$. $∠APB$`:`$∠APB = ${180-2*a}°$. $∠PBA$`} nı tabıń.${rasm(Math.min(h,5))}`,javob:k?180-2*a:a,birlik:'°',
    yordam:['$PA = PB$ → $△PAB$ teń qaptallı, $∠A = ∠B$.'],yechim:k?[`$∠PBA = ${a}°$`,`$∠APB = 180° - 2 * ${a}° = ${180-2*a}°$`]:[`$∠PBA = (180° - ${180-2*a}°) : 2 = ${a}°$`],check(){const P=[2.5,h];return k?burchak([0,0],P,[5,0]):burchak(P,[5,0],[0,0])}};
}

CHSB.modul({
  id:'7-G4',sinf:'7',nom:'Orta perpendikulyar',savol:[16],darslik:'Geometriya 14 (orta perpendikulyar)',
  maqsad:'Orta perpendikulyardıń qásiyetin qollanıwdı úyrenemiz: ondaǵı qálegen noqat kesindiniń ushlarınan teń uzaqlıqta, yaǵnıy $PA = PB$.',
  oldingi:['Teń qaptallı úshmúyeshliktiń ultanındaǵı múyeshler teń','Teńleme sheshiw: $3x + 5 = 5x - 7$'],
  tushuntir:[
    {s:'Orta perpendikulyar degen ne?',h:`<div class="bx"></div>
      <p class="k" data-k="1">Kesindiniń <b>ortasınan</b> ótedi: $AM = MB$.</p>
      <p class="k" data-k="2">Kesindige <b>perpendikulyar</b>: $90°$.</p>
      <div class="k rule" data-k="2">Eki shárt te orınlanıwı kerek: orta hám perpendikulyar.</div>`,n:2,
      on(k,c){c.querySelector('.bx').innerHTML=chizma({p:{A:[0,0],B:[5,0],M:[2.5,0],Y:[2.5,3],Z:[2.5,-1.4]},nol:['Y','Z'],seg:[['A','M',{t:k>=1?1:0}],['M','B',{t:k>=1?1:0}],['Z','Y',{c:'#2f6bff',w:3}]],mu:k>=2?[['Y','M','B','',{sq:1}]]:[],dir:{M:[.8,.9],A:[-.5,.9],B:[.5,.9]}})}},
    {s:'Qásiyeti: $PA = PB$',h:`<div class="bx"></div>
      <p class="k" data-k="1">$AM = MB$, $PM$ — ulıwma, $∠PMA = ∠PMB = 90°$.</p>
      <p class="k" data-k="2">1-belgi boyınsha $△PMA = △PMB$ → $PA = PB$.</p>
      <p class="k" data-k="3">$P$ joqarı-tómen jıljısa da, teńlik saqlanadı!</p>
      <div class="k rule" data-k="3">Orta perpendikulyardaǵı qálegen noqat kesindiniń ushlarınan teń uzaqlıqta.</div>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=rasm(k>=3?1.6:3.4)}},
    {s:'Teńleme dúzemiz',h:`<p class="big">$PA = 3x + 5$, $PB = 5x - 7$</p>
      <p class="k" data-k="1">$PA = PB$ → $3x + 5 = 5x - 7$.</p>
      <p class="k" data-k="2">$12 = 2x$ → $x = 6$.</p>
      <p class="k" data-k="3">$PB = 5 * 6 - 7 = 23$ sm. Tekseriw: $PA = 3 * 6 + 5 = 23$ ✓</p>
      <div class="k rule" data-k="3">⚠ $x = 6$ — bul juwap emes! $PB$ soralǵan.</div>`,n:3},
    {s:'Úshmúyeshlik ishinde',h:`<div class="bx"></div>
      <p class="k" data-k="1">$D$ noqat $AB$ nıń orta perpendikulyarında → $DA = DB$.</p>
      <p class="k" data-k="2">$△ADB$ teń qaptallı → $∠DAB = ∠B$.</p>
      <p class="k" data-k="3">$ADC$ perimetri: $AD + DC + AC = BC + AC$.</p>
      <div class="k rule" data-k="3">$AD$ nı $BD$ ǵa almastırıń — $BC$ tárepi «jıynaladı».</div>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=uchRasm(uch(72,42),k>=2?[['A','B','C',''],['B','A','D','']]:[])}}
  ],
  misol:[
    {masala:`$P$ noqat $AB$ nıń orta perpendikulyarında. $PA = 4x - 3$, $PB = 2x + 9$. $PA$ nı tabıń.${rasm()}`,qadamlar:[
      {t:'men',h:'Qásiyet: $PA = PB$ → $4x - 3 = 2x + 9$.'},
      {t:'birge',h:'$2x = 9 + 3$',q:{q:'$x = $ ?',javob:6,yordam:['$12 : 2$']}},
      {t:'oz',h:'Endi $PA$ nı tabıń.',q:{q:'$PA = $ ?',javob:21,yordam:['$4 * 6 - 3$']}},
      {t:'oz',h:'Tekseriw: $PB$ da sonday shıǵa ma?',q:{q:'$2 * 6 + 9 = $ ?',javob:21}}]},
    {masala:'$ABC$ da $AB$ nıń orta perpendikulyarı $BC$ nı $D$ da kesedi. $AC = 7$ sm, $BC = 12$ sm. $ADC$ nıń perimetri?',qadamlar:[
      {t:'men',h:'$DA = DB$, sonlıqtan $AD + DC = BD + DC$.'},
      {t:'birge',h:'$BD + DC$ — bul qaysı tárep? Onıń uzınlıǵı:',q:{q:'$BD + DC = $ ? (sm)',javob:12,yordam:['Bul $BC$ tárepi.']}},
      {t:'oz',h:'Perimetrdi tabıń.',q:{q:'$P = $ ? (sm)',javob:19,yordam:['$12 + 7$']}}]}
  ],
  xato:[
    {masala:'$P$ orta perpendikulyarda: $PA = 2x + 6$, $PB = 4x - 8$. $PB$ nı tabıń.',qatorlar:['$2x + 6 = 4x - 8$','$14 = 2x$, $x = 7$','Juwap: $PB = 7$'],xatoQator:2,
     yordam:'$7$ — bul $x$ pe, $PB$ me?',izoh:'$PB = 4 * 7 - 8 = 20$. Tekseriw: $PA = 2 * 7 + 6 = 20$ ✓'},
    {masala:'$AB$ nıń orta perpendikulyarı $BC$ nı $D$ da kesedi, $∠B = 35°$. $∠ADC$ nı tabıń.',qatorlar:['$DC = DB$','$∠DAB = ∠B = 35°$','$∠ADC = 35° + 35° = 70°$'],xatoQator:0,
     yordam:'Orta perpendikulyar qaysı kesindige júrgizilgen?',izoh:'$AB$ nıń orta perpendikulyarı → $DA = DB$ ($DC$ emes). Qalǵan qatarlar durıs.'}
  ],
  tekshir:[gOddiy,gPB,gBur],
  diag:[gChsb],
  mashq:[{d:1,g:gOddiy},{d:1,g:gX},{d:2,g:gPB},{d:2,g:gTobe},{d:3,g:gPer},{d:3,g:gBur}],
  yakuniy:[gPB,gPer,gBur,gTobe,gChsb],
  _gen:{gOddiy,gX,gPB,gChsb,gPer,gBur,gTobe}
});
})();

/* 6-M5 Qısqaratuǵın kóbeyme — 3-soraw */
(function(){
const {R,gcd}=CHSB;
const F=(a,b)=>`{${a}/${b}}`,qis=(p,q)=>{const g=gcd(p,q);return[p/g,q/g]};
const kas=(p,q)=>q===1?String(p):F(p,q);
const teng=(P,Q)=>{const[p,q]=qis(P,Q);return F(P,Q)+(q===Q?'':` = ${kas(p,q)}`)};
const zan=(a,b,h)=>{const t=i=>F(...h(i));return b-a<=3?Array.from({length:b-a+1},(_,i)=>t(a+i)).join(' * '):`${t(a)} * ${t(a+1)} * ${t(a+2)} * … * ${t(b)}`};
const mul=(a,b,h)=>{let v=1;for(let i=a;i<=b;i++){const[p,q]=h(i);v*=p/q}return v};

function gIkki(){
  let a,b,c,d;do{a=R.int(2,9);b=R.int(2,9);c=b*R.int(1,3);d=a*R.int(1,4)}while(gcd(a,b)>1||gcd(c,d)>1);
  return{id:`ikki ${a}/${b}*${c}/${d}`,tur:'son',q:`Aldın qısqartıń, keyin kóbeytiń: $${F(a,b)} * ${F(c,d)}$`,javob:a*c/(b*d),
    yordam:['Bir bólshektiń alımın ekinshisiniń bólimi menen qısqartıw múmkin.',`$${a}$ hám $${d}$ sanları $${a}$ ge, $${c}$ hám $${b}$ sanları $${b}$ ge qısqaradı.`],
    yechim:[`Qısqartqannan keyin: $${teng(c/b,d/a)}$`],check(){const[p,q]=qis(a*c,b*d);return p/q}};
}
function gQisqa(){
  const a=R.int(2,7),b=a+R.int(2,3),up=R.pick([true,false]),h=up?i=>[i+1,i]:i=>[i,i+1],P=up?b+1:a,Q=up?a:b+1;
  return{id:`qisqa ${zan(a,b,h).replace(/[{}]/g,'')}`,tur:'son',q:`Esaplań: $${zan(a,b,h)}$`,javob:P/Q,
    yordam:['Kóbeytip shıqpań! Qońsı bólsheklerdegi birdey sanlardı sızıp taslań.',`Alımda $${P}$, bólimde $${Q}$ qaladı.`],
    yechim:['Ortadaǵı sanlardıń bári qısqaradı',`$${teng(P,Q)}$`],check(){return mul(a,b,h)}};
}
function gUzin(){
  const a=R.int(2,6),b=R.int(20,400),up=R.pick([true,true,false]),h=up?i=>[i+1,i]:i=>[i,i+1],P=up?b+1:a,Q=up?a:b+1;
  return{id:`uzin ${h(a).join('/')}…${h(b).join('/')}`,tur:'son',q:`Esaplań: $${zan(a,b,h)}$`,javob:P/Q,
    yordam:['Hár bir san qońsı bólshek penen qısqaradı. Qaysı eki san jalǵız qaladı?',up?`Birinshi bólim $${a}$ hám aqırǵı alım $${b+1}$ qaladı.`:`Birinshi alım $${a}$ hám aqırǵı bólim $${b+1}$ qaladı.`],
    yechim:['Ortadaǵı sanlardıń bári qısqaradı',`Qaladı: $${teng(P,Q)}$`],check(){return mul(a,b,h)}};
}
function gQos(){
  const a=R.int(2,6),b=R.int(15,120),pl=R.pick([true,false]),h=pl?i=>[i+1,i]:i=>[i-1,i],s=pl?'+':'-',P=pl?b+1:a-1,Q=pl?a:b;
  const t=i=>`(1 ${s} ${F(1,i)})`;
  return{id:`qosh 1${s}1/${a}…1${s}1/${b}`,tur:'son',q:`Esaplań: $${t(a)} * ${t(a+1)} * ${t(a+2)} * … * ${t(b)}$`,javob:P/Q,
    yordam:[`Aldın hár qawsırmanı esaplań: $1 ${s} ${F(1,a)} = ${F(...h(a))}$, $1 ${s} ${F(1,a+1)} = ${F(...h(a+1))}$.`,`Endi shınjır: $${zan(a,b,h)}$`],
    yechim:[`$${zan(a,b,h)}$`,`Qaladı: $${teng(P,Q)}$`],check(){return mul(a,b,h)}};
}
function gIkkiden(){
  const a=R.pick([3,5,7]),n=R.int(8,50),b=a+2*n,h=i=>[a+2*i+2,a+2*i];
  return{id:`ikkiden ${a}…${b}`,tur:'son',q:`Esaplań: $${F(a+2,a)} * ${F(a+4,a+2)} * ${F(a+6,a+4)} * … * ${F(b,b-2)}$`,javob:b/a,
    yordam:['Sanlar $2$ den artıp baradı, biraq qısqarıw tártibi sol-sol.',`Alımda $${b}$, bólimde $${a}$ qaladı.`],yechim:['Ortadaǵı sanlardıń bári qısqaradı',`Qaladı: $${teng(b,a)}$`],check(){return mul(0,n-1,h)}};
}
const ab=()=>{const a=R.pick([2,2,3,4,5,6]),b=R.int(50,900),h=i=>[i+1,i],[p,q]=qis(b+1,a);
  return{a,b,p,q,qt:`$a$ hám $b$ natural sanlar ushın $${zan(a,b,h)} = {a/b}$ qısqarmaytuǵın bólshek bolsa, $a + b$ nıń mánisin tabıń.`,
    yordam:[`Shınjır qısqarǵannan keyin $${F(b+1,a)}$ qaladı. Onı da qısqartıwǵa bola ma?`,`$a = ${p}$, $b = ${q}$`],
    yechim:[`Kóbeyme: $${F(b+1,a)}${q===a?'':' = '+F(p,q)}$`,`$a = ${p}$, $b = ${q}$${q===1?' (pútin sannıń bólimi $1$!)':''}`,`$a + b = ${p+q}$`],
    tek(){let P=1,Q=1;for(let i=a;i<=b;i++){P*=i+1;Q*=i;const g=gcd(P,Q);P/=g;Q/=g}return P+Q}}};
function gAB(){const u=ab();return{id:`ab ${u.a}…${u.b+1}`,tur:'son',q:u.qt,javob:u.p+u.q,yordam:u.yordam,yechim:u.yechim,check:u.tek}}
function gChsb(){
  const u=ab(),d=u.p+u.q,o=[d];for(const w of [u.p,d-2,d+1,d+3])if(!o.includes(w)&&o.length<4)o.push(w);const s=R.shuffle(o);
  return{id:`ulgi ${u.a}…${u.b+1}`,tur:'tanla',q:u.qt,variantlar:s.map(v=>`$${v}$`),javob:s.indexOf(d),yordam:u.yordam,yechim:u.yechim,check(){return s.indexOf(u.tek())}};
}

CHSB.modul({
  id:'6-M5',sinf:'6',nom:'Qısqaratuǵın kóbeyme',savol:[3],darslik:'3.4',
  maqsad:'Uzın bólshekler kóbeymesin bir qatarda esaplawdı úyrenemiz: ortadaǵı sanlar qısqaradı, tek <b>shettegi ekewi</b> qaladı.',
  oldingi:['Bólsheklerdi kóbeytiw: alımdı alımǵa, bólimdi bólimge','Bólshekti qısqartıw'],
  tushuntir:[
    {s:'Aldın qısqartamız, keyin kóbeytemiz',h:`<p class="big">$ {3/2} * {4/3} * {5/4} = ?$</p>
      <p class="k" data-k="1">Birinshi bólshektiń alımı $3$ — ekinshiniń bólimi $3$: <b>qısqaradı</b>.</p>
      <p class="k" data-k="2">Ekinshiniń alımı $4$ — úshinshiniń bólimi $4$: <b>qısqaradı</b>.</p>
      <p class="k" data-k="3">Alımda $5$, bólimde $2$ qaldı: $ {5/2}$.</p>
      <div class="k rule" data-k="3">Shınjırda hár san qońsısı menen qısqaradı. Tek birinshi hám aqırǵı bólshekten birewden san qaladı.</div>`,n:3},
    {s:'Uzın shınjır',h:`<p class="big">$ {3/2} * {4/3} * {5/4} * … * {700/699}$</p>
      <p class="k" data-k="1">$3$, $4$, $5$, …, $699$ — bári qısqaradı.</p>
      <p class="k" data-k="2">Qaladı: birinshi <b>bólim</b> $2$ hám aqırǵı <b>alım</b> $700$.</p>
      <p class="k" data-k="3">$ {700/2} = 350 = {350/1}$</p>
      <p class="k" data-k="4">$a = 350$, $b = 1$ → $a + b = 351$.</p>
      <div class="k rule" data-k="4">⚠ Pútin sannıń bólimi — $1$. Onı qosıwdı umıtpań! Juwap $350$ emes, $351$.</div>`,n:4},
    {s:'Qawsırmalı túri',h:`<p class="big">$(1 - {1/2}) * (1 - {1/3}) * … * (1 - {1/50})$</p>
      <p class="k" data-k="1">Hár qawsırmanı esaplaymız: $ {1/2} * {2/3} * {3/4} * … * {49/50}$.</p>
      <p class="k" data-k="2">Endi birinshi <b>alım</b> $1$ hám aqırǵı <b>bólim</b> $50$ qaladı.</p>
      <p class="k" data-k="3">Juwap: $ {1/50}$.</p>
      <div class="k rule" data-k="3">Qaysı san qalatuǵının yadlamań — basındaǵı eki-úsh bólshekti jazıp, sızıp kóriń.</div>`,n:3}
  ],
  misol:[
    {masala:'$a$ hám $b$ natural sanlar, ${5/4} * {6/5} * {7/6} * … * {100/99} = {a/b}$ — qısqarmaytuǵın bólshek. $a + b$ nı tabıń.',qadamlar:[
      {t:'men',h:'$5$, $6$, …, $99$ sanları qısqaradı.'},
      {t:'birge',h:'Alımda qaysı san qaladı?',q:{q:'Alım = ?',javob:100,yordam:['Aqırǵı bólshektiń alımı.']}},
      {t:'birge',h:'Bólimde qaysı san qaladı?',q:{q:'Bólim = ?',javob:4,yordam:['Birinshi bólshektiń bólimi.']}},
      {t:'oz',h:'${100/4}$ ti qısqartıń, $a + b$ nı tabıń.',q:{q:'$a + b = $ ?',javob:26,yordam:['$100 : 4 = 25 = {25/1}$, $b = 1$.']}}]},
    {masala:'Esaplań: $(1 + {1/3}) * (1 + {1/4}) * … * (1 + {1/20})$',qadamlar:[
      {t:'men',h:'$1 + {1/3} = {4/3}$, $1 + {1/4} = {5/4}$, …, $1 + {1/20} = {21/20}$.'},
      {t:'birge',h:'Alımda qalatuǵın san:',q:{q:'Alım = ?',javob:21,yordam:['Aqırǵı bólshek: ${21/20}$.']}},
      {t:'oz',h:'Bólimde $3$ qaladı. Nátiyje:',q:{q:'Kóbeyme = ?',javob:7,yordam:['$21 : 3$']}}]}
  ],
  xato:[
    {masala:'${3/2} * {4/3} * … * {60/59} = {a/b}$. $a + b = ?$',qatorlar:['Qaladı: ${60/2}$','${60/2} = 30$','$a = 30$, demek $a + b = 30$'],xatoQator:2,
     yordam:'$30$ dıń bólimi neshe?',izoh:'$30 = {30/1}$, $b = 1$ → $a + b = 31$.'},
    {masala:'Esaplań: ${2/3} * {3/4} * {4/5} * … * {19/20}$',qatorlar:['$3$, $4$, …, $19$ sanları qısqaradı','Birinshi bólim $3$ hám aqırǵı alım $19$ qaladı','Juwap: ${19/3}$'],xatoQator:1,
     yordam:'$3$ qısqarıp ketken joq pa?',izoh:'Birinshi <b>alım</b> $2$ hám aqırǵı <b>bólim</b> $20$ qaladı: ${2/20} = {1/10}$.'}
  ],
  tekshir:[gIkki,gQisqa,gAB],
  diag:[gChsb],
  mashq:[{d:1,g:gIkki},{d:1,g:gQisqa},{d:2,g:gUzin},{d:2,g:gQos},{d:3,g:gAB},{d:3,g:gIkkiden}],
  yakuniy:[gUzin,gQos,gAB,gIkkiden,gQisqa],
  _gen:{gIkki,gQisqa,gUzin,gQos,gIkkiden,gAB,gChsb}
});
})();

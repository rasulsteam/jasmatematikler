/* 6-M4 Onlıq bólshekler menen ámeller — 7-soraw */
(function(){
const {R,num:N}=CHSB;
const r9=v=>+v.toFixed(9),F=(a,b)=>`{${a}/${b}}`;
const neg=v=>v<0?`(${N(v)})`:N(v);
const xana=b=>(String(b).split('.')[1]||'').length;
/* a:b = t, b — onlıq */
function bolme(){const k=R.pick([1,2,3]);let b;do{b=r9((R.pick([true,false])?R.int(2,9):R.pick([12,15,16,24,25,32,36,37,144]))/10**k)}while(Number.isInteger(b));
  const t=R.pick([R.int(2,40),r9(R.int(11,60)/10)]);return{a:r9(b*t),b,t}}

function gBol(){
  const {a,b,t}=bolme(),k=xana(b),A=r9(a*10**k),B=r9(b*10**k);
  return{id:`bol ${a}:${b}`,tur:'son',q:`Esaplań: $${N(a)} : ${N(b)}$`,javob:t,
    yordam:[`Bóliwshini pútin san etiń: eki sanda da útirdi $${k}$ xana ońǵa jıljıtıń.`,`$${N(a)} : ${N(b)} = ${N(A)} : ${N(B)}$`],
    yechim:[`Útirdi $${k}$ xana ońǵa: $${N(A)} : ${N(B)}$`,`$= ${N(t)}$`],check(){return Math.round(a*1e6)/Math.round(b*1e6)}};
}
function gKob(){
  const a=r9(R.int(2,99)/R.pick([10,100])),b=r9(R.int(2,12)/R.pick([10,100])),s=R.pick([1,-1]),x=r9(a*s),v=r9(x*b),c=xana(a)+xana(b);
  return{id:`kob ${x}*${b}`,tur:'son',q:`Esaplań: $${N(x)} * ${N(b)}$`,javob:v,
    yordam:[`Útirlerdi umıtıp, pútin sanlardı kóbeytiń. Keyin útirden keyin $${c}$ cifr ajıratıń.`,s<0?'Belgileri hár túrli → kóbeyme teris.':'Cifr jetpese, aldına nol qoyıń.'],
    yechim:[`$${N(x)} * ${N(b)} = ${N(v)}$`],check(){return Math.round(a*100)*Math.round(b*100)*s/1e4}};
}
function gQos(){
  let a,b;do{a=r9(R.int(-99,99)/10);b=r9(R.int(-999,999)/100)}while(!a||!b||a>0&&b>0||Number.isInteger(r9(b*10)));
  const v=r9(a+b);
  return{id:`qos ${a}+${b}`,tur:'son',q:`Esaplań: $${N(a)} + ${neg(b)}$`,javob:v,
    yordam:[a*b>0?'Belgileri birdey: modullerin qosıń, belgini saqlań.':'Belgileri hár túrli: úlken modulden kishisin alıń, úlkeniniń belgisin qoyıń.','Útirdiń astına útir jazıń; jetpegen orınǵa nol qoyıń.'],
    yechim:[`$${N(a)} + ${neg(b)} = ${N(v)}$`],check(){return(Math.round(a*100)+Math.round(b*100))/100}};
}
function gTartip(){
  const {a,b,t}=bolme(),c=r9(R.int(2,9)/10),d=R.int(2,9),v=r9(t-c*d),cd=N(r9(c*d));
  return{id:`tartip ${a}:${b}-${c}*${d}`,tur:'son',q:`Esaplań: $${N(a)} : ${N(b)} - ${N(c)} * ${d}$`,javob:v,
    yordam:['Aldın bóliw hám kóbeytiw, keyin alıw.',`$${N(a)} : ${N(b)} = ${N(t)}$, $${N(c)} * ${d} = ${cd}$`],
    yechim:[`$${N(a)} : ${N(b)} = ${N(t)}$`,`$${N(c)} * ${d} = ${cd}$`,`$${N(t)} - ${cd} = ${N(v)}$`],check(){return a/b-c*d}};
}
function uch(){
  const x=bolme(),y=bolme(),z=bolme(),v=r9(x.t+y.t-z.t);
  return{x,y,z,v,q:`Esaplań: $${F(N(x.a),N(x.b))} + ${F(N(y.a),N(y.b))} - ${F(N(z.a),N(z.b))}$`,id:`uch ${x.a}/${x.b} + ${y.a}/${y.b} - ${z.a}/${z.b}`,
    yordam:['Bólshek sızıǵı — bóliw. Hár bólshekti óz aldına esaplań.',`$${N(x.a)} : ${N(x.b)} = ${N(x.t)}$, $${N(y.a)} : ${N(y.b)} = ${N(y.t)}$`],
    yechim:[...[x,y,z].map(w=>`$${N(w.a)} : ${N(w.b)} = ${N(w.t)}$`),`$${N(x.t)} + ${N(y.t)} - ${N(z.t)} = ${N(v)}$`],
    tek:()=>x.a/x.b+y.a/y.b-z.a/z.b};
}
function gUch(){const u=uch();return{id:u.id,tur:'son',q:u.q,javob:u.v,yordam:u.yordam,yechim:u.yechim,check:u.tek}}
function gChsb(){
  const u=uch(),o=[u.v];for(const w of [r9(-u.v),r9(u.v+2*u.z.t),r9(u.x.t*10+u.y.t-u.z.t),r9(u.v+10),r9(u.v-1)])if(o.length<4&&!o.some(z=>Math.abs(z-w)<1e-9))o.push(w);
  const s=R.shuffle(o);
  return{id:'ulgi '+u.id,tur:'tanla',q:u.q,variantlar:s.map(v=>`$${N(v)}$`),javob:s.indexOf(u.v),yordam:u.yordam,yechim:u.yechim,check(){const v=u.tek();return s.findIndex(z=>Math.abs(z-v)<1e-7)}};
}

CHSB.modul({
  id:'6-M4',sinf:'6',nom:'Onlıq bólshekler menen ámeller',savol:[7],darslik:'3.8–3.9',
  maqsad:'Onlıq bólshekke bóliwdi (útirdi jıljıtıw), ámeller tártibin hám teris nátiyjeni qátesiz esaplawdı úyrenemiz.',
  oldingi:['Pútin sanlardı bóliw','Oń hám teris sanlardı qosıw hám alıw'],
  tushuntir:[
    {s:'Útirdi ekewinde de birdey jıljıtamız',h:`<p class="big">$0,048 : 0,03 = ?$</p>
      <p class="k" data-k="1">Bóliwshi $0,03$ — pútin san etemiz: útirdi <b>2 xana</b> ońǵa → $3$.</p>
      <p class="k" data-k="2">Bóliniwshide de 2 xana ońǵa: $0,048$ → $4,8$.</p>
      <p class="k" data-k="3">$4,8 : 3 = 1,6$.</p>
      <div class="k rule" data-k="3">Bóliniwshini de, bóliwshini de birdey sanǵa kóbeytsek, tiyindi <b>ózgermeydi</b>.</div>`,n:3},
    {s:'Cifr jetpese — nol qoyamız',h:`<p class="big">$0,74 : 0,037 = ?$</p>
      <p class="k" data-k="1">$0,037$ → útirdi <b>3 xana</b> ońǵa → $37$.</p>
      <p class="k" data-k="2">$0,74$ → 3 xana ońǵa: cifr jetpeydi, nol qosamız → $740$.</p>
      <p class="k" data-k="3">$740 : 37 = 20$.</p>
      <p class="k" data-k="4">⚠ Eń kóp qáte: $74 : 37 = 2$ dep jazıw.</p>`,n:4},
    {s:'Tártip hám belgi',h:`<p class="big">$1,6 + 20 - 30 = ?$</p>
      <p class="k" data-k="1">Bólshek sızıǵı — bóliw. Aldın hámme bólshekti esaplaymız.</p>
      <p class="k" data-k="2">Keyin shepten ońǵa: $1,6 + 20 = 21,6$.</p>
      <p class="k" data-k="3">$21,6 - 30 = -(30 - 21,6) = -8,4$.</p>
      <div class="k rule" data-k="3">Kishi sannan úlken san alınsa — nátiyje <b>teris</b>.</div>`,n:3}
  ],
  misol:[
    {masala:'Esaplań: ${0,096/0,04} + {0,52/0,013} - {7,2/0,144}$',qadamlar:[
      {t:'men',h:'$0,096 : 0,04 = 9,6 : 4 = 2,4$ (útir 2 xana jıljıdı).'},
      {t:'birge',h:'$0,52 : 0,013$: útirdi 3 xana jıljıtamız.',q:{q:'$520 : 13 = $ ?',javob:40,yordam:['$13 * 4 = 52$']}},
      {t:'birge',h:'$7,2 : 0,144$: bul jerde de 3 xana.',q:{q:'$7200 : 144 = $ ?',javob:50,yordam:['$144 * 5 = 720$']}},
      {t:'oz',h:'Endi $2,4 + 40 - 50$.',q:{q:'Juwap = ?',javob:-7.6,yordam:['$42,4 - 50$: nátiyje teris.']}}]},
    {masala:'Esaplań: $3,6 : 0,9 - 0,7 * 8$',qadamlar:[
      {t:'men',h:'Aldın bóliw hám kóbeytiw, keyin alıw.'},
      {t:'birge',h:'Bóliw:',q:{q:'$36 : 9 = $ ?',javob:4}},
      {t:'birge',h:'Kóbeytiw:',q:{q:'$0,7 * 8 = $ ?',javob:5.6}},
      {t:'oz',h:'Alıw:',q:{q:'$4 - 5,6 = $ ?',javob:-1.6}}]}
  ],
  xato:[
    {masala:'Esaplań: $0,84 : 0,021$',qatorlar:['Bóliwshide útirdi $3$ xana jıljıtamız: $21$','Bóliniwshide: $0,84$ → $84$','$84 : 21 = 4$'],xatoQator:1,
     yordam:'Bóliniwshide útir neshe xanaǵa jıljıdı?',izoh:'Bóliniwshide de $3$ xana: $840$. $840 : 21 = 40$.'},
    {masala:'Esaplań: $2,5 + 10 - 18$',qatorlar:['$2,5 + 10 = 12,5$','$12,5 - 18 = 5,5$','Juwap: $5,5$'],xatoQator:1,
     yordam:'$12,5$ úlken be, $18$ be?',izoh:'$12,5$ sanı $18$ den kishi, nátiyje teris: $-5,5$.'}
  ],
  tekshir:[gBol,gTartip,gUch],
  diag:[gChsb],
  mashq:[{d:1,g:gBol},{d:1,g:gKob},{d:2,g:gQos},{d:2,g:gTartip},{d:3,g:gUch},{d:3,g:gChsb}],
  yakuniy:[gBol,gTartip,gUch,gKob],
  _gen:{gBol,gKob,gQos,gTartip,gUch,gChsb}
});
})();

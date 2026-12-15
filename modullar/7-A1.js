/* 7-A1 Kvadratlar ayırması menen esaplaw — CHSB-2, 1- hám 5-sorawlar (BSB: 82%) */
(function(){
const {R,num}=CHSB;
const r2=v=>+v.toFixed(8);

function gAyr(){
  const S=R.pick([50,60,80,100,120,150,200]),d=R.int(2,30),a=(S+d)/2,b=(S-d)/2;
  if(!Number.isInteger(a))return gAyr();
  return{id:`ayr ${a},${b}`,tur:'son',q:`Qolaylı usıl menen esaplań: $${a}^2 - ${b}^2$`,javob:a*a-b*b,
    yordam:['Hár birin kvadratqa kótermeń! $a^2 - b^2 = (a - b)(a + b)$.',`$(${a} - ${b})(${a} + ${b}) = ${d} * ${S}$`],
    yechim:[`$${a}^2 - ${b}^2 = (${a} - ${b})(${a} + ${b})$`,`$= ${d} * ${S} = ${num(d*S)}$`],
    check(){return a**2-b**2}};
}
function gYaqin(){
  const N=R.pick([20,30,40,50,60,70,80,90,100,1000]),k=R.int(1,9);
  return{id:`yaqin ${N},${k}`,tur:'son',q:`Qolaylı usıl menen esaplań: $${N+k} * ${N-k}$`,javob:N*N-k*k,
    yordam:[`$${N+k} = ${N} + ${k}$, $${N-k} = ${N} - ${k}$.`,`$(${N} + ${k})(${N} - ${k}) = ${N}^2 - ${k}^2$`],
    yechim:[`$(${N} + ${k})(${N} - ${k}) = ${N}^2 - ${k}^2$`,`$= ${num(N*N)} - ${k*k} = ${num(N*N-k*k)}$`],
    check(){return (N+k)*(N-k)}};
}
function gJuft(){
  /* úsh jup: a_i^2 - b_i^2, hár juptıń qosındısı yamasa ayırması «dóńgelek» */
  const P=[];
  while(P.length<3){const S=R.pick([100,110,120,130,140,145,150,160]),d=R.int(1,25);
    const a=(S+d)/2,b=(S-d)/2;if(!Number.isInteger(a)||b<20)continue;
    if(P.some(p=>p[0]===a||p[1]===b||p[0]===b||p[1]===a))continue;P.push([a,b])}
  const pl=R.shuffle(P.map(p=>p[0])),mi=R.shuffle(P.map(p=>p[1]));
  const s=pl.map(v=>v+'^2').join(' + ')+' - '+mi.map(v=>v+'^2').join(' - ');
  const ans=P.reduce((t,[a,b])=>t+(a-b)*(a+b),0);
  return{id:'juft '+s,tur:'son',q:`Ańlatpanıń mánisin esaplań: $${s}$`,javob:ans,
    yordam:['Kvadratlardı jupqa bóliń: qosındısı yamasa ayırması «dóńgelek» san bolatuǵın jup izleń.',`Juplar: ${P.map(([a,b])=>`$${a}^2 - ${b}^2$`).join(', ')}`],
    yechim:[...P.map(([a,b])=>`$${a}^2 - ${b}^2 = ${a-b} * ${a+b} = ${num((a-b)*(a+b))}$`),`Qosındı: $${num(ans)}$`],
    check(){return pl.reduce((t,v)=>t+v*v,0)-mi.reduce((t,v)=>t+v*v,0)}};
}
function gKasr(){
  const S=R.int(2,9),a=R.int(Math.ceil(S*50)+1,S*100-1)/100,b=r2(S-a),v=R.int(1,2);
  const A=num(a),B=num(b),B2=num(r2(2*b));
  const den=v===1?`(${A} + ${B})^2 - ${A} * ${B2}`:`(${A} - ${B})^2 + ${A} * ${B2}`;
  const ans=r2((a-b)*S);
  return{id:`kasr ${A},${B},${v}`,tur:'son',q:`Esaplań: $\{${A}^4 - ${B}^4/${den}\}$`,javob:ans,
    yordam:[`Bólim: $${B2} = 2 * ${B}$. Demek bólim $= ${A}^2 ${v===1?'+ 2 * '+A+' * '+B+' + ':'- 2 * '+A+' * '+B+' + '}${B}^2 ${v===1?'-':'+'} 2 * ${A} * ${B} = ${A}^2 + ${B}^2$.`,`Alım: $a^4 - b^4 = (a^2 - b^2)(a^2 + b^2)$ — $(a^2 + b^2)$ qısqaradı.`],
    yechim:[`Bólim $= ${A}^2 + ${B}^2$`,`$\{(${A}^2 - ${B}^2)(${A}^2 + ${B}^2)/${A}^2 + ${B}^2\} = ${A}^2 - ${B}^2$`,`$= (${A} - ${B})(${A} + ${B}) = ${num(r2(a-b))} * ${S} = ${num(ans)}$`],
    check(){const d=v===1?(a+b)**2-a*2*b:(a-b)**2+a*2*b;return (a**4-b**4)/d}};
}
function gChsb(){
  const b=R.pick([gJuft,gKasr])(),a=b.javob;
  const dlt=Number.isInteger(a)?[120,-120,240,-240]:[0.44,-0.4,0.6,-0.16];
  let o=[a,...R.shuffle(dlt).slice(0,3).map(d=>r2(a+d))];o=R.shuffle(o);const bc=b.check;
  return Object.assign({},b,{id:'chsb '+b.id,tur:'tanla',variantlar:o.map(v=>'$'+num(v)+'$'),javob:o.indexOf(a),check(){const v=bc();return o.findIndex(x=>Math.abs(x-v)<1e-6)}});
}

CHSB.modul({
  id:'7-A1',sinf:'7',nom:'Kvadratlar ayırması menen esaplaw',savol:[1,5],darslik:'Algebra 3.2, 3.5',
  maqsad:'Úlken sanlardı kvadratqa kótermey-aq esaplawdı úyrenemiz: $a^2 - b^2 = (a - b)(a + b)$. CHSB 1-sorawı: altı kvadrattı jupqa bólip esaplaw; 5-sorawı: $2,71^4 - 1,29^4$ — formula eki ret qollanıladı.',
  oldingi:['Dáreje hám onıń qásiyetleri','Qısqa kóbeytiw formulaları'],
  tushuntir:[
    {s:'Formula: $a^2 - b^2 = (a - b)(a + b)$',h:`<p class="big">$67^2 - 33^2 = ?$</p>
      <p class="k" data-k="1">Kvadratqa kóterip esaplaw — uzaq: $4489 - 1089$.</p>
      <p class="k" data-k="2">Formula menen: $(67 - 33)(67 + 33) = $<span class="blk lit">$34 * 100$</span>$ = 3400$.</p>
      <p class="k" data-k="3">$51 * 49 = (50 + 1)(50 - 1) = 2500 - 1 = 2499$ — keri baǵıtta da isleydi!</p>
      <div class="k rule" data-k="3">Kvadratlar ayırmasın kórseńiz — <b>ayırma × qosındı</b>. Kóbinese olardıń biri «dóńgelek» san boladı.</div>`,n:3},
    {s:'Altı kvadrat — úsh jup',h:`<p class="big">$75^2 + 61^2 + 82^2 - 70^2 - 49^2 - 63^2$</p>
      <p class="k" data-k="1">Jupqa bólemiz — qosındısı yamasa ayırması qolaylı bolatuǵın:</p>
      <p class="k" data-k="2"><span class="blk lit">$75^2 - 70^2$</span>$ = 5 * 145 = 725$; &nbsp; <span class="blk lit">$82^2 - 63^2$</span>$ = 19 * 145 = 2755$</p>
      <p class="k" data-k="3"><span class="blk lit">$61^2 - 49^2$</span>$ = 12 * 110 = 1320$</p>
      <p class="k" data-k="4">$725 + 2755 + 1320 = 4800$</p>
      <div class="k rule" data-k="4">Jup tańlaw: hár «+» kvadrattı bir «−» kvadrat penen. Qosındısı $100$, $110$, $145$ … sıyaqlı bolsa — durıs jup.</div>`,n:4},
    {s:'Tórtinshi dárejeler',h:`<p class="big">$\{2,71^4 - 1,29^4/(2,71 + 1,29)^2 - 2,71 * 2,58\}$</p>
      <p class="k" data-k="1">Bólim: $2,58 = 2 * 1,29$ → $a^2 + 2ab + b^2 - 2ab = a^2 + b^2$.</p>
      <p class="k" data-k="2">Alım: $a^4 - b^4 = (a^2 - b^2)(a^2 + b^2)$ — bul da kvadratlar ayırması!</p>
      <p class="k" data-k="3">Qısqartamız: $a^2 - b^2 = (a - b)(a + b) = 1,42 * 4 = 5,68$.</p>
      <div class="k rule" data-k="3">$a^4 - b^4 = (a^2 - b^2)(a^2 + b^2) = (a - b)(a + b)(a^2 + b^2)$</div>`,n:3}
  ],
  misol:[
    {masala:'$58^2 - 42^2$ ni esaplań.',qadamlar:[
      {t:'men',h:'Formula: $58^2 - 42^2 = (58 - 42)(58 + 42)$.'},
      {t:'birge',h:'Ayırma hám qosındı:',q:{q:'$58 - 42 = $ ?',javob:16}},
      {t:'birge',h:'',q:{q:'$58 + 42 = $ ?',javob:100}},
      {t:'oz',h:'Kóbeytiń.',q:{q:'$58^2 - 42^2 = $ ?',javob:1600}}]},
    {masala:'$\{3,6^4 - 1,4^4/(3,6 + 1,4)^2 - 3,6 * 2,8\}$',qadamlar:[
      {t:'men',h:'$2,8 = 2 * 1,4$, sonlıqtan bólim $= 3,6^2 + 1,4^2$.'},
      {t:'birge',h:'Qısqartıwdan soń: $3,6^2 - 1,4^2 = (3,6 - 1,4)(3,6 + 1,4)$.',q:{q:'$3,6 - 1,4 = $ ?',javob:2.2}},
      {t:'oz',h:'$3,6 + 1,4 = 5$.',q:{q:'Juwap = ?',javob:11,yordam:['$2,2 * 5$']}}]}
  ],
  xato:[
    {masala:'$53^2 - 47^2$ ni esaplań.',qatorlar:['$53^2 - 47^2 = (53 - 47)^2$','$= 6^2 = 36$'],xatoQator:0,
     yordam:'Kvadratlar ayırması ayırmanıń kvadratına teń be?',izoh:'$a^2 - b^2 ≠ (a - b)^2$. Durısı: $(53 - 47)(53 + 47) = 6 * 100 = 600$.'},
    {masala:'$\{a^4 - b^4/a^2 + b^2\}$ ni ápiwayılastırıń.',qatorlar:['$a^4 - b^4 = (a^2 - b^2)(a^2 + b^2)$','Qısqartsaq: $a^2 + b^2$'],xatoQator:1,
     yordam:'Qaysı kóbeytiwshi qısqaradı?',izoh:'Bólimdegi $a^2 + b^2$ qısqaradı, alımda $a^2 - b^2$ qaladı.'},
    {masala:'$41 * 39$ ti esaplań.',qatorlar:['$41 * 39 = (40 + 1)(40 - 1)$','$= 40^2 + 1^2$','$= 1601$'],xatoQator:1,
     yordam:'$(a + b)(a - b)$ = ?',izoh:'$(a + b)(a - b) = a^2 - b^2$. Durısı: $1600 - 1 = 1599$.'}
  ],
  tekshir:[gAyr,gYaqin,gKasr],
  diag:[gChsb],
  mashq:[{d:1,g:gAyr},{d:1,g:gYaqin},{d:2,g:gJuft},{d:3,g:gKasr},{d:3,g:gChsb}],
  yakuniy:[gAyr,gYaqin,gJuft,gKasr],
  _gen:{gAyr,gYaqin,gJuft,gKasr,gChsb}
});
})();

/* 6-M12 Sızıqlı teńleme — CHSB-2, 19-, 22-, 23-sorawlar */
(function(){
const {R,num,gcd}=CHSB;
const r2=v=>+v.toFixed(8);
const sg=(v)=>v<0?` - ${num(Math.abs(v))}`:` + ${num(v)}`;
const lcm=(a,b)=>a*b/gcd(a,b);
function ex(terms){
  let s='';
  terms.filter(t=>t[0]!==0).forEach(([c,v],i)=>{
    const a=Math.abs(c),s2=c<0?'-':'+';
    const body=v?(a===1?v:num(a)+v):num(a);
    s+=i===0?(c<0?'-':'')+body:` ${s2} ${body}`;
  });
  return s||'0';
}
function gOddiy(){
  let a,c;do{a=R.nz(-9,9);c=R.nz(-9,9)}while(a===c);
  const x=R.nz(-9,9),b=R.nz(-15,15),d=(a-c)*x+b;
  const L=ex([[a,'x'],[b,'']]),Rr=ex([[c,'x'],[d,'']]);
  return{id:`odd ${L}=${Rr}`,tur:'son',q:`Teńlemeni sheshiń: $${L} = ${Rr}$`,javob:x,
    yordam:['$x$ lı aǵzalardı shepke, sanlardı ońǵa ótkeriń (ótkende belgi ózgeredi).',`$${a}x - (${c})x = ${d} - (${b})$`],
    yechim:[`$${a-c}x = ${d-b}$`,`$x = ${x}$`],check(){return (d-b)/(a-c)}};
}
function gQavs(){
  const x=R.nz(-9,9),a=R.int(2,6),b=R.nz(-9,9),c=R.int(2,5),d=R.nz(-9,9);
  if(a===c)return gQavs();
  const rhs=a*(x+b)-c*(x+d);
  const L=`${a}(${ex([[1,'x'],[b,'']])}) - ${c}(${ex([[1,'x'],[d,'']])})`;
  return{id:'qv '+L+rhs,tur:'son',q:`Teńlemeni sheshiń: $${L} = ${rhs}$`,javob:x,
    yordam:['Aldın qawsırmalardı ashıń (ekinshisiniń aldında «−»!).',`$${ex([[a,'x'],[a*b,'']])} ${ex([[-c,'x'],[-c*d,'']]).replace(/^-/,'- ')} = ${rhs}$`],
    yechim:[`$${ex([[a-c,'x'],[a*b-c*d,'']])} = ${rhs}$`,`$${a-c}x = ${rhs-(a*b-c*d)}$ → $x = ${x}$`],check(){return (rhs-a*b+c*d)/(a-c)}};
}
function gOnli(){
  let a,c,e,b,d,x;
  do{a=R.int(11,59)/10;c=R.int(11,59)/10;e=R.int(2,4);b=R.int(2,9);d=R.int(1,5);x=R.nz(-6,30)}while(Math.abs(c*e-a)<0.05);
  const f=r2(a*(b-x)-c*(d-e*x));
  const L=`${num(a)}(${b} - x) - ${num(c)}(${d} - ${e}x)`;
  return{id:'onli '+L+f,tur:'son',q:`Teńlemeni sheshiń: $${L} = ${num(f)}$`,javob:x,
    yordam:['Qawsırmalardı ashıń. Ekinshi qawsırmanıń aldında «−»: $-'+num(c)+' * (-'+e+'x) = +'+num(r2(c*e))+'x$.',`$${num(r2(a*b))} - ${num(a)}x - ${num(r2(c*d))} + ${num(r2(c*e))}x = ${num(f)}$`],
    yechim:[`$${num(r2(c*e-a))}x + ${num(r2(a*b-c*d))} = ${num(f)}$`.replace('+ -','- '),`$${num(r2(c*e-a))}x = ${num(r2(f-a*b+c*d))}$`,`$x = ${x}$`],
    check(){return (f-a*b+c*d)/(c*e-a)}};
}
function gKasr(){
  const D=[2,3,4,6];let d1,d2;do{d1=R.pick(D);d2=R.pick(D)}while(d1===d2);
  let a1,a2,y,b1,b2;do{a1=R.nz(-6,6);a2=R.nz(-6,6);y=R.nz(-9,9);b1=R.nz(-9,9);b2=R.nz(-9,9)}while(a1*d2===a2*d1);
  const L=lcm(d1,d2),V=(a1*y+b1)/d1-(a2*y+b2)/d2,N=Math.round(V*L),g=gcd(Math.abs(N)||L,L);
  const rhs=N===0?'0':(L/g===1?String(N/g):`${N<0?'-':''}{${Math.abs(N)/g}/${L/g}}`);
  const n1=ex([[a1,'y'],[b1,'']]),n2=ex([[a2,'y'],[b2,'']]);
  return{id:`kasr ${n1}/${d1}-${n2}/${d2}=${rhs}`,tur:'son',q:`Teńlemeni sheshiń: ${'$'}{${n1}/${d1}} - {${n2}/${d2}} = ${rhs}${'$'}`,javob:y,
    yordam:[`Eki tárepin ulıwma bólim $${L}$ ge kóbeytiń.`,`$${L/d1}(${n1}) - ${L/d2}(${n2}) = ${N}$ — endi qawsırmalardı ashıń.`],
    yechim:[`$${L/d1}(${n1}) - ${L/d2}(${n2}) = ${N}$`,`$${ex([[a1*L/d1-a2*L/d2,'y'],[b1*L/d1-b2*L/d2,'']])} = ${N}$`,`$y = ${y}$`],
    check(){const A=a1/d1-a2/d2,B=b1/d1-b2/d2;return (N/L-B)/A}};
}
function gParam(){
  let k0,a,b,c,d,e,f;
  do{k0=R.nz(-4,4);a=R.int(2,6);e=R.int(1,5);b=R.int(1,6);c=R.int(1,4);d=R.int(1,4);f=(e*k0-a*k0+c*d)/e}while(a===e||!Number.isInteger(f));
  const g=a*b+c*k0;
  const kf=f===0?'k':`k ${f<0?'+':'-'} ${Math.abs(f)}`;
  const s=`${a}(kx - ${b}) - ${c}(${d===1?'':d}x + k) = ${e===1?'':e}(${kf})x ${g<0?'+':'-'} ${Math.abs(g)}`;
  return{id:'param '+s,tur:'son',q:`$k$ nıń qanday mánisinde teńleme sheksiz kóp sheshimge iye boladı?<br>$${s}$`,javob:k0,
    yordam:['Sheksiz kóp sheshim: $x$ tıń koefficientleri teń <b>hám</b> azat aǵzalar teń bolıwı kerek.',`Shep tárep: $(${a}k - ${c*d})x - ${a*b} - ${c}k$. Oń tárep: $${e}(${kf})x ${g<0?'+':'-'} ${Math.abs(g)}$.`],
    yechim:[`Azat aǵzalar: $-${a*b} - ${c}k = ${num(-g)}$ → $k = ${k0}$`,`Tekseriw ($x$ koefficienti): $${a} * (${k0}) - ${c*d} = ${a*k0-c*d}$, $${e}(${k0} ${f<0?'+':'-'} ${Math.abs(f)}) = ${e*(k0-f)}$ ✓`],
    check(){/* (a-e)k = c*d - e*f */return (c*d-e*f)/(a-e)}};
}
function gChsb(){
  const b=R.pick([gOnli,gKasr,gParam])(),a=b.javob;
  let o=[a,-a,a+1,a-2,a+2].filter((v,i,s)=>s.indexOf(v)===i).slice(0,4);o=R.shuffle(o);const bc=b.check;
  return Object.assign({},b,{id:'chsb '+b.id,tur:'tanla',variantlar:o.map(v=>'$'+num(v)+'$'),javob:o.indexOf(a),check(){const v=bc();return o.findIndex(x=>Math.abs(x-v)<1e-6)}});
}

CHSB.modul({
  id:'6-M12',sinf:'6',nom:'Sızıqlı teńleme',savol:[19,22,23],darslik:'5.1–5.4',
  maqsad:'Sızıqlı teńlemeni hár qanday túrde sheshiwdi úyrenemiz: qawsırma, ondıq bólshek, ápiwayı bólshek. Hám teńleme qashan <b>sheksiz kóp</b> yamasa <b>hesh</b> sheshimge iye bolmaytuǵının.',
  oldingi:['Qawsırmanı ashıw (6-M8)','Ondıq bólshekler menen ámeller'],
  tushuntir:[
    {s:'Tórt qádem',h:`<p class="big">$3(x - 2) - 2(x + 1) = 4$</p>
      <p class="k" data-k="1">1) Bólimnen qutılıw (bar bolsa). 2) Qawsırmanı ashıw: $3x - 6 - 2x - 2 = 4$.</p>
      <p class="k" data-k="2">3) Uqsas aǵzalar: $x - 8 = 4$.</p>
      <p class="k" data-k="3">4) $x$ tı ajıratıw: $x = 12$.</p>
      <div class="k rule" data-k="3">Bólim → qawsırma → jıynaw → ajıratıw. Sońında tekseriw: $3 * 10 - 2 * 13 = 4$ ✓</div>`,n:3},
    {s:'Ondıq bólshekler',h:`<p class="big">$3,2(5 - x) - 4,8(2 - 3x) = 1,92$</p>
      <p class="k" data-k="1">Ashamız: $16 - 3,2x - 9,6 + 14,4x = 1,92$ (dıqqat: $-4,8 * (-3x) = +14,4x$).</p>
      <p class="k" data-k="2">$11,2x + 6,4 = 1,92$ → $11,2x = -4,48$.</p>
      <p class="k" data-k="3">$x = -4,48 : 11,2 = -0,4$.</p>
      <div class="k rule" data-k="3">Bóliwde útirdi jıljıtıń: $-4,48 : 11,2 = -44,8 : 112 = -0,4$.</div>`,n:3},
    {s:'Bólshekli teńleme',h:`<p class="big">${'$'}{3 + 5y/6} - {y - 7/4} = {3/4} + {y/3}${'$'}</p>
      <p class="k" data-k="1">Ulıwma bólim: $12$. Hár aǵzanı $12$ ge kóbeytemiz.</p>
      <p class="k" data-k="2">$2(3 + 5y) - 3(y - 7) = 9 + 4y$ — qawsırma <b>shárt</b>!</p>
      <p class="k" data-k="3">$6 + 10y - 3y + 21 = 9 + 4y$ → $3y = -18$ → $y = -6$.</p>
      <div class="k rule" data-k="3">Alımda bir neshe aǵza bolsa, onı qawsırmaǵa alıń — «−» belgisi hámmesine tásir etedi.</div>`,n:3},
    {s:'Sheksiz kóp sheshim',h:`<p class="big">$ax + b = cx + d$</p>
      <p class="k" data-k="1">$(a - c)x = d - b$. Eger $a = c$ hám $b = d$ → $0 * x = 0$ → <b>sheksiz kóp</b> sheshim.</p>
      <p class="k" data-k="2">Eger $a = c$, biraq $b ≠ d$ → $0 * x = $ san → sheshim <b>joq</b>.</p>
      <p class="k" data-k="3">$4(kx - 3) - 2(2x + k) = 2(k - 1)x - 14$: azat aǵzalar $-12 - 2k = -14$ → $k = 1$; $x$: $4k - 4 = 2k - 2$ → $k = 1$ ✓</p>
      <div class="k rule" data-k="3">Sheksiz kóp sheshim: <b>eki</b> shárt te orınlanıwı kerek (koefficientler hám azat aǵzalar).</div>`,n:3}
  ],
  misol:[
    {masala:'$2,5(4 - x) - 1,5(2 - 3x) = 9$',qadamlar:[
      {t:'men',h:'Ashamız: $10 - 2,5x - 3 + 4,5x = 9$.'},
      {t:'birge',h:'Uqsas aǵzalar: $2x + 7 = 9$.',q:{q:'$2x = $ ?',javob:2}},
      {t:'oz',h:'',q:{q:'$x = $ ?',javob:1}}]},
    {masala:'${y + 1/2} - {y - 2/3} = 2$',qadamlar:[
      {t:'men',h:'Ulıwma bólim $6$: $3(y + 1) - 2(y - 2) = 12$.'},
      {t:'birge',h:'Ashıń: $3y + 3 - 2y + 4 = 12$.',q:{q:'$y + ? = 12$',javob:7}},
      {t:'oz',h:'',q:{q:'$y = $ ?',javob:5}}]}
  ],
  xato:[
    {masala:'$3(x - 2) - 2(x - 4) = 5$',qatorlar:['$3x - 6 - 2x - 8 = 5$','$x - 14 = 5$','$x = 19$'],xatoQator:0,
     yordam:'$-2 * (-4) = ?$',izoh:'$-2 * (-4) = +8$. Durısı: $3x - 6 - 2x + 8 = 5$ → $x + 2 = 5$ → $x = 3$.'},
    {masala:'${y - 1/2} - {y + 3/4} = 1$',qatorlar:['Ulıwma bólim $4$: $2(y - 1) - y + 3 = 4$','$y + 1 = 4$','$y = 3$'],xatoQator:0,
     yordam:'Ekinshi bólshektiń alımı qawsırmaǵa alındı ma?',izoh:'$-(y + 3) = -y - 3$. Durısı: $2y - 2 - y - 3 = 4$ → $y = 9$.'},
    {masala:'$2x + 3 = 2x + 5$',qatorlar:['$2x - 2x = 5 - 3$','$0 * x = 2$','Sheksiz kóp sheshim'],xatoQator:2,
     yordam:'Qanday $x$ ushın $0 * x = 2$ boladı?',izoh:'Hesh bir $x$ ushın $0 * x = 2$ bolmaydı → sheshim <b>joq</b>.'}
  ],
  tekshir:[gOddiy,gQavs,gKasr],
  diag:[gChsb],
  mashq:[{d:1,g:gOddiy},{d:1,g:gQavs},{d:2,g:gOnli},{d:2,g:gKasr},{d:3,g:gParam},{d:3,g:gChsb}],
  yakuniy:[gQavs,gOnli,gKasr,gParam],
  _gen:{gOddiy,gQavs,gOnli,gKasr,gParam,gChsb}
});
})();

/* 7-A2 Qosındı hám ayırmanıń kvadratı — CHSB-2, 2-, 3-, 4-sorawlar (BSB: 76%) */
(function(){
const {R,num}=CHSB;
function ex(terms){
  let s='';
  terms.filter(t=>t[0]!==0).forEach(([c,v],i)=>{
    const a=Math.abs(c),sg=c<0?'-':'+';
    const body=v?(a===1?v:num(a)+v):num(a);
    s+=i===0?(c<0?'-':'')+body:` ${sg} ${body}`;
  });
  return s||'0';
}
const PTS=[[-2.3,1.7],[0.7,-3.1],[1.9,2.2],[3.1,0.4]];
const eq=(f,g)=>PTS.every(([x,y])=>Math.abs(f(x,y)-g(x,y))<1e-7*Math.max(1,Math.abs(f(x,y))));
const mon=(p,v)=>p===1?v:p+v;
/* (p·u ± q·w)^2 nıń durıs hám qáte ashılıwları */
function variants(p,q,sg,u,w){
  const f=(x,y)=>{const U=u==='x'?x:u==='a'?x:x,W=y;return (p*U+sg*q*W)**2};
  const A=p*p,B=2*p*q*sg,C=q*q;
  const T=(a,b,c)=>ex([[a,u+'^2'],[b,u+w],[c,w+'^2']]);
  const g=(a,b,c)=>(x,y)=>a*x*x+b*x*y+c*y*y;
  return{f,good:[T(A,B,C),g(A,B,C)],bad:[[T(A,0,C),g(A,0,C)],[T(A,B,-C),g(A,B,-C)],[T(A,B,q),g(A,B,q)],[T(A,B/2,C),g(A,B/2,C)],[T(p,B,C),g(p,B,C)],[T(A,-B,C),g(A,-B,C)]],
    L:`(${mon(p,u)} ${sg<0?'-':'+'} ${mon(q,w)})^2`};
}
function gOch(){
  const p=R.int(1,5),q=R.int(1,5),sg=R.pick([1,-1]),[u,w]=R.pick([['x','y'],['a','b'],['m','n']]);
  const V=variants(p,q,sg,u,w);
  const vs=[V.good];for(const b of R.shuffle(V.bad)){if(vs.length>=4)break;if(vs.some(v=>v[0]===b[0])||eq(b[1],V.f))continue;vs.push(b)}
  const o=R.shuffle(vs);
  return{id:'och '+V.L,tur:'tanla',q:`Qawsırmanı ashıń: $${V.L}$`,variantlar:o.map(v=>'$'+v[0]+'$'),javob:o.indexOf(V.good),
    yordam:[`$(a ${sg<0?'-':'+'} b)^2 = a^2 ${sg<0?'-':'+'} 2ab + b^2$, bunda $a = ${mon(p,u)}$, $b = ${mon(q,w)}$.`,`Ortańǵı aǵza: $2 * ${mon(p,u)} * ${mon(q,w)}$; aqırǵısı: $(${mon(q,w)})^2 = ${mon(q*q,w+'^2')}$.`],
    yechim:[`$${V.L} = (${mon(p,u)})^2 ${sg<0?'-':'+'} 2 * ${mon(p,u)} * ${mon(q,w)} + (${mon(q,w)})^2 = ${V.good[0]}$`],
    check(){return o.findIndex(v=>eq(v[1],V.f))}};
}
function gDurys(){
  const mk=()=>{const p=R.int(1,4),q=R.int(1,4),sg=R.pick([1,-1]),[u,w]=R.pick([['x','y'],['a','b']]);
    const V=variants(p,q,sg,u,w),ok=Math.random()<0.5,b=R.pick(V.bad.filter(b=>!eq(b[1],V.f)));
    const r=ok?V.good:b;return{t:`${V.L} = ${r[0]}`,ok,L:V.f,Rf:r[1],good:V.good[0],Ls:V.L}};
  const c1=mk(),c2=mk();
  const opts=[[false,false],[true,true],[false,true],[true,false]];
  const nm=v=>v?'durıs':'nadurıs';
  return{id:'durys '+c1.t+c2.t,tur:'tanla',q:`Teńliklerdiń durıs yamasa nadurıs ekenin anıqlań:<br>1) $${c1.t}$<br>2) $${c2.t}$`,
    variantlar:opts.map(o=>`${nm(o[0])}; ${nm(o[1])}`),javob:opts.findIndex(o=>o[0]===c1.ok&&o[1]===c2.ok),
    yordam:['Hár bir shep tárepti ózińiz ashıń hám oń tárep penen salıstırıń.','Úsh orındı tekseriń: ortańǵı $2ab$ bar ma? belgisi durıs pa? aqırǵı aǵza tolıq kvadratqa kóterilgen be?'],
    yechim:[`1) $${c1.Ls} = ${c1.good}$ → ${nm(c1.ok)}`,`2) $${c2.Ls} = ${c2.good}$ → ${nm(c2.ok)}`],
    check(){const a=eq(c1.L,c1.Rf),b=eq(c2.L,c2.Rf);return opts.findIndex(o=>o[0]===a&&o[1]===b)}};
}
function gQos(){
  const a=R.int(2,9),b=R.int(1,9),v=R.int(1,3);
  let L,P,Q,Rr,f;
  if(v===1){L=`(${a}x + ${b})^2 + (${a}x - ${b})^2`;P=2*a*a;Q=0;Rr=2*b*b;f=x=>(a*x+b)**2+(a*x-b)**2}
  else if(v===2){L=`(${a}x - ${b})(${a}x + ${b}) + (${a}x + ${b})^2`;P=2*a*a;Q=2*a*b;Rr=0;f=x=>(a*x-b)*(a*x+b)+(a*x+b)**2}
  else{L=`(${a}x + ${b})^2 - (${a}x - ${b})^2`;P=0;Q=4*a*b;Rr=0;f=x=>(a*x+b)**2-(a*x-b)**2}
  const ask=R.pick([['P','$x^2$ tıń koefficienti',P],['Q','$x$ tıń koefficienti',Q],['R','azat aǵza',Rr]].filter(t=>v===1?t[0]!=='Q':v===2?t[0]!=='R':t[0]==='Q'));
  return{id:`qos ${L} ${ask[0]}`,tur:'son',q:`Ápiwayılastırıń: $${L}$.<br>Nátiyjede ${ask[1]} neshege teń?`,javob:ask[2],
    yordam:['Hár qawsırmanı formula menen ashıń, keyin uqsas aǵzalardı jıynań.',`$(${a}x + ${b})^2 = ${ex([[a*a,'x^2'],[2*a*b,'x'],[b*b,'']])}$`],
    yechim:[`Nátiyje: $${ex([[P,'x^2'],[Q,'x'],[Rr,'']])}$`],
    check(){const c=f(0),s1=f(1),m1=f(-1);return ask[0]==='P'?(s1+m1)/2-c:ask[0]==='Q'?(s1-m1)/2:c}};
}
function gKv(){
  const k=R.int(1,9),sg=R.pick([1,-1]),r=R.nz(-20,20),c=k*k+r,v=R.pick(['x','y','a']);
  const s=ex([[1,v+'^2'],[2*k*sg,v],[c,'']]);
  return{id:`kv ${s}`,tur:'son',q:`$${s} = (${v} ${sg<0?'-':'+'} ${k})^2 + m$. $m$ di tabıń.`,javob:r,
    yordam:[`$(${v} ${sg<0?'-':'+'} ${k})^2 = ${ex([[1,v+'^2'],[2*k*sg,v],[k*k,'']])}$`,`Azat aǵzalardı salıstırıń: $${c} = ${k*k} + m$`],
    yechim:[`$(${v} ${sg<0?'-':'+'} ${k})^2 = ${ex([[1,v+'^2'],[2*k*sg,v],[k*k,'']])}$`,`$m = ${c} - ${k*k} = ${num(r)}$`],
    check(){const t=1.3;return t*t+2*k*sg*t+c-(t+sg*k)**2}};
}
function gYuz(){
  /* y^2 - 2kxy + (k^2+m^2)... -> (y - kx)^2 + (kx)^2 , kvadrat bólekleri */
  const k=R.int(1,4),X=R.int(1,3),Y=k*X+R.int(1,12),s=ex([[1,'y^2'],[-2*k,'xy'],[2*k*k,'x^2']]),V=Y*Y-2*k*X*Y+2*k*k*X*X;
  return{id:`yuz ${k} ${X} ${Y}`,tur:'son',q:`Tárepi $y$ bolǵan kvadrat tórt bólekke bólingen: I — tárepi $${mon(k,'x')}$ bolǵan kvadrat, IV — tárepi $y - ${mon(k,'x')}$ bolǵan kvadrat, II hám III — tuwrı tórtmúyeshlikler. $${s}$ ańlatpası I hám IV bólimler maydanlarınıń qosındısına teń. Tekseriń: $x = ${X}$, $y = ${Y}$ bolǵanda bul qosındı neshege teń?`,javob:V,
    yordam:[`I: $(${mon(k,'x')})^2 = ${mon(k*k,'x^2')}$; IV: $(y - ${mon(k,'x')})^2 = y^2 - ${2*k}xy + ${mon(k*k,'x^2')}$.`,`Qosındı: $y^2 - ${2*k}xy + ${2*k*k}x^2$. Endi $x = ${X}$, $y = ${Y}$ qoyıń.`],
    yechim:[`I + IV $= ${s}$`,`I: $(${k} * ${X})^2 = ${(k*X)**2}$; IV: $(${Y} - ${k*X})^2 = ${(Y-k*X)**2}$; qosındı $= ${V}$`],
    check(){return (k*X)**2+(Y-k*X)**2}};
}
function gChsb(){return R.pick([gDurys,gOch,gOch])()}

const kvSVG=`<svg viewBox="0 0 220 220" width="220" style="max-width:100%;display:block;margin:8px auto">
 <rect x="10" y="10" width="200" height="200" fill="#fff" stroke="#1a1a2e" stroke-width="3"/>
 <rect x="10" y="10" width="80" height="80" fill="#ffd23f" stroke="#1a1a2e" stroke-width="2"/>
 <rect x="90" y="90" width="120" height="120" fill="#7bd389" stroke="#1a1a2e" stroke-width="2"/>
 <rect x="90" y="10" width="120" height="80" fill="#cfe3ff" stroke="#1a1a2e" stroke-width="2"/>
 <rect x="10" y="90" width="80" height="120" fill="#cfe3ff" stroke="#1a1a2e" stroke-width="2"/>
 <text x="50" y="55" text-anchor="middle" font-size="20" font-weight="700">I</text>
 <text x="150" y="55" text-anchor="middle" font-size="20" font-weight="700">II</text>
 <text x="50" y="155" text-anchor="middle" font-size="20" font-weight="700">III</text>
 <text x="150" y="155" text-anchor="middle" font-size="20" font-weight="700">IV</text>
 <text x="50" y="84" text-anchor="middle" font-size="12">a</text><text x="150" y="205" text-anchor="middle" font-size="12">b</text>
</svg>`;

CHSB.modul({
  id:'7-A2',sinf:'7',nom:'Qosındı hám ayırmanıń kvadratı',savol:[2,3,4],darslik:'Algebra 3.1',
  maqsad:'$(a ± b)^2 = a^2 ± 2ab + b^2$ formulasın qátesiz qollanıwdı úyrenemiz. Úsh tipik qátelik: $2ab$ nı umıtıw, $b^2$ nıń belgisin ózgertiw, koefficientti kvadratqa kótermew. Hám formulanıń «maydan» mánisin kóremiz.',
  oldingi:['Birhaǵzalını kvadratqa kóteriw: $(3x)^2 = 9x^2$','Qawsırmanı ashıw, uqsas aǵzalar'],
  tushuntir:[
    {s:'Formula maydan arqalı',h:`<p class="big">$(a + b)^2 = ?$</p>${kvSVG}
      <p class="k" data-k="1">Tárepi $a + b$ bolǵan kvadrat tórt bólekten turadı: I $= a^2$, IV $= b^2$.</p>
      <p class="k" data-k="2">II hám III — hár biri $ab$. Olar <b>ekew</b> → $2ab$.</p>
      <div class="k rule" data-k="2">$(a + b)^2 = a^2 + 2ab + b^2$ &nbsp;|&nbsp; $(a - b)^2 = a^2 - 2ab + b^2$</div>`,n:2},
    {s:'Úsh tipik qátelik',h:`<p class="big">$(3x - 4y)^2 = ?$</p>
      <p class="k" data-k="1">❌ $9x^2 - 16y^2$ — ortańǵı $2ab$ umıtılǵan.</p>
      <p class="k" data-k="2">❌ $9x^2 - 24xy - 16y^2$ — aqırǵı aǵza hámme waqıt <b>oń</b>: $(-4y)^2 = 16y^2$.</p>
      <p class="k" data-k="3">❌ $(2a + 3b)^2 = 4a^2 + 12ab + 3b^2$ — $3b$ tolıq kvadratqa kóterilmegen: $(3b)^2 = 9b^2$.</p>
      <p class="k" data-k="4">✅ $(3x - 4y)^2 = 9x^2 - 24xy + 16y^2$</p>
      <div class="k rule" data-k="4">Úsh orındı tekseriń: <b>$2ab$ bar ma</b>, <b>belgisi</b>, <b>koefficient kvadratı</b>.</div>`,n:4},
    {s:'Eki kvadrattıń qosındısı hám ayırması',h:`<p class="big">$(8x + 9)^2 + (8x - 9)^2 = ?$</p>
      <p class="k" data-k="1">$64x^2 + 144x + 81 + 64x^2 - 144x + 81$</p>
      <p class="k" data-k="2">$±144x$ qısqaradı → $128x^2 + 162$.</p>
      <p class="k" data-k="3">$(3x - 2)(3x + 2) + (3x + 2)^2 = 9x^2 - 4 + 9x^2 + 12x + 4 = 18x^2 + 12x$.</p>
      <div class="k rule" data-k="3">$(a + b)^2 + (a - b)^2 = 2a^2 + 2b^2$ &nbsp;|&nbsp; $(a + b)^2 - (a - b)^2 = 4ab$</div>`,n:3},
    {s:'Tolıq kvadrattı ajıratıw',h:`<p class="big">$y^2 - 4xy + 8x^2 = ?$</p>
      <p class="k" data-k="1">$y^2 - 4xy + 4x^2 = (y - 2x)^2$ — bul kvadrattıń maydanı (IV bólim).</p>
      <p class="k" data-k="2">Qalǵanı: $8x^2 - 4x^2 = 4x^2 = (2x)^2$ — tárepi $2x$ bolǵan kvadrat (I bólim).</p>
      <p class="k" data-k="3">Demek $y^2 - 4xy + 8x^2 = (2x)^2 + (y - 2x)^2$ — I hám IV bólimler.</p>
      <div class="k rule" data-k="3">$x^2 + 2kx + c = (x + k)^2 + (c - k^2)$</div>`,n:3}
  ],
  misol:[
    {masala:'$(2a - 5b)^2$ ni ashıń.',qadamlar:[
      {t:'men',h:'$a$ ornına $2a$, $b$ ornına $5b$: $(2a)^2 - 2 * 2a * 5b + (5b)^2$.'},
      {t:'birge',h:'Birinshi aǵza:',q:{q:'$(2a)^2$ — $a^2$ tıń koefficienti = ?',javob:4}},
      {t:'birge',h:'Ortańǵı aǵza:',q:{q:'$-2 * 2a * 5b$ — $ab$ nıń koefficienti = ?',javob:-20}},
      {t:'oz',h:'Aqırǵı aǵza:',q:{q:'$(5b)^2$ — $b^2$ tıń koefficienti = ?',javob:25}}]},
    {masala:'$(5x + 1)^2 - (5x - 1)^2$ ni ápiwayılastırıń.',qadamlar:[
      {t:'men',h:'$(25x^2 + 10x + 1) - (25x^2 - 10x + 1)$.'},
      {t:'birge',h:'Qawsırmanı ashıń: $25x^2 + 10x + 1 - 25x^2 + 10x - 1$.',q:{q:'$x$ tıń koefficienti = ?',javob:20}},
      {t:'oz',h:'Formula menen tekseriń: $4ab = 4 * 5x * 1$.',q:{q:'$4 * 5 * 1 = $ ?',javob:20}}]}
  ],
  xato:[
    {masala:'$(x + 6)^2$ ni ashıń.',qatorlar:['$(x + 6)^2 = x^2 + 36$'],xatoQator:0,
     yordam:'Formulada neshe aǵza bar?',izoh:'Ortańǵı aǵza $2 * x * 6 = 12x$ umıtılǵan: $x^2 + 12x + 36$.'},
    {masala:'$(3x - 4y)^2$ ni ashıń.',qatorlar:['$(3x)^2 = 9x^2$','$2 * 3x * 4y = 24xy$','$(3x - 4y)^2 = 9x^2 - 24xy - 16y^2$'],xatoQator:2,
     yordam:'$(-4y)^2$ teris bola ma?',izoh:'Kvadrat hámme waqıt oń: $+16y^2$. Durısı: $9x^2 - 24xy + 16y^2$.'},
    {masala:'$(2a + 3b)^2$ ni ashıń.',qatorlar:['$(2a)^2 = 4a^2$','$2 * 2a * 3b = 12ab$','$(3b)^2 = 3b^2$'],xatoQator:2,
     yordam:'$3b$ nıń hár bir kóbeytiwshisi kvadratqa kóterile me?',izoh:'$(3b)^2 = 9b^2$. Juwap: $4a^2 + 12ab + 9b^2$.'}
  ],
  tekshir:[gOch,gKv,gQos],
  diag:[gChsb],
  mashq:[{d:1,g:gOch},{d:1,g:gKv},{d:2,g:gDurys},{d:2,g:gQos},{d:3,g:gYuz},{d:3,g:gChsb}],
  yakuniy:[gOch,gDurys,gQos,gKv,gYuz],
  _gen:{gOch,gDurys,gQos,gKv,gYuz,gChsb}
});
})();

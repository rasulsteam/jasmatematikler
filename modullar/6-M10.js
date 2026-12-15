/* 6-M10 Bir ózgeriwshini basqası arqalı ańlatıw — CHSB-2, 18-soraw */
(function(){
const {R,num}=CHSB;
const sgn=(v,first)=>v<0?(first?'-':' - ')+Math.abs(v):(first?'':' + ')+v;
const PV=[4.7,7.3,-2.6,11.1];
function pick4(good,bads,orig){
  const ok=f=>PV.every(p=>Math.abs(f(p)-orig(p))<1e-7*Math.max(1,Math.abs(orig(p))));
  const vs=[good];for(const b of R.shuffle(bads)){if(vs.length>=4)break;if(vs.some(v=>v[0]===b[0])||ok(b[1]))continue;vs.push(b)}
  const o=R.shuffle(vs);return{o,javob:o.indexOf(good),check:()=>o.findIndex(v=>ok(v[1]))};
}
function gLin(){
  const b=R.nz(-9,9),c=R.int(2,6)*R.pick([1,-1]),d=R.nz(-9,9),m=d-c*b;
  const P=`p = y${sgn(b)}`,Q=`q = ${c}y${sgn(d)}`;
  const orig=p=>c*(p-b)+d;
  const G=pick4([`${c}p${m?sgn(m):''}`,orig],[[`${c}p${sgn(d+c*b)}`,p=>c*p+d+c*b],[`${c}p${sgn(d)}`,p=>c*p+d],[`${c}p${sgn(-m)}`,p=>c*p-m],[`p${sgn(m)}`,p=>p+m]],orig);
  return{id:'lin '+P+Q,tur:'tanla',q:`Eger $${P}$ hám $${Q}$ bolsa, $q$ dı $p$ arqalı ańlatıń: $q = ?$`,variantlar:G.o.map(v=>'$'+v[0]+'$'),javob:G.javob,
    yordam:[`Birinshi teńlikten $y$ ti tabıń: $y = p${sgn(-b)}$.`,`Onı ekinshige qoyıń: $q = ${c}(p${sgn(-b)})${sgn(d)}$.`],
    yechim:[`$y = p${sgn(-b)}$`,`$q = ${c}(p${sgn(-b)})${sgn(d)} = ${c}p${sgn(-c*b)}${sgn(d)} = ${c}p${m?sgn(m):''}$`],check:G.check};
}
function gKasr(){
  const A=R.int(2,12),B=R.int(1,6),C=R.int(1,9),N=A+B*C;
  const orig=p=>A/(p-B)-C;
  const f=(n,s,den)=>[`{${n} ${s<0?'-':'+'} ${C}p/p ${den<0?'-':'+'} ${Math.abs(den)}}`,p=>(n+s*C*p)/(p+den)];
  const G=pick4(f(N,-1,-B),[f(N,1,-B),f(N,-1,B),f(N,1,B),f(A-B*C,-1,-B),f(A,-1,-B)],orig);
  return{id:`kasr ${A},${B},${C}`,tur:'tanla',q:`Eger $p = {${A} + ${B}y/y}$ hám $q = y - ${C}$ bolsa, $q$ dı $p$ arqalı ańlatıń.`,variantlar:G.o.map(v=>'$'+v[0]+'$'),javob:G.javob,
    yordam:[`$p = {${A}/y} + ${B}$, demek $p - ${B} = {${A}/y}$ hám $y = {${A}/p - ${B}}$.`,`$q = {${A}/p - ${B}} - ${C}$ — ulıwma bólimge keltiriń.`],
    yechim:[`$y = {${A}/p - ${B}}$`,`$q = {${A}/p - ${B}} - ${C} = {${A} - ${C}(p - ${B})/p - ${B}} = {${N} - ${C}p/p - ${B}}$`],check:G.check};
}
function gQiymat(){
  const a=R.int(2,5),b=R.nz(-9,9),y=R.nz(-6,8),c=R.nz(-5,5),d=R.nz(-9,9),p=a*y+b,q=c*y+d;
  return{id:`qiy ${a},${b},${c},${d},${p}`,tur:'son',q:`$p = ${a}y${sgn(b)}$ hám $q = ${c===1?'':c===-1?'-':c}y${sgn(d)}$. Eger $p = ${p}$ bolsa, $q$ neshege teń?`,javob:q,
    yordam:[`Aldın $y$ ti tabıń: $${a}y${sgn(b)} = ${p}$.`,`$y = ${y}$. Endi $q$ ǵa qoyıń.`],
    yechim:[`$${a}y = ${p}${sgn(-b)} = ${a*y}$ → $y = ${y}$`,`$q = ${c} * (${y})${sgn(d)} = ${q}$`],
    check(){const yy=(p-b)/a;return c*yy+d}};
}
function gChsb(){return R.pick([gKasr,gKasr,gLin])()}

CHSB.modul({
  id:'6-M10',sinf:'6',nom:'Bir ózgeriwshini basqası arqalı ańlatıw',savol:[18],darslik:'4.8',
  maqsad:'Eki teńlik berilgende ulıwma ózgeriwshini ($y$) birinshisinen tawıp, ekinshisine qoyıwdı úyrenemiz. CHSB 18: $p = {10 + 3y/y}$, $q = y - 5$ → $q$ dı $p$ arqalı.',
  oldingi:['Sızıqlı teńlemeni sheshiw','Bólsheklerdi ulıwma bólimge keltiriw'],
  tushuntir:[
    {s:'Eki qádem: tap → qoy',h:`<p class="big">$p = y + 3$, $q = 2y - 1$ → $q = ?$ ($p$ arqalı)</p>
      <p class="k" data-k="1">1) Ulıwma ózgeriwshi — <span class="blk lit">$y$</span>. Birinshi teńlikten: $y = p - 3$.</p>
      <p class="k" data-k="2">2) Ekinshige qoyamız: $q = 2(p - 3) - 1 = 2p - 7$.</p>
      <div class="k rule" data-k="2">«$q$ dı $p$ arqalı ańlatıw» = juwapta tek $p$ qalsın, $y$ joǵalsın.</div>`,n:2},
    {s:'Bólshek bolsa',h:`<p class="big">$p = {10 + 3y/y}$, $q = y - 5$</p>
      <p class="k" data-k="1">$p = {10/y} + 3$ → $p - 3 = {10/y}$ → $y = {10/p - 3}$.</p>
      <p class="k" data-k="2">$q = {10/p - 3} - 5 = {10 - 5(p - 3)/p - 3}$.</p>
      <p class="k" data-k="3">$= {10 - 5p + 15/p - 3} = {25 - 5p/p - 3}$.</p>
      <div class="k rule" data-k="3">Tekseriw: $y = 2$ alıń → $p = 8$, $q = -3$. Formula: ${'$'}{25 - 40/8 - 3} = -3$ ✓</div>`,n:3}
  ],
  misol:[
    {masala:'$p = y - 4$, $q = 3y + 2$. $q$ dı $p$ arqalı ańlatıń.',qadamlar:[
      {t:'men',h:'$y = p + 4$.'},
      {t:'birge',h:'$q = 3(p + 4) + 2 = 3p + 12 + 2$.',q:{q:'$q = 3p + ?$',javob:14}},
      {t:'oz',h:'Tekseriń: $y = 1$ → $p = -3$, $q = 5$. Formula boyınsha $3 * (-3) + 14$ = ?',q:{q:'Nátiyje = ?',javob:5}}]},
    {masala:'$p = {6 + 2y/y}$, $q = y - 1$.',qadamlar:[
      {t:'men',h:'$p = {6/y} + 2$ → $y = {6/p - 2}$.'},
      {t:'birge',h:'$q = {6/p - 2} - 1 = {6 - (p - 2)/p - 2} = {? - p/p - 2}$',q:{q:'Alımdaǵı san = ?',javob:8,yordam:['$6 - p + 2$']}},
      {t:'oz',h:'Tekseriń: $y = 3$ → $p = 4$, $q = 2$. ${8 - 4/4 - 2}$ = ?',q:{q:'Nátiyje = ?',javob:2}}]}
  ],
  xato:[
    {masala:'$p = y + 5$, $q = 2y$. $q = ?$',qatorlar:['$y = p + 5$','$q = 2(p + 5) = 2p + 10$'],xatoQator:0,
     yordam:'$y + 5 = p$ bolsa, $y = ?$',izoh:'$y = p - 5$. Durısı: $q = 2p - 10$.'},
    {masala:'$p = {12/y} + 1$, $q = y + 2$.',qatorlar:['$p - 1 = {12/y}$','$y = {12/p - 1}$','$q = {12/p - 1} + 2 = {14/p - 1}$'],xatoQator:2,
     yordam:'$2$ ni bólshekke qosqanda, ol da bólimge kóbeytile me?',izoh:'$2 = {2(p - 1)/p - 1}$. Durısı: ${12 + 2p - 2/p - 1} = {10 + 2p/p - 1}$.'}
  ],
  tekshir:[gLin,gQiymat,gKasr],
  diag:[gChsb],
  mashq:[{d:1,g:gQiymat},{d:1,g:gLin},{d:2,g:gLin},{d:3,g:gKasr}],
  yakuniy:[gLin,gQiymat,gKasr],
  _gen:{gLin,gKasr,gQiymat,gChsb}
});
})();

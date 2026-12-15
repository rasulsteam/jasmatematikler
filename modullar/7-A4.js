/* 7-A4 Kóbeytiwshilerge jiklew — CHSB-2, 7- hám 12-sorawlar (BSB: 20–55%) */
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
const PTS=[-2.3,0.7,1.9,3.1];
const eq=(f,g)=>PTS.every(x=>Math.abs(f(x)-g(x))<1e-7*Math.max(1,Math.abs(f(x))));
/* tańlaw sorawı: durıs + jalǵanlar; check() hár variantti esaplap durısın tabadı */
function tanla(base,orig,good,bads){
  const vs=[good];
  for(const b of R.shuffle(bads)){if(vs.length>=4)break;if(vs.some(v=>v[0]===b[0]))continue;if(eq(b[1],orig))continue;vs.push(b)}
  const o=R.shuffle(vs);
  return Object.assign(base,{tur:'tanla',variantlar:o.map(v=>'$'+v[0]+'$'),javob:o.indexOf(good),
    check(){return o.findIndex(v=>eq(v[1],orig))}});
}
const px=p=>p===1?'x':p+'x';

function gUmumiy(){
  const k=R.int(2,6),m=R.nz(-9,9),orig=x=>k*x*x+k*m*x;
  const s=ex([[k,'x^2'],[k*m,'x']]);
  return tanla({id:`umumiy ${s}`,q:`Kóbeytiwshilerge jikleń: $${s}$`,
    yordam:[`Eki aǵzada da bar kóbeytiwshini tabıń: san bóliminde $${k}$, hárip bóliminde $x$.`,`$${s} = ${k}x * x ${m<0?'-':'+'} ${k}x * ${Math.abs(m)}$`],
    yechim:[`Ulıwma kóbeytiwshi: $${k}x$`,`$${s} = ${k}x(${ex([[1,'x'],[m,'']])})$`]},
    orig,[`${k}x(${ex([[1,'x'],[m,'']])})`,orig],
    [[`${k}(${ex([[1,'x^2'],[m,'']])})`,x=>k*(x*x+m)],[`${k}x(${ex([[1,'x'],[k*m,'']])})`,x=>k*x*(x+k*m)],
     [`x(${ex([[k,'x'],[m,'']])})`,x=>x*(k*x+m)],[`${k}x(${ex([[1,'x'],[-m,'']])})`,x=>k*x*(x-m)]]);
}
function gKv(){
  const p=R.int(1,5),q=R.int(2,9),orig=x=>p*p*x*x-q*q;
  const s=ex([[p*p,'x^2'],[-q*q,'']]),P=px(p);
  return tanla({id:`kv ${s}`,q:`Kóbeytiwshilerge jikleń: $${s}$`,
    yordam:[`Bul kvadratlar ayırması: $${s} = (${P})^2 - ${q}^2$.`,`$a^2 - b^2 = (a - b)(a + b)$`],
    yechim:[`$${s} = (${P})^2 - ${q}^2$`,`$= (${P} - ${q})(${P} + ${q})$`]},
    orig,[`(${P} - ${q})(${P} + ${q})`,orig],
    [[`(${P} - ${q})^2`,x=>(p*x-q)**2],[`(${P} + ${q})^2`,x=>(p*x+q)**2],[`(${P} - ${q*q})(${P} + ${q*q})`,x=>(p*x)**2-q**4],
     [`(${px(p*p)} - ${q})(${px(p*p)} + ${q})`,x=>(p*p*x)**2-q*q]]);
}
function gUch(){
  let m,n;do{m=R.nz(-9,9);n=R.nz(-9,9)}while(m<=n);
  const b=m+n,c=m*n,s=ex([[1,'x^2'],[b,'x'],[c,'']]);
  return{id:`uch ${s}`,tur:'son',
    q:`$${s} = (x + m)(x + n)$ hám $m > n$. $m$ di tabıń.`,javob:m,
    yordam:[`$(x + m)(x + n) = x^2 + (m + n)x + mn$. Demek $m + n = ${num(b)}$, $mn = ${num(c)}$.`,`Kóbeymesi $${num(c)}$ bolǵan eki sandı izleń, qosındısı $${num(b)}$ bolsın.`],
    yechim:[`$m + n = ${num(b)}$, $mn = ${num(c)}$`,`$m = ${num(m)}$, $n = ${num(n)}$`,`$${s} = (${ex([[1,'x'],[m,'']])})(${ex([[1,'x'],[n,'']])})$`],
    check(){const D=Math.sqrt(b*b-4*c);return -((-b-D)/2)}};
}
function gToliq(){
  let s,c,m,B;do{s=R.pick([1,-1]);c=R.int(1,3);m=R.int(1,6);B=2*s*c-m*m}while(Math.abs(B)>40);
  const orig=a=>a**4+B*a*a+c*c,sc=s*c;
  const f=(m1,c1,m2,c2)=>[`(${ex([[1,'a^2'],[m1,'a'],[c1,'']])})(${ex([[1,'a^2'],[m2,'a'],[c2,'']])})`,a=>(a*a+m1*a+c1)*(a*a+m2*a+c2)];
  const S=ex([[1,'a^4'],[B,'a^2'],[c*c,'']]);
  return tanla({id:`toliq ${S}`,q:`Kóbeytiwshilerge jikleń: $${S}$`,
    yordam:[`Tolıq kvadratqa shekem toltırıń: $(a^2 ${sc<0?'-':'+'} ${c})^2 = ${ex([[1,'a^4'],[2*sc,'a^2'],[c*c,'']])}$.`,
      `$${S} = (a^2 ${sc<0?'-':'+'} ${c})^2 - ${m===1?'':m*m}a^2$ — endi kvadratlar ayırması: $(a^2 ${sc<0?'-':'+'} ${c})^2 - (${px(m).replace('x','a')})^2$.`],
    yechim:[`$${S} = (a^2 ${sc<0?'-':'+'} ${c})^2 - (${px(m).replace('x','a')})^2$`,`$= ${f(-m,sc,m,sc)[0]}$`]},
    orig,f(-m,sc,m,sc),
    [f(-m,-sc,m,-sc),f(-m,sc,m,-sc),f(-m,-sc,m,sc),f(m,sc,m,sc),f(-m,sc,-m,sc)]);
}
function gBol(){
  let m,n;do{m=R.int(1,7);n=R.int(1,9)}while(m===n);
  const b=m+n,c=m*n,orig=x=>x+n,P=ex([[1,'x^2'],[b,'x'],[c,'']]),T=R.pick([['dápter','dápterdiń'],['ruchka','ruchkanıń'],['qálem','qálemniń']]);
  return tanla({id:`bol ${P}/${m}`,q:`Dúkánda $x + ${m}$ dana ${T[0]} satıldı hám $${P}$ swm pul tústi. Bir ${T[1]} bahası qansha?`,
    yordam:[`Baha = pul : muǵdar. Alımdı kóbeytiwshilerge jikleń: biri $x + ${m}$ bolıwı kerek.`,`$${P} = (x + ${m})(x + ?)$: $${m} * ? = ${c}$`],
    yechim:[`$${P} = (x + ${m})(x + ${n})$`,`$(x + ${m})(x + ${n}) : (x + ${m}) = x + ${n}$`]},
    orig,[`x + ${n}`,orig],
    [[`x + ${m}`,x=>x+m],[`x + ${b}`,x=>x+b],[`x + ${c}`,x=>x+c],[`x - ${n}`,x=>x-n],[`x + ${n+1}`,x=>x+n+1]]);
}
function gChsb(){return R.pick([gToliq,gToliq,gBol])()}

CHSB.modul({
  id:'7-A4',sinf:'7',nom:'Kóbeytiwshilerge jiklew',savol:[7,12],darslik:'Algebra 2.5, 3.5',
  maqsad:'Kópaǵzalını kóbeymege aylandırıwdı úyrenemiz: ulıwma kóbeytiwshi → formulalar → úsh aǵzalı → <b>tolıq kvadratqa shekem toltırıw</b>. CHSB 7-sorawı: $a^4 - 29a^2 + 4$ — bunı tek usı usıl sheshedi! 12-soraw: bólshekti qısqartıw ushın da jiklew kerek.',
  oldingi:['Qısqa kóbeytiw formulaları: $(a ± b)^2$, $a^2 - b^2$','Qawsırmanı ashıw hám uqsas aǵzalardı jıynaw'],
  tushuntir:[
    {s:'1-qádem: ulıwma kóbeytiwshi',h:`<p class="big">$6x^2 - 15x = ?$</p>
      <p class="k" data-k="1">Sanlar: $6$ hám $15$ tiń ulıwma bóliwshisi — $3$. Háripler: ekewinde de $x$ bar.</p>
      <p class="k" data-k="2">$6x^2 - 15x = $<span class="blk lit">$3x$</span>$ * 2x - $<span class="blk lit">$3x$</span>$ * 5 = 3x(2x - 5)$</p>
      <div class="k rule" data-k="3">Hár dayım <b>birinshi</b> ulıwma kóbeytiwshini izleń. Tekseriw: qawsırmanı ashsańız, dáslepki ańlatpa shıǵıwı kerek.</div>`,n:3},
    {s:'2-qádem: formulalar',h:`<p class="big">$9x^2 - 25 = ?$</p>
      <p class="k" data-k="1">Eki kvadrat hám ortasında «−»: $9x^2 - 25 = (3x)^2 - 5^2$.</p>
      <p class="k" data-k="2">$a^2 - b^2 = (a - b)(a + b)$ → $(3x - 5)(3x + 5)$.</p>
      <p class="k" data-k="3">$x^2 - 10x + 25$: shetkileri kvadrat ($x^2$, $5^2$), ortası $2 * x * 5$ → $(x - 5)^2$.</p>
      <div class="k rule" data-k="3">$a^2 - b^2 = (a - b)(a + b)$<br>$a^2 ± 2ab + b^2 = (a ± b)^2$</div>`,n:3},
    {s:'3-qádem: úsh aǵzalı $x^2 + bx + c$',h:`<p class="big">$x^2 + 5x + 4 = (x + ?)(x + ?)$</p>
      <p class="k" data-k="1">$(x + m)(x + n) = x^2 + (m + n)x + mn$.</p>
      <p class="k" data-k="2">Kerek: kóbeymesi $4$, qosındısı $5$ → $1$ hám $4$.</p>
      <p class="k" data-k="3">$x^2 + 5x + 4 = (x + 1)(x + 4)$. CHSB 12: $(x^2 + 5x + 4) : (x + 1) = x + 4$.</p>
      <div class="k rule" data-k="3">Aldın <b>kóbeymesin</b> ($c$) beretuǵın jupları jazıń, sonnan qosındısı $b$ bolǵanın tańlań.</div>`,n:3},
    {s:'4-qádem: tolıq kvadratqa shekem toltırıw',h:`<p class="big">$a^4 - 29a^2 + 4 = ?$</p>
      <p class="k" data-k="1">Shetkileri kvadrat: $a^4 = (a^2)^2$, $4 = 2^2$. Tolıq kvadrat bolıwı ushın ortası $± 4a^2$ bolıwı kerek edi.</p>
      <p class="k" data-k="2">$-29a^2 = -4a^2 - 25a^2$ → $a^4 - 4a^2 + 4 - 25a^2 = $<span class="blk lit">$(a^2 - 2)^2$</span>$ - (5a)^2$.</p>
      <p class="k" data-k="3">Kvadratlar ayırması: $(a^2 - 2 - 5a)(a^2 - 2 + 5a) = (a^2 - 5a - 2)(a^2 + 5a - 2)$.</p>
      <p class="k" data-k="4">Dál usınday: $a^4 + 4 = (a^2 + 2)^2 - 4a^2 = (a^2 - 2a + 2)(a^2 + 2a + 2)$.</p>
      <div class="k rule" data-k="4">Ortańǵı aǵzanı ekige bóliń: biri tolıq kvadrattı juwmaqlaydı, ekinshisi <b>kvadrat</b> ($(ma)^2$ túrinde) bolıp, ayırma payda etedi. $(a^2 ± c)^2 - (ma)^2$.</div>`,n:4},
    {s:'Variantlardı tekseriw usılı',h:`<p class="big">Variantlardan birin tańlaw kerek bolsa</p>
      <p class="k" data-k="1">$a = 1$ dep qoyıń: $a^4 - 29a^2 + 4 = 1 - 29 + 4 = -24$.</p>
      <p class="k" data-k="2">B) $(1 - 5 - 2)(1 + 5 - 2) = (-6) * 4 = -24$ ✓</p>
      <p class="k" data-k="3">A) $(1 - 5 - 2)(1 + 5 + 2)$ hám t.b. — basqa san shıǵadı ✗</p>
      <div class="k rule" data-k="3">Test sorawında: bir sandı qoyıp, dáslepki ańlatpa menen variantlardı salıstırıń. Bul <b>tekseriw</b>, biraq usıldı da biliw shárt!</div>`,n:3}
  ],
  misol:[
    {masala:'$x^4 + 4$ ti kóbeytiwshilerge jikleń.',qadamlar:[
      {t:'men',h:'$x^4 = (x^2)^2$, $4 = 2^2$. Tolıq kvadrat ushın $4x^2$ jetispeydi: $x^4 + 4 = x^4 + 4x^2 + 4 - 4x^2$.'},
      {t:'birge',h:'$x^4 + 4x^2 + 4 = (x^2 + ?)^2$',q:{q:'Qawsırmadaǵı san = ?',javob:2,yordam:['$(x^2 + 2)^2 = x^4 + 4x^2 + 4$']}},
      {t:'birge',h:'$(x^2 + 2)^2 - 4x^2 = (x^2 + 2)^2 - (kx)^2$.',q:{q:'$k = $ ?',javob:2,yordam:['$4x^2 = (2x)^2$']}},
      {t:'oz',h:'Demek $x^4 + 4 = (x^2 - 2x + 2)(x^2 + 2x + 2)$. Tekseriń: $x = 1$ bolǵanda oń tárep neshege teń?',q:{q:'$(1 - 2 + 2)(1 + 2 + 2) = $ ?',javob:5,yordam:['$1 * 5$. Shep tárep: $1 + 4 = 5$ — sáykes!']}}]},
    {masala:'$a^4 - 11a^2 + 1$ di jikleń.',qadamlar:[
      {t:'men',h:'Shetkileri: $(a^2)^2$ hám $1^2$. Tolıq kvadrat: $(a^2 - 1)^2 = a^4 - 2a^2 + 1$ yamasa $(a^2 + 1)^2 = a^4 + 2a^2 + 1$.'},
      {t:'birge',h:'$-11a^2 = -2a^2 - 9a^2$ — $9a^2$ kvadrat! Demek $(a^2 - 1)^2 - 9a^2$.',q:{q:'$9a^2 = (ka)^2$, $k = $ ?',javob:3}},
      {t:'birge',h:'$(a^2 - 1 - 3a)(a^2 - 1 + 3a)$.',q:{q:'$a = 2$ bolǵanda $a^4 - 11a^2 + 1 = $ ?',javob:-27,yordam:['$16 - 44 + 1$']}},
      {t:'oz',h:'Oń tárepti $a = 2$ de tekseriń: $(4 - 1 - 6)(4 - 1 + 6)$.',q:{q:'$(4 - 1 - 6)(4 - 1 + 6) = $ ?',javob:-27,yordam:['$(-3) * 9$']}}]}
  ],
  xato:[
    {masala:'$4x^2 - 9$ dı jikleń.',qatorlar:['$4x^2 - 9 = (2x)^2 - 3^2$','$= (2x - 3)^2$','Juwap: $(2x - 3)^2$'],xatoQator:1,
     yordam:'Kvadratlar ayırması qanday formula menen jiklenedi?',izoh:'$a^2 - b^2 = (a - b)(a + b)$, al $(a - b)^2$ emes. Durısı: $(2x - 3)(2x + 3)$.'},
    {masala:'$x^2 + 7x + 12$ ni jikleń.',qatorlar:['Kóbeymesi $12$: $2$ hám $6$','$x^2 + 7x + 12 = (x + 2)(x + 6)$','Juwap: $(x + 2)(x + 6)$'],xatoQator:0,
     yordam:'$2 + 6$ neshe? Al bizge qosındı neshe kerek?',izoh:'$2 + 6 = 8 ≠ 7$. Kerek: kóbeymesi $12$, qosındısı $7$ → $3$ hám $4$. Durısı: $(x + 3)(x + 4)$.'},
    {masala:'$a^4 - 29a^2 + 4$ ti jikleń.',qatorlar:['$a^4 - 29a^2 + 4 = (a^2 + 2)^2 - 33a^2$','$33a^2$ — kvadrat emes, demek jiklenbeydi','Juwap: jiklenbeydi'],xatoQator:1,
     yordam:'Tolıq kvadrattıń basqa túrin, $(a^2 - 2)^2$ ni sınap kóriń.',izoh:'$(a^2 - 2)^2 = a^4 - 4a^2 + 4$, onda $-29a^2 = -4a^2 - 25a^2$ hám $25a^2 = (5a)^2$ — kvadrat! Juwap: $(a^2 - 5a - 2)(a^2 + 5a - 2)$.'}
  ],
  tekshir:[gUmumiy,gKv,gUch],
  diag:[gChsb],
  mashq:[{d:1,g:gUmumiy},{d:1,g:gKv},{d:2,g:gUch},{d:2,g:gBol},{d:3,g:gToliq},{d:3,g:gChsb}],
  yakuniy:[gKv,gUch,gBol,gToliq,gToliq],
  _gen:{gUmumiy,gKv,gUch,gToliq,gBol,gChsb}
});
})();

/* 7-A3 Shártli ańlatpanıń mánisi — CHSB-2, 6- hám 8-sorawlar (BSB-3.2: 33%) */
(function(){
const {R,num}=CHSB;
/* aǵzalardan ańlatpa: [[koef,'x^2'],[3,'x'],[-5,'']] -> "x^2 + 3x - 5" */
function ex(terms){
  let s='';
  terms.filter(t=>t[0]!==0).forEach(([c,v],i)=>{
    const a=Math.abs(c),sg=c<0?'-':'+';
    const body=v?(a===1?v:num(a)+v):num(a);
    s+=i===0?(c<0?'-':'')+body:` ${sg} ${body}`;
  });
  return s||'0';
}
const posRoot=(b,c)=>{const D=b*b-4*c;return(-b+Math.sqrt(D))/2}; // z^2+bz+c=0

function gBlok(){
  const k=R.int(2,6),m=R.int(1,9),p=R.int(2,5),sg=R.pick([1,-1]),q=R.nz(-9,9);
  const ans=sg*p*m+q;
  return{id:`blok x2+${k}x=${m}`,tur:'son',
    q:`Eger $x^2 + ${k}x = ${m}$ bolsa, $${ex([[sg*p,'x^2'],[sg*p*k,'x'],[q,'']])}$ ańlatpanıń mánisin tabıń.`,javob:ans,
    yordam:[`$x$ tı tabıwǵa urınbań! $${ex([[sg*p,'x^2'],[sg*p*k,'x']])}$ bóleginen ${sg<0?'−':''}$${p}$ di qawsırmanıń sırtına shıǵarıń.`,`$${ex([[sg*p,'x^2'],[sg*p*k,'x']])} = ${sg<0?'-':''}${p}(x^2 + ${k}x) = ${sg<0?'-':''}${p} * ${m}$`],
    yechim:[`$${ex([[sg*p,'x^2'],[sg*p*k,'x']])} = ${sg<0?'-':''}${p}(x^2 + ${k}x) = ${num(sg*p*m)}$`,`$${num(sg*p*m)} ${q<0?'-':'+'} ${Math.abs(q)} = ${num(ans)}$`],
    check(){const x=posRoot(k,-m);return sg*p*x*x+sg*p*k*x+q}};
}
function gBlok2(){
  const d=R.nz(-5,5),c2=R.nz(-6,6),c3=R.int(-9,9),sq=R.pick([1,2]);
  const ans=sq*d*d+c2*d+c3;
  const sqs=sq===1?'(a - b)^2':'2(a - b)^2';
  return{id:`blok2 a-b=${d}`,tur:'son',
    q:`Eger $a - b = ${num(d)}$ bolsa, $${sqs} ${ex([[0,''],[c2,'a'],[-c2,'b'],[c3,'']]).replace(/^-/,'- ').replace(/^(?!-)/,'+ ')}$ ańlatpanıń mánisin tabıń.`,javob:ans,
    yordam:[`$${ex([[c2,'a'],[-c2,'b']])}$ — bul $${num(c2)}(a - b)$. Endi barlıq jerde $a - b$ blogın kóresiz.`,`Blok ornına $${num(d)}$ qoyıń: $${sq===1?'':'2 * '}(${num(d)})^2 + (${num(c2)}) * (${num(d)}) ${c3<0?'-':'+'} ${Math.abs(c3)}$`],
    yechim:[`$${ex([[c2,'a'],[-c2,'b']])} = ${num(c2)}(a - b)$`,`$${sq===1?'':'2 * '}(${num(d)})^2 + (${num(c2)}) * (${num(d)}) ${c3<0?'-':'+'} ${Math.abs(c3)} = ${num(ans)}$`],
    check(){const b=1.7,a=b+d;return sq*(a-b)**2+c2*a-c2*b+c3}};
}
function gRecip(){
  if(Math.random()<0.25){const u=R.int(3,40),sg=R.pick([1,-1]);
    return{id:`a2+1/a2=${u}`,tur:'son',q:`Eger $a^2 + {1/a^2} = ${u}$ bolsa, $(a ${sg>0?'+':'-'} {1/a})^2$ tı tabıń.`,javob:u+2*sg,
      yordam:[`Qawsırmanı ashıń: $(a ${sg>0?'+':'-'} {1/a})^2 = a^2 ${sg>0?'+':'-'} 2 + {1/a^2}$.`],
      yechim:[`$(a ${sg>0?'+':'-'} {1/a})^2 = a^2 + {1/a^2} ${sg>0?'+':'-'} 2 = ${u+2*sg}$`],
      check(){const a=Math.sqrt((u+Math.sqrt(u*u-4))/2);return (a+sg/a)**2}}}
  if(Math.random()<0.6){const t=R.int(3,9);
    return{id:`a+1/a=${t}`,tur:'son',q:`Eger $a + {1/a} = ${t}$ bolsa, $a^2 + {1/a^2}$ ańlatpanıń mánisin tabıń.`,javob:t*t-2,
      yordam:[`Eki tárepin kvadratqa kóteriń: $(a + {1/a})^2 = ${t*t}$.`,`Ortańǵı aǵza: $2 * a * {1/a} = 2$. Demek $a^2 + 2 + {1/a^2} = ${t*t}$.`],
      yechim:[`$(a + {1/a})^2 = a^2 + 2 + {1/a^2} = ${t*t}$`,`$a^2 + {1/a^2} = ${t*t} - 2 = ${t*t-2}$`],
      check(){const a=posRoot(-t,1);return a*a+1/(a*a)}}}
  const t=R.int(1,7);
  return{id:`a-1/a=${t}`,tur:'son',q:`Eger $a - {1/a} = ${t}$ bolsa, $a^2 + {1/a^2}$ ańlatpanıń mánisin tabıń.`,javob:t*t+2,
    yordam:[`Eki tárepin kvadratqa kóteriń: $(a - {1/a})^2 = ${t*t}$.`,`Ortańǵı aǵza: $-2 * a * {1/a} = -2$. Demek $a^2 - 2 + {1/a^2} = ${t*t}$.`],
    yechim:[`$(a - {1/a})^2 = a^2 - 2 + {1/a^2} = ${t*t}$`,`$a^2 + {1/a^2} = ${t*t} + 2 = ${t*t+2}$`],
    check(){const a=posRoot(-t,-1);return a*a+1/(a*a)}};
}
function gXY(){
  if(Math.random()<0.5){const d=R.int(1,7),p=R.int(1,12);
    return{id:`x-y=${d},xy=${p}`,tur:'son',q:`Eger $x - y = ${d}$ hám $xy = ${p}$ bolsa, $x^2 + y^2$ tı tabıń.`,javob:d*d+2*p,
      yordam:[`$(x - y)^2 = x^2 - 2xy + y^2$. Bunnan $x^2 + y^2 = (x - y)^2 + 2xy$.`,`$${d}^2 + 2 * ${p}$`],
      yechim:[`$x^2 + y^2 = (x - y)^2 + 2xy$`,`$= ${d*d} + ${2*p} = ${d*d+2*p}$`],
      check(){const y=posRoot(d,-p),x=y+d;return x*x+y*y}}}
  const s=R.int(3,10),p=R.int(1,Math.floor(s*s/4));
  return{id:`x+y=${s},xy=${p}`,tur:'son',q:`Eger $x + y = ${s}$ hám $xy = ${p}$ bolsa, $x^2 + y^2$ tı tabıń.`,javob:s*s-2*p,
    yordam:[`$(x + y)^2 = x^2 + 2xy + y^2$. Bunnan $x^2 + y^2 = (x + y)^2 - 2xy$.`,`$${s}^2 - 2 * ${p}$`],
    yechim:[`$x^2 + y^2 = (x + y)^2 - 2xy$`,`$= ${s*s} - ${2*p} = ${s*s-2*p}$`],
    check(){const y=(s-Math.sqrt(s*s-4*p))/2,x=s-y;return x*x+y*y}};
}
function gJaqin(){
  const N=R.int(20,95)+R.pick([0.2,0.3,0.4,0.5,0.6,0.7,0.8]),v=R.int(1,3),c=R.nz(-9,9);
  const y=N,ys=num(y);
  if(v===1){const d=R.pick([1,2]),x=+(y+d).toFixed(1);
    return{id:`jaqin1 ${num(x)},${ys}`,tur:'son',q:`Eger $x = ${num(x)}$ hám $y = ${ys}$ bolsa, $x^2 - 2xy + y^2 ${c<0?'-':'+'} ${Math.abs(c)}$ tı esaplań.`,javob:d*d+c,
      yordam:[`Sanlardı kvadratqa kótermeń! Aldın $x - y$ tı tabıń.`,`$x - y = ${d}$, al $x^2 - 2xy + y^2 = (x - y)^2$.`],
      yechim:[`$x - y = ${d}$`,`$x^2 - 2xy + y^2 = (x - y)^2 = ${d*d}$`,`$${d*d} ${c<0?'-':'+'} ${Math.abs(c)} = ${d*d+c}$`],
      check(){return x*x-2*x*y+y*y+c}}}
  if(v===2){const d=R.pick([1,2,3]),x=+(y+d).toFixed(1);
    return{id:`jaqin2 ${num(x)},${ys}`,tur:'son',q:`Eger $x = ${num(x)}$ hám $y = ${ys}$ bolsa, $x^2 - y^2 - ${d===1?'':d}x - ${d===1?'':d}y ${c<0?'-':'+'} ${Math.abs(c)}$ tı esaplań.`,javob:c,
      yordam:[`$x - y = ${d}$. $x^2 - y^2 = (x - y)(x + y)$.`,`$x^2 - y^2 = ${d}(x + y)$, al $${d===1?'':d}x + ${d===1?'':d}y = ${d}(x + y)$ — olar qısqaradı.`],
      yechim:[`$x^2 - y^2 = (x - y)(x + y) = ${d}(x + y)$`,`$${d}(x + y) - ${d}(x + y) = 0$`,`Juwap: $${num(c)}$`],
      check(){return x*x-y*y-d*x-d*y+c}}}
  const x=+(y+1).toFixed(1);
  return{id:`jaqin3 ${num(x)},${ys}`,tur:'son',q:`Eger $x = ${num(x)}$ hám $y = ${ys}$ bolsa, $x^3 - y^3 - 3xy ${c<0?'-':'+'} ${Math.abs(c)}$ tı esaplań.`,javob:1+c,
    yordam:[`$x - y = 1$. Kublar ayırması: $x^3 - y^3 = (x - y)(x^2 + xy + y^2)$.`,`$x - y = 1$ bolǵanı ushın $x^3 - y^3 = x^2 + xy + y^2$. Onnan $3xy$ tı alsań: $x^2 - 2xy + y^2 = (x - y)^2$.`],
    yechim:[`$x^3 - y^3 = (x - y)(x^2 + xy + y^2) = x^2 + xy + y^2$`,`$x^2 + xy + y^2 - 3xy = (x - y)^2 = 1$`,`$1 ${c<0?'-':'+'} ${Math.abs(c)} = ${1+c}$`],
    check(){return x**3-y**3-3*x*y+c}};
}
function gChsb(){
  const base=R.pick([gBlok,gJaqin,gRecip])();
  const a=base.javob;let o=[a,a+2,a-2,R.pick([a+1,a-1,-a||5,a*2||7])].filter((v,i,s)=>s.indexOf(v)===i);
  while(o.length<4)o.push(a+o.length*3);
  o=R.shuffle(o.slice(0,4));
  return Object.assign({},base,{id:'chsb '+base.id,tur:'tanla',variantlar:o.map(v=>'$'+num(v)+'$'),javob:o.indexOf(a),check:base.check?()=>{const v=base.check();return o.findIndex(x=>Math.abs(x-v)<1e-6*Math.max(1,Math.abs(v)))}:null});
}

CHSB.modul({
  id:'7-A3',sinf:'7',nom:'Shártli ańlatpanıń mánisi',savol:[6,8],darslik:'Algebra 3.1–3.5',
  maqsad:'Shárt berilgende $x$ tı tappay-aq ańlatpanıń mánisin tabıwdı úyrenemiz: shárttegi <b>bloktı</b> ańlatpadan izlep, onı «jıynaw». CHSB 8-sorawı: $x = 81,8$, $y = 80,8$ — sanlar qolaysız, al $x - y = 1$ — ápiwayı!',
  oldingi:['Qısqa kóbeytiw formulaları: $(a ± b)^2$, $a^2 - b^2$, $a^3 - b^3$','Ulıwma kóbeytiwshini qawsırmanıń sırtına shıǵarıw'],
  tushuntir:[
    {s:'$x$ tı tabıwǵa urınbań — bloktı izleń!',h:`<p class="big">Eger <span class="blk b1">$x^2 + 3x$</span>$ = 5$ bolsa, <span class="blk b2">$2x^2 + 6x$</span>$ - 7 = ?$</p>
      <p class="k" data-k="1">1) Shárttegi blok: $x^2 + 3x$. Ańlatpada onı izleymiz: $2x^2 + 6x = 2(x^2 + 3x)$.</p>
      <p class="k" data-k="2">2) Blok ornına onıń mánisin qoyamız: $2 * 5 - 7 = 3$.</p>
      <div class="k rule" data-k="3">Shártli ańlatpa: $x$ tıń ózin tappaymız. Shárttegi <b>bloktı</b> ańlatpadan «jıynap», ornına sandı qoyamız.</div>`,n:3,
      on(k,c){c.querySelectorAll('.blk').forEach(b=>b.classList.toggle('lit',k>=1))}},
    {s:'Qolaysız sanlar → ayırmasın qarań',h:`<p class="big">$x = 81,8$, $y = 80,8$</p>
      <p class="k" data-k="1">Kvadratqa kótermeymiz! Aldın: <span class="blk lit">$x - y = 1$</span> — bul blok.</p>
      <p class="k" data-k="2">$x^2 - 2xy + y^2 = (x - y)^2 = 1^2 = 1$.</p>
      <p class="k" data-k="3">$x^3 - y^3 = (x - y)(x^2 + xy + y^2) = x^2 + xy + y^2$, sebebi $x - y = 1$.</p>
      <div class="k rule" data-k="3">Sanlar «qolaysız» bolsa — olardıń <b>ayırması</b> yamasa <b>qosındısı</b> ápiwayı boladı. Ańlatpanı sol arqalı jazıń.</div>`,n:3},
    {s:'$a + {1/a}$ hiylesi',h:`<p class="big">Eger $a + {1/a} = 4$ bolsa, $a^2 + {1/a^2} = ?$</p>
      <p class="k" data-k="1">Eki tárepin kvadratqa kóteremiz: $(a + {1/a})^2 = 4^2 = 16$.</p>
      <p class="k" data-k="2">Ashamız: $a^2 + $<span class="blk lit">$2 * a * {1/a}$</span>$ + {1/a^2}$ — ortańǵı aǵza $= 2$ (a lar qısqaradı!).</p>
      <p class="k" data-k="3">$a^2 + 2 + {1/a^2} = 16$ → $a^2 + {1/a^2} = 14$.</p>
      <div class="k rule" data-k="4">$a + {1/a} = t$ → $a^2 + {1/a^2} = t^2 - 2$<br>$a - {1/a} = t$ → $a^2 + {1/a^2} = t^2 + 2$</div>`,n:4},
    {s:'$x ± y$ hám $xy$ belgili bolsa',h:`<p class="big">$x^2 + y^2 = ?$</p>
      <p class="k" data-k="1">$(x - y)^2 = x^2 - 2xy + y^2$ → $x^2 + y^2 = (x - y)^2 + 2xy$</p>
      <p class="k" data-k="2">$(x + y)^2 = x^2 + 2xy + y^2$ → $x^2 + y^2 = (x + y)^2 - 2xy$</p>
      <p class="k" data-k="3">Mısal: $x - y = 3$, $xy = 4$ → $x^2 + y^2 = 9 + 8 = 17$.</p>
      <div class="k rule" data-k="3">Formulanı «keri» oqıń: kerekli ańlatpa formulanıń bir bólegi, qalǵanın shárt beredi.</div>`,n:3}
  ],
  misol:[
    {masala:'Eger $a + {1/a} = 5$ bolsa, $a^2 + {1/a^2}$ ni tabıń.',qadamlar:[
      {t:'men',h:'Eki tárepin kvadratqa kóteremiz: $(a + {1/a})^2 = 25$. Ashsaq: $a^2 + 2 * a * {1/a} + {1/a^2} = 25$.'},
      {t:'birge',h:'Ortańǵı aǵza $2 * a * {1/a}$ neshege teń?',q:{q:'$2 * a * {1/a} = $ ?',javob:2,yordam:['$a * {1/a} = 1$']}},
      {t:'birge',h:'$a^2 + 2 + {1/a^2} = 25$.',q:{q:'$a^2 + {1/a^2} = $ ?',javob:23,yordam:['Eki tárepten $2$ ni alıń.']}},
      {t:'oz',h:'Endi bir qádem ári: $a^4 + {1/a^4}$ ni tabıń.',q:{q:'$a^4 + {1/a^4} = $ ?',javob:527,yordam:['Endi $a^2 + {1/a^2} = 23$ — jańa blok. Onı kvadratqa kóteriń: $23^2 - 2$.']}}]},
    {masala:'$x = 47,5$, $y = 46,5$ bolsa, $x^2 - 2xy + y^2 + 3x - 3y$ ti esaplań.',qadamlar:[
      {t:'men',h:'Sanlar qolaysız — kvadratqa kótermeymiz. Blok: $x - y = 1$.'},
      {t:'birge',h:'$x^2 - 2xy + y^2 = (x - y)^2$.',q:{q:'$(x - y)^2 = $ ?',javob:1}},
      {t:'birge',h:'$3x - 3y = 3(x - y)$.',q:{q:'$3(x - y) = $ ?',javob:3}},
      {t:'oz',h:'Juwaptı jazıń.',q:{q:'Ańlatpanıń mánisi = ?',javob:4,yordam:['$1 + 3$']}}]}
  ],
  xato:[
    {masala:'Eger $a + {1/a} = 4$ bolsa, $a^2 + {1/a^2}$ ni tabıń.',qatorlar:['$(a + {1/a})^2 = 16$','$a^2 + {1/a^2} = 16$','Juwap: $16$'],xatoQator:1,
     yordam:'Qosındınıń kvadratı neshe aǵzadan turadı?',izoh:'Ortańǵı aǵza $2 * a * {1/a} = 2$ umıtılǵan. Durısı: $a^2 + 2 + {1/a^2} = 16$, demek $a^2 + {1/a^2} = 14$.'},
    {masala:'Eger $x - y = 3$, $xy = 2$ bolsa, $x^2 + y^2$ tı tabıń.',qatorlar:['$x^2 + y^2 = (x - y)^2$','$= 3^2 = 9$','Juwap: $9$'],xatoQator:0,
     yordam:'$(x - y)^2$ tı ashıp kóriń.',izoh:'$(x - y)^2 = x^2 - 2xy + y^2$, sonlıqtan $x^2 + y^2 = (x - y)^2 + 2xy = 9 + 4 = 13$.'},
    {masala:'Eger $x^2 + 3x = 4$ bolsa, $2x^2 + 6x - 5$ ti tabıń.',qatorlar:['$2x^2 + 6x - 5 = 2(x^2 + 3x - 5)$','$= 2(4 - 5)$','$= -2$'],xatoQator:0,
     yordam:'Qawsırmanı ashıp tekseriń: $2(x^2 + 3x - 5)$ = ?',izoh:'$-5$ qawsırmaǵa kirmeydi (ol $2$ ge kóbeytilmegen). Durısı: $2(x^2 + 3x) - 5 = 8 - 5 = 3$.'}
  ],
  tekshir:[gBlok,gRecip,gXY],
  diag:[gChsb],
  mashq:[{d:1,g:gBlok},{d:1,g:gBlok2},{d:2,g:gRecip},{d:2,g:gXY},{d:3,g:gJaqin},{d:3,g:gChsb}],
  yakuniy:[gBlok,gBlok2,gRecip,gXY,gJaqin,gChsb],
  _gen:{gBlok,gBlok2,gRecip,gXY,gJaqin,gChsb}
});
})();

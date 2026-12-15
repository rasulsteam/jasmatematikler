/* 6-M8 Qawsırmalar hám uqsas aǵzalar — CHSB-2, 13-, 14-, 17-sorawlar (BSB 6-2-13: 66%) */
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
/* qatardı JS ke awdarıp esaplaw (ǵárezsiz tekseriw) */
function calc(s,vals){
  let js=s.replace(/\{(\d+)\/(\d+)\}/g,'($1/$2)').replace(/,/g,'.').replace(/(\d|\))\s*([a-z(])/g,'$1*$2');
  for(const v in vals)js=js.replace(new RegExp(v,'g'),'('+vals[v]+')');
  return Function('return '+js)();
}
const PTS=[[-2.3,1.7],[0.7,-3.1],[1.9,2.2],[3.1,0.4]];

function gQavs1(){
  const a=R.nz(-15,20),b=R.nz(-9,9),c=R.nz(-9,9),sg=R.pick(['+','-']);
  const s=`${ex([[a,'d']])} ${sg} (${ex([[b,'d'],[c,'']])})`;
  const k=a+(sg==='+'?b:-b),z=sg==='+'?c:-c,ans=ex([[k,'d'],[z,'']]);
  return{id:'q1 '+s,tur:'son',q:`Qawsırmanı ashıń hám ápiwayılastırıń: $${s}$.<br>Juwap $kd ${z<0?'-':'+'} ${Math.abs(z)}$ túrinde. $k$ = ?`,javob:k,
    yordam:[sg==='-'?'Qawsırma aldında «−» tur: ishindegi <b>hár bir</b> aǵzanıń belgisi ózgeredi.':'Qawsırma aldında «+» tur: belgiler ózgermeydi.',
      `$${ex([[a,'d']])} ${sg==='+'?'+':'-'} ${ex([[b,'d']]).replace(/^-/,'(-')}${b<0?')':''}$ — uqsas aǵzalardı jıynań.`],
    yechim:[`$= ${ex([[a,'d'],[sg==='+'?b:-b,'d'],[z,'']])}$`,`$= ${ans}$`],
    check(){return calc(s,{d:1})-calc(s,{d:0})}};
}
function gQavs(){
  const t=[R.nz(-20,25),R.nz(-20,25),R.nz(-20,25),R.nz(-20,25)],s1=R.pick(['+','-']),s2=R.pick(['+','-']);
  const s=`${ex([[t[0],'d']])} ${s1} (${ex([[t[1],'d']])} ${s2} (${ex([[t[2],'d'],[t[3],'d']])}))`;
  const S1=s1==='+'?1:-1,S2=s2==='+'?1:-1,inner=t[2]+t[3],mid=t[1]+S2*inner,k=t[0]+S1*mid;
  return{id:'q '+s,tur:'son',q:`Qawsırmalardı ashıń: $${s} = kd$. $k$ = ?`,javob:k,
    yordam:['<b>Ishki</b> qawsırmadan baslań: aldın $'+ex([[t[2],'d'],[t[3],'d']])+'$ ti jıynań.',`Ishki qawsırma $= ${ex([[inner,'d']])}$. Endi: $${ex([[t[0],'d']])} ${s1} (${ex([[t[1],'d']])} ${s2} ${inner<0?'('+ex([[inner,'d']])+')':ex([[inner,'d']])})$`],
    yechim:[`Ishki: $${ex([[t[2],'d'],[t[3],'d']])} = ${ex([[inner,'d']])}$`,`Ortańǵı: $${ex([[t[1],'d']])} ${s2} ${inner<0?'('+ex([[inner,'d']])+')':ex([[inner,'d']])} = ${ex([[mid,'d']])}$`,`Sırtqı: $${ex([[t[0],'d']])} ${s1} ${mid<0?'('+ex([[mid,'d']])+')':ex([[mid,'d']])} = ${ex([[k,'d']])}$`],
    check(){return calc(s,{d:1})}};
}
function fr(k,den,v){const a=Math.abs(k);return{s:(k<0?'-':'+')+' '+(den===1?(a===1?'':a):`{${a}/${den}}`)+v}}
function exf(ts){return ts.map(([k,den,v])=>fr(k,den,v).s).join(' ').replace(/^\+ /,'').replace(/^- /,'-')}
function gMN(){
  const den=R.pick([1,1,2,5]),dy=den===1?1:R.pick([2,4,5]);
  const M=[[R.nz(-9,9),den,'x'],[R.nz(-9,9),dy,'y'],[R.nz(-9,9),1,'x'],[R.nz(-9,9),1,'y']];
  const N=[[R.nz(-9,9),den,'x'],[R.nz(-9,9),dy,'y'],[R.nz(-9,9),1,'x'],[R.nz(-9,9),1,'y']];
  const v=R.pick(['x','y']),Ms=exf(M),Ns=exf(N);
  const cf=(A,vv)=>A.filter(t=>t[2]===vv).reduce((s,t)=>s+t[0]/t[1],0);
  const ans=+(cf(M,v)-cf(N,v)).toFixed(10);
  return{id:'mn '+Ms+Ns+v,tur:'son',q:`Eger $M = ${Ms}$ hám $N = ${Ns}$ bolsa, $M - N$ ańlatpasında $${v}$ niń koefficientin tabıń.`,javob:ans,
    yordam:[`$M - N = (${Ms}) - (${Ns})$. Ekinshi qawsırmanıń aldında «−»: onıń hár aǵzasınıń belgisi ózgeredi.`,`Tek $${v}$ qatnasqan aǵzalardı jıynań.`],
    yechim:[`$M$ da $${v}$: $${num(+cf(M,v).toFixed(6))}$; $N$ de $${v}$: $${num(+cf(N,v).toFixed(6))}$`,`$${num(+cf(M,v).toFixed(6))} - (${num(+cf(N,v).toFixed(6))}) = ${num(ans)}$${den>1?' (bólshek túrinde de jazıwǵa boladı)':''}`],
    check(){const P=v==='x'?[1,0]:[0,1],f=(x,y)=>calc(Ms,{x,y})-calc(Ns,{x,y});return f(...P)-f(0,0)}};
}
function gAyn(){
  const mk=(err)=>{
    const a=R.nz(-9,9),b=R.nz(-9,9),c=R.nz(-9,9),d=R.nz(-9,9);
    const L=`${ex([[a,'x'],[b,'y']])} - (${ex([[c,'x'],[d,'y']])})`;
    const rc=err===1?a+c:a-c,rd=err===2?b+d:err===3?b+d:b-d,rc2=err===3?a+c:rc;
    const Rr=R.pick([1,2])===1?ex([[rc2,'x'],[rd,'y']]):ex([[rd,'y'],[rc2,'x']]);
    return{t:`${L} = ${Rr}`,L,Rr};
  };
  let o;do{o=[mk(0),mk(1),mk(2),mk(3)]}while(new Set(o.map(x=>x.t)).size<4||o.slice(1).some(x=>PTS.every(([x1,y1])=>Math.abs(calc(x.L,{x:x1,y:y1})-calc(x.Rr,{x:x1,y:y1}))<1e-9)));
  const good=o[0];o=R.shuffle(o);
  return{id:'ayn '+good.t,tur:'tanla',q:'Tómendegi teńliklerdiń qaysı biri <b>birdeylik</b>?',variantlar:o.map(x=>'$'+x.t+'$'),javob:o.indexOf(good),
    yordam:['Hár teńliktiń shep tárepindegi qawsırmanı ashıń: aldında «−» bolǵanı ushın ishindegi belgiler ózgeredi.','Shep hám oń tárep birdey shıqsa — birdeylik.'],
    yechim:[`$${good.L}$ = $${good.Rr}$ — qawsırma ashılǵanda eki tárep birdey`],
    check(){return o.findIndex(x=>PTS.every(([x1,y1])=>Math.abs(calc(x.L,{x:x1,y:y1})-calc(x.Rr,{x:x1,y:y1}))<1e-9))}};
}
function gChsb(){
  const b=R.pick([gQavs,gMN,gAyn])();if(b.tur==='tanla')return b;
  const a=b.javob;let o=[a,-a,a+2,a-2,a+10].filter((v,i,s)=>s.indexOf(v)===i).slice(0,4);o=R.shuffle(o);
  const bc=b.check;
  return Object.assign({},b,{id:'chsb '+b.id,tur:'tanla',variantlar:o.map(v=>'$'+num(v)+'$'),javob:o.indexOf(a),check(){const v=bc();return o.findIndex(x=>Math.abs(x-v)<1e-6)}});
}

CHSB.modul({
  id:'6-M8',sinf:'6',nom:'Qawsırmalar hám uqsas aǵzalar',savol:[13,14,17],darslik:'4.4–4.6',
  maqsad:'Qawsırma aldındaǵı «−» belgisi — eń kóp qátelik usı jerde! Qawsırmanı ashıwdı, ishki qawsırmadan baslawdı, uqsas aǵzalardı jıynawdı hám birdeylikti tekseriwdi úyrenemiz.',
  oldingi:['Oń hám teris sanlardı qosıw','Koefficient túsinigi (aldıńǵı modul)'],
  tushuntir:[
    {s:'Qawsırma aldında «+» yamasa «−»',h:`<p class="big">$7d - (3d - 5)$</p>
      <p class="k" data-k="1">«−» qawsırmanı ashsa, <b>hár bir</b> aǵzanıń belgisi ózgeredi: $3d → -3d$, $-5 → +5$.</p>
      <p class="k" data-k="2">$7d - 3d + 5 = 4d + 5$.</p>
      <p class="k" data-k="3">«+» bolsa, belgiler ózgermeydi: $7d + (3d - 5) = 10d - 5$.</p>
      <div class="k rule" data-k="3">$-(a - b) = -a + b$ &nbsp; | &nbsp; $+(a - b) = a - b$</div>`,n:3},
    {s:'Uqsas aǵzalar',h:`<p class="big">$5x - 3y + 2x + 8y$</p>
      <p class="k" data-k="1">Uqsas aǵzalar — hárip bólegi <b>birdey</b>: <span class="blk lit">$5x$, $2x$</span> hám <span class="blk lit">$-3y$, $8y$</span>.</p>
      <p class="k" data-k="2">Koefficientlerin qosamız: $5 + 2 = 7$ → $7x$; $-3 + 8 = 5$ → $5y$.</p>
      <div class="k rule" data-k="2">Hárip bólimi ózgermeydi, tek koefficientler qosıladı. $x$ penen $y$ tı qosıwǵa bolmaydı!</div>`,n:2},
    {s:'Qawsırma ishinde qawsırma',h:`<p class="big">$17d - (7d - (-2d + 6d))$</p>
      <p class="k" data-k="1">Eń <b>ishki</b> qawsırmadan baslaymız: $-2d + 6d = 4d$.</p>
      <p class="k" data-k="2">$17d - (7d - 4d) = 17d - 3d$.</p>
      <p class="k" data-k="3">$= 14d$.</p>
      <div class="k rule" data-k="3">Ishten sırtqa qaray: hár qádemde bir qawsırmanı jıynań. Sonda belgi qáteligi azayadı.</div>`,n:3},
    {s:'Birdeylik',h:`<p class="big">$3x - (x - 2y) = 2x + 2y$ — birdeylik pe?</p>
      <p class="k" data-k="1">Shep tárepti ashamız: $3x - x + 2y = 2x + 2y$.</p>
      <p class="k" data-k="2">Oń tárep penen birdey → bul <b>birdeylik</b>: hár qanday $x$, $y$ ta durıs.</p>
      <div class="k rule" data-k="2">Birdeylikti tekseriw: eki tárepti de ápiwayılastırıń hám salıstırıń. Kúmán bolsa, $x = 1$, $y = 2$ dep qoyıp kóriń.</div>`,n:2}
  ],
  misol:[
    {masala:'$-9d + (-9d - (-18d - 6d))$ ni ápiwayılastırıń.',qadamlar:[
      {t:'men',h:'Ishki qawsırma: $-18d - 6d = -24d$.'},
      {t:'birge',h:'$-9d - (-24d)$ = ?',q:{q:'Koefficient = ?',javob:15,yordam:['$-9 + 24$']}},
      {t:'oz',h:'$-9d + 15d$ = ?',q:{q:'Koefficient = ?',javob:6}}]},
    {masala:'$M = 4x - 7y$, $N = 3x + 8y$. $M - N$ = ?',qadamlar:[
      {t:'men',h:'$M - N = (4x - 7y) - (3x + 8y) = 4x - 7y - 3x - 8y$.'},
      {t:'birge',h:'$x$ larǵa: $4x - 3x$',q:{q:'$x$ niń koefficienti = ?',javob:1}},
      {t:'oz',h:'$y$ lerge: $-7y - 8y$',q:{q:'$y$ tıń koefficienti = ?',javob:-15}}]}
  ],
  xato:[
    {masala:'$8a - (3a - 4)$ ni ápiwayılastırıń.',qatorlar:['$= 8a - 3a - 4$','$= 5a - 4$'],xatoQator:0,
     yordam:'Qawsırma aldındaǵı «−» neshe aǵzaǵa tásir etedi?',izoh:'«−» hár bir aǵzanıń belgisin ózgertedi: $-4 → +4$. Durısı: $8a - 3a + 4 = 5a + 4$.'},
    {masala:'$-4d + (24d - (19d - 26d))$',qatorlar:['Ishki: $19d - 26d = -7d$','$24d - (-7d) = 17d$','$-4d + 17d = 13d$'],xatoQator:1,
     yordam:'Teris sandı alıw qosıwǵa teń.',izoh:'$24d - (-7d) = 24d + 7d = 31d$. Juwap: $-4d + 31d = 27d$.'},
    {masala:'$5x + 2y - 3x$ ni ápiwayılastırıń.',qatorlar:['Uqsas aǵzalar: $5x$ hám $-3x$','$5x - 3x = 2x$','$2x + 2y = 4xy$'],xatoQator:2,
     yordam:'$x$ penen $y$ uqsas aǵzalar ma?',izoh:'$2x$ hám $2y$ uqsas emes — qosılmaydı. Juwap: $2x + 2y$.'}
  ],
  tekshir:[gQavs1,gQavs,gMN],
  diag:[gChsb],
  mashq:[{d:1,g:gQavs1},{d:2,g:gQavs},{d:2,g:gMN},{d:3,g:gAyn},{d:3,g:gChsb}],
  yakuniy:[gQavs1,gQavs,gMN,gAyn],
  _gen:{gQavs1,gQavs,gMN,gAyn,gChsb}
});
})();

/* 6-M13 Birgelikte jumıs — CHSB-2, 24-soraw (hawız hám jomraqlar) */
(function(){
const {R,num,gcd}=CHSB;
const nice=T=>T>0&&T<=60&&Math.abs(T*2-Math.round(T*2))<1e-9;
const fr=(p,q)=>{const g=gcd(Math.abs(p),Math.abs(q));p/=g;q/=g;return q===1?`${p}`:`{${p}/${q}}`};
const CTX=[
  {ish:'Bos hawızdı',A:'A jomraq',B:'B jomraq',bir:'saatta',tol:'toltıradı',birge:'Eki jomraq birge ashılsa, hawız neshe saatta toladı?'},
  {ish:'Jumıstı',A:'Usta',B:'Shákirt',bir:'kúnde',tol:'pitkeredi',birge:'Ekewi birge islese, jumıstı neshe kúnde pitkeredi?'},
  {ish:'Bagdı',A:'Birinshi brigada',B:'Ekinshi brigada',bir:'kúnde',tol:'suwǵaradı',birge:'Eki brigada birge islese, neshe kúnde suwǵaradı?'}];
function gIkki(){
  let a,b,T;do{a=R.int(2,30);b=R.int(2,30);T=a*b/(a+b)}while(a===b||!nice(T));
  const K=R.pick(CTX);
  return{id:`ikki ${a},${b}`,tur:'son',q:`${K.ish} ${K.A} $${a}$ ${K.bir}, ${K.B} $${b}$ ${K.bir} ${K.tol}. ${K.birge}`,javob:T,
    yordam:[`Pútkil jumıs $= 1$. ${K.A} hár ${K.bir} ${'$'}{1/${a}}${'$'} bólegin, ${K.B} ${'$'}{1/${b}}${'$'} bólegin isleydi.`,`Birge: ${'$'}{1/${a}} + {1/${b}} = ${fr(a+b,a*b)}${'$'}. Waqıt $= 1 : $ (birge tezlik).`],
    yechim:[`${'$'}{1/${a}} + {1/${b}} = ${fr(a+b,a*b)}${'$'}`,`$1 : ${fr(a+b,a*b)} = ${fr(a*b,a+b)} = ${num(T)}$`],
    check(){return 1/(1/a+1/b)}};
}
function gToldir(){
  let a,b,T;do{a=R.int(2,20);b=R.int(3,30);T=a*b/(b-a)}while(b<=a||!nice(T));
  return{id:`toldir ${a},${b}`,tur:'son',q:`Bos hawızdı A jomraq $${a}$ saatta toltıradı, B jomraq tolı hawızdı $${b}$ saatta bosatadı. Eki jomraq birge ashılsa, bos hawız neshe saatta toladı?`,javob:T,
    yordam:['Toltırıwshı → $+$, bosatıwshı → $-$.',`1 saatta: ${'$'}{1/${a}} - {1/${b}} = ${fr(b-a,a*b)}${'$'}`],
    yechim:[`${'$'}{1/${a}} - {1/${b}} = ${fr(b-a,a*b)}${'$'}`,`$1 : ${fr(b-a,a*b)} = ${num(T)}$ saat`],check(){return 1/(1/a-1/b)}};
}
function gQism(){
  const n=R.int(2,5),m=R.int(1,n-1),k=R.int(2,9),t=m*k,full=n*k;
  if(gcd(m,n)!==1)return gQism();
  return{id:`qism ${m}/${n},${t}`,tur:'son',q:`C jomraq tolı hawızdıń ${'$'}{${m}/${n}}${'$'} bólegin $${t}$ saatta bosatadı. Ol tolı hawızdı neshe saatta bosatadı?`,javob:full,
    yordam:[`${'$'}{${m}/${n}}${'$'} bólek — $${t}$ saat. Aldın ${'$'}{1/${n}}${'$'} bólek neshe saat ekenin tabıń.`,`${'$'}{1/${n}}${'$'} bólek: $${t} : ${m} = ${k}$ saat.`],
    yechim:[`${'$'}{1/${n}}${'$'} bólek: $${t} : ${m} = ${k}$ saat`,`Tolı: $${k} * ${n} = ${full}$ saat`],check(){return t/(m/n)}};
}
function gTort(){
  let a,b,c,d,m,n,t,T;
  for(;;){a=R.int(3,24);b=R.int(3,24);d=R.int(4,30);n=R.int(2,4);m=R.int(1,n-1);t=m*R.int(2,9);c=t*n/m;
    if(gcd(m,n)!==1||a===b)continue;const v=1/a+1/b-1/c-1/d;if(v<=0)continue;T=1/v;if(nice(T)&&Math.abs(T-Math.round(T*2)/2)<1e-9)break}
  return{id:`tort ${a},${b},${c},${d}`,tur:'son',q:`Bos hawızdı A jomraq $${a}$ saatta, B jomraq $${b}$ saatta toltıradı. C jomraq tolı hawızdıń ${'$'}{${m}/${n}}${'$'} bólegin $${t}$ saatta, D jomraq tolı hawızdı $${d}$ saatta bosatadı. Tórt jomraq birge ashılsa, bos hawız neshe saatta toladı?`,javob:r(T),
    yordam:[`C tolı hawızdı $${t} : ${'{'}${m}/${n}${'}'} = ${c}$ saatta bosatadı.`,`1 saatta: ${'$'}{1/${a}} + {1/${b}} - {1/${c}} - {1/${d}}${'$'} — ulıwma bólimge keltiriń.`],
    yechim:[`C: $${c}$ saat`,`${'$'}{1/${a}} + {1/${b}} - {1/${c}} - {1/${d}} = {1/${num(r(T))}}${'$'}`,`Juwap: $${num(r(T))}$ saat`],
    check(){return 1/(1/a+1/b-m/n/t-1/d)}};
}
function r(v){return Math.round(v*1e6)/1e6}
function gChsb(){
  const b=R.pick([gTort,gTort,gToldir])(),a=b.javob;
  let o=[a,a+1.5,a-1,a+2.5].filter((v,i,s)=>v>0&&s.indexOf(v)===i);while(o.length<4)o.push(a+o.length*2);
  o=R.shuffle(o.slice(0,4));const bc=b.check;
  return Object.assign({},b,{id:'chsb '+b.id,tur:'tanla',variantlar:o.map(v=>'$'+num(v)+'$'),javob:o.indexOf(a),check(){const v=bc();return o.findIndex(x=>Math.abs(x-v)<1e-6)}});
}

CHSB.modul({
  id:'6-M13',sinf:'6',nom:'Birgelikte jumıs',savol:[24],darslik:'4.9 / 3.10',
  maqsad:'Hawız hám jomraqlar, usta hám shákirt — «birgelikte jumıs» máseleleriniń bir sheshiw jolın úyrenemiz: pútkil jumıs $= 1$, tezlik $= {1/waqıt}$, toltırıwshı $+$, bosatıwshı $-$.',
  oldingi:['Bólsheklerdi qosıw hám alıw (ulıwma bólim)','Bólshekke bóliw'],
  tushuntir:[
    {s:'Jumıs $= 1$, tezlik $= {1/waqıt}$',h:`<p class="big">A jomraq hawızdı $12$ saatta toltıradı.</p>
      <p class="k" data-k="1">1 saatta ol hawızdıń ${'$'}{1/12}${'$'} bólegin toltıradı — bul onıń <b>tezligi</b>.</p>
      <p class="k" data-k="2">B jomraq $9$ saatta → tezligi ${'$'}{1/9}${'$'}.</p>
      <p class="k" data-k="3">Birge: ${'$'}{1/12} + {1/9} = {3/36} + {4/36} = {7/36}${'$'} → waqıt $= {36/7}$ saat.</p>
      <div class="k rule" data-k="3">Waqıtlardı qospań ($12 + 9$ emes!). <b>Tezliklerdi</b> qosıń, sońınan $1$ di tezlikke bóliń.</div>`,n:3},
    {s:'Bosatıwshı jomraq',h:`<p class="big">Toltıradı: $6$ saat. Bosatadı: $10$ saat.</p>
      <p class="k" data-k="1">Bosatıwshınıń tezligi <b>alınadı</b>: ${'$'}{1/6} - {1/10} = {5/30} - {3/30} = {2/30} = {1/15}${'$'}.</p>
      <p class="k" data-k="2">Hawız $15$ saatta toladı.</p>
      <div class="k rule" data-k="2">Toltırıwshı → $+$, bosatıwshı → $-$.</div>`,n:2},
    {s:'Bólegi berilgen bolsa',h:`<p class="big">C: tolı hawızdıń ${'$'}{2/3}${'$'} bólegin $18$ saatta bosatadı.</p>
      <p class="k" data-k="1">${'$'}{1/3}${'$'} bólek: $18 : 2 = 9$ saat. Tolı hawız: $9 * 3 = 27$ saat.</p>
      <p class="k" data-k="2">Úlgi másele: A $12$, B $9$, C $27$ (bosatadı), D $12$ (bosatadı).</p>
      <p class="k" data-k="3">${'$'}{1/12} + {1/9} - {1/27} - {1/12} = {1/9} - {1/27} = {2/27}${'$'} → ${'$'}{27/2} = 13,5${'$'} saat.</p>
      <div class="k rule" data-k="3">Aldın hár jomraqtıń <b>tolı</b> hawızǵa ketetuǵın waqtın tabıń. ${'$'}{1/12}${'$'} hám ${'$'}{-1/12}${'$'} óz-ara qısqaradı!</div>`,n:3}
  ],
  misol:[
    {masala:'Usta jumıstı $6$ kúnde, shákirt $12$ kúnde pitkeredi. Birge neshe kúnde?',qadamlar:[
      {t:'men',h:'Tezlikler: ${1/6}$ hám ${1/12}$.'},
      {t:'birge',h:'${1/6} + {1/12} = {2/12} + {1/12} = {3/12} = {1/?}$',q:{q:'Bólim = ?',javob:4}},
      {t:'oz',h:'Waqıt $= 1 : {1/4}$',q:{q:'Neshe kún?',javob:4}}]},
    {masala:'A hawızdı $4$ saatta toltıradı, B onı $12$ saatta bosatadı. Ekewi ashıq bolsa?',qadamlar:[
      {t:'men',h:'${1/4} - {1/12}$ — bosatıwshı alınadı.'},
      {t:'birge',h:'${3/12} - {1/12} = {2/12}$',q:{q:'${2/12} = {1/?}$',javob:6}},
      {t:'oz',h:'',q:{q:'Neshe saat?',javob:6}}]}
  ],
  xato:[
    {masala:'A $12$ saat, B $9$ saat toltıradı. Birge?',qatorlar:['Birge: $12 + 9 = 21$ saat'],xatoQator:0,
     yordam:'Eki jomraq birge islese, waqıt kóbeye me, azaya ma?',izoh:'Waqıtlar qosılmaydı! ${1/12} + {1/9} = {7/36}$ → ${36/7} ≈ 5,1$ saat.'},
    {masala:'A $6$ saatta toltıradı, B $10$ saatta bosatadı.',qatorlar:['${1/6} + {1/10} = {8/30} = {4/15}$','Waqıt: ${15/4} = 3,75$ saat'],xatoQator:0,
     yordam:'B toltıra ma, bosata ma?',izoh:'Bosatıwshınıń tezligi alınadı: ${1/6} - {1/10} = {1/15}$ → $15$ saat.'}
  ],
  tekshir:[gIkki,gToldir,gQism],
  diag:[gChsb],
  mashq:[{d:1,g:gIkki},{d:1,g:gQism},{d:2,g:gToldir},{d:3,g:gTort},{d:3,g:gChsb}],
  yakuniy:[gIkki,gToldir,gQism,gTort],
  _gen:{gIkki,gToldir,gQism,gTort,gChsb}
});
})();

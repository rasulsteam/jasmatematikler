/* 6-M11 Tekstten ańlatpa hám teńleme — CHSB-2, 11- hám 20-sorawlar */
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
const PT=[[1.3,2.7],[-0.4,5.1],[3.3,-1.2]];
function gChipta(){
  const a=R.int(2,6),c=R.pick([500,1000,1500,2000,2500]),n=R.int(2,5),m=R.int(1,3);
  const [ob,ex1,ex2]=R.pick([['avtobus','ekspress avtobus','ápiwayı avtobus'],['poezd','tez júriwshi poezd','ápiwayı poezd'],['kino','VIP kino','ápiwayı kino']]);
  const f=(x,y)=>n*(a*x+c)+m*(a*x+c+y);
  const T=(A,B,C)=>[ex([[A,'x'],[B,'y'],[C,'']]),(x,y)=>A*x+B*y+C];
  const good=T((n+m)*a,m,(n+m)*c);
  const bads=[T(n*a+m,m,(n+m)*c),T((n+m)*a,m,n*c),T((n+m)*a,1,(n+m)*c),T(n*a,m,n*c+m*c),T((n+m)*a,m,(n+m)*c+m),T((n+m)*a,n,(n+m)*c),T(n*a,m,n*c)];
  const vs=[good];for(const b of R.shuffle(bads)){if(vs.length>=4)break;if(vs.some(v=>v[0]===b[0])||PT.every(([x,y])=>Math.abs(b[1](x,y)-f(x,y))<1e-9))continue;vs.push(b)}
  const o=R.shuffle(vs);
  return{id:`chipta ${a},${c},${n},${m}`,tur:'tanla',
    q:`Bir ${ex2} biletiniń bahası $${a}x + ${c}$ swm. ${ex1[0].toUpperCase()+ex1.slice(1)} bileti ${ex2} biletinen $y$ swm qımbat. Bir adam $${n}$ ${ex2} hám $${m}$ ${ex1} biletin aldı. Jámi tólemdi tabıń.`,
    variantlar:o.map(v=>'$'+v[0]+'$'),javob:o.indexOf(good),
    yordam:[`${ex1[0].toUpperCase()+ex1.slice(1)} bileti: $${a}x + ${c} + y$ (qımbat → $+ y$).`,`Jámi: $${n}(${a}x + ${c}) + ${m}(${a}x + ${c} + y)$ — qawsırmalardı ashıń.`],
    yechim:[`$${n}(${a}x + ${c}) = ${ex([[n*a,'x'],[n*c,'']])}$`,`$${m}(${a}x + ${c} + y) = ${ex([[m*a,'x'],[m*c,''],[m,'y']])}$`,`Jámi: $${good[0]}$`],
    check(){return o.findIndex(v=>PT.every(([x,y])=>Math.abs(v[1](x,y)-f(x,y))<1e-9))}};
}
const CTX=[
  {jami:'Avtobusta jámi $N$ jolawshı bar.',A:'hayallar',B:'balalar',C:'erler',Bs:'balalar sanı hayallar sanınıń',Cs:'erler sanı hayallar sanınıń'},
  {jami:'Klasta jámi $N$ oqıwshı bar.',A:'qızlar',B:'uldar',C:'jańa kelgenler',Bs:'uldar sanı qızlar sanınıń',Cs:'jańa kelgenler sanı qızlar sanınıń'},
  {jami:'Kitapxanada jámi $N$ kitap bar.',A:'ertekler',B:'romanlar',C:'sabaqlıqlar',Bs:'romanlar sanı ertekler sanınıń',Cs:'sabaqlıqlar sanı ertekler sanınıń'}];
const RAT=[[1.5,'$1,5$ ese kóbeyine'],[2,'$2$ ese kóbeyine'],[0.5,'yarımına'],[3,'$3$ ese kóbeyine'],[2.5,'$2,5$ ese kóbeyine']];
function gUlush(){
  const K=R.pick(CTX);let r,s;do{r=R.pick(RAT);s=R.pick(RAT)}while(r===s);
  const A=2*R.int(3,10),B=r[0]*A,C=s[0]*A,N=A+B+C;
  const ask=R.pick([['A','B',A+B],['A','C',A+C],['B','C',B+C],['A','',A]]);
  const nm=k=>K[k];
  const sor=ask[1]?`${nm(ask[0])} hám ${nm(ask[1])} jámi neshew?`:`${nm(ask[0])} neshew?`;
  return{id:`ulush ${K.A}${A}${r[0]}${s[0]}${ask[0]}${ask[1]}`,tur:'son',
    q:`${K.jami.replace('$N$','$'+N+'$')} ${K.Bs[0].toUpperCase()+K.Bs.slice(1)} ${r[1]}, ${K.Cs} ${s[1]} teń. ${sor[0].toUpperCase()+sor.slice(1)}`,javob:ask[2],
    yordam:[`${K.A[0].toUpperCase()+K.A.slice(1)} sanın $x$ dep belgileń. Onda ${K.B}: $${num(r[0])}x$, ${K.C}: $${num(s[0])}x$.`,`Teńleme: $x + ${num(r[0])}x + ${num(s[0])}x = ${N}$ → $${num(1+r[0]+s[0])}x = ${N}$`],
    yechim:[`$x + ${num(r[0])}x + ${num(s[0])}x = ${N}$`,`$${num(1+r[0]+s[0])}x = ${N}$ → $x = ${A}$`,`${K.A}: $${A}$, ${K.B}: $${num(B)}$, ${K.C}: $${num(C)}$`,`Juwap: $${num(ask[2])}$`],
    check(){const x=N/(1+r[0]+s[0]);const v={A:x,B:r[0]*x,C:s[0]*x};return v[ask[0]]+(ask[1]?v[ask[1]]:0)}};
}
function gEki(){
  const x=R.int(5,40),k=R.int(2,15),t=R.int(1,2);
  if(t===1){const S=2*x+k;
    return{id:`eki1 ${x},${k}`,tur:'son',q:`Eki sannıń qosındısı $${S}$. Biri ekinshisinen $${k}$ ge úlken. Kishi sandı tabıń.`,javob:x,
      yordam:['Kishi sandı $x$ dep alıń, úlkeni $x + '+k+'$.',`$x + x + ${k} = ${S}$`],yechim:[`$2x + ${k} = ${S}$ → $2x = ${S-k}$ → $x = ${x}$`],check(){return (S-k)/2}}}
  const m=R.int(2,5),S=x+m*x;
  return{id:`eki2 ${x},${m}`,tur:'son',q:`Eki sannıń qosındısı $${S}$. Biri ekinshisinen $${m}$ ese úlken. Úlken sandı tabıń.`,javob:m*x,
    yordam:[`Kishi san $x$, úlkeni $${m}x$.`,`$x + ${m}x = ${S}$`],yechim:[`$${m+1}x = ${S}$ → $x = ${x}$`,`Úlkeni: $${m} * ${x} = ${m*x}$`],check(){return S/(m+1)*m}};
}
function gSoz(){
  const a=R.int(2,9),b=R.int(2,20);
  const items=R.shuffle([
    [`$x$ tan $${b}$ ge artıq`,`x + ${b}`,x=>x+b],[`$x$ tan $${b}$ ge kem`,`x - ${b}`,x=>x-b],[`$x$ tan $${a}$ ese kóp`,`${a}x`,x=>a*x],[`$x$ tıń yarımı`,`{x/2}`,x=>x/2],[`$x$ tıń $${a}$ ese kóbeytilgeninen $${b}$ kem`,`${a}x - ${b}`,x=>a*x-b]]);
  const it=items[0],bads=[[`${b}x`,x=>b*x],[`x - ${b}`,x=>x-b],[`x + ${b}`,x=>x+b],[`${a}x`,x=>a*x],[`{x/2}`,x=>x/2],[`${a}x + ${b}`,x=>a*x+b],[`${a}(x - ${b})`,x=>a*(x-b)],[`x + ${a}`,x=>x+a]];
  const vs=[[it[1],it[2]]];for(const bd of R.shuffle(bads)){if(vs.length>=4)break;if(vs.some(v=>v[0]===bd[0])||[1.7,3.2].every(x=>Math.abs(bd[1](x)-it[2](x))<1e-9))continue;vs.push(bd)}
  const o=R.shuffle(vs);
  return{id:'soz '+it[0],tur:'tanla',q:`«${it[0]}» degendi ańlatpa menen jazıń.`,variantlar:o.map(v=>'$'+v[0]+'$'),javob:o.indexOf(vs[0]),
    yordam:['«… ge artıq / qımbat» → $+$; «… ge kem / arzan» → $-$; «… ese kóp» → kóbeytiw; «yarımı» → $: 2$.'],
    yechim:[`«${it[0]}» → $${it[1]}$`],check(){return o.findIndex(v=>[1.7,3.2].every(x=>Math.abs(v[1](x)-it[2](x))<1e-9))}};
}
function gChsb(){
  const b=R.pick([gUlush,gChipta])();if(b.tur==='tanla')return b;
  const a=b.javob;let o=[a,a+2,a-2,a+4].filter((v,i,s)=>v>0&&s.indexOf(v)===i);while(o.length<4)o.push(a+o.length*5);
  o=R.shuffle(o.slice(0,4));const bc=b.check;
  return Object.assign({},b,{id:'chsb '+b.id,tur:'tanla',variantlar:o.map(v=>'$'+num(v)+'$'),javob:o.indexOf(a),check(){const v=bc();return o.findIndex(x=>Math.abs(x-v)<1e-6)}});
}

CHSB.modul({
  id:'6-M11',sinf:'6',nom:'Tekstten ańlatpa hám teńleme',savol:[11,20],darslik:'4.9, 5.3',
  maqsad:'Másele tekstin matematika tiline «awdarıwdı» úyrenemiz: «$y$ swm qımbat» → $+ y$, «$1,5$ ese» → $* 1,5$, «yarımı» → $: 2$. Hámmesin <b>bir</b> belgisiz arqalı ańlatıp, teńleme dúzemiz.',
  oldingi:['Qawsırmanı ashıw, uqsas aǵzalar','Sızıqlı teńlemeni sheshiw'],
  tushuntir:[
    {s:'Sózlik: tekst → ámel',h:`<p class="big">Tekstti «awdarıw»</p>
      <p class="k" data-k="1">«$y$ swm qımbat» → $+ y$; &nbsp; «$5$ ke kem» → $- 5$</p>
      <p class="k" data-k="2">«$1,5$ ese kóp» → $* 1,5$; &nbsp; «yarımına teń» → $: 2$ yamasa $* 0,5$</p>
      <p class="k" data-k="3">«$3$ biletiniń bahası» → $3 * (…)$ — <b>pútkil</b> baha qawsırmaǵa!</p>
      <div class="k rule" data-k="3">Baha ańlatpa bolsa, onı sanǵa kóbeytkende <b>qawsırma</b> qoyıń: $3(3x + 1500)$.</div>`,n:3},
    {s:'Bilet máselesi',h:`<p class="big">Ápiwayı bilet: $3x + 1500$. Ekspress: $y$ swm qımbat. $3$ ápiwayı + $1$ ekspress = ?</p>
      <p class="k" data-k="1">Ekspress bilet: <span class="blk lit">$3x + 1500 + y$</span>.</p>
      <p class="k" data-k="2">$3(3x + 1500) + (3x + 1500 + y)$</p>
      <p class="k" data-k="3">$= 9x + 4500 + 3x + 1500 + y = 12x + y + 6000$</p>
      <div class="k rule" data-k="3">Tekseriw: $4$ bilet alındı → $x$ tıń koefficienti $4 * 3 = 12$; $y$ tek bir ret (bir ekspress).</div>`,n:3},
    {s:'Bir belgisiz arqalı hámmesi',h:`<p class="big">Jámi $36$ jolawshı. Balalar = hayallar × $1,5$; erler = hayallardıń yarımı.</p>
      <p class="k" data-k="1">Basqalar <b>kimge</b> salıstırılǵan? Hayallarǵa → hayallar $= x$.</p>
      <p class="k" data-k="2">Balalar $1,5x$, erler $0,5x$. Teńleme: $x + 1,5x + 0,5x = 36$.</p>
      <p class="k" data-k="3">$3x = 36$ → $x = 12$. Balalar $18$, erler $6$. Hayallar + balalar $= 30$.</p>
      <div class="k rule" data-k="3">$x$ etip <b>basqalar salıstırılǵan</b> shamanı alıń. Soraw ne edi — sońında qayta oqıń!</div>`,n:3}
  ],
  misol:[
    {masala:'Klasta $42$ oqıwshı. Uldar sanı qızlar sanınıń $1,5$ ese kóbeyine, jańa kelgenler qızlardıń yarımına teń. Uldar neshew?',qadamlar:[
      {t:'men',h:'Uldar hám jańa kelgenler qızlarǵa salıstırılǵan → qızlar $= x$, uldar $1,5x$, jańa kelgenler $0,5x$.'},
      {t:'birge',h:'$x + 1,5x + 0,5x = 42$',q:{q:'$x$ tıń koefficientleriniń qosındısı = ?',javob:3}},
      {t:'birge',h:'$3x = 42$',q:{q:'$x = $ ?',javob:14}},
      {t:'oz',h:'Soraw uldar haqqında edi!',q:{q:'Uldar $= 1,5 * 14 = $ ?',javob:21}}]},
    {masala:'Ruchka $a$ swm, dápter ruchkadan $200$ swm qımbat. $2$ ruchka hám $3$ dápter qansha turadı?',qadamlar:[
      {t:'men',h:'Dápter: $a + 200$. Jámi: $2a + 3(a + 200)$.'},
      {t:'birge',h:'Qawsırmanı ashıń.',q:{q:'$a$ nıń koefficienti = ?',javob:5}},
      {t:'oz',h:'Azat aǵza:',q:{q:'$3 * 200 = $ ?',javob:600}}]}
  ],
  xato:[
    {masala:'Bilet $2x + 1000$, VIP bilet $y$ swm qımbat. $2$ ápiwayı + $1$ VIP = ?',qatorlar:['VIP: $2x + 1000 + y$','Jámi: $2 * 2x + 1000 + 2x + 1000 + y$','$= 6x + y + 2000$'],xatoQator:1,
     yordam:'$2$ bilettiń bahası — $2 * 2x + 1000$ be?',izoh:'Pútkil baha qawsırmaǵa: $2(2x + 1000) = 4x + 2000$. Juwap: $6x + y + 3000$.'},
    {masala:'Jámi $36$. Balalar hayallardan $1,5$ ese kóp, erler hayallardıń yarımı. Hayallar + balalar = ?',qatorlar:['$x + 1,5x + 0,5x = 36$','$x = 12$','Juwap: $12$'],xatoQator:2,
     yordam:'Soraw neni soradı?',izoh:'$12$ — tek hayallar. Hayallar + balalar $= 12 + 18 = 30$.'}
  ],
  tekshir:[gSoz,gEki,gUlush],
  diag:[gChsb],
  mashq:[{d:1,g:gSoz},{d:1,g:gEki},{d:2,g:gChipta},{d:2,g:gUlush},{d:3,g:gChsb}],
  yakuniy:[gSoz,gEki,gChipta,gUlush],
  _gen:{gSoz,gEki,gChipta,gUlush,gChsb}
});
})();

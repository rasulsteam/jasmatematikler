/* 6-M3 Periodlı bólshekler — 4-, 5-, 6-, 8-sorawlar */
(function(){
const {R,num,gcd}=CHSB;
const F=(a,b)=>`{${a}/${b}}`;
/* múyeshlep bóliw: p/q -> {w:pútin, pre:period aldındaǵı cifrlar, rep:period} */
function per(p,q){const w=Math.floor(p/q),at={};let r=p%q,s='';while(r&&!(r in at)){at[r]=s.length;r*=10;s+=Math.floor(r/q);r%=q}
  return r?{w,pre:s.slice(0,at[r]),rep:s.slice(at[r])}:{w,pre:s,rep:''}}
const jaz=x=>`${x.w}${x.pre||x.rep?',':''}${x.pre}${x.rep?'('+x.rep+')':''}`;
const qis=(p,q)=>{const g=gcd(p,q);return[p/g,q/g]};
/* onlıq jazıwdıń birinshi 14 cifrı: "1,37(4)" -> "1,37444444444444" ; jazıwdı salıstırıw ushın */
const jay=t=>{const m=t.match(/^(\d+),(\d*)(?:\((\d+)\))?$/);let z=m[2];while(z.length<14)z+=m[3]||'0';return m[1]+','+z.slice(0,14)};
const tort=(d,xs)=>{const o=[d];for(const x of xs)if(o.length<4&&!o.some(y=>jay(y)===jay(x)))o.push(x);return R.shuffle(o)};
const bolJay=(p,q)=>{let r=p%q,s='';for(let i=0;i<14;i++){r*=10;s+=Math.floor(r/q);r%=q}return Math.floor(p/q)+','+s};

function gJaz(){
  const q=R.pick([3,9,11,33,37,27,6,12,15,22]);let p,x;do{p=R.int(1,q*2-1);x=per(p,q)}while(gcd(p,q)>1||!x.rep);
  const d=jaz(x),r=x.rep,w=x.w,e=x.pre;
  const o=tort(d,[`${w},${e}${r}`,e?`${w},(${e}${r})`:`${w},0(${r})`,r.length>1?`${w},${e}(${r.split('').reverse().join('')})`:`${w},${e}(${(+r+1)%9+1})`,`${w+1},${e}(${r})`,`${w},${e}${r}${r}`,`${w+2},${e}(${r})`]);
  return{id:`jaz ${p}/${q}`,tur:'tanla',q:`$${F(p,q)}$ bólshegin onlıq bólshek túrinde jazıń.`,variantlar:o.map(t=>`$${t}$`),javob:o.indexOf(d),
    yordam:[`$${p}$ ti $${q}$ ge múyeshlep bóliń. Qaldıq qaytalansa — cifrlar da qaytalanadı.`],
    yechim:[`$${p} : ${q} = ${w},${e}${r.repeat(Math.max(2,Math.ceil(4/r.length)))}…$`,`Qaytalanıwshı bólegi (period): $${r}$ → $${d}$`],
    check(){return o.findIndex(t=>t.includes('(')&&jay(t)===bolJay(p,q))}};
}
function gCifr(){
  const q=R.pick([7,11,13,27,33,37,41,101]);let p,x;do{p=R.int(1,q-1);x=per(p,q)}while(gcd(p,q)>1||new Set(x.rep).size<2);
  const n=R.int(20,600),L=x.rep.length,k=n%L,c=+x.rep[(n-1)%L];
  return{id:`cifr ${p}/${q} #${n}`,tur:'son',q:`$${F(p,q)}$ bólshekti onlıq bólshek túrinde jazıń hám útirden keyingi $${n}$-orında turǵan cifrdı anıqlań.`,javob:c,
    yordam:[`Aldın periodtı tabıń: $${F(p,q)} = ${jaz(x)}$. Periodta $${L}$ cifr bar.`,`$${n}$ di $${L}$ ge qaldıqlı bóliń: qaldıq $${k}$. ${k?`Demek periodtıń $${k}$-cifrı.`:'Qaldıq $0$ — periodtıń <b>aqırǵı</b> cifrı.'}`],
    yechim:[`$${F(p,q)} = ${jaz(x)}$, period uzınlıǵı $${L}$`,`$${n} : ${L} = ${Math.floor(n/L)}$ (qaldıq $${k}$)`,k?`Periodtıń $${k}$-cifrı: $${c}$`:`Qaldıq $0$ → periodtıń aqırǵı cifrı: $${c}$`],
    check(){let r=p,d=0;for(let i=0;i<n;i++){r*=10;d=Math.floor(r/q);r%=q}return d}};
}
function gShekli(){
  const ok=[8,16,20,25,40,50,32,125,80],no=[6,7,9,11,12,13,14,15,18,22,24,30,35,45];
  const pk=q=>{let p;do{p=R.int(1,q-1)}while(gcd(p,q)>1);return[p,q]};
  const sh=R.pick([true,false]),A=pk(R.pick(sh?ok:no)),B=R.shuffle(sh?no:ok).slice(0,3).map(pk),o=R.shuffle([A,...B]);
  return{id:`shekli ${sh?1:0} ${A.join('/')}`,tur:'tanla',q:sh?'Qaysı bólshek <b>shekli</b> onlıq bólshek boladı?':'Qaysı bólshek <b>sheksiz periodlı</b> onlıq bólshek boladı?',variantlar:o.map(v=>`$${F(v[0],v[1])}$`),javob:o.indexOf(A),
    yordam:['Bólimdi ápiwayı kóbeytiwshilerge jikleń. Tek $2$ hám $5$ bolsa — shekli.'],
    yechim:[`Bólimi $${A[1]}$: ${sh?'tek $2$ hám $5$ kóbeytiwshilerinen ibarat → shekli.':'$2$ hám $5$ ten basqa ápiwayı kóbeytiwshisi bar → sheksiz periodlı.'}`],
    check(){return o.findIndex(v=>!per(...v).rep===sh)}};
}
function gBolshek(){
  const L=R.pick([1,2,2]),M=L===1?9:99;let n;do{n=R.int(1,M-1)}while(L===2&&n%11===0);
  const s=String(n).padStart(L,'0'),[p,q]=qis(n,M),w=R.pick([0,0,1,2]);
  return{id:`bolshek ${w},(${s})`,tur:'son',q:`$${w},(${s})$ sanın ápiwayı bólshek túrinde jazıń.<div class="small mut">Bılay jazıń: 5/11 yamasa 2 1/3</div>`,javob:w+p/q,
    yordam:[`Periodta $${L}$ cifr bar → bólimde $${L}$ dana toǵız: $${M}$.`,`$0,(${s}) = ${F(n,M)}$${p!==n?', endi qısqartıń':''}${w?`, pútin bólimi $${w}$`:''}.`],
    yechim:[`$0,(${s}) = ${F(n,M)}${p!==n?` = ${F(p,q)}`:''}$`,...(w?[`Juwap: $${w}${F(p,q)}$`]:[])],check(){return +(w+'.'+s.repeat(16/L))}};
}
function gOnliq(){
  const z=R.pick([2,3,4]),k=10**z;let n;do{n=R.int(11,k*3)}while(n%10===0);
  return{id:`onliq ${n}/${k}`,tur:'son',q:`Onlıq bólshek túrinde jazıń: $${F(n,k)}$`,javob:n/k,
    yordam:[`Bólimde $${z}$ nol bar → útirden keyin $${z}$ cifr turıwı kerek.`,'Cifr jetpese, aldına nol qoyıladı.'],
    yechim:[`$${F(n,k)} = ${num(n/k)}$`],check(){return +(n+'e-'+z)}};
}
function gTas(){
  const mk=ok=>{const z=R.pick([1,2,3,4]),k=10**z;let n;do{n=R.int(11,z>2?900:k*9)}while(n%10===0||String(n)[0]===String(n)[1]);const t=n/k;
    if(ok)return[`$${F(n,k)} = ${num(t)}${R.pick(['','0'])}$`,true];
    const a=String(n).split('');let f;if(R.pick([true,false])){[a[0],a[1]]=[a[1],a[0]];f=+a.join('')/k}else f=t*R.pick([10,0.1]);
    return[`$${F(n,k)} = ${num(+f.toFixed(8))}$`,false]};
  let B,S;do{B=[0,1,2].map(()=>R.pick([true,false]));S=B.map(mk)}while(S.some(s=>!/= \d+,/.test(s[0])));
  const t=b=>b.map((v,i)=>`${i+1}-${v?'durıs':'nadurıs'}`).join(', '),all=[];for(let i=0;i<8;i++)all.push([!!(i&1),!!(i&2),!!(i&4)]);
  const d=t(B),o=R.shuffle([d,...R.shuffle(all.map(t).filter(x=>x!==d)).slice(0,3)]);
  return{id:'tas '+S.map(s=>s[0].replace(/[${}]/g,'')).join('; '),tur:'tanla',q:`Tastıyıqlawlardıń durıs yaki nadurıs ekenligin anıqlań:${S.map((s,i)=>`<div style="margin:6px 0">${i+1}) ${s[0]}</div>`).join('')}`,variantlar:o,javob:o.indexOf(d),
    yordam:['Bólimde neshe nol bolsa, útirden keyin sonsha cifr boladı. Aqırǵı nol sandı ózgertpeydi: $2,50 = 2,5$.'],
    yechim:S.map(s=>{const m=s[0].match(/\{(\d+)\/(\d+)\}/);return `${s[1]?`${s[0]} — durıs`:`nadurıs, durısı: $${m[0]} = ${num(m[1]/m[2])}$`}`}),
    check(){return o.indexOf(t(S.map(s=>{const m=s[0].match(/\{(\d+)\/(\d+)\} = ([\d,]+)/);return Math.abs(m[1]/m[2]-+m[3].replace(',','.'))<1e-10})))}};
}
function gAralas(){
  const L1=R.pick([1,2]),L2=L1===1?R.pick([1,2]):1;let a,b,w,N,Q;
  do{a=R.int(1,10**L1-1);b=R.int(1,10**L2-2);w=R.int(0,3);Q=(10**L2-1)*10**L1;N=w*Q+(a*10**L2+b)-a}while(L2===2&&b%11===0||a%10===b%10||N%10===0);
  const A=String(a).padStart(L1,'0'),B=String(b).padStart(L2,'0'),d=`${w},${A}(${B})`,rv=(A+B).split('').reverse().join('');
  const o=tort(d,[`${w},(${A}${B})`,`${w},${rv.slice(0,L1)}(${rv.slice(L1)})`,L1===2?`${w},${A[0]}(${A[1]}${B})`:`${w},0${A}(${B})`,`${w},${B}(${A})`,`${w+1},${A}(${B})`,`${w+2},${A}(${B})`]);
  return{id:`aralas ${N}/${Q}`,tur:'tanla',q:`$${F(N,Q)}$ sanınıń sheksiz periodlı onlıq bólshek túri qaysı juwapta durıs berilgen?`,variantlar:o.map(t=>`$${t}$`),javob:o.indexOf(d),
    yordam:[`Bólimi $${Q}$: $${L2}$ dana toǵız → periodta $${L2}$ cifr; $${L1}$ dana nol → útir menen period arasında $${L1}$ cifr.`,'Yamasa alımdı bólimge múyeshlep bóliń.'],
    yechim:[`Bólim $${Q}$ → periodta $${L2}$ cifr, onıń aldında $${L1}$ cifr`,`$${N} : ${Q} = ${w},${A}${B.repeat(3)}… = ${d}$`],
    check(){return o.findIndex(t=>jay(t)===bolJay(N,Q))}};
}
function gKart(){
  let a,b,x;do{a=R.int(4,6);b=R.int(a+1,8);x=R.int(b+1,9)}while((a+b+x)%9===0||x>9||b>8);
  const S=a+b+x,w=6+Math.floor(S/9),r=S%9;
  return{id:`kart ${a},${b},${x}`,tur:'son',q:`$1$, $2$, $3$, $${a}$, $${b}$ hám $x$ cifrları jazılǵan kartochkalar úsh oqıwshıǵa ekewden tarqatıldı: hárbir oqıwshıda $1$, $2$, $3$ cifrlarınan birewi hám $${a}$, $${b}$, $x$ ($x > ${b}$) cifrlarınan birewi bar. Hárbir oqıwshı óz eki cifrınan $1$ den úlken hám $4$ ten kishi bolǵan <b>eń úlken</b> periodlı onlıq bólshek dúzdi. Úsh sannıń qosındısı $${w},(${r})$ ge teń. $x$ ti tabıń.`,javob:x,
    yordam:[`Cifrları $1$ hám $${a}$ bolǵan oqıwshı $1,(${a})$ ti dúzedi: pútin bólimi kishi cifr, úlken cifr — periodta.`,`Pútin bólimleri: $1 + 2 + 3 = 6$. Periodları: $ {${a} + ${b} + x/9}$.`],
    yechim:[`Hárbir sannıń pútin bólimi — $1$, $2$ yamasa $3$, al $0,(c) = {c/9}$`,`$6 + {${a} + ${b} + x/9} = ${w},(${r}) = ${w}${F(r,9)}$`,`$${a} + ${b} + x = ${S}$ → $x = ${x}$`],
    check(){for(let y=b+1;y<=9;y++)if(Math.abs(6+(a+b+y)/9-(w+r/9))<1e-9)return y;return -1}};
}

CHSB.modul({
  id:'6-M3',sinf:'6',nom:'Periodlı bólshekler',savol:[4,5,6,8],darslik:'3.6–3.7',
  maqsad:'Ápiwayı bólshekti onlıq bólshekke aylandırıwdı, periodtı tabıwdı, útirden keyingi qálegen orındaǵı cifrdı anıqlawdı hám periodlı bólshekti ápiwayı bólshekke aylandırıwdı úyrenemiz.',
  oldingi:['Múyeshlep bóliw','Qaldıqlı bóliw: $17 : 5 = 3$ (qaldıq $2$)'],
  tushuntir:[
    {s:'Qaldıq qaytalansa — cifrlar da qaytalanadı',h:`<p class="big">$2 : 11 = ?$</p>
      <p class="k" data-k="1">$20 : 11 = 1$ (qaldıq $9$)</p>
      <p class="k" data-k="2">$90 : 11 = 8$ (qaldıq $2$) — qaldıq $2$ <b>qaytıp keldi!</b></p>
      <p class="k" data-k="3">Demek cifrlar qaytalanadı: $0,181818… = 0,(18)$.</p>
      <div class="k rule" data-k="3">Qaytalanıwshı cifrlar toparı — <b>period</b>, ol qawsırmaǵa alınadı: $0,(18)$.</div>`,n:3},
    {s:'Shekli me yamasa sheksiz be?',h:`<p class="k" data-k="1">$3 : 8$. Bólimi $8 = 2 * 2 * 2$ → $0,375$ — shekli.</p>
      <p class="k" data-k="2">$7 : 20$. Bólimi $20 = 2 * 2 * 5$ → $0,35$ — shekli.</p>
      <p class="k" data-k="3">$5 : 6$. Bólimi $6 = 2 * 3$ → $0,8333… = 0,8(3)$ — sheksiz.</p>
      <div class="k rule" data-k="3">Qısqarmaytuǵın bólshektiń bóliminde tek $2$ hám $5$ bolsa — <b>shekli</b>, basqa ápiwayı san bolsa — <b>sheksiz periodlı</b>.</div>`,n:3},
    {s:'504-orında qaysı cifr tur?',h:`<p class="big">$2 : 41 = 0,(04878)$</p>
      <p class="k" data-k="1">Periodta $5$ cifr bar. Olar $5$, $10$, $15$, … orınlarda tawsıladı.</p>
      <p class="k" data-k="2">$504 : 5 = 100$ (qaldıq $4$) → $100$ tolıq period, jáne $4$ cifr.</p>
      <p class="k" data-k="3">Period: 0, 4, 8, <b>7</b>, 8 → $4$-cifrı: $7$.</p>
      <div class="k rule" data-k="4">Orın nomerin period uzınlıǵına bóliń. <b>Qaldıq</b> — periodtaǵı orın. Qaldıq $0$ bolsa — periodtıń <b>aqırǵı</b> cifrı.</div>`,n:4},
    {s:'Periodlı bólshekten ápiwayı bólshekke',h:`<p class="k" data-k="1">$0,(4) = {4/9}$; $0,(36) = {36/99} = {4/11}$.</p>
      <p class="k" data-k="2">Period aldında cifr bolsa: $1,37(4) = {1374 - 137/900} = {1237/900}$.</p>
      <p class="k" data-k="3">$900$: bir toǵız — periodta $1$ cifr; eki nol — period aldında $2$ cifr.</p>
      <div class="k rule" data-k="3">Bólimde: periodta neshe cifr bolsa, sonsha <b>toǵız</b>; period aldında neshe cifr bolsa, sonsha <b>nol</b>.</div>`,n:3}
  ],
  misol:[
    {masala:'${5/37}$ bólshegin onlıq túrde jazıp, útirden keyingi $100$-cifrdı tabıń.',qadamlar:[
      {t:'men',h:'Bólemiz: $50 : 37 = 1$ (qaldıq $13$), $130 : 37 = 3$ (qaldıq $19$), $190 : 37 = 5$ (qaldıq $5$). Qaldıq $5$ qaytalandı.'},
      {t:'birge',h:'${5/37} = 0,(135)$. Periodta neshe cifr bar?',q:{q:'Period uzınlıǵı = ?',javob:3}},
      {t:'birge',h:'$100$ di $3$ ke qaldıqlı bólemiz.',q:{q:'$100 : 3$, qaldıq = ?',javob:1,yordam:['$3 * 33 = 99$']}},
      {t:'oz',h:'$135$ periodınıń $1$-cifrı:',q:{q:'$100$-orındaǵı cifr = ?',javob:1}}]},
    {masala:'$0,(45)$ ti ápiwayı bólshekke aylandırıń.',qadamlar:[
      {t:'men',h:'Periodta $2$ cifr → bólimde eki toǵız: ${45/99}$.'},
      {t:'birge',h:'Alım hám bólim qaysı eń úlken sanǵa bólinedi?',q:{q:'$45$ hám $99$ — eń úlken ulıwma bóliwshi = ?',javob:9,yordam:['Ekewi de $9$ ǵa bólinedi.']}},
      {t:'oz',h:'Qısqartıp jazıń (bılay: 5/6).',q:{q:'$0,(45) = $ ?',javob:5/11,yordam:['$45 : 9$ hám $99 : 9$']}}]}
  ],
  xato:[
    {masala:'$0,(27)$ sanınıń útirden keyingi $60$-cifrın tabıń.',qatorlar:['Periodta $2$ cifr bar','$60 : 2 = 30$ (qaldıq $0$)','Qaldıq $0$ → periodtıń birinshi cifrı: $2$'],xatoQator:2,
     yordam:'$2$-orında qaysı cifr tur? $2 : 2$ niń qaldıǵı qansha?',izoh:'Qaldıq $0$ — periodtıń <b>aqırǵı</b> cifrı: $7$.'},
    {masala:'${316/10000}$ ti onlıq bólshek túrinde jazıń.',qatorlar:['Bólimde $4$ nol → útirden keyin $4$ cifr kerek','$316$ da $3$ cifr bar → aldına $1$ nol qoyamız','Juwap: $0,316$'],xatoQator:2,
     yordam:'Útirden keyin neshe cifr shıqtı?',izoh:'Útirden keyin $4$ cifr bolıwı kerek: $0,0316$.'}
  ],
  tekshir:[gJaz,gCifr,gBolshek],
  diag:[gAralas],
  mashq:[{d:1,g:gOnliq},{d:1,g:gJaz},{d:1,g:gTas},{d:2,g:gShekli},{d:2,g:gBolshek},{d:2,g:gAralas},{d:3,g:gCifr},{d:3,g:gKart}],
  yakuniy:[gJaz,gCifr,gBolshek,gAralas,gTas,gKart],
  _gen:{gJaz,gCifr,gShekli,gBolshek,gOnliq,gTas,gAralas,gKart}
});
})();

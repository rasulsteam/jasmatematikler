/* 6-M2 Sannıń bólegi — CHSB-2, 2-soraw (BSB-4.5: 17%) */
(function(){
const {R,num,gcd}=CHSB;
const coprime=b=>{const a=[];for(let i=1;i<b;i++)if(gcd(i,b)===1)a.push(i);return R.pick(a)};
const F=(a,b)=>`{${a}/${b}}`;

/* --- jolaq modeli (SVG) --- */
function barSVG(o){
  const W=640,x0=20,w=600,y=o.top?46:20,h=56,n=o.n||1,pw=w/n;let s=`<svg class="svg" viewBox="0 0 ${W} ${y+h+(o.brace?60:24)}">`;
  if(o.top)s+=`<text x="${W/2}" y="26" text-anchor="middle" font-size="24">${o.top}</text>`;
  for(let i=0;i<n;i++){const f=o.fill?o.fill(i):'#fff';s+=`<rect x="${x0+i*pw}" y="${y}" width="${pw}" height="${h}" fill="${f}" stroke="#1d2140" stroke-width="${o.split||i===0?3:0}" style="transition:fill .5s"/>`;
    const l=o.label&&o.label(i);if(l)s+=`<text x="${x0+i*pw+pw/2}" y="${y+h/2+8}" text-anchor="middle" font-size="${n>8?18:22}">${l}</text>`}
  s+=`<rect x="${x0}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#1d2140" stroke-width="4" rx="4"/>`;
  if(o.brace){const a=x0+o.brace[0]*pw,b=x0+o.brace[1]*pw,yy=y+h+10;s+=`<path d="M${a+4} ${yy} v10 H${b-4} v-10" fill="none" stroke="#7b5cff" stroke-width="3"/><text x="${(a+b)/2}" y="${yy+36}" text-anchor="middle" font-size="22" fill="#7b5cff">${o.brace[2]}</text>`}
  return s+'</svg>';
}
const GOLD='#ffd23f',CU='#ff8a65',HI='#9fc1ff';

/* --- generatorlar --- */
const ctxQism=[
  (S,a,b)=>`Klasta $${S}$ oqıwshı bar. Olardıń $${F(a,b)}$ bólegi qızlar. Klasta neshe qız bar?`,
  (S,a,b)=>`Jol uzınlıǵı $${S}$ km. Sayaxatshı birinshi kúni joldıń $${F(a,b)}$ bólegin júrdi. Ol neshe km júrdi?`,
  (S,a,b)=>`Kitap $${S}$ betten ibarat. Ayjan kitaptıń $${F(a,b)}$ bólegin oqıdı. Ol neshe bet oqıdı?`,
  (S,a,b)=>`Sannıń $${F(a,b)}$ bólegin tabıń: san $${S}$.`
];
function gQism(){
  const b=R.pick([3,4,5,6,7,8,9,10]),a=coprime(b),k=R.int(2,12),S=b*k,c=R.pick(ctxQism);
  return{id:`qism ${S}·${a}/${b}`,tur:'son',q:c(S,a,b),javob:a*k,
    yordam:[`Aldın 1 bólekti tabıń: pútindi $${b}$ teń bólekke bóliń.`,`1 bólek $= ${S} : ${b} = ${k}$. Bizge $${a}$ bólek kerek.`],
    yechim:[`1 bólek: $${S} : ${b} = ${k}$`,`$${a}$ bólek: $${k} * ${a} = ${a*k}$`]};
}
const ctxQalgan=[
  {t:(S,a,b)=>`Altın hám mıs aralaspasınan islengen zergerlik buyımınıń massası $${S}$ g. Mıs buyım massasınıń $${F(a,b)}$ bólegin quraydı. Buyımda neshe gramm altın bar?`,b:'g'},
  {t:(S,a,b)=>`Klasta $${S}$ oqıwshı bar. Olardıń $${F(a,b)}$ bólegi qızlar. Klasta neshe ul bala bar?`},
  {t:(S,a,b)=>`Baǵda $${S}$ túp aǵash bar. Aǵashlardıń $${F(a,b)}$ bólegi alma, qalǵanı almurt. Neshe túp almurt bar?`},
  {t:(S,a,b)=>`Fermer $${S}$ ga jerdiń $${F(a,b)}$ bólegine biyday ekti. Neshe gektar jer bos qaldı?`}
];
function gQalgan(){
  const b=R.pick([3,4,5,6,7,8,9]),a=coprime(b),k=R.int(2,10),S=b*k,c=R.pick(ctxQalgan);
  return{id:`qalgan ${S}·${a}/${b}`,tur:'son',q:c.t(S,a,b),javob:S-a*k,
    yordam:[`Dıqqat: sorawda <b>qalǵan</b> bólegi soralıp tur! Aldın berilgen bólekti tabıń: $${S} : ${b} * ${a}$.`,`Berilgen bólek $= ${a*k}$. Endi onı pútinnen alıń: $${S} - ${a*k}$.`],
    yechim:[`1 bólek: $${S} : ${b} = ${k}$`,`Berilgen bólek: $${k} * ${a} = ${a*k}$`,`Qalǵanı: $${S} - ${a*k} = ${S-a*k}$ (yamasa $${b-a}$ bólek: $${k} * ${b-a}$)`]};
}
const ctxKeri=[
  (P,a,b)=>`Klastaǵı qızlar sanı $${P}$. Bul barlıq oqıwshılardıń $${F(a,b)}$ bólegi. Klasta neshe oqıwshı bar?`,
  (P,a,b)=>`Sannıń $${F(a,b)}$ bólegi $${P}$ ke teń. Sol sandı tabıń.`,
  (P,a,b)=>`Ayjan kitaptıń $${F(a,b)}$ bólegin, yaǵnıy $${P}$ bet oqıdı. Kitap neshe betten ibarat?`,
  (P,a,b)=>`Bidondaǵı sútiń $${F(a,b)}$ bólegi $${P}$ litr. Bidonda neshe litr sút bar edi?`
];
function gKeri(){
  const b=R.pick([3,4,5,6,7,8,9]),a=R.pick([2,3,4,5].filter(x=>x<b&&gcd(x,b)===1).concat(b>2?[]:[1]))||1,k=R.int(2,9),P=a*k,c=R.pick(ctxKeri);
  return{id:`keri ${P}=${a}/${b}`,tur:'son',q:c(P,a,b),javob:b*k,
    yordam:[`Bul keri másele: bólek belgili, pútin belgisiz. $${a}$ bólek $= ${P}$. Onda 1 bólek neshe?`,`1 bólek $= ${P} : ${a} = ${k}$. Pútin $${b}$ bólekten ibarat.`],
    yechim:[`1 bólek: $${P} : ${a} = ${k}$`,`Pútin: $${k} * ${b} = ${b*k}$`]};
}
function gEki(){
  const b=R.pick([3,4,5]),a=coprime(b),d=R.pick([2,3,4,5]),c=coprime(d),k=R.int(1,4)*2,S=b*d*k;
  const r1=S-S/b*a,day2=r1/d*c,left=r1-day2;
  return{id:`eki ${S} ${a}/${b} ${c}/${d}`,tur:'son',
    q:`Kitap $${S}$ betten ibarat. Ayjan birinshi kúni kitaptıń $${F(a,b)}$ bólegin, ekinshi kúni <b>qalǵan</b> bettiń $${F(c,d)}$ bólegin oqıdı. Neshe bet oqılmay qaldı?`,javob:left,
    yordam:[`Aldın birinshi kúnnen keyin qalǵan betti tabıń: $${S} - ${S} : ${b} * ${a}$.`,`Birinshi kúnnen soń $${r1}$ bet qaldı. Ekinshi kúni onıń $${F(c,d)}$ bólegin oqıdı: $${r1} : ${d} * ${c} = ${day2}$.`],
    yechim:[`1-kúni: $${S} : ${b} * ${a} = ${S/b*a}$ bet; qaldı $${r1}$`,`2-kúni: $${r1} : ${d} * ${c} = ${day2}$ bet`,`Qaldı: $${r1} - ${day2} = ${left}$ bet`]};
}
function gChsb(){
  const b=R.pick([4,5,6,7,8]),a=coprime(b),k=R.int(3,8),T=b*k,ans=T-a*k;
  let opts=[ans,a*k,ans+k,ans-k].filter((v,i,s)=>v>0&&s.indexOf(v)===i);
  while(opts.length<4)opts.push(ans+k*opts.length+1);
  opts=R.shuffle(opts.slice(0,4));
  return{id:`chsb ${T} ${a}/${b}`,tur:'tanla',
    q:`Altın hám mıs aralaspasınan islengen zergerlik buyımınıń massası $${T}$ g. Buyım quramındaǵı mıs onıń ulıwma massasınıń $${F(a,b)}$ bólegin quraydı. Buyım quramında neshe gramm taza altın bar?`,
    variantlar:opts.map(String),javob:opts.indexOf(ans),
    yordam:[`Mıstıń massası: $${T} : ${b} * ${a}$. Al soralǵan — altın!`],
    yechim:[`Mıs: $${T} : ${b} * ${a} = ${a*k}$ g`,`Altın: $${T} - ${a*k} = ${ans}$ g`]};
}

CHSB.modul({
  id:'6-M2',sinf:'6',nom:'Sannıń bólegi',savol:[2],darslik:'Sabaqlıq: bólshekler, 3.10 tekstli máseleler',
  maqsad:'Sannıń berilgen bólegin, <b>qalǵan</b> bólegin hám keri máseleni (bólegi boyınsha pútindi) tabıwdı úyrenemiz. CHSB 2-sorawı: «buyımnıń massası 30 g, mıs $'+F(1,6)+'$ bólegi — altın neshe gramm?»',
  oldingi:['Bólshektiń alımı hám bólimi neni bildiredi','Bóliw hám kóbeytiw kesteleri'],
  tushuntir:[
    {s:'Bólshek — bul teń bólekler',h:`<div class="bx"></div>
      <p class="k" data-k="1">Pútin — $30$ g. Bólimi $6$ → pútindi <b>6 teń bólekke</b> bólemiz.</p>
      <p class="k" data-k="2">Bir bólek: $30 : 6 = 5$ g.</p>
      <p class="k" data-k="3">Mıs — $${F(1,6)}$ bólegi, yaǵnıy <b>1 bólek = 5 g</b>.</p>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=barSVG({n:k>=1?6:1,split:k>=1,top:'Buyım: 30 g',label:i=>k>=2?'5 g':(k<1&&i===0?'':null),fill:i=>k>=3&&i===0?CU:'#fff'})}},
    {s:'Soralǵan ne? Mıs pa, altın ba?',h:`<div class="bx"></div>
      <p class="k" data-k="1">Altın — <b>qalǵan</b> 5 bólek: $5 * 5 = 25$ g.</p>
      <p class="k" data-k="2">Yamasa: $30 - 5 = 25$ g.</p>
      <div class="k rule" data-k="3">Qalǵan bólegi $=$ pútin $-$ berilgen bólek.<br>Bólshek penen: $1 - ${F(1,6)} = ${F(5,6)}$ bólegi.</div>
      <p class="k" data-k="3">⚠ Eń kóp qáte: oqıwshı mıstı (5 g) tawıp, sonı juwap dep jazadı. <b>Sorawdı aqırına shekem oqıń!</b></p>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=barSVG({n:6,split:true,top:'Buyım: 30 g',label:i=>i===0?'mıs':(k>=1?'5 g':''),fill:i=>i===0?CU:(k>=1?GOLD:'#fff'),brace:k>=1?[1,6,'altın: 25 g']:null})}},
    {s:'Ulıwma qaǵıyda',h:`<p>Mısal: $24$ tiń $${F(3,8)}$ bólegi.</p><div class="bx"></div>
      <p class="k" data-k="1">Bólimi $8$ → 8 teń bólek. 1 bólek: $24 : 8 = 3$.</p>
      <p class="k" data-k="2">Alımı $3$ → 3 bólek alamız: $3 * 3 = 9$.</p>
      <div class="k rule" data-k="3">Sannıń $${F('a','b')}$ bólegi $=$ san $: b * a$<br><span class="small">(aldın bólimge bólemiz, keyin alımǵa kóbeytemiz)</span></div>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=barSVG({n:k>=1?8:1,split:k>=1,top:'24',label:i=>k>=1?'3':'',fill:i=>k>=2&&i<3?HI:'#fff',brace:k>=2?[0,3,'3 bólek = 9']:null})}},
    {s:'Keri másele: bólegi belgili, pútin belgisiz',h:`<p>Sannıń $${F(3,5)}$ bólegi $12$ ge teń. San neshe?</p><div class="bx"></div>
      <p class="k" data-k="1">3 bólek $= 12$ → 1 bólek $= 12 : 3 = 4$.</p>
      <p class="k" data-k="2">Pútin — 5 bólek: $4 * 5 = 20$.</p>
      <div class="k rule" data-k="3">Pútin $=$ bólek $: a * b$<br><span class="small">(bul jaǵdayda aldın <b>alımǵa</b> bólemiz, keyin <b>bólimge</b> kóbeytemiz)</span></div>
      <p class="k" data-k="3">Tekseriw: $20 : 5 * 3 = 12$ ✓</p>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=barSVG({n:5,split:true,top:k>=2?'San = 20':'San = ?',label:i=>k>=1?'4':'',fill:i=>i<3?HI:(k>=2?GOLD:'#fff'),brace:[0,3,'3 bólek = 12']})}}
  ],
  misol:[
    {masala:`Zergerlik buyımınıń massası $42$ g. Mıs onıń $${F(2,7)}$ bólegin quraydı. Buyımda neshe gramm altın bar?`,qadamlar:[
      {t:'men',h:`Pútin — $42$ g. Bólimi $7$ → pútindi 7 teń bólekke bólemiz. Soralǵan — <b>altın</b> (qalǵan bólegi).`},
      {t:'birge',h:`1 bólek neshe gramm?`,q:{q:'$42 : 7 = $ ?',javob:6,yordam:['$7$ ge neshe kóbeytsek $42$ shıǵadı?']}},
      {t:'birge',h:`Mıs — 2 bólek. Mıs neshe gramm?`,q:{q:'$6 * 2 = $ ?',javob:12,yordam:['1 bólek $= 6$ g, mıs — 2 bólek.']}},
      {t:'oz',h:`Endi altındı tabıń.`,q:{q:'Altın neshe gramm?',javob:30,yordam:['Altın $=$ pútin $-$ mıs $= 42 - 12$.']}},
      {t:'men',h:`Tekseriw: altın $30$ g + mıs $12$ g $= 42$ g ✓. Altın — 5 bólek: $6 * 5 = 30$ ✓`}]},
    {masala:`Klastaǵı ul balalar sanı $15$. Bul barlıq oqıwshılardıń $${F(3,5)}$ bólegi. Klasta neshe qız bar?`,qadamlar:[
      {t:'men',h:`Bul <b>keri</b> másele: bólegi belgili ($15$), pútin belgisiz. Keyin qızlardı tabamız.`},
      {t:'birge',h:`3 bólek $= 15$. 1 bólek neshe?`,q:{q:'1 bólek = ?',javob:5,yordam:['$15 : 3$']}},
      {t:'oz',h:`Klasta neshe oqıwshı?`,q:{q:'Barlıq oqıwshılar = ?',javob:25,yordam:['Pútin 5 bólekten ibarat: $5 * 5$.']}},
      {t:'oz',h:`Endi qızlar sanın tabıń.`,q:{q:'Qızlar = ?',javob:10,yordam:['Qızlar $=$ barlıǵı $-$ ul balalar.']}}]}
  ],
  xato:[
    {masala:`Buyımnıń massası $30$ g, mıs onıń $${F(1,6)}$ bólegi. Altın neshe gramm?`,
     qatorlar:[`1 bólek: $30 : 6 = 5$ g`,`Mıs: $5 * 1 = 5$ g`,`Juwap: altın $5$ g`],xatoQator:2,
     yordam:'Sorawda ne soralǵan edi?',izoh:`$5$ g — bul <b>mıs</b>. Altın — qalǵan bólegi: $30 - 5 = 25$ g.`},
    {masala:`Sannıń $${F(3,4)}$ bólegi $24$ ke teń. Sandı tabıń.`,
     qatorlar:[`1 bólek: $24 : 4 = 6$`,`San: $6 * 3 = 18$`,`Juwap: $18$`],xatoQator:0,
     yordam:'$24$ — bul neshe bólek?',izoh:`$24$ — bul <b>3 bólek</b> (alımı). Durısı: 1 bólek $= 24 : 3 = 8$, san $= 8 * 4 = 32$. Tekseriw: $32 : 4 * 3 = 24$ ✓`},
    {masala:`Kitap $60$ bet. Birinshi kúni $${F(1,3)}$ bólegin, ekinshi kúni qalǵanınıń $${F(1,2)}$ bólegin oqıdı. Neshe bet qaldı?`,
     qatorlar:[`1-kúni: $60 : 3 = 20$ bet, qaldı $40$`,`2-kúni: $60 : 2 = 30$ bet`,`Qaldı: $40 - 30 = 10$ bet`],xatoQator:1,
     yordam:'2-kúni neniń yarımın oqıdı?',izoh:`2-kúni <b>qalǵan</b> 40 bettiń yarımın oqıdı: $40 : 2 = 20$. Qaldı: $40 - 20 = 20$ bet.`}
  ],
  tekshir:[gQism,gQalgan,gKeri],
  diag:[gChsb],
  mashq:[{d:1,g:gQism},{d:1,g:gQalgan},{d:2,g:gKeri},{d:2,g:gQalgan},{d:3,g:gEki},{d:3,g:gChsb}],
  yakuniy:[gQalgan,gKeri,gEki,gChsb,gQism],
  _gen:{gQism,gQalgan,gKeri,gEki,gChsb}
});
})();

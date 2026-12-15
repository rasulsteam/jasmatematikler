/* 7-A5 Grafikke tiyisli noqat — CHSB-2, 9-soraw */
(function(){
const {R,num}=CHSB;
const pw=(x,n)=>x**n;
const xs=x=>x<0?`(${x})`:`${x}`;
function F(){
  const n=R.pick([1,2,3]),a=R.nz(-5,9),c=R.nz(-9,9);
  const t=n===1?`${a===1?'':a===-1?'-':a}x`:`${a===1?'':a===-1?'-':a}x^${n}`;
  return{n,a,c,s:`y = ${t} ${c<0?'-':'+'} ${Math.abs(c)}`,f:x=>a*pw(x,n)+c,sub:x=>`${a} * ${xs(x)}${n>1?'^'+n:''} ${c<0?'-':'+'} ${Math.abs(c)}`};
}
function gNesh(){
  const G=F();let P,cnt;
  do{P=R.shuffle([-2,-1,0,1,2,3]).slice(0,4).map(x=>{const y=G.f(x),ok=Math.random()<0.55;return[x,ok?y:y+R.pick([-2,-1,1,2,G.a*2||3])]});
    cnt=P.filter(([x,y])=>G.f(x)===y).length}while(cnt===0);
  const list=P.map(([x,y],i)=>`${i+1}) $(${x}; ${y})$`).join('&nbsp;&nbsp; ');
  return{id:'nesh '+G.s+list,tur:'son',q:`Tómendegi noqatlardan neshewi $${G.s}$ funkciyasınıń grafigine tiyisli?<br>${list}`,javob:cnt,
    yordam:['Noqat $(x; y)$ grafikke tiyisli ↔ $x$ tı formulaǵa qoyǵanda dál sol $y$ shıǵadı.',`Mısalı 1): $${G.sub(P[0][0])} = ${G.f(P[0][0])}$`],
    yechim:P.map(([x,y],i)=>`${i+1}) $${G.sub(x)} = ${G.f(x)}$ ${G.f(x)===y?'✓':'≠ '+y+' ✗'}`),
    check(){return P.filter(([x,y])=>Math.abs(G.a*x**G.n+G.c-y)<1e-9).length}};
}
function gTap(){
  const G=F(),x=R.pick([-3,-2,-1,1,2,3]);
  return{id:'tap '+G.s+x,tur:'son',q:`$A(${x}; m)$ noqatı $${G.s}$ funkciyasınıń grafigine tiyisli. $m$ di tabıń.`,javob:G.f(x),
    yordam:['$x = '+x+'$ ti formulaǵa qoyıń. Teris sandı <b>qawsırmaǵa</b> alıń!',`$${G.sub(x)}$`],
    yechim:[`$m = ${G.sub(x)} = ${G.f(x)}$`],check(){return G.a*Math.pow(x,G.n)+G.c}};
}
function gK(){
  const k=R.nz(-6,6),b=R.nz(-9,9),x=R.nz(-4,4),y=k*x+b;
  return{id:`k ${b},${x},${y}`,tur:'son',q:`$y = kx ${b<0?'-':'+'} ${Math.abs(b)}$ funkciyasınıń grafigi $M(${x}; ${y})$ noqatı arqalı ótedi. $k$ nı tabıń.`,javob:k,
    yordam:[`Noqattı qoyıń: $${y} = k * ${xs(x)} ${b<0?'-':'+'} ${Math.abs(b)}$.`,`$${x}k = ${y} ${b<0?'+':'-'} ${Math.abs(b)} = ${y-b}$`],
    yechim:[`$${y} = ${x}k ${b<0?'-':'+'} ${Math.abs(b)}$`,`$${x}k = ${y-b}$ → $k = ${k}$`],check(){return (y-b)/x}};
}
function gIa(){
  const G=F(),x=R.pick([-2,-1,1,2]),yr=G.f(x),ok=Math.random()<0.5,y=ok?yr:-yr||yr+3;
  const o=['Awa, tiyisli','Yaq, tiyisli emes'];
  return{id:'ia '+G.s+x+y,tur:'tanla',q:`$B(${x}; ${y})$ noqatı $${G.s}$ funkciyasınıń grafigine tiyisli me?`,variantlar:o,javob:yr===y?0:1,
    yordam:[`$x = ${x}$ ti qoyıp, $y$ ti esaplań hám $${y}$ penen salıstırıń.`],
    yechim:[`$${G.sub(x)} = ${yr}$ ${yr===y?'= '+y+' → tiyisli':'≠ '+y+' → tiyisli emes'}`],check(){return Math.abs(G.a*x**G.n+G.c-y)<1e-9?0:1}};
}
function gChsb(){
  const b=gNesh(),a=b.javob;let o=[1,2,3,4];
  return Object.assign({},b,{id:'chsb '+b.id,tur:'tanla',variantlar:o.map(v=>'$'+v+'$'),javob:o.indexOf(a),check(){return o.indexOf(b.check())}});
}

CHSB.modul({
  id:'7-A5',sinf:'7',nom:'Grafikke tiyisli noqat',savol:[9],darslik:'Algebra 4.1, 4.6',
  maqsad:'Noqattıń funkciya grafigine tiyisli ekenin formulaǵa qoyıp tekseriwdi úyrenemiz. Eń kóp qátelik — teris sandı dárejege kóteriwde: $(-1)^3 = -1$, $(-2)^2 = 4$.',
  oldingi:['Teris sannıń dárejesi','Ańlatpanıń mánisin esaplaw'],
  tushuntir:[
    {s:'Qoyıp tekseriw',h:`<p class="big">$y = 9x^3 + 2$ &nbsp; $(1; 11)$ tiyisli me?</p>
      <p class="k" data-k="1">$x = 1$ ti qoyamız: $9 * 1^3 + 2 = 11$.</p>
      <p class="k" data-k="2">Shıqqan $11$ = noqattıń $y$ i $11$ → <b>tiyisli</b> ✓</p>
      <div class="k rule" data-k="2">$(x; y)$ grafikke tiyisli ↔ formulaǵa $x$ tı qoyǵanda <b>dál sol</b> $y$ shıǵadı.</div>`,n:2},
    {s:'Teris sanlar — qawsırmaǵa!',h:`<p class="big">$(-1; -7)$ hám $(2; 72)$</p>
      <p class="k" data-k="1">$9 * (-1)^3 + 2 = 9 * (-1) + 2 = -7$ ✓ (taq dáreje — belgi saqlanadı).</p>
      <p class="k" data-k="2">$9 * 2^3 + 2 = 9 * 8 + 2 = 74 ≠ 72$ ✗</p>
      <p class="k" data-k="3">$(0; 2)$: $9 * 0 + 2 = 2$ ✓. Jámi: $3$ noqat tiyisli.</p>
      <div class="k rule" data-k="3">Jup dáreje: $(-2)^2 = 4 > 0$; taq dáreje: $(-2)^3 = -8 < 0$. Dáreje <b>aldın</b>, keyin kóbeytiw.</div>`,n:3},
    {s:'Belgisiz koefficient',h:`<p class="big">$y = kx + 3$ grafigi $(2; 11)$ arqalı ótedi. $k = ?$</p>
      <p class="k" data-k="1">Noqattı qoyamız: $11 = k * 2 + 3$.</p>
      <p class="k" data-k="2">$2k = 8$ → $k = 4$.</p>
      <div class="k rule" data-k="2">Noqat tiyisli → onıń koordinataları formulanı <b>durıs teńlikke</b> aylandıradı → teńleme.</div>`,n:2}
  ],
  misol:[
    {masala:'$y = -2x^2 + 5$. $(-3; m)$ grafikke tiyisli. $m = ?$',qadamlar:[
      {t:'men',h:'Qoyamız: $-2 * (-3)^2 + 5$.'},
      {t:'birge',h:'Aldın dáreje:',q:{q:'$(-3)^2 = $ ?',javob:9}},
      {t:'birge',h:'$-2 * 9$',q:{q:'$-2 * 9 = $ ?',javob:-18}},
      {t:'oz',h:'',q:{q:'$m = -18 + 5 = $ ?',javob:-13}}]},
    {masala:'$y = kx - 4$ grafigi $(-2; 6)$ arqalı ótedi.',qadamlar:[
      {t:'men',h:'$6 = k * (-2) - 4$.'},
      {t:'birge',h:'$-2k = 6 + 4$',q:{q:'$-2k = $ ?',javob:10}},
      {t:'oz',h:'',q:{q:'$k = $ ?',javob:-5}}]}
  ],
  xato:[
    {masala:'$y = 3x^2 - 1$. $(-2; -13)$ tiyisli me?',qatorlar:['$3 * (-2)^2 - 1$','$= 3 * (-4) - 1 = -13$','Tiyisli'],xatoQator:1,
     yordam:'$(-2)^2$ teris pe?',izoh:'$(-2)^2 = 4$. $3 * 4 - 1 = 11 ≠ -13$ → tiyisli emes.'},
    {masala:'$y = 2x^3$. $(-1; 2)$ tiyisli me?',qatorlar:['$2 * (-1)^3 = 2 * 1 = 2$','Tiyisli'],xatoQator:0,
     yordam:'Taq dárejede teris san…',izoh:'$(-1)^3 = -1$, $2 * (-1) = -2 ≠ 2$ → tiyisli emes.'}
  ],
  tekshir:[gIa,gTap,gK],
  diag:[gChsb],
  mashq:[{d:1,g:gIa},{d:1,g:gTap},{d:2,g:gK},{d:2,g:gNesh},{d:3,g:gChsb}],
  yakuniy:[gTap,gK,gNesh,gIa],
  _gen:{gNesh,gTap,gK,gIa,gChsb}
});
})();

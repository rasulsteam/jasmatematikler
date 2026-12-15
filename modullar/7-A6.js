/* 7-A6 Sızıqlı funkciya turmısta — CHSB-2, 10- hám 11-sorawlar */
(function(){
const {R,num}=CHSB;
const r2=v=>+v.toFixed(8);
/* grafik: lines=[{f, x0, x1, color, name}], pts=[[x,y,label]] */
function graph({X,Y,dx,dy,lines,pts,xl='x',yl='y'}){
  const W=300,H=220,L=36,B=28,sx=v=>L+v/X*(W-L-12),sy=v=>H-B-v/Y*(H-B-12);
  let g=`<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;display:block;margin:8px auto;background:#fff;border:2px solid #1a1a2e;border-radius:10px">`;
  for(let x=dx;x<=X;x+=dx)g+=`<line x1="${sx(x)}" y1="${sy(0)}" x2="${sx(x)}" y2="${sy(Y)}" stroke="#e4e4ef"/><text x="${sx(x)}" y="${H-B+14}" font-size="10" text-anchor="middle">${num(x)}</text>`;
  for(let y=dy;y<=Y;y+=dy)g+=`<line x1="${sx(0)}" y1="${sy(y)}" x2="${sx(X)}" y2="${sy(y)}" stroke="#e4e4ef"/><text x="${L-4}" y="${sy(y)+3}" font-size="10" text-anchor="end">${num(y)}</text>`;
  g+=`<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(X)}" y2="${sy(0)}" stroke="#1a1a2e" stroke-width="2"/><line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(Y)}" stroke="#1a1a2e" stroke-width="2"/>`;
  g+=`<text x="${sx(X)}" y="${H-4}" font-size="11" text-anchor="end" font-style="italic">${xl}</text><text x="6" y="12" font-size="11" font-style="italic">${yl}</text>`;
  for(const l of lines){const a=Math.max(0,l.x0),b=l.x1;g+=`<line x1="${sx(a)}" y1="${sy(l.f(a))}" x2="${sx(b)}" y2="${sy(l.f(b))}" stroke="${l.color}" stroke-width="3"/>`;
    if(l.name)g+=`<text x="${sx(b)-4}" y="${sy(l.f(b))-6}" font-size="12" fill="${l.color}" text-anchor="end" font-weight="700">${l.name}</text>`}
  for(const [x,y,lab] of pts||[]){g+=`<circle cx="${sx(x)}" cy="${sy(y)}" r="4" fill="#1a1a2e"/>`;if(lab)g+=`<text x="${sx(x)+6}" y="${sy(y)-6}" font-size="11" font-weight="700">${lab}</text>`}
  return g+'</svg>';
}
function gTez(){
  let q,x1,d,y1,Y,ans;
  do{q=R.pick([0.5,1,2,3,4]);x1=R.pick([5,10,15]);d=R.pick([10,15,20]);y1=R.int(30,120);Y=R.int(1,25);ans=x1+(y1-Y)/q}while(y1-q*d<=Y||!Number.isInteger(ans)||ans>150||!Number.isInteger(y1-q*d));
  const x2=x1+d,y2=y1-q*d,f=x=>y1-q*(x-x1),X=Math.ceil((ans+5)/10)*10,Ym=Math.ceil(f(0)/20)*20;
  const svg=graph({X,Y:Ym,dx:X>60?20:10,dy:Ym>100?40:20,lines:[{f,x0:0,x1:Math.min(X,(f(0))/q),color:'#2d6cdf'}],pts:[[x1,y1,`(${x1}; ${y1})`],[x2,y2,`(${x2}; ${num(y2)})`]],xl:'x (min)',yl:'y (l)'});
  return{id:`tez ${q},${x1},${d},${y1},${Y}`,tur:'son',q:`Idıstaǵı suw bir tegis azaymaqta. Grafikte: $${x1}$ minutta $${y1}$ litr, $${x2}$ minutta $${num(y2)}$ litr suw qalǵan. Usı tezlik penen dawam etse, ıdısta $${Y}$ litr suw qalıwı ushın baslanǵannan neshe minut ótedi?${svg}`,javob:ans,
    yordam:[`Tezlik: $${d}$ minutta $${num(y1-y2)}$ litr azayadı → 1 minutta $${num(q)}$ litr.`,`$${y1}$ litrden $${Y}$ litrge shekem $${y1-Y}$ litr azayıwı kerek: $${y1-Y} : ${num(q)}$ minut. Oǵan $${x1}$ di qosıń!`],
    yechim:[`Tezlik: $(${y1} - ${num(y2)}) : (${x2} - ${x1}) = ${num(q)}$ l/min`,`$(${y1} - ${Y}) : ${num(q)} = ${num((y1-Y)/q)}$ min`,`$${x1} + ${num((y1-Y)/q)} = ${ans}$ min`],
    check(){const k=(y2-y1)/(x2-x1),b=y1-k*x1;return (Y-b)/k}};
}
function gOqi(){
  const k=R.pick([5,10,15,20,-5,-10]),b=k>0?R.pick([0,10,20,30]):R.pick([80,100,120]),x0=R.int(1,8);
  const f=x=>k*x+b,X=10,Ym=Math.ceil(Math.max(f(0),f(10))/20)*20,xa=R.int(1,4),xb=xa+R.int(2,4);
  const svg=graph({X,Y:Ym,dx:2,dy:20,lines:[{f,x0:0,x1:k<0?Math.min(10,-b/k):10,color:'#e0533d',name:'f'}],pts:[[xa,f(xa),`(${xa}; ${f(xa)})`],[xb,f(xb),`(${xb}; ${f(xb)})`]],xl:'x',yl:'y'});
  const t=R.pick(['val','k']);
  if(t==='k')return{id:`oqik ${k},${b},${xa},${xb}`,tur:'son',q:`Grafikte $f(x) = kx + b$ sızıqlı funkciyası berilgen. $k$ nı tabıń.${svg}`,javob:k,
    yordam:['$k$ — $x$ $1$ ge artqanda $y$ tıń ózgeriwi.',`$k = {${f(xb)} - ${f(xa)}/${xb} - ${xa}}$`],yechim:[`$k = {${f(xb)-f(xa)}/${xb-xa}} = ${k}$`],check(){return (f(xb)-f(xa))/(xb-xa)}};
  return{id:`oqi ${k},${b},${xa},${xb},${x0}`,tur:'son',q:`Grafikte $f(x)$ sızıqlı funkciyası berilgen. $f(${x0})$ di tabıń.${svg}`,javob:f(x0),
    yordam:[`Eki belgilengen noqattan $k$ nı tabıń: $k = {${f(xb)} - ${f(xa)}/${xb} - ${xa}}$.`,`$f(${x0}) = f(${xa}) + k * (${x0} - ${xa})$`],
    yechim:[`$k = ${k}$`,`$f(${x0}) = ${f(xa)} + ${k} * (${x0 - xa}) = ${f(x0)}$`],check(){const kk=(f(xb)-f(xa))/(xb-xa);return f(xa)+kk*(x0-xa)}};
}
function gTeng(){
  let p,A,X0,t1,t2,b,a;
  do{p=R.pick([5,10,20]);a=R.pick([0,10,20,40]);t1=R.int(3,8);X0=R.pick([15,20,25,30]);t2=R.int(t1+1,X0-3);
    const v=a+p*t1;b=v*X0/(X0-t2)}while(!Number.isInteger(b)||b>300);
  const f=x=>a+p*x,g=x=>b*(1-x/X0),Ym=Math.ceil(Math.max(b,f(X0))/50)*50;
  const svg=graph({X:X0,Y:Ym,dx:5,dy:50,lines:[{f,x0:0,x1:Math.min(X0,(Ym-a)/p),color:'#2d6cdf',name:'f'},{f:g,x0:0,x1:X0,color:'#e0533d',name:'g'}],
    pts:[[0,a,'a'],[0,b,'b'],[5,f(5),`(5; ${f(5)})`],[10,f(10),`(10; ${f(10)})`],[X0,0,`${X0}`]],xl:'x (saat)',yl:'V (m³)'});
  return{id:`teng ${p},${a},${t1},${X0},${t2}`,tur:'son',q:`Grafikte Anvardıń ($f$) hám Bekzattıń ($g$) suw saqlaǵıshlarındaǵı suw kólemi berilgen ($x$ — waqıt, saat). Eger $f(${t1}) = g(${t2})$ bolsa, $a + b$ qosındısın tabıń.${svg}`,javob:a+b,
    yordam:[`$f$: $(5; ${f(5)})$ hám $(10; ${f(10)})$ → saatına $${p}$ m³ artadı, $a = f(0) = ${f(5)} - 5 * ${p}$.`,`$f(${t1}) = ${a} + ${p} * ${t1} = ${f(t1)}$. $g$ sızıǵı $(${t2}; ${f(t1)})$ hám $(${X0}; 0)$ arqalı ótedi.`],
    yechim:[`$a = ${a}$, $f(${t1}) = ${f(t1)}$`,`$g$: $${X0} - ${t2} = ${X0-t2}$ saatta $${f(t1)}$ m³ azayadı → saatına $${num(r2(f(t1)/(X0-t2)))}$`,`$b = g(0) = ${num(r2(f(t1)/(X0-t2)))} * ${X0} = ${b}$`,`$a + b = ${a+b}$`],
    check(){const aa=f(5)-5*(f(10)-f(5))/5,v=aa+p*t1,kg=-v/(X0-t2);return aa+(0-X0)*kg}};
}
function gChsb(){
  const b=R.pick([gTez,gTeng])(),a=b.javob;let o=[a,a+5,a-5,a+10].filter((v,i,s)=>v>=0&&s.indexOf(v)===i);while(o.length<4)o.push(a+o.length*7);
  o=R.shuffle(o.slice(0,4));const bc=b.check;
  return Object.assign({},b,{id:'chsb '+b.id,tur:'tanla',variantlar:o.map(v=>'$'+num(v)+'$'),javob:o.indexOf(a),check(){const v=bc();return o.findIndex(x=>Math.abs(x-v)<1e-6)}});
}

CHSB.modul({
  id:'7-A6',sinf:'7',nom:'Sızıqlı funkciya turmısta',savol:[10,11],darslik:'Algebra 4.3',
  maqsad:'Grafikten mánis oqıwdı hám «bir tegis ózgeris» máselelerin sheshiwdi úyrenemiz: eki noqattan tezlikti ($k$) tabıw → baslanǵısh mánisti tabıw → kerekli waqıttı esaplaw.',
  oldingi:['Sızıqlı funkciya $y = kx + b$','Grafikke tiyisli noqat (7-A5)'],
  tushuntir:[
    {s:'Eki noqat → tezlik',h:`<p class="big">$10$ minutta $40$ l, $30$ minutta $20$ l qalǵan.</p>
      <p class="k" data-k="1">$20$ minutta $40 - 20 = 20$ litr azayǵan → <b>minutına $1$ litr</b>.</p>
      <p class="k" data-k="2">$5$ litr qalıwı ushın $40$ tan $35$ litr azayıwı kerek → $35$ minut.</p>
      <p class="k" data-k="3">Biraq bul $10$-minuttan baslap! $10 + 35 = 45$ minut.</p>
      <div class="k rule" data-k="3">Tezlik $k = {y₂ - y₁/x₂ - x₁}$. Waqıttı <b>basınan</b> sanawdı umıtpań.</div>`,n:3},
    {s:'Grafikten oqıw',h:`<p class="big">$f(x) = kx + b$</p>
      <p class="k" data-k="1">$b$ — grafiktiń $y$ kósherin kesip ótken noqatı ($x = 0$ daǵı mánis).</p>
      <p class="k" data-k="2">$k$ — $x$ $1$ ge artqanda $y$ neshege ózgeredi (artsa $+$, kemeyse $-$).</p>
      <p class="k" data-k="3">Grafikte belgilengen eki noqat bolsa — $k$ nı solardan tabıń, kózben shamalamań.</p>
      <div class="k rule" data-k="3">Baslanǵısh mánis = $b$, tezlik = $k$. Turmısta: «baslanǵısh suw» hám «saatına ózgeris».</div>`,n:3},
    {s:'Eki grafik: $f(7) = g(11)$',h:`<p class="big">$f$ — artadı, $g$ — kemeyedi.</p>
      <p class="k" data-k="1">$f$ tiń formulasın tabamız: $a = f(0)$, tezlik eki noqattan.</p>
      <p class="k" data-k="2">$f(7)$ ni esaplaymız — bul $g(11)$ ge teń: $g$ tiń jańa noqatı bar boldı!</p>
      <p class="k" data-k="3">$g$ tiń eki noqatı: $(11; f(7))$ hám $x$ kósherin kesiw noqatı → $g$ tiń tezligi → $b = g(0)$.</p>
      <div class="k rule" data-k="3">«$f(7) = g(11)$» — eki grafikti baylanıstıratuǵın kópir: bir funkciyanıń mánisin ekinshisine beredi.</div>`,n:3}
  ],
  misol:[
    {masala:'Báktegi benzin bir tegis azayadı: $2$ saatta $50$ l, $6$ saatta $30$ l. Neshe saatta $0$ l qaladı?',qadamlar:[
      {t:'men',h:'$4$ saatta $20$ l azayǵan.'},
      {t:'birge',h:'Saatına:',q:{q:'$20 : 4 = $ ?',javob:5}},
      {t:'birge',h:'$50$ l $5$ l/saat penen neshe saatta tawsıladı?',q:{q:'$50 : 5 = $ ?',javob:10}},
      {t:'oz',h:'$2$-saattan baslap sanadıq!',q:{q:'Juwap: $2 + 10 = $ ?',javob:12}}]},
    {masala:'$f(x) = kx + b$: $f(2) = 30$, $f(5) = 45$. $f(0) = ?$',qadamlar:[
      {t:'men',h:'$k = {45 - 30/5 - 2} = 5$.'},
      {t:'birge',h:'$f(0) = f(2) - 2k$',q:{q:'$30 - 10 = $ ?',javob:20}},
      {t:'oz',h:'Endi $f(8)$:',q:{q:'$20 + 5 * 8 = $ ?',javob:60}}]}
  ],
  xato:[
    {masala:'$10$ minutta $40$ l, $30$ minutta $20$ l. $5$ l qashan qaladı?',qatorlar:['Tezlik: $1$ l/min','$40 - 5 = 35$ l azayıwı kerek','Juwap: $35$ minut'],xatoQator:2,
     yordam:'$40$ litr qashan edi?',izoh:'$35$ minut — $10$-minuttan baslap. Juwap: $10 + 35 = 45$ minut.'},
    {masala:'$f(1) = 25$, $f(3) = 35$. $k = ?$',qatorlar:['$k = {35 - 25/3}$','$k = {10/3}$'],xatoQator:0,
     yordam:'Bólimde $x$ tıń ózgerisi bolıwı kerek.',izoh:'$k = {35 - 25/3 - 1} = {10/2} = 5$.'}
  ],
  tekshir:[gOqi,gTez,gOqi],
  diag:[gChsb],
  mashq:[{d:1,g:gOqi},{d:2,g:gTez},{d:3,g:gTeng},{d:3,g:gChsb}],
  yakuniy:[gOqi,gTez,gTeng],
  _gen:{gTez,gOqi,gTeng,gChsb}
});
})();

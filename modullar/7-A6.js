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
/* 10-soraw sızılması: f — y kósherindegi c dan ósedi, g — x kósherindegi t1 den ósedi, g(t2) = c */
function ekiGrafik(u,hi=0){
  const{c,k,t1,t2}=u,f=x=>c+k*x,g=x=>c/(t2-t1)*(x-t1),X=t2*1.3,Y=Math.max(f(X),g(X))*1.1,W=320,H=240,L=40,B=30,sx=v=>L+v/X*(W-L-16),sy=v=>H-B-v/Y*(H-B-18);
  const ln=(x1,y1,x2,y2,q)=>`<line x1="${sx(x1)}" y1="${sy(y1)}" x2="${sx(x2)}" y2="${sy(y2)}" ${q}/>`,D='stroke="#8a8ea8" stroke-width="1.5" stroke-dasharray="4 4"',O='stroke="#1a1a2e" stroke-width="2"';
  const tx=(x,y,t,q='')=>`<text x="${x}" y="${y}" font-size="13" font-weight="700" ${q}>${t}</text>`,dt=(x,y,cl)=>`<circle cx="${sx(x)}" cy="${sy(y)}" r="4" fill="${cl}"/>`,BL='#2d6cdf',QZ='#e0533d';
  return`<svg viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;display:block;margin:8px auto;background:#fff;border:2px solid #1a1a2e;border-radius:10px">`
    +ln(0,0,X,0,O)+ln(0,0,0,Y,O)+ln(0,f(t1),t1,f(t1),D)+ln(t1,0,t1,f(t1),D)+ln(0,f(t2),t2,f(t2),D)+ln(t2,0,t2,f(t2),D)+ln(0,c,t2,c,D)
    +ln(0,c,X,f(X),`stroke="${BL}" stroke-width="3"`)+ln(t1,0,X,g(X),`stroke="${QZ}" stroke-width="3"`)
    +dt(0,c,BL)+dt(t1,f(t1),BL)+dt(t2,f(t2),BL)+dt(t1,0,QZ)+dt(t2,c,QZ)
    +tx(L-6,sy(c)+5,c,'text-anchor="end"')+tx(L-6,sy(f(t1))+5,hi>1?f(t1):'a','text-anchor="end" font-style="italic"')+tx(L-6,sy(f(t2))+5,hi>1?f(t2):'b','text-anchor="end" font-style="italic"')
    +tx(sx(t1),H-B+17,t1,'text-anchor="middle"')+tx(sx(t2),H-B+17,t2,'text-anchor="middle"')+tx(L-6,H-B+17,'0','text-anchor="end"')
    +tx(sx(X)-4,sy(f(X))-8,'f',`text-anchor="end" font-style="italic" fill="${BL}"`)+tx(sx(X)+4,sy(g(X))+20,'g',`text-anchor="end" font-style="italic" fill="${QZ}"`)
    +tx(W-6,H-4,'x (saat)','text-anchor="end"')+tx(6,13,'V (m³)')+'</svg>';
}
function gTeng(){
  let c,k,t1,t2,p,q,s;
  do{c=R.int(2,8)*10;t1=R.int(1,4);t2=t1+R.pick([1,2,4,5]);s=c/(t2-t1);q=t2+R.int(2,9);p=R.int(2,10);k=(s*(q-t1)-c)/p}while(!Number.isInteger(s)||!Number.isInteger(k)||k<5||k>30||p===t1||p===t2||k>=s*1.6||c+k*t2>250||k*(t2-t1)<(c+k*t2)*.13||k*t1<(c+k*t2)*.13);
  const a=c+k*t1,b=c+k*t2,G=s*(q-t1);
  return{id:`teng c${c} k${k} t${t1},${t2} f(${p})=g(${q})`,tur:'son',q:`Grafikte Anvardıń ($f$) hám Bekzattıń ($g$) suw saqlaǵıshlarındaǵı suw kóleminiń (m³) waqıtqa ($x$, saat) baylanıslı ózgerisi berilgen. Eger $f(${p}) = g(${q})$ bolsa, $a + b$ qosındısın tabıń.${ekiGrafik({c,k,t1,t2})}`,javob:a+b,
    yordam:[`$g$ den baslań: $(${t1}; 0)$ hám $(${t2}; ${c})$ → saatına $${c} : ${t2-t1} = ${s}$ m³. $g(${q}) = ${s} * (${q} - ${t1}) = ${G}$.`,`$f(${p}) = ${G}$, $f(0) = ${c}$ → $f$ saatına $(${G} - ${c}) : ${p} = ${k}$ m³ artadı. $a = f(${t1})$, $b = f(${t2})$.`],
    yechim:[`$g$: saatına $${c} : ${t2-t1} = ${s}$ m³, $g(${q}) = ${s} * ${q-t1} = ${G}$`,`$f(${p}) = ${G}$ → $f$ saatına $(${G} - ${c}) : ${p} = ${k}$ m³`,`$a = f(${t1}) = ${c} + ${k} * ${t1} = ${a}$, $b = f(${t2}) = ${c} + ${k} * ${t2} = ${b}$`,`$a + b = ${a+b}$`],
    check(){const g=x=>(x-t1)*c/(t2-t1),f=x=>c+(g(q)-c)/p*x;return f(t1)+f(t2)}};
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
    {s:'Eki grafik: $f(7) = g(11)$',h:`<div class="bx"></div>
      <p class="k" data-k="1">$g$ den baslaymız — onıń eki noqatı belgili: $(2; 0)$ hám $(4; 40)$. Saatına $40 : 2 = 20$ m³. $g(11) = 20 * (11 - 2) = 180$.</p>
      <p class="k" data-k="2">$f(7) = 180$, $f(0) = 40$ → $f$ saatına $(180 - 40) : 7 = 20$ m³ artadı.</p>
      <p class="k" data-k="3">$a = f(2) = 40 + 40 = 80$, $b = f(4) = 40 + 80 = 120$ → $a + b = 200$.</p>
      <div class="k rule" data-k="3">«$f(7) = g(11)$» — eki grafikti baylanıstıratuǵın kópir: belgili funkciyanıń mánisin belgisizine beredi. $g$ noldan emes, $x = 2$ den baslanatuǵının umıtpań!</div>`,n:3,
      on(k,c){c.querySelector('.bx').innerHTML=ekiGrafik({c:40,k:20,t1:2,t2:4},k>=3?2:0)}}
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

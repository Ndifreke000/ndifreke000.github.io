{
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg';
const el=(p,n,a,t)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;p.append(e);return e};
const tip=$('tip'),show=(ev,t)=>{tip.textContent=t;tip.style.whiteSpace='pre-line';tip.style.display='block';const w=tip.offsetWidth;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,ev.clientX+14))+'px';tip.style.top=Math.max(8,ev.clientY-tip.offsetHeight-12)+'px'},hide=()=>tip.style.display='none';
const fmt=m=>m>=1000?'₦'+(m/1000).toFixed(m>=10000?1:2)+'bn':'₦'+Math.round(m)+'m';

// Cost model
const D={lg:933,dg:506,im:158,yr:5},WORD=['','','two','three','four','five','six','seven','eight','nine','ten'];
const cost=()=>{
  const v={};for(const k in D)v[k]=+$(k).value;
  $('lgo').value=fmt(v.lg);$('dgo').value=fmt(v.dg);$('imo').value=fmt(v.im);$('yro').value=v.yr;
  const L=[],G=[];for(let i=0;i<=v.yr;i++){L.push(v.lg*i);G.push(v.im+v.dg*i)}
  const a=L[v.yr],b=G[v.yr],p=Math.round(Math.abs(a-b)/a*100),save=v.lg-v.dg,mo=save>0?v.im/save*12:Infinity;
  $('head').textContent=p<1?`Both cost about the same over ${WORD[v.yr]} years`:`Digital costs ${p}% ${b<a?'less':'more'} over ${WORD[v.yr]} years`;
  $('sub').textContent=v.im===0&&save>0?'There is no setup cost to pay back.':save<=0?'It never pays back its setup cost, because it costs as much or more each year.':mo<1?'It pays back its setup cost in under a month.':mo<24?`It pays back its setup cost in about ${Math.ceil(mo)} month${Math.ceil(mo)>1?'s':''}.`:`It pays back its setup cost in about ${(mo/12).toFixed(1)} years.`;
  const s=$('cost');s.replaceChildren();const W=s.clientWidth,H=270,l=8,r=98,t=22,bt=30,mx=Math.max(a,b)*1.04;
  const x=i=>l+(W-l-r)*i/v.yr,y=m=>H-bt-(H-t-bt)*m/mx,path=A=>A.map((m,i)=>(i?'L':'M')+x(i)+' '+y(m)).join('');
  el(s,'path',{d:path(L)+[...G.keys()].reverse().map(i=>'L'+x(i)+' '+y(G[i])).join('')+'Z',fill:'var(--hot)',opacity:.13});
  el(s,'line',{x1:l,x2:W-r,y1:H-bt,y2:H-bt,stroke:'var(--rule)'});
  for(let i=0;i<=v.yr;i++)el(s,'text',{x:x(i),y:H-8,'text-anchor':i?'middle':'start'},i?(v.yr>6&&i%2&&W<460?'':i===v.yr||W>460?'Year '+i:i):'Start');
  let ya=y(a),yb=y(b);const gap=42;if(Math.abs(ya-yb)<gap){const m=(ya+yb)/2,u=ya<=yb;ya=m+(u?-gap/2:gap/2);yb=m+(u?gap/2:-gap/2);const o=Math.max(0,Math.max(ya,yb)+18-(H-bt));ya-=o;yb-=o}
  for(const [A,c,n,yy] of [[L,'var(--base)','Legacy',ya],[G,'var(--hot)','Digital',yb]]){el(s,'path',{d:path(A),fill:'none',stroke:c,'stroke-width':3,'stroke-linejoin':'round'});el(s,'circle',{cx:x(v.yr),cy:y(A[v.yr]),r:5,fill:c,stroke:'var(--pan)','stroke-width':2});el(s,'text',{x:x(v.yr)+13,y:yy,class:'nm'},n);el(s,'text',{x:x(v.yr)+13,y:yy+17},fmt(A[v.yr]))}
  const cr=el(s,'line',{y1:t,y2:H-bt,stroke:'var(--mut)','stroke-dasharray':'3 3',visibility:'hidden'});
  const hit=el(s,'rect',{x:0,y:0,width:W-r+12,height:H,fill:'transparent'});
  hit.onpointermove=e=>{const i=Math.max(0,Math.min(v.yr,Math.round((e.clientX-s.getBoundingClientRect().left-l)/(W-l-r)*v.yr)));cr.setAttribute('x1',x(i));cr.setAttribute('x2',x(i));cr.setAttribute('visibility','visible');show(e,`${i?'After year '+i:'At the start'}\nLegacy ${fmt(L[i])}\nDigital ${fmt(G[i])}`)};
  hit.onpointerleave=()=>{hide();cr.setAttribute('visibility','hidden')};
  $('ct').innerHTML='<tr><th>Total after</th><th>Legacy</th><th>Digital</th></tr>'+L.map((m,i)=>`<tr><td>${i?'Year '+i:'Start'}</td><td>${fmt(m)}</td><td>${fmt(G[i])}</td></tr>`).join('');
};
const reset=()=>{for(const k in D)$(k).value=D[k];cost()};
for(const k in D)$(k).oninput=cost;$('rs').onclick=reset;

// Scatter
const fit=P=>{const n=P.length,mx=P.reduce((s,p)=>s+p[2],0)/n,my=P.reduce((s,p)=>s+p[3],0)/n;let a=0,b=0,c=0;for(const p of P){a+=(p[2]-mx)*(p[3]-my);b+=(p[2]-mx)**2;c+=(p[3]-my)**2}const k=a/b;return{r:a/Math.sqrt(b*c),f:u=>my+k*(u-mx),lo:Math.min(...P.map(p=>p[2])),hi:Math.max(...P.map(p=>p[2]))}};
const names=[...new Set(CITIES.map(c=>c[0]))],all=fit(CITIES),by=names.map(n=>[n,fit(CITIES.filter(c=>c[0]===n))]);let mode='pa';
const scat=()=>{
  for(const k of ['pa','pc'])$(k).setAttribute('aria-pressed',k===mode);
  $('sh').textContent=mode==='pa'?'Prices fall as unemployment rises':'Prices rise in all eight cities';
  const s=$('sc');s.replaceChildren();const W=s.clientWidth,H=330,l=40,r=10,t=14,b=46,x=u=>l+(W-l-r)*(u-6)/14,y=p=>H-b-(H-t-b)*p/110;
  for(const p of [0,50,100]){el(s,'line',{x1:l,x2:W-r,y1:y(p),y2:y(p),stroke:'var(--rule)'});el(s,'text',{x:l-6,y:y(p)+5,'text-anchor':'end'},p?'₦'+p:'0')}
  el(s,'text',{x:l+4,y:y(100)-6},'million');
  for(const u of [8,12,16,20])el(s,'text',{x:x(u),y:H-b+20,'text-anchor':u===20?'end':'middle'},u+'%');
  el(s,'text',{x:l+(W-l-r)/2,y:H-6,'text-anchor':'middle'},'Unemployment rate');
  for(const c of CITIES){el(s,'circle',{cx:x(c[2]),cy:y(c[3]),r:4.5,fill:'var(--base)',opacity:.55,stroke:'var(--pan)'});const h=el(s,'circle',{cx:x(c[2]),cy:y(c[3]),r:12,fill:'transparent'});h.onpointermove=e=>show(e,`${c[0]}, ${c[1]}\nUnemployment ${c[2]}%\nPrice ₦${c[3]} million`);h.onpointerleave=hide}
  for(const [n,f] of mode==='pa'?[['',all]]:by){el(s,'line',{x1:x(f.lo),x2:x(f.hi),y1:y(f.f(f.lo)),y2:y(f.f(f.hi)),stroke:'var(--hot)','stroke-width':3,'stroke-linecap':'round','pointer-events':'none'});if(n==='Lagos')el(s,'text',{x:x(f.hi)+8,y:y(f.f(f.hi))+4,class:'nm'},n);if(n==='Abuja')el(s,'text',{x:x(f.lo),y:y(f.f(f.lo))+24,class:'nm'},n)}
};
$('pa').onclick=()=>{mode='pa';scat()};$('pc').onclick=()=>{mode='pc';scat()};

// Books: BOOKS.t = titles, BOOKS.n = [index, similarity x 1000, ...]
if(typeof BOOKS!=='undefined'){
  $('bl').append(...BOOKS.t.map(t=>{const o=document.createElement('option');o.value=t;return o}));
  const pick=i=>{$('bk').value=BOOKS.t[i];$('bm').textContent='Readers who liked it also liked:';const n=BOOKS.n[i],R=[];for(let k=0;k<n.length;k+=2){const li=document.createElement('li'),b=document.createElement('button'),w=document.createElement('span'),bar=document.createElement('i');b.textContent=BOOKS.t[n[k]];b.onclick=()=>pick(n[k]);bar.style.width=Math.max(3,n[k+1]/5)+'%';if(n[k+1]>500)bar.style.width='100%';w.title='Similarity '+(n[k+1]/1000).toFixed(2);w.append(bar);li.append(b,w);R.push(li)}$('br').replaceChildren(...R)};
  const find=()=>{const q=$('bk').value.trim().toLowerCase();if(!q)return;let i=BOOKS.t.findIndex(t=>t.toLowerCase()===q);if(i<0&&q.length>2)i=BOOKS.t.findIndex(t=>t.toLowerCase().includes(q));if(i<0){$('br').replaceChildren();$('bm').textContent='That book is not among the 673 with enough ratings. Try Harry Potter or The Da Vinci Code.'}else pick(i)};
  $('bk').onchange=find;$('bk').onfocus=()=>$('bk').select();
  pick(Math.max(0,BOOKS.t.findIndex(t=>t.startsWith('Harry Potter'))));
}

// More projects
const P=[['Airbnb prices','Tableau','airbnb','Average price climbs from 96 for one bedroom to 585 for six, and varies widely by area.','https://github.com/Ndifreke000/airbnb_tableau'],
['Art/Peace game activity','SQL','artpeace','A 38-chart dashboard for an online pixel art game that grew from 15,750 transactions in season 1 to 2.2 million in season 3.','https://dune.com/ndii/artpeace'],
['Fake news checker','Python','news','Compares five models on 79,000 articles. The small one in the app scores 69.5%, while BERT reached 90%.','https://github.com/Ndifreke000/model-playground'],
['Unemployment and housing dashboard','Excel','nigeria','An Excel workbook and interactive charts for eight cities, built on synthetic data.','https://github.com/Ndifreke000/Nigeria-Unemployment-vs-Housing-Prices-'],
['Medical data report','R','','Fills gaps in a medical dataset, then uses a random forest to rank the factors that matter most.','https://www.datascienceportfol.io/ndifreke/projects/1'],
['Fake account finder','Rust','sybil','Groups blockchain wallets that behave alike, to help spot one person posing as many.','https://www.datascienceportfol.io/ndifreke/projects/18']];
let flt='All';const T=['All',...new Set(P.map(p=>p[1]))];
const grid=()=>{$('fl').innerHTML=T.map(t=>`<button aria-pressed="${t===flt}">${t}</button>`).join('');[...$('fl').children].forEach((b,i)=>b.onclick=()=>{flt=T[i];grid();$('fl').children[i].focus()});
$('gr').innerHTML=P.filter(p=>flt==='All'||p[1]===flt).map(p=>`<a href="${p[4]}">${p[2]?`<img src="assets/${p[2]}.webp" alt="" loading="lazy">`:'<div class="noimg">Random forest in R</div>'}<div class="t"><p class="tool">${p[1]}</p><h3>${p[0]}</h3><p>${p[3]}</p></div></a>`).join('')};
$('ex').innerHTML=[['Apr 2025 to now','Data Scientist, On-Chain Analyst and Instructor','The Buidl (Dune Africa)','Co-founded Dune Africa, which teaches people to analyse blockchain data with SQL and Python. I lead dashboard projects, write research reports for early-stage teams and mentor new analysts.'],
['Sep 2024 to Feb 2025','Project Manager and On-Chain Analyst','FiTech Community','Ran projects from start to finish with remote developers, analysts and designers. Co-built EduChain, an education platform for Northern Nigeria.'],
['Feb 2024 to Sep 2024','Lead Data Scientist and Instructor','Crystaledtech','Designed machine learning pipelines, compared five models for detecting misinformation, and trained students, including learners with accessibility needs.'],
['Mar 2023 to Feb 2024','Data Analyst','Greysoft Technologies','Analysed sales and customer data to explain growth and decline. Built automated KPI dashboards that cut manual reporting, and the naira cost model above.'],
['Jan 2022 to Jul 2022','Full-Stack and Data Analyst Intern','CoLab Kaduna','Built Power BI dashboards on workforce performance and compared how remote and in-person staff performed.']].map(e=>`<div class="exp"><span class="mut">${e[0]}</span><div><h3>${e[1]}</h3><strong>${e[2]}</strong><p>${e[3]}</p></div></div>`).join('');
grid();reset();scat();
let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;cost();scat()}});
}

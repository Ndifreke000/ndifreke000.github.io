{
const $=id=>document.getElementById(id),NS='http://www.w3.org/2000/svg',root=document.documentElement,lite=root.classList.contains('lite'),still=lite||matchMedia('(prefers-reduced-motion:reduce)').matches;let ls=-1e9;
const el=(p,n,a,t)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;p.append(e);return e};
const tip=$('tip'),show=(ev,t)=>{tip.textContent=t;tip.style.whiteSpace='pre-line';tip.style.display='block';const w=tip.offsetWidth;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,ev.clientX+14))+'px';tip.style.top=Math.max(8,ev.clientY-tip.offsetHeight-12)+'px'},hide=()=>tip.style.display='none';
const fmt=m=>m>=1000?'₦'+(m/1000).toFixed(m>=10000?1:2)+'bn':'₦'+Math.round(m)+'m',cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>x*x*(3-2*x);
const pic=p=>`assets/${p.i}.webp`;

// Jobs and university
$('jobs').innerHTML=JOBS.map(j=>`<div class="job ${j[5]||''}"><div class="panel"><p class="mut">${j[0]}, ${j[3]}</p><h3>${j[1]}</h3><strong>${j[2]}</strong><ul>${j[4].map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`).join('')+'<i id="ln"></i>';

// Excel: editable sheet with live totals
const GN=Object.keys(SHEET);let data,tab='IT running';
const sum=(g,c)=>data[g].reduce((s,r)=>s+r[c],0),tot=c=>GN.reduce((s,g)=>s+sum(g,c),0);
$('iso').innerHTML=GN.map(g=>`<button class="pr" aria-label="Open the ${g} sheet"><div><i></i><i></i><i></i></div><div><i></i><i></i><i></i></div><span><b></b>${g}</span></button>`).join('');
[...$('iso').children].forEach((b,i)=>b.onclick=()=>{tab=GN[i];sheet()});
const calc=()=>{const L=tot(1),D=tot(2),I=tot(3),a=L*5,b=I+D*5,p=a?Math.round(Math.abs(a-b)/a*100):0,sv=L-D,mo=sv>0?Math.max(1,Math.ceil(I/sv*12)):0;
  $('head').textContent=p<1?'Both cost about the same over five years':`Digital costs ${p}% ${b<a?'less':'more'} over five years`;
  $('sub').textContent=sv<=0?'It never pays back its setup cost.':I===0?'There is no setup cost to pay back.':mo<24?`It pays back its setup cost in about ${mo} month${mo>1?'s':''}.`:`It pays back its setup cost in about ${(I/sv).toFixed(1)} years.`;
  const mx=Math.max(1,...GN.flatMap(g=>[sum(g,1),sum(g,2)]));[...$('iso').children].forEach((e,i)=>{const l=sum(GN[i],1),d=sum(GN[i],2),v=e.children;v[0].style.setProperty('--h',Math.max(2,l/mx*185)+'px');v[1].style.setProperty('--h',Math.max(2,d/mx*185)+'px');v[2].firstChild.textContent=`${Math.round(l)} to ${Math.round(d)}`;e.classList.toggle('on',GN[i]===tab)});
  const R=$('tbl').rows,t=R[R.length-1].cells;for(let c=1;c<4;c++)t[c].textContent=+sum(tab,c).toFixed(1);
  const s=$('cost');s.replaceChildren();const W=s.clientWidth,H=230,l=8,r=92,T=20,B=28,m=Math.max(a,b,1)*1.04,x=i=>l+(W-l-r)*i/5,y=k=>H-B-(H-T-B)*k/m,A=[0,1,2,3,4,5].map(i=>L*i),C=[0,1,2,3,4,5].map(i=>I+D*i),path=q=>q.map((k,i)=>(i?'L':'M')+x(i)+' '+y(k)).join('');
  el(s,'path',{d:path(A)+[5,4,3,2,1,0].map(i=>'L'+x(i)+' '+y(C[i])).join('')+'Z',fill:'var(--hot)',opacity:.16});el(s,'line',{x1:l,x2:W-r,y1:H-B,y2:H-B,stroke:'var(--rule)'});
  for(let i=0;i<6;i++)el(s,'text',{x:x(i),y:H-7,'text-anchor':i?'middle':'start'},i?(W>420?'Year '+i:i):'Start');
  let ya=y(a),yb=y(b);if(Math.abs(ya-yb)<40){const q=(ya+yb)/2,u=ya<=yb?1:-1;ya=q-20*u;yb=q+20*u;const o=Math.max(0,Math.max(ya,yb)+18-(H-B));ya-=o;yb-=o}
  for(const [q,c,n,Y] of [[A,'var(--base)','Legacy',ya],[C,'var(--hot)','Digital',yb]]){el(s,'path',{d:path(q),fill:'none',stroke:c,'stroke-width':3});el(s,'circle',{cx:x(5),cy:y(q[5]),r:5,fill:c});el(s,'text',{x:x(5)+12,y:Y,class:'nm'},n);el(s,'text',{x:x(5)+12,y:Y+17},fmt(q[5]))}
  const h=el(s,'rect',{x:0,y:0,width:W-r+10,height:H,fill:'transparent'});h.onpointermove=e=>{const i=cl(Math.round((e.clientX-s.getBoundingClientRect().left-l)/(W-l-r)*5),0,5);show(e,`${i?'After year '+i:'At the start'}\nLegacy ${fmt(A[i])}\nDigital ${fmt(C[i])}`)};h.onpointerleave=hide};
const sheet=()=>{const D=data[tab],n=D.length;$('fx').textContent=`=SUM(B2:B${n+1})`;
  $('tabs').innerHTML=GN.map(g=>`<button aria-pressed="${g===tab}">${g}</button>`).join('');[...$('tabs').children].forEach((b,i)=>b.onclick=()=>{tab=GN[i];sheet();$('tabs').children[i].focus()});
  $('tbl').innerHTML='<tr><th>₦ million a year</th><th>Legacy</th><th>Digital</th><th>Setup</th></tr>'+D.map((r,i)=>`<tr><td>${r[0]}</td>${[1,2,3].map(c=>`<td><input id="c${i}_${c}" inputmode="decimal" aria-label="${r[0]}, ${['','legacy','digital','setup'][c]}" value="${r[c]}" class="${r[c]!==SHEET[tab][i][c]?'ch':''}"></td>`).join('')}</tr>`).join('')+'<tr><td>Total</td><td></td><td></td><td></td></tr>';
  $('tbl').querySelectorAll('input').forEach(e=>{const [i,c]=e.id.slice(1).split('_').map(Number);e.onfocus=()=>{e.select();$('fx').textContent=`${'ABCD'[c]}${i+2}: ${e.value}`};e.onblur=()=>{e.value=D[i][c];$('fx').textContent=`=SUM(${'ABCD'[c]}2:${'ABCD'[c]}${n+1})`};e.oninput=()=>{const v=parseFloat(e.value.replace(/,/g,''));D[i][c]=isFinite(v)?cl(v,0,100000):0;e.classList.toggle('ch',D[i][c]!==SHEET[tab][i][c]);calc()};e.onkeydown=k=>{if(k.key==='Enter'||k.key==='ArrowDown'||k.key==='ArrowUp'){k.preventDefault();$(`c${i+(k.key==='ArrowUp'?-1:1)}_${c}`)?.focus()}}});calc()};
const reset=()=>{data=JSON.parse(JSON.stringify(SHEET));sheet()};$('rs').onclick=reset;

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


// Power BI people and the word ball
$('ppl').innerHTML=[...Array(50)].map((_,i)=>`<i style="--d:${(i%10)*.04}s"></i>`).join('')+'<p style="left:0">60% rated bad</p><p style="right:0">40% rated good</p>';
const ppl=k=>{$('pe').setAttribute('aria-pressed',!k);$('pf').setAttribute('aria-pressed',!!k);$('ppl').classList.toggle('on',!!k);[...$('ppl').querySelectorAll('i')].forEach((e,i)=>{const bad=i*7%50<30,r=bad?i*7%50:i*7%50-30;const x=k?(bad?0:54)+(r%6)*(bad?7.6:7.6):(i%10)*9.7+1,y=k?floorDiv(r,6)*44:floorDiv(i,10)*48;e.style.setProperty('--x',x+'%');e.style.setProperty('--y',y+'px');e.style.setProperty('--c',k?(bad?'#ff7a8a':'#5ff2c0'):'#fff')})};
const floorDiv=(a,b)=>Math.floor(a/b);$('pe').onclick=()=>ppl(0);$('pf').onclick=()=>ppl(1);ppl(0);
// SQL: type the query when it comes into view
const sq=$('sql'),full=sq.innerHTML,tok=full.match(/<b>.*?<\/b>|[\s\S]/g);let ty=0;
const type=()=>{clearInterval(ty);let n=0;ty=setInterval(()=>{n+=3;sq.innerHTML=tok.slice(0,n).join('')+'<u></u>';if(n>=tok.length){clearInterval(ty);sq.innerHTML=full}},28)};
// ASUU: ball of words
const WD=[['strike',3],['ASUU',3],['student',2.2],['call',2.2],['year',1.9],['price',1.8],['education',1.8],['demand',1.7],['month',1.7],['union',1.6],['time',1.7],['agreement',1.4],['video',1.5],['fact',1.5],['level',1.5],['part',1.4],['soon',1.4],['trouble',1.2],['friend',1.2],['person',1.2],['Nigeria',1.1],['Lagos',1.1],['university',1],['school',1],['parent',1],['government',1],['minister',1],['exam',1],['Buhari',1.1],['Tinubu',1],['lecture',1],['news',0]].filter(w=>w[1]);
const ball=$('ball');ball.innerHTML=WD.map(w=>`<span style="font-size:${13+w[1]*9}px">${w[0]}</span>`).join('');
const sp=[...ball.children],PT=sp.map((_,i)=>{const y=1-2*(i+.5)/sp.length,r=Math.sqrt(1-y*y),p=i*2.39996;return[Math.cos(p)*r,y,Math.sin(p)*r]});let ang=0,bx=.3,bv=.006,bd=null,seen=false;
let SZ=[];const meas=()=>SZ=sp.map(e=>[e.offsetWidth,e.offsetHeight]);meas();document.fonts?.ready.then(()=>{meas();spin()});const spin=()=>{if(lite)return;const R=ball.clientWidth*.4,V=140,bw=ball.clientWidth,seenW=[],ord=[],c=Math.cos(ang),s=Math.sin(ang),C=Math.cos(bx),S=Math.sin(bx);sp.forEach((e,i)=>{const p=PT[i],x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c,y=p[1]*C-z*S,Z=p[1]*S+z*C,k=.62+.38*(Z+1)/2*1.4;e.style.transform=`translate(-50%,-50%) translate3d(${x*R}px,${y*V}px,0) scale(${k})`;ord.push([Z,i,x*R,y*V,k]);e.style.zIndex=Math.round(Z*50)+50;e.style.color=Z>.35?'var(--hot)':'#fff'});ord.sort((a,b)=>b[0]-a[0]).forEach(([Z,i,x,y,k])=>{const w=SZ[i][0]*k/2+4,h=SZ[i][1]*k/2-6,hit=Math.abs(x)+w>bw/2+6||seenW.some(q=>Math.abs(q[0]-x)<q[2]+w&&Math.abs(q[1]-y)<q[3]+h);if(!hit)seenW.push([x,y,w,h]);sp[i].style.opacity=hit?0:.35+.65*(Z+1)/2})};
ball.onpointerdown=e=>{bd=[e.clientX,e.clientY]};addEventListener('pointermove',e=>{if(!bd)return;bv=(e.clientX-bd[0])*.006;ang+=bv;bx=Math.max(-1,Math.min(1,bx+(e.clientY-bd[1])*.004));bd=[e.clientX,e.clientY];spin()});addEventListener('pointerup',()=>bd=null);addEventListener('pointercancel',()=>bd=null);
let bt=0;const loop=n=>{if(seen&&!document.hidden&&!bd&&n-bt>30&&n-ls>150){bt=n;bv+=(.012-bv)*.05;ang+=bv;spin()}requestAnimationFrame(loop)};spin();if(!still)requestAnimationFrame(loop);

// Project details
let at=0;const dlg=$('dlg'),open=k=>{at=(typeof k==='number'?k+PROJECTS.length:PROJECTS.findIndex(p=>p.k===k))%PROJECTS.length;const p=PROJECTS[at];$('di').innerHTML=`<img src="${pic(p)}" alt="">`;$('dt').textContent=`${p.t}, ${p.c.toLowerCase()}`;$('dn').textContent=p.n;$('dd').innerHTML=[['Problem',p.p],['What I did',p.d],['Result',p.r],['Limit',p.x]].map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('');$('dl').innerHTML=p.l.map((l,i)=>`<a class="btn ${i?'':'on'}" href="${l[1]}">${l[0]}</a>`).join('');$('dl').querySelectorAll('[href^="#"]').forEach(a=>a.addEventListener('click',()=>dlg.close()));if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
$('dp').onclick=()=>open(at-1);$('dx').onclick=()=>open(at+1);$('dc').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)open(b.dataset.open)});

// Projects rearrange as you scroll: pile, ring, groups, grid
const CT=['Dashboards','Machine learning','Blockchain','Products'],deck=$('deck'),N=PROJECTS.length;let flt='All',fk=PROJECTS.map(()=>1);
const ART={books:11,viction:7,artpeace:2,medical:5};deck.innerHTML=PROJECTS.map(p=>`<button class="card" data-open="${p.k}">${lite?`<span><small>${p.t}</small>${p.n}<em>${p.s}</em></span>`:`<img src="${ART[p.k]?`assets/art-${ART[p.k]}.webp`:pic(p)}" alt="" decoding="sync"><span><small>${p.t}</small>${p.n}</span>`}</button>`).join('')+CT.map(c=>`<div class="cl">${c}</div>`).join('');
const cards=[...deck.querySelectorAll('.card')],labs=[...deck.querySelectorAll('.cl')],rnd=(i,s)=>{const x=Math.sin(i*91.7+s*47.3)*9999;return x-Math.floor(x)-.5};
let DW,DH,cw,ch,mob,C0=6,P0=-1,goal=0;const lay=()=>{DW=deck.clientWidth;DH=deck.clientHeight;mob=innerWidth<700;C0=mob?2:DW<900?4:6;cw=mob?DW*.485:DW/C0-14;ch=mob?Math.max(52,DH/8-7):DH/Math.ceil(N/C0)-12;deck.style.setProperty('--w',cw+'px');deck.style.setProperty('--ht',ch+'px')};
const F=[
 (i)=>[(i*7%16/15-.5)*DW*(mob?.52:.8),rnd(i,2)*DH*.62,i*7-60,rnd(i,3)*26,rnd(i,4)*46,rnd(i,5)*60,mob?1:1.05],
 (i,p)=>{const a=i/N*Math.PI*2+p*7,R=mob?DW*.62:DW*.56;return[Math.sin(a)*R,mob?Math.cos(a*2)*DH*.16:Math.cos(a)*DH*.09,Math.cos(a)*R-R*.55,-5,Math.sin(a)*52,0,mob?1.15:1.2]},
 (i)=>{const c=CT.indexOf(PROJECTS[i].c),k=i%4;return mob?[((c%2)-.5)*DW*.51+k*3,(c<2?-.22:.27)*DH+(k-1.5)*DH*.082,k*22,0,0,0,.95]:[(c-1.5)*DW*.25+(k-1.5)*7,(k-1.5)*DH*.16+DH*.02,k*18,-8,(1.5-c)*7,0,C0===4?.92:1.12]},
 (i)=>{const M=PROJECTS.map((p,j)=>flt==='All'||p.c===flt?j:-1).filter(j=>j>=0),k=M.indexOf(i);if(k<0)return[rnd(i,1)*DW,DH*2,-500,40,0,30,.6];const n=M.length,co=mob?(n>4?2:1):n>4?C0:C0===4?2:4,ro=Math.ceil(n/co),rw=Math.floor(k/co),inr=rw===ro-1?n-rw*co:co,gw=DW/co,gh=DH/ro,s=mob?(n>4?1:1.45):Math.min((gw-16)/cw,(gh-14)/ch,1.5);return[(k%co-(inr-1)/2)*(mob?gw:Math.min(gw,cw*s+22)),(rw-(ro-1)/2)*gh,0,0,0,0,s]}];
const KEY=[0,.3,.62,.9],TX=[['Sixteen projects','Keep scrolling and watch them rearrange.'],['Take a spin','Click any card for the full story.'],['Sorted by type','Data work, machine learning, blockchain and products.'],['Pick one','Click a card, or choose a group below.']];let ph=-1;
const place=p=>{if(lite){cards.forEach((c,i)=>c.hidden=flt!=='All'&&PROJECTS[i].c!==flt);$('wp').textContent='Click a card for the full story, or choose a group.';return}let s=0;while(s<2&&p>KEY[s+1])s++;for(let i=0;i<N;i++){const raw=(p-KEY[s])/(KEY[s+1]-KEY[s]),e=ease(cl((raw-.28-i/N*.22)/.5)),a=F[s](i,p),b=F[s+1](i,p),v=a.map((x,j)=>x+(b[j]-x)*e),arc=Math.sin(e*Math.PI);
  v[2]+=arc*130;v[4]+=arc*(i%2?70:-70);const c=cards[i];c.style.transform=`translate3d(${v[0]}px,${v[1]}px,${v[2]}px) rotateX(${v[3]}deg) rotateY(${v[4]}deg) rotateZ(${v[5]}deg) scale(${v[6]})`;c.style.zIndex=Math.round(v[2]+700)}
 const g=cl(1-Math.abs(p-.62)/.09);labs.forEach((l,c)=>{l.style.opacity=g;l.style.transform=mob?`translate(calc(-50% + ${((c%2)-.5)*DW*.51}px),${(c<2?.0:.5)*DH}px)`:`translate(calc(-50% + ${(c-1.5)*DW*.25}px),${DH*.03}px)`});
 const q=p<.17?0:p<.48?1:p<.77?2:3;if(q!==ph){ph=q;$('wh').textContent=TX[q][0];$('wp').textContent=TX[q][1]}};
const wk=$('work'),prog=()=>still?1:cl((scrollY-wk.offsetTop+60)/(wk.offsetHeight-innerHeight));
let anim=0;const tick=()=>{const g=prog(),d=g-P0;P0=P0<0||Math.abs(d)<.0004?g:P0+d*.16;place(P0);anim=P0!==g?requestAnimationFrame(tick):0};const kick=()=>{if(!anim)anim=requestAnimationFrame(tick)};
const toEnd=()=>{if(!still)scrollTo({top:wk.offsetTop-60+(wk.offsetHeight-innerHeight)*.97})};
const flts=()=>{$('fl').innerHTML=['All',...CT].map(t=>`<button aria-pressed="${t===flt}">${t}</button>`).join('');[...$('fl').children].forEach((b,i)=>b.onclick=()=>{flt=['All',...CT][i];flts();$('fl').children[i].focus({preventScroll:true});cards.forEach(c=>c.style.transition='transform .8s cubic-bezier(.3,1.2,.4,1)');toEnd();place(P0<.88&&!still?P0:1);setTimeout(()=>cards.forEach(c=>c.style.transition=''),850)})};
cards.forEach(c=>c.addEventListener('focus',()=>{if(c.matches(':focus-visible')&&P0<.88)toEnd()}));

// Chat: prepared answers, no live AI
const log=$('log'),say=(t,me)=>{const p=document.createElement('p');p.textContent=t;if(me)p.className='me';log.append(p);log.scrollTop=log.scrollHeight;return p},btns=(host,A)=>A.forEach(([t,f])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=f;host.append(b)}),row=A=>{const d=document.createElement('div');d.className='row';btns(d,A);log.append(d);log.scrollTop=log.scrollHeight},go=id=>()=>{closeChat();$(id).scrollIntoView()},proj=L=>row(L.map(p=>[p.n,()=>{say(p.n,1);say(p.s+'\n\nResult: '+p.r);row([['Full details',()=>open(p.k)],...p.l.filter(l=>l[1][0]!=='#').slice(0,1).map(l=>[l[0],()=>window.open(l[1],'_blank','noopener')])])}])),picks=(...k)=>k.map(x=>PROJECTS.find(p=>p.k===x));
const Q=[['Best projects',()=>{say('Start with these four. Pick one to see more.');proj(picks('blocra','excel','viction','books'))}],['Dashboards',()=>{say('I build these in Excel, Power BI and Tableau.');proj(PROJECTS.filter(p=>p.c==='Dashboards'))}],['Machine learning',()=>{say('These use Python and R.');proj(PROJECTS.filter(p=>p.c==='Machine learning'))}],['Blockchain',()=>{say('Mostly SQL on Dune, plus tools I built.');proj(PROJECTS.filter(p=>p.c==='Blockchain'))}],['BlocRA',()=>{const p=picks('blocra')[0];say(p.d+'\n\n'+p.r);row([['Full details',()=>open('blocra')],['Open BlocRA',()=>window.open(p.l[0][1],'_blank','noopener')]])}],['Where have you worked?',()=>{say(JOBS.filter(j=>!j[5]).map(j=>`${j[1]}: ${j[2]}, ${j[0]}`).join('\n\n'));row([['Show the timeline',go('journey')]])}],['Where did you study?',()=>{say('Kaduna State University, BSc Computer Science, 2018 to 2023. I also have seven certifications from freeCodeCamp and Great Learning Academy.');row([['Show certifications',go('journey')]])}],['Awards',()=>say('Best Infrastructure Tooling at the Buidlathon, for BlocRA.\n\n2nd place at the Viction Chain Hackathon.\n\nBounty winner at the Lagos Web3 Hackathon.')],['Open source',()=>{const j=JOBS.find(j=>j[1]==='Open source');say(j[4].join('\n\n'));row([['See the pull requests',()=>window.open(PRS,'_blank','noopener')]])}],['Are you available?',()=>{say('Yes. I am open to data analyst, analytics engineering and data engineering roles, remote or in Abuja.');row([['Get in touch',go('contact')]])}]];
btns($('op'),Q.map(([t,f])=>[t,()=>{say(t,1);f()}]));const openChat=()=>{$('chat').hidden=false;$('cb').hidden=true;$('cb').setAttribute('aria-expanded','true');if(!log.children.length)say('Hello, I am Ndifreke. Pick a question below. These are answers I prepared, not live AI.');$('cx').focus()},closeChat=()=>{$('chat').hidden=true;$('cb').hidden=false;$('cb').setAttribute('aria-expanded','false')};
$('cb').onclick=openChat;$('cx').onclick=()=>{closeChat();$('cb').focus()};$('chat').onkeydown=e=>{if(e.key==='Escape'){closeChat();$('cb').focus()}};
$('cf').onsubmit=e=>{e.preventDefault();const v=$('ci').value.trim();if(!v)return;say(v,1);$('ci').value='';const w=v.toLowerCase().split(/[^a-z0-9]+/).filter(x=>x.length>1&&!['the','you','your','have','do','can','what','with','about','show','me','are','in','projects','project','used','use','any'].includes(x)),m=PROJECTS.map(p=>[p,w.filter(x=>new RegExp('\\b'+x).test([p.n,p.t,p.c,p.s,p.d].join(' ').toLowerCase())).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]);if(m.length){say(m.length===1?'I found one project.':`I found ${m.length} projects.`);proj(m)}else say('I found no project for that. Try a tool such as Excel, SQL, Python or Rust, or pick a question below.')};

// Scroll effects
const jobs=[...document.querySelectorAll('.job')],ln=$('ln'),QS=[];let tops=jobs.map(j=>j.offsetTop);const scr=()=>{ls=performance.now();$('cb').classList.toggle('early',scrollY<innerHeight*.55);$('pg').style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;if(still)return;kick();const H=innerHeight,r=$('jobs').getBoundingClientRect();if(r.top>H*1.2||r.bottom<-H*.2)return;ln.style.transform=`scaleY(${cl((H*.6-r.top)/r.height)})`;tops.forEach((o,i)=>{const q=+ease(cl((o+r.top-H*.55)/(H*.45))).toFixed(3);if(q!==QS[i]){QS[i]=q;jobs[i].style.setProperty('--q',q)}})};addEventListener('scroll',scr,{passive:true});
const fitName=()=>{const h=document.querySelector('.hero h1');h.style.fontSize='';if(innerWidth<=900)return;const g=document.createRange();g.selectNodeContents(h);const w=g.getBoundingClientRect().width,f=parseFloat(getComputedStyle(h).fontSize);h.style.fontSize=f*h.parentNode.clientWidth/w*.995+'px'};
const relay=()=>{tops=jobs.map(j=>j.offsetTop);fitName();lay();calc();scat();spin();place(P0<0?prog():P0);scr()};reset();flts();relay();document.fonts?.ready.then(()=>{fitName();calc();scat()});if(still)ln.style.transform='none';
if(!still){const once=new Set(),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.target===ball){seen=e.isIntersecting;return}if(!e.isIntersecting||once.has(e.target))return;once.add(e.target);if(e.target===sq)type();else if(e.target===$('ppl'))setTimeout(()=>ppl(1),1000);else e.target.classList.add('rise')}),{threshold:.2});[ball,sq,$('ppl'),...document.querySelectorAll('.g>div,.aw>div,.xl')].forEach(e=>io.observe(e));
if(matchMedia('(hover:hover)').matches)document.addEventListener('pointermove',e=>{const c=e.target.closest?.('.tilt');document.querySelectorAll('.tilt.on').forEach(o=>{if(o!==c){o.classList.remove('on');o.style.transform=''}});if(!c)return;const r=c.getBoundingClientRect();c.classList.add('on');c.style.transform=`perspective(1000px) rotateX(${-((e.clientY-r.top)/r.height-.5)*12}deg) rotateY(${((e.clientX-r.left)/r.width-.5)*12}deg)`})}
addEventListener('fontsin',()=>{relay();meas();spin()});let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w||!mob){w=innerWidth;relay()}});
// 3D or light 2D view. The choice is remembered on this device
const md=$('md');md.textContent=lite?'3D view':'2D view';md.title=lite?'Full view with 3D animation':'Light view for slow phones and networks';
const turn=v=>{try{localStorage.setItem('view',v)}catch{}const u=new URL(location);u.searchParams.delete('view');if(v!==((()=>{try{return localStorage.getItem('view')}catch{return''}})()))u.searchParams.set('view',v);location.replace(u.href.split('#')[0])};md.onclick=()=>turn(lite?'3d':'2d');
addEventListener('slowpc',()=>{const s=$('slow');if(!s.dataset.off)s.hidden=false});$('sy').onclick=()=>turn('2d');$('sn').onclick=()=>{$('slow').hidden=true;$('slow').dataset.off=1};
}

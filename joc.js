// Dor: poarta care se joacă, anul pe firul roșu, imaginea mare și roata cu litere
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const X=JSON.parse($('#texte').textContent), A=X.r+'a/';
const incet=matchMedia('(prefers-reduced-motion: reduce)');
const asteapta=ms=>new Promise(r=>setTimeout(r,incet.matches?Math.min(ms,60):ms));
const semn=n=>{ try{ window.goatcounter?.count?.({path:n,title:n,event:true}) }catch{} };

/* ───── poarta: aceleași locuri și aceeași toleranță ca în joc ───── */
{
const O=[['cheie',.370,.665,.060],['stropitoare',.810,.740,.100],['plic',.130,.320,.070],['ghiveci',.130,.800,.080],['medalion',.680,.360,.060],['foarfeca',.430,.740,.070],['fluture',.885,.883,.040],['seminte',.310,.850,.060],['eticheta',.880,.520,.070],['melc',.716,.879,.040]].map(([id,x,y,r])=>({id,x,y,r,nume:X.joc.obiecte[id]}));
const t=$('#tablou'), strat=t.querySelector('.strat'), fund=t.querySelector('.fund'), lista=$('#lista'), scor=$('#scor'), spune=$('#spune'), bSunet=$('#sunet'), bIndiciu=$('#indiciu'), scris=$('#scrisoare'), dupa=$('#dupa'), indemn=$('#indemn');
let gasite, afisate, sunete=null, ocupat=false, prima=true;
const suna=n=>{ if(sunete){ const s=sunete[n]; s.currentTime=0; s.play().catch(()=>{}) } };
bSunet.onclick=()=>{ if(sunete){ sunete=null } else { sunete=Object.fromEntries(['gasit','gresit','incheiat'].map(n=>[n,new Audio(A+n+'.mp3')])); suna('gasit') } bSunet.setAttribute('aria-pressed',String(!!sunete)) };
function scrie(){
  lista.replaceChildren(...afisate.map(o=>{ const li=document.createElement('li'); if(o){ li.textContent=o.nume; li.dataset.id=o.id } else li.style.visibility='hidden'; return li }));
  const rest=O.length-gasite.size-afisate.filter(Boolean).length, li=document.createElement('li'); li.className='inca'; li.textContent=rest>0?X.joc.inca.replace('{n}',rest):''; lista.append(li);
  scor.textContent=X.joc.scor.replace('{n}',gasite.size);
}
function porneste(){
  gasite=new Set(); afisate=O.slice(0,5); ocupat=false; strat.replaceChildren(); t.className='tablou'; t.querySelector('.plin')?.remove();
  indemn.textContent=X.joc.indemn; lista.style.visibility=''; scris.hidden=dupa.hidden=true; bIndiciu.disabled=false; spune.textContent=''; scrie();
}
// distanța în lățimi de imagine; raza crește până aproape de vecinul cel mai apropiat, dar nu peste el
const dist=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.5);
const raza=o=>Math.max(Math.min(o.r,.12),.05,Math.min(.20,.6*Math.min(...O.filter(q=>q!==o&&!gasite.has(q.id)).map(q=>dist(o,q)),.34)));
function cauta(p){ let bun=null,cat=1; for(const o of O) if(!gasite.has(o.id)){ const c=dist(o,p)/raza(o); if(c<cat){ cat=c; bun=o } } return bun }
function zboara(o,spre){
  if(incet.matches||!t.animate) return Promise.resolve();
  const r=t.getBoundingClientRect(), c=spre.getBoundingClientRect(), d=Math.max(62,2.5*o.r*r.width), x0=r.left+o.x*r.width-d/2, y0=r.top+o.y*r.height-d/2, x1=c.left+c.width/2-d/2, y1=c.top+c.height/2-d/2, b=document.createElement('i');
  b.className='bucata'; b.style.cssText=`width:${d}px;height:${d}px;background-image:url("${fund.currentSrc||fund.src}");background-size:${r.width}px ${r.height}px;background-position:${d/2-o.x*r.width}px ${d/2-o.y*r.height}px`;
  document.body.append(b);
  const h=Math.max(60,Math.hypot(x1-x0,y1-y0)*.22), pasi=[...Array(13)].map((_,i)=>{ const k=i/12, q=k<.22?0:(k-.22)/.78, s=k<.22?.7+k/.22*.7:1.4-q*1.05; return {transform:`translate(${x0+(x1-x0)*q}px,${y0+(y1-y0)*q-h*4*q*(1-q)}px) scale(${s})`,opacity:k>.94?0:1} });
  return b.animate(pasi,{duration:900,easing:'cubic-bezier(.4,0,.5,1)'}).finished.catch(()=>{}).then(()=>b.remove());
}
function scantei(o){ if(incet.matches) return; for(let i=0;i<9;i++){ const s=document.createElement('i'), u=i/9*6.283, l=34+(i%3)*12; s.className='scanteie'; s.style.left=o.x*100+'%'; s.style.top=o.y*100+'%'; strat.append(s); s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(u)*l}px,${Math.sin(u)*l}px) scale(.2)`,opacity:0}],{duration:650,easing:'ease-out'}).finished.catch(()=>{}).then(()=>s.remove()) } }
async function gaseste(o){
  gasite.add(o.id); if(prima){ prima=false; semn('dor-poarta-inceput') }
  strat.querySelectorAll('.arata').forEach(b=>b.remove());
  const inel=document.createElement('i'); inel.className='inel'; inel.style.cssText=`left:${o.x*100}%;top:${o.y*100}%;width:${Math.max(o.r,.045)*200}%`; strat.append(inel);
  suna(gasite.size===O.length?'incheiat':'gasit'); scantei(o); spune.textContent=X.joc.gasit.replace('{x}',o.nume);
  if(gasite.size===4){ new Image().src=A+'curte.webp' }
  const loc=afisate.indexOf(o), li=loc>=0?lista.children[loc]:lista.lastElementChild;
  scor.textContent=X.joc.scor.replace('{n}',gasite.size);
  await zboara(o,li); if(!gasite.has(o.id)) return;
  if(loc>=0) li.classList.add('luat');
  await asteapta(420); if(!gasite.has(o.id)) return;
  if(loc>=0) afisate[loc]=O.find(q=>!gasite.has(q.id)&&!afisate.includes(q))||null;
  scrie();
  if(gasite.size===O.length&&!ocupat){ ocupat=true; bIndiciu.disabled=true; indemn.textContent=X.joc.toate; lista.style.visibility='hidden'; await asteapta(500); scris.hidden=false; scris.scrollTop=0; scris.focus({preventScroll:true}); vino() }
}
function vino(){ const r=t.getBoundingClientRect(); if(r.top<0||r.bottom>innerHeight+80) t.scrollIntoView({block:r.height>innerHeight?'start':'center',behavior:incet.matches?'auto':'smooth'}) }
t.addEventListener('click',ev=>{
  if(ocupat||ev.target.closest('button,a,.scrisoare,.dupa')) return;
  const r=t.getBoundingClientRect(), p={x:(ev.clientX-r.left)/r.width,y:(ev.clientY-r.top)/r.height}, o=cauta(p);
  if(o) return gaseste(o);
  const g=document.createElement('i'); g.className='gresit'; g.style.cssText=`left:${p.x*100}%;top:${p.y*100}%`; strat.append(g); setTimeout(()=>g.remove(),520); suna('gresit');
});
bIndiciu.onclick=()=>{
  const o=afisate.find(q=>q&&!gasite.has(q.id))||O.find(q=>!gasite.has(q.id)); if(!o||ocupat) return;
  strat.querySelectorAll('.arata').forEach(b=>b.remove());
  const b=document.createElement('button'); b.type='button'; b.className='arata'; b.setAttribute('aria-label',X.joc.aici.replace('{x}',o.nume)); b.style.cssText=`left:${o.x*100}%;top:${o.y*100}%;width:${Math.max(o.r,.06)*200}%`;
  b.onclick=()=>gaseste(o); strat.append(b); b.focus({preventScroll:true}); vino();
};
$('#deschide').onclick=async()=>{
  semn('dor-poarta-deschisa'); scris.hidden=true;
  const mare=`url("${fund.currentSrc||fund.src}")`; t.querySelectorAll('.aripa').forEach(a=>a.style.backgroundImage=mare); t.querySelector('.curte').style.backgroundImage=`url("${A}curte.webp")`;
  const plin=new Image(); plin.className='plin'; plin.alt=''; plin.src=A+'curte.webp'; await Promise.race([plin.decode().catch(()=>{}),asteapta(2500)]);
  strat.replaceChildren(); strat.before(plin); t.classList.add('usa'); void t.offsetWidth; t.classList.add('deschis');
  await asteapta(1750); t.classList.add('intra'); await asteapta(820); t.classList.add('curtea'); await asteapta(700);
  dupa.hidden=false; dupa.focus({preventScroll:true}); 
};
$('#iar').onclick=()=>{ porneste(); bIndiciu.focus({preventScroll:true}); vino() };
porneste();
}

/* ───── anul pe firul roșu ───── */
{
const an=$('#an'), fir=$('#fir'), carti=[...fir.children], bt=$$('.sezoane button'), in_=$('#inapoi'), out=$('#inainte');
const lin=()=>incet.matches?'auto':'smooth';
let cadru=0;
const max=()=>Math.max(1,fir.scrollWidth-fir.clientWidth);
// locul privit merge de la marginea stângă la cea dreaptă pe măsură ce dai la o parte
function vezi(){ cadru=0; const s=fir.scrollLeft, f=s+s/max()*fir.clientWidth+1; let c=carti[0]; for(const li of carti) if(li.offsetLeft-20<=f) c=li;
  const z=c.dataset.sezon; if(an.dataset.sezon!==z||!bt.some(b=>b.hasAttribute('aria-current'))){ an.dataset.sezon=z; bt.forEach(b=>b.dataset.sezon===z?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')) }
  in_.disabled=s<8; out.disabled=s>max()-8 }
fir.addEventListener('scroll',()=>{ cadru||=requestAnimationFrame(vezi) },{passive:true}); addEventListener('resize',vezi);
const pas=d=>{ const l=carti[1].offsetLeft-carti[0].offsetLeft; fir.scrollBy({left:d*l*Math.max(1,Math.floor(fir.clientWidth/l)-1),behavior:lin()}) };
in_.onclick=()=>pas(-1); out.onclick=()=>pas(1);
bt.forEach(b=>b.onclick=()=>{ const c=carti.find(l=>l.dataset.sezon===b.dataset.sezon), x=c.offsetLeft+c.offsetWidth*.35, i=carti.indexOf(c); fir.scrollTo({left:i?Math.min(max(),x/(1+fir.clientWidth/max())):0,behavior:lin()}) });
// tras cu mouse-ul
let jos=null, tras=false;
fir.addEventListener('pointerdown',e=>{ if(e.pointerType==='mouse'&&e.button===0){ jos={x:e.clientX,s:fir.scrollLeft}; tras=false } });
addEventListener('pointermove',e=>{ if(!jos) return; const d=e.clientX-jos.x; if(!tras&&Math.abs(d)>6){ tras=true; fir.classList.add('tras') } if(tras) fir.scrollLeft=jos.s-d });
addEventListener('pointerup',()=>{ if(jos){ jos=null; fir.classList.remove('tras'); setTimeout(()=>tras=false,0) } });
fir.addEventListener('dragstart',e=>e.preventDefault());

/* imaginea mare */
const d=$('#mare'), im=$('#mareImg'), h=$('#mareH'), p=$('#mareP'); let i=0;
const arata=n=>{ i=(n+carti.length)%carti.length; const c=carti[i], m=c.querySelector('img'); im.src=m.currentSrc||m.src; const g=new Image(), k=i; g.src=m.dataset.mare; g.decode().then(()=>{ if(k===i) im.src=g.src }).catch(()=>{}); h.textContent=im.alt=c.querySelector('h3').textContent; p.textContent=c.querySelector('p').textContent };
fir.addEventListener('click',e=>{ const b=e.target.closest('.poza'); if(!b||tras) return; arata(+b.dataset.i); d.showModal() });
d.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>arata(i+ +b.dataset.d));
$('#inchide').onclick=()=>d.close();
d.addEventListener('click',e=>{ if(e.target===d||e.target.tagName==='FIGURE') d.close() });
d.addEventListener('keydown',e=>{ if(e.key==='ArrowRight') arata(i+1); if(e.key==='ArrowLeft') arata(i-1) });
d.addEventListener('close',()=>{ const c=carti[i]; c.scrollIntoView({inline:'center',block:'nearest'}); c.querySelector('.poza').focus({preventScroll:true}) });
let x0=null; d.addEventListener('touchstart',e=>{ x0=e.touches.length===1?e.touches[0].clientX:null },{passive:true}); d.addEventListener('touchend',e=>{ if(x0===null) return; const q=e.changedTouches[0].clientX-x0; if(Math.abs(q)>50) arata(i+(q<0?1:-1)) },{passive:true});
vezi();
}

/* ───── roata cu litere: nivelul „Ce se scrie în scrisori” ───── */
{
const roata=$('#roata'), bt=[...roata.querySelectorAll('button')], linie=$('#traseu'), loc=$('#cuvinte'), zis=$('#raspuns');
const CUV=['DO','OR','ROD','DOR']; let aflate=new Set(), drum=[], apasat=false, atins=0, ceas=0;
const casute=()=>loc.replaceChildren(...CUV.map(c=>{ const r=document.createElement('div'); r.dataset.c=c; r.append(...[...c].map(l=>{ const s=document.createElement('span'); s.textContent=aflate.has(c)?l:''; return s })); if(aflate.has(c)) r.className='aflat'; return r }));
const centru=b=>{ const r=roata.getBoundingClientRect(), q=b.getBoundingClientRect(); return [(q.left+q.width/2-r.left)/r.width*220,(q.top+q.height/2-r.top)/r.height*220] };
const traseu=e=>{ const v=drum.map(centru); if(e&&drum.length){ const r=roata.getBoundingClientRect(); v.push([(e.clientX-r.left)/r.width*220,(e.clientY-r.top)/r.height*220]) } linie.setAttribute('points',v.map(q=>q.join()).join(' ')); bt.forEach(b=>b.classList.toggle('prins',drum.includes(b))) };
const pune=b=>{ if(!drum.includes(b)){ drum.push(b); return true } if(drum.at(-2)===b) drum.pop() };
function trimite(){ clearTimeout(ceas); const c=drum.map(b=>b.dataset.l).join(''); if(c.length>1){ if(CUV.includes(c)&&!aflate.has(c)){ aflate.add(c); const r=[...loc.children].find(q=>q.dataset.c===c); r.className='aflat'; [...r.children].forEach((s,i)=>s.textContent=c[i]); spune(c) } else if(c.length>1) spune(aflate.has(c)?c:null) } drum=[]; traseu() }
function spune(c){ const gata=aflate.has('DOR'); zis.className='raspuns'+(gata?' bun':''); zis.textContent=gata?'DOR. '+X.dor.gata:(c||'')+(c?' · ':'')+X.dor.scor.replace('{n}',aflate.size); if(c==='DOR') semn('dor-cuvant') }
roata.addEventListener('pointerdown',e=>{ const b=e.target.closest('button'); if(!b) return; e.preventDefault(); clearTimeout(ceas); apasat=true; atins=drum.length; pune(b); traseu(e) });
addEventListener('pointermove',e=>{ if(!apasat) return; const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('#roata button'); if(b) pune(b); traseu(e) });
addEventListener('pointerup',()=>{ if(!apasat) return; apasat=false; const tras=drum.length-atins>1; traseu(); if(tras||drum.length===3) return trimite(); ceas=setTimeout(trimite,drum.length>1?1100:4000) });
addEventListener('pointercancel',()=>{ apasat=false; drum=[]; traseu() });
bt.forEach(b=>b.addEventListener('click',e=>{ if(e.detail) return; clearTimeout(ceas); pune(b); traseu(); if(drum.length===3) trimite(); else ceas=setTimeout(trimite,drum.length>1?1600:6000) }));
casute(); spune(null);
}
}

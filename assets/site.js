(()=>{
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Mobile navigation: keyboard/touch accessible, closes after navigation.
const nav=document.querySelector('.navlinks');
const navin=document.querySelector('.navin');
if(nav&&navin){
 const toggle=document.createElement('button');toggle.className='mobile-nav-toggle';toggle.type='button';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','primary-navigation');toggle.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Menu</span>';
 nav.id='primary-navigation';navin.insertBefore(toggle,nav);
 const closeNav=()=>{nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.querySelector('span').textContent='Menu'};
 toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);toggle.querySelector('span').textContent=open?'Close':'Menu'});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(window.matchMedia('(max-width: 900px)').matches)closeNav()}));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeNav();nav.querySelectorAll('details[open]').forEach(d=>d.open=false)}});
 window.addEventListener('resize',()=>{if(window.innerWidth>900)closeNav()});
}

const bar=document.createElement('div');bar.className='scroll-progress';document.body.prepend(bar);
const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?(scrollY/max)*100:0)+'%'};addEventListener('scroll',update,{passive:true});update();
if(!reduce&&'IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.card,.panel,.more,.feature,.gallery figure,.section-head').forEach(el=>{el.classList.add('reveal');io.observe(el)})}
const lb=document.getElementById('lightbox');if(!lb)return;const img=lb.querySelector('img');const close=lb.querySelector('button');let gallery=[],index=0;
const prev=document.createElement('button');prev.className='lb-nav lb-prev';prev.textContent='‹';prev.setAttribute('aria-label','Previous image');const next=document.createElement('button');next.className='lb-nav lb-next';next.textContent='›';next.setAttribute('aria-label','Next image');const cap=document.createElement('div');cap.className='lb-caption';lb.append(prev,next,cap);
function show(i){index=(i+gallery.length)%gallery.length;const el=gallery[index];img.src=el.src;img.alt=el.alt||'Expanded project evidence';cap.textContent=el.closest('figure')?.querySelector('figcaption')?.textContent||el.alt||'';prev.style.display=next.style.display=gallery.length>1?'block':'none'}
document.addEventListener('click',e=>{const target=e.target.closest('img.zoom');if(!target)return;gallery=[...document.querySelectorAll('img.zoom')].filter(x=>x.offsetParent!==null);show(gallery.indexOf(target));lb.classList.add('open');document.body.style.overflow='hidden'});
function hide(){lb.classList.remove('open');document.body.style.overflow=''}close.addEventListener('click',hide);prev.addEventListener('click',()=>show(index-1));next.addEventListener('click',()=>show(index+1));lb.addEventListener('click',e=>{if(e.target===lb)hide()});document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')hide();if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)});
})();
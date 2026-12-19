const nav=document.querySelector('#nav'),menu=document.querySelector('#menu');
const groups=[...nav.querySelectorAll('details')];
function closeOthers(keep){for(const group of groups)if(group!==keep)group.open=false}
function hide(){closeOthers();nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>{if(nav.classList.contains('open'))hide();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true')}};
for(const group of groups){
 group.addEventListener('toggle',()=>{if(group.open)closeOthers(group)});
}
document.addEventListener('click',e=>{if(!e.target.closest('header'))hide()});
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&e.target!==menu)hide()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const open=groups.find(el=>el.open);if(open){open.open=false;open.querySelector('summary').focus()}else{hide();menu.focus()}}});
document.querySelector('#compose')?.addEventListener('submit',e=>{
 e.preventDefault();const data=new FormData(e.target);
 location.href='mailto:info@kamcyber.com?subject='+encodeURIComponent(data.get('subject'))+'&body='+encodeURIComponent(data.get('message'));
});
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
if(window.Swiper&&document.querySelector('.sectors')){
 new Swiper('.sectors',{slidesPerView:1,spaceBetween:24,speed:reduced.matches?0:450,rewind:true,breakpoints:{700:{slidesPerView:2},1080:{slidesPerView:3}},navigation:{nextEl:'.next',prevEl:'.prev'}});
}
if(window.gsap&&!reduced.matches){
 if(document.querySelector('.intro')) gsap.from('.intro > *',{y:16,opacity:0,stagger:.08,duration:.65,ease:'power2.out'});
 if(document.querySelector('.earth'))gsap.from('.earth',{opacity:0,scale:.94,duration:1.1});
 const watcher=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){gsap.from(entry.target,{y:20,duration:.6,opacity:.25,ease:'power2.out'});watcher.unobserve(entry.target)}
 }),{threshold:.05});
 document.querySelectorAll('.pillars section,.tech,.company .wrap').forEach(el=>watcher.observe(el));
}

if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 let timer;
 for(const group of groups){
  group.addEventListener('mouseenter',()=>{
   if(innerWidth<=1100)return;
   clearTimeout(timer);
   timer=setTimeout(()=>{closeOthers(group);group.open=true},150);
  });
  group.addEventListener('mouseleave',()=>{clearTimeout(timer);timer=setTimeout(()=>group.open=false,280)});
  group.addEventListener('click',()=>clearTimeout(timer));
 }
}


matchMedia('(max-width:1100px)').addEventListener('change',hide);

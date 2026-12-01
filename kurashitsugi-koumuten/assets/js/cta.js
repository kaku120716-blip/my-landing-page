/* 固定CTAは読んでいる内容と競合させず、相談フォームでは生成しません。 */
(()=>{'use strict';const cta=document.querySelector('.fixed-cta');if(!cta)return;
 const hero=document.querySelector('.hero'),ends=[...document.querySelectorAll('.contact-band,.site-footer')],menu=document.querySelector('.menu-toggle'),visibleEnds=new Set();let endVisible=false;
 function update(){const threshold=hero?hero.offsetHeight-100:220;cta.hidden=window.scrollY<threshold||endVisible||menu?.getAttribute('aria-expanded')==='true';document.body.classList.toggle('cta-visible',!cta.hidden)}
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)visibleEnds.add(entry.target);else visibleEnds.delete(entry.target)});endVisible=visibleEnds.size>0;update()},{threshold:0});ends.forEach(end=>observer.observe(end));}
 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});
 if(menu)new MutationObserver(update).observe(menu,{attributes:true,attributeFilter:['aria-expanded']});update();
})();

/* 全ページ共通：メニュー・スクロール・資料印刷 */
(()=>{'use strict';const header=document.querySelector('.site-header'),menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation'),top=document.querySelector('.page-top');
document.documentElement.classList.add('js');
function closeMenu(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');const label=menu?.querySelector('.sr-only');if(label)label.textContent='メニューを開く'}
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);const label=menu.querySelector('.sr-only');if(label)label.textContent=open?'メニューを閉じる':'メニューを開く'});
window.matchMedia('(min-width:1251px)').addEventListener('change',closeMenu);
document.addEventListener('focusin',e=>{if(menu?.getAttribute('aria-expanded')==='true'&&!header?.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}});
nav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('click',e=>{if(!header?.contains(e.target))closeMenu()});
function scroll(){header?.classList.toggle('scrolled',window.scrollY>70);if(top){top.hidden=window.scrollY<=500;top.classList.toggle('visible',window.scrollY>500)}}scroll();window.addEventListener('scroll',scroll,{passive:true});
document.querySelector('#print-guide')?.addEventListener('click',()=>window.print());
let opened=[];window.addEventListener('beforeprint',()=>{opened=[...document.querySelectorAll('details')].filter(d=>!d.open);opened.forEach(d=>d.open=true)});window.addEventListener('afterprint',()=>opened.forEach(d=>d.open=false));
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('tab-inactive',document.hidden));
})();

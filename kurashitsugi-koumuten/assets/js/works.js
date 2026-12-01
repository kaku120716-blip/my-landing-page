/* 一覧の通常リンクは静的HTML。絞り込みだけを拡張します。 */
(() => {
  'use strict';
  const buttons=[...document.querySelectorAll('[data-filter]')];
  const cards=[...document.querySelectorAll('[data-category]')];
  buttons.forEach(button=>button.addEventListener('click',()=>{
    let count=0;
    cards.forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;if(!card.hidden)count++;});
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    document.querySelector('#work-count').textContent=`${count}件の施工事例`;
  }));
})();

/* 入力はDOM内だけに保持。外部送信・Cookie・Storageへの保存はしません。 */
(() => {
  'use strict';
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const ids = ['name', 'email', 'area', 'message', 'date', 'time'];
  const required = ['name', 'email', 'area', 'message'];
  const labels = {name: 'お名前', email: 'メールアドレス', area: '工事予定エリア', message: 'ご相談内容'};
  const confirmation = document.querySelector('#confirmation');
  const completed = document.querySelector('#completed');
  const title = document.querySelector('#form-stage-title');
  const context = document.querySelector('#selected-case');
  const input = id => document.getElementById(id);
  const cases = {
    kitchen: {title: '台所の使い勝手を改善', example: 'キッチンの通路が狭く、作業スペースや収納に困っています。部分リフォームについて相談したいです。'},
    living: {title: '居間の冷えに対応', example: '冬の居間の足元が冷え、建具も開け閉めしづらいため、内窓や床材のリフォームについて相談したいです。'},
    entrance: {title: '玄関まわりの小修繕', example: '玄関まわりの外壁の傷みと雨どいの詰まりが気になっています。小修繕について相談したいです。'}
  };
  function progress(step) {
    document.querySelectorAll('[data-form-step]').forEach(item => {
      if (item.dataset.formStep === step) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
    if (title) title.textContent = {input: 'ご相談内容の入力', confirm: '入力内容の確認', complete: 'デモの確認完了'}[step];
  }
  function applyCase() {
    // URLへ渡すのは事例の分類名だけ。個人情報は含めません。
    const key = new URLSearchParams(location.search).get('case');
    const selected = Object.hasOwn(cases, key) ? cases[key] : null;
    if (!selected) return;
    context.textContent = `施工事例「${selected.title}」からのご相談です。下の文例は自由に書き換えられます。`;
    context.hidden = false;
    input('message').value = selected.example;
  }
  function clearInput() {
    form.reset();
    document.querySelectorAll('[data-confirm]').forEach(el => el.textContent = '');
  }
  function clearErrors() {
    document.querySelector('#form-errors').textContent = '';
    required.forEach(id => {
      input(id).removeAttribute('aria-invalid');
      input(id + '-error').textContent = '';
    });
  }
  document.querySelector('#review').disabled = false;
  applyCase();
  form.addEventListener('submit', event => {
    event.preventDefault();
    const errors = [];
    required.forEach(id => {
      const field = input(id);
      let message = '';
      if (!field.value.trim()) message = `${labels[id]}を${id === 'area' ? '選択' : '入力'}してください。`;
      else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) message = 'メールアドレスを正しい形式で入力してください。';
      input(id + '-error').textContent = message;
      field.setAttribute('aria-invalid', String(Boolean(message)));
      if (message) errors.push(field);
    });
    document.querySelector('#form-errors').textContent = errors.length ? '入力内容をご確認ください。未入力または形式に誤りのある項目があります。' : '';
    if (errors.length) return errors[0].focus();
    ids.forEach(id => {
      let value = input(id).value.trim();
      if (id === 'date' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
        const [year, month, day] = value.split('-').map(Number);
        value = `${year}年${month}月${day}日`;
      }
      document.querySelector(`[data-confirm="${id}"]`).textContent = value || '指定なし';
    });
    form.hidden = true;
    confirmation.hidden = false;
    progress('confirm');
    confirmation.focus();
    confirmation.scrollIntoView({block: 'start'});
  });
  document.querySelector('#back').addEventListener('click', () => {
    confirmation.hidden = true;
    form.hidden = false;
    progress('input');
    input('name').focus();
  });
  document.querySelector('#complete').addEventListener('click', () => {
    clearInput();
    confirmation.hidden = true;
    completed.hidden = false;
    if (context) context.hidden = true;
    progress('complete');
    completed.focus();
    completed.scrollIntoView({block: 'start'});
  });
  window.addEventListener('pagehide', clearInput);
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    clearInput(); clearErrors();
    form.hidden = false;
    confirmation.hidden = completed.hidden = true;
    progress('input');
    applyCase();
  });
})();

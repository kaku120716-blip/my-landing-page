/* 個人情報はDOM内だけ。通信・永続保存を行いません。 */
(() => {
  'use strict';
  const form=document.querySelector('#contact-form');
  if(!form)return;
  const ids=['name','email','phone','area','part','message','date','time'];
  const required=['name','email','area','part','message','consent'];
  const labels={name:'氏名',email:'メールアドレス',area:'工事予定エリア',part:'相談希望箇所',message:'相談内容'};
  const el=id=>document.getElementById(id);
  const confirmation=el('confirmation'),completed=el('completed');
  const cases={
    kitchen:{title:'台所の使い勝手を改善',part:'水回り',example:'キッチンの通路が狭く、作業スペースや収納に困っています。部分リフォームについて相談したいです。'},
    living:{title:'居間の冷えに対応',part:'内装・間取り',example:'冬の居間の足元が冷え、建具も開け閉めしづらいため、内窓や床材について相談したいです。'},
    entrance:{title:'玄関まわりの小修繕',part:'外回り',example:'玄関まわりの外壁の傷みと雨どいの詰まりが気になっています。小修繕について相談したいです。'}
  };
  function progress(step){
    document.querySelectorAll('[data-form-step]').forEach(item=>{
      if(item.dataset.formStep===step)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');
    });
    el('form-stage-title').textContent={input:'ご相談内容の入力',confirm:'入力内容の確認',complete:'デモの確認完了'}[step];
  }
  function applyCase(){
    const key=new URLSearchParams(location.search).get('case');if(!Object.hasOwn(cases,key))return;
    const c=cases[key];el('selected-case').textContent=`施工事例「${c.title}」からのご相談です。文例は自由に書き換えられます。`;
    el('selected-case').hidden=false;el('message').value=c.example;el('part').value=c.part;
  }
  function clearInput(){form.reset();document.querySelectorAll('[data-confirm]').forEach(n=>n.textContent='');}
  function clearErrors(){el('form-errors').textContent='';[...required,'phone'].forEach(id=>{el(id).removeAttribute('aria-invalid');el(id+'-error').textContent='';});}
  el('review').disabled=false;applyCase();
  form.addEventListener('submit',event=>{
    event.preventDefault();clearErrors();const errors=[];
    [...required,'phone'].forEach(id=>{
      const field=el(id);let error='';
      if(id==='consent'){if(!field.checked)error='プライバシーポリシーを確認し、同意してください。';}
      else if(required.includes(id)&&!field.value.trim())error=`${labels[id]}を${['area','part'].includes(id)?'選択':'入力'}してください。`;
      else if(id==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()))error='メールアドレスを正しい形式で入力してください。';
      else if(id==='phone'&&field.value.trim()){
        const phone=field.value.normalize('NFKC').trim();
        const digits=phone.replace(/\D/g,'');
        if(!/^[0-9+()\-ー\s]+$/.test(phone)||digits.length<6||digits.length>15)error='電話番号は6〜15桁の数字で入力してください。ハイフン・括弧・先頭の＋も使用できます。';
        else if(phone.includes('+')&&!/^\+[^+]+$/.test(phone))error='＋は電話番号の先頭に1つだけ入力してください。';
      }
      if(error){field.setAttribute('aria-invalid','true');el(id+'-error').textContent=error;errors.push(field);}
    });
    if(errors.length){el('form-errors').textContent=`${errors.length}項目の入力内容をご確認ください。`;errors[0].focus();return;}
    ids.forEach(id=>{
      let value=el(id).value.trim();
      if(id==='date'&&/^\d{4}-\d{2}-\d{2}$/.test(value)){const [y,m,d]=value.split('-');value=`${y}年${Number(m)}月${Number(d)}日`;}
      document.querySelector(`[data-confirm="${id}"]`).textContent=value||'指定なし';
    });
    form.hidden=true;confirmation.hidden=false;progress('confirm');confirmation.focus();confirmation.scrollIntoView({block:'start'});
  });
  el('back').addEventListener('click',()=>{confirmation.hidden=true;form.hidden=false;progress('input');el('name').focus();});
  el('complete').addEventListener('click',()=>{clearInput();clearErrors();confirmation.hidden=true;completed.hidden=false;el('selected-case').hidden=true;progress('complete');completed.focus();completed.scrollIntoView({block:'start'});});
  window.addEventListener('pagehide',clearInput);
  window.addEventListener('pageshow',event=>{if(!event.persisted)return;clearInput();clearErrors();form.hidden=false;confirmation.hidden=completed.hidden=true;progress('input');applyCase();});
})();

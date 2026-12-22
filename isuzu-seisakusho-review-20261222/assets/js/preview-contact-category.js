(()=> {
 const category = new URLSearchParams(location.search).get('category');
 const options = new Map([
  ['試用',['購入前の実機試用のご相談','検討中の製品・試験条件・確認したいことを整理してください。修理時の代替機貸出や受託試験とは別の案内です。専用窓口・対象機種・利用条件は未確定です。']],
  ['修理',['修理・故障のご相談','お使いの機種・型式・製造番号・症状を分かる範囲で整理してください。修理時の代替機については、修理窓口にご確認ください。']]
 ]);
 const details = options.get(category);
 if (!details) return;
 for (const a of document.querySelectorAll('[data-preview-category]')) if (a.dataset.previewCategory === category) {
  a.setAttribute('aria-current','page');
  a.style.fontWeight='bold';
 }
 document.querySelector('#preview-category-title').textContent=details[0];
 document.querySelector('#preview-category-copy').textContent=details[1];
 document.querySelector('#preview-category-guide').hidden=false;
})();

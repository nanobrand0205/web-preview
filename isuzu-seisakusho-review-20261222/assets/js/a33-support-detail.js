/* ISUZU Support A33: scoped to support.html; no form submissions or external requests. */
(() => {
 'use strict';
 const root=document.querySelector('main.support-v2'); if(!root)return;
 const input=document.querySelector('#faq-keyword');
 const details=[...root.querySelectorAll('.sv-faq-item')];
 const buttons=[...root.querySelectorAll('.sv-faq-filter')];
 const count=document.querySelector('#faq-result-count');
 const empty=document.querySelector('#faq-empty');
 let category='すべて';
 const norm=s=>(s||'').normalize('NFKC').toLowerCase().replace(/[\s\-ー_]/g,'');
 const render=()=>{
  const q=norm(input.value);
  let n=0;
  for(const el of details){
   const matches=(category==='すべて'||el.dataset.category===category)&&(!q||norm(el.textContent).includes(q));
   el.hidden=!matches;
   if(!matches)el.open=false;
   if(matches)n++;
  }
  count.textContent=n+'件の質問を表示 / 全22件';
  empty.hidden=n!==0;
 };
 buttons.forEach(button=>button.addEventListener('click',()=>{
  category=button.dataset.category;
  buttons.forEach(b=>{const yes=b===button;b.classList.toggle('is-active',yes);b.setAttribute('aria-pressed',yes?'true':'false')});
  render();
 }));
 input.addEventListener('input',render);
 render();
 // The shared renderer labels its result as a design preview; use user-facing wording here.
 const manualCount=document.querySelector('#a20-manual-count');
 if(manualCount){
  const normalizeLabel=()=>{
   const t=manualCount.textContent||'';
   const m=t.match(/旧公式掲載\s*(\d+)件（確認用）/);
   if(m)manualCount.textContent=`取扱説明書 ${m[1]}件`; 
  };
  const observer=new MutationObserver(normalizeLabel);
  observer.observe(manualCount,{childList:true,characterData:true,subtree:true});
  normalizeLabel();
 }
 // Exact title matches first, related items still available. Scoped to this page only.
 const query=document.querySelector('#a20-manual-query');
 const data=window.ISUZU_REVIEW_DATA;
 if(query&&data&&Array.isArray(data.manuals)){
  const base=data.manuals.map((v,i)=>({...v,_manualOriginalPosition:i}));
  let syncing=false;
  const sort=()=>{
   if(syncing)return;syncing=true;
   const s=norm(query.value);
   const score=m=>{
    if(!s)return 9;
    const name=norm(m.title), model=norm((m.title.match(/[A-Z]{2,}[\w\-]*/g)||[]).join(' '));
    if(name===s||model===s)return 0;
    if(name.startsWith(s)||model.startsWith(s))return 1;
    if(name.includes(s)||model.includes(s))return 2;
    return 3;
   };
   data.manuals.splice(0,data.manuals.length,...base.slice().sort((a,b)=>score(a)-score(b)||a._manualOriginalPosition-b._manualOriginalPosition));
   // Existing renderer is responsible for actual PDF links and category filtering.
   query.dispatchEvent(new Event('input',{bubbles:false}));
   syncing=false;
  };
  query.addEventListener('input',sort);
  sort();
 }
})();

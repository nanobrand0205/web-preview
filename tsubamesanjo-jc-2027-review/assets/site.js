'use strict';
(()=>{
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const menu=$('[data-mobile-menu]'),nav=$('#mobile-nav');
if(menu&&nav){const setMenu=open=>{menu.setAttribute('aria-expanded',String(open));nav.hidden=!open;document.body.classList.toggle('menu-open',open)};menu.addEventListener('click',()=>setMenu(nav.hidden));nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)})}
const overlay=$('#site-search'),openSearch=$$('[data-open-search]'),closeSearch=$('[data-close-search]'),searchInput=$('#global-search-input'),results=$('#global-search-results');
const index=[
['TOP','活動・会員・入会・賛助の案内','/'],['燕三条JCについて','団体概要・理念・ビジョン・沿革','/about/'],['沿革・歴史','1965 1966 1997 統合','/about/history/'],['JC運動の歴史','国際青年会議所 日本青年会議所 歴史','/about/network/'],['2027年度活動内容','理事長 委員会 基本方針','/2027/'],['役員所感・委員会方針','年度組織と各委員会の活動','/2027/#organization'],['委員会・活動','過去事業 地域文化 産業 ひとづくり','/activities/'],['三条祭り','大名行列 若衆会 まちづくり','/activities/#community'],['ASPAC','2026 テストマーケティング 地域産業','/activities/#community'],['異業種交流会','2026 セミナー 地域交流','/activities/#growth'],['会員の成長','例会 交流 出向 学び','/activities/#growth'],['メンバー','会員紹介 業種','/members/'],['入会案内','正会員 年会費 入会金 条件','/join/'],['正会員として得られる経験','経営者 会社員 仕事 学び 交流','/join/#regular-membership'],['賛助会員','支援 制度 口数 金額','/join/#supporters'],['トピックス','イベント 事業報告','/news/'],['お問い合わせ','連絡先 窓口 相談','/contact/']];
function relative(route){let p=location.pathname;let parts=p.split('/').filter(Boolean);if(!p.endsWith('/'))parts.pop();let depth=0; // find current site root from location path by stripping route-depth
let current=document.body.dataset.page||'/';depth=current==='/'?0:current.split('/').filter(Boolean).length;let rel='../'.repeat(depth);if(route==='/')return rel+'index.html';return rel+route.split('#')[0].replace(/^\//,'')+'index.html'+(route.includes('#')?'#'+route.split('#')[1]:'')}
let previousFocus=null;
const toggleSearch=open=>{if(!overlay)return;overlay.hidden=!open;document.body.style.overflow=open?'hidden':'';if(open){previousFocus=document.activeElement;searchInput.focus();showResults('')}else if(previousFocus&&previousFocus.focus)previousFocus.focus()};
if(openSearch.length&&closeSearch){openSearch.forEach(b=>b.addEventListener('click',()=>{if(nav&&!nav.hidden){nav.hidden=true;menu?.setAttribute('aria-expanded','false')}toggleSearch(true)}));closeSearch.addEventListener('click',()=>toggleSearch(false));overlay.addEventListener('click',e=>{if(e.target===overlay)toggleSearch(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.hidden)toggleSearch(false);if((e.key==='k'&&(e.ctrlKey||e.metaKey))){e.preventDefault();toggleSearch(true)}})}
function norm(s){return s.normalize('NFKC').toLowerCase()}
function showResults(q){if(!results)return;const query=norm(q.trim());const hits=index.filter(i=>!query||norm(i[0]+' '+i[1]).includes(query)).slice(0,14);results.innerHTML=hits.length?hits.map(i=>`<a href="${relative(i[2])}"><strong>${esc(i[0])}</strong><small>${esc(i[1])}</small></a>`).join(''):'<p>該当するページは見つかりませんでした。</p>'}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
if(searchInput)searchInput.addEventListener('input',()=>showResults(searchInput.value));
const cards=$$('#activity-cards .story-card'),filterBtns=$$('[data-filter]'),filterSearch=$('[data-filter-search]'),counter=$('.result-count'),empty=$('#activity-no-results');let selected='all';
function applyFilters(){const q=norm(filterSearch?.value.trim()||'');let count=0;cards.forEach(card=>{const ok=(selected==='all'||card.dataset.kind===selected)&&(!q||norm(card.dataset.search||'').includes(q));card.hidden=!ok;if(ok)count++});if(counter)counter.textContent=`${count}件の活動が見つかりました`;if(empty)empty.hidden=count!==0}
filterBtns.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.filter;filterBtns.forEach(x=>{x.classList.toggle('is-active',x===b);x.setAttribute('aria-pressed',String(x===b))});applyFilters()}));if(filterSearch)filterSearch.addEventListener('input',applyFilters);
let newstag='all';const newsbuttons=$$('[data-news-filter]');newsbuttons.forEach(b=>b.addEventListener('click',()=>{newstag=b.dataset.newsFilter;newsbuttons.forEach(x=>{x.classList.toggle('is-active',x===b);x.setAttribute('aria-pressed',String(x===b))});$$('[data-news-tag]').forEach(x=>x.hidden=newstag!=='all'&&x.dataset.newsTag!==newstag)}));
})();

(() => {
  const panel = document.querySelector('[data-review-inquiry]');
  if (!panel) return;
  const picker = panel.querySelector('#review-purpose');
  const guide = panel.querySelector('#review-guide p');
  const status = panel.querySelector('[data-review-status]');
  const body = panel.querySelector('#example-body');
  const submit = panel.querySelector('[data-sample-submit]');
  if (!picker || !guide || !status || !body || !submit) return;
  const copy = {
    general: 'お問い合わせの種類を選んでください。',
    join: '入会条件や活動内容、手続きについて確認したいことをお伝えください。',
    employee: '参加を検討している社員の人数や、経験してほしいこと、活動時間や費用のご質問をお伝えください。',
    support: '関心のある地域活動や、賛助会員制度について確認したい条件をお伝えください。',
    event: '事業名や日程、事業についてのご質問をお伝えください。',
    other: 'お問い合わせ内容をお伝えください。'
  };
  const urlValue = new URLSearchParams(window.location.search).get('purpose');
  const aliases = {employee:'join',collab:'event'};
  const selectedPurpose = aliases[urlValue] || urlValue;
  if (Array.from(picker.options).some(o=>o.value===selectedPurpose)) picker.value = selectedPurpose;
  const update = () => {
    guide.textContent = copy[picker.value];
    body.placeholder = picker.value === 'general' ? 'お問い合わせ内容をお書きください' : copy[picker.value];
    status.hidden = true;
    status.textContent = '';
  };
  picker.addEventListener('change', update);
  submit.addEventListener('click', () => {
    status.hidden = false;
    status.textContent = picker.value === 'general'
      ? 'お問い合わせの種類を選んでください。'
      : 'お問い合わせの種類：' + picker.options[picker.selectedIndex].text + '。入力内容をご確認ください。';
  });
  update();
})();

(() => {document.querySelectorAll('[data-topics]').forEach(section=>{const list=section.querySelector('.topic-strip');const buttons=Array.from(section.querySelectorAll('[data-topic-filter]'));const year=section.querySelector('select[data-topic-year]');const query=section.querySelector('input[data-topic-search]');const entries=Array.from(list.querySelectorAll('[data-topic-category]'));const paginated=Boolean(section.querySelector('[data-page-number]'));const count=section.querySelector('[data-topic-count]'),empty=section.querySelector('[data-topic-empty]'),prev=section.querySelector('[data-page-prev]'),next=section.querySelector('[data-page-next]'),num=section.querySelector('[data-page-number]');const params=new URLSearchParams(location.search);let filter=paginated?(params.get('group')||params.get('category')||'all'):'all',page=1;if(!buttons.some(b=>b.dataset.topicFilter===filter))filter='all';if(year&&params.get('year')&&[...year.options].some(o=>o.value===params.get('year')))year.value=params.get('year');function apply(){buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topicFilter===filter)));const matched=entries.filter(e=>{const c=e.dataset.topicCategory,g=e.dataset.topicGroup;return (filter==='all'||filter==='notice'&&c==='お知らせ'||filter===g)&&(!year||year.value==='all'||year.value===e.dataset.topicYear)&&(!query||!query.value.trim()||(e.dataset.topicSearch||'').normalize('NFKC').toLowerCase().includes(query.value.trim().normalize('NFKC').toLowerCase()))});const pages=Math.max(1,Math.ceil(matched.length/12));page=Math.min(page,pages);const shown=new Set(paginated?matched.slice((page-1)*12,page*12):matched.slice(0,10));entries.forEach(e=>e.hidden=!shown.has(e));if(count)count.textContent=matched.length+'件';if(empty)empty.hidden=Boolean(matched.length);if(num)num.textContent=page+' / '+pages;if(prev)prev.disabled=page<=1;if(next)next.disabled=page>=pages;list.scrollTo({left:0,behavior:'auto'});}buttons.forEach(btn=>btn.addEventListener('click',()=>{filter=btn.dataset.topicFilter;page=1;apply()}));year?.addEventListener('change',()=>{page=1;apply()});query?.addEventListener('input',()=>{page=1;apply()});prev?.addEventListener('click',()=>{page--;apply();section.scrollIntoView({behavior:'smooth',block:'start'})});next?.addEventListener('click',()=>{page++;apply();section.scrollIntoView({behavior:'smooth',block:'start'})});const scroll=dir=>{const item=list.querySelector('.topic-entry:not([hidden])');if(item)list.scrollBy({left:dir*(item.getBoundingClientRect().width+20),behavior:'smooth'})};section.querySelector('[data-topic-prev]')?.addEventListener('click',()=>scroll(-1));section.querySelector('[data-topic-next]')?.addEventListener('click',()=>scroll(1));apply();});})();

(() => {
 const root=document.querySelector('.jc27-sunrise');if(!root)return;
 const slides=[...root.querySelectorAll('.jc-hero-slide')],dots=[...root.querySelectorAll('[data-hero-slide]')];
 if(slides.length<2)return;
 const pause=root.querySelector('.jc-hero-pause'),label=root.querySelector('.jc-hero-photo-label');
 const labels=['','過年度活動写真：地域の祭り','過年度活動写真：メンバーの活動'];
 let index=0,timer=null,paused=window.matchMedia('(prefers-reduced-motion: reduce)').matches,hovering=false,focused=false;
 function show(i){index=(i+slides.length)%slides.length;slides.forEach((s,j)=>s.classList.toggle('is-active',j===index));dots.forEach((d,j)=>d.setAttribute('aria-current',String(j===index)));label.hidden=!labels[index];label.textContent=labels[index];}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;}
 function schedule(){stop();if(!paused&&!hovering&&!focused&&!document.hidden)timer=setInterval(()=>show(index+1),5000);}
 function sync(){pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',paused?'自動切替を再開':'自動切替を一時停止');pause.textContent=paused?'▶':'Ⅱ';schedule();}
 dots.forEach((b,i)=>b.addEventListener('click',()=>{show(i);schedule()}));
 root.querySelector('.jc-hero-prev').addEventListener('click',()=>{show(index-1);schedule()});
 root.querySelector('.jc-hero-next').addEventListener('click',()=>{show(index+1);schedule()});
 pause.addEventListener('click',()=>{paused=!paused;sync()});
 root.addEventListener('mouseenter',()=>{hovering=true;stop()});root.addEventListener('mouseleave',()=>{hovering=false;schedule()});
 root.addEventListener('focusin',()=>{focused=true;stop()});root.addEventListener('focusout',()=>{requestAnimationFrame(()=>{focused=root.contains(document.activeElement);schedule()})});
 document.addEventListener('visibilitychange',schedule);show(0);sync();
})();

/* Activity tabs and collection deep link. */
(() => {
 const tabs=Array.from(document.querySelectorAll('.jc-activity-tab'));
 if(tabs.length){
  const panels=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls')));
  const activate=(i,focus=false,updateHash=false)=>{tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1;panels[j].hidden=i!==j});if(focus)tabs[i].focus();if(updateHash)history.replaceState(null,'','#'+panels[i].id)};
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>activate(i,false,true));t.addEventListener('keydown',e=>{let j=i;if(e.key==='ArrowRight'||e.key==='ArrowDown')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();activate(j,true,true);});});
  const fromHash=()=>Math.max(0,panels.findIndex(p=>'#'+p.id===location.hash));activate(fromHash());
  window.addEventListener('hashchange',()=>{if(panels.some(p=>'#'+p.id===location.hash))activate(fromHash())});
 }

})();

(()=>{const tabs=[...document.querySelectorAll('[data-membership-switch]')];const target=document.getElementById('supporters');const bar=document.querySelector('.j27-sticky-switch');if(!tabs.length||!target||!bar)return;let pending=false,lockUntil=0;const setActive=current=>tabs.forEach(a=>a.setAttribute('aria-current',String(a.dataset.membershipSwitch===current)));function update(){pending=false;if(Date.now()<lockUntil)return;const current=target.getBoundingClientRect().top<=bar.getBoundingClientRect().bottom+(parseFloat(getComputedStyle(target).scrollMarginTop)||0)+25?'support':'regular';setActive(current)}function choose(current){lockUntil=Date.now()+1800;setActive(current);setTimeout(update,1850)}window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update)}},{passive:true});tabs.forEach(a=>a.addEventListener('click',()=>choose(a.dataset.membershipSwitch)));window.addEventListener('hashchange',()=>{if(location.hash==='#supporters')choose('support');else if(location.hash==='#regular-part')choose('regular')});if(location.hash==='#supporters')choose('support');else update()})();
(()=>{const entries=[...document.querySelectorAll('[data-archive-thumb][data-thumb-file]')];if(!entries.length)return;const root=document.body.dataset.page==='/'?'news/':'',cache=new Map();function load(el){const file=el.dataset.thumbFile;if(!cache.has(file))cache.set(file,fetch(root+file).then(r=>r.ok?r.json():{}).catch(()=>({})));cache.get(file).then(m=>{const imgData=m[el.dataset.archiveThumb];if(!imgData)return;const img=document.createElement('img');img.src='data:image/webp;base64,'+imgData;img.alt='';img.loading='lazy';img.decoding='async';el.replaceWith(img)})}if('IntersectionObserver'in window){const observer=new IntersectionObserver(items=>items.forEach(i=>{if(i.isIntersecting){observer.unobserve(i.target);load(i.target)}}),{rootMargin:'200px'});entries.forEach(e=>observer.observe(e))}else entries.forEach(load)})();
/* P34 model-only progressive enhancement. No changes to global model/search JS. */
(function(){
 const host=document.querySelector('#a20-model-detail');
 const data=window.ISUZU_REVIEW_DATA;
 const id=new URLSearchParams(location.search).get('model');
 if(!host || !data || !Array.isArray(data.models) || !id)return;
 const m=data.models.find(x=>x.id===id);
 if(!m)return;
 const s=String(m.series||'');
 let src='assets/images/product-review/model-generic.webp';
 let caption='型式別の正式写真は確認中です。イメージ図を表示しています。';
 const references=[
  [/Futaba.*フロア/, 'assets/images/official/00d5c32f8d_futabafuroa_photo.webp','Futabaフロアシリーズの公式参考写真'],
  [/VTFH/, 'assets/images/official/506f0620a2_vtfh_photo.webp','VTFHシリーズの公式参考写真'],
  [/Wakaba.*横長(?!.*旧)/, 'assets/images/official/115dceac69_wakabayokonaga_photo.webp','Wakaba横長シリーズの公式参考写真'],
  [/Sakura/, 'assets/images/official/a62c719fb3_sakura_photo.webp','Sakuraシリーズの公式参考写真']
 ];
 for(const [re,path,label] of references){if(re.test(s)){src=path;caption=label+'（型式同定・掲載承認待ち）';break;}}
 const figure=document.createElement('figure');figure.className='p34-model-visual';
 const img=document.createElement('img');img.src=src;img.alt=m.series+'：'+caption;img.loading='lazy';img.decoding='async';
 const fig=document.createElement('figcaption');fig.textContent=caption;
 figure.append(img,fig);host.insertBefore(figure,host.querySelector('.a20-detail-spec')||host.firstChild);
})();

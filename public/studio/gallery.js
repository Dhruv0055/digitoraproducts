const gallery=document.querySelector('.work-grid');const records=[...document.querySelectorAll('#work [data-category]')];const filterBtns=[...document.querySelectorAll('[data-filter]')];function updateFilter(cat){let count=0;for(const card of records){const visible=cat==='All'||card.dataset.category===cat;card.hidden=!visible;if(visible)count++}gallery.hidden=![...gallery.children].some(card=>!card.hidden);$('results-total').textContent=count+' project'+(count===1?'':'s');for(const b of filterBtns)b.setAttribute('aria-pressed',String(b.dataset.filter===cat))}filterBtns.forEach(b=>b.addEventListener('click',()=>updateFilter(b.dataset.filter)));document.querySelectorAll('[data-project-enquiry]').forEach(b=>{const name=b.dataset.projectEnquiry;if(!projects[name])projects[name]='Hi DIGITORA, I saw '+name+' in your portfolio. I’d like to discuss something similar for my business.';b.addEventListener('click',()=>{selectedProject=name;compose()})});updateFilter('All');
function openPortfolioDetail(){
  const id=location.hash.slice(9);
  const card=records.find(c=>c.dataset.id===id);
  const copy=card?.querySelector('.case-copy');
  if(!location.hash.startsWith('#project-')||!copy)return;
  const art=card.querySelector('.gallery-image').cloneNode(true);
  const wrap=document.createElement('div');wrap.className='gallery-image case-art';wrap.append(...art.childNodes);
  const title=card.querySelector('h3').textContent;
  selectedProject=title;
  modal(card.querySelector('.gallery-type').textContent,'<h2 id="dt" class="dialog-title"></h2>'+wrap.outerHTML+copy.innerHTML+'<div class="actions">'+button('Discuss this project','compose')+'</div>',false);
  $('dt').textContent=title;
}
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#project-'))openPortfolioDetail();else if($('dialog').open&&$('body').querySelector('.case-art'))$('dialog').close()});
$('dialog').addEventListener('close',()=>{if(location.hash.startsWith('#project-'))history.replaceState(null,'',location.href.split('#')[0]+'#work')});
document.querySelectorAll('.gallery-card a[href^="#project-"]').forEach(a=>a.addEventListener('click',()=>{if(location.hash===a.hash)openPortfolioDetail()}));
openPortfolioDetail();

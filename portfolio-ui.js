(() => {
const $=s=>document.querySelector(s), P=window.PORTFOLIO, papers=window.PUBLICATIONS;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const en=()=>document.documentElement.lang==='en';
const bi=(zh,english)=>en()?english:zh, txt=v=>typeof v==='object'?v?.[en()?'en':'zh']:v;
const paper=id=>papers.find(p=>p.id===id);
const link=(href,label)=>`<a href="${esc(href)}">${esc(label)}</a>`;
const external=(href,label)=>`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const targetFor=id=>'#'+ 'paper-'+id;
const paperLink=id=>link(targetFor(id),paper(id).title);
function render(){
 const introLinks=[
  [bi('上海智能教育研究院','Shanghai Institute of AI for Education'),'https://aiedu.ecnu.edu.cn/'],
  [bi('智能教育专业','Intelligent Education'),'https://www.ecnu.edu.cn/info/1094/1494.htm'],
  [bi('黄昌勤','Changqin Huang'),'https://www.scholat.com/cqhuang']
 ];
 const journals=window.LATEST_PROFILE.services.journals;
 const reviewIntro=bi('担任 '+journals.join('、')+' 等期刊审稿人。','I review for '+new Intl.ListFormat('en',{type:'conjunction'}).format(journals)+'.');
 $('#intro-text').innerHTML=[txt(P.about[0]),reviewIntro,txt(P.about[1])].map((p,i)=>`<p>${i===0?introLinks.reduce((html,[label,href])=>html.replace(esc(label),label==='智能教育专业'?external(href,'智能教育')+'专业':external(href,label)),esc(txt(p))):esc(txt(p))}</p>`).join('');
 for(const [i,project] of [...document.querySelectorAll('.project-item')].entries()){
  const existing=project.querySelector('.project-research-links');if(existing)existing.remove();
  const related=P.projectThemes[i];if(!related?.length)continue;
  const details=document.createElement('details');details.className='project-research-links';
  details.innerHTML=`<summary>${bi('相关成果产出','Related Outputs')}</summary><ul>${related.map(id=>`<li>${paperLink(id)}</li>`).join('')}</ul>`;
  project.querySelector('div').append(details);
 }
}
function preparePapers(){
 for(const article of document.querySelectorAll('.publication-item')){
  const id=Number(article.dataset.paperId);
  article.id='paper-'+id;
}
}
const nav=[...document.querySelectorAll('.main-nav a[href^="#"]')];
function highlight(){
 const current=nav.filter(a=>$(a.hash).getBoundingClientRect().top<=100).pop()||nav[0];
 for(const a of nav){
  if(a===current)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 }
}
function reveal(hash){
 hash=hash.replace(/^#detail-/, '#paper-');
 if(/^#(?:detail|paper)-\d+$/.test(hash)&&!document.getElementById(hash.slice(1)))
  $('[data-filter="all"]').click();
 const target=document.getElementById(hash.slice(1));

 return target;
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 reveal(a.hash);
});
window.addEventListener('hashchange',()=>{
 const target=reveal(location.hash);
 if(target?.matches('.publication-item'))target.scrollIntoView?.();
 highlight();
});
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',highlight);
document.addEventListener('papers-rendered',preparePapers);
const positionSelector='.section-heading,.publication-item,.project-item';
let previous,opened;
document.addEventListener('before-language-change',()=>{
 const anchor=[...document.querySelectorAll(positionSelector)];
 const item=anchor.filter(el=>el.getBoundingClientRect().top<=100).pop();
 previous=item&&{index:anchor.indexOf(item),top:item.getBoundingClientRect().top};
 opened=[...document.querySelectorAll('details')].map(el=>el.open);
 if($('.main-nav.is-open'))$('.menu-button').click();
});
document.addEventListener('site-language-change',()=>{
 render();
 document.querySelectorAll('details').forEach((el,i)=>el.open=!!opened[i]);
 if(previous){
  const item=document.querySelectorAll(positionSelector)[previous.index];
  if(item&&window.scrollY)window.scrollBy({top:item.getBoundingClientRect().top-previous.top,behavior:'instant'});
 }
 highlight();
});
render();
preparePapers();
reveal(location.hash)?.scrollIntoView?.({behavior:'instant'});
highlight();
})();

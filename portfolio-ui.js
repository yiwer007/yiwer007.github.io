(() => {
const $=s=>document.querySelector(s), P=window.PORTFOLIO, papers=window.PUBLICATIONS;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const en=()=>document.documentElement.lang==='en';
const bi=(zh,english)=>en()?english:zh, txt=v=>typeof v==='object'?v?.[en()?'en':'zh']:v;
const paper=id=>papers.find(p=>p.id===id);
const verified=()=>window.PORTFOLIO_VERIFIED||{papers:[],news:[]};
const detail=id=>verified().papers.find(p=>p.id===id);
const link=(href,label)=>`<a href="${esc(href)}">${esc(label)}</a>`;
const external=(href,label)=>`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`;
const targetFor=id=>'#'+(detail(id)?'detail-':'paper-')+id;
const paperLink=id=>link(targetFor(id),paper(id).title);
function render(){
 const introLinks=[
  [bi('上海智能教育研究院','Shanghai Institute of AI for Education'),'https://aiedu.ecnu.edu.cn/'],
  [bi('智能教育博士研究生','Intelligent Education'),'https://www.ecnu.edu.cn/info/1094/1494.htm'],
  [bi('黄昌勤','Changqin Huang'),'https://www.scholat.com/cqhuang']
 ];
 const journals=window.LATEST_PROFILE.services.journals;
 const reviewIntro=bi('担任 '+journals.join('、')+' 等期刊审稿人。','I review for '+new Intl.ListFormat('en',{type:'conjunction'}).format(journals)+'.');
 $('#intro-text').innerHTML=[txt(P.about[0]),reviewIntro,txt(P.about[1])].map((p,i)=>`<p>${i===0?introLinks.reduce((html,[label,href])=>html.replace(esc(label),label==='智能教育博士研究生'?external(href,'智能教育')+'博士研究生':external(href,label)),esc(txt(p))):esc(txt(p))}</p>`).join('');
 $('#research-agenda').textContent=txt(P.agenda);
 $('#research-directions').innerHTML=P.directions.map((r,i)=>`<article class="research-direction"><span class="direction-number">0${i+1}</span><div><h3>${esc(txt(r.title))}</h3><p class="research-question">${esc(txt(r.question))}</p><p>${esc(txt(r.body))}</p><details class="related-studies"><summary>${bi('相关研究','Related Research')}</summary><ul>${r.papers.map(id=>`<li>${paperLink(id)}</li>`).join('')}</ul></details></div></article>`).join('');
 $('#research-vision').innerHTML=P.vision.map(v=>`<article class="portfolio-text-block"><h3>${esc(txt(v.title))}</h3><p>${esc(txt(v.body))}</p></article>`).join('');
 $('#selected-research').innerHTML=[1,3,4].map(id=>{const p=paper(id),d=detail(id===4?6:id),href=targetFor(id),tags=id===1?['SCI & SSCI',bi('JCR一区','JCR Q1')]:id===3?['SSCI & AHCI',bi('JCR一区','JCR Q1')]:['CSSCI'];return `<article class="selected-study"><a href="${href}"><img src="${p.image}" alt="${esc(p.figureCaption)}" loading="lazy"></a><div><span class="venue-badge">${esc(p.badge)}</span> ${tags.map(t=>`<span class="venue-badge">${esc(t)}</span>`).join(' ')}<h3>${link(href,en()&&p.titleEn?p.titleEn:p.title)}</h3><p>${esc(txt(d?.question)||'')}</p><p>${link(href,bi('查看成果 →','Explore this output →'))}</p></div></article>`}).join('');
 $('#news-list').innerHTML=verified().news.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(n=>`<li><time datetime="${n.date}">${n.date.replaceAll('-','.')}</time><div>${external(n.source,bi('论文正式发表：','Published: ')+(paper(n.id)?.title||n.title))}</div></li>`).join('')+`<li><time datetime="2026-07">2026.07</time><div>${bi('完成华东师范大学《人工智能教育》课程助教工作。','Completed my teaching assistantship for Artificial Intelligence in Education at ECNU.')}</div></li>`;
 // Dates use publisher publication histories, never made-up acceptance events.
 const newsItems=[...$('#news-list').children];newsItems.sort((a,b)=>b.querySelector('time').dateTime.localeCompare(a.querySelector('time').dateTime));$('#news-list').replaceChildren(...newsItems);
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
  if(detail(id))article.querySelector('.publication-main').insertAdjacentHTML('beforeend',renderDetail(id));
 }
}
function renderDetail(id){
 const p=paper(id),d=detail(id);
 const parts=[['question','研究问题','Research Question'],['approach','研究方法','Our Approach'],['study','研究设计','Study'],['findings','主要发现','Main Findings']];
 return `<details class="study-detail" id="detail-${id}"><summary>${bi('研究详情','Research details')}</summary><figure class="detail-figure"><img src="${p.image}" alt="${esc(p.figureCaption)}"><figcaption>${external(p.figureSource,p.figureCredit)}</figcaption></figure>${d.relatedPaperId?`<p class="section-note">${bi('本篇为中文多智能体论文的英文译文，采用同一研究数据。','This is the English translation of the Chinese multi-agent article, reporting the same study.')} ${paperLink(d.relatedPaperId)}</p>`:''}${parts.map(([key,zh,en])=>`<section class="portfolio-text-block"><h3>${bi(zh,en)}</h3><p>${esc(txt(d[key]))}</p></section>`).join('')}<section class="portfolio-text-block"><h3>${bi('公开资源','Resources')}</h3><div class="resource-links">${external(p.url,bi('出版页面 ↗','Publisher page ↗'))}${external('https://doi.org/'+p.doi,'DOI ↗')}${p.pdfUrl?external(p.pdfUrl,bi('全文 PDF ↓','Full-text PDF ↓')):''}${p.code?external(p.code,'Code ↗'):''}</div></section></details>`;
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
 if(/^#(?:detail|paper)-\d+$/.test(hash)&&!document.getElementById(hash.slice(1)))
  $('[data-filter="all"]').click();
 const target=document.getElementById(hash.slice(1));
 if(target?.matches('.study-detail'))target.open=true;
 return target;
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 if(a.matches('.all-outputs-link'))$('[data-filter="all"]').click();
 reveal(a.hash);
});
window.addEventListener('hashchange',()=>{
 const target=reveal(location.hash);
 if(target?.matches('.study-detail,.publication-item'))target.scrollIntoView?.();
 highlight();
});
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',highlight);
document.addEventListener('papers-rendered',preparePapers);
const positionSelector='.section-heading,.publication-item,.project-item,.research-direction,.study-detail[open]';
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

'use strict';
(async()=>{
const vi=localStorage.vievotLang!=='en',t=(v,e)=>vi?v:e,main=document.querySelector('#page');
const el=(tag,c='',txt='')=>{const x=document.createElement(tag);x.className=c;x.textContent=txt;return x};
const box=(c,...kids)=>{const x=el('div',c);x.append(...kids);return x};
const a=(s,href,c='')=>Object.assign(el('a',c,s),{href});
const btn=(s,fn,c='')=>{const x=el('button',c,s);x.onclick=fn;return x};
const get=window.vvApi;
const me=await get('me'),extra={};
window.vievotShell({...me,...extra});
const product=location.pathname.includes('products');
if(product){location.replace(window.productsURL+location.search+location.hash);return}
const footer=document.querySelector('.vvfoot');footer.append(a(t('Hợp tác doanh nghiệp','Partnerships'),'/partners'),a(t('Góp ý','Feedback'),'/surveys'),a(t('Quyền riêng tư','Privacy'),'/privacy'),a(t('Đăng cơ hội','Post an opportunity'),'/publish'));
document.title=t('Khám phá cộng đồng sáng tạo · VieVot','Explore the creative community · VieVot');
const hero=el('section','vvhero'),headline=el('h1','',t('Cùng nhau ','Create '));
headline.append(el('em','',t('sáng tạo.','together.')));
const search=el('form','vvsearch'),q=el('input');q.placeholder=t('Tìm sản phẩm, cộng sự hoặc việc làm…','Search products, people or jobs…');q.type='search';q.maxLength=100;q.setAttribute('aria-label',q.placeholder);
const go=el('button','','↗');go.setAttribute('aria-label',t('Tìm kiếm','Search'));
const icon=el('span','vvglass');icon.setAttribute('aria-hidden','true');
search.append(icon,q,go);
const quick=box('vvquick',a(t('Đăng sản phẩm','Add a product')+' ↗',window.productsURL+'?new=1'),a(t('Tìm cộng sự','Find collaborators'),'/people'),a(t('Cuộc thi','Contests'),'/contests'));

hero.append(headline,el('p','',t('Tìm việc và cộng sự cho dự án tiếp theo.','Find work, enter contests and meet your next collaborator.')),search,quick);
const grid=box('vvgrid'),panel=el('section','vvpanel'),tabs=box('vvtabs'),right=box('vvextra');
const filters={all:t('Nổi bật','Featured'),products:t('Sản phẩm','Products'),projects:t('Tác phẩm','Work'),members:t('Nhà sáng tạo','People'),saved:t('Đã lưu','Saved')};
const index=box('vvhead',tabs,right);panel.append(index,grid);main.append(hero,panel);
const [db,people,entries,jobs,contests,direct]=await Promise.all(['feed?kind=product','people','feed?kind=post','feed?kind=job','feed?kind=contest','jobs-direct'].map(k=>get(k).catch(()=>({items:[],failed:true}))))
if([db,people,entries,jobs,contests].some(x=>x.failed))hero.append(el('p','',t('Một phần nội dung chưa tải được. Hãy tải lại trang.','Some sections could not load. Please reload.')))
const competitions=window.calls42?await window.calls42(get,t).catch(()=>[]):[]
const base=window.productsURL+'?item=';
const real=[
 ...direct.items.map(x=>({...x,group:'jobs',kind:x.company,href:'/jobs/?opening='+x.id})),
 ...competitions.map(c=>({id:'call-'+c.id,group:'jobs',title:c.name,kind:c.org,summary:c.topic,href:'/contests/?call='+c.id})),
 {id:'studio-contrast',title:t('Độ tương phản màu','Contrast checker'),kind:t('VieVot Studio · Dùng thử','VieVot Studio · Try here'),group:'products',href:'/products/?tool=contrast',art:'contrast'},
 ...db.items.map(x=>({...x,cover:x.cover25?'https://vievot-api.vieralab-com.workers.dev/api/art?id='+x.id:undefined,href:base+x.id,group:'products',kind:x.handle+' · '+x.category})),
 ...entries.items.map(x=>({...x,group:'projects',href:'/community?post='+x.id,kind:x.name+' · '+x.category})),
 ...people.items.map(x=>({...x,title:x.name,id:'profile-'+x.slug,kind:x.title,cover:x.photo,href:'/people/?slug='+x.slug,group:'members'})),
 ...[...jobs.items,...contests.items].filter(x=>x.deadline>Date.now()).map(x=>({...x,group:'jobs',kind:x.kind==='contest'?t('Cuộc thi','Contest'):t('Việc làm','Job'),href:(x.kind==='contest'?'/contests/?item=':'/jobs/?item=')+x.id}))
];
const saveKey='vv.saved.'+(me.id||'guest');let saved=new Set(),active='all';try{const list=JSON.parse(localStorage.getItem(saveKey));if(Array.isArray(list))saved=new Set(list.filter(id=>typeof id==='string'))}catch{}

const marks80={"contrast":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a9 9 0 0 0 0 18Z\" fill=\"currentColor\" stroke=\"none\"/>","jobs":"<path d=\"M12 12h.01\"/><path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"/><path d=\"M22 13a18.15 18.15 0 0 1-20 0\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>","members":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","products":"<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/><path d=\"M12 22V12\"/><polyline points=\"3.29 7 12 12 20.71 7\"/><path d=\"m7.5 4.27 9 5.15\"/>","projects":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>"};
function visual80(group){
 const mark=el('span','vvmark80');mark.setAttribute('aria-hidden','true');
 mark.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7">'+(marks80[group]||marks80.projects)+'</svg>';
 return mark
}
function artwork(item,target){
 const cover=el('div','vvworkart');
 function compact(){
  target.classList.add('vvcompact80');
  cover.className='vvicon80';
  cover.replaceChildren(visual80(item.art==='contrast'?'contrast':item.group));
 }
 if(item.sample||item.cover){
  const img=el('img');img.alt='';
  img.onerror=compact;
  if(!item.sample)img.crossOrigin='anonymous';
  img.src=item.sample?'/v25/'+item.art+'.svg':item.cover;
  cover.append(img)
 }else if(item.mime){
  const video=el('video');video.onerror=compact;video.src='/media38/'+item.id+'#t=0.2';video.preload='metadata';video.muted=true;video.playsInline=true;cover.append(video)
 }else compact();
 return cover
}
function card(item){
 const target=a('',item.href,'vvtarget');
 target.setAttribute('aria-label',item.title);
 target.append(artwork(item,target),box('vvdesc',el('strong','',item.title),el('span','',item.kind)));
 const star=btn('',()=>{if(saved.has(item.id))saved.delete(item.id);else saved.add(item.id);localStorage.setItem(saveKey,JSON.stringify([...saved]));if(active==='saved')render();else paint()},'vvsave');
 star.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8"><path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z"/></svg>';
 function paint(){star.setAttribute('aria-pressed',String(saved.has(item.id)));star.title=star.ariaLabel=saved.has(item.id)?t('Bỏ lưu','Unsave'):t('Lưu tác phẩm','Save project')}
 paint();const x=box('vvwork',target,star);
 if(item.sample)x.append(el('span','vvexample',t('Minh họa','Concept')));
 return x
}
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d');
function render(){
 refreshHome();
 for(const x of tabs.children)x.setAttribute('aria-pressed',String(x.dataset.key===active));
 const term=normalize(q.value.trim());
 const featured80=active==='all'&&!term;
 const items=real.filter(x=>!featured80||(x.id!=='studio-contrast'&&(x.group!=='members'||x.cover))).filter(x=>x.group!=='jobs'||term||active==='saved').filter(x=>(active==='all'||active===x.group||active==='saved'&&saved.has(x.id))&&normalize([x.title,x.kind,x.summary,x.body,x.skills,x.body].join(' ')).includes(term));
 grid.replaceChildren(...items.map(card));
 const dest={members:'/people',projects:'/community',jobs:'/jobs',products:window.productsURL}[active]||window.productsURL;
 right.replaceChildren(a((active==='all'?t('Xem cộng đồng','Community'):t('Xem thêm','See more'))+' →',active==='all'?'/community':dest));
 if(term && active==='all'){
  const suffix='&q='+encodeURIComponent(q.value.trim());
  const more=box('vvquick',a(t('Tìm trong việc làm','Search jobs'),'/jobs/?'+suffix.slice(1)),a(t('Tìm trong cuộc thi','Search contests'),'/contests/?'+suffix.slice(1)));
  grid.prepend(more);more.style.gridColumn='1 / -1'
 }
 if(!items.length&&featured80){
  grid.append(box('vvjoin80',a(t('Đăng sản phẩm','Add a product')+' ↗',window.productsURL+'?new=1'),a(t('Chia sẻ tác phẩm','Share a project')+' ↗','/publish/?kind=post')));
  return
 }
 if(!items.length){
  const note=term?t('Không tìm thấy kết quả phù hợp.','No matching results.'):active==='saved'?t('Nhấn biểu tượng lưu trên tác phẩm để xem lại tại đây.','Save projects with the bookmark icon to see them here.'):t('Chưa có nội dung trong mục này.','No entries in this section yet.');
  grid.append(box('vvempty',el('p','',note),a(active==='products'?t('Đăng sản phẩm','Post a product'):active==='projects'?t('Chia sẻ bài thi','Share a project'):t('Khám phá cộng đồng','Explore the community'),active==='products'?window.productsURL+'?new=1':active==='projects'?'/community':'/','vvstart')))
 }
}
for(const [key,s] of Object.entries(filters)){const b=btn(s,()=>{active=key;q.value='';render()});b.dataset.key=key;tabs.append(b)}
q.oninput=()=>{active='all';render()};
search.onsubmit=e=>{e.preventDefault();active='all';render();panel.scrollIntoView({behavior:'smooth'})};
const live=box('live42');
panel.prepend(live);
const jobsLink=a(t('Tìm việc','Find jobs'),'/jobs','browse3');
quick.prepend(jobsLink);
quick.append(a(t('Đăng việc','Post a job')+' ↗','/publish/?kind=job','hire3'));
function refreshHome(){
 live.replaceChildren()
 if(active!=='all'||q.value.trim())return
 const left=box('rail42'),side=box('rail42')
 const title=(name,txt,href)=>box('top42',el('h2','',name),a(txt+' →',href))
 const links=box('chips42')
 const total=direct.items.length
 const show=key=>key==='all'?direct.items:key==='global'?direct.items.filter(j=>j.area==='global'):direct.items.filter(j=>j.kind===key)
 const list=box('openings42')
 function paintJobs(key){
  for(const button of links.children)button.setAttribute('aria-pressed',String(button.dataset.key===key))
  const matches=show(key)
  const chosen=[],used=new Set()
  const featured=key==='all'?[matches.find(x=>x.kind==='part'&&x.rate),matches.find(x=>x.area==='global'&&x.group==='web'),matches.find(x=>x.kind==='project'&&x.rate&&x.group==='code'),matches.find(x=>x.kind==='regular'&&x.rate&&x.group==='design')].filter(Boolean):[]
  for(const j of [...featured,...matches.filter(x=>x.rate||x.area==='global'),...matches]){
   if(used.has(j.company)||chosen.length===4)continue
   chosen.push(j);used.add(j.company)
  }
  list.replaceChildren()
  for(const j of chosen){
   const company=j.company.trim()
   const r=a('','/jobs/?opening='+j.id,'position42')
   const title=j.title.replace(/\s*-\s*Freelance AI Trainer.*$/i,'')
   const kind=j.kind==='part'?t('Bán thời gian','Part-time'):j.kind==='regular'?t('Tuyển dụng','Employment'):t('Hợp đồng','Contract')
   const loc=({global:t('Toàn cầu','Worldwide'),usa:t('Mỹ','US'),lat:t('Mỹ Latinh','Latin America'),et:t('Giờ miền Đông Mỹ','US Eastern hours'),cp:t('Mỹ, châu Âu, Canada, Mỹ Latinh','US, Europe, Canada, LATAM'),brook:t('Brooklyn · Kết hợp','Brooklyn · Hybrid')})[j.area]||j.place
   const role=box('role42',el('strong','',title),el('small','',[company,kind,loc].filter(Boolean).join(' · ')))
   const pay=j.rate?j.rate+' '+(j.unit==='h'?t('USD/giờ','USD/hr'):j.unit.startsWith('ca')?'CAD':j.unit==='usyr'?t('USD/năm (Mỹ)','USD/yr (US)'):'USD'):j.id===2259130?t('Đề xuất giá','Quote a rate'):t('Chưa công bố','Not disclosed')
   const badge=el('span','badge42');badge.setAttribute('aria-hidden','true')
   badge.append(company.length<=3?company:visual80('jobs'))
   r.append(badge,role,el('span','rate42',pay),el('span','arr42','↗'))
   list.append(r)
  }
  for(const j of jobs.items.filter(x=>x.deadline>Date.now()).slice(0,key==='all'?2:0))list.append(a(j.title,'/jobs/?item='+j.id,'position42'))
  if(!list.childElementCount)list.append(el('p','',direct.failed?t('Chưa tải được tin. Thử lại ở mục Việc làm.','Open Jobs to retry.'):t('Chưa có tin trong nhóm này.','No openings in this group.')))
  else list.append(a(t('Xem thêm việc','Explore jobs')+' →','/jobs/'+(key==='all'?'':key==='global'?'?region=global':'?schedule='+key),'more42'))
 }
 for(const [key,label] of [['all',t('Tất cả','All')],['part',t('Bán thời gian','Part-time')],['project',t('Hợp đồng','Contract')],['global',t('Toàn cầu','Worldwide')]]){
  if(!show(key).length&&key!=='all')continue
  const b=btn(label,()=>paintJobs(key));b.dataset.key=key;links.append(b)
 }
 left.append(title(t('Việc đang tuyển','Open roles'),total?t('Xem ','See ')+total+t(' tin',' roles'):t('Việc làm','Jobs'),'/jobs/'),links,list)
 paintJobs('all')
 side.append(title(t('Cuộc thi','Contests'),t('Tất cả','See all')+' ('+(competitions.length+contests.items.filter(x=>x.deadline>Date.now()).length)+')','/contests/'))
 const available=competitions.filter(c=>Date.now()<c.until)
 for(const c of available.slice(0,2)){
  const r=a('','/contests/?call='+c.id,'event42 '+c.id+'42')
  r.append(el('small','',t('Hạn ','Due ')+c.short+' · 2027'),el('strong','',c.name+' ↗'),el('span','',c.reward),el('small','',c.who))
  side.append(r)
 }
 for(const c of contests.items.filter(x=>x.deadline>Date.now()).slice(0,2))side.append(a(c.title,'/contests/?item='+c.id,'event42'))
 const tool=a('','/products/?tool=contrast','tool42')
 const icon80=el('b');icon80.append(visual80('contrast'))
 tool.append(icon80,box('',el('strong','',t('Kiểm tra tương phản','Check color contrast')),el('small','',t('Thử màu chữ và màu nền','Test text and background colors'))),el('strong','','↗'))
 side.append(tool)
 live.append(left,side)
}
render();
})().catch(()=>{document.querySelector('#page').textContent='Không thể tải trang. Vui lòng tải lại. / Please reload the page.'});

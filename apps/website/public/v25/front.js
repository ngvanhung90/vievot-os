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
const footer=document.querySelector('.vvfoot');footer.append(a(t('Hợp tác doanh nghiệp','Partnerships'),'/partners'),a(t('Khảo sát','Surveys'),'/surveys'),a(t('Quyền riêng tư','Privacy'),'/privacy'),a(t('Đăng cơ hội','Post an opportunity'),'/publish'));
document.title=t('Khám phá cộng đồng sáng tạo · VieVot','Explore the creative community · VieVot');
const hero=el('section','vvhero'),headline=el('h1','',t('Cùng nhau ','Create '));
headline.append(el('em','',t('sáng tạo.','together.')));
const search=el('form','vvsearch'),q=el('input');q.placeholder=t('Tìm sản phẩm, cộng sự hoặc việc làm…','Search products, people or jobs…');q.type='search';q.maxLength=100;q.setAttribute('aria-label',q.placeholder);
const go=el('button','','↗');go.setAttribute('aria-label',t('Tìm kiếm','Search'));
const icon=el('span','vvglass');icon.setAttribute('aria-hidden','true');
search.append(icon,q,go);
const quick=box('vvquick',a(t('Đăng sản phẩm','Add a product')+' ↗',window.productsURL+'?new=1'),a(t('Tìm cộng sự','Find collaborators'),'/people'),a(t('Tham gia cuộc thi','Enter a contest'),'/contests'));
quick.prepend(a(t('Dùng thử sản phẩm','Try products'),'/products/','try32'));
hero.append(headline,el('p','',t('Khám phá tác phẩm, gặp gỡ nhà sáng tạo và tìm cơ hội hợp tác.','Discover work, meet creators and find opportunities together.')),search,quick);
const grid=box('vvgrid'),panel=el('section','vvpanel'),tabs=box('vvtabs'),right=box('vvextra');
const filters={all:t('Nổi bật','Featured'),products:t('Sản phẩm','Products'),projects:t('Tác phẩm','Work'),members:t('Nhà sáng tạo','People'),saved:t('Đã lưu','Saved')};
const index=box('vvhead',tabs,right);panel.append(index,grid);main.append(hero,panel);
const [db,people,entries,jobs,contests]=await Promise.all(['feed?kind=product','people','feed?kind=post','feed?kind=job','feed?kind=contest'].map(k=>get(k).catch(()=>({items:[],failed:true}))))
if([db,people,entries,jobs,contests].some(x=>x.failed))hero.append(el('p','',t('Một phần nội dung chưa tải được. Hãy tải lại trang.','Some sections could not load. Please reload.')))
const base=window.productsURL+'?item=';
const samples=[
 ['Nếp · Type Studio',t('Thử kiểu chữ','Lettering preview'),'nep'],
 ['Orbit · 5s',t('Trò chơi thời gian','Timing game'),'orbit'],
 ['Sóng · Focus',t('Hẹn giờ tập trung','Focus timer'),'song']
].map(([title,kind,art])=>({title,id:'sample-'+art,art,kind,group:'products',sample:true,href:'/products/?preview='+art}));
const real=[
 {id:'studio-contrast',title:t('Độ tương phản màu','Contrast checker'),kind:t('VieVot Studio · Dùng thử','VieVot Studio · Try here'),group:'products',href:'/products/?tool=contrast',art:'contrast'},
 ...db.items.map(x=>({...x,cover:x.cover25?'https://vievot-api.vieralab-com.workers.dev/api/art?id='+x.id:undefined,href:base+x.id,group:'products',kind:x.handle+' · '+x.category})),
 ...entries.items.map(x=>({...x,group:'projects',href:'/community?post='+x.id,kind:x.name+' · '+x.category})),
 ...people.items.map(x=>({...x,title:x.name,id:'profile-'+x.slug,kind:x.title,cover:x.photo,href:'/people/?slug='+x.slug,group:'members'})),
 ...[...jobs.items,...contests.items].filter(x=>x.deadline>Date.now()).map(x=>({...x,group:'jobs',kind:x.kind==='contest'?t('Cuộc thi','Contest'):t('Việc làm','Job'),href:(x.kind==='contest'?'/contests/?item=':'/jobs/?item=')+x.id}))
];
const saveKey='vv.saved.'+(me.id||'guest');let saved=new Set(),active='all';try{const list=JSON.parse(localStorage.getItem(saveKey));if(Array.isArray(list))saved=new Set(list.filter(id=>typeof id==='string'))}catch{}

function artwork(item){
 const cover=el('div','vvworkart '+(item.art||''));
 if(item.art==='contrast')cover.append(el('strong','contrast32','Aa'),el('span','contrastTag32','Aa / 01'))
 else if(item.sample)cover.append(Object.assign(el('img'),{src:'/v25/'+item.art+'.svg',alt:item.title}));
 else if(item.cover)cover.append(Object.assign(el('img'),{crossOrigin:'anonymous',src:item.cover,alt:item.title}));
 else if(item.mime){const video=el('video');video.src='/media38/'+item.id+'#t=0.2';video.preload='metadata';video.muted=true;video.playsInline=true;cover.append(video)}
 else cover.append(el('span','bigletter',item.title.slice(0,2).toUpperCase()));
 return cover
}
function card(item){
 const target=a('',item.href,'vvtarget');
 target.setAttribute('aria-label',item.title);
 target.append(artwork(item),box('vvdesc',el('strong','',item.title),el('span','',item.kind)));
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
 const items=real.concat(db.items.length===0?samples:[]).filter(x=>x.group!=='jobs'||term||active==='saved').filter(x=>(active==='all'||active===x.group||active==='saved'&&saved.has(x.id))&&normalize([x.title,x.kind,x.summary,x.body,x.skills,x.body].join(' ')).includes(term));
 grid.replaceChildren(...items.map(card));
 const dest={members:'/people',projects:'/community',jobs:'/jobs',products:window.productsURL}[active]||window.productsURL;
 right.replaceChildren(a((active==='all'?t('Xem cộng đồng','Community'):t('Xem thêm','See more'))+' →',active==='all'?'/community':dest));
 if(term && active==='all'){
  const suffix='&q='+encodeURIComponent(q.value.trim());
  const more=box('vvquick',a(t('Tìm trong việc làm','Search jobs'),'/jobs/?'+suffix.slice(1)),a(t('Tìm trong cuộc thi','Search contests'),'/contests/?'+suffix.slice(1)));
  grid.prepend(more);more.style.gridColumn='1 / -1'
 }
 if(!items.length){
  const note=term?t('Không tìm thấy kết quả phù hợp.','No matching results.'):active==='saved'?t('Nhấn biểu tượng lưu trên tác phẩm để xem lại tại đây.','Save projects with the bookmark icon to see them here.'):t('Chưa có nội dung trong mục này.','No entries in this section yet.');
  grid.append(box('vvempty',el('p','',note),a(active==='products'?t('Đăng sản phẩm','Post a product'):active==='projects'?t('Chia sẻ bài thi','Share a project'):t('Khám phá cộng đồng','Explore the community'),active==='products'?window.productsURL+'?new=1':active==='projects'?'/community':'/','vvstart')))
 }
}
for(const [key,s] of Object.entries(filters)){const b=btn(s,()=>{active=key;q.value='';render()});b.dataset.key=key;tabs.append(b)}
q.oninput=()=>{active='all';render()};
search.onsubmit=e=>{e.preventDefault();active='all';render();panel.scrollIntoView({behavior:'smooth'})};
const live=box('live3');
panel.prepend(live);
const jobsLink=a(t('Tìm việc','Find jobs'),'/jobs','browse3');
quick.insertBefore(jobsLink,quick.children[1]);
quick.append(a(t('Đăng việc','Post a job')+' ↗','/publish','hire3'));
function refreshHome(){
 live.replaceChildren()
 if(active!=='all'||q.value.trim())return
 for(const [arr,prefix,label] of [[jobs.items,'jobs',t('Việc mới','Latest jobs')],[contests.items,'contests',t('Cuộc thi đang mở','Open contests')]]){
  const shown=arr.filter(x=>x.deadline>Date.now()).slice(0,3)
  if(!shown.length)continue
  const path='/'+prefix+'/'
  const group=box('livegroup3',box('dirinfo3',el('h2','',label),a(t('Tất cả →','View all →'),path,'plain3')))
  for(const x of shown)group.append(a(x.title,path+'?item='+x.id,'liveitem3'))
  live.append(group)
 }
}
render();
})().catch(()=>{document.querySelector('#page').textContent='Không thể tải trang. Vui lòng tải lại. / Please reload the page.'});

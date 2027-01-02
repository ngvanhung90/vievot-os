'use strict';
if(self!==top){document.documentElement.replaceChildren();throw Error('Frame disabled')}
window.vvPath=location.pathname==='/products/'?'/products/':location.pathname.replace(/\/$/,'')||'/';
if(['en','vi'].includes(new URLSearchParams(location.search).get('lang')))localStorage.vievotLang=new URLSearchParams(location.search).get('lang');
'use strict';
(() => {
 const key='vv.auth.changed.24'
 let ref,stopped=false,revision=0,timer
 const lang=()=>localStorage.vievotLang==='vi'
 const query=new URLSearchParams(location.search)
 const privateView=['/admin','/desk','/messages','/profile','/security','/surveys','/publish'].includes(window.vvPath)||query.has('keys')||query.has('mine')||query.get('tab')==='survey'
 const channel=typeof BroadcastChannel==='function'?new BroadcastChannel(key):null
 if(channel)channel.onmessage=()=>closeView()
 function closeView(){
  if(stopped)return
  stopped=true
  clearTimeout(timer)
  document.body.replaceChildren()
  document.body.hidden=true
  location.replace(privateView?'/login':'/')
 }
 function announce(){
  try{channel?.postMessage('refresh')}catch{}
  try{localStorage.setItem(key,crypto.randomUUID())}catch{}
 }
 window.addEventListener('storage',event=>{if(event.key===key||event.key===null)closeView()})
 async function verify(){
  if(stopped||document.hidden)return
  if(!ref){if(document.body.hidden)location.reload();return}
  const seq=++revision
  try{
   const res=await fetch('https://vievot-api.vieralab-com.workers.dev/api/me',{credentials:'include',cache:'no-store',signal:AbortSignal.timeout(7000)})
   if(!res.ok)throw Error()
   const data=await res.json()
   if(seq!==revision||stopped)return
   if((data.ref||'guest')!==ref)return closeView()
   if(!document.hidden)document.body.hidden=false
  }catch{
   if(seq!==revision||stopped)return
   if(privateView||document.body.hidden)closeView()
  }
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){revision++;if(privateView)document.body.hidden=true}
  else verify()
 })
 window.addEventListener('pagehide',()=>{revision++;document.body.hidden=true})
 window.addEventListener('pageshow',event=>{if(event.persisted)verify()})
 window.addEventListener('focus',verify)
 if(privateView)setInterval(verify,120000)
 window.vvApi=async (k,data,progress)=>{
  if(stopped)throw Error('session_changed')
  const headers={}
  if(ref)headers['X-VieVot-View']=ref
  const options={headers,credentials:'include',cache:'no-store'}
  if(data!==undefined){
   options.method='POST';headers['Content-Type']='application/json';options.body=JSON.stringify(data)
  }
  const stream=k==='cloud53'&&data?.action==='review'&&typeof progress==='function'&&typeof TextDecoderStream==='function'
  if(stream)headers.Accept='application/x-ndjson'
  if(k==='cloud53'&&data?.action==='close')options.keepalive=true
  const response=await fetch('https://vievot-api.vieralab-com.workers.dev/api/'+k,options)
  if(stopped)throw Error('session_changed')
  if(stream&&response.ok&&response.headers.get('Content-Type')?.startsWith('application/x-ndjson')){
   const reader=response.body.pipeThrough(new TextDecoderStream()).getReader()
   let part='',started=false
   try{
    for(;;){
     const {value,done}=await reader.read()
     if(stopped)throw Error('session_changed')
     if(done)throw Error('unavailable')
     part+=value
     if(part.length>96000)throw Error('unavailable')
     let i
     while((i=part.indexOf('\n'))>=0){
      const row=JSON.parse(part.slice(0,i));part=part.slice(i+1)
      if(row.detail)throw Error(row.detail)
      if(row.done)return row.done
      if(!row.view||started)throw Error('unavailable')
      started=true;progress(row.view)
     }
    }
   }finally{reader.releaseLock()}
  }
  const body=await response.json()
  if(stopped)throw Error('session_changed')
  if(!response.ok){
   if(body.detail==='session_changed'||(response.status===401&&body.detail==='login'&&ref&&ref!=='guest'))closeView()
   throw Error(body.detail||'unavailable')
  }
  if(k==='me'){
   ref=body.ref||'guest'
   if(body.expires)timer=setTimeout(verify,Math.min(604800000,Math.max(1000,body.expires-Date.now())))
  }
  if(k==='auth/finish'||k==='auth/logout')announce()
  return body
 }
 window.vvBinary=async(k,body,type)=>{
  if(stopped||!ref||ref==='guest')throw Error('session_changed')
  const headers={'X-VieVot-View':ref}
  if(body)headers['Content-Type']=type||'application/octet-stream'
  const response=await fetch('https://vievot-api.vieralab-com.workers.dev/api/'+k,{headers,body,method:body?'POST':'GET',cache:'no-store',credentials:'include'})
  if(!response.ok||stopped){
   const code=(await response.json().catch(()=>({}))).detail
   if(stopped||response.status===401||code==='session_changed')closeView()
   throw Error(code||'unavailable')
  }
  return body?response.json():response.arrayBuffer()
 }
 window.vvExit=async button=>{
  button.disabled=true
  try{await window.vvApi('auth/logout',{});closeView()}
  catch{button.textContent=lang()?'Thử đăng xuất lại':'Retry sign out';button.disabled=false}
 }
})()

if(!['vi','en'].includes(localStorage.vievotLang))localStorage.vievotLang=navigator.language.startsWith('vi')?'vi':'en';
window.productsURL=location.origin+'/products/';window.communityURL=location.origin;
window.community38='/community';
window.vievotShell=function(member){
 const vi=localStorage.vievotLang!=='en', t=(v,e)=>vi?v:e, path=window.vvPath,head=document.querySelector('body>header');
 document.documentElement.lang=t('vi','en');
 const el=(tag,c='',s='')=>{const x=document.createElement(tag);x.className=c;x.textContent=s;return x};
 const a=(s,href,c='')=>Object.assign(el('a',c,s),{href});
 head.className='vvtop';
 const brand=a('','/','vvbrand');
 brand.append(Object.assign(el('img'),{src:'/v25/vievot.svg?v=6',alt:'VieVot',width:172,height:48}));
 const icon=document.querySelector('link[rel="icon"]');
 if(icon)icon.href='/v25/mark.svg?v=6';
 const nav=el('nav','vvnav');nav.setAttribute('aria-label',t('Điều hướng','Navigation'));
 const active=path.startsWith('/contests/')?'/contests':path==='/hub'?location.search.includes('contest')?'/contests':'/jobs':path;
 const pages=[['/',t('Khám phá','Explore')],['/products/',t('Sản phẩm','Products')],['/people',t('Tìm cộng sự','Find talent')],['/jobs',t('Việc làm','Jobs')],['/contests',t('Cuộc thi','Contests')],['/community',t('Cộng đồng','Community')]];
 pages.push(['/surveys',t('Góp ý','Feedback')]);
 for(const [url,txt] of pages){
   const x=a(txt,url);if(active===url||path==='/vi/products/'&&url==='/products/')x.setAttribute('aria-current','page');nav.append(x);
 }
 const tools=el('div','vvtools'),lang=el('button','vvlang',t('EN','VI'));lang.type='button';
 lang.onclick=()=>{const url=new URL(location.href);url.searchParams.set('lang',t('en','vi'));location.assign(url)};tools.append(lang);
 const menu=el('div','vvdropdown'),mobile=el('button','vvmobile','☰');mobile.setAttribute('aria-label','Menu');
 const group=el('div','vvgroup');
 const badge=el('span','vvbadge');badge.hidden=true;
 function count(n){badge.textContent=n>99?'99+':n;badge.hidden=!n}
 const guest=!member.handle;
 const label83=String(member.name||'').trim()||(/^g_[a-f0-9]{12}$/.test(member.handle)?t('Tài khoản','Account'):member.handle);
 const toggle=el('button',guest?'vvstart':'vvaccount',guest?t('Tham gia','Join VieVot'):'');
 if(guest){
  tools.append(a(t('Đăng nhập','Log in'),'/login','vvlogin'),a(t('Tham gia','Join VieVot'),'/register','vvstart'));
 }else{
  const inbox=a('','/messages','vvinbox');inbox.setAttribute('aria-label',t('Tin nhắn','Inbox'));inbox.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 4h16a2 2 0 012 2v11a2 2 0 01-2 2h-9l-5 3v-3H4a2 2 0 01-2-2V6a2 2 0 012-2Z"/><path d="M7 10h10M7 14h5"/></svg>';inbox.append(badge);
  toggle.setAttribute('aria-expanded','false');
  const portrait=member.photo;
  const av=el('span','vvavatar');
  const initial=()=>av.replaceChildren(document.createTextNode(Array.from(label83)[0]?.toUpperCase()||'•'));
  av.setAttribute('aria-hidden','true');
  if(portrait){const img=el('img');img.alt='';img.referrerPolicy='no-referrer';img.onerror=initial;av.append(img);img.src=portrait}else initial();
  toggle.title=label83;
  toggle.setAttribute('aria-label',t('Tài khoản của ','Account for ')+label83);
  toggle.append(av,el('span','vvname83',label83));
  if(member.completion&&!member.completion.ready&&!(member.admin&&['/admin','/publish','/products/'].includes(path))){
   const c=member.completion,done=c.total-c.missing.length;
   const url=window.communityURL+'/profile#complete',txt=t('Hoàn thành hồ sơ','Complete profile');
   menu.append(a(txt+' · '+done+'/'+c.total,url,'task15'));
   const sessionKey='profileReminder15.'+member.handle;
   const jobs=path==='/hub'&&!location.search.includes('contest')||path==='/desk';
   document.querySelector('.nudge15')?.remove();
   if(jobs||(['/', '/community','/people'].includes(path)&&!sessionStorage.getItem(sessionKey))){
    const bar=el('div','nudge15');
    const line=el('div','nudgeLine15'),meter=el('strong','',done+'/'+c.total);
    const cta=a(t('Bổ sung hồ sơ','Edit profile')+' →',url,'nudgeLink15');
    line.append(meter,el('span','',t('Hoàn thành hồ sơ để ứng tuyển và nhận việc.','Complete your profile to apply and receive work.')),cta);
    if(!jobs){
     const hide=el('button','dismiss15','×');hide.type='button';hide.setAttribute('aria-label',t('Ẩn lời nhắc trong phiên này','Dismiss for this session'));
     hide.onclick=()=>{sessionStorage.setItem(sessionKey,'1');bar.remove()};line.append(hide)
    }
    bar.append(line);head.after(bar)
   }
  }
  const exit=el('button','vvexit',t('Đăng xuất','Sign out'));
  exit.onclick=()=>window.vvExit(exit);
  menu.append(a(t('Đang theo dõi','Following'),'/community?following=1'),a(t('Hợp tác doanh nghiệp','Partnerships'),'/partners'),a(t('Hồ sơ của tôi','My profile'),'/profile/'),a(t('Hồ sơ ứng tuyển','Application profile'),'/profile/?application=1'),a(t('Bài viết của tôi','My posts'),'/community/?mine=1'),a(t('Sản phẩm của tôi','My products'),'/products/?mine=1'),a(t('Việc của tôi','My work'),'/desk'),a(t('Tin nhắn','Inbox'),'/messages'),a(t('Đăng cơ hội','Post opportunity'),'/publish'));
  if(member.role==='author')menu.append(a(t('Soạn bài','Writing desk'),'/admin/'));
  if(member.admin)menu.append(a(t('Quản trị','Admin'),'/admin'));
  menu.append(a(t('Bảo mật','Security'),'/security'),a(t('Quyền riêng tư','Privacy'),'/privacy'));
  menu.append(a(t('Gian hàng & API','Studio & API'),'/products/?keys=1'),exit);menu.hidden=true;group.append(toggle,menu);tools.append(inbox,group);
  toggle.onclick=()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden));nav.classList.remove('expanded');mobile.setAttribute('aria-expanded','false')};

 }
 tools.append(mobile);mobile.setAttribute('aria-expanded','false');
 if(guest)nav.append(a(t('Đăng nhập','Log in'),'/login','mobileonly'));
 mobile.onclick=()=>{menu.hidden=true;toggle.setAttribute('aria-expanded','false');mobile.setAttribute('aria-expanded',String(nav.classList.toggle('expanded')))};
 function close(){menu.hidden=true;toggle.setAttribute('aria-expanded','false');nav.classList.remove('expanded');mobile.setAttribute('aria-expanded','false')}
 document.addEventListener('click',e=>{if(!head.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 head.replaceChildren(brand,nav,tools);
 if(member.notice){const notice=el('aside','notice25',member.notice);head.after(notice)}
 for(const a of head.querySelectorAll('a[href^="/"]')){
  if(a.pathname==='/products/')a.href=window.productsURL+a.search+a.hash;
  else if(location.origin!==window.communityURL)a.href=window.communityURL+a.getAttribute('href')
 }
 return {count,member(){}}
};

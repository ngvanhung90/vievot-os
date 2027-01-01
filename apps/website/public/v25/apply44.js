'use strict';
window.application44=function({api,t,me,e,a,p,h,btn,box,row,form}){
 const drafts74=new Map()
 const endpoint='application44',edit='/profile/?application=1'
 const title=t('Hồ sơ ứng tuyển','Application profile')
 const settings=()=>a(title+' ↗',edit,'edit44')
 const read=()=>api(endpoint)
const route49=(type,value)=>((type==='opening'||type==='world')&&/^\d{1,14}$/.test(value)||type==='item'&&/^[a-f0-9]{32}$/.test(value))?type+'='+value:''
 const query49=new URLSearchParams(location.search)
 const back49=['item','opening','world'].map(k=>route49(k,query49.get(k)||'')).find(Boolean)||''
 const resume49=back49?'/jobs/?'+back49:''
 const auth49=(type,value)=>{
  const login=a(t('Đăng nhập','Sign in'),'/login','vvstart')
  login.addEventListener('click',()=>{try{sessionStorage.setItem('vv49after',JSON.stringify([route49(type,value),Date.now()]))}catch{}})
  return login
 }
 function afterLogin49(){
  try{
   const [part,time]=JSON.parse(sessionStorage.getItem('vv49after')||'[]')
   sessionStorage.removeItem('vv49after')
   if(part&&Date.now()-time<900000&&Date.now()>=time&&route49(...part.split('='))===part){location.replace('/jobs/?'+part);return true}
  }catch{}
  return false
 }
 function setup49(host,type,value,data){
  const publicReady=me.completion.ready
  const dest=route49(type,value)
  const ready=!!(data?.rev&&data.profile?.given?.trim()&&data.profile.email?.trim()&&(data.profile.mode==='auto'||data.profile.mode==='link'&&data.profile.resume?.trim()||data.profile.mode==='file'&&data.file))
  if(publicReady&&ready)return true
  const box49=e('div','','setup49')
  const url='/profile/?'+(publicReady?'application=1&':'')+dest
  if(type==='opening'){
   box49.className='setup49 action56'
   box49.append(a(t('Hoàn tất hồ sơ','Complete profile'),url,'vvstart'))
   host.append(box49)
   return false
  }
  box49.append(e('strong' ,t('Hoàn tất hồ sơ trước khi ứng tuyển','Set up your application profile')),
   p(publicReady?t('Lưu tên, email và chọn CV một lần. VieVot sẽ đưa bạn về tin này và dùng hồ sơ để điền đơn.','Save your name, email and résumé once for all devices. You’ll return to this job after saving.'):t('Hoàn thành hồ sơ cá nhân và bật hiển thị để ứng tuyển. Email và CV ứng tuyển được lưu riêng.','Complete and publish your member profile first. Your application email and résumé stay private.')),
   a(publicReady?t('Hoàn tất hồ sơ ứng tuyển','Set up application profile'):t('Hoàn thành hồ sơ cá nhân','Complete member profile'),url,'vvstart'))
  host.append(box49)
  return false
 }
 async function require49(host,type,value){
  try{return setup49(host,type,value,me.completion.ready?await read():null)}
  catch{host.append(p(t('Không tải được hồ sơ. Hãy tải lại trang để thử lại.','Could not check your profile. Please reload to retry.')));return false}
 }

 const status=()=>Object.assign(e('small','','state44'),{role:'status'})
 const fields=[
 ['given',t('Tên và tên đệm','Given names'),60,'given-name'],
 ['family',t('Họ','Family name'),60,'family-name'],
 ['email','Email',180,'email','email'],
 ['phone',t('Điện thoại','Phone'),35,'tel','tel'],
 ['city',t('Thành phố, quốc gia','City, country'),100,'off'],
 ['role',t('Chuyên môn','Professional title'),90,'organization-title'],
 ['portfolio','Portfolio',230,'url','url'],
 ['linkedin','LinkedIn',230,'off','url'],
 ['resume',t('Liên kết CV','Résumé link'),230,'off','url'],
 ['skills',t('Kỹ năng','Skills'),200,'off'],
 ['letter',t('Lời giới thiệu khi ứng tuyển','Application introduction'),650,'off','area'],
 ['experience',t('Kinh nghiệm','Experience'),2600,'off','area'],
 ['education',t('Học vấn','Education'),650,'off','area']]
const text=(x,k,fallback='')=>x[k]??fallback
 function orderFor(region){
  return ['VN','CN','TW','HK','MO','JP','KR','KP','HU','KH'].includes(region)?'family':'given'
 }
 function autoRegion(){
  const tz=Intl.DateTimeFormat().resolvedOptions().timeZone
  const local=({'Asia/Saigon':'VN','Asia/Ho_Chi_Minh':'VN','Asia/Tokyo':'JP','Asia/Seoul':'KR','Asia/Shanghai':'CN','Asia/Hong_Kong':'HK','Asia/Taipei':'TW','Europe/Budapest':'HU'})[tz]
  return local||t('VN',new Intl.Locale(navigator.language).region||'')
 }
 function splitName(full,order){
  const s=full.trim().split(/\s+/)
  if(s.length===1||order==='single'||order==='compact')return {given:full.trim(),family:''}
  return order==='family'?{family:s[0],given:s.slice(1).join(' ')}:{family:s.pop(),given:s.join(' ')}
 }
 const name=x=>{
  const order=x.order||orderFor(autoRegion())
  return (order==='compact'||order==='family'?[x.family,x.given]:[x.given,x.family]).filter(Boolean).join(order==='compact'?'':' ')
 }
 const lines=(...values)=>values.filter(Boolean).join('\n')
 const cv=x=>lines(name(x)||me.name,x.role,x.email,x.phone,x.city,x.portfolio,x.linkedin,x.letter??me.about,x.skills??me.skills,x.experience,x.education)
 function exportFile(blob,ext){
  const link=a('','')
  link.href=URL.createObjectURL(blob);link.download='CV-'+me.handle+'.'+ext
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 const download=x=>exportFile(new Blob([cv(x)],{type:'text/plain;charset=utf-8'}),'txt')
 async function fetchCV(doc){
  const file=await api('resume46?doc='+encodeURIComponent(doc))
  const bytes=Uint8Array.from(atob(file.payload),c=>c.charCodeAt(0))
  exportFile(new Blob([bytes],{type:'application/octet-stream'}),file.ext)
 }
 function fileButton(item){
  return btn(t('Tải CV','Download résumé')+' · '+item.ext.toUpperCase(),async()=>{
   if(!item.mine&&!confirm(t('Tệp do ứng viên cung cấp, chưa quét mã độc. Chỉ mở nếu bạn tin tưởng người gửi.','This applicant file has not been scanned. Open only if you trust the sender.')))return
   await fetchCV(item.doc)
  },'file46')
 }
 function buildCV(x){
  const sheet=e('section','','paper46 '+x.theme)
  sheet.dir='auto'
  const add=(tag,s,c)=>{if(s?.trim()){const n=e(tag,s,c);n.dir='auto';sheet.append(n)}}
  add('h2',name(x)||t('Họ và tên','Full name'),'cvname46')
  add('strong',x.role,'role46')
  add('div',[x.city,x.email,x.phone].filter(Boolean).join('   ·   '),'links46')
  add('div',[x.portfolio,x.linkedin].filter(Boolean).join('   ·   '),'links46')
  for(const [key,label] of [['letter',t('Giới thiệu','Profile')],['skills',t('Kỹ năng','Skills')],['experience',t('Kinh nghiệm','Experience')],['education',t('Học vấn','Education')]]){
   if(!x[key]?.trim())continue
   add('h3',label);add('div',x[key],'copy46')
  }
  return sheet
 }
 function printCV(x){
  const wrapper=e('div','','print46')
  const old=document.title
  wrapper.append(buildCV(x));document.body.append(wrapper)
  document.title='CV - '+name(x)
  const after=()=>{wrapper.remove();document.title=old;window.removeEventListener('afterprint',after)}
  window.addEventListener('afterprint',after)
  try{window.print()}finally{if(!matchMedia('print').matches)after()}
 }
 async function editor(M){
  const initial=await read(),prev=initial.profile||{}
  let rev=initial.rev,stored=initial.file,pending,dirtyName=!!initial.profile
  const card=box();card.classList.add('profile44')
  const back=a(t('← Hồ sơ cá nhân','← My profile'),'/profile/','back46')
  const grid=e('form','','grid44')
  grid.autocomplete='on'
  const region=prev.region??autoRegion()
  const order=prev.order||orderFor(region)
  const defaults={...splitName(me.name,order),letter:me.about.slice(0,650),skills:me.skills}
  let savedLink=prev.resume||''
  const legacy=!!(initial.profile&&!prev.order&&prev.family&&region==='VN'&&order==='family'&&
   [prev.given,prev.family].join(' ')===me.name.trim()&&prev.given.includes(' ')&&!prev.family.includes(' '))
  const inputs={},labels={}
  const section=s=>e('h3',s,'wide44 sub46')
  function select(key,title,opts,value){
   const l=e('label',title),s=e('select')
   s.name=key
   for(const [v,str] of opts)s.add(new Option(str,v))
   s.value=value
   if(s.selectedIndex<0)s.selectedIndex=0
   inputs[key]=s;labels[key]=l;l.append(s);return l
  }
  const codes='AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW'.split(' ')
  const lang=t('vi','en'),regions=new Intl.DisplayNames([lang],{type:'region'})
  const countries=codes.map(c=>[c,regions.of(c)]).sort((a,b)=>a[1].localeCompare(b[1],lang))
  countries.unshift(['',t('Tùy chỉnh','Custom')])
  grid.append(section(t('Thông tin cá nhân','Personal details')),select('region',t('Quốc gia hoặc vùng · Cách ghi tên','Name convention by country or region'),countries,region),
    select('order',t('Cách hiển thị','Name format'),[['family',t('Họ trước · Nguyễn Văn Hùng','Family first · Nguyễn Văn Hùng')],['given',t('Tên trước · Emma Taylor','Given first · Emma Taylor')],['compact',t('Họ trước, viết liền · 山田太郎','Family first, no space · 山田太郎')],['single',t('Một tên duy nhất','Single name')]],order))
  for(const [key,label,n,auto,kind] of fields){
   const required=['given','email'].includes(key)
   const l=e('label',label+(required?' *':''));labels[key]=l
   if(kind==='area'||key==='resume'||key==='skills')l.className='wide44'
   const f=e(kind==='area'?'textarea':'input');inputs[key]=f
   f.name=key;f.maxLength=n;f.required=required;f.autocomplete=auto
   if(kind==='area')f.rows=key==='experience'?6:3
   else f.type=kind||'text'
   if(kind==='url'){f.placeholder='https://';f.pattern='https://.+'}
   if(key==='phone'){f.placeholder=t('Kèm mã quốc gia','With country code');f.pattern='[+0-9. \\(\\)\\-]{5,35}'}
   f.value=text(prev,key,defaults[key]||'')
   l.append(f)
   if(key==='experience'||key==='letter'||key==='education'){
    const count=e('small')
    const refresh=()=>{count.textContent=f.value.length+' / '+n}
    f.oninput=refresh;refresh();l.append(count)
   }
   if(!['family','given','resume'].includes(key)){
    if(key==='email')grid.append(e('div','','wide44 fullname46'))
    if(key==='skills')grid.append(section(t('Nội dung CV','Résumé details')))
    grid.append(l)
   }
  }
  inputs.experience.placeholder=t('Chức danh · Công ty · Thời gian\nKết quả nổi bật, bắt đầu từ công việc gần nhất.','Role · Company · Dates\nStart with your most recent achievements.')
  inputs.education.placeholder=t('Trường · Bằng cấp · Năm tốt nghiệp','School · Qualification · Year')
  const fullname=grid.querySelector('.fullname46'),full=e('strong'),suggest=btn(t('Tách lại từ tên hồ sơ','Split profile name again'),()=>{
   split(me.name);dirtyName=true;update()
  })
  full.dir='auto';fullname.append(full,suggest)
  let last=order
  function split(value){
   const pair=splitName(value,inputs.order.value)
   inputs.given.value=pair.given;inputs.family.value=pair.family
  }
  function layout(){
   const fmt=inputs.order.value,one=fmt==='single'
   labels.family.hidden=one;labels.given.classList.toggle('wide44',one)
   labels.given.firstChild.data=one?t('Tên duy nhất *','Single name *'):t('Tên đệm và tên *','Given names *')
   inputs.given.autocomplete=one?'name':'given-name'
   if(fmt==='given')fullname.before(labels.given,labels.family)
   else fullname.before(labels.family,labels.given)
   last=fmt
  }
  function reorder(){
   const current=name({given:inputs.given.value,family:inputs.family.value,order:last})
   if(!dirtyName)split(me.name)
   else if(inputs.order.value==='single'||last==='single')split(current)
   layout();update()
  }
  inputs.order.onchange=reorder
  inputs.region.onchange=()=>{if(inputs.region.value)inputs.order.value=orderFor(inputs.region.value);reorder()}
  for(const f of [inputs.given,inputs.family])f.addEventListener('input',()=>dirtyName=true)
  if(legacy){
   split(me.name)
   const warning=e('small',t('Đã đề xuất lại họ và tên theo cách viết Việt Nam. Kiểm tra trước khi lưu.','Vietnamese name order suggested. Review before saving.'),'wide44')
   const restore=btn(t('Dùng lại bản cũ','Restore previous fields'),()=>{
    inputs.order.value=order;inputs.given.value=prev.given;inputs.family.value=prev.family;layout();warning.remove();update()
   })
   warning.append(' ',restore);fullname.after(warning)
   grid.addEventListener('saved46',()=>warning.remove(),{once:true})
  }
  layout()
  const side=e('aside','','studio46'),top=e('div','','top46'),tabs=e('div','','tabs46'),panel=e('div','','panel46')
  const tools=e('div','','tools46'),view=e('div','','view46')
  const print=btn(t('In / Lưu PDF','Print / Save PDF'),()=>printCV(values()),'primary46')
  const theme=select('theme',t('Mẫu CV','Template'),[['modern',t('Hiện đại','Modern')],['classic',t('Cổ điển','Classic')],['minimal',t('Tối giản','Minimal')]],prev.theme||'modern')
  const mode=e('input');mode.type='hidden';mode.name='mode';mode.value=prev.mode||(prev.resume?'link':'auto');inputs.mode=mode
  const readout=e('small',t('Xem trước trực tiếp','Live preview'),'live46')
  tools.append(theme,print)
  const generated=e('div'),uploaded=e('div','','upload46'),linked=e('div','','link46')
  generated.append(tools,btn(t('Tải bản Word (.docx)','Download Word (.docx)'),()=>wordDownload(values()),'word47'),readout,view,e('small',t('Chọn “Lưu dưới dạng PDF” trong cửa sổ in. CV chỉ gồm các mục đã điền.','Choose “Save as PDF” in the print dialog. Empty sections are omitted.')))
  const picker=e('input');picker.type='file';picker.accept='.pdf,.docx';picker.id='file46'
  const choose=e('label',t('Chọn tệp từ thiết bị','Choose a file'),'choose46')
  choose.htmlFor=picker.id
  const fileState=e('strong'),fileNote=status()
  const get=btn(t('Tải tệp đã lưu','Download saved file'),()=>fetchCV(stored.doc))
  const clear=btn(t('Gỡ tệp','Remove file'),()=>{
   pending=null;picker.value='';mode.value='auto';update()
  })
  function fileDisplay(){
   const doc=pending===undefined?stored:pending
   get.hidden=!stored||pending!==undefined;clear.hidden=!doc
   fileState.textContent=doc?(doc.name||'CV.'+doc.ext)+' · '+Math.ceil((doc.size||doc.bytes)/1024)+' KB':t('Chưa chọn tệp','No file selected')
   fileNote.textContent=pending===undefined?'':pending?t('Tệp sẽ được tải lên khi lưu hồ sơ.','Upload pending until you save.'):t('Tệp sẽ được xóa khi lưu hồ sơ.','File will be removed when you save.')
  }
  picker.onchange=()=>{
   const file=picker.files[0]
   if(!file)return
   if(!/\.(pdf|docx)$/i.test(file.name)||!file.size||file.size>1048576){
    picker.value='';fileNote.textContent=t('Cần PDF hoặc DOCX, tối đa 1 MB.','Choose a PDF or DOCX up to 1 MB.');return
   }
   pending=file;update()
  }
  uploaded.append(fileState,choose,picker,e('small',t('PDF hoặc Word (.docx) · Tối đa 1 MB. Thay hoặc gỡ tệp sẽ ngừng chia sẻ bản cũ trên VieVot, kể cả với đơn đã gửi.','PDF or Word (.docx) · Up to 1 MB. Replacing or removing the file ends access to it on VieVot, including past applications.')),row(get,clear),fileNote)
  linked.append(labels.resume,p(t('Dùng liên kết HTTPS tới CV trên Drive, OneDrive hoặc website. Kiểm tra quyền xem của người nhận trước khi gửi.','Use a secure link to your résumé on Drive, OneDrive or a website. Check viewing permissions before sharing.')))
  const modes={auto:generated,file:uploaded,link:linked}
  for(const [key,label] of [['auto',t('Tạo tự động','Auto-create')],['file',t('Tải tệp lên','Upload file')],['link',t('Liên kết','Link')]]){
   const tab=btn(label,()=>{mode.value=key;update()})
   tab.dataset.mode=key;tabs.append(tab)
  }
  const notice=e('small','','notice46')
  top.append(h(t('CV của bạn','Your résumé')),tabs)
  panel.append(...Object.values(modes),notice)
  side.append(top,panel)
  const values=()=>Object.fromEntries(Object.entries(inputs).map(([k,f])=>[k,f.value.trim()]))
  function render(){
   const x=values()
   full.textContent=name(x)
   suggest.hidden=!me.name
   for(const tab of tabs.children)tab.setAttribute('aria-pressed',String(tab.dataset.mode===x.mode))
   for(const [k,item] of Object.entries(modes))item.hidden=k!==x.mode
   inputs.resume.required=x.mode==='link';inputs.resume.disabled=x.mode!=='link'
   if(!inputs.resume.disabled)inputs.resume.setCustomValidity('')
   view.replaceChildren(buildCV(x));fileDisplay()
   notice.textContent=pending===null&&stored?t('Tệp cũ sẽ bị xóa khi lưu.','Saving will delete the old file.'):pending&&x.mode!=='file'?t('Tệp mới vẫn sẽ được lưu riêng.','Your new file will also be saved privately.'):t('Chỉ phương án đang chọn được dùng mặc định khi ứng tuyển.','Only your selected option is used by default.')
  }
  const note=status(),save=e('button',t('Lưu hồ sơ ứng tuyển','Save application profile'),'vvstart')
  if(resume49)save.textContent=t('Lưu và trở lại tin tuyển dụng','Save and return to job')
  save.type='submit'
  const actions=row(save),next=a(t('Tìm việc →','Browse jobs →'),'/jobs/')
  const remove=btn(t('Xóa hồ sơ ứng tuyển','Delete application profile'),async()=>{
   if(!rev||save.disabled||!confirm(t('Xóa hồ sơ và ngừng chia sẻ tệp CV trên VieVot? Nội dung đơn đã gửi vẫn được giữ.','Delete this profile and revoke shared files on VieVot? Submitted text will remain.')))return
   await commit(null)
  },'delete44')
  actions.classList.add('wide44','actions46');actions.append(note,next)
  function message(s){note.textContent=s;remove.hidden=!rev}
  function update(){render();message(t('Có thay đổi chưa lưu','Unsaved changes'))}
  async function commit(profile){
   if(save.disabled)return
   if(profile?.mode==='file'&&!(pending===undefined?stored:pending)){message(t('Chọn tệp CV trước khi lưu.','Choose a résumé file first.'));picker.focus();return}
   if(profile&&stored&&pending!==undefined&&!confirm(t('Ngừng chia sẻ tệp cũ trong các đơn đã gửi?','Revoke access to your previous file on sent applications?')))return
   save.disabled=true;card.inert=true
   try{
    const payload={rev,profile}
    if(profile&&pending!==undefined){
     payload.upload=null
     if(pending){
      const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(pending)})
      payload.upload={ext:pending.name.split('.').pop().toLowerCase(),payload:data.split(',')[1]}
     }
    }
    const r=await api('upload' in payload?'save46':endpoint,payload)
    if(r.rev&&resume49){location.assign(resume49);return}
    rev=r.rev;stored=r.file;pending=undefined;picker.value=''
    savedLink=r.profile?.resume||'';inputs.resume.value=savedLink;grid.dispatchEvent(new Event('saved46'))
    if(!rev){
     for(const f of Object.values(inputs)){if(f.tagName==='SELECT')f.selectedIndex=0;else f.value='';f.oninput?.()}
     mode.value='auto';dirtyName=true;layout()
    }
    render()
    message(rev?t('Đã lưu riêng tư.','Saved privately.'):t('Đã xóa bản riêng.','Private profile deleted.'))
   }catch(ex){message(({changed:t('Hồ sơ vừa thay đổi. Tải lại trước khi sửa.','Profile changed elsewhere. Reload first.'),format:t('Kiểm tra tệp PDF hoặc DOCX.','Check your PDF or DOCX file.'),space:t('Kho CV đầy. Hãy dùng CV tự tạo hoặc liên kết.','File storage full. Use a generated résumé or link.')})[ex.message]||t('Chưa lưu được. Kiểm tra các trường hoặc thử lại.','Not saved. Check the fields or retry.'))}
   finally{card.inert=false;save.disabled=false}
  }
  grid.oninput=update
  grid.onchange=ev=>{if(ev.target!==picker)update()}
  grid.onsubmit=ev=>{ev.preventDefault();const x=values();if(x.mode!=='link')x.resume=savedLink;commit(x)}
  const details=e('div','','details46');details.append(...grid.childNodes);grid.append(mode,details,side,actions)
  const help=deviceHelp(async()=>grid.reportValidity()?values():null)
  card.append(back,h(title),p(t('Chỉ bạn xem được bản lưu. Kiểm tra tên và nội dung trước khi gửi.','Only you can view your saved profile. Check your name and details before sharing.')),grid,help,remove)
  M.append(card);render()
  message(legacy?t('Kiểm tra và lưu tên mới','Review and save your name'):rev?t('Đã có bản lưu','Saved profile available'):t('* Bắt buộc','* Required'))
 }

 function shortcut(M){
  const bar=row(settings(),e('small',t('Riêng tư · Lưu CV và thông tin liên hệ để dùng lại','Private · Save your résumé and contact details')))
  bar.classList.add('shortcut44');M.append(bar)
 }
function vcard(x){
  const esc=v=>String(v||'').replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/[,;]/g,m=>'\\'+m)
  const lines=['BEGIN:VCARD','VERSION:3.0','N:'+esc(x.family)+';'+esc(x.given)+';;;','FN:'+esc(name(x))]
  if(x.email)lines.push('EMAIL;TYPE=INTERNET:'+esc(x.email))
  if(x.phone)lines.push('TEL;TYPE=CELL:'+esc(x.phone))
  lines.push('END:VCARD')
  const link=a('','')
  link.href=URL.createObjectURL(new Blob([lines.join('\r\n')+'\r\n'],{type:'text/vcard;charset=utf-8'}))
  link.download='VieVot-contact.vcf'
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 function deviceHelp(getData){
  const help=e('details','','info45')
  help.append(e('summary',t('Dùng trên thiết bị khác','Use on another device')))
  help.append(p(t('Đăng nhập VieVot để dùng lại hồ sơ. Tin đăng trực tiếp trên VieVot tự điền trên mọi thiết bị.','Sign in to reuse your profile. VieVot-hosted applications fill automatically on any device.')))
  help.append(p(t('Với tin nhận hồ sơ trực tiếp, VieVot tự điền thông tin và đính kèm CV tự tạo hoặc tệp bạn đã lưu. Với biểu mẫu của nhà tuyển dụng, VieVot điền các mục tương thích để bạn kiểm tra trước khi nộp.','Direct applications include your saved details and generated or uploaded résumé. VieVot fills matching fields on employer forms for you to review.')))
  const save=btn(t('Tải thẻ liên hệ .vcf','Download contact .vcf'),async()=>{
   const x=await getData()
   if(x?.given&&x.email)vcard(x)
  })
  help.append(p(t('Thẻ chứa họ tên, email và số điện thoại. Trên iPhone, nhập thẻ vào Danh bạ và chọn làm thông tin của bạn cho Tự động điền của Safari. Chỉ tải trên thiết bị cá nhân.','This card contains your name, email and phone. On iPhone, import it to Contacts and select it as your contact for Safari AutoFill. Only download on a personal device.')),save)
  return help
 }
// A small, uncompressed Office Open XML document. No external links, macros or remote resources.
 function resumeWord(x){
  const utf=s=>new TextEncoder().encode(s)
  const escape=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  const color={minimal:'222222',classic:'203951',modern:'79254E'}[x.theme]||'79254E'
  const font=x.theme==='classic'?'Georgia':'Arial'
  let body=''
  function add(s,kind='text'){
   if(!s?.trim())return
   const head=kind==='heading',nameLine=kind==='name',title=kind==='role'
   const size=head?23:nameLine?38:title?25:kind==='contact'?19:22
   for(const line of s.trim().split(/\r?\n/)){
    body+='<w:p><w:pPr>'+(head||nameLine||title?'<w:keepNext/>':'')+
     '<w:spacing w:before="'+(head?'230':'0')+'" w:after="85" w:line="285" w:lineRule="auto"/>'+
     (x.theme==='classic'&&(nameLine||title||kind==='contact')?'<w:jc w:val="center"/>':'')+
     '</w:pPr><w:r><w:rPr><w:rFonts w:ascii="'+font+'" w:hAnsi="'+font+'"/>'+
     (head||nameLine||title?'<w:b/>':'')+'<w:color w:val="'+(head||title?color:'242431')+'"/><w:sz w:val="'+size+'"/></w:rPr>'+
     '<w:t xml:space="preserve">'+escape(line)+'</w:t></w:r></w:p>'
   }
  }
  add(name(x),'name');add(x.role,'role')
  add([x.city,x.email,x.phone].filter(Boolean).join('   ·   '),'contact')
  add([x.portfolio,x.linkedin].filter(Boolean).join('   ·   '),'contact')
  for(const [k,label] of [['letter',t('Giới thiệu','Summary')],['skills',t('Kỹ năng','Skills')],['experience',t('Kinh nghiệm','Experience')],['education',t('Học vấn','Education')]]){
   if(x[k]?.trim()){add(label,'heading');add(x[k])}
  }
  const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
  const files=[
   ['[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
   ['_rels/.rels','<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
   ['word/document.xml','<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+body+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1030" w:bottom="1030" w:left="1060" w:right="1060" w:header="450" w:footer="450" w:gutter="0"/></w:sectPr></w:body></w:document>']
  ]
  const zip=[],index=[]
  const u16=n=>[n&255,(n>>>8)&255],u32=n=>[...u16(n),...u16(n>>>16)]
  for(const [path,content] of files){
   const data=utf(xml+content),filename=utf(path),offset=zip.length
   let crc=-1
   for(const byte of data){
    crc^=byte
    for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
   }
   const common=[...u16(20),0,0,0,0,0,0,33,0,...u32(~crc),...u32(data.length),...u32(data.length),...u16(filename.length),0,0]
   zip.push(80,75,3,4,...common,...filename,...data)
   index.push(80,75,1,2,20,0,...common,0,0,0,0,0,0,0,0,0,0,...u32(offset),...filename)
  }
  zip.push(...index,80,75,5,6,0,0,0,0,...u16(files.length),...u16(files.length),...u32(index.length),...u32(zip.length),0,0)
  return new Uint8Array(zip)
 }
 function wordDownload(x){
  exportFile(new Blob([resumeWord(x)],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}),'docx')
 }
function attachment48(data){
  const x=data.profile,area=e('div','','attachment48')
  if(x?.mode==='auto'){
   area.append(e('strong',t('Đã đính kèm CV · Word','Résumé attached · Word')))
   const details=e('details')
   details.append(e('summary',t('Xem CV sẽ gửi','Preview attached résumé')),buildCV(x))
   area.append(details)
  }else if(x?.mode==='file'&&data.file){
   area.append(e('strong',t('Đã đính kèm CV','Résumé attached')+' · '+data.file.ext.toUpperCase()),fileButton({...data.file,mine:true}))
  }else area.append(e('strong',t('Đơn dùng liên kết CV','Résumé link in application')))
  return area
 }

function employer(inside,dialog,j,launch,note){
  const change=settings()
  function description(){
   const panel=e('details','','description60')
   const label=e('summary',t('Mô tả đầy đủ','Full description'))
   const copy=e('div')
   copy.setAttribute('translate','yes')
   panel.append(label,copy)
   let loading=false,loaded=false
   panel.ontoggle=async()=>{
    if(!panel.open||loading||loaded||!panel.isConnected)return
    loading=true
    copy.textContent=t('Đang tải…','Loading…')
    try{
     const result=await api('job-text58?job='+encodeURIComponent(j.id))
     if(!panel.isConnected||!dialog.open)return
     if(String(result.id)!==String(j.id)||!result.body)throw Error('empty')
     copy.textContent=result.body
     loaded=true
    }catch{
     copy.textContent=t('Chưa tải được mô tả đầy đủ.','Full description is unavailable.')
    }finally{loading=false}
   }
   return panel
  }

  async function cloudProfile(){
   note.textContent=t('Đang kiểm tra hồ sơ…','Checking your profile…')
   inside.append(note)
   const data=await read()
   if(!dialog.open||!inside.contains(note))return
   note.remove()
   if(!setup49(inside,'opening',j.id,data))return
   const x=data.profile, company=j.company.trim()
   const wrap=e('div','','apply56')
   const info=description()
   const generated=x.mode==='auto'&&[x.role,x.skills,x.letter,x.education,x.experience].some(v=>v?.trim())
   const state=status()
   const top=dialog.querySelector('.top39')
   const details=e('details','','privacy56')
   const tip=e('summary','ⓘ')
   tip.title=t('Thông tin chia sẻ hồ sơ','Profile sharing')
   tip.setAttribute('aria-label',tip.title)
   const policy=p('')
   policy.id='privacy56'
   details.append(tip,policy)
   top.lastElementChild.before(details)
   const share=t('Khi bấm Tiếp tục, bạn chia sẻ thông tin liên hệ, câu trả lời, liên kết nghề nghiệp'+(generated?' và nội dung CV':'')+' với '+company+' qua Greenhouse và Cloudflare. Bạn tự kiểm tra và nộp đơn. Đóng đơn sẽ kết thúc phiên và mất các câu trả lời chưa gửi.','Continue shares your contact details, answers, professional links'+(generated?' and résumé text':'')+' with '+company+' via Greenhouse and Cloudflare. Review and submit the form yourself. Closing the form ends this session and discards unsent answers.')
   policy.textContent=share
   let busy=false
    const base={job:String(j.id),rev:data.rev,consent:'greenhouse-profile-54'}
    let lease,locked=false,closed=false,delivered=false
    const release=l=>l&&api('cloud53',{action:'close',session:l.session}).catch(()=>{})
    function cancel(){
     if(closed||delivered)return
     closed=true
     window.removeEventListener('pagehide',cancel)
     release(lease);lease=null
    }
    window.addEventListener('pagehide',cancel)
    dialog.addEventListener('close',cancel,{once:true})
    function message(err){
     if(err.message==='questions_changed')return t('Câu hỏi đã thay đổi. Đóng và mở lại tin để rà soát.','The questions have changed. Reopen the job to review them.')
     if(err.message==='profile_changed')return t('Hồ sơ đã thay đổi. Hãy mở lại tin để dùng bản mới.','Profile changed. Reopen this listing to use the latest version.')
     if(err.message==='draft_mismatch')return t('Một số ô trên đơn chưa khớp với bản sửa. Hãy kiểm tra lại thông tin hoặc dùng bản đã lưu.','Some fields did not match. Review your edits or reset to your saved details.')
     if(err.message==='rate')return t('Vui lòng thử lại sau 30 giây.','Please try again in 30 seconds.')
     return t('Chưa thể mở đơn. Nội dung đang sửa vẫn được giữ ở đây. Hãy thử lại.','Unable to open the form. Your edits are still here. Please try again.')
    }
   const go=btn(t('Ứng tuyển ngay','Apply now'),()=>{
    if(busy||!dialog.open||!inside.contains(go))return
    busy=true
    details.open=false
    const form=e('div','','draft68'),grid=e('div','','grid68'),controls={}
    const heading=e('h2',t('Thông tin ứng tuyển','Application details'))
    const intro=p(t('Chỉnh sửa chỉ áp dụng cho đơn này. * là mục bắt buộc.','Edits apply only to this application. * Required.'))
    const original={given:x.given||'',family:x.family||'',email:x.email||'',phone:x.phone||''}
    for(const k of [ ...(['compact','family'].includes(x.order)?['family','given']:['given','family']),'email','phone']){
     if(k==='family'&&x.order==='single')continue
     const [,label,max,complete,type]=fields.find(r=>r[0]===k)
     const req=['given','email'].includes(k)
     const l=e('label', (k==='given'?(x.order==='single'?t('Tên duy nhất','Name'):t('Tên đệm và tên','Given names')):label)+(req?' *':''))
     const input=e('input')
     Object.assign(input,{name:k,type:type||'text',maxLength:max,required:req,autocomplete:complete,value:original[k]})
     if(k==='given'&&x.order==='single')l.className='wide68'
     controls[k]=input
     l.append(input);grid.append(l)
    }
    form.append(heading,intro,grid)
    const readContact=()=>Object.fromEntries(Object.entries(controls).map(([k,n])=>[k,n.value.trim()]))
    const lines68=arr=>arr.filter(v=>v?.trim()).join('\n\n')
    const header68=()=>{
     const v={...x,...readContact()}
     return lines68([name(v),v.role,[v.email,v.phone,v.city].filter(Boolean).join(' | '),v.portfolio,v.linkedin])
    }
    const body68=lines68([x.letter,x.experience,x.skills,x.education])
    let cvBody,panel
    if(generated){
     panel=e('details','','cv68')
     const title=e('summary',t('Xem và sửa CV','Review and edit résumé'))
     const header=e('p',header68())
     const label=e('label',t('Nội dung CV','Résumé content'))
     cvBody=e('textarea')
     Object.assign(cvBody,{rows:6,value:body68,maxLength:5800,required:true})
     grid.addEventListener('input',()=>{header.textContent=header68()})
     label.append(cvBody);panel.append(title,header,label);form.append(panel)
    }else if(x.mode==='file'||x.mode==='link'){
     form.append(p(t('Kiểm tra phần CV ở bước tiếp theo.','Check the résumé section in the next step.')))
    }
    const action=e('div','','actions68')
    const next=e('button',t('Tiếp tục','Continue'),'vvstart')
    next.type='button'
    next.setAttribute('aria-describedby',policy.id)
    const reset=e('button',t('Dùng bản đã lưu','Reset to saved'),'reset68')
    reset.type='button'
    reset.onclick=()=>{for(const [k,n] of Object.entries(controls))n.value=original[k];if(cvBody)cvBody.value=body68;grid.dispatchEvent(new Event('input'));state.textContent=''}
const questions=e('div','','questions74')
    const summary=e('p','','summary74')
    const restore=new Map()
    const draftKey=JSON.stringify([j.id,data.rev])
    const cached=drafts74.get(draftKey)
    let schema='',records=[],loaded=false
    const remember=()=>{
     if(!loaded)return
     const answers=Object.fromEntries(records.filter(r=>!r.q.group).map(r=>[r.q.key,r.read()]))
     drafts74.set(draftKey,{schema,answers,contact:readContact(),body:cvBody?.value})
    }
    const profileValue=q=>{
     if(q.group)return ''
     if(q.key==='location')return x.city||''
     if(q.key==='cover_letter_text')return x.letter||''
     const title=q.label.toLowerCase().replace(/[*:?.]/g,'').trim()
     const saved=[
      [/^(?:linkedin|linkedin profile)(?: url| link)?$/,x.linkedin],
      [/^(?:website(?:\/portfolio)?|portfolio|personal website|online portfolio|portfolio website)(?: link| url)?(?: \(and password if needed\))?$/,x.portfolio],
      [/^(?:cv|resume|résumé) (?:link|url)$/,x.mode==='link'?x.resume:''],
      [/^(?:email address|contact email)$/,x.email],
      [/^(?:phone number|contact phone|mobile number)$/,x.phone],
      [/^(?:city|current city|city of residence)$/,x.city?.split(',')[0]],
      [/^(?:current location|location \(city\)|city and state|city and country|where are you (?:currently )?(?:located|based))$/,x.city],
      [/^(?:current country|country of residence|country|what country (?:do you live in|are you (?:based|located) in))$/,x.city?.includes(',')?x.city.split(',').at(-1).trim():''],
      [/^(?:professional title|specialty|professional headline|area of expertise)$/,x.role],
      [/^(?:skills|technical skills|professional skills|key skills)$/,x.skills],
      [/^(?:work experience|professional experience|employment history)$/,x.experience],
      [/^(?:education|education history|educational background)$/,x.education],
      [/^(?:personal introduction|introduce yourself|brief introduction)$/,x.letter]
     ].find(([r])=>r.test(title))?.[1]||''
     if(q.type==='select')return q.options.find(o=>o.toLowerCase()===saved.toLowerCase())||''
     return q.type==='multi'?'':saved
    }
    const showProgress=()=>{
     if(!loaded)return
     let missing=0
     for(const r of records){
      const empty=r.q.required&&!r.read().length
      r.box.classList.toggle('needed74',empty)
      if(empty)missing++
     }
     summary.textContent=missing?t('Còn '+missing+' câu bắt buộc. Bạn có thể trả lời tại đây trước khi chuyển.','You have '+missing+' required questions left. Answer them here before continuing.'):t('Bạn có thể sửa câu trả lời trước khi chuyển.','Review your answers before continuing.')
    }
    function notice(parent,caption,detail){
     if(!detail)return
     const el=e('details','','detail74')
     el.append(e('summary',caption),e('div',detail));parent.append(el)
    }
    async function loadQuestions(){
     next.disabled=true
     questions.replaceChildren(p(t('Đang tải câu hỏi…','Loading questions…')))
     try{
      const result=await api('job-text58?job='+encodeURIComponent(j.id))
      if(closed||!dialog.open)return
      if(String(result.id)!==base.job||!result.schema||!result.form?.rows?.length)throw Error('questions')
      schema=result.schema
      const draft=cached?.schema===schema?cached:null
      if(draft){
       for(const [key,n] of Object.entries(controls))n.value=draft.contact[key]??original[key]
       if(cvBody)cvBody.value=draft.body??body68
       grid.dispatchEvent(new Event('input'))
      }
      questions.replaceChildren()
      const common=e('div'),extra=e('div'),topics=new Set()
      const rendered=new Set(['first_name','last_name','phone','email','resume','resume_text'])
      records=[];restore.clear()
      for(const q of result.form.rows){
       if(rendered.has(q.key))continue
       const parent=q.group?extra:common
       const box=e('div','','question74')
       const id='answer74-'+records.length+'-'+topics.size+'-'+parent.childElementCount
       const label=e('label',q.label+(q.required?' *':''))
       label.htmlFor=id;box.append(label)
       if(q.notes&&!topics.has(q.notes)){
        notice(box,t('Thông tin của nhà tuyển dụng','Employer information'),q.notes)
        topics.add(q.notes)
       }
       notice(box,t('Đọc hướng dẫn','Read details'),q.desc)
       if(!q.editable){
        if(q.options?.length)notice(box,t('Các lựa chọn','Options'),q.options.join('\n'))
        box.append(p(t('Hoàn tất trên đơn thật.','Complete on the final form.')))
        parent.append(box);continue
       }
       const initial=profileValue(q)
       let read,write
       if(q.type==='multi'){
        const list=e('fieldset')
        list.id=id;list.setAttribute('aria-label',q.label)
        const opts=q.options.map(v=>{
         const row=e('label'),n=e('input')
         n.type='checkbox';n.value=v
         row.append(n,document.createTextNode(v));list.append(row)
         return n
        })
        box.append(list)
        read=()=>opts.filter(n=>n.checked).map(n=>n.value)
        write=values=>opts.forEach(n=>n.checked=Array.isArray(values)&&values.includes(n.value))
       }else{
        const n=e(q.type==='select'?'select':q.type==='area'?'textarea':'input')
        n.id=id;n.autocomplete='off'
        if(q.type==='select'){
         n.add(new Option(t('Chưa chọn','Select an option'),''))
         for(const v of q.options)n.add(new Option(v,v))
        }else{
         n.maxLength=q.type==='area'?6500:600
         if(q.type==='area')n.rows=q.key==='cover_letter_text'?5:3
        }
        if(q.required)n.setAttribute('aria-required','true')
        box.append(n)
        read=()=>n.value.trim()
        write=v=>{n.value=v||''}
       }
       write(draft?.answers?.[q.key]??initial)
       restore.set(q.key,()=>write(initial))
       records.push({q,read,box});parent.append(box)
      }
      if(common.childElementCount)questions.append(e('h3',t('Câu hỏi từ ','Questions from ')+company),common)
      if(extra.childElementCount){
       const d=e('details','','optional74')
       d.append(e('summary',t('Thông tin tự nguyện và bình đẳng cơ hội','Voluntary and equal opportunity information')),extra)
       if(records.some(r=>r.q.group&&r.q.required))d.open=true
       questions.append(d)
      }
      if(result.form.notices.length)questions.append(p(t('Xem các điều khoản về dữ liệu trên đơn thật.','Review the privacy terms on the final form.')))
      loaded=true;next.disabled=false;showProgress()
     }catch{
      questions.replaceChildren(p(t('Chưa tải được câu hỏi. Nội dung đã nhập vẫn ở đây.','Could not load the questions. Your edits are still here.')),btn(t('Thử lại','Retry'),loadQuestions,'reset68'))
     }
    }
    form.addEventListener('input',()=>{remember();showProgress()})
    form.addEventListener('change',()=>{remember();showProgress()})
    const explain=e('div',t('Bạn có thể dừng tại đây. Bản nháp được giữ trong trang đang mở. Khi chuyển, bạn có 20 giây để kiểm tra đơn thật và có thể thêm thời gian.','Take your time here. Your draft stays on this page. After transfer, you have 20 seconds to review the form and can extend the session.'),'explain74')
    form.append(questions,summary,explain)
    const revert=reset.onclick
    reset.onclick=()=>{revert();for(const fn of restore.values())fn();drafts74.delete(draftKey);showProgress()}
    loadQuestions()

    action.append(reset,next)
    form.append(state,action)
    inside.className='prepare68'
    inside.replaceChildren(form)
    dialog.scrollTop=0
    heading.tabIndex=-1
    heading.focus({preventScroll:true})
    next.onclick=async()=>{
     if(!loaded||locked||closed||delivered)return
     for(const [k,n] of Object.entries(controls)){
      n.value=n.value.trim()
      n.setCustomValidity(k==='phone'&&n.value&&(!/^\+?[\d ()\-.]+$/.test(n.value)||!/\d/.test(n.value))?t('Kiểm tra số điện thoại.','Check your phone number.'):'')
      if(!n.reportValidity())return
     }
     if(cvBody&&body68.trim()&&!cvBody.value.trim()){panel.open=true;cvBody.value='';cvBody.reportValidity();return}
     const edits={}
     for(const [k,v] of Object.entries(readContact()))if(v!==original[k])edits[k]=v
     if(cvBody&&cvBody.value.trim()!==body68.trim())edits.cv=lines68([header68(),cvBody.value.trim()])
     remember()
     const answers=Object.fromEntries(records.map(r=>[r.q.key,r.read()]).filter(([k,v])=>v.length||k==='location'))
     const payload={...base,action:'review',edits,answers,schema,width:Math.min(1080,Math.max(320,Math.floor(inside.clientWidth-24)))}
     if(new TextEncoder().encode(JSON.stringify(payload)).length>32000){
      state.textContent=t('Câu trả lời quá dài. Vui lòng rút gọn trước khi chuyển.','Your answers are too long. Shorten them before continuing.');return
     }
     locked=true
     const lock=on=>{
      for(const field of form.querySelectorAll('input,textarea,button,select'))field.disabled=on
      next.textContent=on?t('Đang đối chiếu…','Checking…'):t('Tiếp tục','Continue')
     }
     lock(true);state.textContent=''
     let end
     const stage=e('div','','stage58')
     const viewer=e('iframe')
     viewer.setAttribute('sandbox','allow-scripts allow-same-origin')
     viewer.referrerPolicy='no-referrer'
     viewer.title=t('Đơn ứng tuyển · ','Application · ')+company
     viewer.setAttribute('allow',"camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; clipboard-read 'none'; clipboard-write 'none'")
     

     const openView=href=>{
      if(!dialog.open||document.hidden||closed)return
      const u=new URL(href)
      if(u.username||u.password||u.origin!=='https://live.browser.run'||u.pathname!=='/ui/view'||u.searchParams.get('mode')!=='tab'||!u.searchParams.get('wss'))throw Error('view')
      if(stage.isConnected){
       if(viewer.src!==u.href)throw Error('view')
       return
      }
      stage.inert=true;stage.classList.add('pending76')
      stage.setAttribute('aria-hidden','true')
      viewer.src=u.href;stage.append(viewer);inside.append(stage)
     }
     const discard=()=>stage.remove()
     dialog.addEventListener('close',discard,{once:true})
     try{
      // Only a validated, explicit Continue needs a remote session.
      if(!dialog.open||document.hidden)return
      const result=await api('cloud53',payload,openView)
      if(!result?.session)throw Error('unavailable')
      const l={session:result.session}
      if(closed||!dialog.open||document.hidden){release(l);return}
      lease=l
      if(!result.verified||!(result.reviewMs>0))throw Error('draft_mismatch')
      let finished=false,timer54,hide
      end=()=>{
       if(finished)return
       finished=true;clearInterval(timer54)
       if(hide)document.removeEventListener('visibilitychange',hide)
       dialog.removeEventListener('close',end)
       window.removeEventListener('pagehide',end)
       release(l)
      }
      const view=new URL(result.view)
      if(!result.total||view.origin!=='https://live.browser.run'||view.pathname!=='/ui/view'||view.searchParams.get('mode')!=='tab'||!view.searchParams.get('wss'))throw Error('view')
      openView(view.href)
      delivered=true
      window.removeEventListener('pagehide',cancel)
      dialog.addEventListener('close',end,{once:true})
      window.addEventListener('pagehide',end,{once:true})
     const hint=e('small',t('Đã điền '+result.total+' mục','Filled '+result.total+' fields')+(result.cv?t(' · Đã thêm CV',' · Résumé included'):t(' · Chưa thêm CV',' · No résumé')))
     if(Object.keys(edits).length)hint.textContent+=t(' · Đã đối chiếu bản sửa',' · Edits verified')
     hint.role='status'
     const toolbar=e('div','','auto45 handoff53 bar58')
     const showBar=e('input')
     showBar.type='checkbox'
     const setting=e('label','','barOption58')
     setting.append(showBar,document.createTextNode(t('Hiện thanh điều hướng','Show navigation bar')))
     showBar.onchange=()=>stage.classList.toggle('full58',showBar.checked)
     policy.append(setting)
     details.open=false
     toolbar.append(hint)
     inside.className='loaded39 live58'
     for(const child of [...inside.childNodes])if(child!==stage)child.remove()
     inside.prepend(toolbar)
     stage.inert=false;stage.classList.remove('pending76');stage.removeAttribute('aria-hidden')
     dialog.scrollTop=0

const clock=e('strong')
     const more=e('button',t('Thêm thời gian','More time'),'more74')
     const back=e('button',t('Về bản nháp','Back to draft'),'back74')
     more.type=back.type='button'
     if(result.missing?.length){
      const labels=result.missing.map(k=>records.find(r=>r.q.key===k)?.q.label||k)
      hint.textContent+=t(' · Cần kiểm tra: ',' · Check: ')+labels.join(', ')
     }
     toolbar.append(clock,more,back)
     let until=Date.now()+Math.min(20000,result.reviewMs-1000),extending=false
     function retreat(){
      if(finished)return
      end()
      viewer.remove()
      setting.remove()
      if(!dialog.open)return
      delivered=false;lease=null
      window.addEventListener('pagehide',cancel)
      inside.className='prepare68'
      inside.replaceChildren(form)
      lock(false)
      state.textContent=t('Đã đóng đơn thật. Bản nháp bên dưới vẫn còn. Nếu đã nộp, hãy kiểm tra xác nhận trước khi mở lại.','Live form closed. Your draft is here. If you submitted, check for a confirmation before reopening.')
      form.prepend(state)
      dialog.scrollTop=0
     }
     back.onclick=retreat
     hide=()=>{if(document.hidden)retreat()}
     document.addEventListener('visibilitychange',hide)
     function tick(){
      const left=until-Date.now()
      if(left<=0){retreat();return}
      clock.textContent=Math.ceil(left/1000)+'s'
      clock.classList.toggle('urgent74',left<=7000)
      more.disabled=extending||left>13000
     }
     more.onclick=async()=>{
      if(extending||finished||more.disabled)return
      extending=true;tick()
      try{
       const response=await api('cloud53',{action:'extend',session:l.session})
       if(response.reviewMs>1000&&!finished)until=Date.now()+Math.min(20000,response.reviewMs-1000)
      }catch{hint.textContent=t('Không thể gia hạn. Hãy trở về bản nháp.','Unable to extend. Return to your draft.')}
      finally{extending=false;if(!finished)tick()}
     }
     timer54=setInterval(tick,250);tick()

     }catch(err){
      if(end)end();else release(lease)
      lease=null
      if(!closed)state.textContent=message(err)
     }finally{
      dialog.removeEventListener('close',discard)
      if(!delivered)discard()
      locked=false
      if(!delivered&&!closed)lock(false)
     }
    }
   },'vvstart')
   go.setAttribute('aria-describedby',policy.id)
   go.title=t('Kiểm tra thông tin ứng tuyển','Review application details')
   wrap.append(go,state)
   inside.append(wrap,info)
  }
  const external=()=>cloudProfile().catch(()=>{note.textContent=t('Không đọc được hồ sơ. Hãy tải lại trang để thử lại.','Unable to check your profile. Please reload and retry.')})

  const receipt=state=>{
   const message=state==='accepted'?t('Đã tiếp nhận đơn ứng tuyển.','Your application was received.'):state==='rejected'?t('Đơn chưa được chấp nhận. Kiểm tra lại thông tin trước khi thử lại.','This application was not accepted. Check the details before trying again.'):t('Chưa có xác nhận. Kiểm tra email trước khi nộp lại. VieVot không tự gửi lại.','No confirmation yet. Check your email. VieVot will not resubmit automatically.')
   inside.replaceChildren(p(message))
  }
  async function prepare(){
   const id=String(j.id)
   note.textContent=t('Đang chuẩn bị hồ sơ…','Preparing your application…')
   inside.append(note)
   let spec
   try{spec=await api('bridge48',{id,step:'prepare'})}catch(ex){
    note.textContent=''
    if(ex.message==='profile48'){
     inside.append(p(t('Lưu CV tự tạo hoặc tệp PDF, Word trước khi ứng tuyển.','Save a generated résumé or a PDF or Word file first.')),change);return
    }
    if(ex.message!=='external')throw ex
    external();return
   }
   if(spec.state){receipt(spec.state);return}
   const data=await read()
   if(!dialog.open)return
   if(!data.profile||data.rev!==spec.profileRev){note.textContent=t('Hồ sơ vừa đổi. Mở lại tin.','Profile changed. Reopen the job.');return}
   const x=data.profile,form=e('form','','direct48'),inputs=new Map()
   const defaults={first_name:x.given,last_name:x.family,email:x.email,phone:x.phone}
   form.append(attachment48(data),change,p(t('Thông tin từ hồ sơ đã được điền. Dấu * là câu bắt buộc.','Saved details filled in. * Required.')))
   for(const q of spec.schema){
    const l=e('label',q.label+(q.required?' *':''))
    const input=e(q.options?'select':q.type==='textarea'?'textarea':'input')
    input.required=q.required
    if(q.description)l.append(e('small',q.description))
    if(q.options){
     input.multiple=q.type==='multiple'
     if(!input.multiple)input.add(new Option(t('Chọn câu trả lời','Choose an answer'),''))
     for(const o of q.options)input.add(new Option(o.text,o.value))
    }else{
     input.maxLength=q.type==='textarea'?4000:500
     if(q.key==='email')input.type='email'
     if(q.key==='phone')input.type='tel'
     const k=q.label.toLowerCase().replace(/\*/g,'').trim()
     const value=defaults[q.key]||(/^linkedin( profile)?( url)?$/.test(k)?x.linkedin:/^(link to (your )?(online )?)?(website\/)?portfolio( link| url)?$/.test(k)?x.portfolio:'')
     input.value=value||''
    }
    l.append(input);form.append(l);inputs.set(q.key,input)
   }
   note.textContent=''
   const go=e('button',t('Gửi đơn và CV','Submit application and résumé'),'vvstart')
   go.type='submit'
   form.append(p(t('Khi bấm gửi, bạn chuyển câu trả lời và CV qua Greenhouse cho ','Submitting shares your answers and résumé through Greenhouse with ')+j.company.trim()+'.'),go,note)
   form.onsubmit=async ev=>{
    ev.preventDefault()
    if(go.disabled)return
    const answers={}
    for(const [key,f] of inputs)answers[key]=f.multiple?Array.from(f.selectedOptions,o=>o.value):f.value
    const payload={id,step:'send',confirm:true,answers,rev:spec.rev,lang:t('vi','en')}
    if(new TextEncoder().encode(JSON.stringify(payload)).length>16000){note.textContent=t('Câu trả lời quá dài.','Answers exceed the size limit.');return}
    go.disabled=true;note.textContent=t('Đang gửi…','Submitting…')
    try{const result=await api('bridge48',payload);receipt(result.state)}
    catch(ex){note.textContent=ex.message==='changed'?t('Thông tin đã đổi. Mở lại tin trước khi gửi.','Details changed. Reopen this job.'):t('Chưa xác nhận được kết quả. Mở lại tin để kiểm tra.','Could not confirm receipt. Reopen to check status.')}
   }
   inside.append(form)
  }
  if(j.connected48)prepare().catch(()=>{note.textContent=t('Tải lại để kiểm tra hồ sơ.','Reload to check the application.')})
  else external()
 }
async function native(card,x){
  const section=e('div','','native44')
  card.append(section)
  const head=h(t('Ứng tuyển bằng hồ sơ VieVot','Apply with your VieVot profile'))
  const note=status(),change=settings()
  change.target='_blank';change.rel='noopener noreferrer'
  section.append(head,note)
  let dirty=false,sending=false,loading=false,rev=null,current=null
  const retry=btn(t('Tải lại hồ sơ','Reload profile'),async()=>{
   if(!dirty||confirm(t('Nạp lại bản đã lưu và bỏ chỉnh sửa của riêng đơn này?','Replace your edits with your saved profile?')))await refresh(true)
  })
  async function refresh(force=false){
   if(sending||loading||document.hidden&&!force)return
   loading=true
   if(current)current.querySelector('.vvstart').disabled=true
   try{
    const data=await read()
    if(!data.profile?.mode||data.profile.mode==='file'&&!data.file){
     section.replaceChildren();setup49(section,'item',x.id,data);current=null;rev=null;return
    }
    if(!section.contains(note))section.replaceChildren(head,note)
    if(sending||(!force&&rev===data.rev))return
    if(dirty&&!force){note.textContent=t('Hồ sơ đã thay đổi. Tải lại để dùng bản mới.','Your profile has changed. Reload to use the latest version.');return}
    const z=data.profile||{},who=name(z)||me.name
    const attached=z.mode==='file'&&data.file
    const body=lines(who,z.role,z.skills??me.skills,z.city,z.email,z.phone,z.portfolio,z.linkedin,(!z.mode||z.mode==='link')&&z.resume,z.letter??me.about,z.experience,z.education)
    const f=form([['body',t('Nội dung đơn','Application text'),'area',6500,body]],t('Ứng tuyển ngay','Apply now'),async d=>{
     if(sending||loading)return
     sending=true
     try{await api('apply',{body:d.body,target:x.id,...(z.mode?{rev:data.rev,lang:t('vi','en'),confirm:true}:{}),...(attached?{doc:attached.doc}:{})});location.href='/desk/'}
     catch(ex){sending=false;if(ex.message==='changed'){note.textContent=t('Hồ sơ đã đổi. Tải lại trước khi gửi.','Your profile changed. Reload before sending.');return}if(ex.message==='duplicate'){section.replaceChildren(h(t('Đã ứng tuyển','Already applied')),a(t('Xem đơn đã gửi','View application'),'/desk/'));window.removeEventListener('focus',onfocus);return}throw ex}
    })
    const text=f.querySelector('textarea');text.rows=12
    text.oninput=()=>{dirty=true;note.textContent=t('Chỉ sửa đơn này. Hồ sơ gốc được giữ nguyên.','Editing only this application. Your profile stays unchanged.')}
    const copy=e('div',body,'snapshot45')
    const edit=btn(t('Sửa riêng đơn này','Edit this application'),()=>{
     copy.hidden=true;text.parentElement.hidden=false;edit.hidden=true;text.focus()
    })
    text.parentElement.hidden=true
    const submit=f.querySelector('button')
    submit.type='submit'
    f.insertBefore(copy,submit)
    if(z.mode==='file'||z.mode==='auto'){
     f.insertBefore(attachment48(data),submit)
     f.insertBefore(p(t('Chỉnh sửa nội dung đơn không làm thay đổi tệp CV.','Editing the application text does not change your attachment.')),submit)
     submit.textContent=t('Ứng tuyển kèm CV','Apply with résumé')
    }
    f.insertBefore(row(edit,change,retry),submit)
    section.replaceChildren(head,p(t('Gửi bản dưới đây kèm tài khoản VieVot cho @','Share the preview below and your VieVot account with @')+x.handle+'.'),note,f)
    rev=data.rev;current=f;dirty=false
    note.textContent=data.profile?t('Đã điền từ hồ sơ của bạn.','Filled from your profile.'):t('Đã dùng hồ sơ công khai. Bạn có thể bổ sung thông tin liên hệ trong Hồ sơ ứng tuyển.','Using your public details. Add contact details in Application profile.')
   }catch{
    if(!current)section.replaceChildren(head,note,retry)
    note.textContent=t('Không tải được hồ sơ. Hãy thử lại.','Could not load your profile. Retry.')
   }finally{loading=false;if(current&&!sending)current.querySelector('.vvstart').disabled=false}
  }
  function onfocus(){if(section.isConnected)refresh();else window.removeEventListener('focus',onfocus)}
  window.addEventListener('focus',onfocus)
  await refresh(true)
 }

 return {editor,shortcut,employer,native,fileButton,auth49,afterLogin49,back49,resume49,require49,read}
}

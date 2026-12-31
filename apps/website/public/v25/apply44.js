'use strict';
window.application44=function({api,t,me,e,a,p,h,btn,box,row,form}){
 const endpoint='application44',edit='/profile/?application=1'
 const title=t('Hồ sơ ứng tuyển','Application profile')
 const settings=()=>a(title+' ↗',edit,'edit44')
 const read=()=>api(endpoint)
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
  save.type='submit'
  const actions=row(save),next=a(t('Tìm việc →','Browse jobs →'),'/jobs/')
  const remove=btn(t('Xóa hồ sơ ứng tuyển','Delete application profile'),async()=>{
   if(!rev||save.disabled||!confirm(t('Xóa hồ sơ ứng tuyển và tệp CV? Nội dung đơn đã gửi vẫn được giữ.','Delete your application profile and file? Submitted text will remain.')))return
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
  help.append(p(t('Với biểu mẫu Greenhouse, VieVot Apply chỉ hoạt động trên trình duyệt đã cài tiện ích. Nếu chưa có tiện ích, hãy chạm ô tên hoặc email để chọn thông tin đã lưu trong trình duyệt. Khả năng điền tùy thiết bị và biểu mẫu.','For Greenhouse, VieVot Apply works in browsers with the helper installed. Otherwise, tap a name or email field and choose a browser autofill suggestion. Support varies by device and form.')))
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
 async function buildAttachment(data){
  if(data.profile.mode==='file'&&data.file){
   const file=await api('resume46?doc='+encodeURIComponent(data.file.doc))
   if(file.ext!==data.file.ext||atob(file.payload).length!==data.file.bytes)throw Error('changed')
   return {ext:file.ext,payload:file.payload}
  }
  if(data.profile.mode==='auto'){
   const bytes=resumeWord(data.profile)
   return {ext:'docx',payload:btoa(String.fromCharCode(...bytes))}
  }
  return null
 }

 function employer(inside,dialog,j,launch,note,open){
  const edit=settings();edit.target='_blank';edit.rel='noopener noreferrer'
  let available=false,choice=null,canAttach=false
  const attachmentBox=e('div','','attach47')
  let attachChoice,reviewedRev,allowFile=true
  const omitted=new Set()
  function selectedCV(profile){
   const x={...profile}
   for(const k of omitted)x[k]=''
   return x
  }
  function updateLaunch(){
   launch.textContent=attachChoice?.checked?t('Mở đơn và đính kèm CV','Open and attach résumé'):t('Mở và tự điền hồ sơ','Open and autofill')
  }
  const tip=p(''),actions=row(launch,edit)
  const normal=t('Mở đơn của nhà tuyển dụng','Open employer form')
  const chooser=e('details','','info45')
  chooser.append(e('summary',t('Thông tin sẽ điền','Details to fill')))
  let seq=0
  const detect=ev=>{available=true;canAttach=ev.detail==='attachment47'}
  window.addEventListener('vv45-here',detect,{once:true})
  window.dispatchEvent(new Event('vv45-check'))
  window.removeEventListener('vv45-here',detect)
  async function sync(){
   const k=++seq
   if(!inside.contains(launch)||launch.disabled)return
   let data
   try{data=await read()}catch{}
   if(seq!==k||!inside.contains(launch)||launch.disabled)return
   choice=data?.profile&&available?data:null
   chooser.hidden=!choice
   attachmentBox.replaceChildren();attachmentBox.hidden=true;attachChoice=null
   if(data?.rev!==reviewedRev){omitted.clear();allowFile=true;reviewedRev=data?.rev}
   if(!choice){
    launch.textContent=normal;delete launch.dataset.fill45
    tip.textContent=!data?.profile?t('Lưu hồ sơ ứng tuyển một lần để dùng lại.','Save an application profile to reuse it.'):t('Greenhouse nhận đơn này. Trình duyệt này chưa có VieVot Apply 0.2. Bạn cần chọn tệp CV trong đơn.','Greenhouse handles this application. VieVot Apply 0.2 is not connected. Select the résumé file in the form.')
    return
   }
   launch.dataset.fill45=String(j.id)
   const auto=data.profile.mode==='auto',uploaded=data.profile.mode==='file'&&data.file
   if(canAttach&&(auto||uploaded)){
    const toggle=e('input');toggle.type='checkbox';toggle.checked=allowFile;toggle.dataset.cv47='1'
    attachChoice=toggle
    toggle.onchange=()=>{allowFile=toggle.checked;updateLaunch()}
    const l=e('label')
    l.append(toggle,e('strong',auto?t('Đính kèm CV tạo từ hồ sơ · DOCX','Attach résumé from my profile · DOCX'):t('Đính kèm CV đã lưu · ','Attach saved résumé · ')+uploaded.ext.toUpperCase()))
    const desc=e('small',t('Khi mở đơn, Greenhouse có thể nhận tệp ngay. Bạn vẫn tự quyết định gửi đơn.','Greenhouse may receive your file when the form opens. You decide when to submit.'))
    if(uploaded)desc.textContent+=t(' Tệp đã lưu được gửi nguyên vẹn.',' Your saved file is shared unchanged.')
    attachmentBox.append(l,desc)
    if(auto){
     const preview=e('details')
     preview.append(e('summary',t('Xem nội dung tệp','Review file contents')),buildCV(selectedCV(data.profile)))
     attachmentBox.append(preview)
    }
    attachmentBox.hidden=false
   }else if(auto||uploaded){
    attachmentBox.hidden=false
    attachmentBox.append(e('small',t('Cần VieVot Apply 0.2 để đính kèm tệp tự động.','Update to VieVot Apply 0.2 to attach a file automatically.')))
   }else if(data.profile.mode==='link'){
    attachmentBox.hidden=false
    attachmentBox.append(e('small',t('CV dạng liên kết chỉ điền vào ô đường dẫn. Chọn CV tự tạo hoặc tệp đã lưu để đính kèm.','Links fill URL fields only. Choose a generated or uploaded résumé to attach a file.')))
   }
   updateLaunch()
   tip.textContent=t('Khi bấm, bạn chia sẻ các thông tin bên dưới với biểu mẫu của ','This shares the details below with the application form for ')+j.company.trim()+t('. Bạn kiểm tra và tự bấm gửi.','. Review and submit it yourself.')
   chooser.replaceChildren(e('summary',t('Thông tin sẽ điền','Details to fill')))
   for(const [key,label] of fields){
    if(key==='resume'&&data.profile.mode&&data.profile.mode!=='link')continue
    const value=data.profile[key]
    if(!['given','family','email','phone','portfolio','linkedin','resume'].includes(key)||!value)continue
    const toggle=e('input');toggle.type='checkbox';toggle.checked=!omitted.has(key);toggle.value=key
    toggle.onchange=()=>{
     if(toggle.checked)omitted.delete(key);else omitted.add(key)
     attachmentBox.querySelector('.paper46')?.replaceWith(buildCV(selectedCV(data.profile)))
    }
    const l=e('label');l.append(toggle,document.createTextNode(label+' · '+value));chooser.append(l)
    if(key==='email')toggle.disabled=true
   }
  }
  const start=async(target,frame,hint)=>{
   const v=choice
   let current=null
   const bar=e('div','','auto45')
   if(v){
    const fresh=await read().catch(()=>null)
    if(!fresh){note.textContent=t('Không đọc được hồ sơ. Thử lại.','Could not load your profile. Try again.');return}
    current=fresh
    if(!dialog.open)return
    if(fresh.rev!==v.rev){
     note.textContent=t('Hồ sơ vừa thay đổi. Vui lòng kiểm tra lại.','Your profile just changed. Review the latest details.')
     setTimeout(sync,0);return
    }
    const payload={}
    for(const input of chooser.querySelectorAll('input:checked'))payload[input.value]=v.profile[input.value]
    let attachment=null,result=''
    if(attachChoice?.checked){
     try{attachment=await buildAttachment({...fresh,profile:selectedCV(fresh.profile)});if(!attachment)throw Error('file')}
     catch{note.textContent=t('Chưa lấy được CV. Thử lại hoặc bỏ chọn đính kèm.','Could not retrieve your résumé. Retry or uncheck the attachment.');return}
     if(!dialog.open||!inside.contains(launch))return
     if(!attachChoice.checked)attachment=null
    }
    const id=String(j.id)
    const label=status()
    label.textContent=t('Đang tự điền…','Filling details…')
    const timeout=setTimeout(()=>label.textContent=t('Chưa xác nhận được kết quả điền. Kiểm tra đơn trước khi gửi.','Could not confirm autofill. Check the form before submitting.'),22000)
    dialog.addEventListener('vv47-attached',ev=>{result=ev.detail},{once:true})
    dialog.addEventListener('vv45-done',ev=>{
     clearTimeout(timeout)
     label.textContent=ev.detail?t('Đã điền '+ev.detail+' trường. Kiểm tra trước khi gửi.','Filled '+ev.detail+' fields. Review before submitting.'):t('Không có trường trống phù hợp.','No matching empty fields.')
     if(attachment){
      const msg=result==='shown'?t('Đã đính kèm CV','Résumé attached'):t('Chưa xác nhận được tệp. Kiểm tra ô CV.','File not confirmed. Check the résumé field.')
      label.textContent=msg+' · '+label.textContent
     }
    },{once:true})
    dialog.addEventListener('close',()=>clearTimeout(timeout),{once:true})
    bar.append(label)
    window.dispatchEvent(new CustomEvent('vv45-start',{detail:{id,url:target.url,fields:payload,attachment}}))
   }else bar.append(e('small',t('Greenhouse · Chọn ô tên để xem gợi ý của trình duyệt.','Greenhouse · Select a name field for browser suggestions.')))
   const file=btn(t('Tải CV .txt','Download résumé .txt'),async()=>{
    const x=(await read()).profile
    if(x)download(x);else file.textContent=t('Chưa có CV','No saved résumé')
   })
   if(!dialog.open)return
   if(!v)current=await read().catch(()=>null)
   if(!dialog.open)return
   if(current?.file&&current?.profile?.mode==='file')bar.append(fileButton({...current.file,mine:true}))
   else if(current?.profile?.mode==='auto')bar.append(btn(t('Tải CV Word','Download Word résumé'),()=>wordDownload(current.profile)))
   bar.append(file,edit)
   inside.replaceChildren(bar,frame);inside.className='loaded39'
   window.removeEventListener('focus',sync)
  }
  chooser.hidden=true
  launch.textContent=normal
  inside.append(tip,attachmentBox,chooser,actions,note)
  window.addEventListener('focus',sync)
  dialog.addEventListener('close',()=>window.removeEventListener('focus',sync),{once:true})
  sync()
  return start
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
    if(sending||(!force&&rev===data.rev))return
    if(dirty&&!force){note.textContent=t('Hồ sơ đã thay đổi. Tải lại để dùng bản mới.','Your profile has changed. Reload to use the latest version.');return}
    const z=data.profile||{},who=name(z)||me.name
    const attached=z.mode==='file'&&data.file
    const body=lines(who,z.role,z.skills??me.skills,z.city,z.email,z.phone,z.portfolio,z.linkedin,(!z.mode||z.mode==='link')&&z.resume,z.letter??me.about,z.experience,z.education)
    const f=form([['body',t('Nội dung đơn','Application text'),'area',6500,body]],t('Ứng tuyển ngay','Apply now'),async d=>{
     if(sending||loading)return
     sending=true
     try{await api('apply',{body:d.body,target:x.id,...(attached?{doc:attached.doc}:{})});location.href='/desk/'}
     catch(ex){sending=false;if(ex.message==='duplicate'){section.replaceChildren(h(t('Đã ứng tuyển','Already applied')),a(t('Xem đơn đã gửi','View application'),'/desk/'));window.removeEventListener('focus',onfocus);return}throw ex}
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
    if(attached)f.insertBefore(row(p(t('Sẽ gửi kèm CV','Résumé attached')),fileButton({...attached,mine:true})),submit)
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

 return {editor,shortcut,employer,native,fileButton}
}

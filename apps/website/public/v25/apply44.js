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
 ['letter',t('Lời giới thiệu khi ứng tuyển','Application introduction'),650,'off','area'],
 ['experience',t('Kinh nghiệm và học vấn','Experience and education'),2600,'off','area']]
 const name=x=>t([x.family,x.given],[x.given,x.family]).filter(Boolean).join(' ')
 const lines=(...values)=>values.filter(Boolean).join('\n')
 const cv=x=>lines(name(x)||me.name,x.role,x.email,x.phone,x.city,x.portfolio,x.linkedin,me.skills,me.about,x.experience)
 const download=x=>{
  const link=a('','')
  link.href=URL.createObjectURL(new Blob([cv(x)],{type:'text/plain;charset=utf-8'}))
  link.download='CV-'+me.handle+'.txt'
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 async function editor(M){
  M.append(a(t('← Hồ sơ cá nhân','← Personal profile'),'/profile/'))
  const initial=await read()
  let rev=initial.rev
  const card=box(h(title),p(t('Riêng tư · Dùng lại khi ứng tuyển trên mọi thiết bị. Chỉ bạn xem được bản đã lưu.','Private · Reuse across devices. Only you can view this saved profile.')))
  card.classList.add('profile44')
  const grid=e('form','','grid44')
  const split=me.name.trim().split(/\s+/)
  const defaults={given:split.length>1?t(split.slice(1).join(' '),split.slice(0,-1).join(' ')):me.name,family:split.length>1?t(split[0],split.at(-1)):'',letter:me.about.slice(0,650)}
  const inputs={}
  for(const [key,label,n,auto,kind] of fields){
   const required=['given','email'].includes(key)
   const l=e('label',label+(required?' *':''))
   if(kind==='area'||key==='resume')l.className='wide44'
   const f=e(kind==='area'?'textarea':'input');inputs[key]=f
   f.name=key;f.maxLength=n;f.required=required;f.autocomplete=auto
   if(kind==='area')f.rows=key==='experience'?6:4
   else f.type=kind||'text'
   if(kind==='url'){f.placeholder='https://';f.pattern='https://.+'}
   if(key==='phone'){f.placeholder='+84 …';f.pattern='[+0-9. \\(\\)\\-]{5,35}'}
   f.value=initial.profile?.[key]??defaults[key]??''
   l.append(f)
   if(key==='experience'||key==='letter'){
    const count=e('small')
    const refresh=()=>{count.textContent=f.value.length+' / '+n}
    f.oninput=refresh;refresh();l.append(count)
   }
   grid.append(l)
  }
  const note=status(),save=e('button',t('Lưu hồ sơ ứng tuyển','Save application profile'),'vvstart')
  save.type='submit'
  const actions=row(save),next=a(t('Tìm việc →','Browse jobs →'),'/jobs/')
  const remove=btn(t('Xóa hồ sơ ứng tuyển','Delete application profile'),async()=>{
   if(!rev||save.disabled||!confirm(t('Xóa bản riêng đã lưu? Các đơn đã gửi vẫn được giữ.','Delete your private copy? Already sent applications will remain.')))return
   await commit(null)
  },'delete44')
  const file=btn(t('Tải CV .txt','Download résumé .txt'),()=>download(Object.fromEntries(new FormData(grid))))
  grid.autocomplete='on';actions.classList.add('wide44');actions.append(file,remove)
  const state=row(note,next);state.classList.add('wide44')
  function message(s){note.textContent=s;remove.hidden=!rev}
  message(rev?t('Đã có bản lưu','Saved profile available'):t('Kiểm tra họ tên trước khi lưu. Dấu * là trường bắt buộc.','Check name order before saving. * Required.'))
  async function commit(profile){
   if(save.disabled)return
   save.disabled=true
   for(const f of Object.values(inputs))f.readOnly=true
   try{
    const payload={rev,profile}
    if(new TextEncoder().encode(JSON.stringify(payload)).length>16000)throw Error('large')
    const r=await api(endpoint,payload);rev=r.rev
    if(!rev)for(const f of Object.values(inputs)){f.value='';f.oninput?.()}
    message(rev?t('Đã lưu riêng tư.','Saved privately.'):t('Đã xóa bản riêng.','Private profile deleted.'))
   }catch(ex){message(ex.message==='changed'?t('Hồ sơ đã thay đổi ở nơi khác. Tải lại trước khi sửa.','Profile changed elsewhere. Reload before editing.'):t('Chưa lưu được. Kiểm tra dữ liệu và độ dài hoặc thử lại.','Not saved. Check field values and lengths or retry.'))}
   finally{save.disabled=false;for(const f of Object.values(inputs))f.readOnly=false}
  }
  grid.oninput=()=>message(t('Có thay đổi chưa lưu','Unsaved changes'))
  grid.onsubmit=ev=>{ev.preventDefault();commit(Object.fromEntries(new FormData(grid)))}
  grid.append(actions,state)
  card.append(grid,p(t('CV .txt gồm họ tên, thông tin liên hệ, portfolio, LinkedIn, kỹ năng, giới thiệu cá nhân và kinh nghiệm. Không lưu giấy tờ tùy thân hoặc mật khẩu.','The .txt résumé includes your name, contact details, portfolio, LinkedIn, skills, bio and experience. Never save identity documents or passwords.')))
  const help=deviceHelp(async()=>{
   if(!grid.reportValidity())return null
   return Object.fromEntries(new FormData(grid))
  })
  card.append(help)
  M.append(card)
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
 function employer(inside,dialog,j,launch,note,open){
  const edit=settings();edit.target='_blank';edit.rel='noopener noreferrer'
  let available=false,choice=null
  const tip=p(''),actions=row(launch,edit)
  const normal=t('Mở đơn của nhà tuyển dụng','Open employer form')
  const chooser=e('details','','info45')
  chooser.append(e('summary',t('Thông tin sẽ điền','Details to fill')))
  let seq=0
  const detect=()=>{available=true}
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
   if(!choice){
    launch.textContent=normal;delete launch.dataset.fill45
    tip.textContent=!data?.profile?t('Lưu hồ sơ ứng tuyển một lần để dùng lại.','Save an application profile to reuse it.'):t('Greenhouse nhận đơn này. Trình duyệt hiện tại chưa kết nối VieVot Apply. Bạn có thể dùng Tự động điền của trình duyệt nếu được hỗ trợ.','Greenhouse handles this application. VieVot Apply is not connected in this browser. Browser autofill may be available.')
    return
   }
   launch.dataset.fill45=String(j.id)
   launch.textContent=t('Mở và tự điền hồ sơ','Open and autofill')
   tip.textContent=t('Khi bấm, bạn chia sẻ các thông tin bên dưới với biểu mẫu của ','This shares the details below with the application form for ')+j.company.trim()+t('. Bạn kiểm tra và tự bấm gửi.','. Review and submit it yourself.')
   chooser.replaceChildren(e('summary',t('Thông tin sẽ điền','Details to fill')))
   for(const [key,label] of fields){
    const value=data.profile[key]
    if(!['given','family','email','phone','portfolio','linkedin','resume'].includes(key)||!value)continue
    const toggle=e('input');toggle.type='checkbox';toggle.checked=true;toggle.value=key
    const l=e('label');l.append(toggle,document.createTextNode(label+' · '+value));chooser.append(l)
    if(key==='email')toggle.disabled=true
   }
  }
  const start=async(target,frame,hint)=>{
   const v=choice
   const bar=e('div','','auto45')
   if(v){
    const fresh=await read()
    if(!dialog.open)return
    if(fresh.rev!==v.rev){
     note.textContent=t('Hồ sơ vừa thay đổi. Vui lòng kiểm tra lại.','Your profile just changed. Review the latest details.')
     setTimeout(sync,0);return
    }
    const payload={}
    for(const input of chooser.querySelectorAll('input:checked'))payload[input.value]=v.profile[input.value]
    const id=String(j.id)
    const label=status()
    label.textContent=t('Đang tự điền…','Filling details…')
    const timeout=setTimeout(()=>label.textContent=t('Chưa xác nhận được kết quả điền. Kiểm tra đơn trước khi gửi.','Could not confirm autofill. Check the form before submitting.'),22000)
    dialog.addEventListener('vv45-done',ev=>{
     clearTimeout(timeout)
     label.textContent=ev.detail?t('Đã điền '+ev.detail+' trường. Kiểm tra trước khi gửi.','Filled '+ev.detail+' fields. Review before submitting.'):t('Không có trường trống phù hợp.','No matching empty fields.')
    },{once:true})
    dialog.addEventListener('close',()=>clearTimeout(timeout),{once:true})
    bar.append(label)
    window.dispatchEvent(new CustomEvent('vv45-start',{detail:{id,url:target.url,fields:payload}}))
   }else bar.append(e('small',t('Greenhouse · Chọn ô tên để xem gợi ý của trình duyệt.','Greenhouse · Select a name field for browser suggestions.')))
   const file=btn(t('Tải CV .txt','Download résumé .txt'),async()=>{
    const x=(await read()).profile
    if(x)download(x);else file.textContent=t('Chưa có CV','No saved résumé')
   })
   if(!dialog.open)return
   bar.append(file,edit)
   inside.replaceChildren(bar,frame);inside.className='loaded39'
   window.removeEventListener('focus',sync)
  }
  chooser.hidden=true
  launch.textContent=normal
  inside.append(tip,chooser,actions,note)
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
    const body=lines(who,z.role,me.skills,z.city,z.email,z.phone,z.portfolio,z.linkedin,z.resume,z.letter||me.about,z.experience)
    const f=form([['body',t('Nội dung đơn','Application text'),'area',5000,body]],t('Ứng tuyển ngay','Apply now'),async d=>{
     if(sending||loading)return
     sending=true
     try{await api('apply',{body:d.body,target:x.id});location.href='/desk'}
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

 return {editor,shortcut,employer,native}
}

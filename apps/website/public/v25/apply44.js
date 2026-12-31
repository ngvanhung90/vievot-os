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
  actions.classList.add('wide44');actions.append(file,remove)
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
  M.append(card)
 }
 function shortcut(M){
  const bar=row(settings(),e('small',t('Riêng tư · Lưu CV và thông tin liên hệ để dùng lại','Private · Save your résumé and contact details')))
  bar.classList.add('shortcut44');M.append(bar)
 }
 function tools(){
  const dock=e('div','','tools44'),note=status(),change=settings()
  change.target='_blank';change.rel='noopener noreferrer'
  const list=e('div','','chips44')
  const fallback=e('textarea','','manual44');fallback.readOnly=true;fallback.hidden=true
  fallback.setAttribute('aria-label',t('Nội dung để sao chép','Text to copy'))
  const reload=btn(t('Cập nhật','Refresh'),refresh)
  const bar=row(change,reload,note)
  dock.append(bar,list,fallback)
  async function copy(label,value){
   fallback.hidden=true;fallback.value=''
   try{
    await navigator.clipboard.writeText(value)
    note.textContent=t('Đã sao chép ','Copied ')+label+t(' · Dán vào ô tương ứng',' · Paste into its field')
   }catch{
    fallback.hidden=false;fallback.value=value;fallback.focus();fallback.select()
    note.textContent=t('Chọn Sao chép hoặc Ctrl+C, rồi dán.','Select Copy or press Ctrl+C, then paste.')
   }
  }
  function chip(label,value){
   if(!value)return
   const b=btn(label,()=>copy(label,value),'chip44')
   b.draggable=true
   b.ondragstart=ev=>{ev.dataTransfer.setData('text/plain',value);ev.dataTransfer.effectAllowed='copy'}
   list.append(b)
  }
  async function refresh(){
   list.replaceChildren();fallback.value='';fallback.hidden=true
   note.textContent=t('Đang tải…','Loading…')
   try{
    const {profile:x}=await read()
    if(!dock.isConnected)return
    if(x){
     for(const [key,label] of fields.slice(0,-2))chip(label,x[key])
     chip(t('Họ tên','Full name'),name(x))
     chip(t('Lời giới thiệu','Introduction'),x.letter)
     chip(t('Nội dung CV','Résumé text'),cv(x))
     list.append(btn(t('Tải CV .txt','Download .txt'),()=>download(x),'chip44'))
    }else chip(t('Họ tên','Full name'),me.name)
    chip(t('Kỹ năng','Skills'),me.skills)
    chip(t('Giới thiệu','Bio'),me.about)
    chip('VieVot','https://vievot.com/people/?slug='+encodeURIComponent(me.handle))
    note.textContent=x?t('Bấm để sao chép rồi dán, hoặc kéo vào ô.','Click to copy and paste, or drag to a field.'):t('Mở hồ sơ để bổ sung email, CV. Bấm để sao chép.','Add email and résumé in your profile. Click to copy.')
   }catch{note.textContent=t('Chưa tải được hồ sơ. Bấm Cập nhật.','Profile unavailable. Select Refresh.')}
  }
  queueMicrotask(refresh)
  return dock
 }
 async function native(card,x){
  const section=e('div','','native44')
  section.append(h(t('Ứng tuyển nhanh','Quick application')),p(t('Chỉ nội dung dưới đây sẽ được gửi cùng tài khoản VieVot tới @','Only the text below and your VieVot identity will be shared with @')+x.handle+'.'))
  const draft=form([['body',t('Xem lại và chỉnh sửa','Review and edit'),'area',1800]],t('Gửi hồ sơ cho @','Send to @')+x.handle,async d=>{
   await api('apply',{body:d.body,target:x.id});location.href='/desk'
  })
  const text=draft.querySelector('textarea');text.rows=10
  let data
  try{data=(await read()).profile}catch{section.append(p(t('Chưa tải được bản riêng. Bạn có thể tự điền.','Private profile unavailable. You can still type your proposal.')))}
  const z=data||{}
  const body=lines(z.letter||me.about,name(z)||me.name,z.role,me.skills,z.city,z.email,z.phone,z.portfolio,z.linkedin,z.resume)
  text.value=body
  const count=status()
  text.oninput=()=>{
   const over=text.value.length>1800
   count.textContent=text.value.length+' / 1800'+(over?t(' · Hãy rút gọn trước khi gửi',' · Shorten before sending'):'')
   text.setCustomValidity(over?'1800':'')
  }
  text.oninput()
  const link=settings();link.target='_blank';link.rel='noopener noreferrer'
  section.append(row(link,count),draft);card.append(section)
 }
 return {editor,shortcut,tools,native}
}

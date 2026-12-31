'use strict';
(async()=>{
const vi=localStorage.vievotLang==='vi',t=(a,b)=>vi?a:b,M=document.querySelector('#page'),path=window.vvPath,Q=new URLSearchParams(location.search)
const e=(tag,s='',c='')=>Object.assign(document.createElement(tag),{textContent:s,className:c})
const a=(s,href,c='')=>Object.assign(e('a',s,c),{href}),p=s=>e('p',s),h=s=>e('h2',s)
function group(tag,cls,...nodes){const g=e(tag,'',cls);g.append(...nodes.filter(Boolean));return g}
const box=(...ns)=>group('article','',...ns),row=(...ns)=>group('div','row22',...ns)
const err=e('p','','alert22');err.role='alert'
function fail(ex){err.textContent=({space:t('Không đủ dung lượng hoặc không thể gửi cho người nhận.','Not enough free space or recipient unavailable.'),incomplete:t('Tệp chưa hoàn tất. Vui lòng gửi lại.','Upload incomplete. Please retry.'),format:t('Kiểm tra định dạng hoặc dung lượng tệp.','Check file size and type.'),paused:t('Tính năng đang tạm dừng.','Temporarily paused.'),domain:t('Cần URL HTTPS hợp lệ, không kèm thông tin đăng nhập, tham số hoặc mã truy cập.','Use HTTPS without credentials, query or tokens.'),dns:t('Chưa thấy bản ghi TXT. Hãy thử lại sau khi DNS cập nhật.','TXT record not found. Retry after DNS propagation.'),billing:t('Đã đủ 100 nhà sáng tạo. Chưa mở thu phí.','All 100 founder places are taken. Billing remains off.'),one_slot:t('Bạn đã có gian hàng. Hãy chỉnh sửa tại Gian hàng & API.','You already have a listing. Edit it in Studio & API.'),changed:t('Dữ liệu đã thay đổi. Hãy tải lại trang.','Content changed. Reload the page.'),cookies:t('Cho phép cookie phân vùng để đăng nhập.','Allow partitioned cookies to sign in.'),expired:t('Phiên xác nhận đã hết hạn. Hãy tải lại trang.','Sign-in expired. Reload the page.'),NotAllowedError:t('Đã hủy hoặc hết thời gian. Hãy thử lại.','Cancelled or timed out. Try again.'),cannot_message:t('Hiện không thể gửi tin nhắn đến tài khoản này.','You cannot message this account right now.'),incorrect:t('Sai thông tin đăng nhập.','Incorrect credentials.'),profile:t('Cần hồ sơ công khai đầy đủ.','Complete and publish your profile.'),taken:t('Tên đã được dùng.','Username taken.'),rate:t('Vui lòng thử lại sau.','Try later.'),quota:t('Đã dự thi hoặc hết lượt tháng này.','Already entered or out of entries.'),duplicate:t('Đã ứng tuyển.','Already applied.')})[ex.message]||t('Kiểm tra dữ liệu và thử lại.','Check your input and try again.');err.scrollIntoView({block:'nearest'})}
function btn(s,fn,c=''){let b=e('button',s,c);b.type='button';b.onclick=async()=>{b.disabled=true;try{await fn()}catch(ex){fail(ex)}finally{b.disabled=false}};return b}
const api=window.vvApi
const me=await api('me');window.vievotShell(me)
document.querySelector('.vvfoot').append(a(t('Hợp tác','Partnerships'),'/partners'),a(t('Quyền riêng tư','Privacy'),'/privacy'),a(t('Góp ý','Feedback'),'/surveys'))
function title(s){document.title=s+' · VieVot';M.append(e('h1',s),err)}
function gate(profile=true){
 if(!me.handle){M.append(box(h(t('Tham gia VieVot','Join VieVot')),row(a(t('Đăng nhập','Sign in'),'/login','vvstart'),a(t('Tạo tài khoản','Create account'),'/register'))));return false}
 if(profile&&!me.completion.ready){M.append(a(t('Hoàn thành và công khai hồ sơ →','Complete and publish profile →'),'/profile','vvstart'));return false}return true
}
const date=n=>new Date(n).toLocaleString(vi?'vi':'en',{dateStyle:'medium',timeStyle:'short'})
function form(fields,s,fn){
 const f=e('form')
 for(const [key,label,type,n,value='',optional=false] of fields){
 const l=e('label',label),i=e(type==='area'?'textarea':'input');if(type!=='area')i.type=type
 i.name=key;i.required=!optional;if(n)i.maxLength=n
 if(type==='checkbox')i.checked=!!value;else i.value=value
 if(key==='handle'){i.pattern='[a-zA-Z0-9_]{3,28}';i.autocomplete='username'}
 if(type==='password'){i.minLength=12;i.autocomplete=path==='/register'?'new-password':'current-password'}
 l.append(i);f.append(l)
 }
 const b=e('button',s,'vvstart');f.append(b)
 f.onsubmit=async ev=>{ev.preventDefault();if(b.disabled)return;b.disabled=true;err.textContent='';try{await fn(Object.fromEntries(new FormData(f)))}catch(ex){fail(ex)}finally{b.disabled=false}}
 return f
}
const applications=window.application44?.({api,t,me,e,a,p,h,btn,box,row,form})
const names={post:t('Bài viết','Posts'),product:t('Sản phẩm','Products'),job:t('Việc làm','Jobs'),contest:t('Cuộc thi','Contests')}
const url=x=>({post:'/community?post=',product:'/products/?item=',contest:'/contests/?item=',job:'/jobs/?item='})[x.kind]+x.id
const contact=(u,s=t('Nhắn tin','Message'))=>a(s,'/messages?to='+u,'vvstart')
const author=x=>a('@'+x.handle,'/people/?slug='+x.handle)
const desc=x=>box(row(e('small',x.category),author(x)),a(x.title,url(x),'name22'),p(x.body.slice(0,220)),x.deadline?e('small',t('Hạn ','Closes ')+date(x.deadline)):e('small','♡ '+x.likes))
const grid=()=>{let x=e('div','','grid22');M.append(x);return x}
const empty=()=>p(t('Chưa có nội dung ở mục này.','No entries here yet.'))
const origin25='https://vievot-api.vieralab-com.workers.dev'
const productHub='/products/?keys=1',newProduct='/products/?new=1'
const cats={design:t('Thiết kế','Design'),tools:t('Công cụ','Tools'),ai:'AI',games:'Game',learn:t('Giáo dục','Education'),other:t('Khác','Other')}
const tags={team:t('Tìm cộng sự','Collaborating'),sale:t('Đang bán','For sale'),fund:t('Gọi vốn','Fundraising')}
const flags=x=>[x.demo?t('Có bản dùng thử','Live demo'):'',...(x.flags||'').split(',').map(k=>tags[k])].filter(Boolean).map(y=>e('span',y,'tag25'))
const size25=b=>b<1000000?Math.ceil(b/1000)+' KB':(b/1000000).toFixed(1)+' MB'
function cover25(x){
 const art=group('div','art25 c'+Object.keys(cats).indexOf(x.category))
 if(x.cover25)art.append(Object.assign(e('img'),{crossOrigin:'anonymous',src:origin25+'/api/art?id='+x.id,alt:x.title,loading:'lazy'}))
 else art.append(e('strong',x.title.slice(0,2).toUpperCase()))
 return art
}
// VV32 • Local instruments, sharing and partner forms
function share32(label,pathname){
 const link=new URL(pathname,location.origin).href
 const status=e('small');status.setAttribute('role','status')
 const b=btn(t('Chia sẻ','Share'),async()=>{
  try{if(navigator.share){await navigator.share({title:label,url:link});return}}catch(ex){if(ex.name==='AbortError')return}
  try{await navigator.clipboard.writeText(link);status.textContent=t('Đã sao chép liên kết','Link copied')}
  catch{const i=e('input');i.readOnly=true;i.value=link;i.ariaLabel=t('Liên kết','Link');status.replaceChildren(i);i.select()}
 },'chip25')
 return row(b,status)
}
const live32=x=>x.demo&&!x.paused&&(x.renew||x.until>Date.now())
let stopTrial32=null
function inline32(x){
 const slot=e('div','','inline32')
 const open=btn(t('Dùng thử tại đây','Try here'),async()=>{
  stopTrial32?.()
  const stop=()=>{slot.replaceChildren(open);slot.parentNode?.classList.remove('playing32');clearInterval(timer);if(stopTrial32===stop)stopTrial32=null}
  let timer,checking=false
  stopTrial32=stop
  const current=async()=>{
   const res=await api('feed?kind=product&item='+encodeURIComponent(x.id))
   const v=res.items[0]
   return !!(v&&v.rev===x.rev&&v.demo===x.demo&&live32(v))
  }
  const stale=()=>{if(stopTrial32===stop){stop();slot.replaceChildren(p(t('Bản dùng thử đã thay đổi. Vui lòng tải lại.','Demo changed. Please reload.')))}}
  try{if(!await current())return stale()}catch{return stale()}
  if(stopTrial32!==stop)return
  const live=trial(x.demo,x.title,()=>{if(me.handle&&!x.mine)api('slot-metric',{id:x.id,type:'opens'}).catch(()=>{})})
  slot.parentNode.classList.add('playing32')
  slot.replaceChildren(live)
  live.querySelector('button').click()
  live.addEventListener('click',()=>{if(!live.querySelector('iframe'))stop()})
  timer=setInterval(async()=>{
   if(document.hidden||checking)return
   checking=true
   try{if(!live32(x)||!await current())stale()}catch{stale()}finally{checking=false}
  },20000)
 },'vvstart')
 slot.append(open)
 return slot
}
window.addEventListener('pagehide',()=>stopTrial32?.())
function palette32(){
 const card=box(),area=e('div','','palette32'),large=e('strong','Aa'),ratio=e('span')
 const ink=e('input'),paper=e('input')
 ink.type=paper.type='color';ink.value='#712049';paper.value='#ffe4ce'
 const text=t('Màu chữ','Text'),bg=t('Màu nền','Background')
 ink.ariaLabel=text;paper.ariaLabel=bg
 function light(hex){
  const rgb=hex.slice(1).match(/../g).map(n=>parseInt(n,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
  return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722
 }
 function update(){
  const l=[light(ink.value),light(paper.value)]
  const n=(Math.max(...l)+.05)/(Math.min(...l)+.05)
  area.style.color=ink.value;area.style.backgroundColor=paper.value
  ratio.textContent=(Math.floor(n*100)/100).toFixed(2)+':1'
  result.textContent=ink.value+' / '+paper.value+' · '+(n>=4.5?t('Đạt AA cho chữ thường','AA for normal text'):t('Chưa đạt AA cho chữ thường','Below AA for normal text'))
 }
 const result=e('small');result.setAttribute('role','status')
 area.append(large,ratio)
 const swap=btn(t('Đổi chỗ','Swap'),()=>{const temp=ink.value;ink.value=paper.value;paper.value=temp;update()},'chip25')
 ink.oninput=paper.oninput=update
 const name=t('Độ tương phản màu','Contrast checker')
 card.id='contrast'
 card.append(area,row(e('small','VieVot Studio'),share32(name,'/products/?tool=contrast')),h(name),row(group('label','ink32',e('span',text),ink),group('label','ink32',e('span',bg),paper),swap),result)
 update()
 return card
}
// Empty until an organization authorizes its own form for a specific feed.
// No form ID or domain can be supplied by a query, post or ordinary member.
const partners32=[]
function approved32(x){
 if(!['job','contest'].includes(x.kind)||!(/^[a-f0-9]{32}$/.test(x.id))||!(/^[a-f0-9]{32}$/.test(x.uid)))return
 return partners32.find(v=>v.owner===x.uid&&v.kind===x.kind&&v.category===x.category&&
    v.approvedUntil>Date.now()&&v.approvedUntil>=x.deadline&&/^[a-zA-Z0-9]{4,32}$/.test(v.form)&&v.name)
}
function partner32(x,v){
 const mount=e('div','','intake32')
 const copy=p(t('Biểu mẫu do '+v.name+' quản lý qua Tally. Khi mở, Tally nhận địa chỉ mạng và mã tin. Chỉ gửi nội dung bạn đồng ý chia sẻ. Không cung cấp mật khẩu hoặc thanh toán.',
 'Form managed by '+v.name+' through Tally. Opening it shares your network address and listing ID with Tally. Only submit information you agree to share. Never enter passwords or payment details.'))
 const start=btn(t('Mở biểu mẫu tại đây','Open form here'),async()=>{
  const check=async()=>{
   const j=await api('feed?kind='+x.kind+'&item='+x.id)
   const row=j.items[0]
   return row&&row.id===x.id&&row.deadline===x.deadline&&row.deadline>Date.now()&&approved32(row)===v
  }
  if(!await check()){mount.replaceChildren(p(t('Đã ngừng tiếp nhận','No longer accepting submissions')));return}
  const f=e('iframe');f.sandbox='allow-scripts allow-forms';f.title=v.name;f.referrerPolicy='no-referrer'
  f.allow="camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; clipboard-read 'none'; clipboard-write 'none'"
  f.src='https://tally.so/embed/'+v.form+'?opportunity='+x.id
  const close=()=>{clearInterval(timer);mount.replaceChildren(copy,start)}
  const timer=setInterval(()=>{if(Date.now()>=x.deadline)close()},1000)
  window.addEventListener('pagehide',close,{once:true})
  mount.replaceChildren(row(e('strong',v.name+' · Tally'),btn(t('Đóng','Close'),close)),f,p(t('Kiểm tra xác nhận trong biểu mẫu. Chỉ mở biểu mẫu chưa tính là đã nộp.','Check the form for confirmation. Opening the form does not count as submission.')))
 },'vvstart')
 mount.append(copy,start)
 return mount
}
function choices32(kind){
 const filters=kind==='job'?[['App','App'],['Web','Web'],['Thiết kế','Design']]:[['App','App'],['Web','Web'],['Thiết kế','Design'],['Game','Game']]
 const group=row()
 for(const pair of filters){
  const term=t(...pair)
  group.append(a(term,path+'/?q='+encodeURIComponent(term),'chip25'+(Q.get('q')===term?' active25':'')))
 }
 return group
}

function displays25(list){
 const examples=[
 ['design','Nếp · Type Studio','nep',t('Thử chữ trên nhãn cà phê','Preview lettering on a coffee label')],
 ['tools','Sóng · Focus','song',t('Hẹn giờ tập trung ngay trong ô','Start a focus timer in this card')],
 ['games','Orbit · 5s','orbit',t('Thử cảm giác thời gian của bạn','Test your sense of time')]]
 for(const [cat,name,art,desc] of examples){
 if(Q.has('preview')?Q.get('preview')!==art:Q.has('cat')&&Q.get('cat')!==cat)continue
 const node=box(),surface=group('div','art25 demo25'),description=e('small',desc)
 const img=Object.assign(e('img'),{src:'/v25/'+art+'.svg',alt:name})
 const start=btn(t('Dùng thử','Try here'),run,'chip25')
 const together=row(e('span',t('Minh họa','Example'),'tag25'),start)
 let stop,interval
 function reset(){clearInterval(interval);surface.replaceChildren(img);stop?.remove();start.hidden=false;description.textContent=desc}
 function run(){
  start.hidden=true
  stop=btn(t('Đóng','Close'),reset);together.append(stop)
  const display=e('strong',name,'display25')
  const pad=group('div','pad25 '+art,display)
  if(cat==='design'){
   display.textContent='Nếp'
   const inp=e('input');inp.maxLength=16;inp.placeholder=t('Nhập tên thương hiệu','Enter a brand name')
   inp.oninput=()=>display.textContent=inp.value.trim()||'Nếp'
   pad.append(inp)
  }else if(cat==='tools'){
   const end=Date.now()+25*60*1000
   const tick=()=>{const left=Math.max(0,Math.ceil((end-Date.now())/1000));display.textContent=[Math.floor(left/60),left%60].map(n=>String(n).padStart(2,'0')).join(':');if(!left)clearInterval(interval)}
   tick();interval=setInterval(tick,500)
   pad.append(e('span',t('Một phiên tập trung · 25 phút','Focus session · 25 minutes')))
  }else{
   display.textContent='5.00 s'
   let at=0
   const play=btn(t('Bắt đầu','Start'),()=>{
    if(!at){at=performance.now();display.textContent='•••';play.textContent=t('Dừng sau 5 giây','Stop after 5 seconds')}
    else{display.textContent=((performance.now()-at)/1000).toFixed(2)+' s';at=0;play.textContent=t('Chơi lại','Again')}
   },'chip25')
   pad.append(play)
  }
  surface.replaceChildren(pad)
 }
 reset()
 node.classList.add('sample25')
 node.append(surface,row(e('small',cats[cat]),together),h(name),description,share32(name,'/products/?preview='+art))
 list.append(node)
 }
}

function card25(x){
 if(x.kind!=='product')return desc(x)
 const card=box(),link=a('',url(x),'tile25')
 link.append(cover25(x),row(e('small',cats[x.category]||x.category),e('small','♡ '+x.likes)),e('strong',x.title,'name22'),p(x.body.slice(0,115)))
 card.append(link,author(x),row(...flags(x)))
 if(live32(x))card.append(inline32(x))
 if(!x.paused&&(x.renew||x.until>Date.now()))card.append(share32(x.title,url(x)))
 return card
}
function trial(demo,title,metric){
 const holder=e('div','','trial25')
 const run=()=>{
  const frame=e('iframe')
  frame.title=title;frame.sandbox='allow-scripts';frame.referrerPolicy='no-referrer'
  frame.allow="camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; clipboard-read 'none'; clipboard-write 'none'"
  frame.src=demo
  const close=btn(t('Dừng','Stop'),()=>{holder.classList.remove('wide25');holder.replaceChildren(start)})
  const expand=btn(t('Phóng to / Thu nhỏ','Expand / Shrink'),()=>holder.classList.toggle('wide25'))
  holder.replaceChildren(row(e('strong',new URL(demo).hostname),expand,close),frame,e('small',t('Chỉ dùng dữ liệu thử. Không nhập mật khẩu hay thông tin thanh toán. Nếu khung trống, tác giả cần cho phép nhúng.','Use sample data only. Never enter credentials or payment details. A blank frame may mean embedding is blocked.')))
  metric?.()
 }
 const start=btn(t('▷ Dùng thử ngay','▷ Try here'),run,'vvstart')
 holder.append(start)
 return holder
}
function selectable(label,items,current){
 const s=e('select')
 for(const [k,v] of Object.entries(items)){const opt=e('option',v);opt.value=k;s.append(opt)}
 s.value=current;return [group('label','',document.createTextNode(label),s),s]
}
function checkbox(label,checked){
 const i=e('input');i.type='checkbox';i.checked=!!checked
 return [group('label','check25',i,document.createTextNode(label)),i]
}
function secret25(panel,v){
 const input=e('input');input.type='password';input.readOnly=true;input.value=v
 const tmp=box(h(t('Chỉ hiện lần này','Shown once')),p(t('Lưu trong kho bí mật trên máy chủ. Không đặt trong mã giao diện hay URL.','Keep in a server secret store. Never put it in client code or a URL.')),input)
 tmp.append(row(btn(t('Sao chép','Copy'),async()=>{await navigator.clipboard.writeText(input.value);tmp.querySelector('h2').textContent=t('Đã sao chép','Copied')}),btn(t('Xem / Ẩn','Show / Hide'),()=>{input.type=input.type==='password'?'text':'password'}),btn(t('Đã lưu','Done'),()=>location.reload())))
 panel.replaceChildren(tmp)
 window.addEventListener('pagehide',()=>{input.value='';tmp.remove()},{once:true})
}
async function coverFile(file){
 if(!file?.size)return
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10000000)throw Error('format')
 const im=await createImageBitmap(file),c=e('canvas')
 const scale=Math.min(1,1000/Math.max(im.width,im.height))
 c.width=Math.max(1,im.width*scale);c.height=Math.max(1,im.height*scale)
 c.getContext('2d').drawImage(im,0,0,c.width,c.height);im.close()
 for(const q of [.82,.68,.45,.25]){
  const b=await new Promise(r=>c.toBlob(r,'image/jpeg',q))
  if(b&&b.size<=140000)return b
 }
 throw Error('format')
}
function editor(x={}){
 const [category,select]=selectable(t('Danh mục','Category'),cats,x.category||'tools')
 const [days,term]=selectable(t('Thời hạn miễn phí','Free term'),{7:t('7 ngày','7 days'),30:t('30 ngày','30 days')},String(x.days||30))
 const [renew,automatic]=checkbox(t('Tự gia hạn miễn phí','Auto-renew for free'),x.renew)
 const [pause,paused]=checkbox(t('Tạm ẩn gian hàng','Pause listing'),x.paused)
 const choices=Object.entries(tags).map(([k,v])=>[k,...checkbox(v,(x.flags||'').split(',').includes(k))])
 const picture=e('input');picture.type='file';picture.accept='image/png,image/jpeg,image/webp'
 const preview=e('div')
 const form25=form([['title',t('Tên sản phẩm','Product name'),'text',90,x.title],['summary',t('Mô tả','Description'),'area',2000,x.summary],['version',t('Phiên bản','Version'),'text',24,x.version||'1.0'],['embed_url',t('Đường dẫn dùng thử HTTPS · tùy chọn','HTTPS demo URL · optional'),'url',1200,x.embed_url||'',true]],x.entry?t('Lưu thay đổi','Save changes'):t('Đăng sản phẩm','Publish product'),async d=>{
  const image=await coverFile(picture.files[0])
  const info={...d,flags:choices.filter(a=>a[2].checked).map(a=>a[0]),category:select.value,renew:automatic.checked,days:Number(term.value)}
  const product=x.entry?await api('studio',{op:'save',id:x.entry,rev:x.rev,paused:paused.checked,...info}):await api('entry',{...info,body:d.summary,kind:'product'})
  if(image)try{await window.vvBinary('cover?id='+(x.entry||product.id),image,'image/jpeg')}catch{location.href=productHub+'&cover=retry';return}
  location.href=productHub
 })
 const check=btn(t('Xem thử trong ô','Preview in card'),()=>{
  const u=new URL(form25.elements.embed_url.value)
  if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||u.hostname==='vievot.com'||u.port||!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(u.hostname))throw Error('domain')
  preview.replaceChildren(trial(u.href,u.hostname))
 })
 const submit=form25.querySelector('button')
 submit.before(check,preview,category,row(...choices.map(a=>a[1])),group('label','',document.createTextNode(t('Ảnh bìa · JPG, PNG, WebP','Cover · JPG, PNG, WebP')),picture),days,renew)
 if(x.entry)submit.before(pause)
 return form25
}
function slotPanel(x){
 const panel=box(row(e('small',cats[x.category]),e('small','v'+x.version)),h(x.title),row(...flags({...x,demo:x.ready})))
 const expired=!x.renew&&x.until<=Date.now()
 panel.append(p((x.paused?t('Tạm ẩn','Paused'):expired?t('Hết hạn','Expired'):x.renew?t('Tự gia hạn','Auto-renew'):t('Đến ngày','Until'))+' · '+date(x.until)),p(x.opens+t(' lượt thử từ thành viên · ',' member trials · ')+x.contacts+t(' lượt bấm liên hệ',' contact clicks')))
 const call=(op,d={})=>api('studio',{id:x.entry,op,...d})
 const edit=e('details');edit.append(e('summary',t('Chỉnh sửa sản phẩm','Edit product')),editor(x),btn(t('Gỡ ảnh bìa','Remove cover'),async()=>{if(confirm(t('Gỡ ảnh bìa?','Remove cover?'))){await api('studio',{id:x.entry,op:'remove-cover'});location.reload()}}))
 panel.append(row(a(t('Mở sản phẩm','View product'),'/products/?item='+x.entry),btn(t('Gia hạn 30 ngày miễn phí','Renew free for 30 days'),async()=>{await call('renew',{days:30,renew:!!x.renew});location.reload()})),edit)
 if(x.embed_url&&!x.ready){
  panel.append(h(t('Xác minh tên miền','Verify domain')),p(t('Thêm bản ghi TXT tại','Create a TXT record at')+' _vievot.'+new URL(x.embed_url).hostname),e('code','vievot='+x.entry),btn(t('Xác minh và bật dùng thử','Verify and enable demo'),async()=>{await call('verify');location.reload()}))
 }
 const keys=e('div','','keys25'),base=origin25+'/v1/slots/'+x.entry
 keys.append(row(btn(x.hasKey?t('Đổi khóa','Rotate key'):t('Tạo khóa API','Create API key'),async()=>{
  if(x.hasKey&&!confirm(t('Vô hiệu hóa khóa trước?','Invalidate the existing key?')))return
  secret25(keys,(await call('key')).key)
 },'vvstart'),x.hasKey&&btn(t('Thu hồi khóa','Revoke key'),async()=>{if(confirm(t('Thu hồi khóa này?','Revoke this key?'))){await call('revoke');location.reload()}})))
 panel.append(h(t('API của gian hàng','Listing API')),p(t('Dùng trên máy chủ. Mỗi khóa chỉ cập nhật một gian hàng. Đổi tên miền sẽ thu hồi khóa.','Server use only. One key updates one listing. A domain change revokes the key.')),e('code','GET '+base+'\nPUT '+base+'/demo\nAuthorization: Bearer <SLOT_KEY>\nContent-Type: application/json\n'+JSON.stringify({version:x.version,rev:x.rev,paused:false})),keys)
 return panel
}
async function publishing(panel){
 const org=await api('publisher')
 if(!org.allowed)return
 const secret=e('div')
 secret.append(row(btn(t('Cấp hoặc đổi khóa đăng tin','Issue or rotate publisher key'),async()=>{
 if(confirm(t('Thay khóa đăng tin trước đây?','Replace publisher key?')))secret25(secret,(await api('publisher',{op:'key'})).key)
 }),btn(t('Thu hồi','Revoke'),async()=>{if(confirm(t('Thu hồi khóa?','Revoke key?'))){await api('publisher',{op:'revoke'});location.reload()}})))
 panel.append(box(h(t('Đồng bộ tin từ tổ chức','Organization publishing')),p(t('Chỉ đăng việc hoặc cuộc thi bạn được quyền tổ chức. VieVot nhận hồ sơ tại Việc của tôi và bài thi ngay dưới cuộc thi. Khóa này không đọc được hồ sơ.','Only publish authorized opportunities. View applications under My work and videos inside each contest. This key cannot read applications.')),e('code','PUT '+origin25+'/v1/opportunities/<EXTERNAL_ID>\nAuthorization: Bearer <ORG_KEY>\nContent-Type: application/json\n'+JSON.stringify({kind:'job',title:'…',body:'…',category:'Web',deadline:Date.now()+604800000,accept_on_vievot:true})),p(t('Dùng job hoặc contest. Hạn nộp tính bằng mili giây Unix. Đóng tin bằng cùng mã và nội dung','Use job or contest. Deadline is in Unix milliseconds. Close with the same ID and body')),e('code','{"close":true,"accept_on_vievot":true}'),secret))
}
if(path==='/products/'&&(Q.has('keys')||Q.has('new'))||path==='/publish'&&Q.get('kind')==='product'){
 const isNew=!Q.has('keys')
 title(isNew?t('Đăng sản phẩm','Add a product'):t('Gian hàng & API','Studio & API'))
 if(!gate(isNew))return
 const data=await api('studio')
 M.append(row(a(t('Sản phẩm','Products'),'/products/'),a(isNew?t('Quản lý gian hàng','Manage listings'):t('Đăng sản phẩm','New product'),isNew?productHub:newProduct,'vvstart')),p(t('100 nhà sáng tạo đầu tiên được một gian miễn phí. Chưa thu phí.','One free listing for each of the first 100 creators. Billing is off.')))
 if(Q.get('cover'))M.append(p(t('Đã lưu sản phẩm. Vui lòng tải lại ảnh bìa.','Product saved. Please retry the cover.')))
 if(isNew)M.append(box(editor()))
 else{
  data.slots.forEach(x=>M.append(slotPanel(x)))
  if(!data.slots.length)M.append(box(h(t('Chưa có gian hàng','No listing yet')),p(t('Đăng một sản phẩm để nhận khóa API riêng.','Add a product to create its API key.')),a(t('Tạo gian hàng','Create a listing'),newProduct,'vvstart')))
  await publishing(M)
 }
 return
}

if(path==='/admin'){
 title(t('Quản trị VieVot','VieVot admin'))
 if(!gate(false))return
 if(!me.admin)return M.append(box(h(t('Tài khoản không có quyền quản trị','Administrator access required')),p(t('Đăng nhập lại bằng tài khoản Google quản trị của Viera.','Sign in again with the designated Viera Google account.'))))
 const data=await api('office'),cfg=data.config,stats=data.stats
 const board=grid()
 for(const [k,v] of Object.entries({members:t('Thành viên','Members'),jobs:t('Việc còn hạn','Open jobs'),contests:t('Cuộc thi','Contests'),founders:t('Gian miễn phí','Free listings'),bytes:t('Tệp và dung lượng giữ chỗ','File reservations')}))board.append(box(e('small',v),h(k==='bytes'?size25(stats[k]):String(stats[k]))))
 M.append(row(...Object.keys(names).map(k=>a('+ '+names[k],'/publish/?kind='+k,'vvstart')),a(t('Gian hàng & API','Studio & API'),productHub)))
// Only in the authenticated admin view. A source outage must not block site settings.
 {
  const area=e('details')
  const heading=e('summary',t('Nguồn việc · Thụy Điển','Job source · Sweden'))
  area.append(heading)
  M.append(box(area))
  let loaded=false
  area.ontoggle=async()=>{
   if(!area.open||loaded)return
   area.querySelector('[data-failed]')?.remove()
   loaded=true
   const panel=e('div',t('Đang tải…','Loading…'))
   area.append(panel)
   try{
    const s=await api('office-se')
    heading.textContent=t('Thụy Điển · ','Sweden · ')+s.items.length+t(' tin có hướng dẫn gửi email',' listings with email instructions')
    panel.replaceChildren(h('Arbetsförmedlingen · JobSearch'),p(t('Chỉ quản trị viên xem được. Chưa mở ứng tuyển và chưa gửi hồ sơ. Làm từ xa có thể vẫn yêu cầu cư trú ở Thụy Điển.','Admin only. Applications are closed and no résumés have been sent. Remote roles may require Swedish residence.')))
    panel.append(e('small',s.seen+t(' mã tin · ',' IDs · ')+s.pages+'/'+s.expected+t(' trang · ',' pages · ')+(s.latest?date(s.latest):t('Chờ cập nhật','Pending'))))
    if(s.delayed||s.pages<s.expected)panel.append(p(t('Một số trang đang chờ đồng bộ lại.','Some pages are awaiting refresh.')))
    for(const item of s.items){
     const job=e('details'),info=e('div')
     const label=(v)=>({Heltid:t('Toàn thời gian','Full time'),Deltid:t('Bán thời gian','Part time'),Distansarbete:t('Từ xa','Remote'),Hybridarbete:t('Kết hợp','Hybrid'),'Arbete på plats':t('Tại chỗ','On site')})[v]||v
     const brief=({'cv-portfolio':'CV + portfolio','cv-letter':t('CV + thư ứng tuyển','CV + cover letter'),cv:'CV',introduction:t('Thư giới thiệu và minh chứng','Introduction and work samples')})[item.brief]
     const check=btn(t('Kiểm tra lại và đọc tin','Recheck and read listing'),async()=>{
      info.textContent=t('Đang kiểm tra…','Checking…')
      try{
       const result=await api('office-se?id='+encodeURIComponent(item.id))
       if(result.status!=='checked'){info.textContent=t('Tin đã thay đổi. Chờ lần đồng bộ tiếp theo.','Listing changed. Awaiting refresh.');return}
       info.replaceChildren(...result.body.split(/\n+/).filter(x=>x.trim()).map(x=>p(x)))
      }catch{info.textContent=t('Chưa xác minh lại được. Vui lòng thử lại sau.','Could not verify this listing. Try again later.')}
     })
     job.append(e('summary',item.title+' · '+item.company),p([item.town,label(item.mode),label(item.hours)].filter(Boolean).join(' · ')),p(brief+' · '+t('Hạn theo giờ Thụy Điển ','Swedish deadline ')+item.end.replace('T',' ')+' · #'+item.id),check,info)
     panel.append(job)
    }
   }catch{panel.textContent=t('Chưa tải được nguồn. Đóng và mở lại để thử lại.','Source unavailable. Close and reopen to retry.');loaded=false;panel.dataset.failed='1'}
  }
 }

{
  const world=e('details'),head=e('summary',t('Việc từ xa quốc tế','International remote jobs'))
  world.append(head)
  M.append(box(world))
  let loaded=false
  world.ontoggle=async()=>{
   if(!world.open||loaded)return
   loaded=true
   try{
    const s=await api('office-world')
    const marks={queued:t('Chờ Google chạy setup','Waiting for setup'),sending:t('Đang chờ kết quả gửi','Waiting for confirmation'),accepted:t('Google đã nhận lệnh gửi','Accepted by Google'),uncertain:t('Chưa rõ kết quả, không tự gửi lặp','Uncertain, no automatic retry')}
    const chosen=s.items.filter(x=>x.eligible)
    world.append(h(t('Kênh gửi hồ sơ','Application channel')),p(marks[s.test]||s.test),p(s.poll?t('Kết nối gần nhất · ','Last contact · ')+date(s.poll):t('Chưa có lượt kết nối.','No connection yet.')),p(s.enabled?t('Đang nhận hồ sơ.','Open for applications.'):t('Chưa nhận hồ sơ công khai.','Public applications closed.')))
    if(s.open||s.connected)world.append(btn(s.open?t('Dừng nhận hồ sơ','Pause applications'):t('Xác nhận đã nhận thư thử và mở ứng tuyển','Confirm test receipt and enable applications'),async()=>{
     if(!confirm(s.open?t('Dừng nhận hồ sơ mới?','Stop new applications?'):t('Anh đã thấy thư VV-37 tại Gmail Viera và đồng ý cho thành viên gửi từng hồ sơ đến các tin đã kiểm tra bên dưới?','Received the VV-37 test in Viera Gmail and ready to allow individual applications to reviewed listings below?')))return
     await api('office-world',{open:!s.open,received:!s.open});location.reload()
    }))
    world.append(h('Hacker News · Who is hiring?'),p(s.seen+t(' bài gốc · ',' original posts · ')+s.items.length+t(' tin từ xa phù hợp bộ lọc · ',' remote matches · ')+chosen.length+t(' tin đã kiểm tra kênh nộp',' submission routes checked')),e('small',t('Tình trạng tuyển dụng cần xác nhận với doanh nghiệp.','Hiring status depends on the employer.')))
    for(const x of chosen)world.append(p(x.company+' · '+x.title+' · '+x.requirements))
    world.append(h(t('Thụy Điển · Nộp qua email','Sweden · Email applications')))
    for(const x of s.sweden)world.append(p(x.company+' · '+x.title+' · '+x.requirements))
const forms=s.items.filter(x=>!x.eligible&&x.form38)
    const box=e('details'),area=e('select'),results=e('div')
    box.dataset.forms='38'
    const areas={all:t('Mọi khu vực','All locations'),world:t('Toàn cầu','Worldwide'),us:t('Chỉ Hoa Kỳ','US only'),usca:t('Hoa Kỳ và Canada','US and Canada'),unknown:t('Chưa rõ khu vực','Location unconfirmed')}
    const notes={
     login:t('UI/UX và kỹ thuật · Yêu cầu đăng nhập Google · Chỉ trả cổ phần','UI/UX and engineering · Google login required · Equity only'),
     commission:t('Kinh doanh · Chỉ trả hoa hồng 40% khi bán được hàng','Sales · 40% commission only'),
     study:t('Nghiên cứu thị trường theo đợt · Có cuộc gọi bên ngoài','Occasional market research · External call'),
     engineer:t('Kỹ sư hệ thống AI cấp cao · Toàn thời gian','Staff / Senior Staff AI systems · Full-time'),
     hybrid:t('Kỹ sư phần mềm · Từ xa hoặc kết hợp · Cần tiếng Anh','Software engineering · Remote or hybrid · English required'),
     fullstack:t('AI và lập trình full-stack · Toàn thời gian hoặc bán thời gian','AI and full-stack engineering · Full-time or part-time')
    }
    area.setAttribute('aria-label',t('Khu vực nhận ứng viên','Applicant location'))
    for(const [value,label] of Object.entries(areas))area.append(new Option(label,value))
    const count=e('small')
    count.setAttribute('role','status')
    const show=()=>{
     const filtered=forms.filter(x=>area.value==='all'||area.value===x.form38.area)
     results.replaceChildren()
     count.textContent=filtered.length+t(' tin · Chỉ quản trị viên xem được',' posts · Admins only')
     for(const x of filtered){
      const m=x.form38,article=e('article')
      article.append(e('strong',m.org||x.summary),p(notes[m.reason]||t('Cần kiểm tra điều kiện ứng tuyển.','Review application requirements.')),e('small',areas[m.area]+' · '+m.provider+' · HN #'+x.id+' · '+t('Đăng ','Posted ')+date(x.created)))
      results.append(article)
     }
    }
    area.onchange=show
    show()
    box.append(e('summary',t('Tin có biểu mẫu','Posts with forms')+' ('+forms.length+')'),p(t('Chưa mở ứng tuyển. Cần kiểm tra bên tuyển dụng, quyền nhúng và khả năng gửi hồ sơ.','Applications closed. Verify the employer, embedding permission and submission flow.')),row(area,count),results)
    world.append(box)

    const other=e('details');other.append(e('summary',t('Tin đang sàng lọc','Under review')))
    for(const item of s.items.filter(x=>!x.eligible&&!x.form38))other.append(p(item.summary))
    world.append(other)
   }catch{world.append(p(t('Không tải được nguồn.','Source unavailable.')))}
  }
 }

 const save=async d=>{await api('office',d);location.reload()}
 const opts=Object.entries({jobs:t('Đăng việc','Post jobs'),contests:t('Mở cuộc thi','Host contests'),products:t('Đăng sản phẩm','Add products'),uploads:t('Gửi tệp','File sharing')}).map(([k,v])=>[k,...checkbox(v,cfg[k])])
 const panel=form([['notice',t('Thông báo toàn trang','Announcement'),'area',350,cfg.notice,true]],t('Lưu cài đặt','Save settings'),d=>save({...d,op:'settings',rev:cfg.rev,...Object.fromEntries(opts.map(([k,,i])=>[k,i.checked]))}))
 panel.querySelector('button').before(row(...opts.map(item=>item[1])))
 M.append(box(h(t('Cài đặt cộng đồng','Community settings')),panel))
 const org=form([['handle',t('Tên tài khoản Google đã công khai hồ sơ','Public Google account handle'),'text',28]],t('Cho phép đồng bộ tin','Enable publishing'),async d=>{if(confirm(t('Cho phép đăng việc và cuộc thi qua API?','Allow publishing through the API?'))){await api('publisher',{...d,op:'approve'});location.reload()}})
 org.append(btn(t('Dừng quyền đồng bộ','Suspend publishing'),async()=>{if(confirm(t('Thu hồi quyền đăng tin tự động?','Suspend automatic publishing?'))){await api('publisher',{handle:org.elements.handle.value,op:'suspend'});location.reload()}}))
 M.append(box(h(t('Tổ chức đăng tin','Publishers')),org))
 await publishing(M)
 M.append(h(t('Kiểm duyệt nội dung','Moderation')))
 for(const item of data.recent){
 const closed=item.closed===2
 M.append(box(e('small','@'+item.handle+' · '+item.kind+' · '+item.reports+t(' báo cáo',' reports')),h(item.title||t('Bình luận','Comment')),p(item.body),...JSON.parse(item.reasonsJson||'[]').map(v=>p('⚑ '+v)),row(btn(closed?t('Hiện lại','Restore'):t('Ẩn nội dung','Hide'),async()=>{if(confirm(t('Xác nhận thay đổi hiển thị?','Confirm visibility change?')))await save({op:closed?'restore':'hide',id:item.id})}),item.reports&&btn(t('Đánh dấu đã xử lý','Resolve reports'),()=>save({op:'resolve',id:item.id})))))
 }
 if(!data.recent.length)M.append(empty())
 M.append(h(t('Nhật ký quản trị','Admin activity')),...data.log.map(x=>p(date(x.at)+' · '+x.op+' '+x.target)))
 return
}
const mb25=512000
function upload25(target){
 let file,busy=false,cancelled=false
 const input=e('input');input.type='file';input.accept='.jpeg,.jpg,.png,.webp,.pdf,.mp4,.webm,.docx,.xlsx,.pptx,.txt,.md,.zip,.json,.csv'
 const info=e('small'),label=group('label','drop25',e('strong',t('＋ Chọn hoặc thả tệp vào đây','＋ Choose or drop a file')),input,info)
 const bar=e('progress');bar.hidden=true;bar.max=1
 const status=e('small');status.role='status'
 const hints=api('files')
 hints.then(x=>{info.textContent=x.enabled?t('Tối đa 100 MB/tệp · 120 MB/người · Lưu '+x.days+' ngày','100 MB/file · 120 MB/person · Kept for '+x.days+' days'):t('Đang tạm dừng tải tệp','Uploads paused')}).catch(fail)
 const choose=f=>{if(!busy){file=f;status.textContent=f?f.name+' · '+size25(f.size):''}}
 input.onchange=()=>choose(input.files[0])
 label.ondragover=event=>{event.preventDefault();label.classList.add('over25')}
 label.ondragleave=()=>label.classList.remove('over25')
 label.ondrop=event=>{event.preventDefault();label.classList.remove('over25');input.value='';choose(event.dataTransfer.files[0])}
 const panel=form([['body',t('Nội dung','Message'),'area',2000,'',true]],t('Gửi','Send'),async d=>{
  if(!file){if(!d.body.trim())throw Error('invalid');await api('message',{...d,target});location.reload();return}
  const quota=await hints
  if(!quota.enabled)throw Error('paused')
  if(file.size>quota.max||!file.size)throw Error('format')
  busy=true;input.disabled=true;cancelled=false;cancel.hidden=false;let pending
  try{
   const r=await api('files',{op:'start',name:file.name,bytes:file.size,target})
   pending=r.id;bar.hidden=false;bar.value=0
   for(let i=0;i*r.part<file.size;i++){
    if(cancelled)throw Error('cancelled')
    const payload=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=reject;reader.onload=()=>resolve(reader.result.split(',')[1]);reader.readAsDataURL(file.slice(i*r.part,(i+1)*r.part))})
    await window.vvBinary('piece?id='+r.id+'&part='+i,payload)
    bar.value=Math.min(1,(i+1)*r.part/file.size)
   }
   if(cancelled)throw Error('cancelled')
   cancel.hidden=true
   await api('files',{op:'finish',id:r.id,body:d.body})
   location.reload()
  }catch(ex){if(pending)await api('files',{op:'abort',id:pending}).catch(()=>{});if(!cancelled)throw ex;status.textContent=t('Đã hủy','Cancelled')}finally{input.disabled=false;busy=false;bar.hidden=true;cancel.hidden=true}
 })
 const cancel=btn(t('Hủy gửi tệp','Cancel upload'),()=>{cancelled=true});cancel.hidden=true
 panel.classList.add('compose25');panel.querySelector('button').before(label,status,bar,cancel)
 return panel
}
function bubble25(m){
 const block=box(row(contact(m.handle,(m.mine?'→ ':'← ')+'@'+m.handle),e('small',date(m.created))),m.body&&p(m.body))
 block.classList.add(m.mine?'out25':'in25')
 if(m.fileState==null)return block
 if(m.fileState!==1||m.fileExpiry<=Date.now()){block.append(e('small',t('Tệp đã hết hạn','Attachment expired')));return block}
 const download=btn('↓ '+m.filename+' · '+size25(m.bytes),async()=>{
  const chunks=[]
  try{
   for(let i=0;i*mb25<m.bytes;i++){
    download.textContent=Math.floor(i*mb25*100/m.bytes)+'%'
    const data=new TextDecoder().decode(await window.vvBinary('piece?id='+m.id+'&part='+i))
    chunks.push(Uint8Array.fromBase64?Uint8Array.fromBase64(data):Uint8Array.from(atob(data),v=>v.charCodeAt(0)))
   }
   const b=new Blob(chunks,{type:'application/octet-stream'})
   if(b.size!==m.bytes)throw Error()
   const link=a('',URL.createObjectURL(b));link.download=m.filename;link.click()
   setTimeout(()=>URL.revokeObjectURL(link.href),30000)
  }finally{download.textContent='↓ '+m.filename+' · '+size25(m.bytes)}
 },'download25')
 block.append(download,e('small',(m.fileExpiry-Date.now()<259200000?'⚠ ':'')+t('Tải trước ','Download by ')+date(m.fileExpiry)))
 return block
}

if(path==='/login'||path==='/register'){
 const reg=path==='/register',s=reg?t('Tạo tài khoản','Create account'):t('Đăng nhập','Sign in');title(s)
 if(me.handle)return M.append(a('@'+me.handle,'/profile'))
const googleArea=e('div'),help=p(t('Đang tải Google…','Loading Google…'))
 const finish=async(flow,credential)=>{
  await api('auth/finish',{flow,credential})
  const back=Q.get('back')||''
  location.replace(/^\/(?:(?:products|jobs|contests)\/\?item=|community\?post=)[a-f0-9]{32}$/.test(back)?back:'/profile/')
 }
 const pass=async d=>{
  const flow=reg?'register':'login',opts=await api('auth/begin',{flow,...d})
  const key=reg?await navigator.credentials.create({publicKey:PublicKeyCredential.parseCreationOptionsFromJSON(opts)}):await navigator.credentials.get({publicKey:PublicKeyCredential.parseRequestOptionsFromJSON(opts)})
  await finish(flow,key.toJSON())
 }
 const supports=window.PublicKeyCredential?.parseCreationOptionsFromJSON&&window.PublicKeyCredential?.parseRequestOptionsFromJSON
 const fallback=supports?form(reg?[['handle',t('Tên đăng nhập · 3–28 ký tự a–z, 0–9, _','Username · 3–28 characters a–z, 0–9, _'),'text',28]]:[],reg?t('Tạo khóa truy cập','Create a passkey'):t('Dùng khóa truy cập','Sign in with a passkey'),pass):p(t('Cập nhật trình duyệt để dùng khóa truy cập.','Update your browser to use passkeys.'))
 const panel=box(h(t('Tiếp tục với Google','Continue with Google')),googleArea,help,e('hr'),h(t('Khóa truy cập thiết bị','Device passkey')),fallback,a(reg?t('Đã có khóa? Đăng nhập','Already have a passkey? Sign in'):t('Tạo tài khoản bằng khóa truy cập','Create an account with a passkey'),reg?'/login/':'/register/'),p(t('Chọn cùng cách đăng nhập mỗi lần. Tài khoản Google và tài khoản dùng khóa truy cập được tạo riêng. Hãy lưu khóa trong trình quản lý có đồng bộ để dùng trên thiết bị khác.','Use the same method each time. Google and passkeys create separate accounts. Save your passkey in a synced manager to use it across devices.')),a(t('Quyền riêng tư','Privacy'),'/privacy/'))
 panel.classList.add('login24');M.append(panel)
 const script=e('script');script.src='https://accounts.google.com/gsi/client'
 const unavailable=()=>{help.textContent=t('Không tải được Google. Hãy tải lại trang hoặc dùng khóa truy cập.','Google is unavailable. Reload or use your passkey.')}
 script.onerror=unavailable
 script.onload=async()=>{
  try{
   const g=await api('auth/begin',{flow:'google'})
   google.accounts.id.initialize({client_id:g.audience,nonce:g.challenge,auto_select:false,callback:r=>finish('google',r.credential).catch(fail)})
   google.accounts.id.renderButton(googleArea,{theme:'outline',size:'large',type:'standard',text:'continue_with',locale:vi?'vi':'en'})
   help.textContent=t('Lần đầu đăng nhập sẽ tạo hồ sơ riêng trên VieVot.','Your first sign-in creates a private VieVot profile.')
  }catch{unavailable()}
 }
 document.head.append(script)
 return

}
if(path==='/profile'){
 title(t('Hồ sơ của tôi','My profile'));if(!gate(false))return
 if(me.photo)M.append(Object.assign(e('img'),{src:me.photo,alt:me.name,width:64,height:64,referrerPolicy:'no-referrer'}))
 M.append(box(h('@'+me.handle),form([['name',t('Tên hiển thị','Display name'),'text',65,me.name],['skills',t('Kỹ năng','Skills'),'text',200,me.skills],['about',t('Giới thiệu','About'),'area',800,me.about],['visible',t('Công khai hồ sơ và các bài đã đăng','Make profile and posts public'),'checkbox',0,me.visible,true]],t('Lưu hồ sơ','Save profile'),async d=>{await api('profile',{...d,visible:!!d.visible});location.href=d.visible?'/people/?slug='+me.handle:'/profile?saved=1'}),Q.has('saved')&&p(t('Đã lưu hồ sơ riêng tư.','Private profile saved.'))));return
}
if(path==='/surveys'||path==='/hub'&&Q.get('tab')==='survey'){
 title(t('Góp ý','Feedback'));if(!gate(false))return
 const summary=box(p(t('Đang kiểm tra…','Checking…'))),list=grid()
 list.before(summary,box(h(t('Chưa mở nhận thưởng','Rewards are not open yet')),p(t('Danh sách xem trước. VieVot đang xác minh khả năng trả lời khảo sát và nhận tiền tại đây. Chưa thể bắt đầu.','Preview only. VieVot is checking on-site completion and payouts. No surveys are open for participation yet.')),a(t('Cách dùng dữ liệu vị trí','How location is used'),'/privacy')))
 let busy=false,more=10,last=0
 async function refresh(){
 if(document.hidden||busy||Date.now()-last<30000)return
 busy=true
 try{const x=await api('surveys');last=Date.now()
 const region=x.country?new Intl.DisplayNames([vi?'vi':'en'],{type:'region'}).of(x.country):''
 const info={desktop:t('Máy tính','Desktop'),mobile:t('Điện thoại','Mobile'),tablet:t('Máy tính bảng','Tablet')}[x.device]
 summary.replaceChildren(e('small',[region,info].filter(Boolean).join(' · ')));list.replaceChildren()
 if(!x.items){summary.append(p(x.state==='unsupported'?t('Chưa xác định được khu vực được hỗ trợ.','No supported region detected.'):t('Chưa lấy được danh sách. Hệ thống sẽ thử lại.','Unavailable. VieVot will retry.')));return}
 summary.append(h(x.items.length+(x.capped?t(' khảo sát trong lần cập nhật này',' surveys in this update'):t(' khảo sát được tìm thấy',' surveys found'))),p((x.state==='stale'?t('Dữ liệu trước đó','Last available data'):t('Cập nhật','Updated'))+' · '+date(x.at)+' · RevOpinion'),p(t('Tự làm mới theo quốc gia kết nối và thiết bị mỗi 15 phút khi mở trang.','Refreshes every 15 minutes while open, by network country and device.')))
 function paint(){
 list.replaceChildren(...x.items.slice(0,more).map(i=>box(e('small','RevOpinion'),h(t('Khảo sát #','Survey #')+i.id),i.minutes?p(i.minutes+t(' phút',' min')):null)))
 if(x.items.length>more)list.append(btn(t('Xem thêm','Show more'),()=>{more+=10;paint()}))
 }
 paint()
 }catch(ex){summary.replaceChildren(p(t('Không thể cập nhật danh sách.','Unable to refresh.')));list.replaceChildren();if(ex.message==='login')location.replace('/login')}
 finally{busy=false}
 }
 await refresh();setInterval(refresh,60000);document.addEventListener('visibilitychange',refresh);return
}

const pageOffset=/^\d{1,6}$/.test(Q.get('offset'))?Number(Q.get('offset')):0
function pages(n,count,cls=''){ 
 const at=k=>{const qs=new URLSearchParams(Q);qs.set('offset',k);return path+'?'+qs}
 if(pageOffset||count===n){const links=row(pageOffset&&a(t('← Trang trước','← Previous'),at(Math.max(pageOffset-n,0))),count===n&&a(t('Trang tiếp →','Next →'),at(pageOffset+n)));if(cls)links.classList.add(cls);M.append(links)}
}
if(path==='/people'||path.startsWith('/u/')){
 const slug=(Q.get('slug')||'').slice(0,28);title(slug?'@'+slug:t('Thành viên','People'))
 const d=await api('people?slug='+encodeURIComponent(slug)+'&offset='+(slug?0:pageOffset));let list=grid()
 for(const x of d.items){
 const follow=btn(x.following?t('Đang theo dõi','Following'):t('Theo dõi','Follow'),async()=>{await api('follow',{target:x.id,on:!x.following});location.reload()})
 list.append(box(author(x),h(x.name),e('strong',x.title),p(x.about),x.id===me.id?a(t('Chỉnh sửa hồ sơ','Edit profile'),'/profile'):me.handle?row(follow,contact(x.handle)):a(t('Đăng nhập để liên hệ','Sign in to contact'),'/login')))
 }
 if(!d.items.length)list.append(empty());if(!slug)pages(100,d.items.length);return
}
if(path==='/messages'){
 title(t('Tin nhắn','Messages'));if(!gate(false))return
 const to=(Q.get('to')||'').toLowerCase()
 if(to&&!/^[a-z0-9_]{3,28}$/.test(to))return M.append(empty())
 const peer=to?(await api('people?slug='+encodeURIComponent(to))).items[0]:null
 const conversation=e('div');M.append(conversation)
 let previous=null
 function compose(x){
  if(!to||previous===x.blocked)return
  previous=x.blocked
  const target=peer?.id||x.items[0]?.peer
  conversation.replaceChildren()
  if(!target||target===me.id)return
  const mute=btn(x.blocked?t('Bỏ chặn tin nhắn','Unblock messages'):t('Chặn tin nhắn','Block messages'),async()=>{
   await api('message-preference',{target,block:!x.blocked});location.reload()
  })
  const panel=box(row(h('@'+to),mute));conversation.append(panel)
  if(!x.blocked&&peer&&gate())panel.append(upload25(target))

 }
 const msgs=e('div','','stream25');M.append(msgs)
 const read=async()=>{if(document.hidden)return;const x=await api('messages?'+new URLSearchParams({to,offset:pageOffset}));compose(x);msgs.replaceChildren(...x.items.map(bubble25));if(!msgs.childElementCount)msgs.append(empty());M.querySelector('.msgNav')?.remove();pages(150,x.items.length,'msgNav')}
 await read();setInterval(()=>read().catch(()=>msgs.replaceChildren()),60000);return
}
if(path==='/desk'){
 title(t('Việc của tôi','My work'));if(!gate(false))return
 M.append(row(a(t('Việc đã đăng','My listings'),'/jobs?mine=1'),a(t('Cuộc thi của tôi','My contests'),'/contests?mine=1')))
 const d=await api('desk');for(const x of d.items)M.append(box(e('small',x.mine?t('Đã ứng tuyển','Applied'):t('Hồ sơ ứng tuyển','Application')),a(x.title,'/jobs/?item='+x.id,'name22'),p(x.body),contact(x.handle,'@'+x.handle)))
 if(!d.items.length)M.append(empty());return
}
if(path==='/publish'||path==='/products/'&&Q.has('new')){
 const kind=path==='/products/'?'product':Object.hasOwn(names,Q.get('kind'))?Q.get('kind'):'job'
 title(t('Đăng trên VieVot','Publish on VieVot'));if(!gate())return
 const parent=Q.get('parent')||'',timed=['contest','job'].includes(kind)
 M.append(row(...Object.keys(names).map(k=>a(names[k],'/publish?kind='+k,kind===k?'vvstart':''))))
 const fields=[['title',t('Tiêu đề','Title'),'text',90],['category',t('Danh mục','Category'),'text',48],['body',timed?t('Yêu cầu, ngân sách hoặc giải thưởng, cách bàn giao','Requirements, budget or prize, delivery terms'):t('Mô tả, nhu cầu hợp tác','Description and collaboration goals'),'area',2000]]
 if(timed)fields.push(['deadline',t('Hạn chót theo giờ của bạn','Deadline in local time'),'datetime-local'])
 fields.push(['video',t('Video YouTube','YouTube video')+(parent?'':t(' · tùy chọn',' · optional')),'url',400,'',!parent])
 M.append(box(h(names[kind]),p(t('Nội dung sẽ hiển thị công khai. VieVot chưa xử lý tiền công hay giải thưởng.','This will be public. VieVot does not handle payments or prize money yet.')),form(fields,t('Đăng công khai','Publish'),async d=>{
 if(d.video){const u=new URL(d.video);if(u.protocol!=='https:'||!['youtu.be','www.youtube.com','youtube.com','m.youtube.com'].includes(u.hostname))throw Error();d.video=u.hostname==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.split('/shorts/')[1];if(!d.video)throw Error()}
 if(timed)d.deadline=new Date(d.deadline).getTime()
 const r=await api('entry',{...d,kind,parent});location.href=url({...r,kind})
 })));return
}
if(path==='/privacy'||path==='/partners'||path==='/security'){
 if(path==='/security'){
  title(t('Bảo mật','Security'));if(!gate(false))return
  const status=p('');status.role='status'
  const panel=btn(t('Đăng xuất các phiên khác','Sign out other sessions'),async()=>{
   if(!confirm(t('Giữ phiên này và đăng xuất các thiết bị khác?','Keep this session and sign out other devices?')))return
   await api('security',{confirm:true})
   status.textContent=t('Chỉ còn phiên đăng nhập này.','All other sessions signed out.')
  })
  M.append(box(h('@'+me.handle),panel,status));return
 }
 const privacy=path==='/privacy'
 title(privacy?t('Quyền riêng tư','Privacy'):t('Hợp tác cùng VieVot','Partner with VieVot'))
 M.append(box(...(privacy?[
 p(t('Biểu mẫu đối tác chỉ kết nối Tally khi bạn chọn mở. Thông tin đã điền được gửi cho đơn vị nhận hồ sơ qua Tally. Tệp tin nhắn chỉ hai bên tải được. Free lưu 7 ngày, Pro lưu 30 ngày. Nội dung chat giữ lại sau khi tệp hết hạn. Chỉ mở tệp từ người bạn tin tưởng. Bản dùng thử kết nối máy chủ tác giả khi bấm mở.','Partner forms only connect to Tally on request. Form data goes to the organizer via Tally. Message files are available only to participants for 7 days on Free or 30 days on Pro. Chat text remains. Only open trusted files. Demos connect to the creator’s host on demand.')),
 p(t('Đăng nhập Google sẽ điền tên và ảnh vào hồ sơ riêng. VieVot lưu mã nhận dạng Google đã băm, không lưu mật khẩu Google. Với khóa truy cập, thiết bị giữ khóa riêng. Trang web tĩnh được phân phối qua GitHub Pages.','Google sign-in fills your private profile with your name and picture. VieVot stores a hashed Google identifier and never stores Google passwords. Your authenticator holds your private passkey. GitHub Pages delivers the static site.')),
 p(t('VieVot dùng cookie đăng nhập trong 7 ngày. Bạn có thể ẩn hồ sơ và gỡ bài. Bài đăng và bình luận là công khai. Không đưa thông tin nhạy cảm vào bài đăng.','Sign-in cookies last 7 days. You can hide your profile and remove your posts. Posts and comments are public. Keep sensitive data out of posts.')),
 p(t('Cloudflare lưu tài khoản, tin nhắn và hồ sơ ứng tuyển. Tin nhắn dành cho hai bên, hồ sơ ứng tuyển dành cho người nộp và chủ tin. Không có mã hóa đầu cuối. Liên hệ để yêu cầu xóa dữ liệu hoặc báo cáo vi phạm.','Cloudflare stores accounts, messages and applications. Messages are for participants, applications for the applicant and listing owner. There is no end-to-end encryption. Contact us for deletion or abuse reports.')),
 p(t('Trang khảo sát dùng quốc gia kết nối do Cloudflare cung cấp. VieVot chỉ gửi mã quốc gia và loại thiết bị tới RevOpinion để lấy danh sách. Video chỉ kết nối YouTube khi bạn nhấn phát.','Surveys use the network country supplied by Cloudflare. Only the country code and device class are sent to RevOpinion for listings. YouTube connects when you play a video.'))]:[p(t('Tuyển người làm ứng dụng, website, thiết kế hoặc tổ chức cuộc thi. Đăng từng tin bằng hồ sơ công khai, hoặc kết nối API để tự động đăng và đóng nhiều tin sau khi xác minh tổ chức. Vui lòng cung cấp phạm vi, ngân sách, hạn nộp, cách nghiệm thu và thanh toán.','Hire for app, web and design projects or host a contest. Publish from a public profile, or sync listings and closures by API after organization approval. Include the scope, budget, deadline, review and payment terms.'))]),a('vieralab.com@gmail.com','mailto:vieralab.com@gmail.com')))
 if(!privacy)M.append(row(a(t('Đăng việc','Post a job'),'/publish/?kind=job','vvstart'),a(t('Tạo cuộc thi','Post a contest'),'/publish/?kind=contest'),a(t('Gian hàng & API','Studio & API'),productHub)))
 return
}

const kind=path==='/products/'?'product':path.startsWith('/contests')||Q.get('tab')==='contest'?'contest':path==='/community'?'post':'job'
const item=path.split('/')[2]||Q.get('item')||Q.get('post')||''
title(names[kind])
if(kind==='product'&&!item&&['nep','song','orbit'].includes(Q.get('preview'))){
 M.append(row(a(t('← Sản phẩm','← Products'),'/products/'),a(t('Đăng sản phẩm','Add product'),newProduct,'vvstart')))
 displays25(grid())
 return
}
if(kind==='product'&&Q.get('tool')==='contrast'&&!item){
 M.append(row(a(t('← Sản phẩm','← Products'),'/products/'),a(t('Đăng sản phẩm','Add product'),newProduct,'vvstart')),palette32())
 return
}
const qs=new URLSearchParams({kind,item,offset:item?0:pageOffset});for(const k of ['mine','following'])if(Q.has(k)&&me.handle)qs.set(k,'1')
if(kind==='product'&&!item&&Q.get('cat'))qs.set('cat',Q.get('cat'))
if(!item&&Q.get('q'))qs.set('q',Q.get('q').slice(0,100))
const data=await api('feed?'+qs)
if(!item){
 if(kind==='product'){
  const top=row(a(t('Gian hàng & API','Studio & API'),productHub),me.handle&&a(t('Của tôi','My products'),'/products/?mine=1'),a('+ '+t('Đăng sản phẩm','Add product'),newProduct,'vvstart'))
  M.querySelector('h1').classList.add('studioTitle25')
  M.querySelector('h1').after(top)
  M.append(row(...Object.entries({all:t('Tất cả','All'),...cats}).map(([k,v])=>a(v,k==='all'?'/products/':'/products/?cat='+k,(Q.get('cat')||'all')===k?'chip25 active25':'chip25'))))
 }
 if(kind==='contest'||kind==='job')M.append(kind==='job'&&document.querySelector('script[data-direct]')?document.createDocumentFragment():choices32(kind),p(kind==='job'?t('Tìm việc từ xa hoặc kết hợp. Xem địa điểm trước khi ứng tuyển.','Explore remote and hybrid roles. Check location requirements before applying.'):t('Nộp video và xem các bài dự thi ngay trong từng cuộc thi.','Submit videos and view entries inside each contest.')))
 const q=e('input');q.type='search';q.maxLength=100;q.value=(Q.get('q')||'').slice(0,100);q.placeholder=t('Tìm theo tên, danh mục…','Search by name or category…')
 M.append(kind==='product'?document.createDocumentFragment():row(a(kind==='product'?t('Đăng sản phẩm','Add a product'):t('Đăng mới','Create'),kind==='product'?newProduct:'/publish?kind='+kind,'vvstart'),kind!=='product'&&me.handle&&a(t('Của tôi','Mine'),path+'?mine=1'),kind!=='product'&&a(t('Tất cả','All'),path)),q)
 let list=grid()
 const search=e('form');search.className='row22 search25';q.before(search)
 const go=e('button',t('Tìm kiếm','Search'),'vvstart')
 search.append(q,go);search.onsubmit=ev=>{
  ev.preventDefault();const query=new URLSearchParams(Q);query.delete('offset')
  if(q.value.trim())query.set('q',q.value.trim());else query.delete('q')
  location.assign(path+'?'+query)
 }
 list.replaceChildren(...data.items.map(card25))
if(kind==='job'&&!Q.has('mine')&&!Q.has('following')&&!pageOffset){
if(document.querySelector('script[data-direct="40"]')){
   const readJobs=()=>api('jobs-direct').catch(()=>null)
   const result=await readJobs()
   const groups={all:t('Tất cả','All'),web:'Web',app:t('Ứng dụng','Apps'),design:t('Thiết kế','Design')}
   const areas={global:t('Toàn cầu','Worldwide'),emea:t('Châu Âu, Trung Đông và châu Phi','Europe, Middle East and Africa'),emeatz:t('Theo múi giờ châu Âu, Trung Đông và châu Phi','EMEA time zones'),utc:t('UTC −5/−4 đến +1/+2 · Giới hạn quốc gia','UTC −5/−4 to +1/+2 · Country restrictions'),wm:t('Chỉ tại các nước Wikimedia tuyển dụng','Wikimedia hiring countries only'),na:t('Mỹ và Canada','US and Canada'),can:t('Canada · Giờ miền Đông hoặc miền Trung','Canada · Eastern or Central time'),us:t('Mỹ · Giờ miền Đông hoặc miền Trung','US · Eastern or Central time')}
   const descriptions={
    5150422:t('Xây dựng giao diện web với JavaScript, TypeScript và Flutter.','Build web interfaces with JavaScript, TypeScript and Flutter.'),
    3159992:t('Phát triển dịch vụ máy chủ cho Snap Store và Charmhub.','Develop backend services for Snap Store and Charmhub.'),
    4417916:t('Dẫn dắt kỹ thuật và phát triển các dự án web quy mô lớn.','Lead engineering on large web projects.'),
    2804965:t('Xây dựng trang web cùng nhóm thiết kế và nội dung.','Build websites with designers and content specialists.'),
    7043028:t('Thiết kế các thành phần giao diện dùng chung cho nhiều sản phẩm.','Design reusable interface components across products.'),
    7043026:t('Cải thiện trải nghiệm sử dụng công cụ dành cho lập trình viên.','Improve the experience of using developer tools.'),
    6072086:t('Thiết kế trải nghiệm cho người quản lý hạ tầng phần mềm.','Design tools for people managing software infrastructure.'),
    5326986:t('Thiết kế hình ảnh và nhận diện cho các sản phẩm của Canonical.','Create visual designs for Canonical products.'),
    8472765:t('Hợp đồng 32 giờ/tuần. Thiết kế nội dung quảng bá sản phẩm Wikimedia.','32 hours/week on contract. Design creative material for Wikimedia products.'),
    8319366:t('Thiết kế tính năng cho người dùng Wikimedia. Yêu cầu ít nhất 5 năm kinh nghiệm.','Design Wikimedia features. At least five years of design experience required.'),
    8987667002:t('Thiết kế trải nghiệm người dùng cho hoạt động tiếp thị của GitLab.','Design user experiences for GitLab marketing.'),
    6259843004:t('Phát triển tính năng xem lại phiên sử dụng trên ứng dụng di động.','Build session replay for mobile apps.'),
    6259844004:t('Phát triển tính năng xem lại phiên sử dụng trên ứng dụng di động.','Build session replay for mobile apps.')
   }
Object.assign(groups,{marketing:t('Tiếp thị','Marketing'),code:t('Lập trình','Coding'),training:t('Huấn luyện AI','AI training')})
   Object.assign(areas,{
    london:t('Luân Đôn · Anh','London · UK'),rome:'Rome',leuven:t('Leuven · Bỉ','Leuven · Belgium'),lat7:t('Argentina, Brazil, Colombia, Chile, Mexico, Cộng hòa Dominica, Peru','Argentina, Brazil, Colombia, Chile, Mexico, Dominican Republic, Peru'),mxla:t('Mexico, Brazil, Nam Mỹ, châu Âu','Mexico, Brazil, South America, Europe'),paris:'Paris / Bordeaux',bordeaux:'Bordeaux',waterloo:'Waterloo · Ontario',japan:t('Nhật Bản','Japan'),
    atari:t('Từ xa · Mỹ hoặc châu Âu','Remote · US or Europe'),mx:'Mexico',mxc:'Mexico City',hk:t('Hồng Kông','Hong Kong'),eastus:t('Miền Đông Mỹ','Eastern US'),canada:'Canada',med:t('Mỹ, Canada, Ấn Độ và châu Âu','US, Canada, India and Europe'),la:'Los Angeles',cal:'San Francisco / Los Angeles',nyc:'New York City',co:'Colombia',atl:'Atlanta · Remote',gl4:t('Canada, Ba Lan, Anh, Mỹ','Canada, Poland, UK, US'),apac:t('Châu Á – Thái Bình Dương','Asia Pacific'),amer:t('Châu Mỹ','Americas'),
    jp:t('Từ xa · Cần am hiểu thị trường Nhật','Remote · Japan expertise required'),brook:t('Brooklyn · Kết hợp','Brooklyn · Hybrid'),sg:t('Singapore · Kết hợp','Singapore · Hybrid'),lat:t('Mỹ Latinh','Latin America'),col:'Medellín',fr:t('Pháp','France'),de:t('Đức','Germany'),uk:t('Anh','UK'),eu6:t('Bỉ, Đan Mạch, Phần Lan, Pháp, Hà Lan, Ba Lan','Belgium, Denmark, Finland, France, Netherlands, Poland'),gl3:t('Anh, Ba Lan hoặc Israel','UK, Poland or Israel'),india:t('Ấn Độ','India'),states:t('Mỹ · Giới hạn bang','US · State limits'),cp:t('Mỹ, châu Âu, Canada hoặc Mỹ Latinh','US, Europe, Canada or LATAM'),ny50:t('Trong 50 dặm quanh New York','Within 50 miles of NYC'),us3:'New York, California, Illinois',caus:'California',
    et:t('Từ xa · Giờ miền Đông Mỹ','Remote · US Eastern hours'),remote:t('Từ xa · Chưa rõ quốc gia','Remote · Countries not specified'),mix:t('Từ xa hoặc kết hợp','Remote or hybrid'),uscit:t('Công dân Mỹ sống tại Mỹ','US citizens residing in the US'),ny:t('Ưu tiên New York','New York preferred'),ar:'Argentina',usa:t('Mỹ','US'),bc:t('Canada · Ontario và British Columbia','Canada · Ontario and British Columbia'),flex:t('Mỹ · Có thể cần đến văn phòng','US · May require office attendance'),west:t('Yêu cầu quyền làm việc tại Mỹ · Xem khu vực','US work authorization · Check eligible regions'),vn:t('Việt Nam','Vietnam'),th:t('Thái Lan','Thailand')
   })
   const types={part:t('Bán thời gian','Part-time'),project:t('Freelance / Hợp đồng','Freelance / Contract'),regular:t('Tuyển dụng','Employment')}
   const pay=j=>{
    if(!j.rate)return j.id===2259130?t('Bạn đề xuất giá/giờ','Quote your hourly rate'):t('Chưa công bố thù lao','Pay not disclosed')
    const amount=vi?j.rate.replaceAll(',',' ').replaceAll('.',','):j.rate
    const unit={gbp:t('GBP/năm','GBP/year'),h:t('USD/giờ','USD/hr'),usyr:t('USD/năm · Mỹ','USD/year · US'),usbase:t('USD · Lương cơ bản tại Mỹ','USD · US base salary'),cabase:t('CAD · Lương cơ bản','CAD · Base pay'),base:t('USD · Lương cơ bản','USD · Base pay'),'usd?':t('USD · Chưa rõ kỳ trả','USD · Period unspecified'),'cad?':t('CAD · Chưa rõ kỳ trả','CAD · Period unspecified')}
    return amount+' '+unit[j.unit]
   }
   const workTime=j=>j.hours?j.hours.endsWith('m')?j.hours.slice(0,-1)+t(' giờ/tháng',' h/month'):j.hours.endsWith('t')?j.hours.slice(0,-1)+t(' giờ tổng cộng',' hours total'):j.hours+t(' giờ/tuần',' h/week'):types[j.kind]
   const desc=j=>j.summary?.[vi?0:1]||descriptions[j.id]||''
   const heading=j=>j.title.split(' | ')[0].replace(/\s*[-–]\s*Freelance AI Trainer.*$/i,'').replace(/ - Freelance - US Remote$/,'').replace(/\s*\(US-Based.*$/,'')+(j.id===4606998101?t(' · Tiếng Ý',' · Italian'):'')
   const clean=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')
   const query=clean(q.value.trim()).split(/\s+/)
   const matching=items=>items.filter(x=>{
    const corpus=clean([x.company,x.title,areas[x.area],groups[x.group],x.group,desc(x),pay(x),workTime(x),types[x.kind],x.kind==='part'?'bán thời gian part-time':'',x.kind==='project'?'dự án contract freelance':'',x.area==='global'?'worldwide toàn cầu':'',x.group==='design'?'thiết kế design':'',x.group==='app'?'mobile ứng dụng':'',x.id===5150422?'app javascript typescript':'',x.tag==='vi'?'Vietnam tiếng Việt':''].join(' '))
    return query.every(word=>corpus.includes(word))
   })

   const openForm=async j=>{
    const dialog=e('dialog','','form39')
    const close=btn(t('Đóng','Close'),()=>{if(!dialog.querySelector('iframe')||confirm(t('Đóng biểu mẫu? Nội dung chưa gửi có thể bị mất.','Close this form? Unsaved answers may be lost.')))dialog.close()})
    const label=e('strong',j.company+' · '+j.title)
    label.id='jobTitle39';dialog.setAttribute('aria-labelledby',label.id)
    const top=group('header','top39',label,close),inside=e('section')
    dialog.addEventListener('cancel',ev=>{ev.preventDefault();close.click()})
    dialog.addEventListener('close',()=>dialog.remove(),{once:true})
    dialog.append(top,inside);document.body.append(dialog)
    inside.append(e('strong',pay(j)+' · '+workTime(j)),p((j.company==='Mozilla'&&j.area==='can'?'Canada':areas[j.area]||j.place)),p(desc(j)))
    if(j.group==='training')inside.append(p(t('Dự án huấn luyện AI. Mức trả và số giờ thực tế phụ thuộc vào kết quả đánh giá, nơi ở và lượng tác vụ.','AI training project. Actual pay and hours depend on qualifications, location and task availability.')))
    if(j.unit==='h'&&j.id!==4857878101)inside.append(p(t('Mức nhà tuyển dụng công bố, cần xác nhận khi nhận đề nghị.','Posted rate. Confirm the agreed amount in your offer.')))
    if(!me.handle)inside.append(p(t('Đăng nhập VieVot để mở hồ sơ ứng tuyển.','Sign in to VieVot to continue.')),a(t('Đăng nhập','Sign in'),'/login','vvstart'))
    else if(!me.completion.ready)inside.append(p(t('Hoàn thành hồ sơ VieVot trước khi ứng tuyển.','Complete your VieVot profile before applying.')),a(t('Hoàn thành hồ sơ','Complete profile'),'/profile','vvstart'))
    else{
     inside.append(p(t('Nhà tuyển dụng nhận hồ sơ qua Greenhouse ngay trong cửa sổ này. Khi mở biểu mẫu, trình duyệt kết nối với Greenhouse. VieVot không gửi thay bạn, lưu câu trả lời hay xử lý tiền công.','The employer receives your application via Greenhouse in this window. Opening the form connects your browser to Greenhouse. VieVot does not submit for you, store your answers or process compensation.')))
     if(j.company==='Canonical')inside.append(p(t('Canonical yêu cầu bạn tự viết câu trả lời, không sử dụng AI. Có các đợt gặp mặt trực tiếp trong năm.','Canonical requires answers in your own words without AI and periodic in-person meetings.')))
     inside.append(p(t('Dùng thanh điền nhanh để sao chép hoặc kéo thông tin đã lưu. Kiểm tra điều kiện, nhấn “Submit application” rồi chờ xác nhận.','Use the quick-fill bar to copy or drag saved details. Check eligibility, select “Submit application” and wait for confirmation.')))
     const note=p('');note.setAttribute('role','status')
     const launch=btn(t('Mở biểu mẫu tại đây','Open form here'),async()=>{
      note.textContent=t('Đang kiểm tra tin…','Checking opening…')
      let target
      try{target=await api('jobs-direct?job='+j.id)}catch(ex){
       if(ex.message==='expired'||ex.message==='invalid')note.textContent=t('Tin đã thay đổi hoặc ngừng tuyển. Vui lòng tải lại danh sách.','This opening has changed or closed. Refresh the list.')
       else note.textContent=t('Chưa xác nhận được tình trạng tin. Hãy thử lại sau.','Unable to verify the opening. Please retry later.')
       return
      }
      if(!dialog.open||target.id!==j.id||!/^https:\/\/job-boards\.(?:eu\.)?greenhouse\.io\/(velir|b12|amaehealth|goodinside|agency|implicit|newlabcareers|cofertility|lockwood|craftsman|springboardmentors|flex|hugeinc|dept|humansignal|canonical|wikimedia|grafanalabs|gitlab|costar|correlationone|generalassembly|nttdatausa|agencywithin|udacity|housebuyersofamerica|alphalion|mozilla|twilio|codepath|hook|atariinc|nex|sponsorsforeducationalopportunity|heygen|doxim|tubescience52|bungie|enumerate|sociallyin|carrotfertility|alphasense|reddit|unknownworlds|axios|oliver|teravision|datacamp|lumimeds|counterpart|osano|openmined|mirakllabs|sonyinteractiveentertainmentglobal|affirm)\/jobs\/[0-9]+$/.test(target.url)||!target.url.endsWith('/'+j.id))return
      const frame=e('iframe')
      frame.setAttribute('sandbox','allow-scripts allow-forms allow-same-origin')
      frame.setAttribute('allow',"camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'; clipboard-read 'none'; clipboard-write 'none'")
      frame.referrerPolicy='no-referrer';frame.title=label.textContent;frame.src=target.url
      const hint=e('small',t('Biểu mẫu của nhà tuyển dụng · Greenhouse · Nếu không tải được, hãy đóng và thử lại.','Employer form · Greenhouse · If unavailable, close and retry.'))
      inside.replaceChildren(applications.tools(),hint,frame);inside.className='loaded39'
     },'vvstart')
     const edit=a(t('Thiết lập hồ sơ ứng tuyển','Set up application profile')+' ↗','/profile/?application=1','edit44');edit.target='_blank';edit.rel='noopener noreferrer';inside.append(row(launch,edit),note)
    }
    dialog.showModal()
   }
   if(!result)list.before(p(t('Tạm thời chưa tải được việc quốc tế. Hãy tải lại trang.','Could not load international openings. Please reload.')))
   let openings=matching(result?.items||[])
   if(openings.length){
    const linked=openings.find(j=>String(j.id)===Q.get('opening'))
    if(linked)openForm(linked)
    else if(Q.has('opening'))list.before(p(t('Tin này không còn trong danh sách hiện tại.','This role is no longer available.')))
    const pane=e('section','','direct39'),controls=row(),filters=row(),counter=e('small'),cards=e('div','','grid22')
    if(me.handle)pane.append(a(t('Hồ sơ ứng tuyển','Application profile')+' →','/profile/?application=1','edit44'))
    counter.setAttribute('role','status')
    const select=(name,values)=>{
     const id='filter40'+name
     const input=e('select');input.id=id
     for(const [key,label] of Object.entries(values))input.append(new Option(label,key))
     input.setAttribute('aria-label',values.any)
     if(Object.hasOwn(values,Q.get(name)))input.value=Q.get(name)
     filters.append(input)
     return input
    }
    const type=select('schedule',{any:t('Mọi hình thức','All work types'),part:types.part,project:types.project,regular:types.regular})
    const money=select('rate',{any:t('Mọi mức trả','Any pay'),published:t('Có công bố mức trả','Pay disclosed'),hour:t('Trả theo giờ','Hourly')})
    const region=select('region',{any:t('Mọi khu vực','All locations'),global:t('Chỉ toàn cầu','Worldwide only'),vi:t('Yêu cầu tiếng Việt','Vietnamese required')})
    let active=Object.hasOwn(groups,Q.get('field'))?Q.get('field'):'all'
    const clear=btn(t('Xóa bộ lọc','Reset filters'),()=>{type.value=money.value=region.value='any';active='all';draw()},'reset40')
    filters.append(clear)
    const draw=()=>{
     const rows=openings.filter(j=>(active==='all'||j.group===active)&&(type.value==='any'||j.kind===type.value)&&(money.value==='any'||(money.value==='hour'?j.unit==='h':!!j.rate))&&(region.value==='any'||(region.value==='vi'?j.tag==='vi':j.area==='global')))
     const params=new URLSearchParams(location.search)
     for(const [name,value] of Object.entries({field:active,schedule:type.value,rate:money.value,region:region.value})){
      if(value==='all'||value==='any')params.delete(name)
      else params.set(name,value)
     }
     params.delete('opening');const qs=params.toString()
     history.replaceState(null,'',location.pathname+(qs?'?'+qs:'')+location.hash)
     clear.hidden=active==='all'&&[type,money,region].every(x=>x.value==='any')
     counter.textContent=rows.length+t(' tin tuyển dụng · ',' listings · ')+rows.filter(x=>x.rate).length+t(' tin công bố mức trả',' with disclosed pay')
     for(const button of controls.querySelectorAll('button')){
      button.setAttribute('aria-pressed',String(active===button.value))
      button.classList.toggle('active25',active===button.value)
     }
     cards.replaceChildren()
     if(!rows.length)cards.append(p(t('Không có tin phù hợp. Thử bỏ một bộ lọc.','No matches. Try removing a filter.')))
     for(const j of rows){
      const card=box(e('small',j.company.trim()+' · '+groups[j.group]),h(heading(j)),e('strong',pay(j),'pay40'+(j.rate?'':' nodata40')),e('div',workTime(j),'hours40'),p(desc(j)),e('span',(j.company==='Mozilla'&&j.area==='can'?'Canada':areas[j.area]||j.place)))
      card.append(btn(t('Xem và ứng tuyển','View and apply')+' →',()=>openForm(j),'chip25'))
      cards.append(card)
     }
    }
    for(const [key,value] of Object.entries(groups)){
     const button=btn(value,()=>{active=key;draw()},'chip25')
     button.value=key;controls.append(button)
    }
    for(const field of [type,money,region])field.onchange=draw
    filters.classList.add('filters40')
    pane.append(controls,filters,counter,cards);list.before(pane);draw()
    // Reconcile a restored tab without navigating away from an application or a search.
    let checkedAt=Date.now(),pending=false
    const available=()=>pane.isConnected&&!document.hidden&&!document.querySelector('dialog[open]')
    const resume=async()=>{
     if(pending||!available()||Date.now()-checkedAt<300000)return
     pending=true
     try{
      const next=await readJobs()
      if(!available()||!Array.isArray(next?.items))return
      const latest=matching(next.items)
      checkedAt=Date.now()
      if(latest.length===openings.length&&latest.every((j,i)=>j.id===openings[i].id&&j.checked===openings[i].checked))return
      openings=latest
      draw()
     }finally{pending=false}
    }
    document.addEventListener('visibilitychange',resume)
    window.addEventListener('pageshow',resume)
    window.addEventListener('focus',resume)
   }
  }


  const selection=await api('jobs-world').catch(()=>null)
  for(const j of selection?.items||[]){
   const phrase=(Q.get('q')||'').toLowerCase().trim()
   if(phrase&&!(j.title+' '+j.company+' '+(j.summary||'')+' '+(j.format?.includes('link')?'portfolio ':'')+(/design/i.test(j.title)?' thiết kế design':' app web')).toLowerCase().includes(phrase))continue
   const content=e('div')
   const open=btn(t('Xem yêu cầu','View requirements'),async()=>{
    if(!gate())return
    const x=await api('jobs-world?job='+j.id)
    const status={queued:t('Đang chờ gửi','Queued'),sending:t('Đang chờ xác nhận gửi','Awaiting confirmation'),accepted:t('Google đã nhận lệnh gửi. Đang chờ nhà tuyển dụng phản hồi.','Accepted by Google. Awaiting employer reply.'),uncertain:t('Chưa rõ kết quả gửi','Delivery uncertain'),changed:t('Tin đã thay đổi, chưa gửi.','Listing changed, not sent.'),expired:t('Hồ sơ hết hạn trong hàng đợi.','Queue entry expired.')}
    content.replaceChildren(p(x.body),p(t('Hồ sơ sẽ gửi qua Gmail Viera. Nhà tuyển dụng trả lời trực tiếp cho bạn.','Viera Gmail sends your application. The employer replies directly to you.')))
    if(x.status)return content.append(p(status[x.status]||x.status))
    if(!x.verified)return content.append(p(t('Vui lòng đăng nhập lại bằng Google với địa chỉ Gmail để xác minh địa chỉ trả lời.','Sign in again with Google using Gmail to verify your reply address.')))
    content.append(p(t('Gửi đến ','Send to ')+x.recipient),p(t('Tiêu đề · ','Subject · ')+x.subject),p(j.requirements),form([['reply',t('Gmail đã dùng để đăng nhập','Gmail used to sign in'),'email',160],['note',t('Thư ứng tuyển theo yêu cầu bên trên','Cover note addressing the requirements above'),'area',3900],...(x.format.startsWith('cv')?[['cv',t('CV dạng văn bản, tối thiểu 100 ký tự','Plain text résumé, at least 100 characters'),'area',3800]]:[])],t('Xem lại trước khi gửi','Review application'),async d=>{
     if(x.format.includes('link')&&!/https:\/\/[^\s]+/i.test(d.note))return alert(t('Nhớ kèm đường dẫn HTTPS theo yêu cầu.','Include the requested HTTPS link.'))
     if(d.cv&&d.cv.trim().length<100)return alert(t('CV cần tối thiểu 100 ký tự.','Please enter at least 100 characters in your résumé.'))
     if(d.note.trim().length<90)return alert(t('Cần ít nhất 90 ký tự.','Write at least 90 characters.'))
     if(!confirm(t('Tôi trực tiếp ứng tuyển và đồng ý gửi tên, địa chỉ Gmail cùng nội dung dưới đây tới ','I am applying personally and consent to send my name, Gmail and the following message to ')+x.recipient+'\n\n'+me.name+'\n'+d.reply+'\n\n'+d.note+(d.cv?'\n\nCV\n'+d.cv:'')))return
     try{
      await api('jobs-world',{...d,job:j.id,consent:true,revision:x.revision})
      content.replaceChildren(p(t('Đã xếp hàng. Mở lại để kiểm tra kết quả gửi.','Queued. Reopen to check status.')))
     }catch(ex){if(ex.message==='reply37')return alert(t('Địa chỉ Gmail không trùng với phiên đăng nhập.','Use the Gmail address you signed in with.'));throw ex}
    }))
   })
   list.append(box(e('small',j.scope==='SE'?'Arbetsförmedlingen · '+j.end.slice(0,10):'Hacker News · '+date(j.created)),h(j.title),p(j.company+' · '+(j.scope==='SE'?[t('Thụy Điển','Sweden'),j.town,j.mode].filter(Boolean).join(' · '):j.scope==='anywhere'?t('Từ xa toàn cầu','Worldwide remote'):t('Từ xa tại nhiều quốc gia','Remote in many countries'))),p(t('Nộp qua email trên VieVot. Hợp đồng và thanh toán do hai bên thỏa thuận.','Apply here by email. Contract and payment are arranged directly.')),open,content))
  }
 }

 if(kind==='product'&&!Q.has('mine')&&!Q.has('q')&&!pageOffset){
  if(!Q.has('cat')||['tools','design'].includes(Q.get('cat')))list.append(palette32())
  if(!data.items.length&&!Q.has('preview'))displays25(list)
 }
 if(!list.childElementCount&&!M.querySelector('.direct39')){
 const copy=Q.has('q')||Q.has('mine')||pageOffset?t('Chưa có tin phù hợp.','No matching listings.'):kind==='job'?t('Chưa có việc đang nhận hồ sơ trực tiếp.','No openings currently accepting applications here.'):kind==='contest'?t('Chưa có cuộc thi đang nhận bài.','No contests accepting entries yet.'):t('Chưa có nội dung phù hợp.','No matching entries yet.')
 const whatsNext=['job','contest'].includes(kind)
 list.append(box(h(copy),p(whatsNext?t('Trong lúc chờ, hãy chia sẻ sản phẩm để người cần hợp tác có thể xem và liên hệ với bạn.','Share a product so potential collaborators can try it and reach you.'):t('Đăng sản phẩm của bạn hoặc gặp gỡ các thành viên.','Share what you built or meet other members.')),row(a(t('Đăng sản phẩm','Add a product'),newProduct,'vvstart'),a(t('Tìm cộng sự','Find collaborators'),'/people/'),a(t('Hợp tác','Partner with us'),'/partners/'))))
 }
 pages(80,data.items.length);return
}
const x=data.items[0];if(!x)return M.append(empty())
if(x.mine&&!me.visible)return M.append(box(h(x.title),p(x.body),a(t('Hồ sơ đang ẩn','Profile is hidden'),'/profile'),btn(t('Gỡ bài','Remove post'),async()=>{if(confirm(t('Gỡ bài này?','Remove this post?'))){await api('remove',{id:x.id});location.href='/profile'}})))
const card=box(row(author(x),e('small',x.category)),h(x.title),p(x.body),x.deadline&&p(t('Hạn ','Deadline ')+date(x.deadline)))
M.append(card)
if(kind==='product'){
 const metric=type=>{if(me.handle&&!x.mine)api('slot-metric',{id:x.id,type}).catch(()=>{})}
 card.classList.add('detail25');if(!x.paused&&(x.renew||x.until>Date.now()))card.append(share32(x.title,url(x)))
 if(x.cover25)card.prepend(cover25(x))
 card.append(row(...flags(x),x.version&&e('small','v'+x.version)))
 if(x.mine)card.append(a(t('Quản lý gian & API','Studio & API'),productHub))
 if(x.demo&&!x.paused&&(x.renew||x.until>Date.now())){
  const live=trial(x.demo,x.title,()=>metric('opens'))
  card.append(live)
  const check=()=>{if(x.renew||Date.now()<x.until)return;live.replaceChildren(e('small',t('Đã hết hạn','Expired')))}
  setInterval(check,3000)
  let checking=false
  setInterval(async()=>{if(document.hidden||checking||!live.querySelector('iframe'))return
   checking=true
   try{const update=await api('feed?kind=product&item='+x.id);if(update.items[0]?.rev!==x.rev){live.replaceChildren();location.reload()}}
   catch{live.replaceChildren()}finally{checking=false}
  },20000)
 }
 card.addEventListener('click',ev=>{if(ev.target.closest('a[href^="/messages"]'))metric('contacts')})
}
if(me.handle&&!x.mine)card.append(btn(t('Báo cáo','Report'),async()=>{const reason=prompt(t('Lý do báo cáo','Reason for report'));if(reason){await api('report',{id:x.id,reason});card.append(p(t('Đã gửi báo cáo','Reported')))}}))
const form32=approved32(x)
if(['job','contest'].includes(kind)&&x.deadline>Date.now())card.append(share32(x.title,url(x)))
if(form32&&me.handle&&!x.mine&&x.deadline>Date.now()&&(kind==='contest'||gate()))card.append(partner32(x,form32))
if(x.video)card.append(btn(t('▶ Phát video YouTube','▶ Play YouTube video'),()=>{let frame=e('iframe');frame.title=x.title;frame.src='https://www.youtube-nocookie.com/embed/'+x.video+'?autoplay=1';frame.allow='autoplay; fullscreen';frame.referrerPolicy='strict-origin';card.querySelector('.play22').replaceWith(frame)},'play22'))
const remove=i=>btn(t('Gỡ','Remove'),async()=>{if(confirm(t('Gỡ nội dung này?','Remove this content?'))){await api('remove',{id:i});location.href=i===x.id?({job:'/jobs',contest:'/contests',post:'/community',product:'/products/'})[kind]:location.href}})
if(me.handle){
 card.append(row(btn((x.liked?'♥ ':'♡ ')+x.likes,async()=>{await api('like',{target:x.id,on:!x.liked});location.reload()}),x.mine?remove(x.id):contact(x.handle)))
 if(!form32&&kind==='job'&&!x.mine&&x.deadline>Date.now()&&gate())await applications.native(card,x)
 if(!form32&&kind==='contest'&&!x.mine&&x.deadline>Date.now())card.append(a(t('Dự thi bằng video','Enter with video'),'/publish?kind=post&parent='+x.id,'vvstart'))
}else{
 const to=encodeURIComponent(url(x))
 card.append(row(a(t('Đăng nhập','Log in'),'/login/?back='+to),a(t('Tham gia VieVot','Join VieVot'),'/register/?back='+to,'vvstart')))
}
async function thread(type,container,render){
 let offset=0
 const more=btn(t('Xem thêm','Load more'),load)
 const seen=new Set()
 async function load(){
  const result=await api('feed?'+new URLSearchParams({kind:type,parent:item,offset}))
  for(const r of result.items)if(!seen.has(r.id)){seen.add(r.id);container.append(render(r))}
  offset+=result.items.length
  if(result.items.length===80)container.after(more);else more.remove()
 }
 await load()
}
if(kind==='contest'){
 M.append(h(t('Bài dự thi','Entries')))
 await thread('post',grid(),desc)
}
M.append(h(t('Bình luận','Comments')))
if(me.handle)M.append(form([['body',t('Viết bình luận','Leave a comment'),'area',600]],t('Gửi','Post'),async d=>{await api('comment',{...d,target:x.id});location.reload()}))
const comments=e('div');M.append(comments)
await thread('comment',comments,c=>box(row(author(c),e('small',date(c.created)),c.mine&&remove(c.id)),p(c.body)))
})().catch(()=>{document.querySelector('#page').append('Không tải được dữ liệu. / Could not load data.')})

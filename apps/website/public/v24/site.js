'use strict';
(async()=>{
const vi=localStorage.vievotLang==='vi',t=(a,b)=>vi?a:b,M=document.querySelector('#page'),path=window.vvPath,Q=new URLSearchParams(location.search)
const e=(tag,s='',c='')=>Object.assign(document.createElement(tag),{textContent:s,className:c})
const a=(s,href,c='')=>Object.assign(e('a',s,c),{href}),p=s=>e('p',s),h=s=>e('h2',s)
function group(tag,cls,...nodes){const g=e(tag,'',cls);g.append(...nodes.filter(Boolean));return g}
const box=(...ns)=>group('article','',...ns),row=(...ns)=>group('div','row22',...ns)
const err=e('p','','alert22');err.role='alert'
function fail(ex){err.textContent=({cookies:t('Cho phép cookie phân vùng để đăng nhập.','Allow partitioned cookies to sign in.'),expired:t('Phiên xác nhận đã hết hạn. Hãy tải lại trang.','Sign-in expired. Reload the page.'),NotAllowedError:t('Đã hủy hoặc hết thời gian. Hãy thử lại.','Cancelled or timed out. Try again.'),cannot_message:t('Hiện không thể gửi tin nhắn đến tài khoản này.','You cannot message this account right now.'),incorrect:t('Sai thông tin đăng nhập.','Incorrect credentials.'),profile:t('Cần hồ sơ công khai đầy đủ.','Complete and publish your profile.'),taken:t('Tên đã được dùng.','Username taken.'),rate:t('Vui lòng thử lại sau.','Try later.'),quota:t('Đã dự thi hoặc hết lượt tháng này.','Already entered or out of entries.'),duplicate:t('Đã ứng tuyển.','Already applied.')})[ex.message]||t('Kiểm tra dữ liệu và thử lại.','Check your input and try again.');err.scrollIntoView({block:'nearest'})}
function btn(s,fn,c=''){let b=e('button',s,c);b.type='button';b.onclick=async()=>{b.disabled=true;try{await fn()}catch(ex){fail(ex)}finally{b.disabled=false}};return b}
const api=window.vvApi
const me=await api('me');window.vievotShell(me)
document.querySelector('.vvfoot').append(a(t('Hợp tác','Partnerships'),'/partners'),a(t('Quyền riêng tư','Privacy'),'/privacy'),a(t('Khảo sát','Surveys'),'/surveys'))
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
const names={post:t('Bài viết','Posts'),product:t('Sản phẩm','Products'),job:t('Việc làm','Jobs'),contest:t('Cuộc thi','Contests')}
const url=x=>({post:'/community?post=',product:'/products/?item=',contest:'/contests/?item=',job:'/jobs/?item='})[x.kind]+x.id
const contact=(u,s=t('Nhắn tin','Message'))=>a(s,'/messages?to='+u,'vvstart')
const author=x=>a('@'+x.handle,'/people/?slug='+x.handle)
const desc=x=>box(row(e('small',x.category),author(x)),a(x.title,url(x),'name22'),p(x.body.slice(0,220)),x.deadline?e('small',t('Hạn ','Closes ')+date(x.deadline)):e('small','♡ '+x.likes))
const grid=()=>{let x=e('div','','grid22');M.append(x);return x}
const empty=()=>p(t('Chưa có nội dung ở mục này.','No entries here yet.'))
if(path==='/login'||path==='/register'){
 const reg=path==='/register',s=reg?t('Tạo tài khoản','Create account'):t('Đăng nhập','Sign in');title(s)
 if(me.handle)return M.append(a('@'+me.handle,'/profile'))
const googleArea=e('div'),help=p(t('Đang tải Google…','Loading Google…'))
 const finish=async(flow,credential)=>{
  await api('auth/finish',{flow,credential})
  location.replace('/profile/')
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
 title(t('Khảo sát','Surveys'));if(!gate(false))return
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
  if(!x.blocked&&peer&&gate())panel.append(form([['body',t('Nội dung','Message'),'area',2000]],t('Gửi tin','Send'),async d=>{await api('message',{...d,target});location.reload()}))
 }
 const msgs=e('div');M.append(msgs)
 const read=async()=>{if(document.hidden)return;const x=await api('messages?'+new URLSearchParams({to,offset:pageOffset}));compose(x);msgs.replaceChildren(...x.items.map(m=>box(row(contact(m.handle,(m.mine?'→ ':'← ')+'@'+m.handle),e('small',date(m.created))),p(m.body))));if(!msgs.childElementCount)msgs.append(empty());M.querySelector('.msgNav')?.remove();pages(150,x.items.length,'msgNav')}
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
 p(t('Đăng nhập Google sẽ điền tên và ảnh vào hồ sơ riêng. VieVot lưu mã nhận dạng Google đã băm, không lưu mật khẩu Google. Với khóa truy cập, thiết bị giữ khóa riêng. Trang web tĩnh được phân phối qua GitHub Pages.','Google sign-in fills your private profile with your name and picture. VieVot stores a hashed Google identifier and never stores Google passwords. Your authenticator holds your private passkey. GitHub Pages delivers the static site.')),
 p(t('VieVot dùng cookie đăng nhập trong 7 ngày. Bạn có thể ẩn hồ sơ và gỡ bài. Bài đăng và bình luận là công khai. Không đưa thông tin nhạy cảm vào bài đăng.','Sign-in cookies last 7 days. You can hide your profile and remove your posts. Posts and comments are public. Keep sensitive data out of posts.')),
 p(t('Cloudflare lưu tài khoản, tin nhắn và hồ sơ ứng tuyển. Tin nhắn dành cho hai bên, hồ sơ ứng tuyển dành cho người nộp và chủ tin. Không có mã hóa đầu cuối. Liên hệ để yêu cầu xóa dữ liệu hoặc báo cáo vi phạm.','Cloudflare stores accounts, messages and applications. Messages are for participants, applications for the applicant and listing owner. There is no end-to-end encryption. Contact us for deletion or abuse reports.')),
 p(t('Trang khảo sát dùng quốc gia kết nối do Cloudflare cung cấp. VieVot chỉ gửi mã quốc gia và loại thiết bị tới RevOpinion để lấy danh sách. Video chỉ kết nối YouTube khi bạn nhấn phát.','Surveys use the network country supplied by Cloudflare. Only the country code and device class are sent to RevOpinion for listings. YouTube connects when you play a video.'))]:[p(t('Tổ chức cuộc thi, tìm cộng sự hoặc giới thiệu sản phẩm. Gửi mục tiêu, phạm vi, thời gian dự kiến và ngân sách để chúng tôi cùng trao đổi.','Organize a challenge, find collaborators or showcase your product. Tell us your goals, scope, dates and budget.'))]),a('vieralab.com@gmail.com','mailto:vieralab.com@gmail.com')));return
}

const kind=path==='/products/'?'product':path.startsWith('/contests')||Q.get('tab')==='contest'?'contest':path==='/community'?'post':'job'
const item=path.split('/')[2]||Q.get('item')||Q.get('post')||''
title(names[kind])
const qs=new URLSearchParams({kind,item,offset:item?0:pageOffset});for(const k of ['mine','following'])if(Q.has(k)&&me.handle)qs.set(k,'1')
if(!item&&Q.get('q'))qs.set('q',Q.get('q').slice(0,100))
const data=await api('feed?'+qs)
if(!item){
 const q=e('input');q.type='search';q.maxLength=100;q.value=(Q.get('q')||'').slice(0,100);q.placeholder=t('Tìm theo tên, danh mục…','Search by name or category…')
 M.append(row(a(t('Đăng mới','Create'),'/publish?kind='+kind,'vvstart'),kind==='job'&&a(t('Khảo sát →','Surveys →'),'/surveys'),me.handle&&a(t('Của tôi','Mine'),path+'?mine=1'),a(t('Tất cả','All'),path)),q)
 let list=grid()
 const search=e('form');search.className='row22';q.before(search)
 const go=e('button',t('Tìm tất cả','Search all'),'vvstart')
 search.append(q,go);search.onsubmit=ev=>{
  ev.preventDefault();const query=new URLSearchParams(Q);query.delete('offset')
  if(q.value.trim())query.set('q',q.value.trim());else query.delete('q')
  location.assign(path+'?'+query)
 }
 list.replaceChildren(...data.items.map(desc));if(!data.items.length)list.append(empty())
 pages(80,data.items.length);return
}
const x=data.items[0];if(!x)return M.append(empty())
if(x.mine&&!me.visible)return M.append(box(h(x.title),p(x.body),a(t('Hồ sơ đang ẩn','Profile is hidden'),'/profile'),btn(t('Gỡ bài','Remove post'),async()=>{if(confirm(t('Gỡ bài này?','Remove this post?'))){await api('remove',{id:x.id});location.href='/profile'}})))
const card=box(row(author(x),e('small',x.category)),h(x.title),p(x.body),x.deadline&&p(t('Hạn ','Deadline ')+date(x.deadline)))
M.append(card)
if(x.video)card.append(btn(t('▶ Phát video YouTube','▶ Play YouTube video'),()=>{let frame=e('iframe');frame.title=x.title;frame.src='https://www.youtube-nocookie.com/embed/'+x.video+'?autoplay=1';frame.allow='autoplay; fullscreen';frame.referrerPolicy='strict-origin';card.querySelector('.play22').replaceWith(frame)},'play22'))
const remove=i=>btn(t('Gỡ','Remove'),async()=>{if(confirm(t('Gỡ nội dung này?','Remove this content?'))){await api('remove',{id:i});location.href=i===x.id?({job:'/jobs',contest:'/contests',post:'/community',product:'/products/'})[kind]:location.href}})
if(me.handle){
 card.append(row(btn((x.liked?'♥ ':'♡ ')+x.likes,async()=>{await api('like',{target:x.id,on:!x.liked});location.reload()}),x.mine?remove(x.id):contact(x.handle)))
 if(kind==='job'&&!x.mine&&x.deadline>Date.now()&&gate())card.append(form([['body',t('Đề xuất của bạn','Your proposal'),'area',1800]],t('Ứng tuyển','Apply'),async d=>{await api('apply',{...d,target:x.id});location.href='/desk'}))
 if(kind==='contest'&&!x.mine&&x.deadline>Date.now())card.append(a(t('Dự thi bằng video','Enter with video'),'/publish?kind=post&parent='+x.id,'vvstart'))
}else gate(false)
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

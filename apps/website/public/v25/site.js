'use strict';
(async()=>{
const vi=localStorage.vievotLang==='vi',t=(a,b)=>vi?a:b,M=document.querySelector('#page'),path=window.vvPath,Q=new URLSearchParams(location.search)
const e=(tag,s='',c='')=>Object.assign(document.createElement(tag),{textContent:s,className:c})
const a=(s,href,c='')=>Object.assign(e('a',s,c),{href}),p=s=>e('p',s),h=s=>e('h2',s)
function group(tag,cls,...nodes){const g=e(tag,'',cls);g.append(...nodes.filter(Boolean));return g}
const box=(...ns)=>group('article','',...ns),row=(...ns)=>group('div','row22',...ns)
const err=e('p','','alert22');err.role='alert'
function fail(ex){err.textContent=({locked:t('Tài khoản đang bị khóa. Vui lòng liên hệ quản trị viên VieVot.','Account locked. Contact a VieVot administrator.'),space:t('Không đủ dung lượng hoặc không thể gửi cho người nhận.','Not enough free space or recipient unavailable.'),incomplete:t('Tệp chưa hoàn tất. Vui lòng gửi lại.','Upload incomplete. Please retry.'),format:t('Kiểm tra định dạng hoặc dung lượng tệp.','Check file size and type.'),paused:t('Tính năng đang tạm dừng.','Temporarily paused.'),domain:t('Cần URL HTTPS hợp lệ, không kèm thông tin đăng nhập, tham số hoặc mã truy cập.','Use HTTPS without credentials, query or tokens.'),dns:t('Chưa thấy bản ghi TXT. Hãy thử lại sau khi DNS cập nhật.','TXT record not found. Retry after DNS propagation.'),billing:t('Đã đủ 100 nhà sáng tạo. Chưa mở thu phí.','All 100 founder places are taken. Billing remains off.'),one_slot:t('Bạn đã có gian hàng. Hãy chỉnh sửa tại Gian hàng & API.','You already have a listing. Edit it in Studio & API.'),changed:t('Dữ liệu đã thay đổi. Hãy tải lại trang.','Content changed. Reload the page.'),cookies:t('Cho phép cookie phân vùng để đăng nhập.','Allow partitioned cookies to sign in.'),expired:t('Phiên xác nhận đã hết hạn. Hãy tải lại trang.','Sign-in expired. Reload the page.'),NotAllowedError:t('Đã hủy hoặc hết thời gian. Hãy thử lại.','Cancelled or timed out. Try again.'),cannot_message:t('Hiện không thể gửi tin nhắn đến tài khoản này.','You cannot message this account right now.'),incorrect:t('Sai thông tin đăng nhập.','Incorrect credentials.'),profile:t('Cần hồ sơ công khai đầy đủ.','Complete and publish your profile.'),taken:t('Tên đã được dùng.','Username taken.'),rate:t('Vui lòng thử lại sau.','Try later.'),quota:t('Đã dự thi hoặc hết lượt tháng này.','Already entered or out of entries.'),duplicate:t('Đã ứng tuyển.','Already applied.')})[ex.message]||t('Kiểm tra dữ liệu và thử lại.','Check your input and try again.');err.scrollIntoView({block:'nearest'})}
function btn(s,fn,c=''){let b=e('button',s,c);b.type='button';b.onclick=async()=>{b.disabled=true;try{await fn()}catch(ex){fail(ex)}finally{b.disabled=false}};return b}
const api=window.vvApi
const fold42=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d')
const topics42={general:t('Trải nghiệm chung','Overall experience'),jobs:t('Việc làm','Jobs'),contests:t('Cuộc thi','Contests'),people:t('Tìm cộng sự','Find talent'),products:t('Sản phẩm','Products'),bug:t('Báo lỗi','Report an issue')}
const me=await api('me');window.vievotShell(me)
const canBrand86=me.admin===1
const byline86=t('Đăng với tư cách VieVot','Publishing as VieVot')
const badge86=()=>e('strong',byline86,'tag25')
const official86=x=>e('strong','VieVot','tag25')
const confirm86=name=>confirm(t('Đăng công khai dưới danh nghĩa VieVot?','Publish publicly as VieVot?')+'\n'+name)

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
const names={post:t('Bài viết','Posts'),product:t('Sản phẩm','Products'),job:t('Việc làm','Jobs'),contest:t('Cuộc thi','Contests')}
const url=x=>({post:'/community?post=',product:'/products/?item=',contest:'/contests/?item=',job:'/jobs/?item='})[x.kind]+x.id
const contact=(u,s=t('Nhắn tin','Message'))=>a(s,'/messages?to='+u,'vvstart')
const author=x=>x.official?official86(x):a(x.name&&/^g_[a-f0-9]{12}$/.test(x.handle)?x.name:'@'+x.handle,'/people/?slug='+x.handle)
const desc=x=>box(row(e('small',x.category),author(x)),a(x.title,url(x),'name22'),p(x.body.slice(0,220)),x.deadline?e('small',t('Hạn ','Closes ')+date(x.deadline)):e('small','♡ '+x.likes))
const grid=()=>{let x=e('div','','grid22');M.append(x);return x}
const empty=()=>p(t('Chưa có nội dung ở mục này.','No entries here yet.'))
const origin25='https://vievot-api.vieralab-com.workers.dev'
const productHub='/products/?keys=1',newProduct='/products/?rent=1'
const cats={design:t('Thiết kế','Design'),tools:t('Công cụ','Tools'),ai:'AI',games:'Game',learn:t('Giáo dục','Education'),other:t('Khác','Other')}
const tags={team:t('Mời hợp tác','Open to collaboration'),sale:t('Đang bán','For sale'),fund:t('Kêu gọi đầu tư','Raising funds')}
const flags=x=>[
 ...(x.demo?[e('span',t('Có bản dùng thử','Live demo'),'tag25')]:[]),
 ...(x.flags||'').split(',').filter(k=>Object.hasOwn(tags,k)).map(k=>{
  const badge=purpose94(k,tags[k]);badge.classList.add('tag25');return badge
 })
]
const size25=b=>b<1000000?Math.ceil(b/1000)+' KB':(b/1000000).toFixed(1)+' MB'
function note81(label,headline,copy,...actions){
 const el=box(e('small',label,'kicker81'),h(headline),p(copy),actions.length&&row(...actions))
 el.classList.add('note81')
 return el
}
function icon81(key){
 const mark=e('span','','symbol81');mark.setAttribute('aria-hidden','true')
 const data={user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 016-6h4a6 6 0 016 6v1"/>',product:'<path d="M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10M7 5l9 5"/>',message:'<path d="M5 18 2 21V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3zM7 8h10M7 13h6"/>',work:'<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M2 12q10 4 20 0m-10 1v3"/>',prize:'<path d="M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v1q0 5 5 5m9-6h4v1q0 5-5 5m-4 3v6m-5 1h10"/>',prompt:'<path d="M5 5l7 7-7 7m8 0h7"/>',learn:'<path d="M3 4q5-1 9 2 4-3 9-2v15q-5-1-9 2-4-3-9-2ZM12 6v15"/>',time:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 12h2m4 0h2m-8 4h2m4 0h2"/>'}
 mark.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+data[key]+'</svg>'
 return mark
}
function person81(x){
 const wrap=e('span','','portrait81')
 const fallback=()=>wrap.replaceChildren(icon81('user'))
 if(x.photo){
  const img=e('img');img.alt='';img.referrerPolicy='no-referrer';img.onerror=fallback;img.src=x.photo;wrap.append(img)
 }else fallback()
 return wrap
}
function guideCover81(id){
 const art=e('div','','illustration81 '+id)
 const drawing={
  portfolio:`<rect width="360" height="155" fill="#e4e8fc"/><g transform="rotate(-6 170 86)"><rect x="73" y="24" width="187" height="122" rx="9" fill="#a2a9e0"/><rect x="70" y="20" width="187" height="122" rx="9" fill="#fff"/><circle cx="82" cy="31" r="2.5" fill="#ea947e"/><circle cx="90" cy="31" r="2.5" fill="#e7c278"/><rect x="80" y="41" width="165" height="89" rx="5" fill="#ffe5d3"/><circle cx="183" cy="73" r="22" fill="#fe8862"/><path d="M80 116Q130 42 180 100T245 98V129H80" fill="#6e80d0"/><path d="M80 126Q128 97 175 112T245 79V129H80" fill="#354781"/></g><g transform="rotate(8 259 92)"><rect x="224" y="42" width="64" height="108" rx="10" fill="#202a4a"/><rect x="228" y="46" width="56" height="100" rx="7" fill="white"/><rect x="232" y="52" width="48" height="50" rx="4" fill="#ffe0cb"/><circle cx="255" cy="74" r="12" fill="#ed845e"/><path d="M232 96q10-21 25-9t23-6v21h-48" fill="#5162b6"/><path d="M234 110h42m-42 7h26" stroke="#a3adbf" stroke-width="3"/><rect x="234" y="127" width="44" height="11" rx="5" fill="#374d99"/></g>`,
  brief:`<rect width="360" height="155" fill="#e1f1ec"/><rect x="94" y="25" width="174" height="116" rx="10" fill="#99c7b9" transform="rotate(5 180 77)"/><rect x="89" y="19" width="174" height="116" rx="10" fill="white"/><path d="M110 41h82" stroke="#244f53" stroke-width="7"/><path d="M132 66h107m-107 22h97m-97 22h79" stroke="#c1d7d1" stroke-width="5"/><path d="m109 65 5 5 9-11m-14 28 5 5 9-11m-14 28 5 5 9-11" fill="none" stroke="#16816f" stroke-width="3"/><g transform="translate(284 39) rotate(31)"><rect width="13" height="85" rx="3" fill="#ec8760"/><path d="M0 83h13l-6 15Z" fill="#724e3b"/><path d="M0 10h13" stroke="#f9e5b9" stroke-width="5"/></g>`,
  entry:`<rect width="360" height="155" fill="#f9e9da"/><g transform="rotate(-8 171 73)"><rect x="85" y="16" width="160" height="118" rx="8" fill="#fff"/><rect x="95" y="26" width="140" height="98" rx="4" fill="#df714f"/><path d="M95 115Q153 0 235 104V124H95" fill="#ffcb84"/><circle cx="165" cy="75" r="22" fill="white"/><path d="M159 64v22l17-11Z" fill="#77254f"/></g><g transform="rotate(10 249 100)"><path d="M228 106v44l19-11 18 11v-44" fill="#8c335b"/><circle cx="247" cy="92" r="30" fill="#ffbd54"/><circle cx="247" cy="92" r="23" fill="none" stroke="#fff1c7" stroke-width="2"/><path d="m247 76 5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff1c7"/></g>`}
 art.innerHTML='<svg aria-hidden="true" viewBox="0 0 360 155" preserveAspectRatio="xMidYMid slice">'+drawing[id]+'</svg>'
 return art
}
function guides81(){
 return [
 {id:'portfolio',category:t('Hồ sơ','Portfolio'),title:t('Chọn dự án nào cho hồ sơ của bạn?','Which project belongs in your portfolio?'),summary:t('Dùng một màn hình trước và sau khi sửa để cho thấy cách bạn giải quyết vấn đề.','Use a before-and-after screen to explain how you solved a problem.'),steps:[
 [t('Bắt đầu từ việc bạn muốn nhận','Start with the work you want'),t('Nếu bạn muốn làm ứng dụng di động, hãy chọn một thao tác bạn từng cải thiện trên điện thoại. Ví dụ, khách đặt lịch thường quay lại vì không thấy giờ hẹn trước khi xác nhận.','If you want mobile work, pick one interaction you improved on a phone. For example, customers might go back because they cannot see the appointment time before confirming.')],
 [t('Đặt hai phiên bản cạnh nhau','Compare the two versions'),t('Đánh dấu vị trí hiển thị giờ hẹn trên bản mới. Ghi rõ bạn phụ trách nghiên cứu, thiết kế hay lập trình. Nếu làm cùng nhóm, nêu phần việc của từng người và chỉ dùng hình được phép chia sẻ.','Mark where the new version shows the appointment time. Specify what you researched, designed or built. Credit collaborators and use only screens you can share.')],
 [t('Kết thúc bằng điều đã kiểm tra','End with evidence'),t('Cho người khác thử đổi giờ hẹn. Ghi lại họ tìm thấy bước đổi giờ ở đâu và có cần trợ giúp không. Nếu chưa thử với người dùng, ghi rõ đây là nguyên mẫu.','Ask someone to reschedule. Record where they found the control and whether they needed help. If you have not tested the design, describe it as a prototype.')]],
 label:t('Chỉnh sửa hồ sơ','Edit profile'),url:'/profile/'},
 {id:'brief',category:t('Cộng tác','Collaboration'),title:t('Viết yêu cầu làm web để nhận báo giá','Write a web brief people can quote'),summary:t('Một mẫu ngắn giúp hai bên thống nhất phạm vi, thời hạn và cách bàn giao.','A short template for agreeing on scope, timing and delivery.'),steps:[
 [t('Chọn một kết quả cụ thể','Choose one concrete outcome'),t('Ví dụ, khách xem được lịch trống, chọn khung giờ và nhận xác nhận đặt lịch. Nêu rõ ai cung cấp dữ liệu lịch, nội dung và ảnh.','For example, a customer should see available times, choose one and get a booking confirmation. Name who provides the booking data, copy and images.')],
 [t('Ghi những gì nằm ngoài báo giá','Define what the quote excludes'),t('Nếu chỉ cần giao diện, hãy ghi rõ chưa bao gồm máy chủ, thanh toán và bảo trì. Tách các tính năng tùy chọn để người nhận việc báo giá riêng.','For a design-only project, specify that hosting, payment processing and maintenance are outside the scope. List optional features separately.')],
 [t('Dùng mẫu này khi đăng việc','Use this brief when posting'),t('Mục tiêu của trang …\nCác màn hình cần có …\nTài liệu tôi cung cấp …\nTệp và quyền truy cập cần bàn giao …\nNgân sách, loại tiền và mốc thanh toán …\nNgày hoàn thành và múi giờ …\nTôi sẽ nghiệm thu bằng cách …','Page goal …\nRequired screens …\nMaterials I will supply …\nFiles and access to hand over …\nBudget, currency and milestones …\nDeadline and time zone …\nAcceptance test …')]],
 label:t('Đăng việc','Post a job'),url:'/publish/?kind=job'},
 {id:'entry',category:t('Cuộc thi','Contests'),title:t('Trước khi công khai bài dự thi','Before you share a contest entry'),summary:t('Kiểm tra quyền công bố, tệp gửi và thời hạn trước khi đăng video.','Check publication rights, files and deadlines before posting a video.'),steps:[
 [t('Đọc điều khoản về công bố','Check publication rules'),t('Tìm trong thể lệ các mục về độ tuổi, nơi ở, quyền tác giả, công cụ AI và việc đăng công khai trước khi chấm giải. Nếu yêu cầu tác phẩm chưa từng công bố, hãy giữ bản nháp riêng.','Check age, location, ownership, AI tools and whether public sharing is permitted before judging. If the work must be unpublished, keep your draft private.')],
 [t('Kiểm tra trên thiết bị khác','Review on another device'),t('Đối chiếu dung lượng, định dạng và thời lượng. Nếu gửi liên kết, mở trong cửa sổ riêng tư để kiểm tra quyền xem. So sánh múi giờ của ban tổ chức với giờ địa phương.','Check file size, format and running time. Open shared links in a private window to test access. Compare the organizer’s time zone with your own.')],
 [t('Lưu xác nhận của ban tổ chức','Keep the organizer’s receipt'),t('Lưu mã xác nhận cùng bản đã gửi. Đăng video trong Cộng đồng chỉ là chia sẻ với người xem. Hãy kiểm tra kênh dự thi mà ban tổ chức chỉ định trước khi kết luận bài đã được nhận.','Save the confirmation and submitted file together. A community video is a public post. Check the official entry channel for proof that the organizer received your work.')]],
 label:t('Xem các cuộc thi','Browse contests'),url:'/contests/'}]
}
function guideList81(arr){
 const section=group('section','guides81',h(t('Góc chia sẻ của VieVot','Guides from VieVot')))
 const cards=group('div','guidegrid81')
 for(const g of arr){
  const c=a('','/community/?guide='+g.id,'guide81')
  c.append(guideCover81(g.id),e('small',g.category),e('strong',g.title),p(g.summary),e('span',t('Đọc bài →','Read guide →')))
  cards.append(c)
 }
 section.append(cards)
 return section
}
function readGuide81(g){
 if(!g){title(t('Không tìm thấy bài viết','Guide not found'));M.append(a(t('Về Cộng đồng','Back to community'),'/community/'));return}
 M.classList.add('reading81')
 M.append(a(t('← Cộng đồng','← Community'),'/community/'))
 title(g.title)
 M.append(e('small','VieVot　·　'+g.category,'kicker81'),p(g.summary),guideCover81(g.id))
 g.steps.forEach(([name,body],i)=>M.append(h((i+1)+'. '+name),p(body)))
 const end=row(a(g.label,g.url,'vvstart'),a(t('Các bài hướng dẫn khác','More guides'),'/community/?guide=all'))
 M.append(end)
}

function partner81(){
 const links=[
 ['work',t('Tuyển người theo dự án','Hire for a project'),t('Nêu sản phẩm cần bàn giao, thời hạn, ngân sách và tiêu chí nghiệm thu.','Specify deliverables, deadlines, budget and acceptance criteria.'),t('Đăng việc','Post a job'),'/publish/?kind=job'],
 ['prize',t('Tổ chức cuộc thi','Host a contest'),t('Công bố thể lệ, điều kiện dự thi, quyền sử dụng bài và cách trao giải.','Define eligibility, entry rules, usage rights and how prizes are awarded.'),t('Tạo cuộc thi','Create a contest'),'/publish/?kind=contest'],
 ['product',t('Giới thiệu sản phẩm','Show a product'),t('Đưa bản dùng thử vào gian hàng và cập nhật phiên bản bằng khóa API riêng.','Show a demo in your listing and update releases with its own API key.'),t('Gian hàng và API','Listings and API'),productHub]]
 const cards=grid()
 for(const [key,name,copy,action,href] of links)cards.append(box(icon81(key),h(name),p(copy),a(action+' →',href)))
 M.append(note81(t('Kết nối nguồn tin','Job distribution'),t('Đồng bộ tin của tổ chức','Sync your organization’s listings'),t('Để trao đổi về tích hợp, hãy gửi tên tổ chức, tên miền, lĩnh vực, khu vực tuyển dụng và cách cập nhật hoặc gỡ tin. Không gửi CV, mật khẩu hay khóa API qua email.','For integration enquiries, include your organization, domain, job categories, locations and how listings are updated or removed. Never email résumés, passwords or API keys.'),a('vieralab.com@gmail.com','mailto:vieralab.com@gmail.com'),a(t('Quyền riêng tư','Privacy'),'/privacy/')))
}
function blank81(k){
 const reset=k==='post'?'/community/':k==='product'?'/products/':k==='contest'?'/contests/':'/jobs/'
 if(Q.has('q')||pageOffset||Q.has('cat'))return note81(names[k],t('Chưa tìm thấy kết quả phù hợp','No matches found'),t('Thử từ khóa ngắn hơn hoặc bỏ bộ lọc để xem thêm.','Try a shorter keyword or clear the filters.'),a(t('Xóa bộ lọc','Clear filters'),reset+(Q.has('mine')?'?mine=1':Q.has('following')?'?following=1':''),'vvstart'))
 if(Q.has('following'))return note81(names[k],t('Theo dõi tác giả bạn yêu thích','Follow creators you like'),t('Bài công khai từ những người bạn theo dõi sẽ xuất hiện tại đây.','Public posts from creators you follow will appear here.'),a(t('Tìm cộng sự','Find talent'),'/people/','vvstart'),a(t('Tất cả bài viết','All posts'),'/community/'))
 const label={post:t('Chia sẻ tác phẩm','Share a project'),product:t('Đăng sản phẩm','Add a product'),job:t('Đăng việc','Post a job'),contest:t('Tạo cuộc thi','Create a contest')}[k]
 const hint={post:t('Giới thiệu dự án, vai trò của bạn và điều bạn muốn được góp ý.','Introduce your project, your role and the feedback you want.'),product:t('Chuẩn bị tên, ảnh bìa và địa chỉ dùng thử nếu có.','Prepare a name, cover and optional demo URL.'),job:t('Mô tả việc cần làm, ngân sách và hạn bàn giao.','Describe the task, budget and deadline.'),contest:t('Chuẩn bị thể lệ, tiêu chí chấm và cách trao giải.','Prepare eligibility, judging and prize details.')}[k]
 return note81(names[k],label,hint,a(t('Bắt đầu','Get started'),k==='product'?newProduct:'/publish/?kind='+k,'vvstart'),a(t('Xem tất cả','Show all'),reset))
}

function cover25(x){
 const art=group('div','art25 c'+Object.keys(cats).indexOf(x.category))
 function fallback(){art.classList.add('noart81');art.replaceChildren(icon81('product'))}
 if(x.cover25){
  const img=e('img');img.crossOrigin='anonymous';img.alt=x.title;img.loading='lazy';img.onerror=fallback
  img.src=origin25+'/api/art?id='+x.id;art.append(img)
 }else fallback()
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

function number89(category,n){
 return String(Object.keys(cats).indexOf(category)+1).padStart(2,'0')+'–'+String(n).padStart(2,'0')
}
const goals94={
 team:[t('Mời hợp tác','Collaborate'),'M15 20v-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v1M12 7.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a5 5 0 0 1 4 5v1'],
 sale:[t('Bán sản phẩm','Sell a product'),'M3 4a1 1 0 0 1 1-1h8l9 9a1 1 0 0 1 0 1.5L13.5 21a1 1 0 0 1-1.5 0l-9-9zM9.5 8A1.5 1.5 0 1 1 6.5 8a1.5 1.5 0 1 1 3 0'],
 fund:[t('Kêu gọi đầu tư','Raise funding'),'M3 16l6-6 4 4 8-9M14 5h7v7M3 21h18']
}
function purpose94(k,label=goals94[k][0]){
 const glyph=document.createElementNS('http://www.w3.org/2000/svg','svg')
 glyph.setAttribute('viewBox','0 0 24 24');glyph.setAttribute('aria-hidden','true')
 const path=document.createElementNS(glyph.namespaceURI,'path')
 path.setAttribute('d',goals94[k][1]);glyph.append(path)
 return group('span','purpose94 '+k+'94',glyph,e('span',label))
}
function purposes94(){
 const row=group('div','purposes94',...Object.keys(goals94).map(k=>purpose94(k)))
 row.setAttribute('role','group');row.setAttribute('aria-label',t('Mục đích trưng bày','Showcase goals'))
 return row
}
const goals95=Object.keys(goals94)
const chosen95=goals95.filter(k=>(Q.get('purpose')||'').split(',').includes(k))
function browse95(cat=Q.get('cat'),goals=chosen95,reset=false){
 const q=new URLSearchParams()
 for(const key of ['mine','following','lang',...(reset?[]:['q'])])if(Q.has(key))q.set(key,Q.get(key))
 if(Object.hasOwn(cats,cat))q.set('cat',cat)
 if(goals.length)q.set('purpose',goals.join(','))
 return '/products/'+(q.size?'?'+q:'')
}
function filters95(){
 const tabs=group('nav','tabs89')
 tabs.setAttribute('aria-label',t('Danh mục','Categories'))
 for(const [k,v] of Object.entries({all:t('Tất cả','All'),...cats})){
  const current=(Q.get('cat')||'all')===k
  const link=a(v,browse95(k),current?'active89':'')
  if(current)link.setAttribute('aria-current','page')
  tabs.append(link)
 }
 const controls=group('nav','filter95',e('span',t('Mục đích','Purpose'),'label95'))
 controls.setAttribute('aria-label',t('Lọc theo mục đích','Filter by purpose'))
 for(const k of goals95){
  const active=chosen95.includes(k)
  const next=goals95.filter(key=>key===k?!active:chosen95.includes(key))
  const label=k==='sale'?tags.sale:goals94[k][0]
  const link=a('',browse95(Q.get('cat'),next),'option95 '+k+'94'+(active?' on95':''))
  link.append(purpose94(k,label))
  link.setAttribute('aria-label',(active?t('Bỏ chọn ','Deselect '):t('Lọc theo ','Filter by '))+label)
  if(active){const tick=e('span','✓');tick.setAttribute('aria-hidden','true');link.append(tick)}
  controls.append(link)
 }
 if(chosen95.length||Q.get('cat')||Q.get('q'))controls.append(a(t('Xóa bộ lọc','Clear filters'),browse95(null,[],true),'reset95'))
 M.append(tabs,controls)
 if(chosen95.length>1)M.append(e('p',t('Hiển thị sản phẩm có ít nhất một mục đích đã chọn.','Showing products that match any selected purpose.'),'hint95'))
}
function noProducts95(){
 const empty=group('div','noProducts95',h(t('Chưa có sản phẩm phù hợp','No matching products')),p(t('Thử bỏ bớt bộ lọc hoặc xem các ô trưng bày còn trống.','Remove a filter or browse available showcase slots.')))
 empty.append(row(a(t('Bỏ lọc mục đích','Clear purpose filter'),browse95(Q.get('cat'),[]),'vvstart'),a(t('Xem ô trưng bày','View showcase slots'),'/products/?rent=1'+(Object.hasOwn(cats,Q.get('cat'))?'&cat='+Q.get('cat'):'')+(Q.has('lang')?'&lang='+(vi?'vi':'en'):''))))
 return empty
}
function slotExample93(category,code,selected=false,action=null){
 const [alt,caption]={
  design:[t('Mẫu bao bì nước hoa và bảng màu','Perfume packaging and a color palette'),t('Cho khách phối màu và xem ngay thiết kế mới trên mẫu bao bì.','Let visitors mix colors and see the new design on your packaging.')],
  tools:[t('Thanh cắt video lướt sóng','A surfing clip on a video timeline'),t('Để khách cắt một đoạn video và xem kết quả ngay trong ô.','Let visitors trim a video and preview the result right in your slot.')],
  ai:[t('Bản phác thảo ghế cạnh ảnh dựng','A chair sketch beside its rendered image'),t('Biến bản phác thảo thành ảnh để khách so sánh trước và sau.','Turn a sketch into a rendered image for a side-by-side comparison.')],
  games:[t('Xe thể thao trên đường đua ven biển','A sports car on a coastal route'),t('Mời người chơi đua thử một vòng ngay trên trình duyệt.','Invite players to race a lap right in their browser.')],
  learn:[t('Sao Thổ và vệ tinh trên quỹ đạo','Saturn and an orbiting moon'),t('Cho học viên xoay mô hình Sao Thổ và khám phá từng vành đai.','Let learners spin a 3D model of Saturn and explore its rings.')],
  other:[t('Mô hình biệt thự với hồ bơi','A scale model of a villa with a pool'),t('Để khách tham quan dự án qua mô hình 3D từ nhiều góc nhìn.','Give visitors a 3D tour of your project from different angles.')]
 }[category]

 const img=e('img')
 Object.assign(img,{alt,width:840,height:382,loading:'lazy',decoding:'async'})
 const art=group('div','art93',img,e('span',t('Minh họa','Example')))
 img.onerror=()=>art.remove()
 img.src='/v25/showcase93/'+category+'.webp'
 const head=group('div','between89',e('span',code,'id89'),e('span',selected?t('Đã chọn','Selected'):t('Còn trống','Available'),'free89'))
 const desc=group('div','description93',head,e('h3',cats[category]),p(caption))
 const foot=group('div','between89 foot89',price91(),action)
 return group('div','tile89 slot93',art,desc,foot)
}

function price91(){
 const ref=e('del','$2')
 ref.title=t('Giá tham khảo cho 30 ngày','Reference price for 30 days')
 ref.setAttribute('aria-label',ref.title+' · 2 USD')
 return group('span','price91',ref,e('strong',t('Miễn phí','Free')))
}
function scene89(){
  const scene=e('div','','scene89')
  scene.setAttribute('aria-hidden','true')
  scene.innerHTML='<svg viewBox="0 0 540 310" class="scene" aria-hidden="true"><defs><linearGradient id="pl"><stop stop-color="#feefdd"/><stop offset=".5" stop-color="#fff"/><stop offset=".52" stop-color="#b9a0ae"/><stop offset="1" stop-color="#efd7c8"/></linearGradient><linearGradient id="glass" x1="0" y1="0" x2="1" y2=".75"><stop stop-color="#fff8ee"/><stop offset=".26" stop-color="#fff5f0" stop-opacity=".51"/><stop offset=".55" stop-color="#edcdd1" stop-opacity=".35"/><stop offset="1" stop-color="white"/></linearGradient><linearGradient id="red"><stop stop-color="#ff9c74"/><stop offset=".26" stop-color="#e5595b"/><stop offset=".5" stop-color="#8c2858"/><stop offset=".51" stop-color="#39162f"/><stop offset=".95" stop-color="#972454"/></linearGradient><linearGradient id="top" x1="0" y1="0" x2="1" y2=".45"><stop stop-color="#562245"/><stop offset=".49" stop-color="#912957"/><stop offset=".92" stop-color="#ed744c"/><stop offset="1" stop-color="#ffb576"/></linearGradient><filter id="blur" x="-60%" width="220%" y="-100%" height="300%"><feGaussianBlur stdDeviation="14"/></filter><g id="base"><path d="M68 180 Q53 186 68 193L256 261Q274 267 290 261L477 193Q491 186 477 180L290 115Q272 109 256 115Z" fill="url(#glass)" stroke="white" stroke-width="1.3"/><path d="M61 186V199Q62 204 68 206L256 274Q274 280 290 274L477 206Q484 203 484 199V186Q484 191 477 193L290 261Q274 267 256 261L68 193Q61 190 61 186" fill="url(#pl)" stroke="white"/></g></defs><path d="M110 230L330 300 545 216 335 180Z" fill="#6a3b58" opacity=".33" filter="url(#blur)"/><use href="#base" y="13"/><use href="#base" y="-6"/><g transform="translate(48 0) scale(.82)"><path d="M61 186V201Q64 206 70 208L256 275Q274 281 290 275L477 207Q484 204 484 199V186L274 255Z" fill="url(#red)"/><path d="M68 180 Q53 186 68 193L256 261Q274 267 290 261L477 193Q491 186 477 180L290 115Q272 109 256 115Z" fill="url(#top)" stroke="#fff6ea"/></g><use href="#base" transform="translate(96 -19) scale(.65)"/><use href="#base" transform="translate(96 -57) scale(.65)"/><path d="M137 66V111L273 160V116Z" fill="url(#glass)" opacity=".45"/><path d="M409 66V111L273 160V116Z" fill="url(#glass)" opacity=".55"/><path d="M137 66V112M273 116V161M409 66V112" stroke="#fff" opacity=".9"/></svg>'
  return scene
}
async function shop89(top,hasItems){
 const list=e('section','','rent89'),cards=e('div','','slots89')
 const message=e('p','','msg89');message.role='status'
 let state=await api('cart89')
 const key='vv.cart89.choice'
 let guest
 try{
  const saved=JSON.parse(sessionStorage.getItem(key))
  if(saved&&Object.hasOwn(cats,saved.category)&&Number.isSafeInteger(saved.number))guest={category:saved.category,number:saved.number}
 }catch{}
 const remember=v=>{guest=v;try{if(v)sessionStorage.setItem(key,JSON.stringify(v));else sessionStorage.removeItem(key)}catch{}}
 if(state.active||state.cart)remember(null)
// A current lease prevents another checkout, not access to the catalogue.
 if(state.active){
  const full=!hasItems&&!Q.has('q')
  const panel=e('section','',full?'hero89 owned92':'owned92 compact92')
  const heading=h(t('Gian hàng của bạn','Your slot'))
  const status=e('span','','status92')
  const pricing=group('div','rate92',price91(),e('span',t('30 ngày','30 days')))
  const link=a(t('Quản lý gian hàng và khóa API →','Manage slot and API key →'),productHub,'vvstart')
  const info=group('div','',e('small',t('Gian hàng của bạn','Your slot')),heading,status)
  info.firstChild.hidden=true
  const copy=group('div',full?'copy89':'overview92',info,full&&e('p',t('Bạn có thể chọn cả ba mục đích cho cùng một sản phẩm, ở mọi danh mục.','Choose up to three goals for any product, in any category.'),'about95'),pricing,link)
  panel.append(copy)
  if(full)panel.append(scene89())
  M.append(panel)
  if(full&&state.enabled&&state.remaining>0){
   const label=group('div','between89',h(t('Ô trưng bày còn trống','Available slots')),e('small',t('Mỗi tài khoản được nhận một ô miễn phí','One free slot per account')))
   for(const [category,name] of Object.entries(cats)){
    if(Object.hasOwn(cats,Q.get('cat'))&&category!==Q.get('cat'))continue
    const code=t('Ô ','Slot ')+number89(category,state.next[category]||1)
    cards.append(slotExample93(category,code))
   }
   list.append(label,cards)
   M.append(list)
  }
  try{
   const mine=(await api('studio')).slots.find(x=>x.renew||x.until>Date.now())
   if(mine){
    info.firstChild.hidden=false
    heading.textContent=cats[mine.category]+(mine.number?' · '+t('Ô ','Slot ')+number89(mine.category,mine.number):'')
    const visibility=mine.draft?t('Chưa đăng sản phẩm','Unpublished'):mine.paused?t('Tạm ẩn','Paused'):t('Đã đăng','Published')
    const term=mine.renew?t('Tự gia hạn miễn phí','Free auto-renewal'):t('Đến ','Until ')+new Date(mine.until).toLocaleDateString(vi?'vi-VN':'en',{dateStyle:'medium'})
    status.textContent=visibility+' · '+term
   }
  }catch{
   status.textContent=t('Mở trang quản lý để xem chi tiết ô.','Open your studio to see slot details.')
  }
  return
 }

 const basket=()=>state.cart||guest
 const dialog=e('dialog','','basket89')
 dialog.setAttribute('aria-label',t('Xác nhận đặt chỗ','Confirm reservation'))
 const heading=group('div','between89',h(t('Xác nhận đặt chỗ','Confirm reservation')),btn('×',()=>dialog.close(),'close89'))
 heading.lastChild.ariaLabel=t('Đóng','Close')
 const body=e('div')
 dialog.append(heading,body);M.append(dialog)
 const icon=()=>{const span=e('span','','bag89');span.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z"/></svg>';return span}
 const cart=btn('',open,'cart89')
 const choose=()=>{list.scrollIntoView({block:'start'});list.focus({preventScroll:true})}
 list.tabIndex=-1
 top.prepend(cart)
 const add=btn(t('Đặt chỗ','Reserve a slot'),choose,'vvstart')
 top.append(add)
 if(!hasItems&&!Q.has('q')&&!state.active&&state.enabled&&state.eligible){
  const hero=e('div','','hero89'),scene=scene89()
  hero.append(group('div','copy89',h(t('Đưa sản phẩm của bạn đến với cộng đồng.','Show your product to the community.')),p(t('Cho khách dùng thử ngay tại đây. Với bất kỳ sản phẩm nào, bạn có thể vừa mời hợp tác, vừa bán sản phẩm và kêu gọi đầu tư.','Let visitors try your product here. Any listing can invite collaborators, attract buyers and raise funding at the same time.')),btn(t('Chọn ô trưng bày　↓','Choose a slot　↓'),choose,'vvstart')),scene)
  M.append(hero)
 }
 const caption=e('small')
 list.append(group('div','between89',h(t('Chọn ô trưng bày','Choose a slot')),caption),cards,message)
 M.append(list)
 const pick=async(category,number)=>{
  if(me.handle){
   state=await api('cart89',{op:'add',category,number})
   remember(null)
  }else remember({category,number})
  draw();open()
 }
 function draw(){
  cart.replaceChildren(icon(),e('span',t('Ô đã chọn','Selected slot')))
  cart.hidden=state.active||!basket()
  add.hidden=state.active||!state.eligible||!state.enabled
  cards.replaceChildren()
  caption.textContent=t('100 thành viên đầu tiên · Mỗi người một ô miễn phí','First 100 creators · One free slot each')
  if(!state.eligible||!state.enabled){
   message.textContent=state.enabled?t('Đã đủ 100 suất miễn phí. VieVot chưa mở thu phí.','All 100 free slots are taken. Paid rentals are not open.'):t('Tạm dừng đăng sản phẩm mới.','New listings are paused.')
   return
  }
  message.textContent=t('Đặt chỗ miễn phí trong 30 ngày và nhận khóa API riêng cho ô của bạn. Không cần thẻ.','Reserve a free slot for 30 days and get its own API key. No card needed.')
  for(const [category,name] of Object.entries(cats)){
   if(Object.hasOwn(cats,Q.get('cat'))&&category!==Q.get('cat'))continue
   const n=state.next[category]||1,selected=basket()?.category===category&&basket().number===n
   const action=btn('',()=>selected?open():pick(category,n),'pick89')
   action.append(icon(),e('span',selected?t('Xem ô đã chọn','Review slot'):basket()?t('Đổi ô','Switch slot'):t('Đặt chỗ','Reserve')))
   action.setAttribute('aria-label',action.textContent+' · '+name)
   cards.append(slotExample93(category,t('Ô ','Slot ')+number89(category,n),selected,action))
  }
 }
 function open(){
  const c=basket()
  body.replaceChildren()
  if(!dialog.open)dialog.showModal()
  if(!c){body.append(p(t('Bạn chưa chọn ô trưng bày.','Choose a slot to reserve.')),btn(t('Chọn ô','Choose a slot'),()=>{dialog.close();choose()},'vvstart'));return}
  const label=cats[c.category]+' · '+t('Ô ','Slot ')+number89(c.category,c.number)
  body.append(group('div','summary89',group('div','between89',e('strong',label),price91()),p(t('Một ô cho một sản phẩm. Bạn có thể chọn nhiều mục đích khi đăng.','One product per slot. Choose one or more goals when you publish.')),purposes94()),group('div','between89',e('b',t('Phí đặt chỗ · 30 ngày','Reservation fee · 30 days')),e('strong','0 USD')))
  const remove=btn(t('Bỏ chọn ô','Clear selection'),async()=>{
   try{if(c.ticket)state=await api('cart89',{op:'clear',ticket:c.ticket})
    remember(null);draw();dialog.close()
   }catch{retry()}
  },'clear89')
  function retry(){body.replaceChildren(p(t('Chưa xác định được trạng thái đặt chỗ. Hãy tải lại để kiểm tra.','Could not verify your reservation. Reload to check your slot.')),btn(t('Tải lại','Reload'),()=>location.reload(),'vvstart'))}
  if(!state.eligible||!state.enabled||c.number!==(state.next[c.category]||1)){
   body.append(p(t('Ô này không còn khả dụng. Vui lòng chọn lại.','This slot is no longer available. Please choose again.')))
  }else if(!me.handle){
   const back='?back='+encodeURIComponent('/products/?cart=1')
   body.append(p(t('Đăng nhập để xác nhận đặt chỗ miễn phí. Ô chỉ được giữ sau khi bạn xác nhận.','Sign in to reserve your free slot. It is held only after you confirm.')),a(t('Đăng nhập','Sign in'),'/login/'+back,'vvstart'),a(t('Tạo tài khoản','Create account'),'/register/'+back))
  }else if(!canBrand86&&!me.completion?.ready){
   body.append(p(t('Hoàn thành và công khai hồ sơ để đăng sản phẩm.','Complete and publish your profile to list a product.')),a(t('Hoàn thành hồ sơ','Complete profile'),'/profile/?cart=1','vvstart'))
  }else{
   body.append(p(t('Bạn có thể gia hạn miễn phí. Chỉ tài khoản này quản lý ô và khóa API. Sản phẩm sẽ được giữ riêng tư đến khi bạn đăng.','30 days with free renewal. Only this account manages the slot and API key. Your product stays private until you publish.')))
   if(canBrand86)body.append(badge86())
   body.append(btn(t('Xác nhận đặt chỗ','Confirm reservation'),async()=>{
    remove.disabled=true;dialog.querySelector('.close89').disabled=true
    try{
     const saved=c.ticket?c:(await api('cart89',{op:'add',category:c.category,number:c.number})).cart
     if(!saved?.ticket||saved.category!==c.category||saved.number!==c.number)throw Error('changed')
     const receipt=await api('cart89',{op:'confirm',ticket:saved.ticket})
     if(receipt.amount!==0||!receipt.entry)throw Error('changed')
     remember(null);location.replace(productHub+'&claimed='+receipt.entry)
    }catch(ex){dialog.querySelector('.close89').disabled=false;retry()}
   },'vvstart'))
  }
  body.append(remove)
 }
 draw()
 if(Q.has('cart')&&!state.active)open()
 else if(Q.has('rent')||location.hash==='#rent')choose()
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
function editor(x){
 const [category,select]=selectable(t('Danh mục','Category'),cats,x.category||'tools')
 const [days,term]=selectable(t('Thời hạn miễn phí','Free term'),{7:t('7 ngày','7 days'),30:t('30 ngày','30 days')},String(x.days||30))
 const [renew,automatic]=checkbox(t('Tự gia hạn miễn phí','Auto-renew for free'),x.renew)
 const [pause,paused]=checkbox(t('Tạm ẩn gian hàng','Pause listing'),x.paused)
 const choices=Object.entries(tags).map(([k,v])=>[k,...checkbox(v,(x.flags||'').split(',').includes(k))])
 const picture=e('input');picture.type='file';picture.accept='image/png,image/jpeg,image/webp'
 const preview=e('div')
 const form25=form([['title',t('Tên sản phẩm','Product name'),'text',90,x.title],['summary',t('Mô tả','Description'),'area',2000,x.summary],['version',t('Phiên bản','Version'),'text',24,x.version||'1.0'],['embed_url',t('Đường dẫn dùng thử HTTPS · tùy chọn','HTTPS demo URL · optional'),'url',1200,x.embed_url||'',true]],x.draft?t('Đăng sản phẩm','Publish product'):t('Lưu thay đổi','Save changes'),async d=>{
  if(x.draft&&x.official&&!confirm86(d.title))return
  const image=await coverFile(picture.files[0])
  const info={...d,flags:choices.filter(a=>a[2].checked).map(a=>a[0]),category:select.value,renew:automatic.checked,days:Number(term.value)}
  await api('studio',{op:'save',id:x.entry,rev:x.rev,paused:x.draft?false:paused.checked,...info})
  if(image)try{await window.vvBinary('cover?id='+x.entry,image,'image/jpeg')}catch{location.href=productHub+'&cover=retry';return}
  location.href=productHub
 })
 const check=btn(t('Xem thử trong ô','Preview in card'),()=>{
  const u=new URL(form25.elements.embed_url.value)
  if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||u.hostname==='vievot.com'||u.port||!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(u.hostname))throw Error('domain')
  preview.replaceChildren(trial(u.href,u.hostname))
 })
 form25.oninput=()=>{form25.dataset.dirty='1'}
 const submit=form25.querySelector('button')
 submit.before(check,preview,category,group('div','',e('strong',t('Mục đích trưng bày','Showcase goals')),p(t('Bạn có thể chọn cả ba mục đích cho cùng một sản phẩm, ở mọi danh mục.','You can select all three goals for the same product in any category.')),row(...choices.map(a=>a[1]))),group('label','',document.createTextNode(t('Ảnh bìa · JPG, PNG, WebP','Cover · JPG, PNG, WebP')),picture),days,renew)
 select.disabled=true
 if(!x.draft)submit.before(pause)
 days.remove()
 return form25
}
function slotPanel(x){
 const expired=!x.renew&&x.until<=Date.now()
 const panel=box(row(x.official&&official86(x),e('small',cats[x.category]+' · '+t('Ô ','Slot ')+number89(x.category,x.number)),e('small','v'+x.version),!expired&&price91()),h(x.draft?t('Gian hàng chưa đăng sản phẩm','Unpublished slot'):x.title),row(...flags({...x,demo:x.ready})))
 panel.append(p((x.paused&&!x.draft&&!expired?t('Tạm ẩn','Paused'):expired?t('Hết hạn','Expired'):x.renew?t('Tự gia hạn','Auto-renew'):t('Đến ngày','Until'))+' · '+date(x.until)),p(x.opens+t(' lượt thử từ thành viên · ',' member trials · ')+x.contacts+t(' lượt bấm liên hệ',' contact clicks')))
 const call=(op,d={})=>api('studio',{id:x.entry,op,...d})
 const edit=e('details');edit.append(e('summary',x.draft?t('Soạn thông tin sản phẩm','Add product details'):t('Chỉnh sửa sản phẩm','Edit product')),editor(x),btn(t('Gỡ ảnh bìa','Remove cover'),async()=>{if(confirm(t('Gỡ ảnh bìa?','Remove cover?'))){await api('studio',{id:x.entry,op:'remove-cover'});location.reload()}}))
 panel.append(row(!expired&&!x.draft&&!x.paused&&a(t('Mở sản phẩm','View product'),'/products/?item='+x.entry),btn(t('Gia hạn 30 ngày miễn phí','Renew free for 30 days'),async()=>{await call('renew',{days:30,renew:!!x.renew});location.reload()})),btn(t('Trả ô','Release slot'),async()=>{if(confirm(t('Gỡ sản phẩm và vô hiệu hóa khóa của ô này?','Remove this listing and disable its API key?'))){await api('remove',{id:x.entry});location.href=productHub}}))
 if(expired)return panel
 if(x.embed_url&&!x.ready){
  panel.append(h(t('Xác minh tên miền','Verify domain')),p(t('Thêm bản ghi TXT tại','Create a TXT record at')+' _vievot.'+new URL(x.embed_url).hostname),e('code','vievot='+x.entry),btn(t('Xác minh và bật dùng thử','Verify and enable demo'),async()=>{await call('verify');location.reload()}))
 }
 if(x.draft)edit.lastChild.remove()
 const keys=e('div','','keys25'),base=origin25+'/v1/slots/'+x.entry
 keys.append(row(btn(x.hasKey?t('Đổi khóa','Rotate key'):t('Lấy khóa API','Get API key'),async()=>{
  if(x.hasKey&&!confirm(t('Vô hiệu hóa khóa trước?','Invalidate the existing key?')))return
  if(edit.querySelector('form')?.dataset.dirty&&!confirm(t('Lấy khóa sẽ bỏ các chỉnh sửa chưa lưu. Tiếp tục?','Issuing a key discards unsaved edits. Continue?')))return
  secret25(keys,(await call('key',{rev:x.rev})).key)
  edit.hidden=true
 },'vvstart'),x.hasKey&&btn(t('Thu hồi khóa','Revoke key'),async()=>{if(confirm(t('Thu hồi khóa này?','Revoke this key?'))){await call('revoke');location.reload()}})))
 const guide=e('details');guide.append(e('summary',t('Hướng dẫn tích hợp API','API instructions')),e('code','GET '+base+'\nPUT '+base+'/demo\nAuthorization: Bearer <SLOT_KEY>\nContent-Type: application/json\n'+JSON.stringify({title:x.title||t('Tên sản phẩm','Your product'),summary:x.summary||t('Mô tả sản phẩm','Your description'),version:x.version,rev:x.rev,paused:false})),p(t('Đọc rev mới nhất bằng GET trước mỗi lần cập nhật. Lệnh PUT với paused=false sẽ công khai sản phẩm.','Read the current rev with GET before each update. A PUT with paused=false publishes the product.')))
 panel.append(h(t('API của gian hàng','Listing API')),p(t('Khóa chỉ dùng được với ô này. Giữ khóa trên máy chủ. Cấp lại khóa hoặc đổi tên miền sẽ vô hiệu hóa khóa cũ.','This key works only for this slot. Keep it on your server. Replacing it or changing domains invalidates the old key.')),keys,guide,edit)
 if(x.draft)edit.open=true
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
 if(!Q.has('keys')){location.replace(newProduct);return}
 title(t('Gian hàng & API','Studio & API'))
 if(!gate(false))return
 const data=await api('studio')
 M.append(row(a(t('← Sản phẩm','← Products'),'/products/'),a(t('Xem ô trưng bày','View slots'),newProduct)))
 if(Q.get('cover'))M.append(p(t('Đã lưu sản phẩm. Vui lòng tải lại ảnh bìa.','Product saved. Please retry the cover.')))
 if(data.slots.some(x=>x.entry===Q.get('claimed')))M.append(p(t('Đặt chỗ thành công. Bạn có thể lấy khóa API hoặc đăng sản phẩm tại đây.','Slot reserved. Get your API key or publish a product here.')))
 data.slots.forEach(x=>M.append(slotPanel(x)))
 if(!data.slots.length)M.append(box(h(t('Chưa có gian hàng','No active listing')),p(t('Chọn ô và xác nhận đặt chỗ miễn phí để nhận khóa API riêng.','Reserve a free slot to get its API key.')),a(t('Chọn ô trưng bày','Choose a slot'),newProduct,'vvstart')))
 await publishing(M)
 return
}

async function changeName84(raw,f){
 const field=f.elements.name
 const name=raw.trim()
 if(!name){field.setCustomValidity(t('Hãy nhập tên hiển thị.','Enter a display name.'));field.oninput=()=>field.setCustomValidity('');field.reportValidity();return}
 if(name===(me.name||''))return
 const result=await api('profile-name',{name,previous:me.name||''})
 if(!result.ok||result.name!==name)throw Error('changed')
 location.reload()
}
const roles85={member:t('Thành viên','Member'),author:t('Tác giả','Author'),admin:t('Quản trị viên','Administrator'),owner:t('Quản trị gốc','Owner')}
const actions85={lock:t('Khóa tài khoản','Lock account'),unlock:t('Mở khóa','Unlock account'),signout:t('Đăng xuất mọi thiết bị','Sign out everywhere'),...Object.fromEntries(['member','author','admin'].map(k=>[k,t('Đổi quyền thành ','Change role to ')+roles85[k]]))}
function select85(label,values){
 const sel=e('select');sel.ariaLabel=label
 for(const [key,text] of Object.entries(values))sel.append(new Option(text,key))
 return sel
}
function directory85(){
 const area=e('section','','members85'),tools=e('form','','tools85'),search=e('input')
 search.type='search';search.maxLength=80;search.ariaLabel=search.placeholder=t('Tên hoặc @tài_khoản','Name or @handle')
 const state=select85(t('Trạng thái tài khoản','Account status'),{all:t('Mọi trạng thái','All statuses'),active:t('Hoạt động','Active'),locked:t('Đã khóa','Locked')})
 const role=select85(t('Lọc theo quyền','Filter by role'),{all:t('Mọi quyền','All roles'),...roles85})
 const list=e('div'),pager=e('div','','row22'),status=e('small'),history=e('details'),records=e('div')
 status.role='status'
 history.append(e('summary',t('Lịch sử phân quyền và truy cập','Role and access history')),records)
 const help=e('details')
 help.append(e('summary',t('Phạm vi từng quyền','Role permissions')),p(t('Thành viên dùng các tính năng cộng đồng. Tác giả có thêm trình soạn bài và bản nháp riêng. Quản trị viên có thể kiểm duyệt, xem góp ý, quản lý nguồn và thay đổi cài đặt toàn trang. Chỉ quản trị gốc quản lý thành viên và quyền đồng bộ của tổ chức.','Members use the community. Authors also get a private writing desk. Administrators manage moderation, feedback, sources and site-wide settings. Only owners manage members and publisher access.')))
 let offset=0,seq=0
 function member(m){
  const self=m.id===me.id,protectedAccount=self||m.role==='owner'
  const card=e('div','','person85'),row85=e('div','','member85')
  const who=group('div','',e('strong',m.name||'@'+m.handle),e('small','@'+m.handle+(self?t(' · Bạn',' · You'):'')))
  const badge=e('span',m.locked?t('Đã khóa','Locked'):t('Hoạt động','Active'),m.locked?'locked85':'active85')
  const meta=group('div','',e('span',roles85[m.role]),e('small',m.google?'Google':t('Khóa truy cập','Passkey')))
  const dateCell=group('div','',e('small',t('Đăng ký','Joined')),e('span',date(m.created)))
  const info=e('details')
  const summary=e('summary',protectedAccount?t('Chi tiết','Details'):t('Quản lý','Manage'))
  info.append(summary)
  const inside=e('div','','access85')
  inside.append(p((m.visible?t('Hồ sơ công khai','Public profile'):t('Hồ sơ riêng tư','Private profile'))+' · '+m.devices+t(' phiên còn hiệu lực',' valid sessions')))
  if(m.visible)inside.append(a(t('Mở hồ sơ công khai →','View public profile →'),'/people/?slug='+encodeURIComponent(m.handle)))
  if(m.reason)inside.append(p(t('Lý do lần trước · ','Previous reason · ')+m.reason))
  if(protectedAccount)inside.append(p(t('Tài khoản được bảo vệ. Không thể đổi quyền hoặc khóa tại đây.','Protected account. Roles and locking are disabled here.')))
  else{
   const choices=m.locked?['unlock']:['lock','signout',...['member','author','admin'].filter(k=>k!==m.role)]
   const action=select85(t('Thao tác với @','Action for @')+m.handle,{'':t('Chọn thao tác','Choose action'),...Object.fromEntries(choices.map(k=>[k,actions85[k]]))})
   const why=e('input');why.maxLength=200;why.ariaLabel=why.placeholder=t('Lý do nội bộ (3–200 ký tự)','Internal reason (3–200 characters)')
   const hint=p(''),issue=p('');issue.role='alert'
   const commit=btn(t('Xác nhận','Confirm'),async()=>{
    const op=action.value
    if(!op||why.value.trim().length<3)return
    if(!confirm('@'+m.handle+' · '+actions85[op]+'?\n'+hint.textContent+'\n'+why.value.trim()))return
    try{
     await api('members85',{id:m.id,rev:m.rev,action:op,reason:why.value.trim()})
     await load(0,actions85[op]+' · @'+m.handle)
    }catch{issue.textContent=t('Chưa xác nhận thay đổi. Tải lại danh sách để kiểm tra quyền hiện tại.','Could not confirm. Refresh the list to check the current role.')}
   },'vvstart')
   function update(){
    commit.disabled=!action.value||why.value.trim().length<3
    hint.textContent=({lock:t('Đăng xuất tất cả phiên, ngăn đăng nhập và tạm dừng truy cập API. Bài viết cũ vẫn được giữ.','Ends sessions and blocks sign-in and API access. Existing posts remain.'),unlock:t('Cho phép đăng nhập lại với quyền cũ và sử dụng lại khóa API còn hiệu lực.','Restores sign-in with the previous role and valid API keys.'),signout:t('Kết thúc các phiên hiện tại. Thành viên có thể đăng nhập lại.','Ends current sessions. The member can sign in again.'),admin:t('Cho phép kiểm duyệt, xem góp ý và thay đổi cài đặt toàn trang. Cần đăng nhập lại.','Allows moderation, feedback access and site-wide settings. Sign-in required again.'),author:t('Có trình soạn bài riêng, không có quyền quản trị. Cần đăng nhập lại.','Writing desk only, no administrative controls. Sign-in required again.'),member:t('Chỉ giữ quyền thành viên. Cần đăng nhập lại.','Keeps community access only. Sign-in required again.')})[action.value]||''
   }
   action.onchange=why.oninput=update;update()
   inside.append(row(action,why,commit),hint,issue)
  }
  row85.append(who,meta,badge,dateCell)
  info.append(inside);card.append(row85,info)
  return card
 }
 async function load(start=0,notice=''){
  const turn=++seq;offset=start
  status.textContent=t('Đang tải…','Loading…');list.replaceChildren();pager.replaceChildren();records.replaceChildren()
  try{
   const x=await api('members85?'+new URLSearchParams({q:search.value.trim(),role:role.value,state:state.value,offset:start}))
   if(seq!==turn)return
   status.textContent=(notice?notice+' · ':'')+(x.total?(start+1)+'–'+(start+x.items.length)+' / ':'')+x.total+t(' tài khoản',' accounts')
   list.replaceChildren(...x.items.map(member))
   if(!x.items.length)list.append(p(t('Không có tài khoản khớp bộ lọc.','No matching accounts.')))
   if(start)pager.append(btn(t('Trang trước','Previous'),()=>load(start-20)))
   if(start+20<x.total)pager.append(btn(t('Trang tiếp','Next'),()=>load(start+20)))
   records.replaceChildren(...x.log.map(v=>p(date(v.at)+' · @'+v.actor+' → @'+v.subject+' · '+actions85[v.action]+' · '+v.reason)))
   if(!x.log.length)records.append(p(t('Chưa có thay đổi.','No changes yet.')))
  }catch{if(seq===turn){status.textContent=t('Chưa tải được danh sách.','Unable to load members.');list.append(btn(t('Thử lại','Retry'),()=>load(start)))}}
 }
 tools.append(search,role,state,e('button',t('Tìm','Search'),'vvstart'),btn(t('Đặt lại','Reset'),()=>{search.value='';role.value=state.value='all';return load()}))
 tools.onsubmit=ev=>{ev.preventDefault();load()}
 role.onchange=state.onchange=()=>load()
 area.append(tools,status,list,pager,help,history);load()
 return area
}
function writer85(){
 const area=e('section','','writer85'),desk=e('details'),copies=e('div'),sub=e('summary',t('Viết bài và quản lý bản nháp','Write and manage drafts'))
 const notice=e('p'),preview=e('div','','preview85'),form=e('form'),head=e('input'),tag=e('input'),body=e('textarea')
 const field=(label,i,max)=>{const l=e('label',label);i.maxLength=max;l.append(i);form.append(l)}
 field(t('Tiêu đề','Title'),head,90);field(t('Chủ đề','Topic'),tag,48);field(t('Nội dung','Body'),body,2000)
 let current={id:'',rev:0},dirty=false,busy=false,turn=0
 const useBrand=()=>canBrand86&&(!current.live||!!current.official)
 const identity=badge86()
 form.prepend(identity)
 notice.role='status';body.rows=8
 form.onsubmit=ev=>ev.preventDefault()
 const save=btn(t('Lưu nháp','Save draft'),()=>write('save'))
 const publish=btn('',()=>write('publish'),'vvstart')
 const count=e('small'),fresh=btn(t('Bài mới','New post'),()=>open())
 const peek=btn(t('Xem trước','Preview'),()=>{preview.hidden=!preview.hidden;sync()})
 preview.hidden=true
 function sync(){
  identity.hidden=!useBrand();identity.textContent=useBrand()?byline86:''
  count.textContent=body.value.length+'/2000'
  const invalid=busy||!head.value.trim()||!tag.value.trim()
  save.disabled=invalid||!dirty
  publish.disabled=invalid||!body.value.trim()||(!useBrand()&&!me.completion?.ready)||(!dirty&&current.live&&!current.draft)
  publish.textContent=current.live?t('Cập nhật bài','Update post'):t('Đăng công khai','Publish')
  peek.textContent=preview.hidden?t('Xem trước','Preview'):t('Đóng xem trước','Close preview')
  if(!preview.hidden)preview.replaceChildren(e('small',tag.value),h(head.value),p(body.value))
 }
 function open(x){
  if(busy||dirty&&!confirm(t('Bỏ thay đổi chưa lưu?','Discard unsaved changes?')))return
  current=x||{id:'',rev:0};dirty=false;notice.textContent=''
  head.value=x?.title||'';tag.value=x?.category||t('Cộng đồng','Community');body.value=x?.body||''
  preview.hidden=true;sync()
  if(x)head.focus()
 }
 async function load(start=0){
  const seq=++turn
  try{
   const x=await api('articles85?offset='+start)
   if(turn!==seq)return
   copies.replaceChildren(e('strong',t('Bài viết của tôi','My posts')))
   if(!x.items.length)copies.append(p(t('Chưa có bài viết hoặc bản nháp.','No posts or drafts yet.')))
   for(const v of x.items){
    const unavailable=v.live&&(v.closed!==0||v.official&&!canBrand86)
    const label=unavailable?t('Đã ẩn hoặc gỡ','Hidden or removed'):v.draft?(v.live?t('Có bản sửa chưa đăng','Unpublished edits'):t('Bản nháp','Draft')):t('Đã đăng','Published')
    const node=group('div','copy85',group('div','',e('strong',v.title),e('small',(v.official?'VieVot · ':'')+label+' · '+date(v.updated))))
    if(!unavailable)node.append(btn(t('Chỉnh sửa','Edit'),()=>open(v)))
    copies.append(node)
   }
   const pages=row()
   if(start)pages.append(btn(t('Trang trước','Previous'),()=>load(start-10)))
   if(x.more)pages.append(btn(t('Trang tiếp','Next'),()=>load(start+10)))
   copies.append(pages)
  }catch{if(turn===seq)copies.replaceChildren(p(t('Chưa tải được bài viết.','Posts unavailable.')),btn(t('Thử lại','Retry'),()=>load(start)))}
 }
 async function write(action){
  const live=action==='publish'
  if(busy||live&&!confirm(publish.textContent+(useBrand()?' · VieVot':'')+' · '+head.value.trim()+'?'))return
  busy=true;sync()
  for(const v of [head,tag,body])v.readOnly=true
  try{
   const brand=useBrand()
   const r=await api('articles85',{...(brand?{official:true}:{}),id:current.id,rev:current.rev,action,title:head.value.trim(),body:body.value.trim(),category:tag.value.trim()})
   current={...r,live:current.live||live,draft:!live,official:brand};dirty=false
   notice.textContent=live?t('Đã đăng lên Cộng đồng.','Published to Community.'):t('Đã lưu bản nháp riêng tư.','Private draft saved.')
   await load()
  }catch{notice.textContent=t('Chưa xác nhận lưu. Giữ nguyên nội dung, kiểm tra danh sách bài trước khi thử lại.','Save not confirmed. Keep your text and check your posts before retrying.');await load()}
  finally{busy=false;for(const v of [head,tag,body])v.readOnly=false;sync()}
 }
 form.oninput=()=>{dirty=true;notice.textContent='';sync()}
 window.addEventListener('beforeunload',ev=>{if(dirty){ev.preventDefault();ev.returnValue=''}})
 form.append(count,row(fresh,peek,save,publish),notice,preview,a(t('Đăng bài kèm video →','Create a video post →'),'/publish/?kind=post'))
 if(!canBrand86&&!me.completion?.ready)form.append(a(t('Bạn có thể lưu nháp. Hoàn thành hồ sơ công khai để đăng bài →','Save drafts now. Complete your public profile to publish →'),'/profile/'))
 desk.append(sub,group('div','columns85',form,copies))
 let loaded=false
 desk.ontoggle=()=>{if(desk.open&&!loaded){loaded=true;load()}}
 area.append(desk);open()
 if(!me.admin)desk.open=true
 return area
}

if(path==='/admin'){
 if(!me.admin&&me.role==='author'){
  title(t('Bài viết của tôi','My posts'));M.classList.add('office84');M.append(writer85());return
 }
 title(t('Quản trị VieVot','VieVot admin'))
 if(!gate(false))return
 if(!me.admin)return M.append(box(h(t('Tài khoản không có quyền quản trị','Administrator access required')),p(t('Đăng nhập bằng tài khoản Google đã được cấp quyền quản trị VieVot.','Sign in again with an authorized VieVot Google account.'))))
 const data=await api('office'),cfg=data.config,stats=data.stats
const header84=group('div','identity84',group('div','',e('small',t('Quản trị viên','Administrator')),e('strong',me.name||t('Tài khoản của tôi','My account'))))
 const edit84=e('details')
 edit84.append(e('summary',t('Đổi tên hiển thị','Edit display name')))
 const nameForm84=form([['name',t('Tên hiển thị','Display name'),'text',65,me.name]],t('Lưu tên','Save name'),async d=>{
  if(dirty84&&!confirm(t('Đổi tên sẽ tải lại trang. Bỏ các cài đặt chưa lưu?','Changing your name reloads this page. Discard unsaved settings?')))return
  await changeName84(d.name,nameForm84)
 })
 edit84.append(p(t('Tên này chỉ dùng trên VieVot. Tên trên Google và CV đã lưu giữ nguyên.','Only your VieVot display name changes. Google and saved CV names stay the same.')),nameForm84)
 header84.append(edit84)
 let dirty84=false
 const nav84=e('nav','','sections84')
 nav84.ariaLabel=t('Mục quản trị','Admin sections')
 const section84=(id,label,tag='h2')=>{
  const node=e(tag,label);node.id='admin-'+id;node.tabIndex=-1
  nav84.append(a(label,'#'+node.id))
  return node
 }
 M.classList.add('office84')
 M.append(header84,nav84,section84('summary',t('Tổng quan','Overview')))
 const board=grid()
 board.classList.add('cards84')
 const retry84=(parent,action)=>parent.replaceChildren(p(t('Tải dữ liệu không thành công.','Data unavailable.')),btn(t('Thử lại','Retry'),action))
 const access84=e('div','','row22')
 for(const [k,label] of Object.entries({post:t('Bài viết','Post'),product:t('Sản phẩm','Product'),job:t('Việc làm','Job'),contest:t('Cuộc thi','Contest')}))access84.append(k==='post'?btn('+ '+label,()=>{
  const desk=M.querySelector('.writer85 details')
  desk.open=true;desk.querySelector('input').focus();desk.scrollIntoView({block:'start'})
 },'vvstart'):a('+ '+label,'/publish/?kind='+k,'vvstart'))
 access84.append(a(t('Gian hàng & API','Studio & API'),productHub))
 const roster=me.owner?section84('members',t('Quản lý thành viên','Members')):null
 const writing=section84('writing',t('Bài viết','Posts'))
 const review84=section84('moderation',t('Kiểm duyệt','Moderation'))
 const filter84=e('select'),query84=e('input')
 query84.type='search';query84.placeholder=query84.ariaLabel=t('Tìm tiêu đề, nội dung hoặc tác giả','Search title, content or author')
 filter84.ariaLabel=t('Trạng thái nội dung','Content status')
 for(const [v,label] of [['all',t('Tất cả','All')],['reported',t('Có báo cáo','Reported')],['hidden',t('Đã ẩn','Hidden')],['visible',t('Đang hiện','Visible')]])filter84.append(new Option(label,v))
 const reports84=data.recent.filter(x=>x.reports>0).length
 const reviewList84=e('div','','review84'),status84=e('small')
 status84.role='status'
 const list84=()=>{
  const text=fold42(query84.value.trim())
  const rows=data.recent.filter(x=>({all:true,reported:x.reports>0,hidden:x.closed===2,visible:x.closed===0})[filter84.value]&&fold42([x.title,x.handle,x.body].join(' ')).includes(text))
  status84.textContent=rows.length+'/'+data.recent.length+t(' mục gần đây · ',' recent items · ')+reports84+t(' mục có báo cáo',' reported items')+(data.recent.length===80?t(' · Giới hạn 80 mục',' · Limit 80'):'')
  reviewList84.replaceChildren()
  if(!rows.length)reviewList84.append(p(data.recent.length?t('Không có nội dung khớp bộ lọc.','No matching items.'):t('Chưa có bài công khai để kiểm duyệt. Báo cáo mới sẽ được ưu tiên hiển thị.','No public content to review yet. Reported items appear first.')))
  for(const item of rows){
   const closed=item.closed===2
   const state=closed?t('Đã ẩn','Hidden'):t('Đang hiện','Visible')
   const change=(op,label)=>btn(label,async()=>{
    if(confirm(label+' · '+(item.title||t('Bình luận','Comment'))+'?'))await save({op,id:item.id})
   })
   reviewList84.append(box(e('small','@'+item.handle+' · '+(names[item.kind]||t('Bình luận','Comment'))+' · '+state+' · '+item.reports+t(' báo cáo',' reports')),h(item.title||t('Bình luận','Comment')),p(item.body),...JSON.parse(item.reasonsJson||'[]').map(v=>p('⚑ '+v)),row(change(closed?'restore':'hide',closed?t('Hiện lại','Restore'):t('Ẩn nội dung','Hide')),item.reports>0&&change('resolve',t('Đánh dấu đã xử lý','Resolve reports')))))
  }
 }
 query84.oninput=filter84.onchange=list84
 list84()
 const feedback84=section84('feedback',t('Góp ý','Feedback'))
 const sources84=section84('sources',t('Nguồn tin','Sources'))
 const settings84=section84('settings',t('Cài đặt','Settings'))
 const publishers84=me.owner&&section84('publishers',t('Tổ chức','Publishers'))
 const log84=section84('activity',t('Nhật ký','Activity'))

const results42=e('details','','panel42')
 results42.append(e('summary',t('Góp ý của thành viên','Member feedback')))
 const replies42=e('div');results42.append(replies42)
 async function page42(at){
  replies42.replaceChildren(p(t('Đang tải…','Loading…')))
  const x=await api('feedback42?office=1&offset='+at).catch(()=>null)
  if(!x)return retry84(replies42,()=>page42(at))
  if(!x.stats.n)return replies42.replaceChildren(p(t('Chưa nhận được góp ý nào từ thành viên.','No feedback yet.')))
  replies42.replaceChildren(h(x.stats.n+t(' phản hồi',' responses')+(x.stats.n?' · '+x.stats.avg+'/5':'')))
  for(const item of x.items)replies42.append(box(e('strong',topics42[item.topic]+' · '+item.score+'/5'),p(item.note),e('small',date(item.at))))
  replies42.append(row(at>0&&btn(t('Trang trước','Previous'),()=>page42(at-50)),x.stats.n>at+50&&btn(t('Trang tiếp','Next'),()=>page42(at+50))))
 }
 results42.ontoggle=()=>{if(results42.open)page42(0).catch(fail)}

 for(const [endpoint,caption] of [['jobs-direct',t('Việc từ nhà tuyển dụng','Employer openings')],['contests42',t('Cuộc thi có biểu mẫu','Contests with forms')]]){
  const counter=h('…')
  board.append(box(e('small',caption),counter))
  api(endpoint).then(r=>{counter.textContent=String(r.items.length)}).catch(()=>{counter.textContent='—'})
 }
 for(const [k,v] of Object.entries({members:t('Thành viên','Members'),jobs:t('Việc cộng đồng','Community jobs'),contests:t('Cuộc thi cộng đồng','Community contests'),founders:t('Gian miễn phí','Free listings'),bytes:t('Tệp và dung lượng giữ chỗ','File reservations')}))board.append(box(e('small',v),h(k==='bytes'?size25(stats[k]):String(stats[k]))))
 M.append(access84)
 if(roster)M.append(roster,directory85())
 M.append(writing,writer85(),review84,row(query84,filter84),status84,reviewList84,feedback84,results42,sources84)
 access84.before(badge86())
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
   world.replaceChildren(head)
   loaded=true
   try{
    const s=await api('office-world')
    const marks={queued:t('Chưa thiết lập kênh gửi thư','Waiting for setup'),sending:t('Đang chờ kết quả gửi','Waiting for confirmation'),accepted:t('Google đã nhận lệnh gửi','Accepted by Google'),uncertain:t('Chưa rõ kết quả, không tự gửi lặp','Uncertain, no automatic retry')}
    const chosen=s.items.filter(x=>x.eligible)
    world.append(h(t('Kênh gửi hồ sơ','Application channel')),p(marks[s.test]||s.test),p(s.poll?t('Kết nối gần nhất · ','Last contact · ')+date(s.poll):t('Chưa có lượt kết nối.','No connection yet.')),p(s.enabled?t('Đang nhận hồ sơ.','Open for applications.'):t('Chưa nhận hồ sơ công khai.','Public applications closed.')))
    if(s.open||s.connected)world.append(btn(s.open?t('Dừng nhận hồ sơ','Pause applications'):t('Xác nhận đã nhận thư thử và mở ứng tuyển','Confirm test receipt and enable applications'),async()=>{
     if(!confirm(s.open?t('Dừng nhận hồ sơ mới?','Stop new applications?'):t('Anh đã thấy thư VV-37 tại Gmail Viera và đồng ý cho thành viên gửi từng hồ sơ đến các tin đã kiểm tra bên dưới?','Received the VV-37 test in Viera Gmail and ready to allow individual applications to reviewed listings below?')))return
     if(!canReload84())return;await api('office-world',{open:!s.open,received:!s.open});location.reload()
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
   }catch{world.replaceChildren(head,p(t('Không tải được nguồn. Đóng rồi mở lại để thử lại.','Source unavailable. Close and reopen to retry.')));loaded=false}
  }
 }

 const canReload84=()=>!dirty84||confirm(t('Thao tác này tải lại trang. Bỏ cài đặt chưa lưu?','This action reloads the page. Discard unsaved settings?'))
 const save=async d=>{if(d.op!=='settings'&&!canReload84())return;await api('office',d);location.reload()}
 const opts=Object.entries({jobs:t('Đăng việc','Post jobs'),contests:t('Mở cuộc thi','Host contests'),products:t('Đăng sản phẩm','Add products'),uploads:t('Gửi tệp','File sharing')}).map(([k,v])=>[k,...checkbox(v,cfg[k])])
 const panel=form([['notice',t('Thông báo toàn trang','Announcement'),'area',350,cfg.notice,true]],t('Lưu cài đặt','Save settings'),async d=>{
  const diff=compare84()
  if(!diff.length||!confirm(t('Áp dụng các thay đổi sau cho toàn trang?','Apply these changes site-wide?')+'\n\n'+diff.join('\n')))return
  await save({...d,op:'settings',rev:cfg.rev,...Object.fromEntries(opts.map(([k,,i])=>[k,i.checked]))})
 })
 panel.querySelector('button').before(row(...opts.map(item=>item[1])))
 const save84=panel.querySelector('button'),notice84=panel.elements.notice,live84=p(''),preview84=p('')
 live84.role='status'
 function compare84(){
  const diff=opts.filter(([k,,i])=>i.checked!==!!cfg[k]).map(([,label,i])=>(i.checked?t('Bật ','Enable '):t('Tắt ','Disable '))+label.textContent)
  const msg=notice84.value.trim()
  if(msg!==(cfg.notice||''))diff.push(msg?t('Thông báo mới · ','New announcement · ')+msg:t('Gỡ thông báo','Remove announcement'))
  return diff
 }
 function changes84(){
  const diff=compare84()
  dirty84=!!diff.length;save84.disabled=!dirty84
  live84.textContent=notice84.value.length+'/350 · '+(dirty84?t('Có thay đổi chưa lưu','Unsaved changes'):t('Chưa có thay đổi','No changes'))
  preview84.textContent=notice84.value.trim()?t('Xem trước · ','Preview · ')+notice84.value.trim():t('Không hiển thị thông báo.','No announcement.')
 }
 const reset84=e('button',t('Hoàn tác chỉnh sửa','Discard changes'));reset84.type='button'
 reset84.onclick=()=>{notice84.value=cfg.notice||'';for(const [k,,i] of opts)i.checked=!!cfg[k];changes84()}
 save84.before(live84,preview84);save84.after(reset84)
 panel.oninput=panel.onchange=changes84;changes84()
 M.append(settings84,box(h(t('Cài đặt cộng đồng','Community settings')),panel))
 if(me.owner){
 M.append(publishers84)
 const org=form([['handle',t('Tên tài khoản Google đã công khai hồ sơ','Public Google account handle'),'text',28]],t('Cho phép đồng bộ tin','Enable publishing'),async d=>{if(canReload84()&&confirm(t('Cho phép đăng việc và cuộc thi qua API?','Allow publishing through the API?')+' @'+d.handle)){await api('publisher',{...d,op:'approve'});location.reload()}})
 org.append(btn(t('Dừng quyền đồng bộ','Suspend publishing'),async()=>{if(org.reportValidity()&&canReload84()&&confirm(t('Thu hồi quyền đăng tin tự động?','Suspend automatic publishing?')+' @'+org.elements.handle.value)){await api('publisher',{handle:org.elements.handle.value,op:'suspend'});location.reload()}}))
 M.append(box(h(t('Tổ chức đăng tin','Publishers')),org))
 const advanced84=e('details')
 advanced84.append(e('summary',t('Khóa và hướng dẫn API đăng tin','Publishing keys and API guide')))
 M.append(advanced84)
 await publishing(advanced84).catch(()=>advanced84.append(p(t('Chưa tải được thông tin đồng bộ.','Could not load publishing details.'))))
 }
 const op84={...Object.fromEntries(Object.entries(names).map(([k,v])=>['official_'+k,'VieVot · '+v])),...Object.fromEntries(Object.entries(actions85).map(([k,v])=>['member_'+k,v])),article_edit:t('Cập nhật bài','Updated post'),article_publish:t('Đăng bài','Published post'),settings:t('Cập nhật cài đặt','Settings updated'),hide:t('Ẩn nội dung','Hidden'),restore:t('Hiện lại','Restored'),resolve:t('Xử lý báo cáo','Resolved'),approve:t('Cấp quyền đồng bộ','Publishing enabled'),suspend:t('Dừng đồng bộ','Publishing suspended')}
 M.append(log84)
 const anchor85=Array.from(M.querySelectorAll('h2[id]')).find(v=>'#'+v.id===location.hash)
 if(anchor85)anchor85.scrollIntoView({block:'start'})
 if(!data.log.length)M.append(p(t('Chưa có thao tác quản trị được ghi nhận.','No admin activity recorded yet.')))
 else M.append(p(t('Tối đa 20 thao tác gần nhất','Up to 20 recent actions')),...data.log.map(x=>p([date(x.at),op84[x.op]||x.op,x.target].filter(Boolean).join(' · '))))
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
  if(back==='/products/?cart=1'){location.replace(back);return}
  if(back==='/surveys/'){location.replace('/surveys/');return}
  location.replace(/^\/(?:(?:products|jobs|contests)\/\?item=|community\?post=)[a-f0-9]{32}$/.test(back)?back:'/profile/')
 }
 const pass=async d=>{
  const flow=reg?'register':'login',opts=await api('auth/begin',{flow,...d})
  const key=reg?await navigator.credentials.create({publicKey:PublicKeyCredential.parseCreationOptionsFromJSON(opts)}):await navigator.credentials.get({publicKey:PublicKeyCredential.parseRequestOptionsFromJSON(opts)})
  await finish(flow,key.toJSON())
 }
 const supports=window.PublicKeyCredential?.parseCreationOptionsFromJSON&&window.PublicKeyCredential?.parseRequestOptionsFromJSON
 const fallback=supports?form(reg?[['handle',t('Tên đăng nhập · 3–28 ký tự a–z, 0–9, _','Username · 3–28 characters a–z, 0–9, _'),'text',28]]:[],reg?t('Tạo khóa truy cập','Create a passkey'):t('Dùng khóa truy cập','Sign in with a passkey'),pass):p(t('Cập nhật trình duyệt để dùng khóa truy cập.','Update your browser to use passkeys.'))
 const panel=box(h(t('Tiếp tục với Google','Continue with Google')),googleArea,help,e('hr'),h(t('Khóa truy cập thiết bị','Device passkey')),fallback,a(reg?t('Đã có khóa? Đăng nhập','Already have a passkey? Sign in'):t('Tạo tài khoản bằng khóa truy cập','Create an account with a passkey'),(reg?'/login/':'/register/')+(Q.get('back')==='/products/?cart=1'?'?back=%2Fproducts%2F%3Fcart%3D1':'')),p(t('Chọn cùng cách đăng nhập mỗi lần. Tài khoản Google và tài khoản dùng khóa truy cập được tạo riêng. Hãy lưu khóa trong trình quản lý có đồng bộ để dùng trên thiết bị khác.','Use the same method each time. Google and passkeys create separate accounts. Save your passkey in a synced manager to use it across devices.')),a(t('Quyền riêng tư','Privacy'),'/privacy/'))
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
const applications=window.application44?.({api,t,me,e,a,p,h,btn,box,row,form})
if(path==='/profile'){
 title(t('Hồ sơ của tôi','My profile'));if(!gate(false))return
 if(applications&&!Q.has('application')&&!applications.back49&&applications.afterLogin49())return
 if(applications?.back49&&!Q.has('application'))M.append(p(t('Lưu hồ sơ công khai để trở lại việc đã chọn. Email và CV ứng tuyển vẫn riêng tư.','Publish your profile to return to the selected job. Your application email and résumé remain private.')))
 if(applications){if(Q.has('application')){await applications.editor(M);return}applications.shortcut(M)}
 if(me.photo){const photo=e('img');photo.onerror=()=>photo.remove();Object.assign(photo,{alt:me.name,width:64,height:64,referrerPolicy:'no-referrer',src:me.photo});M.append(photo)}
 const profile84=form([['name',t('Tên hiển thị','Display name'),'text',65,me.name],['skills',t('Kỹ năng','Skills'),'text',200,me.skills],['about',t('Giới thiệu','About'),'area',800,me.about],['visible',t('Công khai hồ sơ và các bài đã đăng','Make profile and posts public'),'checkbox',0,me.visible,true]],t('Lưu hồ sơ','Save profile'),async d=>{
  if(onlyName84())return changeName84(d.name,profile84)
  await api('profile',{...d,visible:!!d.visible,previousName:me.name||''})
  location.href=d.visible&&Q.has('cart')?'/products/?cart=1':d.visible?(applications?.resume49||'/people/?slug='+me.handle):'/profile/?saved=1'+(applications?.back49?'&'+applications.back49:'')
 })
 const fields84=profile84.elements
 const onlyName84=()=>fields84.name.value.trim()!==(me.name||'')&&fields84.skills.value===(me.skills||'')&&fields84.about.value===(me.about||'').replace(/\r\n?/g,'\n')&&fields84.visible.checked===!!me.visible
 const sync84=()=>{
  const only=onlyName84()
  fields84.skills.required=fields84.about.required=!only
  profile84.querySelector('button').textContent=only?t('Lưu tên','Save name'):t('Lưu hồ sơ','Save profile')
 }
 fields84.name.after(e('small',t('Có thể đổi riêng tên trên VieVot. Tên trên Google và CV đã lưu giữ nguyên.','Change just your VieVot name. Google and saved CV names stay the same.')))
 profile84.oninput=profile84.onchange=sync84
 M.append(box(h(me.name||'@'+me.handle),profile84,Q.has('saved')&&p(t('Đã lưu hồ sơ riêng tư.','Private profile saved.'))));return
}
if(path==='/surveys'||path==='/hub'&&Q.get('tab')==='survey'){
 title(t('Góp ý cho VieVot','Feedback for VieVot'))
 if(!me.handle){
  M.append(note81(t('Góp ý cùng VieVot','Share feedback'),t('Bạn muốn làm gì dễ hơn?','What could be easier?'),t('Cho biết bạn đang ở trang nào, thao tác nào gây khó khăn và bạn mong đợi điều gì. Góp ý gắn với tài khoản và chỉ quản trị viên xem được. Đừng gửi mật khẩu hoặc CV.','Tell us which page you visited, what got in the way and what you expected. Feedback is linked to your account and visible to admins. Do not send passwords or résumés.'),a(t('Đăng nhập để góp ý','Sign in to give feedback'),'/login/?back=%2Fsurveys%2F','vvstart'),a(t('Tạo tài khoản','Create account'),'/register/?back=%2Fsurveys%2F')))
  return
 }
 M.classList.add('feedback42')
 M.append(p(t('Điều gì giúp bạn hoàn thành công việc nhanh hơn?','What could help you get things done faster?')))
 if(!gate(false))return
 const previous=(await api('feedback42')).entry
 const card=group('form','panel42')
 const subject=e('select')
 subject.id='topic42'
 for(const [k,v] of Object.entries(topics42))subject.append(new Option(v,k))
 subject.value=previous?.topic||'general'
 const scoring=e('fieldset'),ratings=row()
 const legend=e('legend',t('Bạn hài lòng đến mức nào?','How satisfied are you?'))
 for(let i=1;i<=5;i++){
  const radio=e('input');radio.type='radio';radio.name='score';radio.value=i;radio.required=true;radio.checked=previous?.score===i
  const label=e('label',String(i));label.prepend(radio);ratings.append(label)
 }
 scoring.append(legend,ratings,e('small',t('1 · Rất thất vọng                         5 · Rất hài lòng','1 · Very dissatisfied                         5 · Very satisfied')))
 const note=e('textarea');note.id='note42';note.rows=5;note.maxLength=900;note.value=previous?.note||''
 note.placeholder=t('Ví dụ, tôi muốn lọc việc theo múi giờ…','For example, I want to filter work by time zone…')
 const a1=e('label',t('Chủ đề','Topic'));a1.htmlFor=subject.id
 const a2=e('label',t('Đề xuất hoặc mô tả lỗi (không bắt buộc)','Suggestion or issue (optional)'));a2.htmlFor=note.id
 const status=e('p');status.role='status'
 const send=e('button',previous?t('Cập nhật góp ý','Update feedback'):t('Gửi góp ý','Send feedback'),'vvstart')
 card.append(a1,subject,scoring,a2,note,e('small',t('Góp ý gắn với tài khoản, chỉ bạn và quản trị viên xem được. Lần gửi mới sẽ thay bản trước. Đừng nhập mật khẩu hay dữ liệu riêng tư.','Stored against your account and visible only to you and admins. Updating replaces your earlier response. Omit passwords and private data.')),row(send),status)
 card.onsubmit=async event=>{
  event.preventDefault();if(send.disabled)return
  send.disabled=true;status.textContent=''
  try{
   await api('feedback42',{score:Number(new FormData(card).get('score')),topic:subject.value,note:note.value.trim()})
   status.textContent=t('Cảm ơn bạn! VieVot đã nhận góp ý.','Thank you! Your feedback has been received.')
   send.textContent=t('Cập nhật góp ý','Update feedback')
  }catch(ex){status.textContent=ex.message==='rate'?t('Bạn đã cập nhật nhiều lần. Hãy thử lại sau.','Please wait before updating again.'):t('Chưa lưu được. Hãy thử lại.','Could not save. Try again.')}finally{send.disabled=false}
 }
 M.append(card);return
}


const pageOffset=/^\d{1,6}$/.test(Q.get('offset'))?Number(Q.get('offset')):0
function pages(n,count,cls=''){ 
 const at=k=>{const qs=new URLSearchParams(Q);qs.set('offset',k);return path+'?'+qs}
 if(pageOffset||count===n){const links=row(pageOffset&&a(t('← Trang trước','← Previous'),at(Math.max(pageOffset-n,0))),count===n&&a(t('Trang tiếp →','Next →'),at(pageOffset+n)));if(cls)links.classList.add(cls);M.append(links)}
}
if(path==='/people'||path.startsWith('/u/')){
 const slug=(Q.get('slug')||'').slice(0,28)
 title(slug?'@'+slug:t('Tìm cộng sự','Find talent'))
 const term=(Q.get('q')||'').trim().slice(0,65)
 if(!slug){
  M.append(p(t('Tìm người theo kỹ năng rồi xem hồ sơ, theo dõi hoặc nhắn tin để bàn dự án.','Search by skill, review portfolios and message someone about your project.')))
  const form=group('form','row22 search25'),input=e('input'),go=e('button',t('Tìm cộng sự','Find talent'),'vvstart')
  input.name='q'; input.type='search';input.value=term;input.maxLength=65
  input.placeholder=t('Tên, kỹ năng hoặc công cụ…','Name, skill or tool…');input.setAttribute('aria-label',input.placeholder)
  form.append(input,go)
  M.append(form,row(...['UI/UX','React','Figma','Flutter','3D'].map(s=>a(s,'/people/?q='+encodeURIComponent(s),'chip25')),term&&a(t('Xóa bộ lọc','Clear'),'/people/')))
 }
 const d=await api('people?slug='+encodeURIComponent(slug)+'&offset='+(slug?0:pageOffset)+'&q='+encodeURIComponent(slug?'':term))
 const list=grid()
 for(const x of d.items){
  const follow=btn(x.following?t('Đang theo dõi','Following'):t('Theo dõi','Follow'),async()=>{await api('follow',{target:x.id,on:!x.following});location.reload()})
  const profile=box(group('div','person81',person81(x),group('div','',a(x.name||x.handle,'/people/?slug='+encodeURIComponent(x.slug||x.handle),'name22'),x.name&&/^g_[a-f0-9]{12}$/.test(x.handle)?null:e('div','@'+x.handle))),x.title&&e('strong',x.title),x.about&&p(x.about))
  if(!slug&&d.items.length===1)profile.classList.add('single81')
  profile.append(x.id===me.id?a(t('Chỉnh sửa hồ sơ','Edit profile'),'/profile'):me.handle?row(follow,contact(x.handle)):a(t('Đăng nhập để liên hệ','Sign in to contact'),'/login'))
  list.append(profile)
 }
 if(!d.items.length)list.append(box(h(slug?t('Hồ sơ chưa công khai','Profile unavailable'):term?t('Chưa có hồ sơ phù hợp','No matching profiles'):t('Giới thiệu kỹ năng của bạn','Introduce your skills')),p(t('Chỉ hồ sơ thành viên tự công khai mới xuất hiện ở đây.','Only profiles made public by their owners appear here.')),a(t('Xem sản phẩm','Explore products'),'/products/')))
 if(!slug){
  pages(100,d.items.length)
  if(!term&&!pageOffset&&d.items.length<=2)M.append(note81(t('Gợi ý cho cộng sự','Collaboration tip'),t('Bắt đầu bằng một yêu cầu cụ thể','Start with a clear request'),t('Tôi cần thiết kế 4 màn hình đặt lịch trên điện thoại. Tôi đã có nội dung và bộ nhận diện. Bạn có thể gửi một dự án tương tự, thời gian dự kiến và báo giá không?','I need four mobile booking screens. The copy and brand kit are ready. Could you share a similar project, your availability and a quote?'),a(t('Xem mẫu yêu cầu dự án →','Read the project brief guide →'),'/community/?guide=brief')))

  M.append(group('section','panel42',h(t('Bạn cần người cho dự án?','Looking for project help?')),p(t('Đăng công việc với yêu cầu và ngân sách cụ thể, hoặc mở hồ sơ để người khác tìm thấy bạn.','Post a brief and budget, or publish your profile so others can find you.')),row(a(t('Đăng việc','Post a job'),'/publish/?kind=job','vvstart'),a(t('Hồ sơ của tôi','My profile'),me.handle?'/profile/':'/login/'))))
 }
 return
}

if(path==='/messages'){
 title(t('Tin nhắn','Messages'));if(!gate(false))return
 const to=(Q.get('to')||'').toLowerCase()
 if(to&&!/^[a-z0-9_]{3,28}$/.test(to))return M.append(a(t('Về hộp thư','Back to inbox'),'/messages/'))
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
 const read=async()=>{if(document.hidden)return;const x=await api('messages?'+new URLSearchParams({to,offset:pageOffset}));compose(x);msgs.replaceChildren(...x.items.map(bubble25));if(!msgs.childElementCount){
   if(pageOffset)msgs.append(a(t('Về đầu cuộc trò chuyện','Back to latest messages'),'/messages/?to='+encodeURIComponent(to)))
   else if(to&&(!peer||peer.id===me.id||x.blocked))msgs.append(a(t('Về hộp thư','Back to inbox'),'/messages/'))
   else if(to)msgs.append(p(t('Hãy giới thiệu dự án, thời gian và nội dung bạn cần trao đổi.','Introduce the project, timeline and what you need help with.')))
   else msgs.append(note81(t('Hộp thư','Inbox'),t('Bắt đầu một cuộc trò chuyện','Start a conversation'),t('Mở hồ sơ một cộng sự và chọn Nhắn tin. Cuộc trò chuyện và tệp hai bên trao đổi sẽ xuất hiện tại đây.','Open a creator profile and choose Message. Conversations and shared files appear here.'),a(t('Tìm cộng sự','Find talent'),'/people/','vvstart'),a(t('Xem sản phẩm','Browse products'),'/products/')))
  }M.querySelector('.msgNav')?.remove();pages(150,x.items.length,'msgNav')}
 await read();setInterval(()=>read().catch(()=>{if(!msgs.childElementCount)msgs.append(a(t('Tải lại tin nhắn','Reload messages'),location.href))}),60000);return
}
if(path==='/desk'){
 title(t('Việc của tôi','My work'));if(!gate(false))return
 M.append(row(a(t('Việc đã đăng','My listings'),'/jobs?mine=1'),a(t('Cuộc thi của tôi','My contests'),'/contests?mine=1')))
 const d=await api('desk');for(const x of d.items)M.append(box(e('small',x.mine?t('Đã ứng tuyển','Applied'):t('Hồ sơ ứng tuyển','Application')),a(x.title,'/jobs/?item='+x.id,'name22'),p(x.body),x.doc&&applications?.fileButton(x),x.handle==='vievot'?official86(x):contact(x.handle,'@'+x.handle)))
 if(!d.items.length)M.append(note81(t('Hồ sơ và ứng viên','Applications and candidates'),t('Theo dõi hồ sơ ứng tuyển','Track applications'),t('Đơn ứng tuyển trực tiếp cho tin do thành viên đăng và hồ sơ gửi đến tin của bạn sẽ hiện ở đây. Đơn do hệ thống khác tiếp nhận có thể không xuất hiện.','Applications to member listings and responses to your own jobs appear here. Externally processed applications may not appear.'),a(t('Tìm việc','Explore jobs'),'/jobs/','vvstart'),a(t('Cập nhật CV','Edit résumé'),'/profile/?application=1'),a(t('Đăng việc','Post a job'),'/publish/?kind=job')));return
}
if(path==='/publish'||path==='/products/'&&Q.has('new')){
 const kind=path==='/products/'?'product':Object.hasOwn(names,Q.get('kind'))?Q.get('kind'):'job'
 title(t('Đăng trên VieVot','Publish on VieVot'))
 const branded=canBrand86&&!Q.has('parent')
 if(!gate(!branded))return
 if(branded)M.append(badge86())
 const parent=Q.get('parent')||'',timed=['contest','job'].includes(kind)
 M.append(row(...Object.keys(names).map(k=>a(names[k],'/publish?kind='+k,kind===k?'vvstart':''))))
 const fields=[['title',t('Tiêu đề','Title'),'text',90],['category',t('Danh mục','Category'),'text',48],['body',timed?t('Yêu cầu, ngân sách hoặc giải thưởng, cách bàn giao','Requirements, budget or prize, delivery terms'):t('Mô tả, nhu cầu hợp tác','Description and collaboration goals'),'area',2000]]
 if(timed)fields.push(['deadline',t('Hạn chót theo giờ của bạn','Deadline in local time'),'datetime-local'])
 fields.push(['video',t('Video YouTube','YouTube video')+(parent?'':t(' · tùy chọn',' · optional')),'url',400,'',!parent])
 M.append(box(h(names[kind]),p(t('Nội dung sẽ hiển thị công khai. VieVot chưa xử lý tiền công hay giải thưởng.','This will be public. VieVot does not handle payments or prize money yet.')),form(fields,t('Đăng công khai','Publish'),async d=>{
 if(d.video){const u=new URL(d.video);if(u.protocol!=='https:'||!['youtu.be','www.youtube.com','youtube.com','m.youtube.com'].includes(u.hostname))throw Error();d.video=u.hostname==='youtu.be'?u.pathname.slice(1):u.searchParams.get('v')||u.pathname.split('/shorts/')[1];if(!d.video)throw Error()}
 if(timed)d.deadline=new Date(d.deadline).getTime()
 if(branded&&!confirm86(d.title))return
 const r=await api('entry',{...d,kind,parent,...(branded?{official:true}:{})});location.href=url({...r,kind})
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
  M.append(box(h(me.name||'@'+me.handle),p(t('Các thiết bị khác sẽ cần đăng nhập lại. Phiên trên thiết bị này vẫn hoạt động.','Other devices will need to sign in again. This session will stay active.')),panel,status));return
 }
 const privacy=path==='/privacy'
 if(!privacy){title(t('Hợp tác cùng VieVot','Partner with VieVot'));partner81();return}
 title(privacy?t('Quyền riêng tư','Privacy'):t('Hợp tác cùng VieVot','Partner with VieVot'))
 M.append(box(...(privacy?[
 p(t('Hồ sơ ứng tuyển và tệp riêng được lưu trên Cloudflare D1. Chỉ khi bạn xác nhận gửi, chủ tin trên VieVot mới xem được nội dung và tải CV. CV tự tạo được lưu theo bản gửi, tệp tải lên ngừng chia sẻ nếu bạn thay hoặc gỡ tệp. Xóa hồ sơ ứng tuyển sẽ thu hồi các tệp CV trên VieVot, nhưng không xóa nội dung đơn, bản đã tải hay hồ sơ đã chuyển đến hệ thống tuyển dụng. Khi bạn xác nhận gửi qua một kết nối được hỗ trợ, VieVot chuyển câu trả lời và CV đến hệ thống ghi trên đơn. Nếu chọn mở đơn với hồ sơ, bạn cho phép chuyển các trường phù hợp và CV tự tạo dạng văn bản qua phiên trình duyệt Cloudflare vào mẫu Greenhouse của nhà tuyển dụng. Greenhouse có thể nhận dữ liệu trước khi bạn nộp. Không chia sẻ đường dẫn phiên. Đóng cửa sổ đơn để kết thúc phiên. Bạn có thể tự điền thay thế.','Your application profile and private files are stored on Cloudflare D1. VieVot job posters receive your text and résumé only after you submit. Generated résumés use a snapshot. Replacing or deleting an uploaded file revokes its access. Deleting your application profile revokes shared résumé files on VieVot but does not remove submitted text, downloaded copies or applications already transferred to a hiring system. On confirmation, supported integrations send your answers and résumé to the system identified on the form. Opening a form with your profile transfers matching fields and generated résumé text through a Cloudflare browser session into the employer’s Greenhouse form. Greenhouse may receive data before submission. Keep the session URL private. Close the form to end the session. Manual entry remains available.')),
 p(t('Biểu mẫu đối tác chỉ kết nối Tally khi bạn chọn mở. Thông tin đã điền được gửi cho đơn vị nhận hồ sơ qua Tally. Tệp tin nhắn chỉ hai bên tải được. Free lưu 7 ngày, Pro lưu 30 ngày. Nội dung chat giữ lại sau khi tệp hết hạn. Chỉ mở tệp từ người bạn tin tưởng. Bản dùng thử kết nối máy chủ tác giả khi bấm mở.','Partner forms only connect to Tally on request. Form data goes to the organizer via Tally. Message files are available only to participants for 7 days on Free or 30 days on Pro. Chat text remains. Only open trusted files. Demos connect to the creator’s host on demand.')),
 p(t('Đăng nhập Google sẽ điền tên và ảnh vào hồ sơ riêng. VieVot lưu mã nhận dạng Google đã băm, không lưu mật khẩu Google. Với khóa truy cập, thiết bị giữ khóa riêng. Trang web tĩnh được phân phối qua GitHub Pages.','Google sign-in fills your private profile with your name and picture. VieVot stores a hashed Google identifier and never stores Google passwords. Your authenticator holds your private passkey. GitHub Pages delivers the static site.')),
 p(t('VieVot dùng cookie đăng nhập trong 7 ngày. Bạn có thể ẩn hồ sơ và gỡ bài. Bài đăng và bình luận là công khai. Không đưa thông tin nhạy cảm vào bài đăng.','Sign-in cookies last 7 days. You can hide your profile and remove your posts. Posts and comments are public. Keep sensitive data out of posts.')),
 p(t('Cloudflare lưu tài khoản, tin nhắn và hồ sơ ứng tuyển. Tin nhắn dành cho hai bên, hồ sơ ứng tuyển dành cho người nộp và chủ tin. Không có mã hóa đầu cuối. Liên hệ để yêu cầu xóa dữ liệu hoặc báo cáo vi phạm.','Cloudflare stores accounts, messages and applications. Messages are for participants, applications for the applicant and listing owner. There is no end-to-end encryption. Contact us for deletion or abuse reports.')),
 p(t('Góp ý được lưu cùng tài khoản. Quản trị viên xem nội dung và điểm. Biểu mẫu việc làm hoặc cuộc thi chỉ kết nối với đơn vị nhận hồ sơ khi bạn chủ động mở. Đơn vị đó xử lý thông tin theo chính sách riêng. Video chỉ kết nối YouTube khi bạn nhấn phát.','Feedback is saved against your account. Admins can read your comments and rating. Job and contest forms connect to their operators only when you open them. Their own privacy practices apply. YouTube connects when you play a video.'))]:[p(t('Tuyển người làm ứng dụng, website, thiết kế hoặc tổ chức cuộc thi. Đăng từng tin bằng hồ sơ công khai, hoặc kết nối API để tự động đăng và đóng nhiều tin sau khi xác minh tổ chức. Vui lòng cung cấp phạm vi, ngân sách, hạn nộp, cách nghiệm thu và thanh toán.','Hire for app, web and design projects or host a contest. Publish from a public profile, or sync listings and closures by API after organization approval. Include the scope, budget, deadline, review and payment terms.'))]),a('vieralab.com@gmail.com','mailto:vieralab.com@gmail.com')))
 if(!privacy)M.append(row(a(t('Đăng việc','Post a job'),'/publish/?kind=job','vvstart'),a(t('Tạo cuộc thi','Post a contest'),'/publish/?kind=contest'),a(t('Gian hàng & API','Studio & API'),productHub)))
 return
}

const kind=path==='/products/'?'product':path.startsWith('/contests')||Q.get('tab')==='contest'?'contest':path==='/community'?'post':'job'
const item=path.split('/')[2]||Q.get('item')||Q.get('post')||''
if(!me.handle&&(Q.has('following')||Q.has('mine'))&&!item){title(names[kind]);gate(false);return}
 if(kind==='post'&&!item&&Q.has('guide')){
  const key=Q.get('guide')
  if(key==='all'){title(t('Cộng đồng','Community'));M.append(a(t('← Tất cả bài viết','← All posts'),'/community/'),guideList81(guides81()))}
  else readGuide81(guides81().find(g=>g.id===key))
  return
 }
const mine83=!item&&Q.has('mine'),following83=!item&&Q.has('following')
const section83={product:t('Sản phẩm của tôi','My products'),post:t('Bài viết của tôi','My posts'),contest:t('Cuộc thi của tôi','My contests'),job:t('Việc đã đăng','My listings')}
title(mine83?section83[kind]:following83?t('Đang theo dõi','Following'):kind==='post'&&!item?t('Cộng đồng','Community'):names[kind])
const qs=new URLSearchParams({kind,item,offset:item?0:pageOffset});for(const k of ['mine','following'])if(Q.has(k)&&me.handle)qs.set(k,'1')
if(kind==='product'&&!item&&Q.get('cat'))qs.set('cat',Q.get('cat'))
if(kind==='product'&&!item&&chosen95.length)qs.set('purpose',chosen95.join(','))
if(!item&&Q.get('q'))qs.set('q',Q.get('q').slice(0,100))
const data=await api('feed?'+qs).catch(()=>null)
if(!Array.isArray(data?.items)){
 M.append(note81(names[kind],t('Tạm thời chưa tải được dữ liệu','Could not load this page'),t('Kiểm tra kết nối rồi thử lại.','Check your connection and try again.'),a(t('Tải lại','Retry'),location.href,'vvstart')))
 return
}
if(!item){
 if(kind==='product'){
  const top=row(a(t('Gian hàng & API','Studio & API'),productHub),me.handle&&a(mine83?t('Tất cả sản phẩm','All products'):t('Của tôi','My products'),mine83?'/products/':'/products/?mine=1'))
  M.querySelector('h1').classList.add('studioTitle25')
  M.querySelector('h1').after(top)
  filters95()
  if(!mine83&&!following83&&!pageOffset)M.classList.add('market89')
 }
 if(!mine83&&!following83&&(kind==='contest'||kind==='job'))M.append((kind==='contest'&&window.calls42||kind==='job'&&document.querySelector('script[data-direct]'))?document.createDocumentFragment():choices32(kind),p(kind==='job'?t('Tìm công việc phù hợp.','Find an opening.'):t('Xem điều kiện và mở biểu mẫu của ban tổ chức ngay tại đây.','Check eligibility and open the organizer’s entry form here.')))
 const q=e('input');q.type='search';q.ariaLabel=t('Tìm kiếm','Search');q.maxLength=100;q.value=(Q.get('q')||'').slice(0,100);q.placeholder=t('Tìm theo tên, danh mục…','Search by name or category…')
 M.append(kind==='product'?document.createDocumentFragment():row(a(kind==='product'?t('Đăng sản phẩm','Add a product'):t('Đăng mới','Create'),kind==='product'?newProduct:'/publish?kind='+kind,'vvstart'),kind!=='product'&&!mine83&&me.handle&&a(t('Của tôi','Mine'),path+'?mine=1'),kind!=='product'&&a(t('Tất cả','All'),path)),q)
 if(mine83||following83){q.placeholder=q.ariaLabel=t('Tìm trong mục này…','Search this section…')}
 else if(kind==='post'){
  q.placeholder=t('Tìm bài viết, chủ đề hoặc hướng dẫn…','Search posts, topics or guides…')
  q.ariaLabel=q.placeholder
  if(!Q.has('mine')&&!Q.has('following')&&data.items.length===0&&!Q.get('q'))q.placeholder=q.ariaLabel=t('Tìm trong hướng dẫn…','Search guides…')
 }
 let list=grid()
 const search=e('form');search.className='row22 search25';q.before(search)
 const go=e('button',t('Tìm kiếm','Search'),'vvstart')
 search.append(q,go);search.onsubmit=ev=>{
  ev.preventDefault();const query=new URLSearchParams(Q);query.delete('offset')
  if(q.value.trim())query.set('q',q.value.trim());else query.delete('q')
  location.assign(path+'?'+query)
 }
 if(kind==='product'&&chosen95.length&&!data.items.length){
  if(!Q.get('q'))search.remove()
  list.replaceWith(noProducts95())
  if(pageOffset)pages(80,0)
  return
 }
 list.replaceChildren(...data.items.map(card25))
 if(M.classList.contains('market89')){
  if(!data.items.length&&!Q.get('q')){search.remove();list.remove()}
  await shop89(M.querySelector('h1').nextElementSibling,!!data.items.length)
  if(!data.items.length&&!Q.get('q'))return
 }
 if(kind==='post'&&!pageOffset&&!Q.has('mine')&&!Q.has('following')){
  const term=fold42(q.value.trim())
  const picks=guides81().filter(g=>fold42([g.title,g.summary,g.category,...g.steps.flat()].join(' ')).includes(term))
  if(picks.length&&!data.items.length){list.remove();M.append(guideList81(picks));return}
  if(!term&&data.items.length>0&&data.items.length<3)list.after(guideList81(picks))
  else if(!term&&data.items.length)list.before(a(t('Góc chia sẻ của VieVot →','Guides from VieVot →'),'/community/?guide=all'))
  else if(term&&picks.length)list.after(guideList81(picks))
 }
if(kind==='contest'&&window.calls42&&!Q.has('mine')&&!Q.has('following')&&!pageOffset){
  const selected=Q.get('call')
  const results=await window.calls42(api,t).catch(()=>null)
  if(!results){
    list.before(note81(names.contest,t('Chưa tải được thông tin từ ban tổ chức','Could not load organizer details'),t('Hãy thử lại để xem các cuộc thi từ nguồn bên ngoài.','Retry to see contests supplied by organizers.'),a(t('Thử lại','Retry'),location.href)))
    if(!list.childElementCount||selected)return
   }
  for(const c of (results||[]).sort((x,y)=>x.until-y.until)){
   if(selected?selected!==c.id:!fold42([c.name,c.org,c.topic,c.who,c.reward,c.id==='firstcut'?'phim film student video animation hoạt hình sinh viên':c.id==='catit'?'cat mèo thủ công art craft':c.id==='haply'?'3d thiết kế sản phẩm product design':'nghệ thuật thiết kế tranh design illustration art'].join(' ')).includes(fold42(q.value.trim())))continue
   const card=box(e('small',c.org),h(c.name),p(c.topic),e('strong',c.reward),p(c.who),p(t('Hạn nộp · ','Deadline · ')+c.date))
   card.classList.add('call42',c.id+'42')
   if(!selected){card.append(a(t('Thể lệ và nộp bài →','Details and entry →'),'/contests/?call='+c.id,'vvstart'));list.append(card);continue}
   list.classList.add('wide42');list.replaceChildren(card)
   card.prepend(a(t('← Các cuộc thi','← All contests'),'/contests/'))
   const notes=e('ul')
   for(const line of c.notes)notes.append(e('li',line))
   const consent=e('input');consent.type='checkbox'
   const label=e('label',t(' Tôi đã đọc điều kiện và đủ tuổi tự nộp hoặc là người giám hộ.',' I reviewed eligibility and am an adult entrant or a guardian.'))
   label.prepend(consent)
   const holder=e('div')
   const open=btn(t('Mở biểu mẫu tại đây','Open entry form here'),async()=>{
    if(!consent.checked||holder.childElementCount)return
    if(!(await window.calls42(api,t)).some(v=>v.id===c.id)){holder.append(p(t('Đã ngừng nhận bài.','Entry closed.')));return}
    if(!consent.checked)return
    const frame=e('iframe','','embed42')
    frame.title=c.org;frame.sandbox='allow-forms allow-scripts allow-same-origin'
    frame.referrerPolicy='no-referrer';frame.allow="camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'"
    frame.src=c.url
    const close=btn(t('Đóng biểu mẫu','Close form'),()=>{if(confirm(t('Đóng và bỏ nội dung chưa gửi?','Discard any unsent entry?'))){holder.replaceChildren();open.hidden=false;label.hidden=false;open.focus()}})
    holder.append(row(e('strong',c.org),close),frame);open.hidden=true;label.hidden=true
    frame.scrollIntoView({block:'nearest'})
   },'vvstart')
   open.disabled=true;consent.onchange=()=>{open.disabled=!consent.checked}
   card.append(notes,p(t('Miễn phí. Người dưới 18 tuổi cần phụ huynh hoặc người giám hộ thực hiện. Khi mở, trình duyệt kết nối trực tiếp với ban tổ chức. Họ nhận tệp, xác nhận bài và xét giải. VieVot không lưu bài hay cộng lượt thi.','Free entry. Under 18? Have a guardian handle your entry. Opening connects you to the organizer, who collects files, confirms entries and awards prizes. VieVot does not store or count entries.')),label,row(open),holder)
   return
  }
  if(selected){list.replaceChildren(box(h(t('Biểu mẫu hiện không khả dụng','Entry form unavailable')),a(t('Các cuộc thi khác','All contests'),'/contests/')));return}
 }

if(kind==='job'&&!Q.has('mine')&&!Q.has('following')&&!pageOffset){
if(document.querySelector('script[data-direct="39"]')){
   const result=await api('jobs-direct').catch(()=>null)
   const groups={all:t('Tất cả','All'),web:'Web',app:t('Ứng dụng','Apps'),design:t('Thiết kế','Design')}
   const areas={global:t('Toàn cầu','Worldwide'),emea:t('Châu Âu, Trung Đông và châu Phi','Europe, Middle East and Africa'),emeatz:t('Theo múi giờ châu Âu, Trung Đông và châu Phi','EMEA time zones'),utc:t('UTC −5/−4 đến +1/+2 · Giới hạn quốc gia','UTC −5/−4 to +1/+2 · Country restrictions'),wm:t('Chỉ tại các nước Wikimedia tuyển dụng','Wikimedia hiring countries only'),na:t('Mỹ và Canada','US and Canada'),can:t('Canada · Giờ miền Đông hoặc miền Trung','Canada · Eastern or Central time'),us:t('Mỹ · Giờ miền Đông hoặc miền Trung','US · Eastern or Central time')}
   const clean=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase()
   const query=clean(q.value.trim()).split(/\s+/)
   const openings=(result?.items||[]).filter(x=>query.every(word=>clean([x.company,x.title,areas[x.area],groups[x.group],x.group,'remote từ xa',x.area==='global'?'worldwide toàn cầu':'',x.group==='design'?'thiết kế':'lập trình developer',x.id===5150422?'app javascript typescript':'',x.id===8472765?'hợp đồng contract':''].join(' ')).includes(word)))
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
   const openForm=async j=>{
    const dialog=e('dialog','','form39')
    const close=btn(t('Đóng','Close'),()=>{if(!dialog.querySelector('iframe')||confirm(t('Đóng biểu mẫu? Nội dung chưa gửi có thể bị mất.','Close this form? Unsaved answers may be lost.')))dialog.close()})
    const label=e('strong',j.company+' · '+j.title)
    label.id='jobTitle39';dialog.setAttribute('aria-labelledby',label.id)
    const top=group('header','top39',label,close),inside=e('section')
    dialog.addEventListener('cancel',ev=>{ev.preventDefault();close.click()})
    dialog.addEventListener('close',()=>dialog.remove(),{once:true})
    dialog.append(top,inside);document.body.append(dialog)
    inside.append(e('strong',areas[j.area]),p(descriptions[j.id]))
    if(!me.handle)inside.append(p(t('Đăng nhập VieVot để mở hồ sơ ứng tuyển.','Sign in to VieVot to continue.')),a(t('Đăng nhập','Sign in'),'/login','vvstart'))
    else if(!me.completion.ready)inside.append(p(t('Hoàn thành hồ sơ VieVot trước khi ứng tuyển.','Complete your VieVot profile before applying.')),a(t('Hoàn thành hồ sơ','Complete profile'),'/profile','vvstart'))
    else{
     inside.append(p(t('Nhà tuyển dụng nhận hồ sơ qua Greenhouse ngay trong cửa sổ này. Khi mở biểu mẫu, trình duyệt kết nối với Greenhouse. VieVot không gửi thay bạn, lưu câu trả lời hay xử lý tiền công.','The employer receives your application via Greenhouse in this window. Opening the form connects your browser to Greenhouse. VieVot does not submit for you, store your answers or process compensation.')))
     if(j.company==='Canonical')inside.append(p(t('Canonical yêu cầu bạn tự viết câu trả lời, không sử dụng AI. Có các đợt gặp mặt trực tiếp trong năm.','Canonical requires answers in your own words without AI and periodic in-person meetings.')))
     inside.append(p(t('Đọc điều kiện địa điểm, tự điền và nhấn “Submit application”. Chỉ coi hồ sơ đã gửi khi biểu mẫu xác nhận.','Check eligibility, enter your details and select “Submit application”. Wait for confirmation from the form.')))
     const note=p('');note.setAttribute('role','status')
     const launch=btn(t('Mở biểu mẫu tại đây','Open form here'),async()=>{
      note.textContent=t('Đang kiểm tra tin…','Checking opening…')
      let target
      try{target=await api('jobs-direct?job='+j.id)}catch(ex){
       if(ex.message==='expired'||ex.message==='invalid')note.textContent=t('Tin đã thay đổi hoặc ngừng tuyển. Vui lòng tải lại danh sách.','This opening has changed or closed. Refresh the list.')
       else note.textContent=t('Chưa xác nhận được tình trạng tin. Hãy thử lại sau.','Unable to verify the opening. Please retry later.')
       return
      }
      if(!dialog.open||target.id!==j.id||!/^https:\/\/job-boards\.greenhouse\.io\/(canonical|wikimedia|gitlab|grafanalabs)\/jobs\/[0-9]+$/.test(target.url)||!target.url.endsWith('/'+j.id))return
      const frame=e('iframe')
      frame.setAttribute('sandbox','allow-scripts allow-forms allow-same-origin')
      frame.setAttribute('allow',"camera 'none'; microphone 'none'; geolocation 'none'; payment 'none'")
      frame.referrerPolicy='no-referrer';frame.title=label.textContent;frame.src=target.url
      const hint=e('small',t('Biểu mẫu của nhà tuyển dụng · Greenhouse · Nếu không tải được, hãy đóng và thử lại.','Employer form · Greenhouse · If unavailable, close and retry.'))
      inside.replaceChildren(hint,frame);inside.className='loaded39'
     },'vvstart')
     inside.append(launch,note)
    }
    dialog.showModal()
   }
   if(!result)list.before(p(t('Tạm thời chưa tải được việc quốc tế. Hãy tải lại trang.','Could not load international openings. Please reload.')))
   if(openings.length){
    const pane=e('section','','direct39'),controls=row(),counter=e('small'),cards=e('div','','grid22')
    counter.setAttribute('role','status')
    const international=e('input');international.type='checkbox'
    const label=e('label',t('Chỉ toàn cầu','Worldwide only'));label.prepend(international)
    let active='all'
    const draw=()=>{
     const rows=openings.filter(j=>(active==='all'||j.group===active)&&(!international.checked||j.area==='global'))
     counter.textContent=rows.length+t(' tin tuyển dụng · Làm từ xa',' openings · Remote')
     for(const button of controls.querySelectorAll('button')){
      button.setAttribute('aria-pressed',String(active===button.value))
      button.classList.toggle('active25',active===button.value)
     }
     cards.replaceChildren()
     if(!rows.length)cards.append(p(t('Chưa có tin khớp cả hai điều kiện. Hãy bỏ bộ lọc toàn cầu.','No matches. Try clearing the worldwide filter.')))
     for(const j of rows){
      const card=box(e('small',j.company+' · '+groups[j.group]),h(j.title.split(' | ')[0]),p(descriptions[j.id]),e('span',areas[j.area]))
      card.append(btn(t('Xem và ứng tuyển','View and apply')+' →',()=>openForm(j),'chip25'))
      cards.append(card)
     }
    }
    for(const [key,value] of Object.entries(groups)){
     const button=btn(value,()=>{active=key;draw()},'chip25')
     button.value=key;controls.append(button)
    }
    international.onchange=draw
    controls.append(label);pane.append(controls,counter,cards);list.before(pane);draw()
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

 if(!list.childElementCount&&kind==='contest'&&!Q.has('q')&&!Q.has('mine')&&!pageOffset&&!Q.has('following')){list.append(note81(names.contest,t('Chuẩn bị cho lần dự thi tiếp theo','Prepare for your next entry'),t('Hiện chưa có cuộc thi đang mở. Xem trước cách kiểm tra quyền công bố, định dạng và thời hạn.','No contests are open. Review publication rights, file formats and timing.'),a(t('Đọc hướng dẫn','Read guide'),'/community/?guide=entry','vvstart'),a(t('Tổ chức cuộc thi','Host a contest'),'/partners/')));return}
 if(!list.childElementCount&&!M.querySelector('.direct39')&&(kind==='post'||kind==='product'||Q.has('mine')||Q.has('q')||pageOffset||Q.has('following'))){list.append(blank81(kind));pages(80,0);return}
 if(!list.childElementCount&&!M.querySelector('.direct39')){
 const copy=Q.has('q')||Q.has('mine')||pageOffset?t('Chưa có tin phù hợp.','No matching listings.'):kind==='job'?t('Chưa có việc đang nhận hồ sơ trực tiếp.','No openings currently accepting applications here.'):kind==='contest'?t('Chưa có cuộc thi đang nhận bài.','No contests accepting entries yet.'):t('Chưa có nội dung phù hợp.','No matching entries yet.')
 const whatsNext=['job','contest'].includes(kind)
 list.append(box(h(copy),p(whatsNext?t('Trong lúc chờ, hãy chia sẻ sản phẩm để người cần hợp tác có thể xem và liên hệ với bạn.','Share a product so potential collaborators can try it and reach you.'):t('Đăng sản phẩm của bạn hoặc gặp gỡ các thành viên.','Share what you built or meet other members.')),row(a(t('Đăng sản phẩm','Add a product'),newProduct,'vvstart'),a(t('Tìm cộng sự','Find collaborators'),'/people/'),a(t('Hợp tác','Partner with us'),'/partners/'))))
 }
 pages(80,data.items.length);return
}
const x=data.items[0];if(!x)return M.append(note81(names[kind],t('Nội dung không khả dụng','Content unavailable'),t('Nội dung có thể đã được gỡ hoặc chuyển sang riêng tư.','This item may have been removed or made private.'),a(t('Xem tất cả','View all'),path)))
if(x.mine&&!me.visible&&!x.official)return M.append(box(h(x.title),p(x.body),a(t('Hồ sơ đang ẩn','Profile is hidden'),'/profile'),btn(t('Gỡ bài','Remove post'),async()=>{if(confirm(t('Gỡ bài này?','Remove this post?'))){await api('remove',{id:x.id});location.href='/profile'}})))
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
 card.append(row(btn((x.liked?'♥ ':'♡ ')+x.likes,async()=>{await api('like',{target:x.id,on:!x.liked});location.reload()}),x.mine?remove(x.id):x.official?a(t('Góp ý','Feedback'),'/surveys/'):contact(x.handle)))
 if(!form32&&kind==='job'&&!x.mine&&x.deadline>Date.now()&&gate())card.append(form([['body',t('Đề xuất của bạn','Your proposal'),'area',1800]],t('Ứng tuyển','Apply'),async d=>{await api('apply',{...d,target:x.id});location.href='/desk'}))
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
 if(!seen.size)container.append(p(type==='comment'?t('Chưa có bình luận. Bạn muốn hỏi tác giả điều gì?','No comments yet. What would you like to ask the author?'):t('Các bài dự thi công khai sẽ xuất hiện tại đây.','Public entries will appear here.')))
}
if(kind==='contest'){
 M.append(h(t('Bài dự thi','Entries')))
 await thread('post',grid(),desc)
}
M.append(h(t('Bình luận','Comments')))
if(me.handle)M.append(form([['body',t('Viết bình luận','Leave a comment'),'area',600]],t('Gửi','Post'),async d=>{await api('comment',{...d,target:x.id});location.reload()}))
const comments=e('div');M.append(comments)
await thread('comment',comments,c=>box(row(author(c),e('small',date(c.created)),c.mine&&remove(c.id)),p(c.body)))
})().catch(()=>{const again=document.createElement('a');again.href=location.href;again.textContent=localStorage.vievotLang==='vi'?'Chưa tải được dữ liệu. Thử lại →':'Could not load data. Try again →';document.querySelector('#page').append(again)})

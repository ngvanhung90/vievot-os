'use strict';
window.calls42=async function(api,t){
 const state=await api('contests42')
 return [
  {id:'ocean',org:'Khaled bin Sultan Living Oceans Foundation',name:'Science Without Borders® Challenge',topic:t('Vẽ tranh về an toàn hàng hải và bảo tồn biển.','Illustrate safer navigation and protection of ocean life.'),date:t('1 tháng 3, 2027 · 23:59 giờ miền Đông Mỹ','March 1, 2027 · 11:59 pm ET'),until:Date.parse('2027-03-02T04:59:00Z'),short:t('01 tháng 3','Mar 1'),reward:t('Học bổng tới 500 USD','Up to $500 in scholarships'),who:t('Học sinh 11–19 tuổi · Toàn cầu','School students aged 11–19 · Worldwide'),notes:[
   t('Chủ đề “Navigate with Care”. Dành cho học sinh phổ thông hoặc học tại nhà có giáo viên bảo trợ.','“Navigate with Care” is open to primary, secondary and home-school students with a sponsoring teacher.'),
   t('Một tranh 2D thủ công, chưa dự thi nơi khác, không dùng AI. Chuẩn bị ảnh tác phẩm và hai ảnh tiến độ có mặt tác giả.','One original handmade 2D artwork, no AI or previous contest entries. Prepare a final photo and two progress photos showing the artist.'),
   t('Cần thông tin giáo viên và phụ huynh. Tuổi 11–12 cần mẫu đồng ý riêng. Vào bán kết phải gửi bản gốc qua bưu điện.','Teacher and guardian contacts required. Ages 11–12 need a separate consent form. Semifinalists must mail the original.'),
   t('Ban tổ chức có thể dùng tác phẩm để quảng bá và giáo dục. Không đăng ảnh xác minh lên cộng đồng.','The organizer may use entries for outreach and education. Keep verification photos out of public posts.')],
   url:'https://www.livingoceansfoundation.org/science-without-borders-challenge/submission-form/'},
  {id:'art',org:'TERAVARNA Foundation',name:'Made of Memories',topic:t('Kể lại một khoảnh khắc hạnh phúc bằng nghệ thuật thị giác.','Capture a moment of joy through visual art.'),date:t('5 tháng 4, 2027 · Nên gửi trước ngày này','April 5, 2027 · Submit before this date'),until:Date.parse('2027-04-05T00:00:00Z'),short:t('05 tháng 4','Apr 5'),reward:t('Triển lãm và chứng nhận','Exhibition and certificates'),who:t('Giới hạn theo nhóm quốc gia','Country eligibility applies'),notes:[
  t('Chỉ dành cho nghệ sĩ thuộc các nước thu nhập thấp hoặc trung bình thấp theo phân loại của Ngân hàng Thế giới. Kiểm tra danh sách trong biểu mẫu.','Only artists from low- or lower-middle-income countries as classified by the World Bank. Check the form for eligibility.'),
  t('Mỗi người một tác phẩm 2D hoặc 3D do mình sáng tạo, không dùng AI. Ảnh JPG/JPEG tối đa 2 MB theo biểu mẫu.','One human-made 2D or 3D work per person, no AI. Upload a JPG/JPEG up to 2 MB as specified in the form.'),
  t('Giải là cơ hội giới thiệu tác phẩm và chứng nhận. Quỹ có quyền trưng bày và quảng bá không độc quyền.','Recognition and exhibition opportunities. The foundation retains nonexclusive rights to exhibit and promote submissions.')],
  url:'https://www.teravarna.org/mbzqkryxwafncepljvduhsgotirakqweznxypfmlchvubjtdorqkaseiwngy'}
 ].filter(c=>c.until>Date.now()&&state.items.some(x=>x.id===c.id))
}

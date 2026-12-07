/* Ôn tập cuối HKI – NGỮ PHÁP – Tiếng Anh 6 Global Success (Unit 1–6)
   60 câu / đề, 7 phần. Kiểu câu:
   mcq   {t:'mcq', q, o[], k, e, v}   – [x] trong q = phần gạch chân
   fill  {t:'fill', q:'…___…', a[], e, v}  – a[] = các đáp án được chấp nhận
   write {t:'write', q, s, a[], e, v} – q = câu gốc/từ gợi ý, s = phần đầu cho sẵn, a[] = câu đầy đủ được chấp nhận
   pass  trên câu đầu của đoạn văn, chỗ trống {1}..{6} */
window.CFG = {lop:6, sub:'Tiếng Anh 6 Global Success · Ngữ pháp Unit 1–6 (hiện tại đơn, hiện tại tiếp diễn, sở hữu cách, giới từ chỉ nơi chốn, so sánh hơn, danh từ đếm được/không đếm được, must/mustn\'t, should/shouldn\'t, some/any)', units:'Unit 1–6'};
(function(){
function M(q, o, k, e, v){ return {t:'mcq', q:q, o:o, k:k, e:e, v:v}; }
function F(q, a, e, v){ return {t:'fill', q:q, a:a, e:e, v:v}; }
function W(q, s, a, e, v){ return {t:'write', q:q, s:s, a:a, e:e, v:v}; }
var LEAD = {
 A:'Viết dạng đúng của động từ / tính từ trong ngoặc.',
 B:'Chọn đáp án đúng để hoàn thành câu.',
 C:'Chọn phần gạch chân có LỖI SAI. Sau khi nộp, xem lời giải để biết cách sửa.',
 D:'Chọn câu có nghĩa GẦN NHẤT với câu đã cho.',
 E:'Viết lại câu bắt đầu bằng phần cho sẵn sao cho nghĩa không đổi (gõ tiếp phần còn lại).',
 F:'Dùng từ gợi ý viết thành câu hoàn chỉnh (chia động từ, thêm từ cần thiết).',
 G:'Đọc đoạn văn, viết dạng đúng của từ trong ngoặc.'
};
function P(L, tab, t, k, items){ return {tab:tab, t:L + ' · ' + t, k:k, lead:LEAD[L], items:items}; }
window.DE = [
{ // ĐỀ 1
parts:[
P('A','Chia động từ','Chia dạng đúng của động từ / tính từ','np',[
 F('My father ___ (work) in a hospital.',['works'],'Hiện tại đơn, chủ ngữ số ít (My father) → works.','Bố tôi làm việc ở bệnh viện.'),
 F('Look! The children ___ (play) in the schoolyard.',['are playing'],'"Look!" → hiện tại tiếp diễn: are + V-ing.','Nhìn kìa! Bọn trẻ đang chơi ở sân trường.'),
 F('She usually ___ (not/go) to school by bus.',['does not go','doesn\'t go'],'Hiện tại đơn phủ định, chủ ngữ số ít: does not + V.','Cô ấy thường không đi học bằng xe buýt.'),
 F('Listen! Somebody ___ (knock) at the door.',['is knocking'],'"Listen!" → hiện tại tiếp diễn: is + V-ing.','Nghe này! Có ai đang gõ cửa.'),
 F('My sister ___ (have) long black hair.',['has'],'Hiện tại đơn, chủ ngữ số ít: have → has.','Chị tôi có mái tóc đen dài.'),
 F('We ___ (visit) our grandparents next Sunday. We bought the train tickets yesterday.',['are visiting','are going to visit'],'Kế hoạch đã sắp xếp (đã mua vé) → hiện tại tiếp diễn chỉ tương lai: are visiting.','Chủ nhật tới chúng tôi sẽ thăm ông bà. Hôm qua đã mua vé tàu rồi.'),
 F('Mai ___ (study) English every evening.',['studies'],'Hiện tại đơn, chủ ngữ số ít; phụ âm + y → ies: studies.','Mai học tiếng Anh mỗi tối.'),
 F('Ha Noi is ___ (big) than Hue.',['bigger'],'So sánh hơn tính từ ngắn: big → bigger (gấp đôi phụ âm cuối).','Hà Nội lớn hơn Huế.'),
 F('My new house is ___ (modern) than my old one.',['more modern'],'So sánh hơn tính từ dài: more + adj.','Nhà mới của tôi hiện đại hơn nhà cũ.'),
 F('Phong ___ (watch) TV at the moment.',['is watching'],'"at the moment" → hiện tại tiếp diễn.','Lúc này Phong đang xem ti vi.')
]),
P('B','Chọn đáp án','Chọn đáp án đúng','np',[
 M("There ___ a sofa and two armchairs in the living room.", ["are","be","is","am"], 2, "There is + danh từ số ít đứng ngay sau (a sofa).", "Trong phòng khách có một ghế sofa và hai ghế bành."),
 M("The cat is sleeping ___ the table.", ["under","at","to","into"], 0, "under: ở dưới (chỉ vị trí).", "Con mèo đang ngủ dưới gầm bàn."),
 M("This is ___ bedroom.", ["Lan","Lans'","Lan is","Lan's"], 3, "Sở hữu cách: tên người + 's → Lan's (của Lan).", "Đây là phòng ngủ của Lan."),
 M("We ___ a picnic this weekend. We are so excited!", ["have","are having","has","had"], 1, "Kế hoạch tương lai gần → hiện tại tiếp diễn.", "Cuối tuần này chúng tôi đi dã ngoại. Chúng tôi háo hức lắm!"),
 M("Life in the city is ___ than life in the countryside.", ["noisy","noisier","more noisy","noisiest"], 1, "Tính từ 2 âm tiết tận cùng -y: noisy → noisier.", "Cuộc sống thành phố ồn ào hơn nông thôn."),
 M("My school is ___ than your school.", ["good","more good","best","better"], 3, "good → better (so sánh hơn bất quy tắc).", "Trường tôi tốt hơn trường bạn."),
 M("How ___ water do you drink every day?", ["much","many","long","often"], 0, "water không đếm được → how much.", "Mỗi ngày bạn uống bao nhiêu nước?"),
 M("There aren't ___ eggs in the fridge.", ["some","a","any","an"], 2, "Câu phủ định + danh từ số nhiều → any.", "Trong tủ lạnh không có quả trứng nào."),
 M("Would you like ___ tea?", ["any","many","a","some"], 3, "Lời mời (Would you like…?) dùng some.", "Bạn có muốn uống chút trà không?"),
 M("You ___ wear a helmet when you ride a motorbike. It's the law.", ["mustn't","can't","must","don't"], 2, "must: phải (bắt buộc theo luật).", "Bạn phải đội mũ bảo hiểm khi đi xe máy. Đó là luật."),
 M("You ___ swim in this river. It's very dangerous.", ["must","mustn't","should","can"], 1, "mustn't: không được (cấm) – vì nguy hiểm.", "Bạn không được bơi ở con sông này. Rất nguy hiểm."),
 M("At Tet, children ___ say bad words.", ["shouldn't","should","must","can"], 0, "shouldn't: không nên (lời khuyên).", "Dịp Tết, trẻ em không nên nói lời không hay."),
 M("Minh ___ football with his friends every afternoon.", ["plays","play","is playing","playing"], 0, "\"every afternoon\" → hiện tại đơn; chủ ngữ số ít → plays.", "Chiều nào Minh cũng đá bóng với bạn."),
 M("Be quiet! The baby ___.", ["sleeps","is sleeping","sleep","sleeping"], 1, "\"Be quiet!\" → hành động đang xảy ra: is sleeping.", "Trật tự nào! Em bé đang ngủ."),
 M("The lamp is ___ the bed and the wardrobe.", ["next","in front","between","behind"], 2, "between A and B: ở giữa A và B.", "Cái đèn ở giữa giường và tủ quần áo.")
]),
P('C','Tìm lỗi sai','Tìm lỗi sai','np',[
 M('My brother [go] to school [by] bike [every] [morning].', ['go','by','every','morning'], 0, 'Sửa: go → goes (hiện tại đơn, chủ ngữ số ít).', 'Anh tôi đi học bằng xe đạp mỗi sáng.'),
 M('Look! The girls [are] [dance] [in] the [schoolyard].', ['are','dance','in','schoolyard'], 1, 'Sửa: dance → dancing (are + V-ing).', 'Nhìn kìa! Các bạn nữ đang nhảy ở sân trường.'),
 M('There [are] a [big] bookshelf [in] [my] room.', ['are','big','in','my'], 0, 'Sửa: are → is (a big bookshelf số ít).', 'Trong phòng tôi có một giá sách lớn.'),
 M('[How] [much] milk does she [drinks] [every] day?', ['How','much','drinks','every'], 2, 'Sửa: drinks → drink (sau does dùng động từ nguyên thể).', 'Mỗi ngày cô ấy uống bao nhiêu sữa?'),
 M('You [mustn\'t] [to] [run] [in] the classroom.', ['mustn\'t','to','run','in'], 1, 'Sửa: bỏ "to" (must/mustn\'t + V nguyên thể).', 'Các em không được chạy trong lớp.'),
 M('We [should] [not] [break] [nothing] at Tet.', ['should','not','break','nothing'], 3, 'Sửa: nothing → anything (câu đã có "not").', 'Dịp Tết chúng ta không nên làm vỡ thứ gì.'),
 M('There [isn\'t] [some] [bread] [on] the table.', ['isn\'t','some','bread','on'], 1, 'Sửa: some → any (câu phủ định).', 'Trên bàn không có chút bánh mì nào.'),
 M('My [father\'s] car is [more] [expensive] [then] his friend\'s.', ['father\'s','more','expensive','then'], 3, 'Sửa: then → than (so sánh hơn: … than …).', 'Xe của bố tôi đắt hơn xe của bạn ông ấy.')
]),
P('D','Câu đồng nghĩa','Chọn câu đồng nghĩa','np',[
 M("Nam is taller than Minh.", ["Minh is taller than Nam.","Nam is shorter than Minh.","Minh is as tall as Nam.","Minh is shorter than Nam."], 3, "Nam cao hơn Minh = Minh thấp hơn Nam.", "Nam cao hơn Minh."),
 M("My house has three bedrooms.", ["There is three bedrooms in my house.","My house are three bedrooms.","There are three bedrooms in my house.","There have three bedrooms in my house."], 2, "have → There are + danh từ số nhiều.", "Nhà tôi có ba phòng ngủ."),
 M("This is the bag of my sister.", ["This is my sister's bag.","This is my sisters bag.","This is my sister bag.","This bag is sister's my."], 0, "the bag of my sister = my sister's bag (sở hữu cách).", "Đây là cặp của chị tôi."),
 M("It is necessary to wear a helmet.", ["You mustn't wear a helmet.","You can't wear a helmet.","You don't wear a helmet.","You must wear a helmet."], 3, "necessary (cần thiết) = must (phải).", "Cần phải đội mũ bảo hiểm."),
 M("Don't swim here.", ["You must swim here.","You mustn't swim here.","You should swim here.","You can swim here."], 1, "Don't + V (lệnh cấm) = mustn't + V.", "Đừng bơi ở đây."),
 M("It's a good idea to visit your grandparents at Tet.", ["You shouldn't visit your grandparents at Tet.","You should visit your grandparents at Tet.","You mustn't visit your grandparents at Tet.","You can't visit your grandparents at Tet."], 1, "a good idea = should (lời khuyên).", "Thăm ông bà dịp Tết là ý hay."),
 M("My school is bigger than your school.", ["Your school is bigger than my school.","My school is smaller than your school.","Your school is as big as my school.","Your school is smaller than my school."], 3, "A lớn hơn B = B nhỏ hơn A.", "Trường tôi lớn hơn trường bạn.")
]),
P('E','Viết lại câu','Viết lại câu','wr',[
 W('Lan has a beautiful garden.', 'Lan\'s garden', ['Lan\'s garden is beautiful.'], 'Sở hữu cách: Lan has a … garden → Lan\'s garden is …', 'Vườn của Lan rất đẹp.'),
 W('My room is smaller than my brother\'s room.', 'My brother\'s room', ['My brother\'s room is bigger than my room.','My brother\'s room is bigger than mine.','My brother\'s room is larger than my room.','My brother\'s room is larger than mine.'], 'Đảo chủ ngữ → đổi tính từ ngược nghĩa: smaller → bigger.', 'Phòng anh tôi lớn hơn phòng tôi.'),
 W('There is a lamp on the desk.', 'The lamp', ['The lamp is on the desk.'], 'There is a … on … → The … is on …', 'Cái đèn ở trên bàn học.'),
 W('Don\'t eat too many sweets.', 'You', ['You shouldn\'t eat too many sweets.','You should not eat too many sweets.','You mustn\'t eat too many sweets.','You must not eat too many sweets.'], 'Lời khuyên/cấm: Don\'t + V → You shouldn\'t / mustn\'t + V.', 'Bạn không nên ăn quá nhiều kẹo.'),
 W('It is necessary for students to wear uniforms on Monday.', 'Students', ['Students must wear uniforms on Monday.','Students have to wear uniforms on Monday.'], 'necessary → must + V.', 'Học sinh phải mặc đồng phục vào thứ Hai.'),
 W('Hue is not as big as Ha Noi.', 'Ha Noi', ['Ha Noi is bigger than Hue.','Ha Noi is larger than Hue.'], 'A not as big as B → B bigger than A.', 'Hà Nội lớn hơn Huế.'),
 W('My plan for tomorrow: visit my uncle.', 'I', ['I am visiting my uncle tomorrow.','I am going to visit my uncle tomorrow.'], 'Kế hoạch đã định → hiện tại tiếp diễn: I am visiting …', 'Ngày mai tôi sẽ đi thăm chú.'),
 W('We have no milk left.', 'We don\'t have', ['We don\'t have any milk left.','We don\'t have any milk.'], 'no + N = not … any + N.', 'Chúng tôi không còn chút sữa nào.')
]),
P('F','Viết câu từ gợi ý','Viết câu từ gợi ý','wr',[
 W('my brother / usually / play / football / after school', '', ['My brother usually plays football after school.'], 'Hiện tại đơn + trạng từ tần suất đứng trước động từ thường; chủ ngữ số ít → plays.', 'Anh tôi thường đá bóng sau giờ học.'),
 W('Look! / the students / plant / trees / in the schoolyard', '', ['Look! The students are planting trees in the schoolyard.','The students are planting trees in the schoolyard.'], '"Look!" → hiện tại tiếp diễn: are planting.', 'Nhìn kìa! Học sinh đang trồng cây ở sân trường.'),
 W('there / be / two pictures / on / the wall', '', ['There are two pictures on the wall.'], 'There are + danh từ số nhiều.', 'Trên tường có hai bức tranh.'),
 W('the countryside / be / quiet / the city', '', ['The countryside is quieter than the city.'], 'So sánh hơn: quiet → quieter than.', 'Nông thôn yên tĩnh hơn thành phố.'),
 W('we / must / not / litter / in the park', '', ['We must not litter in the park.','We mustn\'t litter in the park.'], 'must not + V nguyên thể.', 'Chúng ta không được xả rác trong công viên.'),
 W('children / should / not / argue / at Tet', '', ['Children should not argue at Tet.','Children shouldn\'t argue at Tet.'], 'should not + V nguyên thể.', 'Trẻ em không nên cãi nhau dịp Tết.')
]),
P('G','Đoạn văn','Đoạn văn chia động từ','np',[
 (function(){ var r = F('___ (live)',['live'],'Thói quen/sự thật, chủ ngữ I → hiện tại đơn: live.','Tôi sống trong một ngôi nhà nhỏ ở Đà Nẵng.');
   r.pass = 'My name is Mai. I {1} in a small house in Da Nang. Every morning, I {2} to school with my best friend. Today is Sunday, and right now my family {3} in the living room. My father {4} the newspaper, and my mother is cooking lunch. My neighbourhood is {5} than the city centre, but I love it. Next week, we {6} our grandparents in Hue – we have already bought the tickets.'; return r; })(),
 F('___ (walk)',['walk'],'"Every morning" → hiện tại đơn: walk.','Sáng nào tôi cũng đi bộ đến trường với bạn thân.'),
 F('___ (relax)',['is relaxing'],'"right now" → hiện tại tiếp diễn; my family (số ít) → is relaxing.','Hôm nay Chủ nhật, lúc này cả nhà tôi đang thư giãn trong phòng khách.'),
 F('___ (read)',['is reading'],'Song song với "is cooking" → is reading.','Bố tôi đang đọc báo, còn mẹ đang nấu bữa trưa.'),
 F('___ (quiet)',['quieter','more quiet'],'Có "than" → so sánh hơn: quieter.','Khu phố tôi yên tĩnh hơn trung tâm thành phố, nhưng tôi yêu nó.'),
 F('___ (visit)',['are visiting','are going to visit'],'Kế hoạch đã sắp xếp (đã mua vé) → are visiting.','Tuần tới chúng tôi sẽ thăm ông bà ở Huế – đã mua vé rồi.')
])
]}
];
})();

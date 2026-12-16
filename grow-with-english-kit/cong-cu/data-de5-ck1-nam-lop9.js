(function(){
/* Đề 5 – Ôn tập cuối HKI lớp 9 (Unit 1–5), soạn mới cho HS Nam theo khung đề cương THCS Hoàng Hoa Thám (40 câu).
   Tiếp nối Đề 1–4 bản Word (G9_TVNP_U1-5_On tap cuoi HK1). Đáp án Claude soạn. */
var LL='ABCD';
function M(n,p,o,a,sk,tp,ex,g){return {t:'mcq',n:n,p:p,o:o,g:g||['','','',''],a:LL.indexOf(a),sk:sk,tp:tp,ex:ex}}
function F(n,p,a,sk,tp,ex,ph,alts){var q={t:'fill',n:n,p:p,a:a,sk:sk,tp:tp,ex:ex,ph:ph};if(alts)q.alts=alts;return q}
function B(n){return '<span class="blank">('+n+') ______</span>'}
function S(id,grp,title,sub,instr,sk,qs,groups){
  var s={id:id,grp:grp,title:title,sub:sub,instr:instr,sk:sk,selfcheck:false,qs:qs,groups:[]};
  (groups||[]).forEach(function(g,gi){
    var idx=[];qs.forEach(function(q,i){if(q.n>=g.from&&q.n<=g.to){q.gi=gi;idx.push(i)}});
    s.groups.push({i:gi,title:g.title||'',html:g.html,vi:g.vi||'',qs:idx});
  });
  return s;
}
var D='Đề 5';
var TF=['True (Đúng)','False (Sai)'];
var secs=[];

secs.push(S('n5a',D,'Phần I','Câu 1–16 · Trắc nghiệm',
 'Câu 1–2: chọn từ có phần gạch chân phát âm khác. Câu 3–4: chọn từ có trọng âm khác. Câu 5–16: chọn đáp án đúng.','np',[
 M(1,'Chọn từ có phần gạch chân phát âm khác:',['f<u>a</u>ther','h<u>a</u>ndicraft','b<u>a</u>lance','tr<u>a</u>ffic'],'A','pa','âm /ɑː/ – /æ/ (câu 1)',
  'father /ˈfɑːðə/: a đọc /ɑː/. handicraft /ˈhændikrɑːft/, balance /ˈbæləns/, traffic /ˈtræfɪk/: a đọc /æ/.',['bố','đồ thủ công','sự cân bằng','giao thông']),
 M(2,'Chọn từ có phần gạch chân phát âm khác:',['remember<u>ed</u>','preserv<u>ed</u>','visit<u>ed</u>','play<u>ed</u>'],'C','pa','đuôi -ed (câu 2)',
  'visited: động từ tận cùng /t/ → -ed đọc /ɪd/. remembered, preserved, played: tận cùng âm hữu thanh → /d/.',['đã nhớ','đã bảo tồn','đã thăm','đã chơi']),
 M(3,'Chọn từ có trọng âm chính khác:',['attraction','tradition','delicious','customer'],'D','pa','trọng âm 3 âm tiết (câu 3)',
  'customer /ˈkʌstəmə/ nhấn âm 1. attraction /əˈtrækʃn/, tradition /trəˈdɪʃn/, delicious /dɪˈlɪʃəs/ nhấn âm 2 (trước đuôi -tion, -cious).',['điểm thu hút','truyền thống','ngon','khách hàng']),
 M(4,'Chọn từ có trọng âm chính khác:',['balance','replace','ancient','traffic'],'B','pa','trọng âm 2 âm tiết (câu 4)',
  'replace /rɪˈpleɪs/ là động từ, nhấn âm 2. balance /ˈbæləns/, ancient /ˈeɪnʃənt/, traffic /ˈtræfɪk/ nhấn âm 1.',['sự cân bằng','thay thế','cổ xưa','giao thông']),
 M(5,'Life in the past was hard because people lacked modern ______ such as electricity and running water.',['amenities','artisans','landmarks','generations'],'A','tv','amenities (câu 5)',
  '"such as electricity and running water" (điện, nước máy) là các tiện nghi → <b>amenities</b>.',['tiện nghi','nghệ nhân','địa danh','thế hệ']),
 M(6,'In my village, the artisans ______ their weaving skills from generation to generation.',['look after','take off','turn up','hand down'],'D','tv','hand down (câu 6)',
  '"from generation to generation" (từ đời này sang đời khác) → <b>hand down</b> = truyền lại.',['chăm sóc','cất cánh / cởi ra','xuất hiện','truyền lại']),
 M(7,'I want to lose weight, so I am trying to ______ fast food and fizzy drinks.',['come up with','get on with','cut down on','look forward to'],'C','tv','cut down on (câu 7)',
  'Muốn giảm cân → ăn ít đồ ăn nhanh: <b>cut down on</b> = cắt giảm.',['nghĩ ra','hòa hợp với','cắt giảm','mong chờ']),
 M(8,'At 8 p.m. yesterday, we ______ a documentary about the Hung Kings.',['watched','were watching','are watching','have watched'],'B','np','quá khứ tiếp diễn (câu 8)',
  '"At 8 p.m. yesterday" = thời điểm cụ thể trong quá khứ → QKTD: <b>were watching</b>.',['đã xem (QKĐ)','đang xem (QKTD)','đang xem (HTTD)','đã xem (HTHT)']),
 M(9,'I wish my school ______ a bigger playground.',['has','will have','had','is having'],'C','np','câu ước hiện tại (câu 9)',
  'Ước điều trái với hiện tại: S + wish + S + V2/ed → <b>had</b>.',['có (HTĐ)','sẽ có','có (V2 – câu ước)','đang có']),
 M(10,'Have you ever ______ a hot-air balloon?',['ride','rode','ridden','riding'],'C','np','hiện tại hoàn thành (câu 10)',
  'Have + V3: ride – rode – <b>ridden</b>. "Have you ever …?" hỏi về trải nghiệm.',['cưỡi (V1)','(V2)','(V3)','(V-ing)']),
 M(11,'If it ______ tomorrow, we will stay at home and play board games.',['will rain','rains','rained','is raining'],'B','np','câu điều kiện loại 1 (câu 11)',
  'Điều kiện loại 1: If + S + V(s/es), S + will + V → If it <b>rains</b>. Mệnh đề If không dùng will.',['sẽ mưa','mưa (HTĐ)','đã mưa','đang mưa']),
 M(12,'The more crowded the city becomes, ______ the traffic is.',['the worse','the worst','worse','the bad'],'A','np','so sánh kép (câu 12)',
  'So sánh kép: The + so sánh hơn …, the + so sánh hơn … → <b>the worse</b> (bad – worse).',['càng tệ (so sánh hơn)','tệ nhất','tệ hơn (thiếu the)','tệ']),
 M(13,'Living in the city is very exciting, ______ it is also noisy and polluted.',['so','because','but','or'],'C','np','liên từ but (câu 13)',
  'Hai ý trái ngược (thú vị ↔ ồn ào, ô nhiễm) → <b>but</b>.',['vì vậy','bởi vì','nhưng','hoặc']),
 M(14,'Doing yoga every morning helps me feel calm and ______.',['stressed','anxious','tired','relaxed'],'D','tv','relaxed (câu 14)',
  '"calm and …" cần từ cùng nghĩa tích cực → <b>relaxed</b> = thư giãn.',['căng thẳng','lo âu','mệt mỏi','thư giãn']),
 M(15,'Tom: “Would you like to come to my house for dinner tonight?” – Lan: “______”',['No, I don\'t.','You\'re welcome.','Yes, I\'d love to.','Not at all.'],'C','gt','nhận lời mời (câu 15)',
  'Đáp lại lời mời "Would you like to …?" → nhận lời: <b>Yes, I\'d love to.</b>',['Không, mình không.','Không có gì.','Có, mình rất thích.','Không có gì / Không sao.']),
 M(16,'Mai: “I\'ve just won the first prize in the science fair!” – Nam: “______”',['Never mind.','Congratulations!','Good luck!','Same to you.'],'B','gt','chúc mừng (câu 16)',
  'Bạn vừa đạt giải → chúc mừng: <b>Congratulations!</b> Good luck dùng trước khi thi.',['Đừng bận tâm.','Chúc mừng!','Chúc may mắn!','Bạn cũng vậy nhé.'])
]));

var SIGN1='<div style="border:3px solid #c0392b;border-radius:10px;padding:12px;text-align:center;max-width:340px;margin:6px auto;background:#fff"><div style="font-size:30px">📷🚫</div><b style="font-size:18px">NO PHOTOGRAPHY<br>INSIDE THE MUSEUM</b></div>';
var SIGN2='<div style="border:3px solid #2c6020;border-radius:10px;padding:12px;max-width:380px;margin:6px auto;background:#fff;text-align:center"><b style="font-size:18px">CITY LIBRARY</b><br>Opening hours: Monday – Saturday, 8 a.m. – 8 p.m.<br><b>Closed on Sundays.</b><br>Books must be returned within 2 weeks.</div>';
secs.push(S('n5b',D,'Phần II','Câu 17–18 · Biển báo',
 'Nhìn biển báo / thông báo và chọn đáp án đúng.','rd',[
 M(17,'What does the sign mean?',['You can take photos in the museum.','You should buy photos at the museum.','Photos are sold outside the museum.','You must not take photos inside the museum.'],'D','rd','biển cấm (câu 17)',
  'NO PHOTOGRAPHY = không được chụp ảnh → <b>You must not take photos inside the museum.</b>',['Bạn có thể chụp ảnh trong bảo tàng.','Bạn nên mua ảnh ở bảo tàng.','Ảnh được bán bên ngoài bảo tàng.','Bạn không được chụp ảnh trong bảo tàng.']),
 M(18,'Which sentence is TRUE about the library?',['It opens every day.','You can borrow books for one month.','It is closed on Sundays.','It closes at 6 p.m.'],'C','rd','đọc thông báo (câu 18)',
  '"Closed on Sundays" → <b>It is closed on Sundays.</b> Thư viện mở thứ Hai – thứ Bảy, đóng lúc 8 giờ tối, mượn sách tối đa 2 tuần.',['Thư viện mở cửa mỗi ngày.','Bạn có thể mượn sách 1 tháng.','Thư viện đóng cửa Chủ nhật.','Thư viện đóng cửa lúc 6 giờ chiều.'])
],[{from:17,to:17,title:'Sign 1',html:SIGN1},{from:18,to:18,title:'Notice 2',html:SIGN2}]));

var BT='<p>Last summer, my class '+B(19)+' a trip to Bat Trang Pottery Village. It is about 15 km from the centre of Ha Noi. When we arrived, an artisan '+B(20)+' us around his workshop. He showed us how to '+B(21)+' the clay into bowls and vases. I tried to make a small cup, but it was harder than I thought. While I '+B(22)+' my cup, my friend Minh took a lot of photos. At the end of the day, we bought some souvenirs '+B(23)+' our families. It was one of the most '+B(24)+' experiences I have ever had.</p>';
var BTVI='Mùa hè năm ngoái, lớp mình đã có một chuyến đi đến làng gốm Bát Tràng. Làng cách trung tâm Hà Nội khoảng 15 km. Khi chúng mình đến, một nghệ nhân dẫn chúng mình đi xem xưởng của ông. Ông chỉ cho chúng mình cách nặn đất sét thành bát và bình. Mình thử làm một chiếc cốc nhỏ nhưng khó hơn mình nghĩ. Trong lúc mình đang vẽ chiếc cốc, bạn Minh chụp rất nhiều ảnh. Cuối ngày, chúng mình mua vài món quà lưu niệm cho gia đình. Đó là một trong những trải nghiệm đáng nhớ nhất mà mình từng có.';
secs.push(S('n5c',D,'Phần III','Câu 19–24 · Đọc điền',
 'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.','rd',[
 M(19,'Chỗ trống (19)',['went','took','made','did'],'B','tv','take a trip (câu 19)','Cụm cố định <b>take a trip</b> = đi một chuyến. "went" phải là "went on a trip".',['đi (cần on)','(took a trip) đi chuyến','làm','làm']),
 M(20,'Chỗ trống (20)',['showed','looked','took','gave'],'A','tv','show sb around (câu 20)','<b>show sb around</b> = dẫn ai đi tham quan.',['(show around) dẫn đi xem','nhìn','lấy / dẫn','đưa']),
 M(21,'Chỗ trống (21)',['weave','carve','shape','knit'],'C','tv','shape (câu 21)','Nặn đất sét thành bát, bình → <b>shape</b> = tạo hình, nặn.',['dệt','chạm khắc','nặn, tạo hình','đan']),
 M(22,'Chỗ trống (22)',['painted','was painting','paint','have painted'],'B','np','While + QKTD (câu 22)','While + QKTD cho hành động đang diễn ra; hành động khác (took photos) chen vào → <b>was painting</b>.',['đã vẽ','đang vẽ (QKTD)','vẽ','đã vẽ (HTHT)']),
 M(23,'Chỗ trống (23)',['to','with','for','at'],'C','tv','buy sth for sb (câu 23)','<b>buy sth for sb</b> = mua cái gì cho ai.',['đến','với','cho','tại']),
 M(24,'Chỗ trống (24)',['memory','memorise','memorably','memorable'],'D','tv','từ loại memorable (câu 24)','"the most … experiences": trước danh từ cần tính từ → <b>memorable</b> = đáng nhớ.',['kỉ niệm (n)','ghi nhớ (v)','một cách đáng nhớ (adv)','đáng nhớ (adj)'])
],[{from:19,to:24,title:'A trip to Bat Trang',html:BT,vi:BTVI}]));

var HCM='<p>My name is Quang and I live in Ho Chi Minh City, the biggest city in Viet Nam. Living in a big city has many advantages. There are modern hospitals, shopping centres and good schools. The public transport system is getting better, and the first metro line opened in 2024, so it is easier for people to get around.</p><p>However, city life also has some problems. The streets are often congested during rush hour, and the air is polluted because of the large number of motorbikes. The cost of living is also high, so many people have to work long hours.</p><p>To stay healthy, I cycle to school instead of going by motorbike taxi. At weekends, I go to Tao Dan Park with my friends to play badminton. I also try to go to bed before 11 p.m. My dream is to become an architect so that I can design greener and more liveable cities in the future.</p>';
var HCMVI='Mình tên là Quang và mình sống ở Thành phố Hồ Chí Minh, thành phố lớn nhất Việt Nam. Sống ở thành phố lớn có nhiều lợi thế. Có bệnh viện hiện đại, trung tâm mua sắm và trường học tốt. Hệ thống giao thông công cộng đang tốt hơn, tuyến metro đầu tiên khai trương năm 2024 nên mọi người đi lại dễ hơn. Tuy nhiên, cuộc sống thành phố cũng có vài vấn đề. Đường phố thường tắc nghẽn vào giờ cao điểm và không khí ô nhiễm vì có quá nhiều xe máy. Chi phí sinh hoạt cũng cao nên nhiều người phải làm việc nhiều giờ. Để giữ sức khỏe, mình đạp xe đến trường thay vì đi xe ôm. Cuối tuần, mình cùng bạn bè đến công viên Tao Đàn chơi cầu lông. Mình cũng cố đi ngủ trước 11 giờ đêm. Ước mơ của mình là trở thành kiến trúc sư để sau này có thể thiết kế những thành phố xanh hơn và đáng sống hơn.';
secs.push(S('n5d',D,'Phần IV','Câu 25–30 · Đọc hiểu',
 'Đọc bài. Câu 25–27: chọn True (Đúng) hoặc False (Sai). Câu 28–30: chọn đáp án đúng.','rd',[
 M(25,'The first metro line in the city opened in 2024.',TF,'A','rd','True/False (câu 25)','"the first metro line <b>opened in 2024</b>" → True.'),
 M(26,'The air in the city is clean because there are few motorbikes.',TF,'B','rd','True/False (câu 26)','"the air is <b>polluted</b> because of the <b>large number of motorbikes</b>" → False.'),
 M(27,'Quang goes to school by motorbike taxi.',TF,'B','rd','True/False (câu 27)','"I <b>cycle to school instead of</b> going by motorbike taxi" → Quang đạp xe → False.'),
 M(28,'What is one advantage of city life in the passage?',['a low cost of living','modern hospitals and good schools','quiet streets','fresh air'],'B','rd','chi tiết (câu 28)','"There are <b>modern hospitals, shopping centres and good schools</b>." Các ý còn lại đều trái với bài.',['chi phí sinh hoạt thấp','bệnh viện hiện đại và trường tốt','đường phố yên tĩnh','không khí trong lành']),
 M(29,'What does Quang do at weekends?',['He works long hours.','He goes to the cinema.','He plays badminton in a park.','He visits his grandparents.'],'C','rd','chi tiết (câu 29)','"At weekends, I go to Tao Dan Park with my friends to <b>play badminton</b>."',['Làm việc nhiều giờ.','Đi xem phim.','Chơi cầu lông ở công viên.','Thăm ông bà.']),
 M(30,'Why does Quang want to become an architect?',['to earn a lot of money','to build more hospitals','to travel around the world','to design greener and more liveable cities'],'D','rd','chi tiết (câu 30)','"…become an architect <b>so that I can design greener and more liveable cities</b>."',['để kiếm nhiều tiền','để xây thêm bệnh viện','để đi du lịch vòng quanh thế giới','để thiết kế thành phố xanh và đáng sống hơn'])
],[{from:25,to:30,title:'City life – Quang\'s story',html:HCM,vi:HCMVI}]));

var WF='Gõ dạng đúng của từ';
secs.push(S('n5e',D,'Phần V','Câu 31–36 · Dạng đúng của từ',
 'Viết dạng đúng của từ trong ngoặc.','wr',[
 F(31,'Ha Long Bay is famous for its natural <span class="blank">______</span> . (BEAUTIFUL)','beauty','tv','danh từ beauty (câu 31)','Sau tính từ "natural" và tính từ sở hữu "its" cần danh từ: beautiful → <b>beauty</b> (vẻ đẹp).',WF),
 F(32,'There are many <span class="blank">______</span> centres in my city, such as cinemas and game zones. (ENTERTAIN)','entertainment','tv','danh từ ghép entertainment centre (câu 32)','<b>entertainment centres</b> = trung tâm giải trí (danh từ đứng trước bổ nghĩa cho danh từ).',WF),
 F(33,'My sister is very <span class="blank">______</span> ; she can make lovely paper flowers. (CREATE)','creative','tv','tính từ creative (câu 33)','Sau "is very" cần tính từ: create → <b>creative</b> (sáng tạo).',WF),
 F(34,'Getting enough sleep is very <span class="blank">______</span> for teenagers. (IMPORTANCE)','important','tv','tính từ important (câu 34)','Sau "is very" cần tính từ: importance → <b>important</b> (quan trọng).',WF),
 F(35,'Bat Trang Village is <span class="blank">______</span> known for its pottery. (TRADITION)','traditionally','tv','trạng từ traditionally (câu 35)','Bổ nghĩa cho "known" (V3) cần trạng từ: tradition → traditional → <b>traditionally</b> (theo truyền thống, từ lâu đời).',WF),
 F(36,'My grandfather loves telling us about his <span class="blank">______</span> in the countryside. (CHILD)','childhood','tv','danh từ childhood (câu 36)','Sau "his" cần danh từ; nghĩa "thời thơ ấu" → <b>childhood</b>.',WF)
]));

var RW='Viết tiếp phần còn lại của câu';
secs.push(S('n5f',D,'Phần VI','Câu 37–40 · Viết lại câu',
 'Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ gõ PHẦN CÒN LẠI sau chữ cho sẵn.','wr',[
 F(37,'Study harder, or you will fail the exam.<br>→ If you <span class="blank">______</span>','don\'t study harder, you will fail the exam','wr','or → If … not (câu 37)',
  '"V…, or S + will …" = nếu không làm thì … → <b>If you don\'t study harder, you will fail the exam.</b> (ĐK loại 1, mệnh đề If phủ định.)',RW,
  ['do not study harder, you will fail the exam','don\'t study harder, you\'ll fail the exam','do not study harder, you\'ll fail the exam','don\'t study harder you will fail the exam','don\'t study harder, you will fail your exam']),
 F(38,'As the weather gets hotter, people use more electricity.<br>→ The hotter <span class="blank">______</span>','the weather gets, the more electricity people use','wr','so sánh kép (câu 38)',
  'The + so sánh hơn + S + V, the + so sánh hơn + S + V → <b>The hotter the weather gets, the more electricity people use.</b>',RW,
  ['the weather gets the more electricity people use','the weather is, the more electricity people use','the weather becomes, the more electricity people use']),
 F(39,'My mother was cooking. The power went off at that time.<br>→ While my mother <span class="blank">______</span>','was cooking, the power went off','wr','While + QKTD, QKĐ (câu 39)',
  'Hành động đang diễn ra (QKTD) bị hành động khác chen vào (QKĐ) → <b>While my mother was cooking, the power went off.</b>',RW,
  ['was cooking the power went off','was cooking, the electricity went off','was cooking, the power went out','was cooking, the power cut happened']),
 F(40,'I started learning English five years ago.<br>→ I have <span class="blank">______</span>','learnt English for five years','wr','QKĐ → HTHT (câu 40)',
  'started … ago → HTHT + for + khoảng thời gian: <b>I have learnt/learned English for five years.</b> (Có thể dùng HTHT tiếp diễn: have been learning.)',RW,
  ['learned English for five years','been learning English for five years','learnt English for 5 years','learned English for 5 years','been learning English for 5 years','studied English for five years','studied English for 5 years','been studying English for five years','been studying English for 5 years'])
]));

return {secs:secs,vocab:{words:[],phrases:[]},tips:{
 pa:'Ôn âm a (/æ/ – /ɑː/), đuôi -ed (/ɪd/ sau t, d) và trọng âm từ 2–3 âm tiết.',
 tv:'Ôn từ vựng Unit 1–5: amenities, hand down, cut down on, take a trip, show around, memorable; ôn từ loại (n, adj, adv).',
 np:'Ôn QKTD với While, câu ước, HTHT (have + V3), ĐK loại 1, so sánh kép.',
 gt:'Ôn cách nhận lời mời (Yes, I\'d love to) và chúc mừng (Congratulations!).',
 rd:'Đọc kỹ câu True/False, tìm đúng câu trong bài rồi so từng ý.',
 wr:'Ôn viết lại câu: or → If … not, so sánh kép, While + QKTD, started … ago → have V3 for.'}};
})()

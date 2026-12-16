(function(){
/* Đề 6 – Ôn tập cuối HKI lớp 9 (Unit 1–5), soạn mới theo khung đề cương THCS Hoàng Hoa Thám (40 câu). Đáp án Claude soạn. */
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
var D='Đề 6';
var TF=['True (Đúng)','False (Sai)'];
var secs=[];

secs.push(S('n6a',D,'Phần I','Câu 1–16 · Trắc nghiệm',
 'Câu 1–2: chọn từ có phần gạch chân phát âm khác. Câu 3–4: chọn từ có trọng âm khác. Câu 5–16: chọn đáp án đúng.','np',[
 M(1,'Chọn từ có phần gạch chân phát âm khác:',['h<u>ea</u>lthy','br<u>ea</u>d','m<u>ea</u>l','h<u>ea</u>vy'],'C','pa','âm /e/ – /iː/ (câu 1)',
  'meal /miːl/: ea đọc /iː/. healthy /ˈhelθi/, bread /bred/, heavy /ˈhevi/: ea đọc /e/.',['khỏe mạnh','bánh mì','bữa ăn','nặng']),
 M(2,'Chọn từ có phần gạch chân phát âm khác:',['<u>h</u>our','<u>h</u>ome','<u>h</u>abit','<u>h</u>istory'],'A','pa','âm h câm (câu 2)',
  'hour /ˈaʊə/: h câm. home, habit, history: h đọc /h/.',['giờ','nhà','thói quen','lịch sử']),
 M(3,'Chọn từ có trọng âm chính khác:',['museum','festival','cinema','vehicle'],'A','pa','trọng âm 3 âm tiết (câu 3)',
  'museum /mjuˈziːəm/ nhấn âm 2. festival /ˈfestɪvl/, cinema /ˈsɪnəmə/, vehicle /ˈviːəkl/ nhấn âm 1.',['bảo tàng','lễ hội','rạp chiếu phim','phương tiện']),
 M(4,'Chọn từ có trọng âm chính khác:',['community','electricity','ability','variety'],'B','pa','trọng âm từ đuôi -ity (câu 4)',
  'Đuôi -ity nhấn âm ngay trước nó: electricity /ɪˌlekˈtrɪsəti/ nhấn âm 3. community /kəˈmjuːnəti/, ability /əˈbɪləti/, variety /vəˈraɪəti/ nhấn âm 2.',['cộng đồng','điện','khả năng','sự đa dạng']),
 M(5,'My neighbourhood has many ______ such as a park, a library and a sports centre.',['residents','facilities','pollution','traffic jams'],'B','tv','facilities (câu 5)',
  '"such as a park, a library and a sports centre" là các cơ sở vật chất → <b>facilities</b>.',['cư dân','cơ sở vật chất','sự ô nhiễm','tắc đường']),
 M(6,'The workers had to ______ the old houses to build a new shopping mall.',['pull down','set up','turn on','find out'],'A','tv','pull down (câu 6)',
  'Phá nhà cũ để xây trung tâm thương mại → <b>pull down</b> = phá dỡ.',['phá dỡ','thành lập','bật','tìm ra']),
 M(7,'My grandfather ______ go to school on foot when he was young.',['is used to','uses to','used to','was used'],'C','np','used to + V (câu 7)',
  'Thói quen trong quá khứ, nay không còn: <b>used to + V</b> → used to go. "be used to" + V-ing = quen với.',['quen với (+ V-ing)','(sai)','đã từng','đã được dùng']),
 M(8,'What ______ you doing when the teacher came in?',['did','were','are','have'],'B','np','quá khứ tiếp diễn (câu 8)',
  'Hành động đang diễn ra thì có hành động khác xen vào (came in) → QKTD: What <b>were</b> you doing …?',['(trợ động từ QKĐ)','(QKTD)','(HTTD)','(HTHT)']),
 M(9,'I wish I ______ more free time to play sports.',['have','will have','am having','had'],'D','np','câu ước hiện tại (câu 9)',
  'Ước điều trái với hiện tại → S + wish + S + V2/ed: <b>had</b>.',['có (HTĐ)','sẽ có','đang có','có (V2 – câu ước)']),
 M(10,'We ______ in this town since 2015.',['lived','live','have lived','are living'],'C','np','HTHT với since (câu 10)',
  '"since 2015" (từ năm 2015 đến nay) → HTHT: <b>have lived</b>.',['đã sống (QKĐ)','sống (HTĐ)','đã sống (HTHT)','đang sống']),
 M(11,'Unless you hurry, you ______ the bus.',['miss','will miss','missed','would miss'],'B','np','Unless = If … not (câu 11)',
  'Unless + HTĐ, S + will + V (ĐK loại 1) → <b>will miss</b>. Unless = if … not.',['lỡ (HTĐ)','sẽ lỡ','đã lỡ','sẽ lỡ (ĐK loại 2)']),
 M(12,'The ______ you practise, the more fluently you speak.',['more','most','much','many'],'A','np','so sánh kép (câu 12)',
  'So sánh kép: The <b>more</b> you practise, the more fluently you speak (càng luyện nhiều càng nói trôi chảy).',['nhiều hơn','nhiều nhất','nhiều','nhiều']),
 M(13,'Climbing Fansipan was a(n) ______ experience. I will never forget it.',['boring','ordinary','terrible','unforgettable'],'D','tv','unforgettable (câu 13)',
  '"I will never forget it" → <b>unforgettable</b> = không thể nào quên.',['nhàm chán','bình thường','tồi tệ','không thể quên']),
 M(14,'Before going abroad, you should learn about the local ______ to avoid embarrassing situations.',['customs','costumes','buildings','vehicles'],'A','tv','customs (câu 14)',
  'Tìm hiểu phong tục để tránh tình huống ngại ngùng → <b>customs</b>. Chú ý không nhầm costumes (trang phục).',['phong tục','trang phục','tòa nhà','phương tiện']),
 M(15,'Linh: “Can you tell me the way to the post office?” – Huy: “______”',['Yes, I can\'t.','It\'s a nice post office.','Go straight and turn left at the corner.','I don\'t like it.'],'C','gt','chỉ đường (câu 15)',
  'Hỏi đường → chỉ đường: <b>Go straight and turn left at the corner.</b>',['Có, mình không thể. (vô lý)','Đó là bưu điện đẹp.','Đi thẳng rồi rẽ trái ở góc đường.','Mình không thích nó.']),
 M(16,'Nga: “Thank you for helping me with my homework.” – Tuan: “______”',['It\'s my pleasure.','Good idea.','Same to you.','I\'m sorry.'],'A','gt','đáp lời cảm ơn (câu 16)',
  'Đáp lại lời cảm ơn → <b>It\'s my pleasure.</b> (Rất vui được giúp.)',['Rất hân hạnh / Không có gì.','Ý hay đấy.','Bạn cũng vậy nhé.','Mình xin lỗi.'])
]));

var SIGN1='<div style="border:3px solid #2c6020;border-radius:10px;padding:12px;text-align:center;max-width:340px;margin:6px auto;background:#fff"><div style="font-size:30px">🌱🚶🚫</div><b style="font-size:18px">KEEP OFF<br>THE GRASS</b></div>';
var SIGN2='<div style="border:3px solid #e8742f;border-radius:10px;padding:12px;max-width:380px;margin:6px auto;background:#fff;text-align:center"><b style="font-size:18px">FOOD FESTIVAL</b><br>Saturday 21st December · 9 a.m. – 9 p.m.<br>Central Square · <b>Free entry</b><br>Children under 6 must be with an adult.</div>';
secs.push(S('n6b',D,'Phần II','Câu 17–18 · Biển báo',
 'Nhìn biển báo / thông báo và chọn đáp án đúng.','rd',[
 M(17,'What does the sign mean?',['Do not walk on the grass.','You can play football on the grass.','Please cut the grass here.','The grass is for sale.'],'A','rd','biển cấm (câu 17)',
  'KEEP OFF THE GRASS = tránh xa bãi cỏ → <b>Do not walk on the grass.</b>',['Không được đi lên cỏ.','Bạn có thể đá bóng trên cỏ.','Hãy cắt cỏ ở đây.','Cỏ này để bán.']),
 M(18,'Which sentence is TRUE about the festival?',['You must pay to enter.','It lasts for three days.','It takes place on Sunday.','Children under 6 must go with an adult.'],'D','rd','đọc thông báo (câu 18)',
  '"Children under 6 must be with an adult" → <b>Children under 6 must go with an adult.</b> Lễ hội vào ngày thứ Bảy, vào cửa miễn phí, chỉ một ngày.',['Bạn phải trả tiền vào cửa.','Lễ hội kéo dài 3 ngày.','Lễ hội diễn ra vào Chủ nhật.','Trẻ dưới 6 tuổi phải đi cùng người lớn.'])
],[{from:17,to:17,title:'Sign 1',html:SIGN1},{from:18,to:18,title:'Notice 2',html:SIGN2}]));

var TXT='<p>Many teenagers find it hard to '+B(19)+' a balance between study and free time. Here are some tips. First, make a timetable and try to '+B(20)+' to it. Second, don\'t stay up late. Teenagers need about eight to ten hours of sleep '+B(21)+' night. Third, eat breakfast every morning. If you skip it, you '+B(22)+' feel tired in class. Fourth, spend less time '+B(23)+' your phone and do more outdoor activities. Finally, if you feel stressed, share your problems '+B(24)+' your parents or friends.</p>';
var TXTVI='Nhiều bạn tuổi teen thấy khó giữ cân bằng giữa việc học và thời gian rảnh. Đây là vài lời khuyên. Thứ nhất, hãy lập thời gian biểu và cố gắng làm đúng theo nó. Thứ hai, đừng thức khuya. Tuổi teen cần ngủ khoảng 8 đến 10 tiếng mỗi đêm. Thứ ba, hãy ăn sáng mỗi ngày. Nếu bỏ bữa sáng, bạn sẽ thấy mệt trong lớp. Thứ tư, dành ít thời gian cho điện thoại hơn và tham gia nhiều hoạt động ngoài trời hơn. Cuối cùng, nếu thấy căng thẳng, hãy chia sẻ vấn đề với bố mẹ hoặc bạn bè.';
secs.push(S('n6c',D,'Phần III','Câu 19–24 · Đọc điền',
 'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.','rd',[
 M(19,'Chỗ trống (19)',['do','keep','take','go'],'B','tv','keep a balance (câu 19)','<b>keep a balance</b> between A and B = giữ cân bằng giữa A và B.',['làm','giữ','lấy','đi']),
 M(20,'Chỗ trống (20)',['put','get','stick','stay'],'C','tv','stick to (câu 20)','<b>stick to</b> sth = bám sát, làm đúng theo (kế hoạch, thời gian biểu).',['đặt','lấy / đến','(stick to) làm đúng theo','ở lại']),
 M(21,'Chỗ trống (21)',['in','on','every','at'],'C','tv','every night (câu 21)','<b>every night</b> = mỗi đêm. "at night" là "vào ban đêm", không hợp nghĩa "8–10 tiếng mỗi đêm".',['trong','trên','mỗi','vào lúc']),
 M(22,'Chỗ trống (22)',['were','did','would','will'],'D','np','ĐK loại 1 (câu 22)','If + HTĐ (skip), S + <b>will</b> + V → you will feel tired.',['(QKĐ của be)','(QKĐ của do)','sẽ (ĐK loại 2)','sẽ (ĐK loại 1)']),
 M(23,'Chỗ trống (23)',['on','in','at','by'],'A','tv','spend time on (câu 23)','<b>spend time on</b> sth = dành thời gian cho cái gì.',['cho / trên','trong','tại','bằng']),
 M(24,'Chỗ trống (24)',['to','with','for','at'],'B','tv','share with (câu 24)','<b>share</b> sth <b>with</b> sb = chia sẻ cái gì với ai.',['đến','với','cho','tại'])
],[{from:19,to:24,title:'Tips for a healthy school year',html:TXT,vi:TXTVI}]));

var PAS='<p>My grandmother, Mrs Lan, was born in 1955 in a small village in Thai Binh Province. When she was a child, life was very different from today. There was no electricity in her village, so in the evening people used oil lamps. Children did not have toys like video games; instead, they played folk games such as hide-and-seek and tug of war.</p><p>My grandmother walked five kilometres to school every day. Her school had only three classrooms, and the students sat on long wooden benches. After school, she helped her parents in the rice fields and looked after her younger brothers.</p><p>Although life was hard, she says people in the village were very close. They often shared food and helped each other when someone was ill. She wishes people today spent more time talking face to face instead of looking at their phones.</p>';
var PASVI='Bà mình, bà Lan, sinh năm 1955 ở một ngôi làng nhỏ thuộc tỉnh Thái Bình. Khi bà còn nhỏ, cuộc sống rất khác bây giờ. Làng bà không có điện nên buổi tối mọi người dùng đèn dầu. Trẻ con không có đồ chơi như trò chơi điện tử mà chơi các trò dân gian như trốn tìm và kéo co. Bà mình đi bộ 5 km đến trường mỗi ngày. Trường của bà chỉ có ba phòng học và học sinh ngồi trên những chiếc ghế băng dài bằng gỗ. Sau giờ học, bà giúp bố mẹ làm đồng và trông các em trai. Dù cuộc sống vất vả, bà kể người trong làng rất gắn bó. Họ thường chia sẻ đồ ăn và giúp nhau khi có người ốm. Bà ước người ngày nay dành nhiều thời gian trò chuyện trực tiếp hơn thay vì nhìn vào điện thoại.';
secs.push(S('n6d',D,'Phần IV','Câu 25–30 · Đọc hiểu',
 'Đọc bài. Câu 25–27: chọn True (Đúng) hoặc False (Sai). Câu 28–30: chọn đáp án đúng.','rd',[
 M(25,'There was no electricity in Mrs Lan\'s village when she was a child.',TF,'A','rd','True/False (câu 25)','"<b>There was no electricity</b> in her village" → True.'),
 M(26,'Mrs Lan went to school by bicycle.',TF,'B','rd','True/False (câu 26)','"My grandmother <b>walked</b> five kilometres to school" → bà đi bộ → False.'),
 M(27,'The students at her school sat on wooden benches.',TF,'A','rd','True/False (câu 27)','"the students <b>sat on long wooden benches</b>" → True.'),
 M(28,'What games did children play in the past?',['video games','computer games','folk games such as hide-and-seek','only football'],'C','rd','chi tiết (câu 28)','"they played <b>folk games such as hide-and-seek and tug of war</b>."',['trò chơi điện tử','trò chơi máy tính','trò chơi dân gian như trốn tìm','chỉ bóng đá']),
 M(29,'What did Mrs Lan do after school?',['She went to the cinema.','She did homework at a library.','She played video games.','She helped her parents and looked after her brothers.'],'D','rd','chi tiết (câu 29)','"After school, she <b>helped her parents in the rice fields and looked after her younger brothers</b>."',['Đi xem phim.','Làm bài ở thư viện.','Chơi điện tử.','Giúp bố mẹ và trông các em.']),
 M(30,'What does Mrs Lan wish?',['People today talked face to face more.','She had a smartphone.','She lived in a big city.','Her school had more classrooms.'],'A','rd','chi tiết (câu 30)','"She wishes people today <b>spent more time talking face to face</b> …"',['Người ngày nay trò chuyện trực tiếp nhiều hơn.','Bà có điện thoại thông minh.','Bà sống ở thành phố lớn.','Trường bà có nhiều phòng học hơn.'])
],[{from:25,to:30,title:'Life in my grandmother\'s time',html:PAS,vi:PASVI}]));

var WF='Gõ dạng đúng của từ';
secs.push(S('n6e',D,'Phần V','Câu 31–36 · Dạng đúng của từ',
 'Viết dạng đúng của từ trong ngoặc.','wr',[
 F(31,'The city <span class="blank">______</span> are very friendly and helpful. (RESIDE)','residents','tv','danh từ residents (câu 31)','Sau "The city" cần danh từ làm chủ ngữ, động từ "are" số nhiều → reside → <b>residents</b> (cư dân).',WF),
 F(32,'Many people move to the city to find better <span class="blank">______</span> . (EMPLOY)','employment','tv','danh từ employment (câu 32)','Sau tính từ "better" cần danh từ: employ → <b>employment</b> (việc làm).',WF),
 F(33,'It is <span class="blank">______</span> to eat too much fast food. (HEALTH)','unhealthy','tv','tính từ phủ định unhealthy (câu 33)','Sau "It is" cần tính từ; ăn nhiều đồ ăn nhanh là không tốt → <b>unhealthy</b>.',WF),
 F(34,'Doing exercise regularly will make you more <span class="blank">______</span> . (ENERGY)','energetic','tv','tính từ energetic (câu 34)','make sb + adj; sau "more" cần tính từ: energy → <b>energetic</b> (tràn đầy năng lượng).',WF),
 F(35,'The view from the top of Fansipan was <span class="blank">______</span> . (BREATH)','breathtaking','tv','tính từ breathtaking (câu 35)','Sau "was" cần tính từ: breath → <b>breathtaking</b> (đẹp ngoạn mục).',WF,['breath-taking']),
 F(36,'The <span class="blank">______</span> of the city has brought many changes to people\'s lives. (DEVELOP)','development','tv','danh từ development (câu 36)','Sau "The" và trước "of" cần danh từ: develop → <b>development</b> (sự phát triển).',WF)
]));

var RW='Viết tiếp phần còn lại của câu';
secs.push(S('n6f',D,'Phần VI','Câu 37–40 · Viết lại câu',
 'Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ gõ PHẦN CÒN LẠI sau chữ cho sẵn.','wr',[
 F(37,'Eat more vegetables, and you will be healthier.<br>→ If you <span class="blank">______</span>','eat more vegetables, you will be healthier','wr','and → If (câu 37)',
  '"V…, and S + will …" = nếu làm thì … → <b>If you eat more vegetables, you will be healthier.</b> (ĐK loại 1.)',RW,
  ['eat more vegetables you will be healthier','eat more vegetables, you\'ll be healthier','eat more vegetables, you will become healthier']),
 F(38,'When it gets darker, it becomes colder.<br>→ The darker <span class="blank">______</span>','it gets, the colder it becomes','wr','so sánh kép (câu 38)',
  'The + so sánh hơn + S + V, the + so sánh hơn + S + V → <b>The darker it gets, the colder it becomes.</b>',RW,
  ['it gets the colder it becomes','it gets, the colder it gets','it becomes, the colder it becomes','it is, the colder it is','it gets, the colder it is']),
 F(39,'I don\'t know how to play the guitar.<br>→ I wish <span class="blank">______</span>','I knew how to play the guitar','wr','câu ước hiện tại (câu 39)',
  'Ước trái với hiện tại: wish + S + V2 → <b>I wish I knew how to play the guitar.</b> (Hoặc: I wish I could play the guitar.)',RW,
  ['I could play the guitar','I knew how to play guitar','I could play guitar']),
 F(40,'The last time I visited Hue was in 2022.<br>→ I haven\'t <span class="blank">______</span>','visited Hue since 2022','wr','The last time … → HTHT since (câu 40)',
  'The last time + S + V2 + was in + mốc → S + haven\'t + V3 + since + mốc → <b>I haven\'t visited Hue since 2022.</b>',RW,
  ['been to Hue since 2022','visited Hue since 2022 ','been in Hue since 2022'])
]));

return {secs:secs,vocab:{words:[],phrases:[]},tips:{
 pa:'Ôn âm ea (/e/ – /iː/), h câm (hour, honest) và trọng âm đuôi -ity.',
 tv:'Ôn từ vựng Unit 1–5: facilities, pull down, customs, unforgettable, keep a balance, stick to; ôn từ loại.',
 np:'Ôn used to, QKTD, câu ước, HTHT với since, Unless, so sánh kép.',
 gt:'Ôn cách chỉ đường và đáp lời cảm ơn (It\'s my pleasure).',
 rd:'Đọc kỹ câu True/False, tìm đúng câu trong bài rồi so từng ý.',
 wr:'Ôn viết lại câu: and → If, so sánh kép, I wish + V2, The last time … → haven\'t V3 since.'}};
})()

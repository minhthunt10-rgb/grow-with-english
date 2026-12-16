(function(){
/* Đề 7 – Ôn tập cuối HKI lớp 9 (Unit 1–5), soạn mới theo khung đề cương THCS Hoàng Hoa Thám (40 câu). Đáp án Claude soạn. */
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
var D='Đề 7';
var TF=['True (Đúng)','False (Sai)'];
var secs=[];

secs.push(S('n7a',D,'Phần I','Câu 1–16 · Trắc nghiệm',
 'Câu 1–2: chọn từ có phần gạch chân phát âm khác. Câu 3–4: chọn từ có trọng âm khác. Câu 5–16: chọn đáp án đúng.','np',[
 M(1,'Chọn từ có phần gạch chân phát âm khác:',['h<u>ea</u>d','s<u>ai</u>d','fr<u>ie</u>nd','p<u>ai</u>d'],'D','pa','âm /e/ – /eɪ/ (câu 1)',
  'paid /peɪd/: ai đọc /eɪ/. head /hed/, said /sed/, friend /frend/: đọc /e/.',['đầu','đã nói','bạn','đã trả tiền']),
 M(2,'Chọn từ có phần gạch chân phát âm khác:',['danc<u>ed</u>','wash<u>ed</u>','need<u>ed</u>','watch<u>ed</u>'],'C','pa','đuôi -ed (câu 2)',
  'needed: tận cùng /d/ → -ed đọc /ɪd/. danced, washed, watched: tận cùng /s/, /ʃ/, /tʃ/ → /t/.',['đã nhảy','đã rửa','đã cần','đã xem']),
 M(3,'Chọn từ có trọng âm chính khác:',['lantern','pagoda','village','market'],'B','pa','trọng âm (câu 3)',
  'pagoda /pəˈɡəʊdə/ nhấn âm 2. lantern /ˈlæntən/, village /ˈvɪlɪdʒ/, market /ˈmɑːkɪt/ nhấn âm 1.',['đèn lồng','ngôi chùa','làng','chợ']),
 M(4,'Chọn từ có trọng âm chính khác:',['experience','environment','opportunity','community'],'C','pa','trọng âm từ dài (câu 4)',
  'opportunity /ˌɒpəˈtjuːnəti/ nhấn âm 3 (trước -ity). experience /ɪkˈspɪəriəns/, environment /ɪnˈvaɪrənmənt/, community /kəˈmjuːnəti/ nhấn âm 2.',['trải nghiệm','môi trường','cơ hội','cộng đồng']),
 M(5,'Hoan Kiem Lake is a famous ______ of Ha Noi.',['landmark','generation','artisan','handicraft'],'A','tv','landmark (câu 5)',
  'Hồ Hoàn Kiếm là địa danh nổi tiếng → <b>landmark</b>.',['địa danh, mốc nổi bật','thế hệ','nghệ nhân','đồ thủ công']),
 M(6,'My mum asked me to ______ my little sister while she went shopping.',['take after','look after','give up','put on'],'B','tv','look after (câu 6)',
  'Trông em trong lúc mẹ đi chợ → <b>look after</b> = chăm sóc, trông nom. take after = giống (người trong nhà).',['giống','chăm sóc','từ bỏ','mặc vào']),
 M(7,'Thanks to the new bridge, it is easier for people to ______ the city.',['get around','get up','get over','get off'],'A','tv','get around (câu 7)',
  '<b>get around</b> = đi lại (trong thành phố). get up = thức dậy; get over = vượt qua; get off = xuống xe.',['đi lại','thức dậy','vượt qua','xuống xe']),
 M(8,'While we ______ along the beach, it started to rain.',['walked','are walking','were walking','have walked'],'C','np','While + QKTD (câu 8)',
  'While + QKTD (hành động đang diễn ra), QKĐ (hành động xen vào) → <b>were walking</b>.',['đã đi (QKĐ)','đang đi (HTTD)','đang đi (QKTD)','đã đi (HTHT)']),
 M(9,'I wish I ______ the answer to this question.',['know','knew','will know','am knowing'],'B','np','câu ước hiện tại (câu 9)',
  'wish + S + V2 (trái với hiện tại) → <b>knew</b>.',['biết (HTĐ)','biết (V2 – câu ước)','sẽ biết','(sai – know không dùng tiếp diễn)']),
 M(10,'This is the first time I ______ sushi.',['have eaten','ate','eat','am eating'],'A','np','This is the first time + HTHT (câu 10)',
  'This is the first time + S + HTHT → <b>have eaten</b>.',['đã ăn (HTHT)','đã ăn (QKĐ)','ăn','đang ăn']),
 M(11,'If you ______ your homework now, you can watch TV later.',['will finish','finish','finished','would finish'],'B','np','câu điều kiện loại 1 (câu 11)',
  'ĐK loại 1: If + HTĐ, S + can/will + V → If you <b>finish</b>.',['sẽ xong','làm xong (HTĐ)','đã xong','sẽ xong (ĐK loại 2)']),
 M(12,'The older my grandfather gets, ______ he becomes.',['the weak','weaker','the weaker','the weakest'],'C','np','so sánh kép (câu 12)',
  'So sánh kép: The older …, <b>the weaker</b> … (càng già càng yếu).',['yếu (thiếu so sánh)','yếu hơn (thiếu the)','càng yếu','yếu nhất']),
 M(13,'Eating too much sugar is bad ______ your teeth.',['at','with','for','to'],'C','tv','bad for (câu 13)',
  '<b>be bad for</b> sth = có hại cho. (bad at = kém về môn gì.)',['(bad at) kém về','với','(bad for) có hại cho','đến']),
 M(14,'My city is very ______ ; there are always traffic jams at rush hour.',['peaceful','quiet','clean','congested'],'D','tv','congested (câu 14)',
  '"always traffic jams at rush hour" → <b>congested</b> = đông đúc, tắc nghẽn.',['yên bình','yên tĩnh','sạch sẽ','tắc nghẽn']),
 M(15,'Mai: “What do you think about the new park?” – Lan: “______”',['I think it\'s beautiful.','Yes, I do.','It\'s on Le Loi Street.','No, thanks.'],'A','gt','nêu ý kiến (câu 15)',
  'Hỏi ý kiến "What do you think about …?" → nêu ý kiến: <b>I think it\'s beautiful.</b>',['Mình nghĩ nó đẹp.','Có, mình có.','Nó ở đường Lê Lợi.','Không, cảm ơn.']),
 M(16,'Nam: “Would you mind closing the window?” – Hoa: “______”',['Yes, I would.','Not at all.','Never mind.','You\'re welcome.'],'B','gt','Would you mind…? (câu 16)',
  'Đồng ý làm khi được hỏi "Would you mind …?" → <b>Not at all.</b> (Không phiền gì.) "Yes, I would" là từ chối.',['Có, mình phiền (từ chối).','Không phiền gì đâu.','Đừng bận tâm.','Không có gì (đáp lời cảm ơn).'])
]));

var SIGN1='<div style="border:3px solid #c0392b;border-radius:10px;padding:12px;text-align:center;max-width:340px;margin:6px auto;background:#fff"><div style="font-size:30px">⚠️🏊🚫</div><b style="font-size:18px">DANGER! DEEP WATER<br>NO SWIMMING</b></div>';
var SIGN2='<div style="border:3px solid #2c6020;border-radius:10px;padding:12px;max-width:380px;margin:6px auto;background:#fff;text-align:center"><b style="font-size:18px">CLASS 9A – SCIENCE PROJECT</b><br>Hand in your project to Mr Tuan <b>by Friday</b>.<br>Late projects will lose 2 marks.</div>';
secs.push(S('n7b',D,'Phần II','Câu 17–18 · Biển báo',
 'Nhìn biển báo / thông báo và chọn đáp án đúng.','rd',[
 M(17,'What does the sign tell you?',['You can swim here safely.','The water here is not deep.','Swimming is not allowed because the water is deep.','Swimming lessons are free here.'],'C','rd','biển cảnh báo (câu 17)',
  'DANGER! DEEP WATER. NO SWIMMING = nguy hiểm, nước sâu, cấm bơi → <b>Swimming is not allowed because the water is deep.</b>',['Bạn có thể bơi an toàn ở đây.','Nước ở đây không sâu.','Không được bơi vì nước sâu.','Học bơi miễn phí ở đây.']),
 M(18,'What happens if a student hands in the project late?',['He or she gets 2 extra marks.','He or she loses 2 marks.','He or she must do it again.','Mr Tuan will not mark it.'],'B','rd','đọc thông báo (câu 18)',
  '"Late projects will <b>lose 2 marks</b>." → nộp muộn bị trừ 2 điểm.',['Được cộng 2 điểm.','Bị trừ 2 điểm.','Phải làm lại.','Thầy Tuấn sẽ không chấm.'])
],[{from:17,to:17,title:'Sign 1',html:SIGN1},{from:18,to:18,title:'Notice 2',html:SIGN2}]));

var TXT='<p>Last month, I went camping with my cousins in Cuc Phuong National Park. It was my first time '+B(19)+' in a tent. When we arrived, we '+B(20)+' up our tent near a small stream. In the afternoon, a guide took us on a walk through the forest, and we saw many rare plants and '+B(21)+'. At night, while we '+B(22)+' around the campfire, we heard strange noises. I was a little scared, '+B(23)+' my cousins told funny stories to make me laugh. It was an '+B(24)+' trip, and I would love to go camping again.</p>';
var TXTVI='Tháng trước, mình đi cắm trại với các anh chị em họ ở Vườn quốc gia Cúc Phương. Đó là lần đầu mình ngủ trong lều. Khi đến nơi, chúng mình dựng lều cạnh một con suối nhỏ. Buổi chiều, một hướng dẫn viên dẫn chúng mình đi bộ xuyên rừng và chúng mình thấy nhiều loài cây và động vật quý hiếm. Buổi tối, khi đang ngồi quanh đống lửa trại, chúng mình nghe thấy những tiếng động lạ. Mình hơi sợ, nhưng các anh chị kể chuyện vui để mình cười. Đó là một chuyến đi tuyệt vời, và mình rất muốn đi cắm trại lần nữa.';
secs.push(S('n7c',D,'Phần III','Câu 19–24 · Đọc điền',
 'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.','rd',[
 M(19,'Chỗ trống (19)',['sleep','sleeping','slept','sleeps'],'B','np','the first time + V-ing (câu 19)','It was my first time + <b>V-ing</b> → sleeping (lần đầu ngủ trong lều).',['ngủ (V1)','ngủ (V-ing)','đã ngủ (V2)','ngủ (V-s)']),
 M(20,'Chỗ trống (20)',['set','made','did','took'],'A','tv','set up a tent (câu 20)','<b>set up a tent</b> = dựng lều.',['(set up) dựng','làm','làm','lấy']),
 M(21,'Chỗ trống (21)',['buildings','vehicles','animals','factories'],'C','tv','plants and animals (câu 21)','Trong rừng thấy cây và <b>animals</b> (động vật) quý hiếm.',['tòa nhà','phương tiện','động vật','nhà máy']),
 M(22,'Chỗ trống (22)',['sat','were sitting','sit','have sat'],'B','np','While + QKTD (câu 22)','while + QKTD → <b>were sitting</b>; hành động xen vào "heard" chia QKĐ.',['đã ngồi','đang ngồi (QKTD)','ngồi','đã ngồi (HTHT)']),
 M(23,'Chỗ trống (23)',['so','because','but','or'],'C','np','liên từ but (câu 23)','Hai ý trái ngược (sợ ↔ các anh chị kể chuyện vui) → <b>but</b>.',['vì vậy','bởi vì','nhưng','hoặc']),
 M(24,'Chỗ trống (24)',['amazing','amaze','amazed','amazement'],'A','tv','tính từ -ing (câu 24)','"an … trip": trước danh từ cần tính từ; chuyến đi gây cảm giác tuyệt vời → <b>amazing</b> (-ing tả vật). amazed dùng cho người.',['tuyệt vời (tả vật)','làm kinh ngạc (v)','kinh ngạc (tả người)','sự kinh ngạc (n)'])
],[{from:19,to:24,title:'My first camping trip',html:TXT,vi:TXTVI}]));

var PAS='<p>Mr Binh is a firefighter in Da Nang. He has worked at the city fire station for twelve years. His job is dangerous, but he loves it because he can help people in his community.</p><p>A firefighter\'s day is often busy. Mr Binh checks the fire engines and equipment every morning. When there is a fire, the team must leave the station within two minutes. Besides putting out fires, they also rescue people in floods and car accidents.</p><p>Mr Binh also visits local schools twice a month. He teaches students what to do if there is a fire and how to use a fire extinguisher. Many students say they want to become firefighters like him when they grow up.</p>';
var PASVI='Chú Bình là lính cứu hỏa ở Đà Nẵng. Chú đã làm việc ở trạm cứu hỏa thành phố được 12 năm. Công việc của chú nguy hiểm nhưng chú yêu nó vì có thể giúp đỡ mọi người trong cộng đồng. Một ngày của lính cứu hỏa thường rất bận. Mỗi sáng chú Bình kiểm tra xe cứu hỏa và thiết bị. Khi có cháy, đội phải rời trạm trong vòng 2 phút. Ngoài dập lửa, họ còn cứu người trong lũ lụt và tai nạn ô tô. Chú Bình cũng đến các trường học địa phương hai lần một tháng. Chú dạy học sinh phải làm gì khi có cháy và cách dùng bình chữa cháy. Nhiều học sinh nói các em muốn trở thành lính cứu hỏa như chú khi lớn lên.';
secs.push(S('n7d',D,'Phần IV','Câu 25–30 · Đọc hiểu',
 'Đọc bài. Câu 25–27: chọn True (Đúng) hoặc False (Sai). Câu 28–30: chọn đáp án đúng.','rd',[
 M(25,'Mr Binh has been a firefighter for twelve years.',TF,'A','rd','True/False (câu 25)','"He <b>has worked at the city fire station for twelve years</b>." → True.'),
 M(26,'Mr Binh doesn\'t like his job because it is dangerous.',TF,'B','rd','True/False (câu 26)','"His job is dangerous, but <b>he loves it</b>" → False.'),
 M(27,'The team must leave the station within ten minutes.',TF,'B','rd','True/False (câu 27)','"the team must leave the station <b>within two minutes</b>" → False.'),
 M(28,'What does Mr Binh do every morning?',['He visits local schools.','He checks the fire engines and equipment.','He puts out fires.','He rescues people in floods.'],'B','rd','chi tiết (câu 28)','"Mr Binh <b>checks the fire engines and equipment every morning</b>."',['Đến thăm trường học.','Kiểm tra xe cứu hỏa và thiết bị.','Dập lửa.','Cứu người trong lũ.']),
 M(29,'How often does Mr Binh visit local schools?',['once a week','every day','twice a month','once a year'],'C','rd','chi tiết (câu 29)','"Mr Binh also visits local schools <b>twice a month</b>."',['một lần một tuần','mỗi ngày','hai lần một tháng','một lần một năm']),
 M(30,'What do many students say?',['They want to become firefighters like him.','They are afraid of fire.','They don\'t like science.','They want to visit Da Nang.'],'A','rd','chi tiết (câu 30)','"Many students say <b>they want to become firefighters like him</b> when they grow up."',['Muốn làm lính cứu hỏa như chú.','Sợ lửa.','Không thích khoa học.','Muốn đến Đà Nẵng.'])
],[{from:25,to:30,title:'A community helper',html:PAS,vi:PASVI}]));

var WF='Gõ dạng đúng của từ';
secs.push(S('n7e',D,'Phần V','Câu 31–36 · Dạng đúng của từ',
 'Viết dạng đúng của từ trong ngoặc.','wr',[
 F(31,'<span class="blank">______</span> problems in big cities are getting worse. (ENVIRONMENT)','environmental','tv','tính từ environmental (câu 31)','Trước danh từ "problems" cần tính từ: environment → <b>environmental</b> (thuộc về môi trường).',WF,['Environmental']),
 F(32,'Mr Binh is a <span class="blank">______</span> person who always cares about others. (HELP)','helpful','tv','tính từ helpful (câu 32)','Trước danh từ "person" cần tính từ: help → <b>helpful</b> (hay giúp đỡ).',WF),
 F(33,'I was <span class="blank">______</span> because my team lost the match. (DISAPPOINT)','disappointed','tv','tính từ -ed (câu 33)','Cảm xúc của người (I was …) → tính từ đuôi -ed: <b>disappointed</b> (thất vọng).',WF),
 F(34,'We had a <span class="blank">______</span> time at the water park. (WONDER)','wonderful','tv','tính từ wonderful (câu 34)','Trước danh từ "time" cần tính từ: wonder → <b>wonderful</b> (tuyệt vời).',WF),
 F(35,'Reading books can improve your <span class="blank">______</span> . (KNOW)','knowledge','tv','danh từ knowledge (câu 35)','Sau "your" cần danh từ: know → <b>knowledge</b> (kiến thức).',WF),
 F(36,'Please drive <span class="blank">______</span> in the rain. (CARE)','carefully','tv','trạng từ carefully (câu 36)','Bổ nghĩa cho động từ "drive" cần trạng từ: care → careful → <b>carefully</b>.',WF)
]));

var RW='Viết tiếp phần còn lại của câu';
secs.push(S('n7f',D,'Phần VI','Câu 37–40 · Viết lại câu',
 'Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ gõ PHẦN CÒN LẠI sau chữ cho sẵn.','wr',[
 F(37,'We last saw each other two years ago.<br>→ We haven\'t <span class="blank">______</span>','seen each other for two years','wr','QKĐ → HTHT for (câu 37)',
  'last + V2 + … ago → haven\'t + V3 + for + khoảng thời gian → <b>We haven\'t seen each other for two years.</b>',RW,
  ['seen each other for 2 years','met each other for two years','met each other for 2 years','seen each other in two years','met for two years','seen each other for two years now']),
 F(38,'It\'s a pity I can\'t speak French.<br>→ I wish <span class="blank">______</span>','I could speak French','wr','câu ước với could (câu 38)',
  'can\'t → wish + S + <b>could</b> + V → <b>I wish I could speak French.</b>',RW,
  ['I was able to speak French','I were able to speak French','I knew how to speak French']),
 F(39,'Wear a helmet, or you may get hurt.<br>→ If you <span class="blank">______</span>','don\'t wear a helmet, you may get hurt','wr','or → If … not (câu 39)',
  '"V…, or S + may …" → <b>If you don\'t wear a helmet, you may get hurt.</b> (ĐK loại 1, mệnh đề If phủ định.)',RW,
  ['do not wear a helmet, you may get hurt','don\'t wear a helmet you may get hurt','don\'t wear a helmet, you might get hurt','don\'t wear a helmet, you will get hurt','don\'t wear a helmet, you can get hurt','do not wear a helmet, you might get hurt','do not wear a helmet, you will get hurt','don\'t wear a helmet, you\'ll get hurt']),
 F(40,'The phone rang in the middle of my shower.<br>→ I was <span class="blank">______</span>','having a shower when the phone rang','wr','QKTD + when + QKĐ (câu 40)',
  'Hành động đang diễn ra (QKTD) bị hành động khác xen vào (QKĐ) → <b>I was having a shower when the phone rang.</b>',RW,
  ['taking a shower when the phone rang','having a shower when the phone was ringing','showering when the phone rang','having my shower when the phone rang','taking a shower and the phone rang'])
]));

return {secs:secs,vocab:{words:[],phrases:[]},tips:{
 pa:'Ôn âm /e/ – /eɪ/ (said, paid), đuôi -ed (/t/, /ɪd/) và trọng âm từ đuôi -ity.',
 tv:'Ôn từ vựng Unit 1–5: landmark, look after, get around, congested, set up a tent; tính từ -ed/-ing; từ loại.',
 np:'Ôn While + QKTD, câu ước, This is the first time + HTHT, ĐK loại 1, so sánh kép.',
 gt:'Ôn cách nêu ý kiến (I think …) và đáp lời "Would you mind …?" (Not at all).',
 rd:'Đọc kỹ câu True/False, tìm đúng câu trong bài rồi so từng ý.',
 wr:'Ôn viết lại câu: last … ago → haven\'t V3 for, I wish I could, or → If … not, QKTD + when.'}};
})()

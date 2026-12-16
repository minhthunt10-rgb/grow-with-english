(function(){
/* Đề 8 – Ôn tập cuối HKI lớp 9 (Unit 1–5), soạn mới theo khung đề cương THCS Hoàng Hoa Thám (40 câu). Đáp án Claude soạn. */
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
var D='Đề 8';
var TF=['True (Đúng)','False (Sai)'];
var secs=[];

secs.push(S('n8a',D,'Phần I','Câu 1–16 · Trắc nghiệm',
 'Câu 1–2: chọn từ có phần gạch chân phát âm khác. Câu 3–4: chọn từ có trọng âm khác. Câu 5–16: chọn đáp án đúng.','np',[
 M(1,'Chọn từ có phần gạch chân phát âm khác:',['f<u>a</u>mily','pl<u>a</u>stic','f<u>a</u>st','c<u>a</u>mp'],'C','pa','âm /æ/ – /ɑː/ (câu 1)',
  'fast /fɑːst/: a đọc /ɑː/. family /ˈfæməli/, plastic /ˈplæstɪk/, camp /kæmp/: a đọc /æ/.',['gia đình','nhựa','nhanh','trại']),
 M(2,'Chọn từ có phần gạch chân phát âm khác:',['help<u>ed</u>','miss<u>ed</u>','laugh<u>ed</u>','travell<u>ed</u>'],'D','pa','đuôi -ed (câu 2)',
  'travelled: tận cùng /l/ (hữu thanh) → -ed đọc /d/. helped, missed, laughed: tận cùng /p/, /s/, /f/ → /t/.',['đã giúp','đã nhớ / lỡ','đã cười','đã đi du lịch']),
 M(3,'Chọn từ có trọng âm chính khác:',['dangerous','popular','expensive','comfortable'],'C','pa','trọng âm 3–4 âm tiết (câu 3)',
  'expensive /ɪkˈspensɪv/ nhấn âm 2. dangerous /ˈdeɪndʒərəs/, popular /ˈpɒpjələ/, comfortable /ˈkʌmftəbl/ nhấn âm 1.',['nguy hiểm','phổ biến','đắt','thoải mái']),
 M(4,'Chọn từ có trọng âm chính khác:',['notice','reduce','relax','enjoy'],'A','pa','trọng âm 2 âm tiết (câu 4)',
  'notice /ˈnəʊtɪs/ nhấn âm 1. reduce /rɪˈdjuːs/, relax /rɪˈlæks/, enjoy /ɪnˈdʒɔɪ/ là động từ nhấn âm 2.',['để ý','giảm','thư giãn','thích']),
 M(5,'Students should ______ their time wisely to finish all their assignments.',['waste','manage','kill','lose'],'B','tv','manage time (câu 5)',
  '"wisely … to finish all their assignments" → <b>manage</b> time = quản lý thời gian.',['lãng phí','quản lý','giết (thời gian)','mất']),
 M(6,'I\'m ______ the summer holiday. I can\'t wait!',['looking forward to','looking after','looking for','looking up'],'A','tv','look forward to (câu 6)',
  '"I can\'t wait!" (không đợi được nữa) → <b>look forward to</b> = mong chờ.',['mong chờ','chăm sóc','tìm kiếm','tra cứu']),
 M(7,'At this time last Sunday, my family ______ in Sam Son.',['swam','are swimming','were swimming','have swum'],'C','np','quá khứ tiếp diễn (câu 7)',
  '"At this time last Sunday" = thời điểm xác định trong quá khứ → QKTD: <b>were swimming</b>.',['đã bơi','đang bơi (HTTD)','đang bơi (QKTD)','đã bơi (HTHT)']),
 M(8,'I wish my best friend ______ here with me now.',['is','are','were','be'],'C','np','câu ước với were (câu 8)',
  'Câu ước trái hiện tại, động từ to be dùng <b>were</b> cho mọi ngôi.',['là (HTĐ)','là (HTĐ số nhiều)','(câu ước)','(nguyên mẫu)']),
 M(9,'How long ______ you known your best friend?',['did','do','have','are'],'C','np','HTHT How long (câu 9)',
  'How long + <b>have</b> + S + V3 …? → hỏi khoảng thời gian đến nay (HTHT).',['(QKĐ)','(HTĐ)','(HTHT)','(be)']),
 M(10,'If we ______ more trees, the air will be cleaner.',['plant','will plant','planted','would plant'],'A','np','câu điều kiện loại 1 (câu 10)',
  'ĐK loại 1: If + HTĐ, S + will + V → If we <b>plant</b>.',['trồng (HTĐ)','sẽ trồng','đã trồng','sẽ trồng (ĐK 2)']),
 M(11,'The ______ the film is, the more people want to see it.',['good','better','best','well'],'B','np','so sánh kép (câu 11)',
  'So sánh kép: The <b>better</b> …, the more … (good – better).',['tốt','tốt hơn','tốt nhất','tốt (trạng từ)']),
 M(12,'I don\'t know what ______ for my mum\'s birthday.',['buy','to buy','buying','bought'],'B','np','từ để hỏi + to V (câu 12)',
  'Từ để hỏi + <b>to V</b>: what to buy (mua gì).',['mua (V1)','mua (to V)','(V-ing)','(V2)']),
 M(13,'My cousin is very ______ in history. She reads books about ancient kings every day.',['interesting','interest','interested','interests'],'C','tv','be interested in (câu 13)',
  'Cảm xúc của người: <b>be interested in</b> = quan tâm, thích. interesting tả vật.',['thú vị (tả vật)','sự quan tâm (n)','quan tâm (tả người)','(n số nhiều / V-s)']),
 M(14,'Tet is a good time for family members to ______ together.',['separate','argue','leave','gather'],'D','tv','gather (câu 14)',
  'Tết là dịp các thành viên gia đình <b>gather</b> = sum họp.',['chia tách','cãi nhau','rời đi','sum họp']),
 M(15,'Nam: “Let\'s go to the cinema this weekend.” – Ba: “______”',['You\'re right.','That\'s a good idea.','No, I didn\'t.','I\'m fine, thanks.'],'B','gt','đáp lời rủ (câu 15)',
  'Đáp lại lời rủ "Let\'s …" → đồng ý: <b>That\'s a good idea.</b>',['Bạn nói đúng.','Ý hay đấy.','Không, mình đã không.','Mình khỏe, cảm ơn.']),
 M(16,'Lan: “I\'m sorry I\'m late.” – Teacher: “______”',['Never mind.','Congratulations!','Good luck!','That\'s great.'],'A','gt','đáp lời xin lỗi (câu 16)',
  'Đáp lại lời xin lỗi → <b>Never mind.</b> (Không sao đâu.)',['Không sao đâu.','Chúc mừng!','Chúc may mắn!','Tuyệt quá.'])
]));

var SIGN1='<div style="border:3px solid #c0392b;border-radius:10px;padding:12px;text-align:center;max-width:340px;margin:6px auto;background:#fff"><div style="font-size:30px">🐒🍌🚫</div><b style="font-size:18px">PLEASE DO NOT<br>FEED THE ANIMALS</b></div>';
var SIGN2='<div style="border:3px solid #e8742f;border-radius:10px;padding:12px;max-width:380px;margin:6px auto;background:#fff;text-align:center"><b style="font-size:18px">BOOKWORM SHOP – SALE!</b><br><b>30% OFF</b> all school bags<br>From 1st to 15th January</div>';
secs.push(S('n8b',D,'Phần II','Câu 17–18 · Biển báo',
 'Nhìn biển báo / thông báo và chọn đáp án đúng.','rd',[
 M(17,'What does the sign mean?',['You can give food to the animals.','The animals are hungry.','Food is sold here.','You must not give food to the animals.'],'D','rd','biển cấm (câu 17)',
  'DO NOT FEED THE ANIMALS = không cho thú ăn → <b>You must not give food to the animals.</b>',['Bạn có thể cho thú ăn.','Các con thú đang đói.','Ở đây có bán đồ ăn.','Bạn không được cho thú ăn.']),
 M(18,'What does the notice say?',['All school bags are free.','You can buy school bags cheaper in early January.','The sale lasts all year.','Books are 30% off.'],'B','rd','đọc thông báo (câu 18)',
  '"30% OFF all school bags, from 1st to 15th January" → cặp sách rẻ hơn vào đầu tháng 1: <b>You can buy school bags cheaper in early January.</b>',['Mọi cặp sách đều miễn phí.','Đầu tháng 1 mua cặp sách rẻ hơn.','Đợt giảm giá kéo dài cả năm.','Sách được giảm 30%.'])
],[{from:17,to:17,title:'Sign 1',html:SIGN1},{from:18,to:18,title:'Notice 2',html:SIGN2}]));

var TXT='<p>Two years ago, my family moved from a small village to Ha Noi. At first, I found city life very '+B(19)+'. There were so many people and vehicles that I felt nervous when I crossed the street. However, I soon got used '+B(20)+' it. Now I love living here because there are a lot of things to do. My school is near a big park, '+B(21)+' I often play football with my friends after class. The only thing I don\'t like is the noise. I wish the city '+B(22)+' quieter. Life in the city is more '+B(23)+' than life in the countryside, but I sometimes miss the fresh air and green '+B(24)+' of my village.</p>';
var TXTVI='Hai năm trước, gia đình mình chuyển từ một ngôi làng nhỏ lên Hà Nội. Lúc đầu, mình thấy cuộc sống thành phố rất căng thẳng. Có quá nhiều người và xe cộ đến mức mình thấy lo khi sang đường. Tuy nhiên, mình nhanh chóng quen với điều đó. Giờ mình rất thích sống ở đây vì có nhiều thứ để làm. Trường mình gần một công viên lớn, nơi mình thường đá bóng với bạn bè sau giờ học. Điều duy nhất mình không thích là tiếng ồn. Mình ước thành phố yên tĩnh hơn. Cuộc sống ở thành phố thú vị hơn ở nông thôn, nhưng đôi khi mình nhớ không khí trong lành và những cánh đồng xanh ở làng mình.';
secs.push(S('n8c',D,'Phần III','Câu 19–24 · Đọc điền',
 'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.','rd',[
 M(19,'Chỗ trống (19)',['stress','stressed','stressful','stressfully'],'C','tv','find sth + adj (câu 19)','find + sth + adj; cuộc sống gây căng thẳng → tính từ <b>stressful</b>. stressed dùng cho người.',['sự căng thẳng (n)','căng thẳng (tả người)','gây căng thẳng (tả vật)','(trạng từ)']),
 M(20,'Chỗ trống (20)',['with','to','on','at'],'B','np','get used to (câu 20)','<b>get used to</b> sth/V-ing = dần quen với.',['với','(get used to) quen với','trên','tại']),
 M(21,'Chỗ trống (21)',['where','which','who','when'],'A','np','đại từ quan hệ where (câu 21)','Thay cho nơi chốn "a big park" và sau đó là mệnh đề đầy đủ (I often play…) → <b>where</b>.',['nơi mà','cái mà','người mà','khi mà']),
 M(22,'Chỗ trống (22)',['is','will be','were','be'],'C','np','câu ước (câu 22)','I wish + S + <b>were</b> (trái với hiện tại).',['là (HTĐ)','sẽ là','(câu ước)','(nguyên mẫu)']),
 M(23,'Chỗ trống (23)',['excited','excite','excitement','exciting'],'D','tv','more + adj -ing (câu 23)','"more … than": so sánh hơn với tính từ; cuộc sống gây hứng thú → <b>exciting</b>.',['hào hứng (tả người)','làm phấn khích (v)','sự phấn khích (n)','thú vị (tả vật)']),
 M(24,'Chỗ trống (24)',['buildings','fields','vehicles','factories'],'B','tv','green fields (câu 24)','Nhớ "fresh air and green … of my village" → <b>fields</b> = cánh đồng.',['tòa nhà','cánh đồng','xe cộ','nhà máy'])
],[{from:19,to:24,title:'Moving to the city',html:TXT,vi:TXTVI}]));

var PAS='<p>Last summer, Hoa joined a volunteer club at her school. The club helped elderly people in a nursing home in her town. Every Saturday morning, Hoa and her friends cleaned the rooms, watered the plants and talked with the old people.</p><p>At first, Hoa was shy and did not know what to say. However, an old man named Mr Tam told her many interesting stories about the war and his childhood. Hoa listened carefully and asked a lot of questions. Soon they became good friends.</p><p>The experience changed Hoa a lot. She has become more confident and patient. She also understands that small actions can make other people happy. Hoa says she will continue volunteering when she goes to high school.</p>';
var PASVI='Mùa hè năm ngoái, Hoa tham gia câu lạc bộ tình nguyện ở trường. Câu lạc bộ giúp đỡ người già ở một viện dưỡng lão trong thị trấn. Mỗi sáng thứ Bảy, Hoa và các bạn dọn phòng, tưới cây và trò chuyện với các cụ. Lúc đầu, Hoa nhút nhát và không biết nói gì. Tuy nhiên, một cụ ông tên Tâm kể cho Hoa nhiều câu chuyện thú vị về chiến tranh và tuổi thơ của cụ. Hoa lắng nghe chăm chú và hỏi rất nhiều. Chẳng bao lâu họ trở thành bạn tốt. Trải nghiệm này thay đổi Hoa rất nhiều. Bạn ấy trở nên tự tin và kiên nhẫn hơn. Hoa cũng hiểu rằng những việc nhỏ có thể làm người khác vui. Hoa nói sẽ tiếp tục làm tình nguyện khi lên cấp ba.';
secs.push(S('n8d',D,'Phần IV','Câu 25–30 · Đọc hiểu',
 'Đọc bài. Câu 25–27: chọn True (Đúng) hoặc False (Sai). Câu 28–30: chọn đáp án đúng.','rd',[
 M(25,'The club helped old people in a nursing home.',TF,'A','rd','True/False (câu 25)','"The club <b>helped elderly people in a nursing home</b>" → True (elderly = old).'),
 M(26,'Hoa was confident and talkative at first.',TF,'B','rd','True/False (câu 26)','"At first, Hoa <b>was shy and did not know what to say</b>" → False.'),
 M(27,'The volunteers went to the nursing home every Sunday.',TF,'B','rd','True/False (câu 27)','"<b>Every Saturday morning</b>, Hoa and her friends …" → thứ Bảy, không phải Chủ nhật → False.'),
 M(28,'What did Mr Tam tell Hoa about?',['his job in a factory','the war and his childhood','his trip abroad','his favourite food'],'B','rd','chi tiết (câu 28)','"Mr Tam told her many interesting stories about <b>the war and his childhood</b>."',['công việc ở nhà máy','chiến tranh và tuổi thơ','chuyến đi nước ngoài','món ăn yêu thích']),
 M(29,'How has Hoa changed?',['She has become lazier.','She has become shyer.','She has become more confident and patient.','She doesn\'t want to help others.'],'C','rd','chi tiết (câu 29)','"She has become <b>more confident and patient</b>."',['Lười hơn.','Nhút nhát hơn.','Tự tin và kiên nhẫn hơn.','Không muốn giúp người khác.']),
 M(30,'What will Hoa do in high school?',['stop volunteering','join a sports club','visit Mr Tam once a year','continue volunteering'],'D','rd','chi tiết (câu 30)','"Hoa says she will <b>continue volunteering</b> when she goes to high school."',['ngừng làm tình nguyện','vào câu lạc bộ thể thao','thăm cụ Tâm mỗi năm một lần','tiếp tục làm tình nguyện'])
],[{from:25,to:30,title:'A volunteer experience',html:PAS,vi:PASVI}]));

var WF='Gõ dạng đúng của từ';
secs.push(S('n8e',D,'Phần V','Câu 31–36 · Dạng đúng của từ',
 'Viết dạng đúng của từ trong ngoặc.','wr',[
 F(31,'Ha Noi is famous for its <span class="blank">______</span> buildings such as One Pillar Pagoda. (HISTORY)','historic','tv','tính từ historic (câu 31)','Trước danh từ "buildings" cần tính từ: history → <b>historic</b> (có giá trị lịch sử) / historical (thuộc về lịch sử) đều được chấp nhận.',WF,['historical']),
 F(32,'The <span class="blank">______</span> of Ho Chi Minh City is over nine million people. (POPULATE)','population','tv','danh từ population (câu 32)','Sau "The" và trước "of" cần danh từ: populate → <b>population</b> (dân số).',WF),
 F(33,'The <span class="blank">______</span> of the local people made our trip really enjoyable. (FRIEND)','friendliness','tv','danh từ friendliness (câu 33)','Sau "The" cần danh từ; nghĩa "sự thân thiện": friend → friendly → <b>friendliness</b>.',WF),
 F(34,'Volunteering has made Hoa more <span class="blank">______</span> . (CONFIDENCE)','confident','tv','tính từ confident (câu 34)','make sb + adj; sau "more" cần tính từ: confidence → <b>confident</b> (tự tin).',WF),
 F(35,'It is <span class="blank">______</span> to swim in this river in the rainy season. (DANGER)','dangerous','tv','tính từ dangerous (câu 35)','It is + adj + to V: danger → <b>dangerous</b> (nguy hiểm).',WF),
 F(36,'Please speak <span class="blank">______</span> in the library. (QUIET)','quietly','tv','trạng từ quietly (câu 36)','Bổ nghĩa cho động từ "speak" cần trạng từ: quiet → <b>quietly</b>.',WF)
]));

var RW='Viết tiếp phần còn lại của câu';
secs.push(S('n8f',D,'Phần VI','Câu 37–40 · Viết lại câu',
 'Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ gõ PHẦN CÒN LẠI sau chữ cho sẵn.','wr',[
 F(37,'Hurry up, or you will be late for school.<br>→ If you <span class="blank">______</span>','don\'t hurry up, you will be late for school','wr','or → If … not (câu 37)',
  '"V…, or S + will …" → <b>If you don\'t hurry up, you will be late for school.</b> (ĐK loại 1, mệnh đề If phủ định.)',RW,
  ['do not hurry up, you will be late for school','don\'t hurry up you will be late for school','don\'t hurry up, you\'ll be late for school','do not hurry up, you\'ll be late for school','don\'t hurry, you will be late for school','do not hurry, you will be late for school']),
 F(38,'If you eat more sweets, you will get fatter.<br>→ The more <span class="blank">______</span>','sweets you eat, the fatter you will get','wr','so sánh kép (câu 38)',
  'The more + N + S + V, the + so sánh hơn + S + V → <b>The more sweets you eat, the fatter you will get.</b>',RW,
  ['sweets you eat the fatter you will get','sweets you eat, the fatter you get','sweets you eat, the fatter you\'ll get','sweets you eat, the fatter you will become','sweets you eat, the fatter you become']),
 F(39,'Lan was doing her homework. Her mother came home at that moment.<br>→ When her mother came home, Lan <span class="blank">______</span>','was doing her homework','wr','When + QKĐ, QKTD (câu 39)',
  'Hành động đang diễn ra (QKTD) khi hành động khác xảy ra (QKĐ) → <b>When her mother came home, Lan was doing her homework.</b>',RW,
  ['was doing homework']),
 F(40,'It\'s a pity we don\'t have a garden.<br>→ I wish <span class="blank">______</span>','we had a garden','wr','câu ước hiện tại (câu 40)',
  'It\'s a pity + HTĐ → I wish + S + V2: <b>I wish we had a garden.</b>',RW,
  ['we had got a garden','we owned a garden'])
]));

return {secs:secs,vocab:{words:[],phrases:[]},tips:{
 pa:'Ôn âm a (/æ/ – /ɑː/), đuôi -ed (/t/ – /d/) và trọng âm động từ 2 âm tiết.',
 tv:'Ôn từ vựng Unit 1–5: manage time, look forward to, gather, be interested in, get used to; tính từ -ed/-ing; từ loại.',
 np:'Ôn QKTD, câu ước (were, V2), HTHT How long, ĐK loại 1, so sánh kép, từ để hỏi + to V, where.',
 gt:'Ôn cách đáp lời rủ (That\'s a good idea) và lời xin lỗi (Never mind).',
 rd:'Đọc kỹ câu True/False, tìm đúng câu trong bài rồi so từng ý.',
 wr:'Ôn viết lại câu: or → If … not, The more + N …, When + QKĐ / QKTD, I wish + V2.'}};
})()

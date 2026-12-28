// Sinh trang van-mau-u3-4-5-lop8/index.html: node cong-cu/gen-van-mau-u3-4-5-lop8.js (chạy từ grow-with-english-kit)
const fs=require('fs');
const khung=fs.readFileSync('video-tv-u7-lop8/index.html','utf8');
const B=[
{u:3,ten:'Teenagers',de:'Write a paragraph (80–100 words) about the causes of teen stress.',dv:'Viết về những lý do gây nên áp lực và căng thẳng của trẻ vị thành niên.',
en:"Teenagers today face a lot of stress for several reasons. Firstly, schoolwork puts great pressure on them. They have too much homework and many exams, so they often stay up late to study. Secondly, some parents expect too much of their children and compare them with other students. This makes them feel sad and less confident. Thirdly, teens may have problems with their friends. Some are even bullied at school or on social media. In short, schoolwork, parents' expectations and problems with friends are the main causes of teen stress.",
vi:"Thanh thiếu niên ngày nay chịu nhiều căng thẳng vì một số lý do. Thứ nhất, việc học ở trường gây áp lực lớn cho các bạn. Các bạn có quá nhiều bài tập về nhà và nhiều bài kiểm tra, nên thường thức khuya để học. Thứ hai, một số cha mẹ kỳ vọng quá nhiều ở con và so sánh con với học sinh khác. Điều này làm các bạn buồn và kém tự tin hơn. Thứ ba, các bạn có thể gặp vấn đề với bạn bè. Một số bạn thậm chí bị bắt nạt ở trường hoặc trên mạng xã hội. Tóm lại, việc học, kỳ vọng của cha mẹ và rắc rối với bạn bè là những nguyên nhân chính gây căng thẳng ở tuổi vị thành niên.",
tu:[['put pressure on sb','gây áp lực cho ai'],['stay up late','thức khuya'],['expect too much of sb','kỳ vọng quá nhiều ở ai'],['compare sb with sb','so sánh ai với ai'],['be bullied','bị bắt nạt'],["parents' expectations",'kỳ vọng của cha mẹ']]},
{u:4,ten:'Ethnic Groups of Viet Nam',de:'Write a paragraph (80–100 words) about the things you do to help your family.',dv:'Viết về những việc em làm để giúp đỡ gia đình.',
en:"I always try to help my family with the housework. On weekdays, I set the table before dinner and wash the dishes after the meal. I also take out the rubbish every evening. At weekends, I have more free time, so I clean the house and water the plants. Sometimes I go to the market with my mother and help her cook lunch. When my parents are busy, I look after my little brother. These chores are not difficult, but they help my parents relax after work. I feel happy because I can share the work with my family.",
vi:"Em luôn cố gắng giúp gia đình làm việc nhà. Vào các ngày trong tuần, em dọn bàn ăn trước bữa tối và rửa chén sau bữa ăn. Em cũng đi đổ rác mỗi buổi tối. Cuối tuần em có nhiều thời gian rảnh hơn, nên em lau dọn nhà cửa và tưới cây. Thỉnh thoảng em đi chợ với mẹ và giúp mẹ nấu bữa trưa. Khi ba mẹ bận, em trông em trai. Những việc nhà này không khó, nhưng chúng giúp ba mẹ em được nghỉ ngơi sau giờ làm. Em thấy vui vì có thể chia sẻ công việc với gia đình.",
tu:[['help sb with sth','giúp ai việc gì'],['set the table','dọn bàn ăn (bày chén đũa)'],['wash the dishes','rửa chén'],['take out the rubbish','đổ rác'],['water the plants','tưới cây'],['look after sb','chăm sóc, trông ai']]},
{u:5,ten:'Our Customs and Traditions',de:'Write a paragraph (80–100 words) about a festival you know.',dv:'Viết về một lễ hội mà em biết (Tết Trung thu).',
en:"The Mid-Autumn Festival is my favourite festival in Viet Nam. It takes place on the 15th day of the 8th lunar month, when the moon is full and bright. Before the festival, people buy mooncakes and make colourful lanterns. In the evening, families gather to eat mooncakes, drink tea and admire the full moon. Children wear funny masks, carry lanterns around the neighbourhood and watch lion dances. The festival is also a chance for family members to spend time together. I love it because it brings us joy and sweet memories.",
vi:"Tết Trung thu là lễ hội em yêu thích nhất ở Việt Nam. Lễ hội diễn ra vào ngày 15 tháng 8 âm lịch, khi trăng tròn và sáng. Trước lễ hội, mọi người mua bánh trung thu và làm những chiếc lồng đèn nhiều màu sắc. Vào buổi tối, các gia đình quây quần ăn bánh trung thu, uống trà và ngắm trăng tròn. Trẻ em đeo mặt nạ ngộ nghĩnh, rước đèn quanh xóm và xem múa lân. Lễ hội cũng là dịp để các thành viên trong gia đình dành thời gian bên nhau. Em yêu lễ hội này vì nó mang lại niềm vui và những kỷ niệm ngọt ngào.",
tu:[['take place','diễn ra'],['lunar month','tháng âm lịch'],['mooncake','bánh trung thu'],['admire the full moon','ngắm trăng tròn'],['carry lanterns','rước đèn'],['lion dance','múa lân']]}
];
const dem=s=>s.trim().split(/\s+/).length;
B.forEach(b=>{const n=dem(b.en);console.log('Unit',b.u,n,'từ');if(n<80||n>100)throw Error('Sai số từ');b.n=n;
 b.tu.forEach(t=>console.log('  ',t[0]));});
const css=`<style>
.bai .de{margin:0 0 2px;font-weight:600}.bai .dv{margin:0 0 10px;color:var(--mute);font-size:14px}
.bai .van{background:var(--chip);border-left:4px solid var(--green);border-radius:0 12px 12px 0;padding:12px 16px;margin:0;font-size:17px;line-height:1.8}
.bai .so{margin:6px 0 0;color:var(--mute);font-size:13px}
.bai details{margin-top:12px}.bai summary{cursor:pointer;font-weight:600;color:var(--brand);padding:6px 0}
.bai details p{margin:4px 0 0}.bai h3{margin:16px 0 4px}
</style>`;
let dau=khung.slice(0,khung.indexOf('<details class="card on">'));
const thay=(a,b)=>{if(!(a instanceof RegExp?a.test(dau):dau.includes(a)))throw Error('Không thấy '+a);dau=dau.replace(a,b)};
thay('<title>Bài tập theo video · Từ vựng Unit 7 · Lớp 8</title>','<title>Bài văn mẫu Unit 3, 4, 5 · Lớp 8</title>');
thay(/\/\* Link chia sẻ cộng đồng:.*?\*\/\n?/s,'');
thay('</head>',css+'\n</head>');
thay(/<a class="back"[^>]*>.*?<\/a>/,'<a class="back" href="../#khoi-8">← Kho bài tập · Khối 8</a>');
thay(/<script>try\{if\(localStorage.*?<\/script>\n?/s,'');
thay('<h1 id="ttl">Từ vựng Unit 7</h1>','<h1>Bài văn mẫu Unit 3, 4, 5</h1>');
thay('<p id="sub"></p>','<p>Lớp 8 · 3 bài · mỗi bài 80–100 từ</p>');
const than=B.map(b=>`<section class="card bai" id="unit-${b.u}">
<h2>Unit ${b.u} – ${b.ten}</h2>
<p class="de" lang="en">${b.de}</p><p class="dv">${b.dv}</p>
<p class="van" lang="en">${b.en}</p>
<p class="so">${b.n} từ</p>
<details><summary>Xem bản dịch tiếng Việt</summary><p>${b.vi}</p></details>
<h3>Cụm từ nên nhớ</h3>
<table class="tb"><tbody>${b.tu.map(t=>`<tr><td lang="en"><b>${t[0]}</b></td><td>${t[1]}</td></tr>`).join('')}</tbody></table>
</section>`).join('\n\n');
fs.writeFileSync('van-mau-u3-4-5-lop8/index.html',dau+than+'\n</div>\n</body></html>\n');

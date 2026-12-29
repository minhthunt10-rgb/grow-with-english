const R = (a, b) => Array.from({length:b - a + 1}, (_, i) => a + i);
const F = (q, a) => ({t:'fill', q, a:[a]}), W = (q, ...a) => ({t:'write', q, a}), M = (q, o, k) => ({t:'mcq', q, o, k});
const X = (q, s, d) => ({t:'write', q, a:[q.replace(s, d)], e0:s + ' → ' + d + '. '});
const DAUHIEU = `<div class="tw"><table class="tb"><tr><th>Dấu hiệu</th><th>Nghĩa</th></tr>
<tr><td><b>always / usually / often</b></td><td>luôn luôn / thường xuyên / thường</td></tr><tr><td><b>sometimes / never</b></td><td>thỉnh thoảng / không bao giờ</td></tr>
<tr><td><b>every</b> day / morning / weekend</td><td>mỗi ngày / mỗi sáng / mỗi cuối tuần</td></tr><tr><td><b>on</b> Mondays, <b>on</b> Sunday</td><td>vào các thứ Hai, vào Chủ nhật</td></tr></table></div>
<p><b>Mẹo nhớ:</b> thấy <b>every, always, usually, often, never</b> → hiện tại đơn. Sau đó nhìn chủ ngữ: he, she, it → thêm <b>-s/-es</b>; I, you, we, they → giữ nguyên.</p>`;
const WH = `<div class="tw"><table class="tb"><tr><th>Dạng</th><th>I, you, we, they</th><th>he, she, it</th></tr>
<tr><td>Câu hỏi Wh-</td><td>What <b>do</b> they eat?</td><td>Where <b>does</b> he live?</td></tr><tr><td>Trả lời “Có”</td><td>Yes, I <b>do</b>.</td><td>Yes, she <b>does</b>.</td></tr><tr><td>Trả lời “Không”</td><td>No, I <b>don't</b>.</td><td>No, she <b>doesn't</b>.</td></tr></table></div>
<p><b>Công thức:</b> Từ hỏi + do / does + chủ ngữ + động từ nguyên mẫu?</p><p><b>Ghi nhớ:</b> hỏi <b>you</b> → trả lời bằng <b>I</b>. Hỏi your mother → <b>she</b>; the shop → <b>it</b>; Lan and Mai → <b>they</b>.</p>`;
const LOI = `<div class="tw"><table class="tb"><tr><th>Sai</th><th>Đúng</th><th>Lý do</th></tr>
<tr><td>She <u>like</u> cats.</td><td>She <b>likes</b> cats.</td><td>she → thêm -s</td></tr><tr><td>He doesn't <u>likes</u> milk.</td><td>He doesn't <b>like</b> milk.</td><td>sau doesn't dùng nguyên mẫu</td></tr>
<tr><td><u>Do</u> she play tennis?</td><td><b>Does</b> she play tennis?</td><td>she → Does</td></tr><tr><td>I <u>am go</u> to school every day.</td><td>I <b>go</b> to school every day.</td><td>không dùng am trước động từ thường</td></tr></table></div>`;
module.exports = {src:'laygoc-cd10.src.html', name:'Thì Hiện tại đơn (động từ thường)', unit:'Lay goc - Hien tai don', sub:'thêm -s/-es, don\'t / doesn\'t, Do / Does, dấu hiệu, lỗi hay sai',
parts:(d, pick) => [
{s:'Đuôi s / es', lay:[1,2,3,4,5,8,11,12,13,14,16,18,19,20], t:'Câu khẳng định, cách thêm -s / -es', th:d.TH.A, items:pick(d.T[0], R(1, 20)), nhom:{1:'Câu 1–10: Viết dạng của động từ khi đi với he / she / it.', 11:'Câu 11–20: Chia động từ trong ngoặc.'}, giai:`
trước y là nguyên âm a → chỉ thêm -s. | chơi
tận cùng -ch → thêm -es. | xem
phụ âm d + y → bỏ y, thêm -ies. | học
tận cùng -o → thêm -es. | đi
have là trường hợp đặc biệt → has. | có
thường thêm -s. | đọc
tận cùng -sh → thêm -es. | rửa, giặt
phụ âm l + y → bỏ y, thêm -ies. | bay
tận cùng -o → thêm -es. | làm
thường thêm -s (không gấp đôi m). | bơi
My dad = he → thêm -s. | Bố tôi uống cà phê mỗi sáng.
We → giữ nguyên động từ. | Chúng tôi đi học bằng xe đạp.
Lan = she; wash tận cùng -sh → thêm -es. | Lan rửa bát sau bữa tối.
They → giữ nguyên động từ. | Họ sống ở Huế.
The cat = it → thêm -s. | Con mèo ngủ rất nhiều.
My brother = he; study → bỏ y, thêm -ies. | Anh trai tôi học bài vào buổi tối.
I → giữ nguyên động từ. | Tôi thích kem.
Mr Nam = he; teach tận cùng -ch → thêm -es. | Thầy Nam dạy Toán.
My sister = she; have → has. | Chị tôi có mái tóc dài.
Water = it; sự thật hiển nhiên → thêm -s. | Nước sôi ở 100°C.`},
{s:'Phủ định', lay:[1,2,3,4,6,9,10,11,12,13,14,15,17,19], t:'Câu phủ định và câu hỏi Yes / No', th:d.TH.B, items:pick(d.T[1], R(1, 20)), nhom:{1:'Câu 1–10: Viết lại thành câu phủ định.', 11:'Câu 11–20: Đổi thành câu hỏi Yes / No.'}, giai:`
I → don't + động từ nguyên mẫu. | Tôi không thích cá.
She → doesn't; plays trở về play. | Cô ấy không chơi đàn piano.
They → don't + động từ nguyên mẫu. | Họ không đi công viên.
He → doesn't; watches trở về watch. | Anh ấy không xem ti vi.
We → don't + động từ nguyên mẫu. | Hôm nay chúng tôi không có môn tiếng Anh.
My mum = she → doesn't; works trở về work. | Mẹ tôi không làm việc vào Chủ nhật.
The dog = it → doesn't; eats trở về eat. | Con chó không ăn cơm.
I → don't + động từ nguyên mẫu. | Tôi không uống sữa.
Nam = he → doesn't; does (làm) trở về do. | Nam không làm bài tập vào buổi tối.
My parents = they → don't. | Bố mẹ tôi không xem phim.
you → Do đứng đầu câu. | Bạn có chơi cờ không?
he → Does; gets trở về get. | Cậu ấy có dậy sớm không?
they → Do đứng đầu câu. | Họ có sống gần đây không?
Lan = she → Does; likes trở về like. | Lan có thích mèo không?
your dad = he → Does; drives trở về drive. | Bố bạn có lái ô tô không? | Does my dad drive a car?
you → Do đứng đầu câu. | Bạn có đi bộ đến trường không?
she → Does; has trở về have. | Cô ấy có anh trai không?
the shop = it → Does; opens trở về open. | Cửa hàng có mở cửa lúc tám giờ không?
your friends = they → Do. | Các bạn của bạn có nói tiếng Anh không? | Do my friends speak English?
it → Does; rains trở về rain. | Ở đây có mưa nhiều không?`},
{s:'Do / Does', lay:[1,2,3,4,6,8,10,11,12,13,14,15,16,17], t:'Câu hỏi có từ hỏi và câu trả lời ngắn', th:WH, items:[F('Where ___ you live?', 'do'), F('What time ___ your father get up?', 'does'), F('What ___ they eat for breakfast? (breakfast: bữa sáng)', 'do'), F('How ___ Mai go to school?', 'does'), F('When ___ we have English?', 'do'),
 F('Where ___ your parents work?', 'do'), F('What ___ your sister like?', 'does'), F('Why ___ he like cats? (why: tại sao)', 'does'), F('How often ___ you play badminton? (how often: bao lâu một lần)', 'do'), F('What time ___ the film start? (film: bộ phim; start: bắt đầu)', 'does'),
 W('Do you like milk? (có)', 'Yes, I do.'), W('Does he play tennis? (không)', 'No, he doesn\'t.'), W('Do they live in Hue? (có)', 'Yes, they do.'), W('Does your mother cook well? (có)', 'Yes, she does.'), W('Do you drink coffee? (không)', 'No, I don\'t.'),
 W('Does the shop open on Sunday? (không)', 'No, it doesn\'t.'), W('Do Lan and Mai walk to school? (có)', 'Yes, they do.'), W('Does your brother study English? (có)', 'Yes, he does.'), W('Do your friends speak English? (không)', 'No, they don\'t.'), W('Does it rain a lot in summer? (có) (summer: mùa hè)', 'Yes, it does.')],
 nhom:{1:'Câu 1–10: Điền do hoặc does.', 11:'Câu 11–20: Trả lời ngắn theo gợi ý (có / không).'}, giai:`
you → do. | Bạn sống ở đâu?
your father = he → does. | Bố bạn dậy lúc mấy giờ?
they → do. | Họ ăn gì vào bữa sáng?
Mai = she → does. | Mai đi học bằng gì?
we → do. | Khi nào chúng ta có môn tiếng Anh?
your parents = they → do. | Bố mẹ bạn làm việc ở đâu?
your sister = she → does. | Em gái bạn thích gì?
he → does. | Tại sao cậu ấy thích mèo?
you → do. | Bạn chơi cầu lông bao lâu một lần?
the film = it → does. | Bộ phim bắt đầu lúc mấy giờ?
hỏi you → trả lời I; Yes → do. | – Bạn có thích sữa không? – Có.
hỏi Does he → No, he doesn't. | – Cậu ấy có chơi quần vợt không? – Không.
hỏi Do they → Yes, they do. | – Họ sống ở Huế à? – Đúng vậy.
your mother = she; hỏi Does → does. | – Mẹ bạn nấu ăn ngon không? – Có.
hỏi you → trả lời I; No → don't. | – Bạn có uống cà phê không? – Không.
the shop = it; No → doesn't. | – Cửa hàng có mở cửa vào Chủ nhật không? – Không.
Lan and Mai = they; hỏi Do → do. | – Lan và Mai đi bộ đến trường à? – Đúng vậy.
your brother = he; hỏi Does → does. | – Anh trai bạn có học tiếng Anh không? – Có.
your friends = they; No → don't. | – Các bạn của bạn có nói tiếng Anh không? – Không.
hỏi Does it → Yes, it does. | – Mùa hè có mưa nhiều không? – Có.`},
{s:'Chia thì', lay:[2,4,5,6,7,8,9,10,11,12,13,14,19,20], t:'Chia động từ theo dấu hiệu nhận biết', th:DAUHIEU, items:[F('I (play) ___ football every Sunday.', 'play'), F('They usually (go) ___ to bed at nine.', 'go'), F('My dad (drink) ___ tea every morning.', 'drinks'), F('Lan sometimes (help) ___ her mum.', 'helps'), F('He (not watch) ___ TV on school days.', 'doesn\'t watch'),
 ...pick(d.T[4], [12, 14, 16, 18, 20]), ...pick(d.T[7], [1, 3, 5, 7, 9]), F('Every day, I (get) ___ up at six.', 'get'), F('My mum (make) ___ breakfast for us.', 'makes'), F('My dad (drive) ___ me to school every day.', 'drives'), F('My little sister (not go) ___ to school. She is only three.', 'doesn\'t go'), F('After school, I usually (play) ___ badminton with my friends.', 'play')],
 nhom:{1:'Chia động từ trong ngoặc ở thì hiện tại đơn.'}, giai:`
every Sunday → hiện tại đơn; I → giữ nguyên. | Tôi chơi bóng đá mỗi Chủ nhật.
usually → hiện tại đơn; They → giữ nguyên. | Họ thường đi ngủ lúc chín giờ.
every morning → hiện tại đơn; My dad = he → thêm -s. | Bố tôi uống trà mỗi sáng.
sometimes → hiện tại đơn; Lan = she → thêm -s. | Lan thỉnh thoảng giúp mẹ.
He, phủ định → doesn't + động từ nguyên mẫu. | Cậu ấy không xem ti vi vào ngày đi học.
always → hiện tại đơn; My mum = she → thêm -s. | Mẹ tôi luôn dậy lúc năm giờ.
often → hiện tại đơn; He → thêm -s. | Cậu ấy thường đạp xe đến trường.
never → hiện tại đơn; I → giữ nguyên. | Tôi không bao giờ ăn thịt.
every weekend → hiện tại đơn; Mai = she → thêm -s. | Mai thăm bà mỗi cuối tuần.
usually → hiện tại đơn; My brother = he; trước y là nguyên âm → thêm -s. | Em trai tôi thường chơi trò chơi điện tử sau giờ học.
every morning → hiện tại đơn; go tận cùng -o → thêm -es. | Mẹ tôi đi chợ mỗi sáng.
Nam = he, phủ định → doesn't + do. | Nam không làm bài tập vào thứ Bảy.
your sister = she → Does + chủ ngữ + động từ nguyên mẫu. | Em gái bạn có thích pizza không?
I, phủ định → don't + động từ nguyên mẫu. | Tôi không thích những ngày mưa.
often → hiện tại đơn; She → thêm -s. | Cô ấy thường đọc sách vào buổi tối.
Every day → hiện tại đơn; I → giữ nguyên. | Mỗi ngày, tớ dậy lúc sáu giờ.
My mum = she → thêm -s. | Mẹ tớ làm bữa sáng cho cả nhà.
My dad = he → thêm -s. | Bố tớ lái xe chở tớ đến trường mỗi ngày.
My little sister = she, phủ định → doesn't + go. | Em gái tớ chưa đi học. Em mới ba tuổi.
usually → hiện tại đơn; I → giữ nguyên. | Sau giờ học, tớ thường chơi cầu lông với các bạn.`},
{s:'Sửa lỗi sai', lay:[1,2,3,4,5,6,8,9,10,11,14,19], t:'Lỗi hay sai', th:LOI, items:[...pick(d.T[5], [1, 2, 3, 6, 10, 12, 14, 15, 16, 17, 18]), ...pick(d.T[8], [1, 3, 6, 9, 10]), X('The cat sleep a lot.', 'sleep', 'sleeps'), X('They doesn\'t like fish.', 'doesn\'t', 'don\'t'), X('Where does you live?', 'does', 'do'), X('Mai doesn\'t has a bike.', 'has', 'have')],
 nhom:{1:'Mỗi câu có một lỗi sai. Viết lại cả câu cho đúng.'}, giai:`
My mum = she → thêm -s. | Mẹ tôi nấu ăn mỗi ngày.
She → doesn't. | Cô ấy không thích cá.
your sister = she → Does. | Chị bạn có làm việc ở đây không?
Sau doesn't dùng động từ nguyên mẫu. | Cậu ấy không đi học vào Chủ nhật.
they → Do. | Họ có sống ở đây không?
Sau Does dùng động từ nguyên mẫu. | Cậu ấy có chơi bóng đá không?
watch tận cùng -ch → thêm -es. | Tom xem ti vi vào buổi tối.
like là động từ thường → hỏi bằng Do. | Bạn có thích âm nhạc không?
Phụ âm d + y → bỏ y, thêm -ies. | Anh trai tôi học bài vào buổi tối.
Không dùng are trước động từ thường. | Chúng tôi đi học mỗi ngày.
have là trường hợp đặc biệt → has. | Lan có một con chó.
She; go tận cùng -o → thêm -es. | Cô ấy đi ngủ lúc mười giờ mỗi tối.
Sau Does dùng động từ nguyên mẫu. | Mai có thích chó không?
My dad = he → doesn't. | Bố tôi không uống cà phê.
Phụ âm l + y → bỏ y, thêm -ies. | Con chim bay trên bầu trời.
she → Does. | Cô ấy có nói tiếng Pháp không?
The cat = it → thêm -s. | Con mèo ngủ rất nhiều.
They → don't. | Họ không thích cá.
you → do. | Bạn sống ở đâu?
Sau doesn't dùng động từ nguyên mẫu have. | Mai không có xe đạp.`},
{s:'Viết câu', lay:[1,2,3,4,5,6,9,10,11,13,16,17], t:'Viết câu', items:[...pick(d.T[9], [1, 3, 5]), ...pick(d.T[16], [42]), ...pick(d.T[9], [6, 9]), ...pick(d.T[16], [37, 38]), ...pick(d.T[11], R(1, 5)), ...pick(d.T[14], R(1, 5)), ...pick(d.T[18], [47, 48])],
 nhom:{1:'Câu 1–4: Sắp xếp từ thành câu.', 5:'Câu 5–8: Viết lại câu theo yêu cầu.', 9:'Câu 9–20: Dịch sang tiếng Anh.'}, giai:`
chủ ngữ + động từ + giờ; She → gets. | Cô ấy dậy lúc sáu giờ. | At six she gets up.
chủ ngữ + doesn't + động từ nguyên mẫu. | Cậu ấy không xem ti vi.
Do + chủ ngữ + động từ nguyên mẫu? | Bạn có thích sữa không?
usually đứng trước động từ thường. | Chúng tôi thường ăn trưa lúc mười hai giờ. | Usually we have lunch at twelve.
She → doesn't; plays trở về play. | Cô ấy không chơi cầu lông.
Lan = she → Does; walks trở về walk. | Lan có đi bộ đến trường không?
He → doesn't; likes trở về like. | Cậu ấy không thích phim hoạt hình.
you → Do đứng đầu câu. | Bạn có chơi đàn piano không?
I → giữ nguyên động từ; mỗi ngày = every day. | Tôi đi học mỗi ngày. | Every day I go to school.
My mother = she → thêm -s; nấu ngon = cook well. | Mẹ tôi nấu ăn rất ngon.
He → doesn't + động từ nguyên mẫu. | Anh ấy không uống cà phê.
you → Do; sau like dùng V-ing hoặc to V. | Bạn có thích bơi không? | Do you like to swim?
từ hỏi + does + she + động từ nguyên mẫu? | Cô ấy sống ở đâu?
My father = he → goes. | Bố tôi đi làm lúc bảy giờ. | My father goes to work at 7.
Lan = she → doesn't + động từ nguyên mẫu. | Lan không thích sữa.
you → Do đứng đầu câu. | Bạn có chơi cờ không?
always đứng trước động từ; She → goes. | Cô ấy luôn đến trường đúng giờ. | She always comes to school on time. ; She always gets to school on time. ; She always arrives at school on time.
your brother = he → does; hỏi nghề: What does … do? | Anh trai bạn làm nghề gì? | What is your brother's job?
He → thêm -s; mỗi chiều = every afternoon. | Anh ấy chơi bóng đá mỗi chiều. | Every afternoon he plays football.
you → Do; sau like dùng V-ing hoặc to V. | Bạn có thích vẽ không? | Do you like to draw?`},
{s:'Kiểm tra', lay:[1,2,4,6,7,8,12,15,18,19,20,21,22,23,24,25,26,28,29,30], t:'Kiểm tra cuối chủ điểm', items:[...pick(d.TEST, [1, 3, 4, 6, 9, 10, 12, 14, 16]), ...pick(d.T[6], [1, 3, 5, 6, 8, 10]), M('My parents ___ in a hospital. (hospital: bệnh viện)', ['works', 'work', 'working', 'is work'], 1), M('What time ___ Nam go to bed?', ['do', 'is', 'does', 'are'], 2), M('– Do your friends like music? – Yes, they ___.', ['do', 'does', 'are', 'like'], 0), M('Tuan ___ his homework after dinner.', ['do', 'dos', 'doing', 'does'], 3),
 ...pick(d.TEST, [19, 20, 21, 23, 24, 25, 26]), ...pick(d.T[15], [29, 31, 33, 35])],
 nhom:{1:'Câu 1–19: Chọn đáp án đúng.', 20:'Câu 20–22: Chọn từ gạch chân bị sai, cần sửa.', 23:'Câu 23–26: Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.', 27:'Câu 27–30: Chia động từ trong ngoặc ở thì hiện tại đơn.'},
 doan:{23:'My name is Hoa. I (23) ___ in a small town. Every morning, I (24) ___ up at half past five. My mother (25) ___ breakfast and my father reads the news. On weekdays, I (26) ___ to school by bike.'}, giai:`
My dad = he → goes. | Bố tôi đi làm bằng ô tô.
She → doesn't. | Cô ấy không thích cà phê.
you → Do; speak là động từ thường nên không dùng Are. | Bạn có nói tiếng Anh không?
every evening → hiện tại đơn; watch tận cùng -ch → thêm -es. | Tom xem ti vi mỗi tối.
never → hiện tại đơn; We → giữ nguyên go. | Chúng tôi không bao giờ đi ngủ muộn.
your grandparents = they → do. | Ông bà bạn sống ở đâu?
Sau Does dùng động từ nguyên mẫu have. | Lan có thú cưng không?
The baby = it; phụ âm r + y → bỏ y, thêm -ies. | Em bé khóc nhiều.
usually → hiện tại đơn; He → thêm -s. | Cậu ấy thường đạp xe đến trường.
every day → hiện tại đơn; My sister = she; study → studies.
He → doesn't.
Lan = she → has.
your brother = he → Does.
usually → hiện tại đơn; We → giữ nguyên go.
sự thật hiển nhiên → hiện tại đơn; The sun = it → thêm -s.
My parents = they → giữ nguyên động từ. | Bố mẹ tôi làm việc ở bệnh viện.
Nam = he → does. | Nam đi ngủ lúc mấy giờ?
hỏi Do they → Yes, they do. | – Các bạn của bạn có thích âm nhạc không? – Có.
Tuan = he; do tận cùng -o → does. | Tuấn làm bài tập sau bữa tối.
sửa don't → doesn't (She). | Cô ấy không thích sữa.
sửa Do → Does (she). | Cô ấy có thường đi học bằng xe buýt không?
sửa cook → cooks (My mum = she). | Mẹ tôi luôn nấu bữa tối.
I → giữ nguyên động từ. | Tớ sống ở một thị trấn nhỏ.
Every morning → hiện tại đơn; I → giữ nguyên. | Mỗi sáng, tớ dậy lúc năm giờ rưỡi.
My mother = she → thêm -s. | Mẹ tớ nấu bữa sáng còn bố tớ đọc tin tức.
On weekdays → hiện tại đơn; I → giữ nguyên go. | Các ngày trong tuần, tớ đi học bằng xe đạp.
My grandma = she → thêm -s. | Bà tôi dậy rất sớm.
your brother = he → Does + chủ ngữ + động từ nguyên mẫu. | Anh trai bạn có chơi đàn ghi-ta không?
I, phủ định → don't + động từ nguyên mẫu. | Tôi không ăn đồ cay.
often → hiện tại đơn; They → giữ nguyên. | Họ thường đi thăm sở thú.`}
]};

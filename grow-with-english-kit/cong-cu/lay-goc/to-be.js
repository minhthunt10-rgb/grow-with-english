const R = (a, b) => Array.from({length:b - a + 1}, (_, i) => a + i);
const LOAI = ['Tên, nghề nghiệp', 'Tính chất, cảm xúc', 'Tuổi', 'Nơi chốn (ở đâu)', 'Quê quán, quốc tịch', 'Thời tiết, giờ'];
module.exports = {src:'laygoc-cd01.src.html', name:'Động từ To be (am / is / are)', unit:'Lay goc - Dong tu To be', sub:'khẳng định, phủ định, câu hỏi, từ hỏi, lỗi hay sai',
parts:(d, pick) => [
{s:'am / is / are', lay:[1,2,3,4,5,7,8,10,11,12,13,18], t:'Chủ ngữ và am / is / are', th:d.TH.A, items:pick(d.T[0], R(1, 20)), nhom:{1:'Câu 1–10: Điền am / is / are.', 11:'Câu 11–20: Viết phần gạch chân ở dạng viết tắt.'}, giai:`
i | Tôi là Nam.
1:She | Cô ấy là cô giáo của tôi.
n:They | Họ là bạn của tôi.
1:My cat | Con mèo của tôi màu đen.
n:We | Chúng tôi ở trong lớp học.
1:It | Nó là một cây bút.
You luôn đi với are. | Bạn cao.
n:Lan and Mai | Lan và Mai là chị em.
1:My father | Bố tôi là bác sĩ.
n:The apples | Những quả táo màu đỏ.
| Tôi vui.
| Cô bé mười tuổi.
| Họ ở trường.
| Anh ấy là anh trai tôi.
| Chúng tôi đói.
| Đó là một ngôi nhà to.
| Bạn tốt bụng.
| Lan chín tuổi.
| Tôi đến từ Việt Nam.
| Cô ấy ở trong bếp.`},
{s:'Phủ định', lay:[1,2,3,6,8,9,12,14,15,20], t:'Câu phủ định', th:d.TH.B, items:pick(d.T[1], R(1, 20)), nhom:{1:'Câu 1–10: Viết lại thành câu phủ định.', 11:'Câu 11–20: Điền am not / isn\'t / aren\'t.'}, giai:`
thêm not sau am. Không có dạng “amn't”, viết I'm not. | Tôi không mệt.
1:She | Cô ấy không phải là ca sĩ.
n:They | Họ không ở sở thú.
1:My bag | Cặp của tôi không mới.
n:We | Chúng tôi không học lớp 4B.
1:It | Hôm nay trời không nóng.
1:Tom | Tom không phải mười tuổi.
n:The books | Những quyển sách không ở trên bàn.
You đi với are → aren't. | Bạn không đến muộn.
1:My grandma | Bà tôi không già.
n:My shoes | Giày của tôi không sạch.
i | Tôi không đói. | 'm not
1:The dog | Con chó không to.
n:Ben and Sam | Ben và Sam không phải là anh em.
1:It | Đó không phải bút chì của tôi.
n:We | Chúng tôi không buồn.
1:My mother | Mẹ tôi không ở chỗ làm.
n:The windows | Các cửa sổ không mở.
i | Tôi không phải là giáo viên. Tôi là học sinh. | 'm not
1:The cake | Cái bánh không ngọt.`},
{s:'Yes / No', lay:[1,2,5,6,7,11,12,15,16,18], t:'Câu hỏi Yes / No và câu trả lời ngắn', th:d.TH.C, items:pick(d.T[2], R(1, 20)), nhom:{1:'Câu 1–10: Đổi thành câu hỏi Yes / No.', 11:'Câu 11–20: Trả lời ngắn theo gợi ý (có / không).'}, giai:`
đưa is lên đầu câu, trước she. | Cô ấy là vũ công phải không?
đưa are lên đầu câu, trước they. | Họ là bạn của bạn phải không?
đưa is lên đầu câu, trước it. | Đó là con mèo phải không?
đưa are lên đầu câu, trước you. | Bạn có lạnh không?
đưa is lên đầu câu, trước Nam. | Nam ở trong vườn phải không?
đưa are lên đầu câu, trước the bananas. | Những quả chuối có màu vàng không?
đưa is lên đầu câu, trước your father. | Bố bạn là nông dân phải không?
đưa are lên đầu câu, trước we. | Chúng ta có bị muộn không?
đưa is lên đầu câu, trước Mai. | Mai tám tuổi phải không?
đưa are lên đầu câu, trước your pens. | Những cây bút của bạn màu xanh dương phải không?
hỏi you → trả lời bằng I. Câu trả lời Yes không viết tắt. | – Em là học sinh à? – Vâng ạ.
hỏi he → trả lời he; “không” → isn't. | – Ông ấy là chú của bạn à? – Không phải.
hỏi it → trả lời it. Câu trả lời Yes không viết tắt. | – Đó là con chó à? – Đúng vậy.
hỏi they → trả lời they; “không” → aren't. | – Họ có ở nhà không? – Không.
your mother = she. Câu trả lời Yes không viết tắt. | – Mẹ bạn là đầu bếp à? – Đúng vậy.
hỏi you → trả lời bằng I; “không” → I'm not. | – Bạn có đói không? – Không.
the box = it; “không” → isn't. | – Cái hộp có nặng không? – Không.
Lan and Hoa = they. Câu trả lời Yes không viết tắt. | – Lan và Hoa là bạn à? – Đúng vậy.
hỏi Am I …? → trả lời bằng you. | – Tôi đúng không? – Đúng.
your brother = he; “không” → isn't. | – Anh trai bạn có cao không? – Không.`},
{s:'Từ hỏi Wh-', lay:[1,2,3,4,5,6,12,14,15,16], t:'Câu hỏi có từ hỏi với to be', th:d.TH.D, items:pick(d.T[3], R(1, 20)), nhom:{1:'Câu 1–10: Điền từ hỏi What, Where, Who, How old, How, What colour.', 11:'Câu 11–20: Điền am / is / are.'}, giai:`
trả lời tên → hỏi What (gì). | – Tên bạn là gì? – Tên mình là Ben.
trả lời tuổi (six) → hỏi How old. | – Em gái bạn bao nhiêu tuổi? – Em ấy sáu tuổi.
trả lời nơi chốn (under the bed) → hỏi Where. | – Con mèo ở đâu? – Nó ở dưới gầm giường.
trả lời về người (my aunt) → hỏi Who. | – Cô ấy là ai? – Cô ấy là cô của mình.
trả lời I'm fine → hỏi thăm sức khoẻ dùng How. | – Bạn khoẻ không? – Mình khoẻ, cảm ơn.
trả lời màu (blue) → hỏi What colour. | – Bầu trời màu gì? – Màu xanh dương.
trả lời nơi chốn (at work) → hỏi Where. | – Bố mẹ bạn ở đâu? – Họ ở chỗ làm.
trả lời về người (my classmates) → hỏi Who. | – Họ là ai? – Họ là bạn cùng lớp của mình.
trả lời tuổi (seventy) → hỏi How old. | – Ông bạn bao nhiêu tuổi? – Ông bảy mươi tuổi.
trả lời đồ vật (a ruler) → hỏi What. | – Đây là cái gì? – Đó là cái thước kẻ.
1:my book | Quyển sách của tôi ở đâu?
you luôn đi với are. | Bạn bao nhiêu tuổi?
1:your favourite colour | Màu yêu thích của bạn là gì?
n:those girls | Những cô bé kia là ai?
1:your mother | Hôm nay mẹ bạn thế nào?
n:the children | Bọn trẻ ở đâu?
n:your shoes | Giày của bạn màu gì?
1:your English teacher | Giáo viên tiếng Anh của bạn là ai?
i | Tôi đang ở đâu?
n:their names | Tên của họ là gì?`},
{s:'Cách dùng', lay:[1,3,6,9,11,12,13,14,15,16], t:'Cách dùng to be', th:d.TH.E, items:pick(d.T[4], R(1, 20)).map(x => x.n < 11 ? x : {t:'mcq', q:x.q.replace(' → ___', ''), o:LOAI, k:+x.a[0] - 1}), nhom:{1:'Câu 1–10: Điền am / is / are.', 11:'Câu 11–20: To be trong câu dùng để nói về gì?'}, giai:`
nói về thời tiết dùng It → is. | Hôm nay trời mưa.
1:My uncle | Chú tôi là cảnh sát.
nói tuổi dùng to be: I → am (không dùng have). | Tôi tám tuổi.
n:The children | Bọn trẻ ở sân chơi.
1:Anna | Anna đến từ nước Anh.
n:The flowers | Những bông hoa đẹp.
nói về giờ dùng It → is. | Bây giờ là bảy giờ.
n:We | Chúng tôi rất hào hứng.
n:My grandparents | Ông bà tôi đến từ Đà Nẵng.
1:Mr Long | Thầy Long là giáo viên âm nhạc của chúng tôi.
a teacher (giáo viên) là nghề nghiệp. | Mẹ tôi là giáo viên.
sleepy (buồn ngủ) là tính từ chỉ cảm giác. | Tôi buồn ngủ.
twelve (mười hai) là số tuổi. | Cậu ấy mười hai tuổi.
in my bag (trong cặp) là nơi chốn. | Chìa khoá ở trong cặp của tôi.
be from + tên nước → quê quán. | Mina đến từ Hàn Quốc.
windy (có gió) nói về thời tiết, chủ ngữ It. | Trời có gió.
doctors (bác sĩ) là nghề nghiệp. | Họ là bác sĩ.
cold (lạnh) là tính từ chỉ tính chất của sữa. | Sữa lạnh.
near the river (gần dòng sông) là nơi chốn. | Trường chúng tôi ở gần dòng sông.
half past nine (chín giờ rưỡi) là giờ. | Bây giờ là chín giờ rưỡi.`},
{s:'Be hay V', lay:[1,2,3,4,8,11,12,13,14,16], t:'Phân biệt to be và động từ thường', th:d.TH.F, items:pick(d.T[5], R(1, 20)), nhom:{1:'Câu 1–10: Chọn từ đúng trong ngoặc và viết vào chỗ trống.', 11:'Câu 11–20: Câu thừa hoặc thiếu to be. Viết lại câu đúng.'}, giai:`
nói về sở thích → động từ thường likes. | Anh trai tôi thích bóng đá.
tall (cao) là tính từ → cần to be. | Anh trai tôi cao.
“có” một con chó → động từ thường have. | Tôi có một con chó.
nói tuổi dùng to be → am. | Tôi chín tuổi.
nói họ đang ở đâu → to be: are (câu 6 mới nói về hành động “chơi”). | Họ ở ngoài sân. | play
câu này nói về hành động “chơi” → play. | Họ chơi ở ngoài sân. | are
hot (nóng) là tính từ → cần to be. | Món súp nóng.
“có” mái tóc dài → động từ thường has. | Lan có mái tóc dài.
good friends là danh từ (là bạn tốt) → to be. | Chúng tôi là bạn tốt.
nói về sở thích → động từ thường like. | Chúng tôi thích âm nhạc.
happy là tính từ, thiếu to be → thêm is. | Cô ấy vui.
like là động từ thường → bỏ am. | Tôi thích mèo.
at school là nơi chốn, thiếu to be → thêm are. | Họ ở trường.
have là động từ thường → bỏ is; he → has. | Anh ấy có một chiếc xe đạp.
kind là tính từ, thiếu to be → thêm is. | Mẹ tôi rất tốt bụng.
go là động từ thường → bỏ are. | Chúng tôi đi học.
big là tính từ, thiếu to be → thêm is. | Căn phòng to.
love là động từ thường → bỏ am. | Tôi yêu bố.
nói tuổi cần to be → thêm is. | Tom mười tuổi.
nói thời tiết: It is + tính từ. | Hôm nay trời lạnh.`},
{s:'Sửa lỗi sai', lay:[1,2,5,6,7,8,9,10,18,20], t:'Lỗi hay sai', th:d.TH.G, items:pick(d.T[6], R(1, 20)), nhom:{1:'Mỗi câu có một lỗi sai. Viết lại cả câu cho đúng (câu hỏi – đáp thì chỉ cần viết câu trả lời).'}, giai:`
I đi với am. | Tôi là học sinh.
My dogs là số nhiều. | Những con chó của tôi nhỏ. | My dog is small.
She là số ít. | Cô ấy là cô của tôi.
Mai and I = we (hai người). | Mai và tôi học lớp 5C.
Nói tuổi dùng to be, không dùng have. | Tôi mười tuổi.
not đứng sau is. | Anh ấy không ở nhà.
Câu hỏi: to be đứng trước chủ ngữ. | Bạn đang ở đâu?
Trả lời “Yes” không viết tắt. | – Bạn có mệt không? – Có.
Câu thiếu to be. | Bố tôi là bác sĩ.
They là số nhiều. | Họ là anh chị em họ của bạn phải không?
Không có dạng “amn't”. | Tôi không buồn.
The cat là số ít. | Con mèo ở dưới ghế. | The cats are under the chair.
Câu hỏi: to be đứng trước chủ ngữ. | Cặp của bạn màu gì?
Trả lời “Yes” không viết tắt. | – Lan chín tuổi phải không? – Đúng vậy.
We là số nhiều. | Hôm nay chúng tôi vui.
He là số ít. | Ông ấy là nông dân.
Câu hỏi: to be đứng trước chủ ngữ. | Bạn bao nhiêu tuổi?
My books là số nhiều. | Sách của tôi không ở trên bàn học. | My book isn't on the desk.
Câu trả lời thiếu to be. | – Đó là con chim à? – Không phải.
Tom and his sister là hai người. | Tom và em gái đến từ nước Úc.`},
{s:'Viết câu', lay:[21,23,24,29,30,33,34,36,37,38], t:'Viết câu', items:[...pick(d.T[7], R(1, 10)), ...pick(d.T[8], R(1, 10)).map(x => x.n === 6 ? {t:'fill', q:'___ your teacher kind? – Yes, she is.', a:['Is']} : x), ...pick(d.T[10], R(1, 10)), ...pick(d.T[12], R(1, 10))],
 nhom:{1:'Câu 1–10: Chọn đáp án đúng.', 11:'Câu 11–20: Điền am / is / are. Câu có (not) thì viết dạng phủ định.', 21:'Câu 21–25: Sắp xếp từ thành câu.', 26:'Câu 26–30: Viết lại câu theo yêu cầu.', 31:'Câu 31–40: Dịch sang tiếng Anh.'}, giai:`
1:My name
n:We
nói tuổi dùng to be: I → am (không dùng have).
hỏi he, trả lời Yes → is.
hỏi tuổi: How old + to be + chủ ngữ?
n:My shoes
trả lời nơi chốn (in your bag) → hỏi Where.
n:Lan and Hoa
trả lời No với I → I'm not.
1:The weather
1:My grandma | Bà tôi bảy mươi tuổi.
Ben and I = we (hai người) → are. | Ben và tôi là bạn cùng lớp.
i | Hôm nay tôi không ở trường. | 'm not
n:The pencils | Những cây bút chì ở trong hộp.
1:It | Đó không phải là con mèo. Đó là con chó.
1:your teacher | Cô giáo của bạn có tốt bụng không? – Có.
n:my socks | Tất của tôi ở đâu?
1:My house | Nhà tôi ở gần công viên.
n:They | Họ không đến từ Hà Nội.
n:your grandparents | Ông bà bạn có khoẻ không?
chủ ngữ My name + is + tên. | Tên tôi là Minh.
We + are + not + tính từ. | Chúng tôi không mệt.
từ hỏi + is + chủ ngữ? | Trường của bạn ở đâu?
My brother + is + very + tính từ. | Anh trai tôi rất cao.
How old + are + you? | Bạn bao nhiêu tuổi?
thêm not sau is. | Cô ấy không phải là giáo viên.
đưa are lên đầu câu. | Họ có ở trong vườn không?
My cousin là số ít → is. | Anh họ tôi tám tuổi. | My cousin is eight years old.
red là màu → hỏi What colour; my đổi thành your. | Cặp của bạn màu gì? | What colour is my bag?
in the park là nơi chốn → hỏi Where. | Bọn trẻ ở đâu?
i | Tôi là học sinh lớp 3. | I am a Class 3 pupil. ; I am in Class 3.
1:My father | Bố tôi là bác sĩ.
n:They | Họ không phải là anh em.
You → Are đứng đầu câu hỏi; tired là tính từ. | Bạn có mệt không?
1:My dog | Con chó của tôi rất nhỏ.
nói tuổi dùng to be; my younger sister → is. | Em gái tôi năm tuổi. | My younger sister is five.
Where + is + your school bag? | Cặp sách của bạn ở đâu? | Where is your bag?
nói thời tiết: It is + tính từ. | Hôm nay trời nắng. | Today it is sunny. ; It is a sunny day today.
be from = đến từ; We → are. | Chúng tôi đến từ Việt Nam. | We come from Viet Nam.
1:My English teacher | Cô giáo tiếng Anh của tôi rất tốt bụng.`},
{s:'Kiểm tra', lay:[1,2,3,4,10,12,19,20,23,24,25,26,27,28,37,41,44,46], t:'Kiểm tra cuối chuyên đề', items:[...pick(d.TEST, R(1, 28)), ...pick(d.T[16], R(29, 36)), ...pick(d.T[17], [39, 37, 38, 40, 41, 42]), ...pick(d.T[19], R(47, 50))],
 nhom:{1:'Câu 1–18: Chọn đáp án đúng.', 19:'Câu 19–22: Chọn từ gạch chân bị sai, cần sửa.', 23:'Câu 23–28: Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.', 29:'Câu 29–36: Điền dạng đúng của to be trong ngoặc.', 37:'Câu 37–42: Sắp xếp / viết lại câu theo yêu cầu.', 43:'Câu 43–46: Dịch sang tiếng Anh.'},
 doan:{23:'Hello! My name (23) ___ Sophie. I (24) ___ from London. I (25) ___ ten years old. My father is a pilot (phi công) and my mother (26) ___ a nurse. My brother Jack is six. He (27) ___ tall, but he is very funny. We have a dog. His name is Max. Max (28) ___ big and brown.'}, giai:`
i | Xin chào! Tớ là Mai.
n:Nam and his sister | Nam và em gái ở trong vườn.
your teacher là một người → Is; kind là tính từ nên không dùng Do. | Cô giáo của bạn có tốt bụng không? – Có.
câu sau nói “rất nhẹ” → cặp KHÔNG nặng → isn't. | Cặp của tôi không nặng. Nó rất nhẹ.
1:My brother | Anh trai tôi là học sinh.
you luôn đi với are. | Bạn đến từ Hà Nội phải không?
Mai and I = we (hai người) → are. | Mai và tôi là bạn tốt.
i | Bây giờ tôi không đói.
trả lời tên → hỏi What (gì). | – Tên bạn là gì? – Tên mình là Hoa.
trả lời No → phủ định; he → isn't. | – Bố bạn là bác sĩ à? – Không phải.
n:your grandparents | Ông bà bạn bao nhiêu tuổi?
trả lời về người (my uncle) → hỏi Who. | – Người đàn ông kia là ai? – Đó là chú tôi.
n:The pens | Những cây bút ở trong hộp bút của tôi.
trả lời Yes không viết tắt → Yes, I am. | – Bạn chín tuổi phải không? – Đúng vậy.
1:My cat | Con mèo của tôi màu đen trắng.
nói tuổi dùng to be: I → am (không dùng have). | Tôi mười tuổi.
trả lời nơi chốn (under the bed) → hỏi Where. | – Giày của tôi đâu? – Chúng ở dưới gầm giường.
nói thời tiết: It → is. | Hôm nay trời nắng. Chúng ta đi công viên đi.
sửa are → is (My sister là số ít). | Chị tôi là ca sĩ.
sửa Is → Are (Lan and Mai là hai người). | Lan và Mai có ở trong vườn không?
sửa is → are (they là số nhiều). | Ông bà tôi rất tốt bụng và họ vui tính.
sửa thành “is your brother”: câu hỏi thì to be đứng trước chủ ngữ. | Bây giờ em trai bạn bao nhiêu tuổi?
1:My name | Tên tớ là Sophie.
i | Tớ đến từ London.
nói tuổi dùng to be: I → am. | Tớ mười tuổi.
1:my mother | Mẹ tớ là y tá.
sau đó có “but” (nhưng) → Jack KHÔNG cao; he → isn't. | Em ấy không cao nhưng rất vui tính.
1:Max | Max to và có màu nâu.
1:My aunt | Cô tôi là đầu bếp.
you luôn đi với are. | – Bạn sẵn sàng chưa? – Rồi.
n:The children | Bọn trẻ không ở trong lớp học.
i | Tôi đến từ Cần Thơ.
1:your school | Trường của bạn ở đâu?
n:My friends | Các bạn của tôi rất tốt.
1:It | Hôm nay trời không lạnh.
1:your brother | Anh trai bạn bao nhiêu tuổi?
Where + are + you + from? | Bạn đến từ đâu?
thêm not sau is. | Ông ấy không phải là nông dân.
đưa are lên đầu câu. | Họ có ở sở thú không?
we → are. | Chúng tôi vui.
yellow là màu → hỏi What colour; my đổi thành your. | Con diều của bạn màu gì? | What colour is my kite?
eight years old là tuổi → hỏi How old. | Lan bao nhiêu tuổi?
i | Tôi là học sinh.
your mother là số ít → Is đứng đầu câu. | Mẹ của bạn có phải là giáo viên không?
My cats là số nhiều → aren't. | Những con mèo của tôi không ở trong nhà.
How old + is + chủ ngữ số ít? | Em gái của bạn bao nhiêu tuổi?`}
]};

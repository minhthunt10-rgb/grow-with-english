/* Khối 10 · Ngữ pháp Unit 6 – Bị động với động từ khuyết thiếu: 100 câu lấy từ sách Chuyên đề 6 (khoi10-cd06). */
module.exports = {src:'khoi10-cd06.src.html', out:'ngu-phap-u6-lop10', menu:'khoi-10', nhan:'Ngữ pháp Unit 6 lớp 10', dong:'Khối 10 · Unit 6 – Gender Equality', lop:'10A1',
name:'Bị động với động từ khuyết thiếu', unit:'Ngu phap Unit 6 - Lop 10',
parts:(d, pick) => [
{s:'Cấu trúc', t:'Cấu trúc modal + be + V3', th:d.TH.A, items:pick(d.T[0], [1,2,3,4,5,6,8,11,12,13,14,15,16,19]), nhom:{1:'Chia động từ trong ngoặc ở dạng bị động (be + V3).', 8:'Viết câu bị động hoàn chỉnh với từ gợi ý.'}, giai:`
sau should là be + V3: give → given. | Phụ nữ nên được trao cơ hội bình đẳng trong công việc.
sau must là be + V3: share → shared. | Việc nhà phải được chia sẻ giữa vợ và chồng.
sau can là be + V3: train → trained. | Các bạn nữ có thể được đào tạo để trở thành phi công.
sau must là be + V3: solve → solved. | Vấn đề bạo lực gia đình phải được giải quyết nhanh chóng.
sau should là be + V3: teach → taught (bất quy tắc). | Bình đẳng giới nên được dạy ở trường.
sau may là be + V3: do → done. | Công việc này có thể được cả nam và nữ làm.
sau will là be + V3; “by a female surgeon” cho biết ai thực hiện. | Ca phẫu thuật sẽ do một nữ bác sĩ phẫu thuật thực hiện.
nam và nữ được trả lương → should be + paid. | Nam và nữ nên được trả lương như nhau.
vấn đề được giải quyết → can be + solved. | Vấn đề này có thể được giải quyết dễ dàng. | This problem can be easily solved.
các bạn nữ được cho phép → must be + allowed (to V). | Các bạn nữ phải được phép đến trường.
công việc được làm → could be + done. | Công việc đó có thể do một phụ nữ làm.
bài kiểm tra được đưa ra → will be + given. | Tất cả ứng viên sẽ được kiểm tra thể lực.
quy định được tuân theo → should be + followed. | Mọi người nên tuân theo các quy định.
bệnh nhân được đưa đi → must be + taken. | Bệnh nhân phải được đưa đến bệnh viện.`},
{s:'Phủ định', t:'Câu phủ định và câu hỏi', th:d.TH.B, items:pick(d.T[1], [1,2,3,4,5,8,9,11,12,13,14,15,16,20]), nhom:{1:'Viết lại thành câu phủ định.', 8:'Đổi thành câu hỏi Yes / No.'}, giai:`
thêm not sau should: shouldn't + be + V3. | Việc nhà không nên chỉ do phụ nữ làm.
phủ định của can là can't / cannot + be + V3. | Không thể chia công việc thành “việc của đàn ông” và “việc của phụ nữ”.
mustn't + be + V3: không được phép. | Trẻ em không được bị trừng phạt bằng bạo lực.
phủ định của will là won't + be + V3. | Quyết định này sẽ không bị thay đổi.
thêm not sau should: shouldn't + be + V3. | Các bạn nữ không nên bị giữ ở nhà.
thêm not sau should: shouldn't + be + V3. | Vấn đề này không nên bị bỏ qua.
phủ định của will là won't + be + V3. | Tên của các nạn nhân sẽ không được đưa lên ti vi.
chỉ đảo Can lên đầu, be trained giữ sau chủ ngữ. | Phụ nữ có thể được đào tạo làm phi công không?
chỉ đảo Will lên đầu, be finished giữ sau chủ ngữ. | Dự án sẽ sớm được hoàn thành chứ?
chỉ đảo Should lên đầu, be done giữ sau chủ ngữ. | Công việc này có nên do đàn ông làm không?
chỉ đảo Can lên đầu, be taught giữ sau chủ ngữ. | Các bạn nam có thể được dạy nấu ăn không?
chỉ đảo Must lên đầu, be held giữ sau chủ ngữ. | Cuộc họp có phải được tổ chức hôm nay không?
chỉ đảo Will lên đầu, be passed giữ sau chủ ngữ. | Luật mới có được thông qua trong năm nay không?
chỉ đảo Will lên đầu, be chosen giữ sau chủ ngữ. | Một phụ nữ sẽ được chọn làm quản lý mới chứ?`},
{s:'Đổi câu', t:'Chuyển chủ động sang bị động', th:d.TH.C, items:pick(d.T[2], [1,2,3,4,5,7,9,11,13,14,15,16,17,18]), nhom:{1:'Chuyển sang câu bị động (câu khẳng định). Bỏ “by …” khi chủ ngữ là we, you, they, people.', 8:'Chuyển sang câu bị động (câu phủ định và câu hỏi). Bỏ “by …” khi chủ ngữ là we, you, they, people.'}, giai:`
should give → should be given; chủ ngữ we nên bỏ by us. | Các bạn nữ nên được trao nhiều cơ hội hơn. | More chances should be given to girls.
must teach → must be taught; giữ người làm: by their parents. | Trẻ em phải được bố mẹ dạy về sự bình đẳng. | Children must be taught about equality by parents; Children must be taught by their parents about equality; Children must be taught by parents about equality
can do → can be done; giữ người làm: by women. | Công việc này có thể được phụ nữ làm tốt. | This job can be done by women well; This job can be well done by women
will hire → will be hired; giữ người làm: by the company. | Nhiều nữ kỹ sư hơn sẽ được công ty tuyển dụng.
should respect → should be respected; chủ ngữ people nên bỏ by people. | Các nữ lãnh đạo nên được tôn trọng.
should share → should be shared; giữ người làm: by both parents. | Việc nhà nên được cả bố và mẹ chia sẻ.
can perform → can be performed; giữ người làm: by a skilful surgeon. | Ca mổ này có thể do một bác sĩ phẫu thuật lành nghề thực hiện.
shouldn't treat → shouldn't be treated; chủ ngữ they nên bỏ by them. | Các bạn nữ không nên bị đối xử khác biệt.
mustn't use → mustn't be used; chủ ngữ you nên bỏ by you. | Không được dùng chiếc dù này.
won't forget → won't be forgotten; chủ ngữ people nên bỏ by people. | Những thành tựu của bà sẽ không bị lãng quên.
Can + tân ngữ cũ + be flown + by women? (fly → flown). | Máy bay chiến đấu có thể do phụ nữ lái không?
Should + tân ngữ cũ + be done + by men? | Việc nấu ăn có nên do đàn ông làm không?
Will + tân ngữ cũ + be chosen? Chủ ngữ they nên bỏ by them. | Một phụ nữ sẽ được chọn làm đội trưởng chứ?
Must + tân ngữ cũ + be finished? Chủ ngữ we nên bỏ by us. | Bản báo cáo có phải được hoàn thành hôm nay không?`},
{s:'have to…', t:'Bị động với have to, ought to, be going to', th:d.TH.D, items:pick(d.T[3], [1,2,3,4,8,10,11,12,13,14,16,17]), nhom:{1:'Chia động từ trong ngoặc ở dạng bị động (be + V3).', 7:'Chuyển sang câu bị động. Bỏ “by …” khi chủ ngữ là we, you, they, people.'}, giai:`
have to + be + V3: pay → paid. | Tất cả người lao động phải được trả lương công bằng.
ought to + be + V3: discuss → discussed. | Vấn đề này nên được thảo luận trong lớp.
be going to + be + V3: introduce → introduced. | Các quy định mới sắp được đưa ra vào tháng sau.
has to + be + V3: send → sent. | Bản báo cáo phải được gửi trước thứ Sáu.
have to + be + V3: check → checked. | Người nhảy dù phải được kiểm tra trước khi nhảy.
has to + be + V3: test → tested. | Thị lực của phi công phải được kiểm tra hằng năm.
The victims là số nhiều → have to be protected. | Các nạn nhân phải được bảo vệ.
ought to give → ought to be given (không bỏ to). | Phụ nữ nên được trao nhiều cơ hội hơn. | More chances ought to be given to women.
A talk là số ít → is going to be held; giữ by the school. | Một buổi nói chuyện về bình đẳng giới sắp được trường tổ chức.
A helmet là số ít → đổi have to thành has to be worn. | Phải đội mũ bảo hiểm.
A new hospital là số ít → đổi are thành is going to be built. | Một bệnh viện mới sắp được xây.
Men and women là số nhiều → đổi has to thành have to be paid. | Nam và nữ phải được công ty trả lương ngang nhau. | Men and women have to be paid by the company equally; Men and women have to be equally paid by the company`},
{s:'Phân biệt', t:'Phân biệt chủ động và bị động', th:d.TH.E, items:pick(d.T[4], [1,2,3,4,6,7,9,11,12,13,14,16]), nhom:{1:'Chọn cụm đúng trong ngoặc rồi gõ vào chỗ trống.', 8:'Chia động từ trong ngoặc ở dạng chủ động hoặc bị động.'}, giai:`
phụ nữ tự làm công việc → chủ động. | Phụ nữ có thể làm bất kỳ công việc nào họ thích.
công việc được làm, có by anyone → bị động. | Công việc này ai cũng có thể làm.
các bạn nữ được khuyến khích → bị động. | Các bạn nữ nên được khuyến khích học khoa học.
thầy cô là người khuyến khích → chủ động. | Thầy cô nên khuyến khích các bạn nữ học khoa học.
bệnh nhân được mổ (operate on sb) → bị động. | Bệnh nhân phải được mổ hôm nay.
bác sĩ phẫu thuật là người mổ → chủ động. | Bác sĩ phẫu thuật phải mổ cho bệnh nhân hôm nay.
việc nhà được chia sẻ → bị động. | Việc nhà nên được chia sẻ đều nhau.
nam và nữ được trả lương → bị động. | Cả nam và nữ nên được trả lương như nhau.
become (trở thành) là việc chủ ngữ tự làm, không có dạng bị động. | Các bạn nữ có thể trở thành phi công.
sự thật được nói ra → bị động: tell → told. | Sự thật phải được nói ra.
mọi người được đối xử → bị động. | Mọi người nên được đối xử bình đẳng.
câu hỏi được trả lời → bị động. | Câu hỏi này không dễ trả lời.`},
{s:'Sửa lỗi', t:'Tìm và sửa lỗi sai', th:d.TH.F, items:pick(d.T[5], [1,2,3,6,8,9,11,13,15,20]), nhom:{1:'Mỗi câu có một lỗi sai. Viết lại cả câu cho đúng.'}, giai:`
Thiếu be sau should. | Phụ nữ nên được trả lương như nam giới.
Sau be phải là V3. | Công việc này có thể do một phụ nữ làm.
Sau must không có to. | Các bạn nữ phải được phép đi học.
Câu hỏi chỉ đảo modal, be đứng sau chủ ngữ. | Công việc này có nên do đàn ông làm không?
Luôn dùng ought to, không bỏ to. | Việc nhà nên được chia sẻ.
The children là số nhiều → have to. | Trẻ em phải được bảo vệ.
Sau going to là be + V3. | Dự án sắp được hoàn thành.
Sau must là be nguyên mẫu. | Bệnh nhân phải được đưa đến bệnh viện.
Sau by dùng tân ngữ: them. | Bản báo cáo nên do họ gửi.
Thiếu be sau may. | Một nữ phi công có thể được chọn làm đội trưởng.`},
{s:'Kiểm tra', t:'Kiểm tra tổng hợp', items:[...pick(d.TEST, [2,5,6,7,8,9,11,12,15,17, 19,20,21,22, 23,24,25,26,27,28]), ...pick(d.T[18], [47,48,50]), ...pick(d.T[14], [1])],
nhom:{1:'Chọn đáp án đúng A, B, C hoặc D.', 11:'Chọn phần gạch chân cần sửa.', 15:'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.', 21:'Dịch sang tiếng Anh.'},
doan:{15:'Gender equality is important for everyone. Boys and girls (15) ___ equally at home and at school. Housework (16) ___ by all family members. Girls (17) ___ to study science and technology. Women (18) ___ the same salary as men for the same job. Domestic violence (19) ___ by the whole community. I believe that a fairer world (20) ___ if we all work together.'}, giai:`
công việc được làm → can + be done. | Công việc này ai cũng có thể làm.
quy định được tuân theo → have to + be followed. | Các quy định mới phải được mọi người lao động tuân theo.
các bạn nữ được khuyến khích → should be + V3 (encouraged). | Các bạn nữ nên được khuyến khích học khoa học.
cuộc họp được tổ chức → will be + held (V3 của hold). | Cuộc họp sẽ được tổ chức vào tuần sau.
phụ nữ tự làm → chủ động: can + do. | Phụ nữ có thể làm bất kỳ công việc nào họ muốn.
phủ định: shouldn't + be + V3. | Vấn đề này không nên bị bỏ qua.
ought phải có to; nạn nhân được bảo vệ → to be protected. | Nạn nhân của bạo lực nên được bảo vệ.
trường được xây → be going to + be built. | Một trường mẫu giáo mới sắp được xây ở làng chúng tôi.
có by the members → bị động: may + be chosen. | Trưởng nhóm của chúng tôi có thể được các thành viên chọn vào tháng sau.
bà ấy tự xử lý tình huống → chủ động: can + handle. | Mẹ tôi là cảnh sát. Mẹ có thể bình tĩnh xử lý các tình huống nguy hiểm.
sửa paid → be paid (thiếu be sau should). | Phụ nữ nên được trả lương như nam giới.
sửa must to → must (sau must không có to). | Mọi người phải tuân theo các quy định.
sửa share → shared (sau be là V3). | Việc nhà nên được chia sẻ đều nhau.
sửa train → trained (sau be là V3). | Các bạn nữ có thể được đào tạo làm phi công.
nam và nữ được đối xử → should be + treated. | Nam và nữ nên được đối xử bình đẳng ở nhà và ở trường.
việc nhà được chia sẻ → ought to + be shared. | Việc nhà nên được mọi thành viên trong gia đình chia sẻ.
các bạn nữ được khuyến khích → should be + encouraged. | Các bạn nữ nên được khuyến khích học khoa học và công nghệ.
phụ nữ được trả lương → must be + paid. | Phụ nữ phải được trả lương ngang nam giới khi làm cùng một công việc.
có by the whole community → must be + fought (V3 của fight). | Bạo lực gia đình phải được cả cộng đồng chung tay chống lại.
thế giới được xây dựng → can be + built. | Tôi tin một thế giới công bằng hơn có thể được xây dựng nếu tất cả chúng ta cùng chung sức.
nên được trao → should be given. | | Women should be given more chances; Women ought to be given more opportunities; Women ought to be given more chances; More opportunities should be given to women; More chances should be given to women
phải được chia sẻ → must be shared. | | The housework must be shared; Housework has to be shared; The housework has to be shared; Household chores must be shared; Household chores have to be shared
nên được dạy → should be taught. | | Kids should be taught about gender equality; Children ought to be taught about gender equality; Children should be taught gender equality
nên được đối xử → should be treated. | | Everybody should be treated equally; Everyone ought to be treated equally; Everybody ought to be treated equally; People should be treated equally; All people should be treated equally`}
]};

/* Khối 10 · Ngữ pháp Unit 7 – So sánh hơn, so sánh nhất: ĐỦ 265 câu của sách Chuyên đề 7 (khoi10-cd07).
   Câu dịch Anh → Việt đổi thành chọn bản dịch đúng; Bài 7 (viết về em) chấm theo cấu trúc (re). */
const R = (a, b) => Array.from({length:b - a + 1}, (_, i) => a + i);
const F = (q, a) => ({t:'fill', q, a:[a]});
/* thay đáp án mẫu của một số câu */
const set = (items, o) => items.map((it, i) => o[i + 1] ? {...it, a:o[i + 1]} : it);
/* thêm much / far / a lot: chấp nhận cả ba */
const nhan = items => items.map(it => ({...it, a:[it.a[0], ...['much', 'far', 'a lot'].map(w => it.a[0].replace(/\b(much|far)\b/, w)).filter(s => s !== it.a[0])]}));
/* dịch sang tiếng Việt → chọn bản dịch đúng (mỗi dòng 3 phương án sai) */
const VN = (items, sai) => { const L = sai.trim().split('\n'); if(L.length !== items.length) throw Error('VN lệch: ' + L.length + '/' + items.length); return items.map((it, i) => { const o = L[i].split('~').map(s => s.trim()), k = [1, 3, 0, 2, 2, 0, 3, 1][i % 8]; if(o.length !== 3) throw Error('VN thiếu: ' + L[i]); o.splice(k, 0, it.a[0]); return {t:'mcq', q:it.q, o, k}; }); };
const HON = '(?!more (?!clever)\\w+er\\b)(?!clever than|gooder|badder)(?:(?:much|far|a lot|a bit|a little|slightly) )?(?!more (?!clever)\\w+er\\b)(?:(?:more|less) \\w+|\\w+er|worse)';
const RE = ['^my hometown is ' + HON + '( \\w+){0,3} than \\w+', '^the best thing about my school is \\w+', '^i am ' + HON + '( \\w+){0,3} than my best friend( is)?$', '^.+ (is|are) not (as|so) (?!(?!clever)\\w+er as|more )\\w+( \\w+)? as \\w+', '^.+ is one of the (?!most \\w+est\\b)(most \\w+|\\w+est|worst) (\\w+ )*\\w+s( \\w+)* in viet nam$'];
module.exports = {src:'khoi10-cd07.src.html', out:'ngu-phap-u7-lop10', menu:'khoi-10', nhan:'Ngữ pháp Unit 7 lớp 10', dong:'Khối 10 · Unit 7 – Viet Nam and International Organisations', lop:'10A1',
name:'So sánh hơn và so sánh nhất của tính từ', unit:'Ngu phap Unit 7 - Lop 10',
parts:(d, pick) => [
{s:'Hơn: ngắn', t:'So sánh hơn với tính từ ngắn', th:d.TH.A, items:pick(d.T[0], R(1, 20)), nhom:{1:'Viết dạng so sánh hơn của tính từ trong ngoặc.', 11:'Viết câu so sánh hơn với từ gợi ý.'}, giai:`
strong là tính từ ngắn → thêm -er. | Nền kinh tế Việt Nam bây giờ mạnh hơn những năm 1990.
big: 1 nguyên âm + 1 phụ âm → gấp đôi g, thêm -er. | Hà Nội lớn hơn Huế.
busy tận cùng -y → đổi y thành i, thêm -er. | Cuộc sống ở thành phố bận rộn hơn ở làng quê.
easy tận cùng -y → đổi y thành i, thêm -er. | Bài kiểm tra này dễ hơn bài trước.
long là tính từ ngắn → thêm -er. | Cây cầu mới dài hơn cây cầu cũ.
narrow tận cùng -ow → thêm -er. | Đường phố ở đây hẹp hơn đường phố ở Thành phố Hồ Chí Minh. | more narrow
hot: 1 nguyên âm + 1 phụ âm → gấp đôi t, thêm -er. | Hôm nay nóng hơn hôm qua.
large tận cùng -e → chỉ thêm -r. | Trường chúng tôi lớn hơn trường của họ.
safe tận cùng -e → chỉ thêm -r. | Trẻ em bây giờ an toàn hơn vì đã được tiêm vắc-xin.
close tận cùng -e → chỉ thêm -r. | Quan hệ giữa hai nước gần gũi hơn trước.
rich → richer than. | Việt Nam bây giờ giàu hơn năm 1986. | Now Viet Nam is richer than it was in 1986; Viet Nam is now richer than it was in 1986
big → bigger than; last year's = last year's trade fair. | Hội chợ thương mại năm nay lớn hơn năm ngoái. | This year's trade fair is bigger than last year's trade fair
wide tận cùng -e → wider than. | Con đường mới rộng hơn con đường cũ.
high → higher than; prices là số nhiều → are. | Giá cả cao hơn năm ngoái. | Prices are higher than last year's
quiet thường thêm -er → quieter than. | Làng tôi yên tĩnh hơn trung tâm thị trấn. | My village is more quiet than the town centre
clever tận cùng -er → cleverer than. | Lan thông minh hơn anh trai mình. | Lan is more clever than her brother
cold → colder than. | Vào mùa đông, miền Bắc lạnh hơn miền Nam. | In winter, the north is colder than the south; The north is colder in winter than the south
competitive có 4 âm tiết → dùng more, không thêm -er. | Thị trường cạnh tranh hơn mười năm trước. | The market is more competitive than it was ten years ago
nice tận cùng -e → nicer than. | Thời tiết hôm nay đẹp hơn hôm qua. | The weather today is nicer than yesterday's; The weather today is nicer than it was yesterday
heavy tận cùng -y → heavier than. | Cặp của tôi nặng hơn cặp của bạn. | My bag is heavier than your bag`},
{s:'Hơn: dài', t:'So sánh hơn với tính từ dài, nhấn mạnh với much / far', th:d.TH.B, items:[...pick(d.T[1], R(1, 10)), ...nhan(pick(d.T[1], R(11, 20)))], nhom:{1:'Viết dạng so sánh hơn của tính từ trong ngoặc.', 11:'Thêm much hoặc far và viết lại câu.'}, giai:`
important là tính từ dài → more + adj. | Tiếng Anh quan trọng hơn bao giờ hết.
competitive là tính từ dài → more + adj. | Thị trường cạnh tranh hơn trước.
expensive là tính từ dài → more + adj. | Chăm sóc sức khỏe ở các thành phố lớn đắt đỏ hơn.
essential là tính từ dài → more + adj. | Nước sạch thiết yếu hơn bất cứ thứ gì khác.
popular là tính từ dài → more + adj. | Sản phẩm của chúng ta được ưa chuộng ở nước ngoài hơn trước đây.
stable có 2 âm tiết, không tận cùng -y → more + adj. | Tình hình kinh tế bây giờ ổn định hơn. | stabler
useful có 2 âm tiết, không tận cùng -y → more + adj. | Hợp tác khu vực hữu ích hơn làm việc một mình.
necessary có 4 âm tiết → more + adj (dù tận cùng -y). | Kỹ năng kỹ thuật cần thiết hơn bao giờ hết.
reliable là tính từ dài → more + adj. | Chất lượng hàng hóa của chúng ta đáng tin cậy hơn trước.
kém hơn: less + adj + than. | Kế hoạch này ít tốn kém hơn kế hoạch kia.
đặt much / far ngay trước easier. | Cuộc sống bây giờ dễ dàng hơn nhiều so với trước đây.
đặt much / far ngay trước bigger. | Bệnh viện mới lớn hơn nhiều so với bệnh viện cũ.
đặt much / far ngay trước stronger. | Nền kinh tế Việt Nam mạnh hơn trước nhiều.
đặt much / far trước more serious. | Vấn đề này nghiêm trọng hơn nhiều so với chúng ta nghĩ.
đặt much / far ngay trước lower. | Tỷ lệ nghèo đói thấp hơn nhiều so với 20 năm trước.
đặt much / far trước more convenient. | Mua sắm trực tuyến tiện hơn nhiều so với đi đến cửa hàng.
đặt much / far trước more effective. | Vắc-xin mới hiệu quả hơn nhiều so với vắc-xin cũ.
đặt much / far ngay trước better. | Đội chúng tôi giỏi hơn năm ngoái nhiều.
đặt much / far ngay trước cleaner. | Đường phố sạch hơn trước nhiều.
đặt much / far ngay trước lower. | Giá cả ở đây thấp hơn nhiều so với ở Hà Nội.`},
{s:'Nhất', t:'So sánh nhất', th:d.TH.C, items:pick(d.T[2], R(1, 20)), nhom:{1:'Viết dạng so sánh nhất của tính từ trong ngoặc (nhớ có the).', 11:'Viết câu so sánh nhất với từ gợi ý.'}, giai:`
large tận cùng -e → the largest. | Liên Hợp Quốc là tổ chức quốc tế lớn nhất thế giới.
important là tính từ dài → the most important. | Đây là cuộc họp quan trọng nhất trong năm.
high là tính từ ngắn → the highest. | Fansipan là ngọn núi cao nhất Việt Nam.
easy tận cùng -y → the easiest. | Đó là bài kiểm tra dễ nhất học kỳ này.
serious là tính từ dài → the most serious. | Nghèo đói là vấn đề nghiêm trọng nhất ở vùng này.
one of + the most essential + danh từ số nhiều (foods). | Gạo là một trong những thực phẩm thiết yếu nhất ở châu Á.
long là tính từ ngắn → the longest. | Sông Mê Kông là con sông dài nhất Đông Nam Á.
one of + the most difficult + danh từ số nhiều (jobs). | Gìn giữ hòa bình là một trong những công việc khó khăn nhất.
busy tận cùng -y → the busiest. | Đây là con phố nhộn nhịp nhất thị trấn.
happy tận cùng -y → the happiest. | Đó là ngày hạnh phúc nhất đời tôi.
big → the biggest; in + nơi chốn. | Thành phố Hồ Chí Minh là thành phố lớn nhất Việt Nam.
exciting là tính từ dài → the most exciting. | Đây là ngày thú vị nhất đời tôi. | This is the most exciting day in my life
fast-growing → the fastest-growing; sau one of dùng số nhiều economies. | Việt Nam là một trong những nền kinh tế phát triển nhanh nhất châu Á.
one of + the most useful + organisations (số nhiều). | WHO là một trong những tổ chức hữu ích nhất đối với các nước nghèo. | The WHO is one of the most useful organizations for poor countries
clever → the cleverest; in + nhóm (our class). | Mai là học sinh thông minh nhất lớp chúng tôi. | Mai is the most clever student in our class
successful là tính từ dài → the most successful. | Đây là dự án thành công nhất trong năm.
hot gấp đôi t → the hottest; of + thời gian. | Tháng Bảy là tháng nóng nhất trong năm.
experienced là tính từ dài → the most experienced. | Cô ấy là chuyên gia giàu kinh nghiệm nhất trong nhóm.
modern có 2 âm tiết, không tận cùng -y → the most modern. | Đây là nhà máy hiện đại nhất trong khu vực.
cheap là tính từ ngắn → the cheapest. | Đó là khách sạn rẻ nhất thành phố.`},
{s:'Đặc biệt', t:'Tính từ bất quy tắc', th:d.TH.D, items:set(pick(d.T[3], R(1, 20)), {12:['This is the worst film I have ever seen.', 'This is the worst film.', 'This film is the worst.', 'This film is the worst I have ever seen.', 'This is the worst film of all.']}), nhom:{1:'Viết dạng đúng của tính từ trong ngoặc.', 11:'Viết lại câu, dùng tính từ bất quy tắc (better, worse, more, less, the best…).'}, giai:`
good → better; có than nên dùng so sánh hơn. | Đội chúng tôi năm nay giỏi hơn năm ngoái.
bad → the worst; in ten years → so sánh nhất. | Đó là trận lũ tồi tệ nhất trong mười năm.
far → farther / further; có than. | Nhà tôi xa trường hơn nhà bạn. | further
many → more; có than. | Việt Nam bây giờ có nhiều đối tác thương mại hơn trước.
little → less (money không đếm được). | Các gia đình nghèo có ít tiền hơn cho việc học.
good → the best: cách tốt nhất. | Đây là cách tốt nhất để quảng bá sản phẩm của chúng ta.
further information = thông tin thêm (không dùng farther). | Để biết thêm thông tin, vui lòng truy cập trang web của chúng tôi.
get + so sánh hơn: ngày càng tệ hơn → worse. | Tình hình đang trở nên tệ hơn.
much → the most: nhiều nhất trong các nước. | Nước nào nhận được nhiều sự giúp đỡ nhất từ Liên Hợp Quốc?
little → the least; of all the team members → so sánh nhất. | Anh ấy làm ít việc nhất trong tất cả thành viên của nhóm.
good → better than; last year's = last year's result. | Kết quả năm nay tốt hơn năm ngoái. | This year's result is better than last year's result; This year's result is better than last year; The result this year is better than last year; The result this year is better than last year's
không phim nào tệ bằng → phim này tệ nhất: the worst. | Đây là bộ phim tệ nhất tôi từng xem.
5 km > 2 km → farther from … than from …. | Trường xa nhà Nam hơn nhà tôi. | Nam's house is farther from the school than mine; Nam's house is farther from school than mine; Nam's house is farther from the school than my house; The school is farther from Nam's house than mine; The school is farther from Nam's house than from my house; The school is farther from Nam's house than my house
không ai giỏi bằng Hoa → Hoa giỏi nhất: the best. | Hoa là học sinh giỏi nhất lớp. | Hoa is the best in the class; Hoa is the best student in class
bad → worse than. | Giao thông tuần này tệ hơn tuần trước. | The traffic this week is worse than last week's; This week's traffic is worse than last week's; This week's traffic is worse than last week's traffic; The traffic is worse this week than last week; This week the traffic is worse than last week; The traffic is worse than last week; The traffic this week is worse than it was last week
many → more: 15 nhiều hơn 10. | Mai có nhiều sách hơn Lan. | Mai has more books than Lan does; Lan has fewer books than Mai
little → less; money không đếm được. | Nam tiêu ít tiền hơn chị gái mình. | Nam spends less than his sister; Nam spends less money than his sister does; Nam's sister spends more money than him; Nam's sister spends more money than Nam; Nam's sister spends more money than he does; His sister spends more money than Nam; His sister spends more money than him; His sister spends more money than he does
quán này ngon nhất = không quán nào có đồ ăn ngon hơn: better than. | Không nhà hàng nào trong thị trấn có đồ ăn ngon hơn nhà hàng này. | No restaurant in town has better food than this restaurant; No restaurant in town has better food than this; No restaurant has better food than this one; No restaurant has better food than this one in town; No restaurant in town has as good food as this one; No restaurant in the town has better food than this one
far → the farthest / furthest + danh từ. | Cà Mau là thành phố xa Hà Nội nhất. | Ca Mau is the farthest from Ha Noi; Ca Mau is the farthest city from Ha Noi of all; Ca Mau is the farthest from Ha Noi of all the cities; Ca Mau is farther from Ha Noi than all the other cities; Ca Mau is farther from Ha Noi than any other city
hôm nay không đẹp bằng hôm qua → hôm qua đẹp hơn: better than. | Thời tiết hôm qua đẹp hơn hôm nay. | Yesterday's weather was better than today's; The weather yesterday was better than today's; The weather was better yesterday than today; The weather yesterday was better than it is today; The weather yesterday was better than the weather today; The weather today is worse than yesterday; The weather today is worse than yesterday's; Yesterday the weather was better than today`},
{s:'As … as', t:'So sánh bằng và phân biệt các dạng so sánh', th:d.TH.E, items:set(pick(d.T[4], R(1, 20)), {18:['The two schools are as big as each other.', 'This school is as big as that one.', 'This school is as big as that school.', 'One school is as big as the other.']}), nhom:{1:'Chọn đáp án đúng trong ngoặc rồi gõ vào chỗ trống.', 11:'Viết lại câu, nghĩa không đổi.'}, giai:`
giữa as … as dùng tính từ nguyên mẫu. | Đà Nẵng đẹp như Nha Trang.
cấu trúc the same as (không dùng than). | Điểm của tôi giống điểm của bạn.
có than, so sánh 2 người → so sánh hơn. | Nam cao hơn Minh.
in the class → so sánh nhất. | Nam là học sinh cao nhất lớp.
not as + adj + as. | Hàng của chúng ta không rẻ bằng hàng của họ.
có than → so sánh hơn. | Kỳ thi năm nay khó hơn năm ngoái.
of all → so sánh nhất. | Đó là kỳ thi khó nhất trong tất cả.
the same + N + as. | Cậu ấy cao bằng bố mình.
câu khẳng định dùng as … as; so … as chỉ dùng ở câu phủ định. | Trường chúng tôi lớn bằng trường của họ.
of the two chỉ có 2 đối tượng → so sánh hơn. | Trong hai kế hoạch, kế hoạch này tốt hơn.
hàng ta rẻ hơn = hàng họ không rẻ bằng: not as cheap as. | Sản phẩm của họ không rẻ bằng của chúng ta. | Their products are not as cheap as our products
cùng 16 tuổi → the same age as. | Hoa bằng tuổi Mai. | Mai is the same age as Hoa; Hoa and Mai are the same age; Hoa and Mai are of the same age
Hà Nội không nóng bằng = TP.HCM nóng hơn: hotter than. | Thành phố Hồ Chí Minh nóng hơn Hà Nội.
đổi chủ ngữ, dùng not as + adj nguyên mẫu + as. | Quyển sách kia không thú vị bằng quyển này. | That book is not as interesting as this book
cùng giá → as expensive as. | Xe đạp của tôi đắt bằng xe của bạn. | My bike is as expensive as your bike; Your bike is as expensive as mine; Your bike is as expensive as my bike
không núi nào cao hơn → Fansipan cao nhất: the highest. | Fansipan là ngọn núi cao nhất Việt Nam. | Fansipan is the highest in Viet Nam
light (nhẹ) ngược nghĩa với heavy → heavier than. | Cặp của tôi nặng hơn cặp của Lan. | My bag is heavier than Lan's bag; My bag is heavier than hers; My bag is not as light as Lan's
equally big = to bằng nhau → as big as. | Hai ngôi trường to bằng nhau.
more tourists → not … as many tourists as. | Trước đây Việt Nam không đón nhiều du khách như bây giờ. | Before, Viet Nam didn't welcome as many tourists as it does now; Before, Viet Nam didn't welcome as many tourists as it does; Before, Viet Nam didn't welcome as many tourists as today; Before, Viet Nam didn't welcome so many tourists as now
hay nhất từng xem = chưa từng xem phim nào hay hơn: a better film than. | Tôi chưa từng xem bộ phim nào hay hơn phim này. | I have never seen a better film; I have never seen a better film than this; I have never seen a better film than this film; I have never seen a film better than this one; I have never seen a film as good as this one; I have never seen a film as good as this; I have never seen such a good film; I have never seen any film better than this one`},
{s:'Sửa lỗi', t:'Tìm và sửa lỗi sai', th:d.TH.F, items:pick(d.T[5], R(1, 20)), nhom:{1:'Mỗi câu có một lỗi sai. Viết lại cả câu cho đúng.'}, giai:`
Không dùng cả more và -er. | Hà Nội lớn hơn Huế.
So sánh hơn đi với than. | Việt Nam giàu hơn trước.
good là bất quy tắc → better. | Đội chúng tôi năm nay giỏi hơn.
So sánh nhất phải có the. | Liên Hợp Quốc là tổ chức lớn nhất thế giới.
Sau one of the + so sánh nhất là danh từ số nhiều. | Việt Nam là một trong những nền kinh tế phát triển nhanh nhất châu Á.
of the year, có the → so sánh nhất. | Đây là cuộc họp quan trọng nhất trong năm.
So sánh bằng: as + adj + as. | Đà Nẵng đẹp như Nha Trang.
hot phải gấp đôi t. | Hôm nay thời tiết nóng hơn hôm qua.
far là bất quy tắc → farther / further. | Nhà tôi xa trường hơn nhà bạn.
Of all (từ 3 trở lên) → so sánh nhất. | Trong tất cả các kế hoạch, kế hoạch này là tốt nhất.
Không dùng cả most và -est. | Đây là khách sạn rẻ nhất thị trấn.
Nhấn mạnh so sánh hơn dùng much / far, không dùng very. | Cuộc sống bây giờ dễ dàng hơn nhiều. | Life is far easier now; Life is a lot easier now
Cấu trúc the same as. | Kết quả của tôi giống kết quả của bạn.
in + nơi chốn (the school). | Cô ấy là học sinh giỏi nhất trường.
bad là bất quy tắc → worse. | Giao thông tệ hơn năm ngoái.
Giữa as … as dùng tính từ nguyên mẫu. | Hàng của chúng ta không rẻ bằng hàng của họ.
important là tính từ dài → dùng more. | Tiếng Anh quan trọng hơn bao giờ hết.
busy tận cùng -y → busier. | Cuộc sống ở thành phố bận rộn hơn ở làng quê.
in this area, có the → so sánh nhất. | Nghèo đói là vấn đề nghiêm trọng nhất ở vùng này.
less đã là so sánh hơn của little, không thêm more. | Anh ấy tiêu ít tiền hơn tôi.`},
{s:'Ôn tập 1', t:'Luyện tập tổng hợp: trắc nghiệm và dạng đúng của tính từ', items:[...pick(d.T[6], R(1, 10)), ...pick(d.T[7], R(1, 10))], nhom:{1:'Chọn đáp án đúng A, B, C hoặc D.', 11:'Viết dạng đúng của tính từ trong ngoặc.'}, giai:`
có than, rich là tính từ ngắn → richer.
in the world, large tận cùng -e → the largest.
có than, serious là tính từ dài → more serious.
có than, good → better.
so sánh không bằng: not as … as.
of the year, expensive là tính từ dài → the most expensive.
much + so sánh hơn; easy → easier.
chỉ có 2 con sông → so sánh hơn: longer.
cấu trúc the same as.
A sai vì more taller; C sai vì that (phải là than); D sai vì the more (phải là the most).
much + so sánh hơn: strong → stronger. | Việt Nam gia nhập WTO năm 2007 và nền kinh tế trở nên mạnh hơn nhiều.
in Viet Nam → so sánh nhất: the biggest. | Thành phố Hồ Chí Minh là thành phố lớn nhất Việt Nam.
one of + the most + tính từ dài. | Nước sạch là một trong những nhu cầu thiết yếu nhất.
có than; busy → busier. | Cuộc sống ở thành phố bận rộn hơn ở làng quê.
Of the two chỉ có 2 đối tượng → so sánh hơn. | Trong hai kế hoạch, kế hoạch này hữu ích hơn.
good → the best: cơ hội tốt nhất. | Đây là cơ hội tốt nhất để đầu tư vào khu vực.
giữa as … as giữ nguyên tính từ. | Sản phẩm của chúng ta không rẻ bằng của họ.
có than; bad → worse. | Giao thông tệ hơn năm ngoái.
far + so sánh hơn: expensive → more expensive. | Chăm sóc sức khỏe ở các thành phố lớn đắt đỏ hơn nhiều.
in the world → so sánh nhất: the largest. | Liên Hợp Quốc là tổ chức lớn nhất thế giới.`},
{s:'Ôn tập 2', t:'Luyện tập tổng hợp: sửa lỗi và viết lại câu', items:[...pick(d.T[8], R(1, 10)), ...set(pick(d.T[9], R(1, 10)), {7:['That test is not as easy as this one.', 'That test is more difficult than this one.', 'That test is harder than this one.', 'That test is not as easy as this test.', 'That one is not as easy as this test.', 'That one is more difficult than this test.', 'This test is not as difficult as that one.', 'This test is less difficult than that one.'], 10:['This hotel is the cheapest.', 'This is the cheapest hotel.', 'This hotel is the cheapest hotel.', 'This hotel is the cheapest of all.', 'This is the cheapest hotel of all.', 'This hotel is the cheapest of all the hotels.', 'No hotel is cheaper than this one.']})], nhom:{1:'Mỗi câu có một lỗi sai. Viết lại cả câu cho đúng.', 11:'Viết lại câu sao cho nghĩa không đổi.'}, giai:`
Không dùng cả more và -er. | Nền kinh tế mạnh hơn trước.
Không dùng cả most và -est. | Đây là chiếc điện thoại rẻ nhất.
Sau one of the + so sánh nhất là danh từ số nhiều. | Việt Nam là một trong những đất nước đẹp nhất châu Á.
big phải gấp đôi g. | Nhà tôi to hơn nhà bạn.
important là tính từ dài → dùng more. | Với công việc này, tiếng Anh quan trọng hơn toán.
So sánh bằng: as + adj + as. | Hà Nội nhộn nhịp như Thành phố Hồ Chí Minh.
good là bất quy tắc → the best. | Đây là kế hoạch tốt nhất.
Nhấn mạnh so sánh hơn dùng much / far, không dùng very. | Tình hình bây giờ tệ hơn nhiều. | The situation is far worse now; The situation is a lot worse now
Thừa of all: chỉ cần in + nhóm. | Cô ấy là thành viên trẻ nhất trong nhóm. | She is the youngest member of the team; She is the youngest member of all; She is the youngest of all; She is the youngest in the team
Cấu trúc the same + N + as. | Anh ấy bằng tuổi tôi.
không thành phố nào lớn hơn → lớn nhất: the biggest. | Thành phố Hồ Chí Minh là thành phố lớn nhất Việt Nam. | Ho Chi Minh City is the biggest in Viet Nam
Lan cao hơn = Mai không cao bằng: not as tall as. | Mai không cao bằng Lan. | Mai is shorter than Lan
chưa từng thấy nơi nào đẹp hơn → nơi đẹp nhất từng thấy. | Đây là nơi đẹp nhất tôi từng thấy. | This is the most beautiful place that I have ever seen; This place is the most beautiful I have ever seen; It is the most beautiful place I have ever seen; It is the most beautiful place that I have ever seen
cùng 16 tuổi → the same age as. | Nam bằng tuổi Minh. | Minh is the same age as Nam; Nam and Minh are the same age; Nam is as old as Minh; Minh is as old as Nam
phim này hay hơn = phim kia tệ hơn: good – worse. | Bộ phim kia tệ hơn bộ phim này. | That film is not as good as this one; That film is not as good as this film; That film is worse than this film; That one is worse than this film; That one is not as good as this film
Hà Nội không nóng bằng = Huế nóng hơn. | Huế nóng hơn Hà Nội. | Ha Noi is cooler than Hue; Ha Noi is less hot than Hue
đổi chủ ngữ: not as easy as hoặc more difficult than. | Bài kiểm tra kia không dễ bằng bài này.
equally old = lâu đời như nhau → as old as. | Trường chúng tôi lâu đời như trường của họ. | Our school is as old as their school; Their school is as old as ours; Their school is as old as our school; Our school is the same age as theirs; Our school and their school are the same age; Our school and theirs are the same age
trước đây cao hơn → bây giờ thấp hơn: lower than. | Tỷ lệ nghèo đói ở vùng này bây giờ thấp hơn trước. | Poverty in this area is lower than in the past; Poverty in this area is lower now than it was in the past; Poverty in this area is lower than it was in the past; Poverty in this area is now lower than in the past; Poverty in this area is now lower than it was in the past; Poverty in this area is not as high as in the past; Poverty in this area is not as high as it was in the past; Poverty in this area is not as high now as in the past; Poverty in this area is lower now than before; Poverty in this area was not as low in the past as now
rẻ hơn tất cả → rẻ nhất: the cheapest. | Khách sạn này rẻ nhất.`},
{s:'Dịch câu', t:'Luyện tập tổng hợp: dịch câu và viết về em', items:[...VN(pick(d.T[10], R(1, 10)), `
Việt Nam là thành viên tích cực nhất của ASEAN. ~ Việt Nam tích cực hơn các thành viên khác của ASEAN. ~ Việt Nam là một trong những thành viên mới nhất của ASEAN.
Việt Nam đã cử ít lực lượng gìn giữ hòa bình ra nước ngoài hơn. ~ Việt Nam đã yêu cầu các nước cử thêm lực lượng gìn giữ hòa bình. ~ Việt Nam muốn trở thành nước cử nhiều lực lượng gìn giữ hòa bình nhất.
Tỷ lệ nghèo đói cao hơn nhiều so với hai mươi năm trước. ~ Tỷ lệ nghèo đói thấp nhất trong hai mươi năm qua. ~ Tỷ lệ nghèo đói thấp như hai mươi năm trước.
Chất lượng sản phẩm của chúng ta tốt như trước. ~ Chất lượng sản phẩm của chúng ta là tốt nhất. ~ Chất lượng sản phẩm của chúng ta kém hơn trước.
UNICEF sẽ giúp tiêm vắc-xin cho hàng triệu trẻ em. ~ UNICEF đã giúp hàng triệu trẻ em được đến trường. ~ UNICEF đã giúp tiêm vắc-xin cho hàng nghìn trẻ em.
Các chuyên gia nói năm năm tới sẽ khó khăn nhất. ~ Các chuyên gia nói năm năm qua khó khăn hơn. ~ Các chuyên gia nói năm năm tới sẽ bớt khó khăn hơn.
Hút thuốc gây hại đúng như mọi người nghĩ. ~ Hút thuốc gây hại ít hơn mọi người nghĩ rất nhiều. ~ Hút thuốc là thói quen gây hại nhiều nhất.
Chúng ta nên tôn trọng mọi người trong đất nước mình. ~ Người từ mọi quốc gia tôn trọng chúng ta. ~ Chúng ta nên giúp đỡ người từ mọi quốc gia.
Kỹ năng kỹ thuật của chúng ta giỏi hơn của họ. ~ Kỹ năng kỹ thuật của chúng ta giỏi ngang của họ. ~ Kỹ năng kỹ thuật của họ không giỏi bằng của chúng ta.
Mục tiêu của WTO là làm cho thương mại dễ dàng nhất. ~ WTO là tổ chức thương mại lớn nhất. ~ Mục tiêu của WTO là làm cho thương mại công bằng hơn.`),
 ...pick(d.T[11], R(1, 10)), ...pick(d.T[12], R(1, 5)).map((it, i) => ({...it, re:RE[i]}))], nhom:{1:'Chọn câu dịch đúng.', 11:'Dịch sang tiếng Anh.', 21:'Viết về em: viết cả câu, thay dấu … bằng ý của em (máy kiểm tra đúng cấu trúc so sánh).'}, giai:`
one of the most active = một trong những … tích cực nhất.
commit to V-ing = cam kết làm gì; more peacekeepers = thêm lực lượng gìn giữ hòa bình.
much lower than = thấp hơn nhiều so với.
better than = tốt hơn.
has helped = đã giúp; millions of = hàng triệu.
more difficult = khó khăn hơn (so sánh hơn).
far more … than = nhiều hơn rất nhiều so với.
respect = tôn trọng; from all countries = từ mọi quốc gia.
not as good as = không giỏi bằng.
easier = dễ dàng hơn; aim = mục tiêu.
mạnh hơn nhiều → much + stronger than. | | Viet Nam's economy is much stronger than before; Viet Nam's economy is now much stronger than before; Now Viet Nam's economy is much stronger than before; Viet Nam's economy is far stronger now than before; Viet Nam's economy is far stronger than before; Viet Nam's economy is now far stronger than before; Viet Nam's economy is a lot stronger now than before; Viet Nam's economy is a lot stronger than before; The economy of Viet Nam is much stronger now than before; The economy of Viet Nam is much stronger than before; The economy of Viet Nam is now much stronger than before; The Vietnamese economy is much stronger now than before; The Vietnamese economy is much stronger than before; The Vietnamese economy is now much stronger than before
lớn nhất → the largest. | | The UN is the biggest international organisation; The United Nations is the largest international organisation; The United Nations is the biggest international organisation
quan trọng hơn bao giờ hết → more important than ever. | | English is more important than ever before
one of the + so sánh nhất + danh từ số nhiều. | | Viet Nam is one of the fastest growing economies of Asia
bận rộn hơn → busier than. | | Life in the city is busier than life in the village; Life in the city is busier than in the countryside; Life in the city is busier than life in the countryside; Life in cities is busier than in villages; City life is busier than village life; City life is busier than country life
không rẻ bằng → not as cheap as. | | Our goods are not as cheap as their goods; Our goods are not as cheap as them
quan trọng nhất trong năm → the most important … of the year. | | This is the most important meeting in the year; It is the most important meeting of the year
giống → the same as. | | My result is the same as your result; My results are the same as yours; My results are the same as your results
tệ hơn → worse than. | | The traffic this year is worse than last year's; This year's traffic is worse than last year's; This year's traffic is worse than last year; The traffic is worse this year than last year; Traffic this year is worse than last year; This year the traffic is worse than last year; The traffic this year is worse than it was last year
cạnh tranh hơn → more competitive than. | | The market is more competitive than before; The market is now more competitive than before; Now the market is more competitive than before; The market now is more competitive than before
is + so sánh hơn + than + nơi em so sánh. | Quê tôi yên tĩnh hơn Hà Nội.
The best thing about … is + điều em thích nhất. | Điều tuyệt nhất ở trường tôi là các thầy cô thân thiện.
I am + so sánh hơn + than my best friend. | Tôi cao hơn bạn thân của mình.
is not as + tính từ nguyên mẫu + as. | Môn Toán không thú vị bằng môn tiếng Anh.
one of the most + tính từ dài + danh từ SỐ NHIỀU. | Vịnh Hạ Long là một trong những nơi đẹp nhất Việt Nam.`},
{s:'Về nhà', t:'Bài tập về nhà', items:[...[['rich', 'richer'], ['low', 'lower'], ['attractive', 'the most attractive'], ['good', 'better'], ['high', 'high'], ['competitive', 'more competitive'], ['dangerous', 'the most dangerous'], ['healthy', 'healthier'], ['important', 'the most important'], ['bright', 'brighter']].map(([q, a], i) => F('Chỗ trống (' + (i + 1) + '): (' + q + ') ___', a)),
 ...VN(pick(d.T[13], R(1, 10)), `
Năm nay Việt Nam đón nhiều du khách nước ngoài nhất. ~ Mỗi năm Việt Nam đón ít du khách nước ngoài hơn. ~ Mỗi năm người Việt Nam đi du lịch nước ngoài nhiều hơn.
Quan hệ giữa Việt Nam và Nhật Bản gần gũi như trước. ~ Việt Nam và Nhật Bản chưa bao giờ có quan hệ gần gũi. ~ Quan hệ giữa Việt Nam và Nhật Bản sẽ gần gũi hơn.
WHO giúp những người khỏe mạnh nhất. ~ WHO đặt mục tiêu giúp con người giàu có hơn. ~ WHO đã làm cho mọi người đều khỏe mạnh.
Tình hình kinh tế tệ hơn năm ngoái. ~ Tình hình kinh tế tốt như năm ngoái. ~ Tình hình kinh tế năm ngoái là tốt nhất.
Đây là cơn bão tồi tệ hơn cơn bão mười năm trước. ~ Đây là một trong mười cơn bão tồi tệ nhất. ~ Cơn bão này kéo dài suốt mười năm.
Thương mại trong khu vực dễ dàng nhất từ trước đến nay. ~ Thương mại trong khu vực không dễ dàng như trước. ~ Thương mại quốc tế dễ dàng hơn trước.
Nước sạch cần thiết cho làng nghèo hơn cho thành phố. ~ Nước sạch là một trong những nhu cầu của các làng nghèo. ~ Các làng nghèo có ít nước sạch nhất.
Đội của chúng ta giỏi hơn đội của họ. ~ Đội của chúng ta không giỏi bằng đội của họ. ~ Đội của chúng ta là đội giỏi nhất.
Du lịch là cách tốt nhất để quảng bá đất nước ta. ~ Du lịch có thể làm thay đổi đất nước ta. ~ Hình ảnh đất nước ta giúp du lịch phát triển.
Nhựa gây hại cho biển ít hơn chúng ta nghĩ. ~ Nhựa là thứ gây hại nhiều nhất cho biển. ~ Nhựa gây hại cho biển đúng như chúng ta nghĩ.`),
 ...set(pick(d.T[14], R(1, 10)), {9:['He is the same age as me.', 'She is the same age as me.']})], nhom:{1:'Đọc đoạn văn và viết dạng đúng của tính từ trong ngoặc.', 11:'Chọn câu dịch đúng.', 21:'Dịch sang tiếng Anh.'},
doan:{1:'Viet Nam joined the United Nations in 1977 and entered the WTO in 2007. Since then, the country has become much (1) ___ (rich). Poverty is now far (2) ___ (low) than it was thirty years ago. Foreign companies think Viet Nam is one of (3) ___ (attractive) places to invest in Asia. The quality of our goods is also (4) ___ (good) than before. However, our technical skills are still not as (5) ___ (high) as those of some neighbours, so the market is (6) ___ (competitive) for us. Viet Nam also takes part in UN peacekeeping missions, which are among (7) ___ (dangerous) jobs in the world. With the help of UNICEF and the WHO, children are (8) ___ (healthy) today because they are vaccinated. Many experts say that the next ten years will be (9) ___ (important) period for our economy. I believe the future will be even (10) ___ (bright). — Gợi ý từ: enter: gia nhập; poverty: sự nghèo đói; invest: đầu tư; quality: chất lượng; technical: kỹ thuật; competitive: cạnh tranh; peacekeeping: gìn giữ hòa bình; vaccinate: tiêm vắc-xin; expert: chuyên gia; economy: nền kinh tế.'}, giai:`
much + so sánh hơn: rich → richer. | Từ đó, đất nước đã giàu hơn nhiều.
far + so sánh hơn, có than: low → lower. | Tỷ lệ nghèo đói bây giờ thấp hơn nhiều so với ba mươi năm trước.
one of + the most + tính từ dài. | Các công ty nước ngoài cho rằng Việt Nam là một trong những nơi hấp dẫn nhất để đầu tư ở châu Á.
có than; good → better. | Chất lượng hàng hóa của ta cũng tốt hơn trước.
giữa as … as giữ nguyên tính từ. | Tuy nhiên, kỹ năng kỹ thuật của ta vẫn chưa cao bằng một số nước láng giềng.
so sánh với trước, competitive là tính từ dài → more. | Vì vậy thị trường cạnh tranh hơn đối với chúng ta.
among + so sánh nhất: the most dangerous. | Các phái bộ gìn giữ hòa bình của Liên Hợp Quốc nằm trong số những công việc nguy hiểm nhất thế giới.
so với trước đây; healthy tận cùng -y → healthier. | Trẻ em ngày nay khỏe mạnh hơn vì được tiêm vắc-xin.
giai đoạn quan trọng nhất → the most important. | Nhiều chuyên gia nói mười năm tới sẽ là giai đoạn quan trọng nhất đối với nền kinh tế của ta.
even + so sánh hơn: bright → brighter. | Tôi tin tương lai sẽ còn tươi sáng hơn.
more … every year = mỗi năm một nhiều hơn.
closer than ever = gần gũi hơn bao giờ hết.
healthier = khỏe mạnh hơn; aim to V = đặt mục tiêu làm gì.
better than = tốt hơn.
the worst … in ten years = tồi tệ nhất trong mười năm.
easier than before = dễ dàng hơn trước; regional = thuộc khu vực.
the most essential need = nhu cầu thiết yếu nhất.
as good as = giỏi ngang, giỏi bằng.
can promote = có thể quảng bá; image = hình ảnh.
more harm … than we think = gây hại nhiều hơn chúng ta nghĩ.
giàu hơn nhiều → much richer than. | | Viet Nam is far richer than before; Viet Nam is a lot richer than before; Viet Nam is much richer now than before; Viet Nam is now much richer than before; Viet Nam is much richer than it was before
hạnh phúc nhất → the happiest. | | This is the happiest day in my life; It is the happiest day of my life; Today is the happiest day of my life
tốt hơn → better than. | | The quality of goods is better than before; Goods quality is better than before; The quality of the goods is better now than before; The quality of our goods is better than before; The quality of products is better than before
nghiêm trọng nhất → the most serious. | | Poverty is the most serious problem in this region; Poverty is the most serious problem of this area; Poverty is the most serious issue in this area
xa hơn → farther / further from … than. | | My house is farther from the school than yours; My house is farther from school than your house; My house is farther from the school than your house; My home is farther from school than yours
không nóng bằng → not as hot as.
cao nhất → the highest. | | Mount Fansipan is the highest mountain in Viet Nam; Fansipan is the tallest mountain in Viet Nam; Fansipan is the highest mountain of Viet Nam
cần thiết hơn bao giờ hết → more necessary than ever. | | Technical skills are more necessary than ever before
bằng tuổi → the same age as. | | He is as old as me; She is as old as me; He is the same age as I am; She is the same age as I am; You are the same age as me; My friend is the same age as me
quan trọng hơn bao giờ hết → more important than ever. | | Regional trade is more important than ever before`},
{s:'Kiểm tra', t:'Bài test tổng hợp (45 phút)', items:[...pick(d.TEST, R(1, 28)), ...pick(d.T[15], R(29, 36)), ...pick(d.T[16], R(37, 42)), ...VN(pick(d.T[17], R(43, 46)), `
Việt Nam là thành viên tích cực nhất của Liên Hợp Quốc. ~ Việt Nam tích cực hơn các thành viên khác của Liên Hợp Quốc. ~ Việt Nam là một trong những thành viên lớn nhất của Liên Hợp Quốc.
Tỷ lệ nghèo đói thấp như mười năm trước. ~ Tỷ lệ nghèo đói cao hơn nhiều so với mười năm trước. ~ Tỷ lệ nghèo đói thấp nhất trong mười năm qua.
Chất lượng giáo dục là tốt nhất. ~ Chất lượng giáo dục không tốt bằng trước. ~ Chất lượng giáo dục tốt như trước.
Đội của chúng ta mạnh hơn đội của họ. ~ Đội của chúng ta mạnh nhất. ~ Đội của chúng ta không mạnh bằng đội của họ.`), ...pick(d.T[18], R(47, 50))],
nhom:{1:'Chọn đáp án đúng A, B, C hoặc D.', 19:'Chọn phần gạch chân cần sửa.', 23:'Đọc đoạn văn và chọn đáp án đúng cho mỗi chỗ trống.', 29:'Viết dạng đúng của tính từ trong ngoặc.', 37:'Viết lại câu sao cho nghĩa không đổi.', 43:'Chọn câu dịch đúng.', 47:'Dịch sang tiếng Anh.'},
doan:{23:'Viet Nam joined the World Trade Organization (WTO) in 2007. Since then, its economy has become (23) ___. Foreign companies now find it (24) ___ to invest in the country than before. Today, Viet Nam is one of (25) ___ economies in the region. Its goods are also (26) ___ than before. However, our products are still not as cheap (27) ___ those of some neighbours, so we must work harder. Many experts believe the next ten years will be (28) ___ period in our history.'}, giai:`
có than; strong là tính từ ngắn → stronger. | Nền kinh tế Việt Nam bây giờ mạnh hơn 30 năm trước.
ngôn ngữ quan trọng nhất → the most important; ba phương án kia thiếu the. | Tiếng Anh là ngôn ngữ quan trọng nhất trong thương mại quốc tế.
có than; competitive là tính từ dài → more competitive. | Thị trường cạnh tranh hơn trước đây.
có than; bad → worse. | Kết quả của chúng tôi tệ hơn của họ.
in ASEAN → so sánh nhất: the largest. | Nước nào có dân số đông nhất ASEAN?
so sánh không bằng: not as + adj + as. | Hà Nội không lớn bằng Thành phố Hồ Chí Minh.
much + so sánh hơn, có than → more effective. | Vắc-xin mới hiệu quả hơn nhiều so với vắc-xin cũ.
of the year → so sánh nhất: the most useful. | Đó là cuộc họp hữu ích nhất trong năm.
có than; high là tính từ ngắn → higher. | Chi phí sinh hoạt ở các thành phố lớn cao hơn ở nông thôn.
both were hard → khó như nhau: as difficult as. | Bài kiểm tra thứ hai khó như bài thứ nhất; cả hai đều khó.
one of + the most + tính từ dài. | Các chuyên gia nói nước sạch là một trong những nhu cầu thiết yếu nhất của người nghèo.
có than; far → farther. | Nhà tôi xa trường hơn nhà bạn.
có than; rich là tính từ ngắn → richer. | Đất nước ta bây giờ giàu hơn trước; ít người sống trong nghèo đói hơn.
the UN has ever started → so sánh nhất: the biggest. | Đây là dự án lớn nhất mà Liên Hợp Quốc từng khởi động ở đây.
cấu trúc the same as. | Giá gạo năm nay bằng giá năm ngoái.
có than; busy → busier. | Cuộc sống ở thành phố bận rộn hơn cuộc sống ở làng quê.
Of the three (3 đối tượng) → so sánh nhất: the best. | Trong ba ứng viên, Nam là người giỏi nhất.
difficult là tính từ dài, có than → more difficult. | Cử lực lượng gìn giữ hòa bình khó hơn việc góp tiền.
sửa most fastest → fastest (không dùng cả most và -est). | Việt Nam là một trong những nền kinh tế phát triển nhanh nhất châu Á.
sửa more bigger → bigger (không dùng cả more và -er). | Hội chợ thương mại năm nay lớn hơn năm ngoái.
sửa of → in (in + nơi chốn). | Đây là sự kiện quan trọng nhất cả nước.
sửa more easy → easier; easy tận cùng -y. | Cuộc sống ở thành phố dễ dàng hơn trước nhiều.
trở nên mạnh hơn nhiều so với trước → much stronger. | Từ đó, nền kinh tế đã mạnh hơn nhiều.
có than before; easy → easier. | Các công ty nước ngoài giờ thấy đầu tư vào đất nước dễ hơn trước.
one of + the + so sánh nhất + N số nhiều. | Ngày nay, Việt Nam là một trong những nền kinh tế phát triển nhanh nhất khu vực.
có than; good → better. | Hàng hóa của ta cũng tốt hơn trước.
so sánh không bằng: not as cheap as. | Tuy nhiên, sản phẩm của ta vẫn chưa rẻ bằng sản phẩm của một số nước láng giềng.
giai đoạn quan trọng nhất trong lịch sử → the most important. | Nhiều chuyên gia tin rằng mười năm tới sẽ là giai đoạn quan trọng nhất trong lịch sử nước ta.
có than; rich → richer. | Việt Nam bây giờ giàu hơn năm 1990.
than ever; important là tính từ dài → more important. | Tiếng Anh quan trọng hơn bao giờ hết.
in the world → so sánh nhất: the largest. | Liên Hợp Quốc là tổ chức lớn nhất thế giới.
much + so sánh hơn: easy → easier. | Cuộc sống bây giờ dễ dàng hơn nhiều.
good → the best: cách tốt nhất. | Đây là cách tốt nhất để quảng bá du lịch.
get + so sánh hơn: bad → worse. | Giao thông đang trở nên tệ hơn.
giữa as … as giữ nguyên tính từ. | Hàng của chúng ta không rẻ bằng hàng của họ.
one of + the most + tính từ dài. | Gìn giữ hòa bình là một trong những công việc nguy hiểm nhất.
không sông nào dài hơn → dài nhất: the longest. | Sông Mê Kông là con sông dài nhất Việt Nam. | The Mekong is the longest in Viet Nam; The Mekong River is the longest river in Viet Nam
Lan cao hơn = Hoa không cao bằng: not as tall as. | Hoa không cao bằng Lan. | Hoa is shorter than Lan
Hà Nội không lớn bằng = TP.HCM lớn hơn: bigger than. | Thành phố Hồ Chí Minh lớn hơn Hà Nội. | Ha Noi is smaller than Ho Chi Minh City; Ho Chi Minh City is larger than Ha Noi
chưa từng thấy bãi biển nào đẹp hơn → đẹp nhất từng thấy. | Đây là bãi biển đẹp nhất tôi từng thấy. | This is the most beautiful beach that I have ever seen; It is the most beautiful beach I have ever seen; It is the most beautiful beach that I have ever seen; This beach is the most beautiful I have ever seen
cùng 16 tuổi → the same age as. | Nam bằng tuổi Minh. | Minh is the same age as Nam; Nam and Minh are the same age; Nam is as old as Minh; Minh is as old as Nam
phim này hay hơn = phim kia tệ hơn: worse than. | Bộ phim kia tệ hơn bộ phim này. | That film is not as good as this one; That film is not as good as this film; That film is worse than this film; That one is worse than this film; That one is not as good as this film
one of the most active = một trong những … tích cực nhất.
much lower than = thấp hơn nhiều so với.
better than before = tốt hơn trước.
as strong as = mạnh ngang, mạnh bằng.
mạnh hơn nhiều → much stronger than. | | The economy is far stronger than before; The economy is a lot stronger than before; The economy is much stronger now than before; The economy is now much stronger than before
quan trọng nhất trong năm → the most important … of the year. | | This is the most important meeting in the year; It is the most important meeting of the year
không nóng bằng → not as hot as. | | Today is less hot than yesterday; It is not as hot today as yesterday; It is not as hot today as it was yesterday; Today is not as hot as it was yesterday; The weather today is not as hot as yesterday
cạnh tranh hơn bao giờ hết → more competitive than ever. | | The market is more competitive than ever before`}
]};

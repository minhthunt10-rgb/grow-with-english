// Trang bài tập đi kèm video (skill bai-giang-quay-video): node gen-video-tv.js <baiNN.data.js> <số phần> <thư mục ra>
// Lấy nguyên 10 câu + Giải/Bẫy/Mẹo của chủ điểm từ file bài soạn; chép hình ôn từ. Trang mở bằng ?p=N.
const fs = require('fs'), path = require('path');
const [, , src, n, out] = process.argv, B = require(path.resolve(src)), t = B.topics[n - 1];
const c = s => s.replace(/<[^>]+>/g, '');
const items = t.q.map(([q, o, k, g, bay, meo]) => {
  const [e, v] = c(g).split(/\s*Dịch: /);
  if (!v) throw 'thiếu dịch: ' + q;
  return { t: 'mcq', q: c(q).replace('........', '___').replace('___ .', '___.'), o, k, e: [e, bay && 'Bẫy: ' + c(bay), meo && 'Mẹo: ' + c(meo)].filter(Boolean), v };
});
const f = path.join(out, 'data.js');
global.window = {}; if (fs.existsSync(f)) eval(fs.readFileSync(f, 'utf8'));
const GT = window.GT || {};
const ten = c(t.sub).toLowerCase(); GT[n] = { name: ten[0].toUpperCase() + ten.slice(1), hinh: `hinh-${n}.png`, parts: [{ t: 'Chọn đáp án đúng', lead: 'Đọc cả câu rồi chọn A, B, C hoặc D.', k: 'Từ vựng', items }] };
fs.writeFileSync(f, 'window.GT = ' + JSON.stringify(GT, null, 1) + ';\n');
fs.copyFileSync(path.join(path.dirname(src), 'hinh', t.hinh + '.png'), path.join(out, `hinh-${n}.png`));
console.log(items.length, 'câu', GT[n].name, items.map(i => 'ABCD'[i.k]).join(''));

// node cong-cu/gen-chuyen-anh.js : 10 đề chuyên Anh 2026–2027 (model.json + s.txt của bộ Word/slide) → chuyen-anh-2627/data/deN.js
// Trang làm bài: chuyen-anh-2627/?de=N (index.html + app.js viết tay). Sửa đáp án / lí do thì sửa nguồn <tỉnh>.js rồi chạy lại.
const fs = require('fs'), path = require('path');
const G = path.join(__dirname, '../../../1. SOẠN BÀI G6-12/1. QUY TRÌNH BÀI SOẠN ĐỀ CHI TIẾT/_cong-cu/nguon/chuyen-anh-2627/');
const OUT = path.join(__dirname, '../chuyen-anh-2627/data/');
const TINH = ['ninhbinh', 'dongnai', 'bacninh', 'hatinh', 'haiphong', 'hungyen', 'phutho', 'quangtri', 'thainguyen', 'thanhhoa'];
// đáp án khác được chấp nhận (theo ghi chú trong phần giải thích)
const ALT = {
  bacninh: {25: ['occupier'], 37: ['previously', 'formerly']}, hatinh: {51: ['the'], 52: ['speed'], 55: ['will', 'can'], 56: ['assistance', 'rescue'], 57: ['till']},
  haiphong: {47: ['until'], 50: ['talk'], 54: ['barely', 'scarcely']}, hungyen: {11: ['involuntarily']}, phutho: {47: ['level'], 50: ['which']},
  quangtri: {23: ['fact', 'truth'], 28: ['when']}, thainguyen: {74: ['unsatisfied'], 82: ['nearly']},
  thanhhoa: {9: ['should not stay'], 10: ['to have lived'], 12: ['reskill'], 32: ['turned']} };
const ALTERR = { bacninh: {32: [['a research', 'research']], 35: [['face with', 'are faced with']]}, hungyen: {17: [['them play', 'them playing']]} };
const ALTK = { quangtri: {9: 'muddled'} };
// lời giải có câu nhắn riêng cho Ms → viết lại cho HS
const WHY = {
  ninhbinh: {20: "<b>do sb a power of good</b>: rất có lợi cho ai; bài nói về \"we/our\" nên tân ngữ là us.",
    41: "Không hiểu AI → lo lắng, thấy mất kiểm soát → ngại chấp nhận → YES. Bài viết là \"losing control\", gần nghĩa với \"at a disadvantage\"."},
  dongnai: {35: "<b>to the contrary</b> đứng sau danh từ (proof, evidence) = theo hướng ngược lại. <b>Lưu ý:</b> on the contrary là từ nối đứng riêng nên không hợp sau \"the proof is all\"."},
  hatinh: {55: "Chủ ngữ + trợ động từ + get: <b>should</b>. <b>Lưu ý:</b> will, can cũng hợp nghĩa nên vẫn được tính đúng."},
  hungyen: {11: "Bổ nghĩa cho tính từ absent → cần trạng từ: <b>voluntarily</b>. <b>Lưu ý:</b> involuntarily (không tự nguyện) cũng hợp nghĩa nên vẫn được tính đúng."},
  quangtri: {7: "<b>sincerely hope</b>: chân thành hy vọng.", 9: "<b>garbled instructions</b>: chỉ dẫn lộn xộn, khó hiểu. illegible = khó đọc (chữ viết). <b>Lưu ý:</b> muddled cũng được tính đúng."},
  thainguyen: {66: "<b>pass down to</b>: truyền lại cho thế hệ sau."} };
const TFN = { F3: ['T', 'F', 'NG'], TRUE: ['TRUE', 'FALSE', 'NOT GIVEN'], YES: ['YES', 'NO', 'NOT GIVEN'] };
// câu hướng dẫn nhỏ trong bài đọc nhiều dạng: {số câu đầu nhóm: dòng hướng dẫn}
const H_HEAD = 'Choose the correct heading for each paragraph from the list of headings.';
const GRP = {
  ninhbinh: {36: H_HEAD, 41: 'Do the following statements agree with the claims of the writer in the passage?'},
  dongnai: {59: 'Which paragraph contains the following information? Choose the correct letter A–I.', 63: 'Complete the notes: Why believe the “light screen” hypothesis? Use ONE WORD ONLY from the passage for each answer.', 67: 'Do the following statements agree with the information given in the reading passage?', 70: 'Choose the correct letter A, B, C or D.'},
  bacninh: {61: 'Match the paragraphs (A–D) with the most suitable headings (i–vi). There are two extra options.', 65: 'Decide whether the following statements are True (T), False (F), or Not Given (NG).', 69: 'Read the summary and fill in each gap with NO MORE THAN THREE WORDS from the passage.'},
  hatinh: {61: H_HEAD, 65: 'Do the following statements agree with the information given in the passage? Choose TRUE (T), FALSE (F) or NOT GIVEN (NG).'},
  hungyen: {46: H_HEAD}, quangtri: {46: 'In which section does the writer mention …', 56: H_HEAD}, thainguyen: {86: H_HEAD} };
const THEM = { bacninh: {69: 'Excessive choice has a profound effect on personal experiences as well as patterns of behaviors in different fields. Some individuals tend to delay their decision making, or eliminate this process entirely.'} };
const cat = (s, d) => (s || '').split(d).map(x => x.trim());
const plain = h => h.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const loi = [];
function dir(d, p) {
  d = d.replace(/\((?:\d+[.,]?\d*)\s*(?:p|pts?\.?|points?)\)\.?/gi, ' ').replace(/^.*\b(?:SECTION|PART) (?:[IVX]+|ONE|TWO|THREE|FOUR|FIVE)\b[.:]?\s*[A-Z ,\-–]+?(?=\s+(?:Part|[IVX]+\.|For)\b)/, '')
    .replace(/^.*?\b(?:Part\s+\w+|[IVX]+)\.\s+(?=(?:[IVX]+\.|Part|For|[A-Z][a-z]))/, '').replace(/^(?:[A-D]|[IVX]+)\.\s+[A-Z ,\-–]+?\s+(?=[IVX]+\. |Part|For |Read)/, '').replace(/^(?:Part\s+\w+|[IVX]+)\.\s+/, '')
    .replace(/^Sentence transformation\s+/, '').replace(/^(?:For\s+)?questions?\s+\d+(?:\s*[-–]\s*\d+)?[,:]?\s*/i, '')
    .replace(/,?\s*(?:and\s+)?write (?:your|the)(?: correct)? answers?[^.]*?(?:boxes|sheet|provided)[^.]*(?=\.)/gi, '').replace(/\band write A, B, C,? or D on your answer sheet/i, '')
    .replace(/Write the letter (.*?) on your answer sheet/i, 'Choose the letter $1').replace(/and write the letter (.*?) on your answer sheet/i, 'and choose $1').replace(/mark the letter (.*?) on your answer sheet/gi, (m, a) => (m[0] === 'M' ? 'Choose ' : 'choose ') + a)
    .replace(/ ?on your answer sheet/gi, '').replace(/ from \d+ to \d+(?=\.)/, '').replace(/The first has been done as an example\.|(?:An example|Paragraph B) has been done (?:for you|as an example)\.|like the example provided/g, '').replace(/\s+/g, ' ').replace(/(\.\s*){2,}/g, '. ').replace(/\s+\./g, '.').trim();
  d = d.replace(/ and Choose the letter/, ' and choose the letter').replace(/ Write A, B, C, or D\.$/, ''); return d.charAt(0).toUpperCase() + d.slice(1);
}
// tô dẫn chứng: mỗi câu một màu
function mark(paras, evs, t) {
  return paras.map((h, pi) => { const E = evs.filter(e => e.d === pi + 1); if (!E.length) return h;
    let text = ''; const pos = []; for (let i = 0; i < h.length;) { if (h[i] === '<') { i = h.indexOf('>', i) + 1; continue; } let l = 1; if (h[i] === '&') l = h.indexOf(';', i) - i + 1; pos.push([i, l]); text += plain(h.substr(i, l)); i += l; }
    const own = new Array(text.length).fill(0), start = {};
    E.forEach(e => { const s = text.indexOf(e.t); if (s < 0) { loi.push(t + ' dẫn chứng ' + e.n); return; } let first = -1; for (let k = s; k < s + e.t.length; k++) if (!own[k]) { own[k] = e.n; if (first < 0) first = k; } if (first < 0) { first = s; } (start[first] = start[first] || []).push(e.n); });
    let out = '', i = 0, k = 0, cur = 0; const col = n => 'ev ev' + (evs.findIndex(e => e.n === n) % 10);
    while (i < h.length) { if (h[i] === '<') { const e = h.indexOf('>', i) + 1; if (cur) { out += '</mark>'; cur = 0; } out += h.slice(i, e); i = e; continue; }
      const l = pos[k][1]; if (own[k] !== cur) { if (cur) out += '</mark>'; cur = own[k]; if (cur) out += `<mark class="${col(cur)}">`; }
      if (start[k]) out += start[k].map(n => `<sup class="evn">${n}</sup>`).join(''); out += h.substr(i, l); i += l; k++; }
    return out + (cur ? '</mark>' : ''); }); }
const TAB = { 'PHÁT ÂM': 'Phát âm', 'TRỌNG ÂM': 'Trọng âm', 'GIỚI TỪ': 'Giới từ', 'CỤM ĐỘNG TỪ': 'Cụm ĐT', 'TÌM LỖI SAI': 'Tìm lỗi', 'HỘI THOẠI': 'Hội thoại', 'KẾT HỢP TỪ': 'Ghép cụm', 'CHIA ĐỘNG TỪ': 'Chia ĐT', 'SỬA LỖI': 'Sửa lỗi', 'CHÈN ĐOẠN': 'Chèn đoạn', 'CHÈN CÂU': 'Chèn câu' };
const TYPETAB = { cloze4: 'Đọc điền', mc: 'Trắc nghiệm', read: 'Đọc hiểu', err: 'Sửa lỗi', fill: 'Điền từ', sent: 'Word form', rw: 'Viết lại câu', match: 'Đọc hiểu' };
const TEN = { cloze4: 'Đọc điền', mc: 'Chọn đáp án đúng', read: 'Đọc hiểu', match: 'Đọc hiểu', err: 'Tìm và sửa lỗi sai trong đoạn văn', fill: 'Điền một từ vào đoạn văn', rw: 'Viết lại câu', ins: 'Chèn câu vào đoạn văn' };
const KN = { cloze4: 'rd', read: 'rd', match: 'rd', ins: 'rd', fill: 'rd', err: 'np', rw: 'wr', write: 'wr', mc: 'np', sent: 'tv' };
const DS = [];
fs.mkdirSync(OUT, {recursive: true});
TINH.forEach(t => {
  const M = JSON.parse(fs.readFileSync(G + 'g9-chuyen2627-' + t + '.model.json', 'utf8')), S = {}, H = [], Y = {};
  fs.readFileSync(G + t + '.s.txt', 'utf8').replace(/\r/g, '').split('\n').filter(l => l.trim() && !l.startsWith('//')).forEach(l => { const f = cat(l, '^');
    if (f[0][0] === '@') Y[+f[0].slice(1)] = f[2]; else if (f[0] === 'H') { const k = f[3] || 0; (H[k] = H[k] || {})[f[1]] = f[2]; } else S[f[0]] = f; });
  const parts = []; let gop = null;
  M.parts.forEach((p, pi) => {
    const roots = p.type === 'sent' ? p.qs.some(q => q.root) : p.qs.some(q => q.root), err2 = p.type === 'sent' && p.qs[0].err, HH = H[pi + 1] || H[0] || {};
    const o = { s: TAB[p.muc] || (roots && p.type === 'fill' ? 'Word form' : p.type === 'write' ? (/thư/.test(p.ten) ? 'Viết thư' : /luận/.test(p.ten) ? 'Bài luận' : 'Đoạn văn') : p.type === 'match' && /^Nối/.test(p.ten) ? 'Nối tiêu đề' : TYPETAB[p.type] || p.ten),
      t: p.ten || (roots && /fill|sent/.test(p.type) ? 'Word form – Dạng đúng của từ' : TEN[p.type]), k: /PHÁT|TRỌNG/.test(p.muc) ? 'pa' : roots ? 'tv' : /CHIA|SỬA/.test(p.muc) ? 'np' : KN[p.type], ty: p.type, dir: dir(p.dir, p), ttl: p.title || '', items: [] };
    if (p.type === 'rw' || p.type === 'write') o.t = p.ten || o.t;
    if (t === 'phutho' && p.type === 'err') o.dir += ' Example: line 1: have → has';
    o.paras = p.paras; const evs = p.qs.filter(q => q.ev).map(q => ({n: q.n, d: q.ev.d, t: q.ev.t})); if (evs.length) o.paras2 = mark(p.paras, evs, t);
    if (p.lua) o.lua = p.lua; if (p.tom) o.tom = p.tom; if (p.vocab.length) o.vocab = p.vocab.map(v => [v.w, v.info, v.vi]); if (p.gv) o.gv = p.gv;
    if (t === 'hatinh' && p.muc === 'KẾT HỢP TỪ') o.paras = ['<b>A:</b> prone – consistent – fit – identity – market – warranty – communication – safety – capable – subject', '<b>B:</b> of recovery – theft – to approval – protocol – claim – to overheating – with the contract – volatility – for purpose – breakdown'];
    const TF = (a) => /^(T|F|NG)$/.test(a) ? TFN.F3 : /^(TRUE|FALSE)$/.test(a) ? TFN.TRUE : /^(YES|NO)$/.test(a) ? TFN.YES : null;
    p.qs.forEach((q, i) => { const s = S[q.n]; if (!s) loi.push(t + ' thiếu s ' + q.n); const f = s || [], it = { n: q.n, e: (WHY[t] || {})[q.n] || q.why || '' };
      if (f[2]) it.cue = f[2].split('||').map(x => cat(x, '|')); if (f[4]) it.v = f[4]; if (f[5]) it.ho = f[5].split('||').map(x => cat(x, '|'));
      if (q.ev) it.ev = [q.ev.mu ? 'mục ' + q.ev.mu : 'đoạn ' + q.ev.d, plain(q.ev.t)];
      if (GRP[t] && GRP[t][q.n]) it.h = GRP[t][q.n]; if (THEM[t] && THEM[t][q.n]) it.h2 = THEM[t][q.n];
      if (q.o) { it.t = 'mcq'; if (q.s && !/^Từ nào có/.test(q.s)) it.q = q.s; it.o = q.o; it.k = ['ABCD'.indexOf(q.k)]; const g = cat(f[3], '|'); if (g.length === 4) it.om = g; else if (f[3]) loi.push(t + ' nghĩa ' + q.n);
        const ak = (ALTK[t] || {})[q.n]; if (ak) { const j = q.o.findIndex(x => plain(x).includes(ak)); if (j < 0) loi.push('altk'); else it.k.push(j); }
        if (it.k[0] < 0) loi.push(t + ' key ' + q.n); }
      else if (p.type === 'err') { it.t = 'err'; it.er = [q.err].concat(((ALTERR[t] || {})[q.n] || []).map(x => [q.err[0]].concat(x))); it.ng = f[3]; }
      else if (err2) { it.t = 'err2'; it.q = q.s; it.er = [[0].concat(q.err)]; it.ng = f[3]; }
      else if (p.type === 'rw') { it.t = 'rw'; it.q = q.s; it.tu = q.tu; it.dau = q.dau; it.cuoi = q.cuoi; it.a = [q.a].concat(q.khac); }
      else if (p.type === 'ins') { it.t = 'chip'; it.o = p.lua.map(l => l[0]); it.k = [it.o.indexOf(q.a)]; }
      else if (p.type === 'match') { const a = q.a; it.q = q.s; const tf = TF(a), hd = /^[ivx]+$/.test(a);
        if (tf) { it.t = 'chip'; it.o = tf; } else if (hd) { it.t = 'chip'; it.o = p.box.map(b => (/^([ivx]+)\.\s/.exec(b[1]) || [])[1]).filter(Boolean); } else if (/^[A-I]$/.test(a)) { it.t = 'chip'; it.o = p.paras.map(x => (/^([A-I])\.\s/.exec(plain(x)) || [])[1]).filter(Boolean); }
        else { it.t = 'fill'; it.a = [a]; }
        if (it.o) { it.k = [it.o.indexOf(a)]; if (it.k[0] < 0) loi.push(t + ' chip ' + q.n + ' ' + a + ' ' + it.o); }
        if (hd) { it.ng = HH[a] || f[3]; if (it.h) { it.box = p.box.map(b => b[1]).filter(x => /^[ivx]+\.\s/.test(x)).map(x => { const r = /^([ivx]+)\./.exec(x)[1]; return [x, HH[r] || '']; }); } } else if (f[3]) it.ng = f[3]; }
      else { it.t = p.type === 'fill' ? 'gap' : 'fill'; if (q.s) it.q = q.s; it.root = q.root || ''; it.a = q.a.split(' / ').concat((ALT[t] || {})[q.n] || []); it.ng = f[3]; }
      o.items.push(it); });
    // câu hỏi tổng hợp chung bài đọc với phần trước (Đồng Nai câu 70) → gộp
    if (/tổng hợp về bài/.test(p.ten)) { const pr = parts[parts.length - 1]; pr.items = pr.items.concat(o.items); if (o.vocab) pr.vocab = (pr.vocab || []).concat(o.vocab); return; }
    if (!o.items.length) delete o.items;
    parts.push(o);
  });
  const c = {}; parts.forEach(p => c[p.s] = (c[p.s] || 0) + 1); const d = {}; parts.forEach(p => { if (c[p.s] > 1) { d[p.s] = (d[p.s] || 0) + 1; p.s += ' ' + d[p.s]; } });
  const tong = parts.reduce((a, p) => a + (p.items || []).length, 0), viet = parts.filter(p => p.ty === 'write').length;
  const js = JSON.stringify({so: M.so, ten: M.ten, tong, viet, parts}); if (/\bMs\b|Springboard|bản gợi ý/.test(js)) loi.push(t + ' còn chữ nhắn Ms: ' + (/.{60}(?:\bMs\b|Springboard|bản gợi ý).{30}/.exec(js) || [''])[0]);
  fs.writeFileSync(OUT + 'de' + M.so + '.js', 'window.DE=' + js + ';\n'); DS.push([M.so, M.ten, tong, viet, parts.length]);
  console.log(`\n## Đề ${M.so} ${M.ten}: ${tong} câu + ${viet} bài viết, ${parts.length} phần`); parts.forEach(p => console.log('  ' + p.s + ' (' + (p.items || []).length + ') | ' + p.dir));
});
DS.sort((a, b) => a[0] - b[0]); fs.writeFileSync(OUT + 'ds.js', 'window.DS=' + JSON.stringify(DS) + ';\n');
console.log('\nLỖI:', loi.length); loi.forEach(x => console.log(' ! ' + x));

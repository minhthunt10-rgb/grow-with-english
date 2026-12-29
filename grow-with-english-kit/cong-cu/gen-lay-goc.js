/* Sinh trang ngu-phap-lay-goc/<id>/ từ file nguồn sách Lấy gốc (laygoc-cdNN.src.html) + lời giải trong cong-cu/lay-goc/<id>.js
   Chạy: node gen-lay-goc.js <thư mục _cong-cu/nguon> <id> [id...]   – đừng sửa tay data.js / index.html sinh ra. */
const fs = require('fs'), path = require('path');
const [NG, ...IDS] = process.argv.slice(2), KIT = path.join(__dirname, '..');
const ent = s => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const txt = s => ent(s.replace(/<!--[\s\S]*?-->/g, '').replace(/<\/?(b|u)>/g, m => m).replace(/<u>(.*?)<\/u>/g, '[$1]').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const wd = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function opts(s){ return txt(s).replace(/\{\{.*?\}\}/g, '').split(/\s*\b[A-D]\. /).slice(1).map(x => x.trim()); }
function cell(c){
  const dich = (c.match(/Dịch: (.*?)<\/span>/) || [])[1];
  c = c.replace(/<!--[\s\S]*?-->/g, '');
  const n = +(c.match(/^\s*(\d+)\./) || [])[1]; if(!n) return null;
  c = c.replace(/^\s*\d+\.\s*/, '');
  let m;
  if(m = c.match(/\{\{K:([A-D])\}\}/)){ const [q, o] = c.split('<br>'); return {n, t:'mcq', q:txt(q.replace(m[0], '')).replace(/_{3,}/, '___'), o:opts(o), k:'ABCD'.indexOf(m[1]), v:dich}; }
  if(m = c.match(/\{\{[MN]:(.*?)\}\}/)){
    const q = txt(c.replace(m[0], ''));
    const f = m[1].match(/^(.*?) → (.*)$/);
    if(!f) return {n, t:'write', q, a:[ent(m[1]).replace(/ \(years old\)/, ' years old')]};
    const to = f[2].replace(/ \(.*\)$/, ''), re = new RegExp("(?<![\\w'])" + wd(f[1]) + "(?![\\w'])"), goc = q.replace(/ ?\([^()]*:[^()]*\)/, '');
    if(!re.test(goc)) throw Error('Không thấy lỗi: ' + q);
    let full = goc.replace(re, to); const a = [full], d = full.split('– ').filter(Boolean); if(d.length > 1) a.unshift(d[d.length - 1].trim());
    return {n, t:'write', q, a, e0:f[1] + ' → ' + to + '. '};
  }
  const bl = [...c.matchAll(/\{\{(.*?)\}\}/g)]; if(!bl.length) return null;
  const vt = c.match(/^<b>(.*?)<\/b>/);
  const q = txt((vt ? c.replace(vt[0], '<u>' + vt[1] + '</u>') : c).replace(/\{\{.*?\}\}/, '___').replace(/\{\{(.*?)\}\}/g, '$1'));
  return vt ? {n, t:'fill', x:1, q, a:[bl[0][1]], e:'“' + vt[1] + '” viết tắt là “' + bl[0][1] + '”.'} : {n, t:'fill', q, a:[bl[0][1]]};
}
function doc(file){
  const h = fs.readFileSync(file, 'utf8');
  const T = [...h.matchAll(/<table class="pt"[\s\S]*?<\/table>/g)].map(m => { const o = {}; [...m[0].matchAll(/<td>([\s\S]*?)<\/td>/g)].forEach(c => { const x = cell(c[1]); if(x) o[x.n] = x; }); return o; });
  const TEST = {}, test = h.slice(h.indexOf('BÀI TEST TỔNG HỢP'));
  [...test.matchAll(/<p class="q">(\d+)\. (.*?)\{\{K:(.)\}\}<\/p>(?:<p class="line">(.*?)<\/p>)?/g)].forEach(m => {
    const k = 'ABCD'.indexOf(m[3]);
    TEST[m[1]] = m[4] ? {t:'mcq', q:txt(m[2]).replace(/_{3,}/, '___'), o:opts(m[4]), k} : {t:'mcq', q:txt(m[2].replace(/ \([A-D]\)/g, '')), o:[...m[2].matchAll(/<u>(.*?)<\/u>/g)].map(x => ent(x[1])), k};
  });
  [...test.matchAll(/<p class="line">(\d+)\. (.*?)\{\{K:(.)\}\}<\/p>/g)].forEach(m => { TEST[m[1]] = {t:'mcq', q:'Chỗ trống (' + m[1] + ')', o:opts(m[2]), k:'ABCD'.indexOf(m[3])}; });
  const TH = {}; h.split('<h2>').slice(1).forEach(s => { const m = s.match(/^([A-H])\. (.*?)<\/h2>([\s\S]*?)<p><b>Luyện tập/); if(m) TH[m[1]] = m[3].replace(/<table[^>]*>/g, '<div class="tw"><table class="tb">').replace(/<\/table>/g, '</table></div>').replace(/ width="[^"]*"/g, '').trim(); });
  return {T, TEST, TH};
}
/* lời giải: mỗi dòng "giải thích | dịch | đáp án khác ; đáp án khác".  Mã: i = chủ ngữ I · 1:X = số ít · n:X = số nhiều */
function giai(it, line){
  let [e = '', v = '', al = ''] = line.split('|').map(s => s.trim()); it = JSON.parse(JSON.stringify(it));
  const A = it.t === 'mcq' ? it.o[it.k] : it.a[0], be = (A.match(/\b(am not|isn't|aren't|am|is|are)\b/i) || /I'm not/.test(A) && [0, 'am not'] || [])[1], m = e.match(/^([1n]):(.*)$/);
  if(e === 'i') e = 'chủ ngữ là I → ' + be.toLowerCase() + '.';
  else if(m) e = '“' + m[2] + '” ' + (m[1] === '1' ? 'là số ít (một người / một vật)' : 'là số nhiều') + ' → ' + be.toLowerCase() + '.';
  if(e) it.e = (it.e0 || '') + e; else if(it.e0) it.e = it.e0.trim();
  if(it.e) it.e = it.e[0].toUpperCase() === it.e[0] || it.e0 ? it.e : it.e[0].toUpperCase() + it.e.slice(1);
  delete it.e0; delete it.n; if(v) it.v = v;
  if(al) it.a = it.a.concat(al.split(';').map(s => s.trim()));
  return it;
}
for(const id of IDS){
  const C = require('./lay-goc/' + id + '.js'), d = doc(path.join(NG, C.src)), pick = (o, ns) => ns.map(n => { if(!o[n]) throw Error(id + ': thiếu câu ' + n); return o[n]; });
  const parts = C.parts(d, pick).map(p => {
    const lines = p.giai.trim().split('\n'); const items = p.items;
    if(lines.length !== items.length) throw Error(id + ' · ' + p.s + ': ' + items.length + ' câu nhưng ' + lines.length + ' lời giải');
    /* p.lay = số thứ tự câu được giữ (theo danh sách đầy đủ); tiêu đề nhóm và số chỗ trống tự đánh lại */
    const lay = p.lay || items.map((_, i) => i + 1), out = lay.map(n => giai(items[n - 1], lines[n - 1])), moi = n => lay.indexOf(+n) + 1;
    const G = Object.keys(p.nhom || {}).map(Number);
    G.forEach((g, gi) => { const c = lay.filter(n => n >= g && n < (G[gi + 1] || 1e9)).map(moi); if(c.length) out[c[0] - 1].h = (G.length > 1 ? 'Câu ' + c[0] + (c.length > 1 ? '–' + c[c.length - 1] : '') + ': ' : '') + p.nhom[g].replace(/^Câu [\d–]+: /, ''); });
    Object.entries(p.doan || {}).forEach(([i, h]) => { out[moi(i) - 1].pass = h.replace(/\((\d+)\) ___/g, (m, n) => { if(!moi(n)) throw Error('thiếu chỗ trống ' + n); return '(' + moi(n) + ') ___'; }); });
    out.forEach((it, i) => { it.q = it.q.replace(/^Chỗ trống \(\d+\)/, 'Chỗ trống (' + (i + 1) + ')'); });
    out.forEach((it, i) => { if(!it.e || !it.v && it.t !== 'fill' && !/Chỗ trống/.test(it.q) || it.t === 'fill' && it.q.split('___').length !== 2 || it.t === 'mcq' && !(it.o.length >= 4 && it.k >= 0)) console.log('XEM LẠI', p.s, i + 1, JSON.stringify(it)); });
    out.forEach(it => { if(it.v && it.t === 'write' && /[à-ỹđ]/i.test(it.q.split('(')[0])) delete it.v; }); // câu dịch Việt → Anh: không lặp lại câu tiếng Việt
    return {s:p.s, t:p.t, th:p.th, items:out};
  });
  const tot = parts.reduce((n, p) => n + p.items.length, 0), dir = C.out ? path.join(KIT, C.out) : path.join(KIT, 'ngu-phap-lay-goc', id), nhan = C.nhan || 'Ngữ pháp lấy gốc', up = C.out ? '../' : '../../'; /* C.out = thư mục riêng ngoài ngu-phap-lay-goc (trang theo khối) */ fs.mkdirSync(dir, {recursive:true});
  fs.writeFileSync(path.join(dir, 'data.js'), '/* Sinh tự động bằng cong-cu/gen-lay-goc.js */\nwindow.LG = ' + JSON.stringify({id, nhan:C.nhan, name:C.name, unit:C.unit, parts}, null, 1) + ';\n');
  let head = fs.readFileSync(path.join(KIT, 'tong-on-hk1-lop7/index.html'), 'utf8').split('<section class="card info">')[0];
  head = head.replace(/<title>.*?<\/title>/, '<title>' + C.name + ' · ' + nhan + '</title>').replace(/"\.\.\//g, '"' + up).replace(/<a class="back".*?<\/a>/, '<a class="back" href="' + up + '#' + (C.menu || 'lay-goc') + '" data-gv hidden>← Kho bài tập · ' + nhan + '</a>')
    .replace(/<h1>.*?<\/h1>/, '<h1>' + C.name + '</h1>').replace(/(<h1>.*?<\/h1>\s*)<p>.*?<\/p>/, '$1<p>' + (C.dong || nhan + ' · ' + C.sub) + ' · ' + parts.length + ' phần, ' + tot + ' câu.</p>')
    .replace('</head>', '<style>details.thd{border:1.5px solid var(--line);border-radius:12px;padding:10px 14px;margin:8px 0}details.thd>summary{cursor:pointer}.thd table p{margin:0}.th .tb td b,.th p b{color:var(--orange)}</style>\n</head>');
  fs.writeFileSync(path.join(dir, 'index.html'), head + `<section class="card info">
  <label>Họ và tên học sinh *<input id="sName" autocomplete="name" placeholder="VD: Nguyễn Minh Anh"></label>
  <label>Lớp *<input id="sClass" placeholder="VD: ${C.lop || '6A1'}"></label>
  <p class="rule" id="rule"></p>
</section>
<section class="card" id="main"></section>
</div>
<script src="${up}config.js"></script>
<script src="data.js?v=2"></script>
<script src="${C.out ? '../ngu-phap-lay-goc/' : '../'}app.js?v=4"></script>
</body></html>
`);
  console.log(id, tot, 'câu:', parts.map(p => p.s + ' ' + p.items.length).join(' · '));
}

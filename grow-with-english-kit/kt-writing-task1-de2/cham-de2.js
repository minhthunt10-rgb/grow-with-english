/* Chấm Đề số 2 – HS nhìn biểu đồ, TỰ miêu tả số liệu (cô chốt 2026-12-10).
   CHAM2.judge(it, câu) → {ok, errs (lỗi nặng – trừ điểm), notes (lỗi nhẹ – không trừ), miss, spell, numErr, noHit}
   - Đúng NGHĨA: có đủ các ý kw (đối tượng, xu hướng tăng/giảm…), số liệu khớp biểu đồ (sai lệch ≤ 8%, viết 20,000 / 20 thousand đều được).
   - Ngữ pháp: chỉ lỗi NẶNG mới tính sai; lỗi nhẹ chỉ nhắc.
   Dùng bộ luật của ../kt-writing-task1/cham.js (window.CHAM). Từ khoá viết tắt trong kw/no: @UP @DOWN @STABLE @PEAK @LOW @CMP @NUM. */
(function(){
var C = window.CHAM, K = {};
var MAC = {
  UP:'rose|rise|rises|rising|upward|doubled|tripled|soared|surged|jumped|went up|go up|goes up|recovered|recovery|grew|climbed',
  DOWN:'fell|fall|falls|falling|downward|halved|plummeted|plunged|went down|go down|goes down|dipped|dip|shrank|lost|declining',
  STABLE:'stable|remained|levelled off|leveled off|little change|no change|not change|fluctuated|fluctuations?|fluctuating|fluctuate|steady at|changed little|same',
  PEAK:'peak|peaked|high|highest|top|maximum|reaching|reached',
  LOW:'low|lowest|bottomed out|bottom|minimum|smallest|least',
  CMP:'higher|lower|more|less|fewer|larger|smaller|bigger|greater|times|twice|double|triple|half|third|quarter|compared with|while|by contrast|than|same|equal|cheaper|more expensive',
  NUM:'(?!(?:19|20)\\d\\d(?: |$))\\d[\\d.]*%?'
};
function mac(s){ return String(s).replace(/@([A-Z]+)/g, function(m, k){ return MAC[k] ? '(?:' + MAC[k] + ')' : m; }); }
function kwRe(k){ return new RegExp('(^| )(?:' + mac(k).replace(/\bthe /g, '').replace(/\babout\b/g, 'around') + ')(?= |$)'); }

/* lỗi NẶNG (trừ điểm): dạng từ ADJ/ADV, be + V nguyên mẫu, sai thì, Despite + mệnh đề, After + V nguyên mẫu, ý kiến cá nhân */
var HEAVY = /TÍNH TỪ, không dùng trạng từ|TRẠNG TỪ \(đuôi -ly\)|Tính từ đứng TRƯỚC|Không dùng is\/are\/was\/were \+ động từ nguyên mẫu|QUÁ KHỨ ĐƠN|HIỆN TẠI HOÀN THÀNH|Sau Despite dùng DANH TỪ|V-ING \(rút gọn|ý kiến cá nhân/;

/* ---- số liệu ---- */
var cache = {};
function chartNums(ch){
  if(cache[ch.id]) return cache[ch.id];
  var vals = [], xs = [], diffs = {}, sums = {};
  ch.x.forEach(function(x){ (String(x).match(/\d+/g) || []).forEach(function(n){ xs.push(+n); }); });
  (String(ch.title).match(/\d+/g) || []).forEach(function(n){ xs.push(+n); });
  ch.s.forEach(function(s){ s.v.forEach(function(v){ vals.push(v); }); });
  vals.forEach(function(a){ vals.forEach(function(b){ diffs[Math.abs(a - b)] = 1; sums[a + b] = 1; }); });
  xs.forEach(function(a){ xs.forEach(function(b){ diffs[Math.abs(a - b)] = 1; }); });
  var o = {vals:vals, xs:xs, extra:Object.keys(diffs).concat(Object.keys(sums)).map(Number).filter(function(n){ return n > 0; })};
  return (cache[ch.id] = o);
}
/* sai lệch cho phép: 3% (đọc chính xác); có around / nearly / almost / over / just … thì 12% */
function near(n, list, approx){
  return list.some(function(v){ return [1, 1000, 1e6].some(function(k){ var t = v * k; return Math.abs(n - t) <= Math.max(0.5, (approx ? 0.12 : 0.03) * t); }); });
}
function seriesVals(ch, name){ var s = ch.s.filter(function(x){ return x.n === name; })[0]; if(!s) return []; var d = s.v.slice(); s.v.forEach(function(a){ s.v.forEach(function(b){ if(a !== b) d.push(Math.abs(a - b)); }); }); return d; }
/* tách số + đơn vị: "20 thousand" → 20000; bỏ năm */
function numTokens(v){
  var t = v.split(' '), out = [];
  t.forEach(function(w, i){
    var m = /^(\d+(?:\.\d+)?)%?$/.exec(w); if(!m) return;
    var n = +m[1], nx = t[i + 1] || '';
    if(nx === 'thousand') n *= 1000; else if(nx === 'million') n *= 1e6; else if(nx === 'billion') n *= 1e9;
    var pv = t[i - 1] || '';
    out.push({n:n, i:i, raw:w, next:nx, prev:pv, approx:/^(around|nearly|almost|over|just|under|roughly|approximately|about|than|exceeding)$/.test(pv), diff:pv === 'by' || /^(more|higher|lower|less|fewer|larger|smaller|greater|times|above|below)$/.test(t[i + (/^(thousand|million)$/.test(nx) ? 2 : 1)] || '')});
  });
  return out;
}
function checkNums(it, ch, v){
  var errs = [], N = chartNums(ch), toks = v.split(' ');
  var keys = it.pr ? Object.keys(it.pr) : [];
  var subjAt = [];
  toks.forEach(function(w, i){ keys.forEach(function(k){ if(new RegExp('^(?:' + k + ')$').test(w)) subjAt.push({i:i, k:k}); }); });
  numTokens(v).forEach(function(o){
    var n = o.n;
    if(/^(times|fold)$/.test(o.next) && n <= 20) return;            // bội số: 2.5 times
    if(N.xs.indexOf(n) >= 0) return;                                  // năm, nhóm tuổi
    if(n >= 1900 && n <= 2100) { errs.push('Năm ' + o.raw + ' không có trong biểu đồ.'); return; }
    if(!near(n, N.vals.concat(N.extra), o.approx)){ errs.push('Số liệu “' + o.raw + (o.next === 'thousand' || o.next === 'million' ? ' ' + o.next : '') + '” không khớp với biểu đồ.'); return; }
    if(!keys.length || o.diff) return;
    var before = null, after = null;
    subjAt.forEach(function(s){ if(s.i < o.i && o.i - s.i <= 12) before = s; if(s.i > o.i && s.i - o.i <= 5 && !after) after = s; });
    if(!before && !after) return;
    var cand = [];
    [before, after].forEach(function(s){ if(s) cand = cand.concat(seriesVals(ch, it.pr[s.k])); });
    /* chỉ báo sai khi số này là số liệu của ĐỐI TƯỢNG KHÁC (đọc nhầm đường/cột), còn tổng/hiệu… vẫn chấp nhận */
    var other = []; ch.s.forEach(function(s){ var mine = [before, after].some(function(x){ return x && it.pr[x.k] === s.n; }); if(!mine) other = other.concat(s.v); });
    if(!near(n, cand, o.approx) && near(n, other)){
      var who = it.pr[(before || after).k];
      errs.push('Số liệu “' + o.raw + '” không đúng với ' + who + ' (xem lại biểu đồ).');
    }
  });
  return errs;
}

K.judge = function(it, sentence){
  var r = {ok:false, errs:[], notes:[], miss:[], spell:[], numErr:[], noHit:false};
  var plainIt = {a:it.a, q:it.q, vocab:it.vocab};
  var j = C.judge(plainIt, sentence);
  r.spell = j.spell;
  if(!C.base(sentence)) return r;
  j.errs.forEach(function(e){ (HEAVY.test(e.why) ? r.errs : r.notes).push(e); });
  // văn bản đã chuẩn hoá (sửa lỗi gõ nhỏ theo từ điển câu mẫu)
  var t = C.base(sentence);
  r.spell.forEach(function(s){ t = (' ' + t + ' ').replace(' ' + s.bad + ' ', ' ' + s.fix + ' ').trim(); });
  var v = C.soft(t);
  (it.kw || []).forEach(function(k, i){ if(!kwRe(k).test(v)) r.miss.push(it.kh && it.kh[i] ? it.kh[i] : k); });
  if(it.no && new RegExp(mac(it.no)).test(v)) r.noHit = true;
  var ch = it._ch;
  if(ch && !it.noNum) r.numErr = checkNums(it, ch, v);
  r.ok = !r.miss.length && !r.numErr.length && !r.noHit && !r.errs.length;
  return r;
};
K.mac = mac;
window.CHAM2 = K;
})();

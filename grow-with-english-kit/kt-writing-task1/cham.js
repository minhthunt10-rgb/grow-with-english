/* Bộ chấm câu VIẾT cho Kiểm tra Writing Task 1.
   CHAM.judge(it, sentence) → {ok, errs:[{bad, fix, why}], miss:[nhãn ý còn thiếu], spell:[{bad, fix}], diff:{thieu, thua}, noHit}
   - Linh hoạt: chấp nhận từ đồng nghĩa (rose/increased/grew…), bỏ qua the/some/only, cách viết số (20,000 = 20000), lỗi gõ nhỏ.
   - Sai ngữ pháp thường gặp (Phần 6 tài liệu Task 1) → chỉ rõ chỗ sai, cách sửa, lí do; câu có lỗi ngữ pháp bị tính sai. */
(function(){
var C = {};

function base(s){
  s = ' ' + String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/é/g, 'e') + ' ';
  s = s.replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
       .replace(/'re\b/g, ' are').replace(/\b(it|that|there|he|she)'s\b/g, '$1 is').replace(/\bi'm\b/g, 'i am');
  s = s.replace(/(\d),(?=\d{3})/g, '$1').replace(/\s*(per ?cent)\b/g, '%').replace(/\s+%/g, '%');
  s = s.replace(/[.,!?;:"“”()$]/g, ' ').replace(/[-–—]/g, ' ').replace(/\bneighbour/g, 'neighbor')
       .replace(/\blevel+ed\b/g, 'levelled').replace(/\bstabiliz/g, 'stabilis');
  return s.replace(/\s+/g, ' ').trim();
}
C.base = base;

var SYN = [
  [/\b(increased|grew|climbed|rose)\b/g,'rose'],[/\b(increase|growth|grow|climb|rise)\b/g,'rise'],[/\b(increasing|growing|climbing|rising)\b/g,'rising'],
  [/\b(decreased|declined|dropped|fell)\b/g,'fell'],[/\b(decrease|decline|drop|fall)\b/g,'fall'],[/\b(decreasing|declining|dropping|falling)\b/g,'falling'],
  [/\b(dramatically|rapidly|sharply)\b/g,'sharply'],[/\b(dramatic|rapid|sharp)\b/g,'sharp'],
  [/\b(considerably|substantially|significantly)\b/g,'significantly'],[/\b(considerable|substantial|significant)\b/g,'significant'],
  [/\b(marginally|slightly)\b/g,'slightly'],[/\b(small|minor|slight)\b/g,'slight'],[/\b(gradually|steadily)\b/g,'steadily'],[/\b(gradual|steady)\b/g,'steady'],
  [/\b(saw|experienced|witnessed|underwent)\b/g,'witnessed'],[/\bwhereas\b/g,'while'],[/\bin contrast\b/g,'by contrast'],
  [/\b(approximately|about|roughly|around)\b/g,'around'],[/\b(unchanged|constant|stable)\b/g,'stable'],[/\bstayed\b/g,'remained'],
  [/\b(in comparison with|as opposed to|compared to)\b/g,'compared with'],[/\boverall it is clear that\b/g,'overall'],
  [/\bsmartphones?\b/g,'smartphone'],[/\bdigital cameras\b/g,'digital camera'],[/\b(was|were) the highest\b/g,'had the highest'],
  [/\b(made up|comprised)\b/g,'accounted for'],[/\b(make up|comprise)\b/g,'account for'],[/\b(makes up|comprises)\b/g,'accounts for'],
  [/\b(the|some|only|also|just)\b/g,' ']
];
function soft(s){ s = base(s); SYN.forEach(function(r){ s = s.replace(r[0], r[1]); }); return s.replace(/\s+/g, ' ').trim(); }
C.soft = soft;

/* ---------- lỗi gõ nhỏ ---------- */
function lev(a, b){
  if(Math.abs(a.length - b.length) > 2) return 9;
  var p = [], i, j; for(j = 0; j <= b.length; j++) p[j] = j;
  for(i = 1; i <= a.length; i++){ var q = [i]; for(j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
  return p[b.length];
}
/* các cặp khác nhau về NGỮ PHÁP, không được coi là lỗi gõ */
var GRAM = /^(rise|rose|risen|rises|fall|fell|fallen|falls|grow|grew|grown|show|shows|showed|was|were|is|are|has|have|had|than|that|then|this|these|those|its|it's|their|there|stand|stood|stands)$/;
function stem(w){ return w.replace(/(ically|ical|ally|ily|bly|ble|ly|al|ic|ies|es|s|ed|ing|d|e|y)$/, ''); }
function stemRel(a, b){ return a.indexOf(b) === 0 || b.indexOf(a) === 0 || stem(a) === stem(b); }
/* từ hay dùng trong Task 1 – để nhận ra lỗi gõ */
var VOC = 'increase increased decrease decreased decline declined fluctuation fluctuations fluctuated significant significantly considerable considerably substantial substantially dramatic dramatically gradual gradually steady steadily slight slightly sharply rapidly marginally moderately proportion percentage figure figures period between compared comparison contrast whereas although despite reaching reached overtook overtaken accounted approximately around respectively households spending expenditure illustrates compares information noticeable opposite upward downward trend witnessed experienced remained stable unchanged constant levelled bottomed peaked members visitors tourists students passengers countries attractions popular highest lowest';
function fixSpell(text, vocab){
  var spell = [];
  var out = text.split(' ').map(function(w){
    if(w.length < 5 || /\d/.test(w) || vocab[w] || GRAM.test(w)) return w;
    var best = null, bd = 9;
    Object.keys(vocab).forEach(function(v){
      if(v.length < 5 || GRAM.test(v) || stemRel(w, v)) return;
      var d = lev(w, v), lim = v.length >= 8 ? 2 : 1;
      if(d <= lim && d < bd){ bd = d; best = v; }
    });
    if(best){ spell.push({bad:w, fix:best}); return best; }
    return w;
  }).join(' ');
  return {text:out, spell:spell};
}

/* ---------- lỗi ngữ pháp thường gặp ---------- */
var ADJ = {sharply:'sharp', dramatically:'dramatic', significantly:'significant', considerably:'considerable', substantially:'substantial',
  slightly:'slight', steadily:'steady', gradually:'gradual', rapidly:'rapid', moderately:'moderate', marginally:'marginal', slowly:'slow'};
var ADV = {}; Object.keys(ADJ).forEach(function(k){ ADV[ADJ[k]] = k; }); ADV.small = 'slightly'; ADV.minor = 'slightly';
var PAST = {increase:'increased', rise:'rose', fall:'fell', decrease:'decreased', decline:'declined', drop:'dropped', grow:'grew', climb:'climbed',
  fluctuate:'fluctuated', account:'accounted', attract:'attracted', reach:'reached', stand:'stood', remain:'remained', change:'changed', peak:'peaked',
  go:'went', show:'showed', bottom:'bottomed', stay:'stayed', overtake:'overtook'};
var PR3 = {rises:'rose', increases:'increased', falls:'fell', decreases:'decreased', declines:'declined', drops:'dropped', grows:'grew', climbs:'climbed',
  fluctuates:'fluctuated', accounts:'accounted', attracts:'attracted', reaches:'reached', stands:'stood', remains:'remained', peaks:'peaked', stays:'stayed'};
var ING = {reach:'reaching', reached:'reaching', fall:'falling', fell:'falling', rise:'rising', rose:'rising', peak:'peaking', peaked:'peaking',
  increase:'increasing', increased:'increasing', drop:'dropping', dropped:'dropping', decline:'declining', declined:'declining', hit:'hitting', grew:'growing', grow:'growing'};
var TREND_N = 'rise|increase|growth|climb|fall|decrease|decline|drop|fluctuation|fluctuations|change|jump';
var TREND_V = 'rise|increase|fall|decrease|decline|drop|grow|climb|fluctuate';
var COUNT_N = /^(tourist|visitor|student|user|car|passenger|member|cyclist|household|house|book|employee|worker|customer|motorbike|bicycle|vehicle|person|child|boy|girl|man|woman|subscriber|reader|viewer|shopper|traveller|traveler|patient|teacher|resident|journey|accident|internet user)$/;
var IRR = {person:'people', child:'children', man:'men', woman:'women'};
var NOT_ADJ = /^(a|an|the|to|will|would|can|could|may|might|must|should|did|does|do|not|sharp|slight|steady|gradual|significant|dramatic|considerable|substantial|small|minor|rapid|moderate|further|another|this|that|no|any|some|overall|big|large|huge|major|marked|noticeable|slow|general|upward|downward)$/;

function rules(t, raw){
  var E = [], m, re;
  function add(bad, fix, why){ if(!E.some(function(e){ return e.bad === bad; })) E.push({bad:bad, fix:fix, why:why}); }
  // 1. a/an + trạng từ + danh từ
  re = new RegExp('\\b(a|an) (' + Object.keys(ADJ).join('|') + ') (' + TREND_N + ')\\b', 'g');
  while((m = re.exec(t))){ var aj = ADJ[m[2]]; add(m[0], (/^[aeiou]/.test(aj) ? 'an ' : 'a ') + aj + ' ' + m[3], 'Trước danh từ (' + m[3] + ') phải dùng TÍNH TỪ, không dùng trạng từ.'); }
  // 2. động từ + tính từ
  re = new RegExp('\\b(rose|increased|grew|climbed|fell|decreased|declined|dropped|fluctuated|rise|rises|increase|increases|fall|falls|decrease|decreases|decline|declines|drop|drops|grow|grows|fluctuate|fluctuates) (' + Object.keys(ADV).join('|') + ')\\b(?! (rise|increase|growth|fall|decrease|decline|drop|fluctuations?|change))', 'g');
  while((m = re.exec(t))){
    var pre = t.slice(0, m.index).trim().split(' ').pop();
    if(/^(a|an|the)$/.test(pre)) add(pre + ' ' + m[0], pre + ' ' + m[2] + ' ' + m[1], 'Tính từ đứng TRƯỚC danh từ: a/an + ADJ + N.');
    else add(m[0], m[1] + ' ' + ADV[m[2]], 'Sau động từ (' + m[1] + ') phải dùng TRẠNG TỪ (đuôi -ly), không dùng tính từ.');
  }
  // 3. be + động từ nguyên mẫu
  re = new RegExp('\\b(is|are|was|were|be) (' + Object.keys(PAST).join('|') + ')\\b', 'g');
  while((m = re.exec(t))){
    var nx = t.slice(m.index + m[0].length).trim().split(' ')[0];
    if(m[2] === 'go' && /^(up|down)$/.test(nx)) continue;
    add(m[0], PAST[m[2]], 'Không dùng is/are/was/were + động từ nguyên mẫu; chia động từ đúng thì (năm đã qua → quá khứ đơn): ' + PAST[m[2]] + '.');
  }
  // 4. The number of + N … are/were/have
  re = /\bthe number of ((?:(?!(?:who|that|which|was|is|has)\b)[\w']+ ){1,4})(are|were|have)\b/g;
  while((m = re.exec(t))){ var fx = {are:'is', were:'was', have:'has'}[m[2]]; add('the number of ' + m[1] + m[2], 'the number of ' + m[1] + fx, '“The number of + N số nhiều” → động từ chia SỐ ÍT: ' + m[2] + ' → ' + fx + '.'); }
  // 5. The number of + danh từ số ít
  re = /\b(?:the|a) number of ([a-z]+)(?: ([a-z]+))?/g;
  while((m = re.exec(t))){
    var w1 = m[1], w2 = m[2] || '', pre1 = COUNT_N.test(w2) && !COUNT_N.test(w1) ?w1 + ' ' : '', nn = pre1 ? w2 : w1;
    if(COUNT_N.test(nn)){ var pl = IRR[nn] || nn + 's'; add('number of ' + pre1 + nn, 'number of ' + pre1 + pl, '“The number of” + danh từ SỐ NHIỀU (thêm s).'); }
  }
  // 6. The graph show
  re = /\bthe (?:line |bar |pie )?(?:graph|chart|table|diagram|figure) (show|illustrate|compare|give|indicate|present|provide)\b/g;
  while((m = re.exec(t))){ add(m[0], m[0] + 's', 'Chủ ngữ số ít (the graph/chart/table) → động từ thêm s.'); }
  // 7. go up / go down
  re = /\b(go|goes|went|going|gone) (up|down)\b/g;
  while((m = re.exec(t))){ add(m[0], m[2] === 'up' ? 'rose / increased' : 'fell / decreased', 'Không dùng go up / go down trong bài viết; dùng rise – fall, increase – decrease.'); }
  // 8. Cặp giới từ trộn
  re = /\bfrom (\$?[\d.]+%?(?: [a-z]+)?) (at|by|and) (\$?[\d.]+%?)/g;
  while((m = re.exec(t))){ if(m[2] === 'by' && /^(19|20)\d\d$/.test(m[3])) continue; add(m[0], 'from ' + m[1] + ' to ' + m[3], 'Cặp giới từ cố định: from … to … (không trộn với ' + m[2] + ').'); }
  re = /\bbetween ([\d.$%]+) (to|at) ([\d.$%]+)/g;
  while((m = re.exec(t))){ add(m[0], 'between ' + m[1] + ' and ' + m[3], 'Cặp giới từ cố định: between … and ….'); }
  re = /\bin ((?:19|20)\d\d) (to) ((?:19|20)\d\d)\b/g;
  while((m = re.exec(t))){ add(m[0], 'from ' + m[1] + ' to ' + m[3] + ' / between ' + m[1] + ' and ' + m[3], 'Khoảng thời gian: from … to … hoặc between … and … (không dùng in … to …).'); }
  // 9. more/less than khi so sánh số liệu
  re = /\b(is|are|was|were) (more|less) than (?!\$?\d)/g;
  while((m = re.exec(t))){ add(m[1] + ' ' + m[2] + ' than', m[1] + ' ' + (m[2] === 'more' ? 'higher' : 'lower') + ' than', 'So sánh SỐ LIỆU dùng higher / lower, không dùng more / less.'); }
  // 10. higher than + danh từ (thiếu that of)
  re = /\b(higher|lower|larger|smaller|greater) than ([a-z]+)\b/g;
  while((m = re.exec(t))){
    var w = m[2], rest = t.slice(m.index + m[0].length).trim().split(' ')[0] || '';
    if(/^(that|those|in|at|before|after|expected|ever|any|it|its|previously|the|a|an)$/.test(w) || /'s$/.test(w) || /'s$/.test(rest)) continue;
    add(m[0], m[1] + ' than that of ' + w, 'So sánh hai số liệu: … ' + m[1] + ' than THAT OF + đối tượng 2 (so số liệu với số liệu).');
  }
  re = /\b(twice|times|double|half) than\b/g;
  while((m = re.exec(t))){ add(m[0], m[1] + ' that of', 'Bội số: twice / three times / half + THAT OF (không dùng than).'); }
  // 11. Despite + mệnh đề / despite of
  if(/\bdespite of\b/.test(t)) add('despite of', 'despite / in spite of', 'Despite không đi với of (in spite of mới có of).');
  var dm = /\bdespite\b([^,.;]*)/i.exec(String(raw || ''));
  m = null;
  if(dm && !/^\s*(?:(?:some|a|an|several|many) )?(?:[a-z]+ )?fluctuations?\b/i.test(dm[1]) && /\b(was|were|is|are|fluctuated|fluctuates|rose|fell|increased|decreased|declined|dropped|had|has|remained|stayed|changed)\b/i.test(dm[1])) m = ['despite' + dm[1].replace(/\s+$/, '').toLowerCase()];
  if(m) add(m[0], 'Despite + (some) + ADJ + N (vd: Despite some slight fluctuations, …) / hoặc Although + mệnh đề', 'Sau Despite dùng DANH TỪ / cụm danh từ, không dùng cả mệnh đề (S + V).');
  // 12. After / Before + động từ không -ing
  re = /\b(after|before) (reach|reached|fall|fell|rise|rose|peak|peaked|increase|increased|drop|dropped|decline|declined|hit|grew|grow)\b/g;
  while((m = re.exec(t))){
    var nx2 = t.slice(m.index + m[0].length).trim().split(' ')[0];
    if(/^(of|in|to)$/.test(nx2) && /^(rise|fall|increase|drop|decline|peak)$/.test(m[2])) continue;
    add(m[0], m[1] + ' ' + ING[m[2]], 'After / Before + V-ING (rút gọn khi cùng chủ ngữ).');
  }
  // 13. There were a / an
  re = /\bthere were (a|an)\b/g; while((m = re.exec(t))){ add(m[0], 'there was ' + m[1], 'Sau there là danh từ số ít (a/an …) → there WAS.'); }
  re = /\bthere was (?:(?:some|many|several) )?(?:[a-z]+ )?(fluctuations|increases|decreases|rises|falls|changes)\b/g; while((m = re.exec(t))){ add(m[0], m[0].replace('there was', 'there were'), 'Danh từ số nhiều (' + m[1] + ') → there WERE.'); }
  // 14. stood / peaked … thiếu at
  re = /\b(stood|stands|stand|peaked|peak|levelled off|bottomed out|remained stable|remained) (\$?\d[\d.%]*)/g;
  while((m = re.exec(t))){ add(m[0], m[1] + ' at ' + m[2], m[1] + ' + AT + số liệu.'); }
  // 14b. tăng/giảm + % mà thiếu by
  re = /\b(rose|fell|increased|decreased|declined|dropped|grew|climbed) (\d[\d.]*%)/g;
  while((m = re.exec(t))){ add(m[0], m[1] + ' by ' + m[2], 'Tăng / giảm THÊM bao nhiêu → dùng BY: ' + m[1] + ' by ' + m[2] + '.'); }
  // 15. Ý kiến cá nhân
  if((m = /\b(i think|in my opinion|i believe|i feel)\b/.exec(t))) add(m[0], '(bỏ ý kiến cá nhân)', 'Task 1 chỉ mô tả số liệu, không đưa ý kiến cá nhân.');
  // 16. a rise of the number → in
  re = new RegExp('\\b(' + TREND_N + ') of (the (?:number|price|percentage|proportion|figure|amount|sales))\\b', 'g');
  while((m = re.exec(t))){ add(m[0], m[1] + ' in ' + m[2], 'Danh từ chỉ xu hướng + IN + cái gì tăng/giảm (of chỉ dùng trước con số: a rise of 20%).'); }
  // 17. Thì: mốc thời gian đã qua mà dùng hiện tại
  var yrs = (t.match(/\b(19|20)\d\d\b/g) || []).map(Number);
  var future = /\b(will|expected|predicted|projected|forecast|likely)\b/.test(t) || yrs.some(function(y){ return y > 2025; });
  var since = /\bsince (19|20)\d\d\b/.test(t);
  if(yrs.length && !future && !since){
    var toks = t.split(' ');
    toks.forEach(function(w, i){
      var prev = toks[i - 1] || '', next = toks[i + 1] || '';
      if(PR3[w] && !NOT_ADJ.test(prev) && !/^(there|were|was)$/.test(prev)) add(w, PR3[w], 'Mốc thời gian đã qua → QUÁ KHỨ ĐƠN: ' + w + ' → ' + PR3[w] + '.');
      else if(new RegExp('^(' + TREND_V + ')$').test(w) && !NOT_ADJ.test(prev) && !/^(of|in|for|there|was|were|is|are|be|been|by)$/.test(prev) && prev && /^(from|to|by|sharply|slightly|significantly|steadily|gradually|dramatically|considerably|rapidly|substantially|marginally|between|around|at|in|over)$/.test(next))
        add(prev + ' ' + w, prev + ' ' + PAST[w], 'Mốc thời gian đã qua → QUÁ KHỨ ĐƠN: ' + w + ' → ' + PAST[w] + '.');
      else if((w === 'is' || w === 'are') && !/^(it|there|what|this|that)$/.test(prev) && !/^(expected|predicted|projected|likely|clear|noticeable|also)$/.test(next)) add(prev + ' ' + w, prev + ' ' + (w === 'is' ? 'was' : 'were'), 'Mốc thời gian đã qua → QUÁ KHỨ ĐƠN: ' + w + ' → ' + (w === 'is' ? 'was' : 'were') + '.');
    });
  }
  if(since){
    re = /\b(rose|increased|grew|fell|decreased|declined|dropped|doubled|tripled)\b/;
    if((m = re.exec(t)) && !/\b(has|have)\b/.test(t)) add(m[0], 'has/have + V3 (vd: have risen)', 'Since + mốc → HIỆN TẠI HOÀN THÀNH.');
  }
  // 18. Mạo từ thiếu trước tính từ + danh từ xu hướng: There was sharp rise
  re = new RegExp('\\b(there was|witnessed|saw|experienced|showed) (sharp|slight|steady|gradual|significant|dramatic|considerable|substantial|rapid|moderate) (rise|increase|fall|decrease|decline|drop|climb)\\b', 'g');
  while((m = re.exec(t))){ add(m[0], m[1] + ' a ' + m[2] + ' ' + m[3], 'Danh từ đếm được số ít cần a/an: ' + m[1] + ' A ' + m[2] + ' ' + m[3] + '.'); }
  return E;
}
C.rules = rules;

/* ---------- so sánh với câu mẫu: từ thiếu / thừa ---------- */
function diff(ans, model){
  var a = ans.split(' '), b = model.split(' '), i, j, L = [];
  for(i = 0; i <= a.length; i++){ L[i] = []; for(j = 0; j <= b.length; j++) L[i][j] = 0; }
  for(i = a.length - 1; i >= 0; i--) for(j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  var thua = [], thieu = []; i = 0; j = 0;
  while(i < a.length && j < b.length){ if(a[i] === b[j]){ i++; j++; } else if(L[i + 1][j] >= L[i][j + 1]) thua.push(a[i++]); else thieu.push(b[j++]); }
  while(i < a.length) thua.push(a[i++]); while(j < b.length) thieu.push(b[j++]);
  return {thieu:thieu, thua:thua, same:L[0][0]};
}

function kwRe(k){ return new RegExp('(^| )(?:' + k.replace(/\bthe /g, '').replace(/\babout\b/g, 'around') + ')(?= |$)'); }

C.judge = function(it, sentence){
  var r = {ok:false, errs:[], miss:[], spell:[], diff:null, noHit:false};
  var t0 = base(sentence);
  if(!t0) return r;
  // từ điển để sửa lỗi gõ: câu mẫu + câu đề + phần cho sẵn
  var vocab = {}; VOC.split(' ').forEach(function(w){ vocab[w] = 1; });
  [].concat(it.a || [], it.q || '', it.s || '', it.vocab || []).forEach(function(s){ base(s).split(' ').forEach(function(w){ if(w) vocab[w] = 1; }); });
  var sp = fixSpell(t0, vocab); r.spell = sp.spell;
  var t = sp.text;
  r.errs = rules(t, sentence);
  var v = soft(t);
  if(it.no && new RegExp(it.no).test(v)) r.noHit = true;
  var content;
  if(it.kw){
    it.kw.forEach(function(k, i){ if(!kwRe(k).test(v)) r.miss.push(it.kh && it.kh[i] ? it.kh[i] : k); });
    content = !r.miss.length;
  } else {
    var best = null;
    (it.a || []).forEach(function(m){ var d = diff(v, soft(m)); if(!best || d.thieu.length + d.thua.length < best.thieu.length + best.thua.length) best = d; });
    content = best && !best.thieu.length && !best.thua.length;
    if(!content && best) r.diff = best;
  }
  r.ok = content && !r.errs.length && !r.noHit;
  return r;
};

if(typeof window !== 'undefined') window.CHAM = C;
if(typeof module !== 'undefined') module.exports = C;
})();

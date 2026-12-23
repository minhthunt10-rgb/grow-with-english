/* Bộ chấm câu VIẾT LẠI CÂU – Ôn tập tổng hợp cuối HKI lớp 7 (chép on-tap-u5-lop7, thêm Because … so, more than, V-ing của đề này).
   CHAM.judge(it, sentence) → {ok, errs:[{bad, fix, why}], miss:[], spell:[{bad, fix}], diff:{thieu, thua}, noHit}
   - Linh hoạt: viết tắt (isn't = is not), bỏ qua the/very/really/only, số 40 = forty, What about = How about, Anh–Mỹ.
   - Bắt lỗi hay gặp ở lớp 7: prefer … than, How about/Let's/Why don't we + sai dạng động từ, Although … but,
     as + so sánh hơn + as, sai giới từ fond of / keen on / interested in, have to / has to, There is/are + many/much. */
(function(){
var C = {};
var NUM = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
function base(s){
  s = ' ' + String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"') + ' ';
  s = s.replace(/\b(is|are|do|does|did|was|were|have|has|could|should)nt\b/g, '$1 not').replace(/\b(cant)\b/g, 'cannot').replace(/\bwont\b/g, 'will not').replace(/\bdont\b/g, 'do not').replace(/\blets\b/g, "let's");
  s = s.replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/\bcan not\b/g, 'cannot').replace(/n't\b/g, ' not')
       .replace(/'re\b/g, ' are').replace(/\b(it|that|there|he|she|what|who)'s\b/g, '$1 is').replace(/\bi'm\b/g, 'i am')
       .replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/\blet us\b/g, "let's");
  s = s.replace(/(\d),(?=\d{3})/g, '$1').replace(/[.,!?;:"()]/g, ' ').replace(/[–—]/g, ' ').replace(/\bvietnam\b/g, 'viet nam');
  return s.replace(/\s+/g, ' ').trim();
}
C.base = base;
var SYN = [
  [/\bfavorite\b/g, 'favourite'], [/\bflavor\b/g, 'flavour'], [/\bkilometers\b/g, 'kilometres'], [/\bcolor/g, 'colour'],
  [/\bwhat about\b/g, 'how about'], [/\bhave not got\b/g, 'do not have'], [/\bhas not got\b/g, 'does not have'],
  [/\blikes (.+?) (?:the )?most\b/g, 'likes $1 best'],
  [/\b(\d+)\b/g, function(d){ return NUM[+d] || d; }], [/\bforty\b/g, '40'],
  [/\btravel(ing|ed)\b/g, 'travell$1'], [/\bpractic(e|es|ing|ed)\b/g, 'practis$1'], [/\b(likes?) (.+?) more than\b/g, '$1 $2 better than'], [/\bnot so (\w+) as\b/g, 'not as $1 as'],
  [/\b(the|very|really|only)\b/g, ' ']
];
function soft(s){ s = base(s); SYN.forEach(function(r){ s = s.replace(r[0], r[1]); }); return s.replace(/\s+/g, ' ').trim(); }
C.soft = soft;

var VB = ('cook make eat drink buy go visit decorate play study learn read watch have take finish wear meet clean help plant draw '
  + 'sing dance swim ride walk stay try bring prepare use do join start open close stop sit put get write listen collect travel').split(' ');
var DBL = {get:1, swim:1, stop:1, sit:1, put:1, begin:1};
function ing(v){ if(DBL[v]) return v + v.slice(-1) + 'ing'; if(/[^aeiou]e$/.test(v)) return v.slice(0, -1) + 'ing'; return v + 'ing'; }
var ING2V = {}; VB.forEach(function(v){ ING2V[ing(v)] = v; });
var VBre = VB.join('|'), INGre = Object.keys(ING2V).join('|');
var CMP = {bigger:'big', smaller:'small', newer:'new', older:'old', taller:'tall', cheaper:'cheap', larger:'large', longer:'long', better:'good', easier:'easy', faster:'fast', higher:'high', nicer:'nice'};

function rules(t){
  var E = [], seen = {};
  function add(bad, fix, why){ if(seen[bad]) return; seen[bad] = 1; E.push({bad:bad, fix:fix, why:why}); }
  var m;
  // 1. prefer … than
  if(!/\brather than\b/.test(t) && (m = t.match(/\bprefers? .+? (than)\b/))) add('prefer … than', 'prefer … to', 'Cấu trúc: prefer A TO B (không dùng than).');
  if((m = t.match(/^(my \w+|he|she|lan|nam|mai|minh) prefer\b/))) add(m[0], m[1] + ' prefers', 'Chủ ngữ ngôi 3 số ít → prefers.');
  // 2. How about / Let's / Why don't we
  if((m = t.match(new RegExp('\\bhow about (' + VBre + ')\\b')))) add('how about ' + m[1], 'how about ' + ing(m[1]), 'How about + V-ING.');
  if((m = t.match(new RegExp('\\bhow about to (' + VBre + ')\\b')))) add('how about to ' + m[1], 'how about ' + ing(m[1]), 'How about + V-ING (không dùng to).');
  if((m = t.match(new RegExp("\\blet's (" + INGre + ')\\b')))) add("let's " + m[1], "let's " + ING2V[m[1]], "Let's + V nguyên mẫu.");
  if((m = t.match(new RegExp("\\blet's to (" + VBre + ')\\b')))) add("let's to " + m[1], "let's " + m[1], "Let's + V nguyên mẫu (không có to).");
  if((m = t.match(new RegExp('\\bwhy do not we (' + INGre + '|to)\\b')))) add("why don't we " + m[1], "why don't we + V", "Why don't we + V nguyên mẫu?");
  // 2b. Because … so
  if(/^because\b.*\bso (?!that)/.test(t)) add('because … so', 'because …, (bỏ so)', 'Because đã nối hai mệnh đề, không dùng thêm so.');
  if((m = t.match(/\bas more (\w+) as\b/))) add(m[0], 'as ' + m[1] + ' as', 'as … as dùng TÍNH TỪ NGUYÊN MẪU, bỏ more.');
  // 3. Although … but
  if(/^although\b/.test(t) && /\bbut\b/.test(t)) add('although … but', 'although …, (bỏ but)', 'Although đã nối hai mệnh đề, không dùng thêm but.');
  if(/^although\b.*\bhowever\b/.test(t)) add('although … however', 'although …, …', 'Although và However không dùng cùng nhau.');
  // 4. as + so sánh hơn + as
  if((m = t.match(/\bas (\w+er) as\b/)) && CMP[m[1]]) add('as ' + m[1] + ' as', 'as ' + CMP[m[1]] + ' as', 'as … as dùng TÍNH TỪ NGUYÊN MẪU (' + CMP[m[1]] + '), không dùng dạng so sánh hơn.');
  if((m = t.match(/\bnot as (\w+) than\b/))) add('as ' + m[1] + ' than', 'as ' + m[1] + ' as', 'not as … AS (không dùng than).');
  // 5. giới từ đi kèm
  if((m = t.match(/\bfond (in|on|with|at)\b/))) add('fond ' + m[1], 'fond of', 'be fond OF.');
  if((m = t.match(/\bkeen (in|of|with|at)\b/))) add('keen ' + m[1], 'keen on', 'be keen ON.');
  if((m = t.match(/\binterested (on|of|with|at)\b/))) add('interested ' + m[1], 'interested in', 'be interested IN.');
  if((m = t.match(new RegExp('\\b(?:keen on|into|fond of|interested in) (' + VBre + ')\\b')))) add(m[0], m[0].replace(/\w+$/, ing(m[1])), 'Sau giới từ (on/of/in/into) động từ thêm -ING.');
  // 6. have to / has to
  if((m = t.match(/^(my (?:brother|sister|mother|father|dad|mum)|he|she|nam|lan|minh) have to\b/))) add(m[0], m[1] + ' has to', 'Chủ ngữ ngôi 3 số ít → HAS to.');
  if((m = t.match(/^(students|we|they|i|you) has to\b/))) add(m[0], m[1] + ' have to', 'Chủ ngữ số nhiều / I / you → HAVE to.');
  if((m = t.match(/\bha(?:ve|s) to (\w+(?:s|ed|ing))\b/)) && !/^(miss|pass|discuss|guess|cross|dress)$/.test(m[1]) && m[1] !== 'this') add('to ' + m[1], 'to + V nguyên mẫu', 'have/has to + ĐỘNG TỪ NGUYÊN MẪU.');
  // 7. There is/are + many/much/any
  if((m = t.match(/\bthere (is|was) not (many|a few)\b/))) add(m[0], 'there ' + (m[1] === 'is' ? 'are' : 'were') + ' not ' + m[2], 'many/a few + danh từ số nhiều → There ARE not …');
  if((m = t.match(/\bthere (are|were) not (much|a little)\b/))) add(m[0], 'there ' + (m[1] === 'are' ? 'is' : 'was') + ' not ' + m[2], 'much/a little + danh từ không đếm được → There IS not …');
  if((m = t.match(/\bthere (is|are) not (some)\b/))) add(m[0], 'there ' + m[1] + ' not any', 'Câu phủ định dùng ANY, không dùng some.');
  if((m = t.match(/\bthere is not any (eggs|apples|bananas|tomatoes|students|books)\b/))) add(m[0], "there aren't any " + m[1], 'Danh từ số nhiều → There ARE not any …');
  if((m = t.match(/\bthere are not any (sugar|milk|butter|rice|bread|water|salt|meat|cheese)\b/))) add(m[0], "there isn't any " + m[1], 'Danh từ không đếm được → There IS not any …');
  // 8. How much … cost
  if(/^how much does .+ costs\b/.test(t)) add('costs', 'cost', 'Sau does dùng động từ nguyên mẫu: cost.');
  if(/^how many is\b/.test(t)) add('how many', 'how much', 'Hỏi giá dùng How much.');
  return E;
}
C.rules = rules;

function lev(a, b){
  if(Math.abs(a.length - b.length) > 2) return 9;
  var p = [], i, j; for(j = 0; j <= b.length; j++) p[j] = j;
  for(i = 1; i <= a.length; i++){ var q = [i]; for(j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
  return p[b.length];
}
function stem(w){ return w.replace(/(ing|ies|es|s|ed|d|e|y|er)$/, ''); }
function stemRel(a, b){ return a.indexOf(b) === 0 || b.indexOf(a) === 0 || stem(a) === stem(b); }
function fixSpell(text, vocab){
  var spell = [];
  var out = text.split(' ').map(function(w){
    if(w.length < 5 || /\d/.test(w) || vocab[w]) return w;
    var best = null, bd = 9;
    Object.keys(vocab).forEach(function(v){
      if(v.length < 5 || stemRel(w, v)) return;
      var d = lev(w, v), lim = v.length >= 8 ? 2 : 1;
      if(d <= lim && d < bd){ bd = d; best = v; }
    });
    if(best){ spell.push({bad:w, fix:best}); return best; }
    return w;
  }).join(' ');
  return {text:out, spell:spell};
}
function diff(ans, model){
  var a = ans.split(' '), b = model.split(' '), i, j, L = [];
  for(i = 0; i <= a.length; i++){ L[i] = []; for(j = 0; j <= b.length; j++) L[i][j] = 0; }
  for(i = a.length - 1; i >= 0; i--) for(j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  var thua = [], thieu = []; i = 0; j = 0;
  while(i < a.length && j < b.length){ if(a[i] === b[j]){ i++; j++; } else if(L[i + 1][j] >= L[i][j + 1]) thua.push(a[i++]); else thieu.push(b[j++]); }
  while(i < a.length) thua.push(a[i++]); while(j < b.length) thieu.push(b[j++]);
  return {thieu:thieu, thua:thua};
}
C.judge = function(it, sentence){
  var r = {ok:false, errs:[], miss:[], spell:[], diff:null, noHit:false};
  var t0 = base(sentence);
  if(!t0) return r;
  var vocab = {};
  [].concat(it.a || [], it.q || '', it.s || '').forEach(function(s){ base(s).split(' ').forEach(function(w){ if(w) vocab[w] = 1; }); });
  var sp = fixSpell(t0, vocab); r.spell = sp.spell;
  var t = sp.text;
  r.errs = rules(t);
  var v = soft(t), best = null;
  (it.a || []).forEach(function(m){ var d = diff(v, soft(m)); if(!best || d.thieu.length + d.thua.length < best.thieu.length + best.thua.length) best = d; });
  var content = best && !best.thieu.length && !best.thua.length;
  if(!content && best) r.diff = best;
  r.ok = !!content && !r.errs.length;
  return r;
};
if(typeof window !== 'undefined') window.CHAM = C;
if(typeof module !== 'undefined') module.exports = C;
})();

/* Bộ chấm câu VIẾT – Ôn tập Unit 4 lớp 11 (danh động từ V-ing / to V).
   CHAM.judge(it, sentence) → {ok, errs:[{bad, fix, why}], miss:[], spell:[{bad, fix}], diff:{thieu, thua}, noHit}
   - Linh hoạt: bỏ qua the/some/very/really/also/just, help sb to V = help sb V, participate in = take part in,
     chính tả Anh–Mỹ (organize/organise, traveling/travelling, practicing/practising, program/programme), lỗi gõ nhỏ.
   - Bắt lỗi V-ing / to V thường gặp → chỉ rõ chỗ sai, cách sửa, lí do; câu có lỗi ngữ pháp bị tính sai. */
(function(){
var C = {};

function base(s){
  s = ' ' + String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"') + ' ';
  s = s.replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
       .replace(/'re\b/g, ' are').replace(/\b(it|that|there|he|she|what)'s\b/g, '$1 is').replace(/\bi'm\b/g, 'i am')
       .replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will');
  s = s.replace(/[.,!?;:"()]/g, ' ').replace(/[-–—]/g, ' ').replace(/\bvietnam\b/g, 'viet nam');
  return s.replace(/\s+/g, ' ').trim();
}
C.base = base;

var SYN = [
  [/\borganiz/g, 'organis'], [/\bapologiz/g, 'apologis'], [/\bpracticing\b/g, 'practising'], [/\bpracticed\b/g, 'practised'],
  [/\btravel(ing|ed|er|ers)\b/g, 'travell$1'], [/\bprograms?\b/g, function(m){ return m === 'program' ? 'programme' : 'programmes'; }],
  [/\bcenter\b/g, 'centre'], [/\bfavorite\b/g, 'favourite'],
  [/\bparticipating in\b/g, 'taking part in'], [/\bparticipated in\b/g, 'took part in'], [/\bparticipates in\b/g, 'takes part in'], [/\bparticipate in\b/g, 'take part in'],
  [/\b(1|2|3|4|5|6|7|8|9|10)\b/g, function(d){ return ['one','two','three','four','five','six','seven','eight','nine','ten'][+d - 1]; }],
  [/\bkids\b/g, 'children'], [/\bwhat about\b/g, 'how about'], [/\bi am sorry for\b/g, 'i apologise for'],
  [/\b(help|helps|helped|helping)((?: [a-z']+){0,3}) to (?=[a-z])/g, '$1$2 '],
  [/\b(the|some|only|also|just|really|very)\b/g, ' ']
];
function soft(s){ s = base(s); SYN.forEach(function(r){ s = s.replace(r[0], r[1]); }); return s.replace(/\s+/g, ' ').trim(); }
C.soft = soft;

/* ---------- động từ & dạng V-ing ---------- */
var VB = ('take join learn participate help volunteer study travel meet play visit promote protect apply attend speak make work organise organize '
  + 'raise represent live get go do read watch wear celebrate prepare share hold become discuss improve build develop exchange practise practice '
  + 'spend use wait lose see talk try eat stay win collect welcome invite pay understand respect finish rest leave argue complain smoke miss close '
  + 'bring buy give keep plant clean sing dance cook swim run write listen answer ask call care communicate cooperate explore experience find '
  + 'grow interact protest reduce save sell send show start teach tell think throw visit volunteer walk work be have').split(' ');
var VBP = {}; ('take join learn participate meet promote protect apply attend speak make organise organize raise represent live get go do read watch wear '
  + 'celebrate prepare hold become discuss improve build develop practise spend lose see eat stay win collect welcome invite pay understand finish leave '
  + 'argue complain smoke close bring buy give keep plant clean sing cook swim write listen answer communicate cooperate explore find reduce save sell send teach throw be have').split(' ').forEach(function(v){ VBP[v] = 1; });
var DBL = {get:1, run:1, swim:1, stop:1, plan:1, sit:1, put:1, shop:1, begin:1, set:1, cut:1, win:1, travel:1, control:1, chat:1, hit:1};
function ing(v){
  if(v === 'be') return 'being'; if(v === 'see') return 'seeing'; if(/ie$/.test(v)) return v.slice(0, -2) + 'ying';
  if(DBL[v]) return v + v.slice(-1) + 'ing';
  if(/[^aeiou]e$/.test(v) || /ue$/.test(v)) return v.slice(0, -1) + 'ing';
  return v + 'ing';
}
var ING2V = {}; VB.forEach(function(v){ ING2V[ing(v)] = v; });
var VBre = VB.join('|'), VBPre = Object.keys(VBP).join('|'), INGre = Object.keys(ING2V).join('|');

/* Động từ / cụm + V-ing */
var GV = 'enjoy|enjoys|enjoyed|avoid|avoids|avoided|consider|considers|considered|mind|minds|minded|suggest|suggests|suggested|'
  + 'practise|practises|practised|finish|finishes|finished|keep|keeps|kept|deny|denies|denied|admit|admits|admitted|imagine|imagines|imagined|'
  + 'miss|misses|missed|risk|risks|risked|delay|delays|delayed|postpone|postpones|postponed|cannot help|cannot stand|'
  + 'give up|gives up|gave up|given up|giving up|put off|puts off|look forward to|looks forward to|looking forward to|looked forward to|'
  + '(?:am|is|are|was|were|be|been|get|got|getting) used to|object to|objects to|objected to|the key to|'
  + 'it is no use|it is no good|it was no use|(?:is|was|be) worth|no point|discuss|discusses|discussed|mean|means|meant';
var GV_SET = GV;
/* Động từ + to V */
var TV = 'want|wants|wanted|decide|decides|decided|agree|agrees|agreed|hope|hopes|hoped|plan|plans|planned|refuse|refuses|refused|'
  + 'promise|promises|promised|offer|offers|offered|manage|manages|managed|fail|fails|failed|expect|expects|expected|intend|intends|intended|'
  + 'would like|afford|arrange|arranges|arranged|choose|chooses|chose|seem|seems|seemed|wish|wishes|wished|tend|tends|tended';
var TV_BARE = /^(decide|decides|decided|agree|agrees|agreed|hope|hopes|hoped|refuse|refuses|refused|promise|promises|promised|manage|manages|managed|fail|fails|failed|intend|intends|intended|would like|afford|want|wants|wanted|plan|plans|planned)$/;
/* Động từ + sb + to V */
var OV = 'allow|allows|allowed|advise|advises|advised|encourage|encourages|encouraged|ask|asks|asked|invite|invites|invited|persuade|persuades|persuaded|'
  + 'want|wants|wanted|tell|tells|told|force|forces|forced|teach|teaches|taught|remind|reminds|reminded|expect|expects|expected|would like|enable|enables|enabled';
var OBJ = 'me|us|you|him|her|them|students|people|children|young people|volunteers|everyone|members';
/* Tính từ / động từ + giới từ + V-ing */
var PREPF = {keen:'on', interested:'in', good:'at', fond:'of', tired:'of', capable:'of', afraid:'of', proud:'of',
  succeed:'in', succeeds:'in', succeeded:'in', insist:'on', insists:'on', insisted:'on', apologise:'for', apologises:'for', apologised:'for',
  thank:'for', thanks:'for', thanked:'for', prevent:'from', prevents:'from', prevented:'from'};

function rules(t){
  var E = [], m, re;
  function add(bad, fix, why){ bad = bad.trim(); if(!E.some(function(e){ return e.bad.indexOf(bad) >= 0 || bad.indexOf(e.bad) >= 0; })) E.push({bad:bad, fix:fix, why:why}); }
  // 1. Động từ/cụm cần V-ing nhưng dùng to V hoặc V nguyên mẫu
  re = new RegExp('\\b(' + GV_SET + ') ((?:not )?(?:to )?)(' + VBre + ')\\b', 'g');
  while((m = re.exec(t))){
    var g = m[1], v = m[3], neg = m[2].indexOf('not') === 0, hasTo = /to $/.test(m[2]);
    if(/^(mean|means|meant)$/.test(g) && hasTo) continue;           // mean to V = định làm – vẫn đúng
    if(!hasTo && !VBP[v] && /^(discuss|discusses|discussed|miss|misses|missed|keep|keeps|kept|practise|practises|practised|finish|finishes|finished|mean|means|meant|enjoy|enjoys|enjoyed)$/.test(g)) continue;   // work, help, use… có thể là danh từ
    var why = /to$/.test(g) ? '“' + g + '”: to ở đây là GIỚI TỪ → theo sau là V-ING.' : (/point|use|good|worth/.test(g) ? '“' + g + '” + V-ING.' : '“' + g.replace(/^(?:am|is|are|was|were|be|been) /, '') + '” + V-ING (không dùng to V / V nguyên mẫu).');
    add(g + ' ' + m[2] + v, g + ' ' + (neg ? 'not ' : '') + ing(v), why);
  }
  // 1b. spend + thời gian + to V / V
  re = new RegExp('\\b(spend|spends|spent) ((?:[a-z0-9]+ ){1,4}?)(to )?(' + VBPre + '|travel|study|visit|play|talk|volunteer)\\b', 'g');
  while((m = re.exec(t))){ if(/\bon $/.test(m[2])) continue; add(m[0], m[1] + ' ' + m[2] + ing(m[4]), 'spend + thời gian + V-ING (dành thời gian làm gì).'); }
  // 2. Giới từ + V nguyên mẫu
  re = new RegExp('\\b(in|at|of|on|for|about|without|before|after|by|from|instead of|despite|besides) (' + VBPre + ')\\b', 'g');
  while((m = re.exec(t))){
    add(m[0], m[1] + ' ' + ing(m[2]), 'Sau GIỚI TỪ (' + m[1] + ') động từ phải ở dạng V-ING.');
  }
  // 3. Động từ cần to V nhưng dùng V-ing (hoặc V nguyên mẫu)
  re = new RegExp('\\b(' + TV + ') (to )?(' + INGre + ')\\b', 'g');
  while((m = re.exec(t))){ add(m[0], m[1] + ' to ' + ING2V[m[3]], '“' + m[1] + '” + TO V (không dùng V-ing).'); }
  re = new RegExp('\\b(' + TV + ') (' + VBPre + ')\\b', 'g');
  while((m = re.exec(t))){ if(TV_BARE.test(m[1])) add(m[0], m[1] + ' to ' + m[2], '“' + m[1] + '” + TO V (thiếu to).'); }
  // 4. allow / encourage … + sb + V-ing / V
  re = new RegExp('\\b(' + OV + ') (' + OBJ + ') (' + INGre + '|' + VBPre + ')\\b', 'g');
  while((m = re.exec(t))){ var b4 = ING2V[m[3]] || m[3]; add(m[0], m[1] + ' ' + m[2] + ' to ' + b4, '“' + m[1] + ' + sb + TO V”.'); }
  re = new RegExp('\\b(let|lets|make|makes|made) (' + OBJ + ') to (' + VBre + ')\\b', 'g');
  while((m = re.exec(t))){ add(m[0], m[1] + ' ' + m[2] + ' ' + m[3], '“' + m[1] + ' + sb + V nguyên mẫu” (không có to).'); }
  // 5. suggest sb to V
  re = /\b(suggest|suggests|suggested) (me|us|him|her|them|you) to ([a-z]+)/g;
  while((m = re.exec(t))){ add(m[0], m[1] + ' ' + ing(m[3]) + ' / ' + m[1] + ' that ' + (m[2] === 'me' ? 'I' : m[2] === 'him' ? 'he' : m[2] === 'her' ? 'she' : m[2] === 'them' ? 'they' : m[2] === 'us' ? 'we' : 'you') + ' (should) ' + m[3], 'Không dùng suggest + sb + to V. Dùng suggest + V-ing hoặc suggest that + S + (should) + V.'); }
  re = /\b(suggest|suggests|suggested) to ([a-z]+)/g;
  while((m = re.exec(t))){ add(m[0], m[1] + ' ' + ing(m[2]), 'suggest + V-ING (không dùng to V).'); }
  // 6. Tính từ / động từ đi với giới từ: thiếu hoặc sai giới từ
  re = new RegExp('\\b(' + Object.keys(PREPF).join('|') + ')( you| me| us| him| her| them| students)? (?:(to|on|in|at|of|for|about|with|from) )?(' + INGre + '|' + VBPre + ')\\b', 'g');
  while((m = re.exec(t))){
    var key = m[1], pp = PREPF[key], ob = m[2] || '', used = m[3], w = m[4], vb = ING2V[w] || w;
    if(/^(thank|thanked|prevent|prevents|prevented)$/.test(key) && !ob) continue;   // cần tân ngữ: thank you, prevent students
    if(key === 'interested' && used === 'to') continue;          // interested to V – vẫn dùng được
    if(key === 'afraid' && used === 'to') continue;
    if(key === 'good' && used === 'for') continue;
    if(used === pp && ING2V[w]) continue;                        // đúng
    if(used === pp && !ING2V[w]) { add(m[0], key + ob + ' ' + pp + ' ' + ing(vb), 'Sau giới từ ' + pp + ' dùng V-ING.'); continue; }
    if(!used && !ING2V[w] && !VBP[w]) continue;
    add(m[0], key + ob + ' ' + pp + ' ' + ing(vb), '“' + key + (ob ? ' + sb' : '') + ' + ' + pp.toUpperCase() + ' + V-ing”' + (used ? ' (không dùng ' + used + ').' : ' (thiếu giới từ ' + pp + ').'));
  }
  // 7. V-ing làm chủ ngữ → động từ chia số ít
  var tk = t.split(' ');
  if(ING2V[tk[0]] || tk[0] === 'being'){
    var andBefore = false, modal = /^(to|can|cannot|could|will|would|should|may|might|must|does|do|did|not)$/;
    for(var i = 1; i < tk.length; i++){
      var w7 = tk[i], pr = tk[i - 1];
      if(w7 === 'and') andBefore = true;
      if(/^(is|was|has)$/.test(w7)) break;
      if(/^(are|were|have)$/.test(w7)){ if(!andBefore) add(pr + ' ' + w7, pr + ' ' + {are:'is', were:'was', have:'has'}[w7], 'V-ING làm CHỦ NGỮ → động từ chia SỐ ÍT (' + {are:'is', were:'was', have:'has'}[w7] + ').'); break; }
      if(/^(help|make|give|require|mean|take|bring|cost|open|need|become|keep|allow|enable|cause|lead|create|improve)$/.test(w7) && !modal.test(pr) && i > 1){
        if(!andBefore) add(pr + ' ' + w7, pr + ' ' + w7.replace(/(ch|sh|s|x)$/, '$1e') + 's', 'V-ING làm CHỦ NGỮ → động từ chia SỐ ÍT, thêm s/es: ' + w7 + ' → ' + w7.replace(/(ch|sh|s|x)$/, '$1e') + 's.');
        break;
      }
      if(/(s|ed)$/.test(w7) && /^(helps|makes|gives|requires|means|takes|brings|costs|opens|needs|becomes|keeps|allows|enables|causes|leads|creates|improves|helped|made|gave|required|meant|took|brought|opened|needed|became|kept|allowed|enabled|caused|led|created|improved)$/.test(w7)) break;
    }
  }
  // 8. Mạo từ / hiện tại hoàn thành: không bắt (để so với câu mẫu)
  return E;
}
C.rules = rules;

/* ---------- lỗi gõ nhỏ ---------- */
function lev(a, b){
  if(Math.abs(a.length - b.length) > 2) return 9;
  var p = [], i, j; for(j = 0; j <= b.length; j++) p[j] = j;
  for(i = 1; i <= a.length; i++){ var q = [i]; for(j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
  return p[b.length];
}
var GRAM = /^(spend|spent|their|there|these|those|which|while|where|whose|being|bring|brought|think|thing)$/;
function stem(w){ return w.replace(/(ation|ing|ies|es|s|ed|d|e|y)$/, ''); }
function stemRel(a, b){ return a.indexOf(b) === 0 || b.indexOf(a) === 0 || stem(a) === stem(b); }
var VOC = 'association cooperation community cultural culture culturally heritage identity integration member membership organise organising festival '
  + 'participant participate programme volunteer volunteering volunteers scholarship qualified awareness tolerance solidarity represent representatives '
  + 'delegates presentation celebration traditional costumes countries southeast malaysia thailand singapore indonesia philippines cambodia jakarta '
  + 'secretariat exchange exchanges important interested learning visiting joining meeting welcoming respecting differences peacefully together '
  + 'practicing traveling organize organizing organized organizer program programs center favorite apologize apologized '
  + 'collecting practising travelling insisted succeeded apologise looking forward avoid enjoy suggested finishing speech audience questions economy';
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

C.judge = function(it, sentence){
  var r = {ok:false, errs:[], miss:[], spell:[], diff:null, noHit:false};
  var t0 = base(sentence);
  if(!t0) return r;
  var vocab = {}; VOC.split(' ').forEach(function(w){ vocab[w] = 1; });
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

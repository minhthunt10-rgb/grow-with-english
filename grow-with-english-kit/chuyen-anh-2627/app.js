/* Đề chuyên Anh 2026–2027: mỗi phần một tab, nộp từng phần; nộp xong mới hiện đáp án chi tiết. Dữ liệu window.DE (cong-cu/gen-chuyen-anh.js). */
var SHEET_URL = window.GWE_SHEET_URL || '';
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function plain(s){ var d = document.createElement('div'); d.innerHTML = String(s).replace(/<br>/g, '\n'); return d.textContent; }
function u(s){ return String(s || '').replace(/_{3,}/g, '_______'); }
var L = 'ABCD', LT = 'ABCDEFGHIJKLMNOPQRST', D = window.DE, P = D ? D.parts : [], KEY = 'gwe-chuyen-anh-2627-de' + SO;
var S = {a:{}, tab:0, dn:{}, first:{}, sent:{}, rev:{}, fa:{}};
var TOTAL = D ? D.tong : 0, UNIT = D ? 'Khoi 9 - De chuyen Anh 2026-2027 so ' + SO + ' (' + D.ten + ')' : '';
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function load(){ try{ var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if(o && o.a){ S = o; ['dn','first','sent','rev','fa'].forEach(function(k){ S[k] = S[k] || {}; }); } }catch(e){} }
function saveWho(){ try{ localStorage.setItem('gwe-who', JSON.stringify({n:$('sName').value, c:$('sClass').value})); }catch(e){} }
function loadWho(){ try{ var o = JSON.parse(localStorage.getItem('gwe-who') || 'null'); if(o){ $('sName').value = o.n || ''; $('sClass').value = o.c || ''; } }catch(e){} }

/* ---------- chấm ---------- */
function norm(s){
  s = ' ' + String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/é/g, 'e') + ' ';
  s = s.replace(/\bcan't\b/g, 'cannot').replace(/\bcan not\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
       .replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/\bi'm\b/g, 'i am');
  s = s.replace(/[.,!?;:"“”()$]/g, ' ').replace(/[-–—]/g, ' ');
  return s.replace(/\s+/g, ' ').trim();
}
/* câu viết: thêm Anh–Mỹ, 's */
function soft(s){
  return norm(s).replace(/\b(it|that|there|he|she|what)'s\b/g, '$1 is').replace(/\b(\w{3,})(is|iz)(e|es|ed|ing|ation)\b/g, '$1is$3')
    .replace(/\b(fav|col|behavi|neighb|hon|lab)or/g, '$1our').replace(/\btravel(ing|ed|er)/g, 'travell$1').replace(/\bprogram\b/g, 'programme').replace(/\bcenter\b/g, 'centre');
}
function lev(a, b){ var p = [], i, j; for(j = 0; j <= b.length; j++) p[j] = j;
  for(i = 1; i <= a.length; i++){ var q = [i]; for(j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[b.length]; }
function diff(ans, model){
  var a = ans ? ans.split(' ') : [], b = model.split(' '), i, j, M = [];
  for(i = 0; i <= a.length; i++){ M[i] = []; for(j = 0; j <= b.length; j++) M[i][j] = 0; }
  for(i = a.length - 1; i >= 0; i--) for(j = b.length - 1; j >= 0; j--) M[i][j] = a[i] === b[j] ? M[i + 1][j + 1] + 1 : Math.max(M[i + 1][j], M[i][j + 1]);
  var thua = [], thieu = []; i = 0; j = 0;
  while(i < a.length && j < b.length){ if(a[i] === b[j]){ i++; j++; } else if(M[i + 1][j] >= M[i][j + 1]) thua.push(a[i++]); else thieu.push(b[j++]); }
  while(i < a.length) thua.push(a[i++]); while(j < b.length) thieu.push(b[j++]);
  return {thieu:thieu, thua:thua};
}
/* lỗi gõ nhỏ: từ dài ≥ 7 chữ, sai đúng 1 chữ, không phải khác đuôi từ → vẫn tính đúng, có nhắc */
function typo(ans, model){
  var a = ans.split(' '), b = model.split(' '), out = []; if(a.length !== b.length) return null;
  for(var i = 0; i < a.length; i++){ if(a[i] === b[i]) continue;
    if(b[i].length < 7 || a[i].charAt(0) !== b[i].charAt(0) || a[i].slice(-3) !== b[i].slice(-3) || lev(a[i], b[i]) > 1) return null;
    out.push([a[i], b[i]]); }
  return out.length === 1 ? out : null;
}
function rwJudge(it, v){
  var x = soft(v), d = soft(it.dau), c = soft(it.cuoi), C = [x];
  if(d && x.indexOf(d + ' ') === 0) C.push(x.slice(d.length + 1));
  if(c) C.slice().forEach(function(y){ if(y.length > c.length && y.slice(-c.length - 1) === ' ' + c) C.push(y.slice(0, -c.length - 1)); });
  var best = null, r = {ok:false, typo:null, diff:null, tu:false};
  it.a.forEach(function(m0){ var m = soft(m0); C.forEach(function(y){
    if(y === m) r.ok = true;
    else { var t = typo(y, m); if(t && !r.typo) r.typo = t; var df = diff(y, m), n = df.thieu.length + df.thua.length; if(!best || n < best.n) best = {n:n, d:df}; } }); });
  if(r.ok) r.typo = null; else if(r.typo) r.ok = true; else r.diff = best && best.d;
  if(it.tu && !r.ok && (' ' + norm(v) + ' ').indexOf(' ' + norm(it.tu) + ' ') < 0) r.tu = true;
  return r;
}
/* sửa lỗi: nhận cả khi em ghi dài/ngắn hơn đáp án (lying wake → lying awake; a → the) */
function rep(h, a, b){ var H = ' ' + h + ' ', i = H.indexOf(' ' + a + ' '); return i < 0 ? null : (H.slice(0, i) + ' ' + b + ' ' + H.slice(i + a.length + 2)).replace(/\s+/g, ' ').trim(); }
function errOk(ers, v){
  if(!v) return false; var m = norm(v.m), c = norm(v.c); if(/^(bo|bỏ|x|xoa|xóa)$/.test(c)) c = ''; if(!m) return false;
  return ers.some(function(e){ var M = norm(e[1]), C = norm(e[2]); return (m === M && c === C) || rep(M, m, c) === C || rep(m, M, C) === c; });
}
/* phần sửa lỗi đoạn văn: các dòng trả lời không cần đúng thứ tự → key[i] = dòng của em khớp lỗi i */
function errMap(pi, A){
  var its = P[pi].items, used = {}, map = its.map(function(){ return -1; });
  its.forEach(function(it, k){ for(var r = 0; r < its.length; r++){ if(!used[r] && errOk(it.er, A[pi + '-' + r])){ used[r] = 1; map[k] = r; break; } } });
  return map;
}
function right(pi, i, A){
  var it = P[pi].items[i], a = A[pi + '-' + i];
  if(it.t === 'mcq' || it.t === 'chip') return it.k.indexOf(a) >= 0;
  if(it.t === 'err') return errMap(pi, A)[i] >= 0;
  if(it.t === 'err2') return errOk(it.er, a);
  if(it.t === 'rw') return rwJudge(it, a).ok;
  var v = norm(a); return it.a.some(function(r){ return norm(r) === v; });
}
function answered(pi, i){ var it = P[pi].items[i], a = S.a[pi + '-' + i];
  if(it.t === 'mcq' || it.t === 'chip') return a !== undefined; if(it.t === 'err' || it.t === 'err2') return !!(a && norm(a.m) && String(a.c || '').trim()); return !!norm(a); }
function wc(s){ s = String(s || '').trim(); return s ? s.split(/\s+/).length : 0; }
function isW(p){ return p.ty === 'write'; }
function partScore(pi){ return P[pi].items.filter(function(x, i){ return right(pi, i, S.a); }).length; }
function partDone(pi){ return P[pi].items.filter(function(x, i){ return answered(pi, i); }).length; }
function summary(){ var r = {got:0, max:0, cnt:0}; P.forEach(function(p, pi){ if(S.first[pi] === undefined) return; r.cnt++; if(!isW(p)){ r.got += S.first[pi]; r.max += p.items.length; } }); return r; }

/* ---------- hiện đề ---------- */
function tabsHtml(){
  return '<nav class="tabs" role="tablist">' + P.map(function(p, pi){
    var lab, st = ''; if(isW(p)){ lab = S.first[pi] !== undefined ? '✓' : wc(S.a[pi + '-w']) + ' từ'; } else if(S.first[pi] !== undefined) lab = '✓ ' + S.first[pi] + '/' + p.items.length; else lab = partDone(pi) + '/' + p.items.length;
    if(S.first[pi] !== undefined) st = ' full';
    return '<button class="tab' + (pi === S.tab ? ' on' : '') + st + '" data-tab="' + pi + '" role="tab"><b>' + LT[pi] + '</b> ' + esc(p.s) + '<span>' + lab + '</span></button>'; }).join('') + '</nav>';
}
function updTabs(){ var t = document.querySelector('.tabs'); if(t) t.outerHTML = tabsHtml(); }
var KHEN = '🎉 Giỏi lắm, em đã hoàn thành phần này! Nhớ chụp ảnh màn hình kết quả gửi Ms. Minh Thư qua Zalo nhé.';
function passHtml(p, pi, done){
  if(!p.paras.length || isW(p)) return '';
  var c = 0, ps = done && p.paras2 ? p.paras2 : p.paras, h = '<div class="pass">' + (p.ttl ? '<p class="ptt">' + esc(p.ttl) + '</p>' : '');
  if(p.ty === 'err') return h + '<div class="lines">' + ps.map(function(x, i){ return '<i>' + (i + 1) + '</i><span>' + x + '</span>'; }).join('') + '</div></div>';
  return h + ps.map(function(x){
    if(p.ty === 'cloze4') x = x.replace(/(<b>\(\d+\)<\/b>) _{3,}/g, function(m, n){ var it = p.items[c], a = S.a[pi + '-' + c]; c++; return '<span class="gap' + (done ? ' ok' : '') + '">' + n + ' ' + (done ? it.o[it.k[0]] : a !== undefined ? it.o[a] : '______') + '</span>'; });
    else if(p.ty === 'fill') x = x.replace(/(<b>\(\d+[^<]*\)<\/b>) \{\{[^}]*\}\}/g, function(m, n){ var i = c++; return '<span class="gap">' + n + '</span> ' + inp(pi, i, done); });
    else if(p.ty === 'ins') x = x.replace(/(<b>\(\d+\)<\/b>) \{\{[^}]*\}\}/g, function(m, n){ var it = p.items[c], a = S.a[pi + '-' + c]; c++; return '<span class="gap' + (done ? ' ok' : '') + '">' + n + ' ' + (done ? '[' + it.o[it.k[0]] + '] ' + p.lua[it.k[0]][1] : a !== undefined ? '[' + it.o[a] + ']' : '______') + '</span>'; });
    return '<p>' + x + '</p>'; }).join('') + '</div>';
}
function inp(pi, i, done){ var it = P[pi].items[i], id = pi + '-' + i, ok = done && right(pi, i, S.a);
  return '<input class="blank' + (done ? (ok ? ' ok' : ' bad') : '') + '" data-id="' + id + '" value="' + esc(S.a[id] || '') + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"' + (done ? ' readonly' : '') + ' aria-label="Câu ' + it.n + '">' + (done && !ok ? ' <b class="gap ok">' + esc(it.a[0]) + '</b>' : ''); }
function einp(pi, i, done, line){ var it = P[pi].items[i], id = pi + '-' + i, a = S.a[id] || {}, cls = ''; if(done) cls = (line ? errMap(pi, S.a).indexOf(i) >= 0 : right(pi, i, S.a)) ? ' ok' : ' bad';
  function f(k, ph){ return '<input class="blank' + cls + (k === 'l' ? ' ln' : '') + '" data-id="' + id + '" data-f="' + k + '" value="' + esc(a[k] || '') + '" placeholder="' + ph + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"' + (done ? ' readonly' : '') + ' aria-label="Câu ' + it.n + ' ' + ph + '">'; }
  return '<div class="er">' + (line ? f('l', 'Dòng') : '') + f('m', 'Từ sai') + '→' + f('c', 'Sửa thành') + '</div>'; }
function keyText(it){ return it.t === 'mcq' ? it.k.map(function(k){ return L[k] + '. ' + plain(it.o[k]); }).join(' / ') : it.t === 'chip' ? it.o[it.k[0]] : it.er ? (it.er[0][0] ? 'Dòng ' + it.er[0][0] + ': ' : '') + it.er[0][1] + ' → ' + it.er[0][2] : it.t === 'rw' ? (it.dau + ' ' + it.a[0] + (/^[,.;?!]/.test(it.cuoi) || !it.cuoi ? '' : ' ') + it.cuoi).trim() : it.a[0]; }
function exHtml(pi, i){
  var it = P[pi].items[i], ok = right(pi, i, S.a), h = '<div class="ex' + (ok ? '' : ' bad') + '"><p class="ans">' + (ok ? '✓ Đúng · ' : '✗ ') + (it.t === 'rw' ? 'Câu mẫu: ' : 'Đáp án: ') + esc(keyText(it)) + (it.ng ? ' <span class="om" style="display:inline">(' + esc(it.ng.replace(/^\(|\)$/g, '')) + ')</span>' : '') + '</p>';
  if(it.t === 'rw'){ var j = rwJudge(it, S.a[pi + '-' + i]);
    if(j.typo) h += '<p class="fb spell">✏️ Chú ý chính tả: “' + esc(j.typo[0][0]) + '” → “' + esc(j.typo[0][1]) + '” (vẫn tính đúng).</p>';
    if(j.tu) h += '<p class="fb err">❌ Câu chưa dùng (hoặc đã đổi dạng) từ cho sẵn: ' + esc(it.tu) + '</p>';
    if(j.diff){ if(j.diff.thieu.length) h += '<p class="fb miss">➖ So với câu mẫu còn thiếu: “' + esc(j.diff.thieu.join(' ')) + '”</p>'; if(j.diff.thua.length) h += '<p class="fb miss">➖ Từ thừa hoặc viết khác câu mẫu: “' + esc(j.diff.thua.join(' ')) + '”</p>'; } }
  if(/^(rw|fill|gap)$/.test(it.t) && it.a.length > 1) h += '<p><span class="lb">Cách khác:</span> ' + it.a.slice(1).map(esc).join(' · ') + '</p>';
  if(it.cue && it.cue.length) h += '<p><span class="lb">Dấu hiệu:</span> ' + it.cue.map(function(c){ return '<b>' + esc(c[0].replace(/>/g, ' → ')) + '</b>' + (c[1] ? ' (' + esc(c[1].replace(/^\(|\)$/g, '')) + ')' : ''); }).join(' · ') + '</p>';
  if(it.e) h += '<p><span class="lb">Giải thích:</span> ' + it.e + '</p>';
  if(it.ho) h += '<p class="ho"><span class="lb">Họ từ:</span> ' + it.ho.map(function(w){ return '<span><b>' + esc(w[0]) + '</b> ' + esc(w[1] || '') + ': ' + esc(w[2] || '') + '</span>'; }).join('') + '</p>';
  if(it.ev) h += '<p><span class="lb">Dẫn chứng (' + esc(it.ev[0]) + '):</span> “' + esc(it.ev[1]) + '”</p>';
  if(it.v) h += '<p class="vi">Dịch: ' + esc(it.v) + '</p>';
  return h + '</div>';
}
function itemHtml(p, pi, i, done){
  var it = p.items[i], id = pi + '-' + i, a = S.a[id], h = '', no = '<span class="qn" id="c' + it.n + '">' + it.n + '</span>';
  if(it.h) h += '<p class="gsub">' + esc(it.h) + '</p>';
  if(it.h2) h += '<div class="pass"><p>' + esc(it.h2) + '</p></div>';
  if(it.box) h += '<div class="box2">' + it.box.map(function(b){ return '<p>' + b[0] + (done && b[1] ? ' <em>– ' + esc(b[1]) + '</em>' : '') + '</p>'; }).join('') + '</div>';
  h += '<div class="q">';
  if(it.t === 'gap'){ if(!done) return ''; return h + '<p class="qs">' + no + (it.root ? '<b>' + esc(it.root) + '</b> · ' : '') + 'Em điền: <b>' + esc(a || '') + '</b></p>' + exHtml(pi, i) + '</div>'; }
  if(it.t === 'mcq' || it.t === 'chip'){
    h += '<p class="qs">' + no + u(it.q || (it.t === 'chip' ? 'Chỗ trống (' + it.n + ')' : '')) + '</p><div class="' + (it.t === 'chip' ? 'chips' : 'opts') + '">' + it.o.map(function(o, j){
      var cls = 'opt'; if(done){ if(it.k.indexOf(j) >= 0) cls += ' right'; else if(a === j) cls += ' wrong'; } else if(a === j) cls += ' sel';
      return '<button class="' + cls + '" data-id="' + id + '" data-j="' + j + '"' + (done ? ' disabled' : '') + '>' + (it.t === 'mcq' ? '<b>' + L[j] + '.</b>' : '') + '<span class="ot">' + o + '</span>' + (done && it.om ? '<span class="om">' + esc(it.om[j]) + '</span>' : '') + '</button>'; }).join('') + '</div>';
  } else if(it.t === 'err'){ h += '<p class="qs">' + no + 'Lỗi thứ ' + (i + 1) + '</p>' + einp(pi, i, done, true) + '</div>'; return h;
  } else if(it.t === 'err2'){ h += '<p class="qs">' + no + it.q + '</p>' + einp(pi, i, done, false);
  } else if(it.t === 'fill'){ var q = /______/.test(it.q) ? it.q.replace('______', inp(pi, i, done)) : it.q + ' ' + inp(pi, i, done); h += '<p class="qs">' + no + q + (it.root ? ' <b class="gap">(' + esc(it.root) + ')</b>' : '') + '</p>';
  } else { var ok = done && right(pi, i, S.a);
    h += '<p class="qs">' + no + it.q + (it.tu ? ' <b class="gap" style="color:var(--orange)">(' + esc(it.tu) + ')</b>' : '') + '</p><div class="wbox"><span class="arr">→</span><div class="in' + (done ? (ok ? ' ok' : ' bad') : '') + '">' + (it.dau ? '<span class="st">' + esc(it.dau) + ' …</span>' : '') + '<textarea rows="1" data-id="' + id + '" autocomplete="off" autocapitalize="off" spellcheck="false"' + (done ? ' readonly' : '') + ' aria-label="Câu ' + it.n + '">' + esc(a || '') + '</textarea>' + (it.cuoi ? '<span class="st">… ' + esc(it.cuoi) + '</span>' : '') + '</div></div>'; }
  return h + (done ? exHtml(pi, i) : '') + '</div>';
}
function writeHtml(p, pi, done){
  var id = pi + '-w', a = S.a[id] || '';
  return '<div class="pass">' + p.paras.filter(function(x){ return !/HẾT|Thí sinh không/.test(x); }).map(function(x){ return '<p>' + x + '</p>'; }).join('') + '</div><textarea class="essay" data-id="' + id + '" data-essay="1" spellcheck="false"' + (done ? ' readonly' : '') + ' placeholder="Viết bài của em ở đây…" aria-label="Bài viết">' + esc(a) + '</textarea><p class="msg"><b id="wc">' + wc(a) + '</b> từ</p>'
    + (done ? '<h3>Gợi ý chấm và bài mẫu</h3><div class="gvb">' + (p.gv || []).map(function(x){ return '<p>' + x + '</p>'; }).join('') + '</div>' : '');
}
function render(){
  if(!(S.tab < P.length)) S.tab = 0;
  var pi = S.tab, p = P[pi], done = !!S.dn[pi], sm = summary(), w = isW(p), pass = passHtml(p, pi, done);
  var split = pass && /^(read|match|cloze4|ins)$/.test(p.ty); $('wrap').className = 'wrap' + (split ? ' wide' : '');
  var h = '<p class="lead">Đề có ' + P.length + ' phần, ' + TOTAL + ' câu' + (D.viet ? ' và phần viết' : '') + '. Làm xong một phần thì bấm <b>Nộp phần</b> ở cuối để xem đáp án chi tiết.' + (sm.cnt ? ' Đã nộp ' + sm.cnt + '/' + P.length + ' phần · đúng ' + sm.got + '/' + sm.max + ' câu.' : '') + '</p>' + tabsHtml();
  h += '<h3>' + LT[pi] + '. ' + esc(p.t) + '</h3><p class="lead">' + esc(p.dir) + '</p>';
  if(done) h += (w ? '' : '<div class="score"><span class="big">' + partScore(pi) + '/' + p.items.length + '</span><span class="msg">' + (S.rev[pi] ? 'Lần ôn lại' : 'Lần nộp chính') + ' · Điểm lần đầu gửi cô: ' + S.first[pi] + '/' + p.items.length + '</span></div>') + '<p class="msg ok" id="sendMsg">' + (S.rev[pi] ? '' : KHEN) + '</p>';
  if(p.ty === 'err') h += '<div class="note">Ghi số dòng, từ sai và từ sửa lại. Năm lỗi viết theo thứ tự nào cũng được. Nếu phải bỏ hẳn một từ thì ghi “bỏ” ở ô Sửa thành.</div>';
  if(p.ty === 'rw') h += '<div class="note">Không cần chép lại phần cho sẵn. Máy chấm theo câu mẫu: câu đúng mà khác mẫu thì em gửi Ms xem lại nhé.</div>';
  var qs = w ? writeHtml(p, pi, done) : '';
  if(p.lua) qs += '<div class="box2">' + p.lua.map(function(l){ return '<p><b>' + l[0] + '.</b> ' + l[1] + '</p>'; }).join('') + '</div>';
  if(!w) p.items.forEach(function(it, i){ qs += itemHtml(p, pi, i, done); });
  if(p.ty === 'err' && done){ qs += '<h3>5 lỗi trong bài</h3>'; p.items.forEach(function(it, i){ qs += '<div class="q"><p class="qs"><span class="qn">' + it.n + '</span>Dòng ' + it.er[0][0] + '</p>' + exHtml(pi, i) + '</div>'; }); }
  h += split ? '<div class="split"><div class="pcol">' + pass + '</div><div>' + qs + '</div></div>' : pass + qs;
  if(done && p.tom) h += '<div class="tom"><b>Ý chính:</b> ' + p.tom + '</div>';
  if(done && p.vocab) h += '<details class="voc" open><summary>Từ vựng trong phần này (' + p.vocab.length + ' từ)</summary><div class="vg">' + p.vocab.map(function(v){ return '<div><b>' + esc(v[0]) + '</b> ' + esc(v[1]) + ': ' + esc(v[2]) + '</div>'; }).join('') + '</div></details>';
  h += '<div class="row">' + (done ? '<button class="btn ghost" data-act="redo">' + (w ? 'Viết lại' : 'Làm lại phần này để ôn') + '</button>' : '<button class="btn" data-act="submit">Nộp phần ' + LT[pi] + '</button><span class="msg" id="subMsg"></span>');
  if(pi < P.length - 1) h += '<button class="btn' + (done ? '' : ' ghost') + '" data-tab="' + (pi + 1) + '">Phần tiếp: ' + esc(P[pi + 1].s) + ' →</button>';
  $('main').innerHTML = h + '</div>';
  $('pdfInfo').textContent = sm.cnt ? 'Đã nộp ' + sm.cnt + '/' + P.length + ' phần. File PDF ghi điểm, bài làm lần đầu, câu sai và đáp án (gửi cô hoặc phụ huynh).' : 'Nộp xong các phần rồi bấm nút này để tải file PDF bài làm.';
  [].forEach.call(document.querySelectorAll('.wbox textarea'), grow);
}
function grow(t){ t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }

/* ---------- nộp, gửi ---------- */
function send(pi){
  var sm = summary(); if(!SHEET_URL || !sm.max) return;
  var secs = [], sk = {}, skl = [], vt = [];
  P.forEach(function(p, k){ if(S.first[k] === undefined) return;
    if(isW(p)){ vt.push(p.t + ' ' + wc(S.fa[k + '-w']) + ' từ'); return; }
    secs.push({id:'p' + k, title:'Chuyên Anh · ' + p.s, score:S.first[k], max:p.items.length});
    var s = sk[p.k]; if(!s){ s = sk[p.k] = {k:p.k, got:0, max:0}; skl.push(s); } s.got += S.first[k]; s.max += p.items.length; });
  var pct = Math.round(sm.got / sm.max * 100);
  fetch(SHEET_URL, {method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify({name:$('sName').value.trim(), cls:$('sClass').value.trim(), unit:UNIT, latest:'p' + pi, sections:secs, total:sm.got, max:sm.max, pct:pct, skills:skl,
    comment:'Đề chuyên Anh số ' + SO + ' (' + D.ten + ') – đã nộp ' + sm.cnt + '/' + P.length + ' phần, ' + pct + '%' + (vt.length ? '. Phần viết: ' + vt.join(', ') + ' (chờ cô chấm)' : '') + '.'})})
    .then(function(){ S.sent[pi] = true; save(); })
    .catch(function(){ var m = $('sendMsg'); if(m && S.tab === pi){ m.className = 'msg warn'; m.innerHTML = 'Chưa gửi được (mất mạng?). <button class="btn ghost" data-act="resend">Gửi lại</button>'; } });
}
function submit(){
  var pi = S.tab, p = P[pi], msg = $('subMsg'), miss = [];
  function w(t){ msg.className = 'msg warn'; msg.textContent = t; }
  if(!$('sName').value.trim() || !$('sClass').value.trim()){ w('Em nhập họ tên và lớp ở trên trước nhé.'); $('sName').focus(); return; }
  if(isW(p)){ if(wc(S.a[pi + '-w']) < 30) return w('Bài viết còn quá ngắn, em viết thêm rồi nộp nhé.'); }
  else { p.items.forEach(function(it, i){ if(!answered(pi, i)) miss.push(it.n); }); if(miss.length) return w('Còn ' + miss.length + ' câu chưa làm: ' + miss.join(', ')); }
  S.dn[pi] = true; var ft = S.first[pi] === undefined;
  if(ft){ S.first[pi] = isW(p) ? 0 : partScore(pi); if(isW(p)) S.fa[pi + '-w'] = S.a[pi + '-w']; else p.items.forEach(function(it, i){ S.fa[pi + '-' + i] = S.a[pi + '-' + i]; }); }
  save(); render(); window.scrollTo({top:$('main').offsetTop - 10, behavior:'smooth'}); if(ft) send(pi);
}

/* ---------- PDF bài làm ---------- */
function ansText(it, a){ if(a === undefined || a === '') return '(bỏ trống)'; if(it.t === 'mcq') return L[a] + '. ' + plain(it.o[a]); if(it.t === 'chip') return it.o[a]; if(it.er) return (a.l ? 'dòng ' + a.l + ': ' : '') + (a.m || '') + ' → ' + (a.c || ''); return it.t === 'rw' ? (it.dau ? it.dau + ' … ' : '') + a : a; }
function reportHtml(){
  var sm = summary(), A = S.fa, diem = Math.round(sm.got / TOTAL * 100) / 10;
  var h = '<div class="rp"><div class="hd"><img src="../logo.png" alt=""><span class="g">Grow with English</span><span class="m">Tiếng Anh Ms. Minh Thư</span></div><h1>BÀI LÀM ĐỀ CHUYÊN ANH SỐ ' + SO + ' – ' + esc(D.ten.toUpperCase()) + '</h1><p class="sub">Đề thi vào lớp 10 chuyên Anh 2026–2027 · ' + P.length + ' phần, ' + TOTAL + ' câu</p>'
    + '<table><tr><th>Học sinh</th><td>' + esc($('sName').value.trim() || '…') + '</td><th>Lớp</th><td>' + esc($('sClass').value.trim() || '…') + '</td><th>Ngày</th><td>' + new Date().toLocaleDateString('vi-VN') + '</td></tr></table>'
    + '<p><span class="big" data-nopct>' + sm.got + '/' + TOTAL + ' câu</span> &nbsp;·&nbsp; quy ra thang 10: <b>' + diem.toFixed(1).replace('.', ',') + ' điểm</b>' + (D.viet ? ' (chưa tính phần viết)' : '') + (sm.cnt < P.length ? ' &nbsp;<span class="no">(mới nộp ' + sm.cnt + '/' + P.length + ' phần)</span>' : '') + '</p><table><tr><th>Phần</th><th>Nội dung</th><th>Đúng</th><th>Đạt 70%?</th></tr>';
  P.forEach(function(p, pi){ var f = S.first[pi], n = (p.items || []).length; h += '<tr><td>' + LT[pi] + '</td><td>' + esc(p.t) + '</td><td>' + (f === undefined ? '<span class="mu">chưa làm</span>' : isW(p) ? wc(A[pi + '-w']) + ' từ' : f + '/' + n) + '</td><td>' + (f === undefined ? '' : isW(p) ? 'cô chấm' : f / n >= .7 ? '<span class="ok">✓ Đạt</span>' : '<span class="no">✗ Chưa</span>') + '</td></tr>'; });
  h += '</table>';
  P.forEach(function(p, pi){ if(S.first[pi] === undefined) return;
    h += '<h2>' + LT[pi] + '. ' + esc(p.t) + (isW(p) ? '' : ' — ' + S.first[pi] + '/' + p.items.length) + '</h2>';
    if(isW(p)){ h += String(A[pi + '-w'] || '').split(/\n+/).map(function(x){ return '<p>' + esc(x) + '</p>'; }).join(''); return; }
    var mp = p.ty === 'err' ? errMap(pi, A) : null;
    p.items.forEach(function(it, i){ var ok = right(pi, i, A), bl = mp ? (mp[i] >= 0 ? ansText(it, A[pi + '-' + mp[i]]) : 'chưa tìm đúng lỗi này') : ansText(it, A[pi + '-' + i]);
      h += '<div class="pq"><p><b>' + it.n + '.</b> ' + esc(u(plain(it.q || ''))) + (it.root || it.tu ? ' (' + esc(it.root || it.tu) + ')' : '') + '</p><p class="' + (ok ? 'ok' : 'no') + '">' + (ok ? '✓ ' : '✗ ') + 'Bài làm: ' + esc(bl) + '</p>' + (ok ? '' : '<p>→ ' + (it.t === 'rw' ? 'Câu mẫu: ' : 'Đáp án: ') + esc(keyText(it)) + '</p><p class="mu">' + it.e + '</p>') + '</div>'; }); });
  return h + '<div class="gvnx"><b>Nhận xét của giáo viên:</b></div></div>';
}
function splitPages(rp){
  var MAXH = 940, kids = [].slice.call(rp.children), box = $('pdfBox'), pages = [], cur = [], used = 0;
  var hs = kids.map(function(k, i){ var nx = kids[i + 1]; return nx ? nx.offsetTop - k.offsetTop : rp.offsetHeight - 24 - k.offsetTop; });
  kids.forEach(function(k, i){
    if(cur.length && used + hs[i] > MAXH){
      var carry = [];
      while(cur.length && /^H[12]$/.test(cur[cur.length - 1].tagName)){ carry.unshift(cur.pop()); }
      if(cur.length) pages.push(cur);
      cur = carry; used = carry.reduce(function(s, x){ return s + hs[kids.indexOf(x)]; }, 0);
    }
    cur.push(k); used += hs[i];
  });
  if(cur.length) pages.push(cur);
  box.innerHTML = '';
  return pages.map(function(list){ var d = document.createElement('div'); d.className = 'rp'; list.forEach(function(k){ d.appendChild(k); }); box.appendChild(d); return d; });
}
function loadJs(src, ok){ var s = document.createElement('script'); s.src = src; s.onload = function(){ ok(true); }; s.onerror = function(){ ok(false); }; document.head.appendChild(s); }
function loadLib(cb){
  if(window.html2canvas && window.jspdf) return cb(true);
  loadJs('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', function(a){
    if(!a) return cb(false);
    loadJs('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', function(b){ cb(b && !!window.html2canvas && !!window.jspdf); });
  });
}
var IOS = /iP(ad|hone|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function printPdf(){
  var msg = $('pdfMsg');
  if(!summary().cnt){ msg.className = 'msg warn'; msg.textContent = 'Em chưa nộp phần nào.'; return; }
  $('pdfBox').innerHTML = reportHtml(); window.print();
}
function makePdf(){
  var msg = $('pdfMsg');
  if(!summary().cnt){ msg.className = 'msg warn'; msg.textContent = 'Em chưa nộp phần nào.'; return; }
  if(!$('sName').value.trim()){ msg.className = 'msg warn'; msg.textContent = 'Em nhập họ tên ở trên trước nhé.'; $('sName').focus(); return; }
  $('pdfBox').innerHTML = reportHtml();
  msg.className = 'msg'; msg.textContent = 'Đang tạo file PDF…';
  var fname = 'Bai lam De chuyen Anh so ' + SO + ' - ' + $('sName').value.trim().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^\w ]/g, '') + '.pdf';
  function fail(){ msg.className = 'msg warn'; msg.innerHTML = 'Chưa tạo được file. Em bấm <b>In / Lưu PDF</b> bên cạnh nhé.'; }
  loadLib(function(ok){
    if(!ok) return fail();
    /* Mỗi trang A4 vẽ thành 1 ảnh nhỏ riêng, vẽ xong giải phóng ngay: iPad/iPhone không vẽ nổi ảnh quá lớn (ra trang trắng). */
    var pages = splitPages($('pdfBox').firstChild), pdf = new window.jspdf.jsPDF({unit:'mm', format:'a4', orientation:'portrait'}), i = 0, SC = IOS ? 1.5 : 2;
    function next(){
      if(i >= pages.length){
        try{ pdf.save(fname); msg.className = 'msg ok'; msg.textContent = '✓ Đã tạo file ' + fname + (IOS ? ' – bấm nút Chia sẻ để lưu vào Tệp hoặc gửi Zalo.' : ''); }catch(e){ fail(); }
        return;
      }
      msg.textContent = 'Đang tạo file PDF… trang ' + (i + 1) + '/' + pages.length;
      window.html2canvas(pages[i], {scale:SC, useCORS:true, backgroundColor:'#ffffff', scrollX:0, scrollY:0, logging:false}).then(function(cv){
        var w = 198, h = cv.height * w / cv.width;
        if(i) pdf.addPage();
        pdf.addImage(cv.toDataURL('image/jpeg', 0.9), 'JPEG', 6, 8, w, h);
        cv.width = cv.height = 0; i++; setTimeout(next, 30);
      }, fail);
    }
    next();
  });
}
function goTab(t){ S.tab = t; save(); render(); window.scrollTo({top:$('main').offsetTop - 10, behavior:'smooth'}); }
document.addEventListener('click', function(e){
  var o = e.target.closest('.opt');
  if(o && !o.disabled){ S.a[o.dataset.id] = +o.dataset.j; save(); [].forEach.call(document.querySelectorAll('.opt[data-id="' + o.dataset.id + '"]'), function(b){ b.classList.toggle('sel', b === o); });
    var p = P[S.tab]; if(/^(cloze4|ins)$/.test(p.ty)){ var q = document.querySelector('.pass'), sc = q.parentNode.scrollTop; q.outerHTML = passHtml(p, S.tab, false); document.querySelector('.pass').parentNode.scrollTop = sc; }
    updTabs(); return; }
  var tb = e.target.closest('[data-tab]'); if(tb){ goTab(+tb.dataset.tab); return; }
  var b = e.target.closest('[data-act]'); if(!b) return;
  if(b.dataset.act === 'submit') submit();
  else if(b.dataset.act === 'redo'){ var pi = S.tab; if(!isW(P[pi])) P[pi].items.forEach(function(it, i){ delete S.a[pi + '-' + i]; }); S.dn[pi] = false; S.rev[pi] = true; save(); render(); window.scrollTo({top:$('main').offsetTop - 10, behavior:'smooth'}); }
  else if(b.dataset.act === 'resend') send(S.tab);
  else if(b.dataset.act === 'pdf') makePdf();
  else if(b.dataset.act === 'print') printPdf();
});
document.addEventListener('input', function(e){
  var t = e.target, d = t.dataset;
  if(d && d.id && D && !S.dn[S.tab]){
    if(d.f){ S.a[d.id] = S.a[d.id] || {}; S.a[d.id][d.f] = t.value; } else S.a[d.id] = d.essay ? t.value : t.value.replace(/\n/g, ' ');
    save(); if(d.essay) $('wc').textContent = wc(t.value); else if(t.tagName === 'TEXTAREA') grow(t); updTabs(); }
  if(t.id === 'sName' || t.id === 'sClass') saveWho();
});
document.addEventListener('keydown', function(e){ var t = e.target;
  if(e.key === 'Enter' && t.dataset && t.dataset.id && !t.dataset.essay){ e.preventDefault(); var all = [].slice.call(document.querySelectorAll('#main [data-id]:not(button)')), nx = all[all.indexOf(t) + 1]; if(nx) nx.focus(); } });
if(D){
  document.title = 'Đề ' + SO + ' – ' + D.ten + ' · Chuyên Anh vào 10 2026–2027';
  $('h1').textContent = 'Đề ' + SO + ' · Chuyên Anh vào lớp 10 – ' + D.ten;
  $('h2').textContent = 'Năm học 2026–2027 · ' + TOTAL + ' câu' + (D.viet ? ' + phần viết' : '') + ' · ' + P.length + ' phần · nộp bài có đáp án chi tiết';
  $('rule').innerHTML = 'Làm đủ các câu của một phần mới nộp được phần đó. Lần nộp đầu của mỗi phần được gửi cho cô; sau đó em có thể bấm <b>Làm lại phần này để ôn</b>.';
  load(); loadWho(); render();
} else {
  $('who').hidden = $('pdfCard').hidden = true; $('who').style.display = $('pdfCard').style.display = 'none';
  $('main').innerHTML = GV ? '<h3>10 đề</h3><div class="list">' + window.DS.map(function(d){ return '<a href="?de=' + d[0] + '">Đề ' + d[0] + ' – ' + esc(d[1]) + '<small>' + d[2] + ' câu' + (d[3] ? ' + ' + d[3] + ' bài viết' : '') + ' · ' + d[4] + ' phần</small></a>'; }).join('') + '</div>' : '<p>Em mở đúng link đề mà Ms gửi nhé.</p>';
}

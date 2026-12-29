/* Ngữ pháp lấy gốc: mỗi chủ điểm 1 trang (thư mục con), dữ liệu window.LG trong data.js.
   Mỗi tab = 1 phần, có lý thuyết thu gọn, nộp riêng từng phần (lần nộp đầu gửi cô). */
var SHEET_URL = window.GWE_SHEET_URL || '';
var D = window.LG, P = D.parts, L = 'ABCDEF', LT = 'ABCDEFGHIJKLMN', KEY = 'gwe-lay-goc-v2-' + D.id;
var S = {a:{}, tab:0, dn:{}, first:{}, sent:{}, rev:{}};
var TOTAL = P.reduce(function(n, p){ return n + p.items.length; }, 0);
var KHEN = '🎉 Giỏi lắm, em đã hoàn thành phần này! Nhớ chụp ảnh màn hình kết quả gửi Ms. Minh Thư qua Zalo nhé.';

function $(id){ return document.getElementById(id); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function fmt(s){ return esc(s).replace(/\[(.+?)\]/g, '<u>$1</u>'); }
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function load(){ try{ var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if(o && o.a){ S = o; ['dn','first','sent','rev'].forEach(function(k){ S[k] = S[k] || {}; }); } }catch(e){} }
function saveWho(){ try{ localStorage.setItem('gwe-who', JSON.stringify({n:$('sName').value, c:$('sClass').value})); }catch(e){} }
function loadWho(){ try{ var o = JSON.parse(localStorage.getItem('gwe-who') || 'null'); if(o){ $('sName').value = o.n || ''; $('sClass').value = o.c || ''; } }catch(e){} }

/* Chấm: không tính hoa/thường, dấu câu; viết tắt = viết đủ, TRỪ "Yes, I'm." và câu bắt viết tắt (x:1). */
function clean(s){ return String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?;:"“”()\-–—]/g, ' ').replace(/\s+/g, ' ').trim(); }
function norm(s){
  s = clean(s).replace(/\byes (\w+)'(m|s|re)$/, 'yes $1 viettat');
  s = s.replace(/\bamn't\b/g, 'amnt').replace(/\bcan't\b|\bcan not\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'m\b/g, ' am').replace(/'s\b/g, ' is');
  return s.replace(/\bcolor\b/g, 'colour').replace(/\bvietnam\b/g, 'viet nam').replace(/\bhanoi\b/g, 'ha noi').replace(/\bdanang\b/g, 'da nang').replace(/\s+/g, ' ').trim();
}
function syn(s){
  return norm(s).replace(/\bnot so (\w+) as\b/g, 'not as $1 as').replace(/\bfurther\b/g, 'farther').replace(/\bfurthest\b/g, 'farthest').replace(/\borganiz/g, 'organis').replace(/\bstudent\b/g, 'pupil').replace(/\b(mother|mom|mummy)\b/g, 'mum').replace(/\b(father|daddy)\b/g, 'dad').replace(/\bgrandfather\b/g, 'grandpa')
    .replace(/\bgrandmother\b/g, 'grandma').replace(/\b(little|small) sister\b/g, 'younger sister').replace(/\bgrade\b/g, 'class').replace(/\bschoolbag\b/g, 'school bag')
    .replace(/\bsoccer\b/g, 'football').replace(/\bo'clock\b/g, '').replace(/\s+/g, ' ').trim();
}
function rightAns(it, a){
  if(it.t === 'mcq') return a === it.k;
  if(it.re) return new RegExp(it.re).test(norm(a)); /* câu mở: chấm theo cấu trúc */
  var f = it.x ? clean : it.t === 'write' ? syn : norm, v = f(a);
  return !!v && it.a.some(function(r){ return f(r) === v; });
}
function thieuDau(it, a){ var g = function(s){ return clean(s).replace(/'/g, ''); }; return it.t !== 'mcq' && String(a || '').indexOf("'") < 0 && !/[’‘`´]/.test(a || '') && it.a.some(function(r){ return /'/.test(r) && g(r) === g(a); }); }

function X(pi, i){ return {it:P[pi].items[i], id:pi + '-' + i}; }
function isRight(x){ return rightAns(x.it, S.a[x.id]); }
function answered(x){ var a = S.a[x.id]; return x.it.t === 'mcq' ? a !== undefined : !!clean(a); }
function cnt(pi, f){ return P[pi].items.filter(function(it, i){ return f(X(pi, i)); }).length; }
function summary(){ var r = {got:0, max:0, cnt:0}; P.forEach(function(p, pi){ if(S.first[pi] !== undefined){ r.got += S.first[pi]; r.max += p.items.length; r.cnt++; } }); return r; }

function tabsHtml(){
  return '<nav class="tabs" role="tablist">' + P.map(function(p, pi){
    var tot = p.items.length, dn = S.first[pi] !== undefined;
    return '<button class="tab' + (pi === S.tab ? ' on' : '') + (dn ? ' full' : '') + '" data-tab="' + pi + '" role="tab"><b>' + LT[pi] + '</b> ' + esc(p.s) + '<span>' + (dn ? '✓ ' + S.first[pi] : cnt(pi, answered)) + '/' + tot + '</span></button>';
  }).join('') + '</nav>';
}
function updTabs(){ var t = document.querySelector('.tabs'); if(t) t.outerHTML = tabsHtml(); }

function render(){
  if(!(S.tab < P.length)) S.tab = 0;
  var pi = S.tab, p = P[pi], done = !!S.dn[pi], sm = summary();
  var h = '<p class="lead">Bài có ' + P.length + ' phần, ' + TOTAL + ' câu. Mỗi lần làm <b>một phần</b>, xong bấm <b>Nộp phần</b> ở cuối.'
    + (sm.cnt ? ' Đã nộp ' + sm.cnt + '/' + P.length + ' phần · đúng ' + sm.got + '/' + sm.max + ' câu.' : '') + '</p>' + tabsHtml();
  h += '<h3>' + LT[pi] + '. ' + esc(p.t) + '</h3>';
  if(p.th) h += '<details class="thd th"><summary>📘 <b>Lý thuyết cần nhớ</b> <span class="msg">bấm để xem / ẩn</span></summary>' + p.th + '</details>';
  if(done) h += '<div class="score"><span class="big">' + cnt(pi, isRight) + '/' + p.items.length + '</span><span class="msg">' + (S.rev[pi] ? 'Lần ôn lại' : 'Lần nộp chính') + ' · Điểm lần đầu gửi cô: ' + S.first[pi] + '/' + p.items.length + '</span></div>'
    + '<p class="msg ok" id="sendMsg">' + (S.rev[pi] ? '' : KHEN) + '</p>';
  p.items.forEach(function(it, i){
    if(it.h) h += '<h4 class="grp">' + esc(it.h) + '</h4>';
    if(it.pass) h += '<div class="pass"><p>' + esc(it.pass).replace(/\((\d+)\) ___/g, '<span class="gap">($1) ______</span>') + '</p></div>';
    var x = X(pi, i), id = x.id, ok = done && isRight(x), a = S.a[id], n = i + 1, st = done ? (ok ? ' ok' : ' bad') : '';
    var no = '<div class="q"><p class="qs"><span class="qn">' + n + '</span>', at = ' data-id="' + id + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"' + (done ? ' readonly' : '') + ' aria-label="Câu ' + n + '"';
    if(it.t === 'fill') h += no + fmt(it.q).replace('___', '<input class="blank' + st + '" value="' + esc(a || '') + '"' + at + '>') + '</p>';
    else if(it.t === 'mcq'){
      h += no + fmt(it.q).replace(/___/g, '_______') + '</p><div class="opts">' + it.o.map(function(o, j){
        var c = done ? (j === it.k ? ' right' : a === j ? ' wrong' : '') : a === j ? ' sel' : '';
        return '<button class="opt' + c + '" data-id="' + id + '" data-j="' + j + '"' + (done ? ' disabled' : '') + '><b>' + L[j] + '.</b>' + esc(o) + '</button>';
      }).join('') + '</div>';
    } else h += no + fmt(it.q) + '</p><div class="wbox"><span class="arr">→</span><div class="in' + st + '"><textarea rows="1"' + at + '>' + esc(a || '') + '</textarea></div></div>';
    if(done){
      h += '<div class="ex' + (ok ? '' : ' bad') + '"><p class="ans">' + (it.re ? (ok ? '✓ Đúng cấu trúc. Câu mẫu: ' : '✗ Chưa đúng cấu trúc. Câu mẫu: ') : ok ? '✓ Đúng: ' : '✗ Đáp án: ') + esc(it.t === 'mcq' ? L[it.k] + '. ' + it.o[it.k] : it.a[0]) + '</p>'
        + (!ok && thieuDau(it, a) ? '<p>✏️ Em viết thiếu dấu phẩy trên (\').</p>' : '')
        + (it.t !== 'mcq' && it.a.length > 1 ? '<p class="msg">Cũng đúng: ' + it.a.slice(1).map(esc).join(' · ') + '</p>' : '')
        + (it.e ? '<p><b>Giải thích:</b> ' + esc(it.e) + '</p>' : '') + (it.v ? '<p class="vi">Dịch: ' + esc(it.v) + '</p>' : '') + '</div>';
    }
    h += '</div>';
  });
  h += '<div class="row">' + (done ? '<button class="btn ghost" data-act="redo">Làm lại phần này để ôn</button>' : '<button class="btn" data-act="submit">Nộp phần ' + LT[pi] + '</button><span class="msg" id="subMsg"></span>')
    + (pi < P.length - 1 ? '<button class="btn' + (done ? '' : ' ghost') + '" data-tab="' + (pi + 1) + '">Phần tiếp: ' + esc(P[pi + 1].s) + ' →</button>' : '') + '</div>';
  $('main').innerHTML = h;
  [].forEach.call(document.querySelectorAll('textarea[data-id]'), grow);
}
function grow(t){ t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
function cuon(){ window.scrollTo({top:$('main').offsetTop - 10, behavior:'smooth'}); }

function send(pi){
  if(!SHEET_URL) return;
  var secs = [], sm = summary(), pct = Math.round(sm.got / sm.max * 100);
  P.forEach(function(p, k){ if(S.first[k] !== undefined) secs.push({id:'p' + k, title:LT[k] + '. ' + p.s, score:S.first[k], max:p.items.length}); });
  var payload = {name:$('sName').value.trim(), cls:$('sClass').value.trim(), unit:D.unit, latest:'p' + pi, sections:secs, total:sm.got, max:sm.max, pct:pct, skills:[{k:'np', got:sm.got, max:sm.max}],
    comment:(D.nhan || 'Ngữ pháp lấy gốc') + ' – ' + D.name + ': đã nộp ' + sm.cnt + '/' + P.length + ' phần, ' + pct + '%: ' + (pct >= 80 ? 'làm tốt.' : pct >= 50 ? 'cần xem lại giải thích các câu sai.' : 'cần học lại lý thuyết rồi làm lại.')};
  fetch(SHEET_URL, {method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(payload)})
    .then(function(){ S.sent[pi] = true; save(); if(S.tab === pi && !S.rev[pi] && $('sendMsg')){ $('sendMsg').className = 'msg ok'; $('sendMsg').textContent = KHEN; } })
    .catch(function(){ var m = $('sendMsg'); if(m && S.tab === pi){ m.className = 'msg warn'; m.innerHTML = 'Chưa gửi được (mất mạng?). <button class="btn ghost" data-act="resend">Gửi lại</button>'; } });
}
function submit(){
  var pi = S.tab, msg = $('subMsg'), miss = [];
  msg.className = 'msg warn';
  if(!$('sName').value.trim() || !$('sClass').value.trim()){ msg.textContent = 'Em nhập họ tên và lớp ở trên trước nhé.'; $('sName').focus(); return; }
  P[pi].items.forEach(function(it, i){ if(!answered(X(pi, i))) miss.push(i + 1); });
  if(miss.length){ msg.textContent = 'Còn ' + miss.length + ' câu chưa làm: ' + miss.join(', '); return; }
  var lanDau = S.first[pi] === undefined;
  S.dn[pi] = true;
  if(lanDau) S.first[pi] = cnt(pi, isRight);
  save(); render(); cuon();
  if(lanDau) send(pi);
}
document.addEventListener('click', function(e){
  var o = e.target.closest('.opt');
  if(o){ if(!o.disabled){ S.a[o.dataset.id] = +o.dataset.j; save(); [].forEach.call(document.querySelectorAll('.opt[data-id="' + o.dataset.id + '"]'), function(b){ b.classList.toggle('sel', b === o); }); updTabs(); } return; }
  var tb = e.target.closest('[data-tab]'); if(tb){ S.tab = +tb.dataset.tab; save(); render(); cuon(); return; }
  var b = e.target.closest('[data-act]'); if(!b) return;
  if(b.dataset.act === 'submit') submit();
  else if(b.dataset.act === 'resend') send(S.tab);
  else if(b.dataset.act === 'redo'){ var pi = S.tab; P[pi].items.forEach(function(it, i){ delete S.a[pi + '-' + i]; }); S.dn[pi] = false; S.rev[pi] = true; save(); render(); cuon(); }
});
document.addEventListener('input', function(e){
  var t = e.target;
  if(t.dataset.id && !S.dn[S.tab]){ S.a[t.dataset.id] = t.value.replace(/\n/g, ' '); save(); if(t.tagName === 'TEXTAREA') grow(t); updTabs(); }
  if(t.id === 'sName' || t.id === 'sClass') saveWho();
});
document.addEventListener('keydown', function(e){
  if(e.key !== 'Enter' || !e.target.dataset.id || e.target.tagName === 'BUTTON') return;
  e.preventDefault();
  var all = [].slice.call(document.querySelectorAll('input[data-id],textarea[data-id]')), nx = all[all.indexOf(e.target) + 1]; if(nx) nx.focus();
});
$('rule').innerHTML = 'Làm đủ các câu của một phần mới nộp được phần đó. Lần nộp đầu của mỗi phần được gửi cho cô; sau đó em có thể bấm <b>Làm lại phần này để ôn</b>.';
load(); loadWho(); render();
P.forEach(function(p, pi){ if(S.first[pi] !== undefined && !S.sent[pi] && $('sName').value.trim()) send(pi); });

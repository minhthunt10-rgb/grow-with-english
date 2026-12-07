// Link Web app của Google Apps Script — dùng chung cho mọi trang bài tập. Đổi link ở đây là mọi trang cùng đổi.
window.GWE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbzRal-BNznH4a2QhlMd1LodhORsPh0Strh5qz5ehNURytGos2yzJwzJCqIzBMfFVDFciQ/exec';

// Mục kết quả: điểm tổng (ô .big dạng "17/20") hiện thành "85%", số câu đúng ghi nhỏ bên dưới.
// Ô nào không muốn đổi thì thêm data-nopct.
(function(){
  function fix(){
    [].forEach.call(document.querySelectorAll('.big:not([data-nopct])'), function(el){
      var m = el.textContent.match(/^\s*(\d+)\s*\/\s*(\d+)\s*$/);
      if(!m || +m[2] === 0) return;
      el.innerHTML = Math.round(m[1] / m[2] * 100) + '%<small style="display:block;font-size:.38em;font-weight:600;opacity:.75;margin-top:4px">' + m[1] + '/' + m[2] + ' câu đúng</small>';
    });
  }
  var busy = false;
  function run(){ if(busy) return; busy = true; setTimeout(function(){ try{ fix(); }catch(e){} busy = false; }, 30); }
  function start(){ fix(); new MutationObserver(run).observe(document.body, {childList:true, subtree:true}); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

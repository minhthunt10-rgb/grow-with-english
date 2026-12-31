// Dựng wordform-chuyen9/data-NN.js từ cong-cu/wordform-nguon/<từ>-<đến>.txt + kho 3000 câu
// Dòng: đáp án|loại từ|nghĩa|giải thích|dịch|(tuỳ chọn) A=đáp án thêm · S=câu sửa · N=ghi chú · H = gợi ý chữ đầu ở Bài B
var fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
var src=fs.readFileSync(path.join(__dirname,'wordform-chuyen9-3000.txt'),'utf8').trim().split(/\r?\n/);
var hint=[],err=0,all={};
process.argv.slice(2).forEach(function(rng){
  var ab=rng.split('-').map(Number),L=fs.readFileSync(path.join(__dirname,'wordform-nguon',rng+'.txt'),'utf8').trim().split(/\r?\n/);
  if(L.length!==ab[1]-ab[0]+1){console.log('LỆCH SỐ DÒNG',rng,L.length);err++;}
  L.forEach(function(l,k){
    var n=ab[0]+k,p=l.split('|'),s=src[n-1],c=s.indexOf('|'),key=s.slice(0,c),m=s.slice(c+1).match(/^(.*?)\s*\(([^()]+)\)\s*$/);
    var ks=key.split(/\s*\/\s*|\s*[()]\s*/).filter(Boolean);
    if(ks[0]!==p[0]){console.log('LỆCH',n,ks[0],'≠',p[0]);err++;}
    var q=[m[1],ks,m[2],p[1],p[2],p[3],p[4]],note='';
    if(p.length<5)console.log('THIẾU',n);
    p.slice(5).forEach(function(x){
      if(x==='H')hint.push(n); else if(x[0]==='A')q[1].push(x.slice(2).replace('*',''));
      else if(x[0]==='S')q[0]=x.slice(2); else if(x[0]==='N')note=x.slice(2); else {console.log('?',n,x);err++;}});
    if(q[0].split('___').length!==2){console.log('CHỖ TRỐNG',n,q[0]);err++;}
    if(note)q.push(note);
    all[n]=q;
  });
});
var ns=Object.keys(all).map(Number).sort(function(a,b){return a-b;});
if(err)process.exit(1);
for(var i=0;i<ns.length;i+=60){
  var a=ns[i],b=ns[Math.min(i+59,ns.length-1)],f='data-'+String((a-1)/60+1).padStart(2,'0')+'.js';
  fs.writeFileSync(path.join(R,'wordform-chuyen9',f),'// Word Form Chuyên Anh 9 – câu '+a+'–'+b+' (Phần '+((a-1)/30+1)+'–'+Math.ceil(b/30)+')\n// [câu, [đáp án chấp nhận], từ gốc, loại từ, nghĩa từ, giải thích, dịch câu, ghi chú?]\nwindow.WF = (window.WF || []).concat([\n'+ns.slice(i,i+60).map(function(n){return JSON.stringify(all[n]);}).join(',\n')+'\n]);\n');
  console.log(f,a,b);
}
console.log('BHINT:',hint.join(','));

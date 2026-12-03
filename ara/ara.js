(function(){
  var n=(new URLSearchParams(location.search).get('n')||'').replace(/\D/g,'');
  var b=document.getElementById('btn'), t=document.getElementById('num');
  if(!n){document.getElementById('h').textContent='Numara yok';b.hidden=true;return;}
  var tel='tel:+'+n;
  b.href=tel; t.textContent='+'+n;
  location.href=tel;
})();

(function(){
var q=document.getElementById('q'),cards=[].slice.call(document.querySelectorAll('.card')),btns=[].slice.call(document.querySelectorAll('[data-f]')),cur='all';
function apply(){var t=(q&&q.value||'').toLowerCase().trim(),n=0;cards.forEach(function(c){var ok=(cur==='all'||c.getAttribute('data-'+cur)==='1')&&(!t||(c.getAttribute('data-text')||'').indexOf(t)>=0);c.hidden=!ok;if(ok)n++;});var k=document.getElementById('cnt');if(k)k.textContent=n;}
btns.forEach(function(b){b.addEventListener('click',function(){cur=b.getAttribute('data-f');btns.forEach(function(x){x.classList.toggle('on',x===b);});apply();});});
if(q)q.addEventListener('input',apply);
[].slice.call(document.querySelectorAll('button.copy')).forEach(function(b){b.addEventListener('click',function(){var t=b.getAttribute('data-copy'),o=b.textContent;if(!navigator.clipboard)return;navigator.clipboard.writeText(t).then(function(){b.textContent=b.getAttribute('data-done');setTimeout(function(){b.textContent=o;},1500);},function(){});});});
})();
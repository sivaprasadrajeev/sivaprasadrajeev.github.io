(function(){
// crushing plant
var told=document.getElementById('told');
if(told){var st=[].slice.call(document.querySelectorAll('.stn'));
var pick=function(s){st.forEach(function(o){o.setAttribute('aria-pressed',o===s)});told.children[0].textContent=s.dataset.name;told.children[1].textContent=s.dataset.text};
st.forEach(function(s){s.addEventListener('click',function(){pick(s)});s.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(s)}})})}
// enlarge drawings
var d=document.querySelector('dialog');
if(d&&d.showModal){var im=d.querySelector('img'),cap=d.querySelector('span');
document.querySelectorAll('.sheets button').forEach(function(b){b.addEventListener('click',function(){var i=b.querySelector('img');im.src=i.src;im.alt=i.alt;cap.textContent=i.alt;d.showModal()})});
d.addEventListener('click',function(e){if(e.target===d)d.close()})}
// range comparison
var t=document.querySelector('.trip');
if(t){var btn=t.querySelector('button'),out=t.querySelector('output'),note=t.querySelector('.say'),car=t.querySelector('.car'),done=t.querySelector('.done'),now=170,timer;
var X=function(k){return 1200*k/400};
var set=function(on){t.classList.toggle('on',on);var to=on?376:170,from=now,t0=performance.now();btn.textContent=on?'Unhitch the fuel cell':'Hitch the fuel cell trailer';
note.textContent=on?'With the trailer: the 50 kW fuel cell recharges the battery on the move, so one journey stretches to about 376 km.':'Battery only: the 1,500 kg car covers 170 km before the charge drops to 20%.';
car.style.transform='translateX('+(X(to)-112)+'px)';done.style.width=X(to)+'px';clearInterval(timer);
timer=setInterval(function(){var k=Math.min(1,(performance.now()-t0)/1800),e=1-Math.pow(1-k,3);now=Math.round(from+(to-from)*e);out.textContent=now+' km';if(k===1)clearInterval(timer)},30)};
btn.addEventListener('click',function(){set(!t.classList.contains('on'))})}
})();

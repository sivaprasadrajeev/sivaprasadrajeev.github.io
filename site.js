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
// Hailstone videos: load the YouTube player only when asked
document.querySelectorAll('[data-yt]').forEach(function(b){b.addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0&playsinline=1';f.title=b.getAttribute('aria-label').replace('Play video: ','');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';b.replaceWith(f);f.focus()})});
})();

/* if the script stops or never arrives, show the page anyway */
function bootOff(){document.body&&document.body.classList.remove('boot')}
setTimeout(bootOff,8000);window.addEventListener('error',function(e){if(e.message)bootOff()});
window.addEventListener('error',function(e){try{var d=document.getElementById('errbar');if(!d){d=document.createElement('div');d.id='errbar';d.setAttribute('role','alert');document.body.appendChild(d)}d.textContent='حدث خطأ في التحميل — جرّب تحديث الصفحة / Loading error — please refresh. ('+(e.message||'')+')'}catch(_){}});

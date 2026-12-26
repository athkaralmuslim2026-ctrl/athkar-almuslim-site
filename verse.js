/* share button on the verse pages: hands the ready video to WhatsApp and the like (phones only; elsewhere the save link stays) */
(function(){try{if(!navigator.canShare||!navigator.canShare({files:[new File(["x"],"a.mp4",{type:"video/mp4"})]}))return}catch(e){return}
document.querySelectorAll("[data-share]").forEach(function(b){b.hidden=false;var f=null,src=b.dataset.share,name=src.split("/").pop();
 function send(){navigator.share({files:[f],text:b.dataset.text}).catch(function(e){if(e&&e.name==="NotAllowedError")b.classList.add("rdy")})}
 b.addEventListener("click",function(){if(f)return send();b.disabled=true;b.style.opacity=.6;fetch(src).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(x){f=new File([x],name,{type:"video/mp4"});b.disabled=false;b.style.opacity="";send()}).catch(function(){b.disabled=false;b.style.opacity="";location.href=src})})})})();

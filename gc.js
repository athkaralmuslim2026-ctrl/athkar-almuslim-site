/* anonymous, cookie-free page counts for athkar-almuslim.org (GoatCounter). The Android app never loads this. */
(function(){var E='https://athkar.goatcounter.com/count';
if(location.hostname!=='athkar-almuslim.org')return;
var ua=navigator.userAgent||'';if(navigator.webdriver||/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(ua))return;
var ref=document.referrer||'';try{if(ref&&new URL(ref).hostname===location.hostname)ref=''}catch(e){ref=''}
var last='';
function path(){var h=(location.hash||'').replace(/^#/,'').split('?')[0];return (location.pathname==='/'&&h)?'/app/'+h:location.pathname}
function send(r){var p=path();if(p===last)return;last=p;
 var q='p='+encodeURIComponent(p)+'&t='+encodeURIComponent(document.title)+'&r='+encodeURIComponent(r)+'&s='+encodeURIComponent([screen.width,screen.height,window.devicePixelRatio||1].join(','))+'&b=0&rnd='+Math.random().toString(36).slice(2);
 var i=new Image();i.src=E+'?'+q}
send(ref);
if(location.pathname==='/')addEventListener('hashchange',function(){send('')});
})();

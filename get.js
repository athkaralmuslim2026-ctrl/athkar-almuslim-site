/* /get — the short address and QR code printed on shared cards and videos.
   Android phones go to Google Play (Play Console shows how many installs came from cards, videos or the QR code); everyone else goes to the website. */
(function(){
 var q=/[?&]s=(card|video)\b/.exec(location.search),m=q?q[1]:'qr';
 var play='https://play.google.com/store/apps/details?id=com.Athkar.Almuslim&referrer='+encodeURIComponent('utm_source=share&utm_medium='+m);
 var a=document.getElementById('play');if(a)a.href=play;
 if(/bot|crawl|spider|preview|facebookexternalhit|WhatsApp|Telegram/i.test(navigator.userAgent))return;
 setTimeout(function(){location.replace(/Android/i.test(navigator.userAgent)?play:'/')},350);
})();

/* Android TV / Google TV: a full-screen recitation screen made for a remote. Loaded only on TVs. */
(function(){
const W={
 prevA:{ar:"الآية السابقة",en:"Previous verse",fr:"Verset précédent",de:"Voriger Vers",es:"Aleya anterior",pt:"Versículo anterior",id:"Ayat sebelumnya",tr:"Önceki ayet",ur:"پچھلی آیت",fa:"آیهٔ قبل",hi:"पिछली आयत",bn:"আগের আয়াত",ru:"Предыдущий аят",zh:"上一节"},
 nextA:{ar:"الآية التالية",en:"Next verse",fr:"Verset suivant",de:"Nächster Vers",es:"Aleya siguiente",pt:"Próximo versículo",id:"Ayat berikutnya",tr:"Sonraki ayet",ur:"اگلی آیت",fa:"آیهٔ بعد",hi:"अगली आयत",bn:"পরের আয়াত",ru:"Следующий аят",zh:"下一节"},
 pickS:{ar:"اختر السورة",en:"Choose a surah",fr:"Choisir une sourate",de:"Sure wählen",es:"Elegir sura",pt:"Escolher surata",id:"Pilih surah",tr:"Sure seç",ur:"سورت چنیں",fa:"انتخاب سوره",hi:"सूरह चुनें",bn:"সূরা বেছে নিন",ru:"Выбрать суру",zh:"选择章节"},
 vA:{ar:"العرض: آية",en:"View: verse",fr:"Vue : verset",de:"Ansicht: Vers",es:"Vista: aleya",pt:"Vista: versículo",id:"Tampilan: ayat",tr:"Görünüm: ayet",ur:"منظر: آیت",fa:"نما: آیه",hi:"दृश्य: आयत",bn:"দৃশ্য: আয়াত",ru:"Вид: аят",zh:"显示：单节"},
 vP:{ar:"العرض: صفحة",en:"View: page",fr:"Vue : page",de:"Ansicht: Seite",es:"Vista: página",pt:"Vista: página",id:"Tampilan: halaman",tr:"Görünüm: sayfa",ur:"منظر: صفحہ",fa:"نما: صفحه",hi:"दृश्य: पृष्ठ",bn:"দৃশ্য: পৃষ্ঠা",ru:"Вид: страница",zh:"显示：整页"},
 now:{ar:"يُتلى الآن",en:"Now playing",fr:"En cours",de:"Läuft gerade",es:"Sonando ahora",pt:"Tocando agora",id:"Sedang diputar",tr:"Şimdi okunuyor",ur:"اب جاری",fa:"در حال پخش",hi:"अभी चल रहा है",bn:"এখন চলছে",ru:"Сейчас звучит",zh:"正在播放"},
 calm:{ar:"موافق: إيقاف وتشغيل · يمين ويسار: الآيات · أعلى وأسفل: الأزرار",en:"OK: pause or play · Left and right: verses · Up and down: buttons",fr:"OK : pause ou lecture · Gauche et droite : versets · Haut et bas : boutons",de:"OK: Pause oder Start · Links und rechts: Verse · Hoch und runter: Tasten",es:"OK: pausa o reproducir · Izquierda y derecha: aleyas · Arriba y abajo: botones",pt:"OK: pausar ou tocar · Esquerda e direita: versículos · Cima e baixo: botões",id:"OK: jeda atau putar · Kiri dan kanan: ayat · Atas dan bawah: tombol",tr:"Tamam: duraklat veya oynat · Sol ve sağ: ayetler · Yukarı ve aşağı: düğmeler",ur:"OK: روکیں یا چلائیں · دائیں بائیں: آیات · اوپر نیچے: بٹن",fa:"تأیید: توقف و پخش · راست و چپ: آیه‌ها · بالا و پایین: دکمه‌ها",hi:"OK: रोकें या चलाएँ · बाएँ-दाएँ: आयतें · ऊपर-नीचे: बटन",bn:"OK: বিরতি বা চালু · বাম-ডান: আয়াত · উপর-নিচ: বোতাম",ru:"OK: пауза или пуск · Влево и вправо: аяты · Вверх и вниз: кнопки",zh:"确定：暂停或播放 · 左右：切换经文 · 上下：显示按钮"}};
const w=k=>W[k][S.lang]||W[k].en, I=p=>'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
/* arrows: "previous" points to the reading start, so it flips with the page direction */
const IC={ps:'<path d="M6 5v14M19 6l-9 6 9 6z"/>',pa:'<path d="M15 6l-6 6 6 6"/>',na:'<path d="M9 6l6 6-6 6"/>',ns:'<path d="M18 5v14M5 6l9 6-9 6z"/>',rec:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-4 3.500-6 7-6s6.200 2 7 6"/>',list:'<path d="M12 6.500C10 5 7.500 4.700 4 5v13c3.500-.3 6 0 8 1.500 2-1.500 4.500-1.800 8-1.500V5c-3.500-.3-6 0-8 1.500zM12 6.500v13"/>',rep:'<path d="M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4"/>',view:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 12.500h8M8 16h5"/>',moon:'<path d="M20 14.500A8 8 0 1 1 9.500 4 6.500 6.500 0 0 0 20 14.500z"/>'};
const css=el("link");css.rel="stylesheet";css.href="tv.css";document.head.appendChild(css);
const R=el("div","tvp");R.id="tvp";R.hidden=true;
R.innerHTML='<header><div><b id="tvS"></b><span id="tvA"></span></div><div class="tvr"><b id="tvC"></b><span id="tvN"></span></div></header><div class="tvm" id="tvM"><p id="tvT" lang="ar" dir="rtl"></p><p id="tvX"></p></div><div class="tvb"><div class="tvl"><i id="tvL"></i></div><div class="tvc" id="tvBtns"></div><p id="tvH"></p></div><section class="tvg" id="tvG" hidden><h2 id="tvGH"></h2><div id="tvGL"></div></section>';
document.body.appendChild(R);
const Q=k=>document.getElementById(k);let calm=0,Txt=null,Tr=null,last="",back=null,V=store.get("athkar:tvview","a"),wdE=null,wds=[];
const SL=[0,15,30,60,"end"];
const B={},mk=(id,ic,f,big)=>{const b=el("button",big?"big":"");b.type="button";b.id="tv_"+id;b.innerHTML=(ic?I(ic):"")+"<span></span>";b.onclick=f;B[id]=b;Q("tvBtns").appendChild(b)};
const step=d=>{const T=TIM[timKey()];if(!T)return;const n=Math.max(1,Math.min(SURA[PL.s-1][2],(curA>0?curA:d>0?0:1)+d));seekAyah(n);qEl.paused&&setTimeout(()=>{syncTick(true);draw()},150)};
mk("ps",IC.ps,()=>$("plPrev").click());mk("pa",IC.pa,()=>step(-1));mk("play","",()=>togglePlay(),1);mk("na",IC.na,()=>step(1));mk("ns",IC.ns,()=>$("plNext").click());
mk("rec",IC.rec,()=>recs());mk("list",IC.list,()=>surahs());mk("view",IC.view,()=>{V=V==="p"?"a":"p";store.set("athkar:tvview",V);last="";draw()});mk("rep",IC.rep,()=>{$("plRep").click();draw()});mk("sl",IC.moon,()=>{slSet(SL[(SL.findIndex(v=>String(v)===String(slV))+1)%SL.length]);draw()});
const bare=x=>x.replace(/[^\u0621-\u064A\u0671]/g,"").length;
function fit(){const p=Q("tvT"),m=Q("tvM");if(V==="p"){p.style.fontSize="";return}let f=R.classList.contains("calm")?92:76;p.style.fontSize=f+"px";m.scrollTop=0;while(m.scrollHeight>m.clientHeight+2&&f>44){f-=3;p.style.fontSize=f+"px"}}
/* words light up with the voice (word times of app.js; word length until they load) */
function words(e,x){e.textContent="";wds=[];wdE=e;let u=0;x.split(/\s+/).forEach((k,i)=>{i&&e.append(" ");const q=el("span","tvw",k);e.append(q);u+=bare(k);wds.push([q,u])});wds.forEach(o=>o[1]/=u||1)}
function page(s,a){const p=Q("tvT"),n=pageOf(s,a),id="p"+n+":"+s;if(p.dataset.p!==id){p.dataset.p=id;p.textContent="";pageRange(n).filter(x=>x[0]===s).forEach(([,k])=>{const e=el("span","tvay");e.dataset.n=k;e.textContent=Txt[s-1][k-1];p.append(e,el("i","tvno",N(k))," ")})}
 p.querySelectorAll(".tvay.tvlive").forEach(e=>{e.classList.remove("tvlive");e.textContent=Txt[s-1][e.dataset.n-1]});const e=p.querySelector('[data-n="'+a+'"]');if(e){e.classList.add("tvlive");words(e,Txt[s-1][a-1])}}
function draw(){if(R.hidden||PL.s==null)return;const n=SURA[PL.s-1][2],sync=hasSync(PL.r),a=curA>0?curA:0;
 Q("tvS").textContent=t("surahN",{s:suraLabel(PL.s)});Q("tvA").textContent=(a?t("ayahN",{n:N(a)})+" / "+N(n)+" · ":"")+rcName(rcObj(PL.r));
 const P=prayerInfo(),pl=place();Q("tvC").textContent=fmtTime(new Date,pl.tz);Q("tvN").textContent=t(P.next.k)+" "+fmtTime(P.next.at||P.next.t||P.next.time,pl.tz);
 const lab=(k,s,h)=>{B[k].querySelector("span").textContent=s;B[k].setAttribute("aria-label",h||s)};
 lab("ps",t("prevS"));lab("ns",t("nextS"));lab("pa",w("prevA"));lab("na",w("nextA"));lab("rec",rcName(rcObj(PL.r)),t("chRec")+": "+rcName(rcObj(PL.r)));lab("list",w("pickS"));lab("rep",[t("repOff"),t("repSurah"),t("repAyah")][PL.rep]);
 lab("view",w(V==="p"?"vP":"vA"));lab("sl",slE?t("slEnd"):slAt?t("slMin",{n:N(Math.max(1,Math.ceil((slAt-Date.now())/6e4)))}):t("slT"));B.sl.classList.toggle("on",!!(slAt||slE));B.rep.classList.toggle("on",PL.rep>0);
 B.play.innerHTML=(qEl.paused?ICO_PLAY:ICO_PAUSE)+"<span></span>";lab("play",t(qEl.paused?"play":"pause"));B.pa.disabled=B.na.disabled=!sync;B.ps.disabled=PL.s<=1;B.ns.disabled=PL.s>=114;Q("tvH").textContent=w("calm");
 const key=PL.s+":"+a+":"+S.lang+!!Txt+V;if(key!==last){last=key;const s=PL.s;
  const put=()=>{if(PL.s!==s)return;wdE=null;wds=[];R.classList.toggle("tvpg",V==="p"&&!!Txt&&a>0);if(a&&Txt&&V==="p"){Q("tvT").classList.remove("nm");Q("tvX").textContent="";page(s,a);fit();return}delete Q("tvT").dataset.p;if(a&&Txt)words(Q("tvT"),Txt[s-1][a-1]);else Q("tvT").textContent=curA===0&&s!==1&&s!==9?"بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ":t("surahN",{s:SURA[s-1][0]});Q("tvT").classList.toggle("nm",!a&&curA!==0);Q("tvX").textContent=a&&Tr?Tr[s-1][a-1]:"";Q("tvX").dir=LG().dir;fit()};
  if(!Txt)qget("ar.json").then(j=>{Txt=j;last="";draw()}).catch(()=>{});const f=trFile();if(f&&!Tr)qget(f).then(j=>{Tr=j;last="";draw()}).catch(()=>{});put()}}
function tick(){if(R.hidden)return;const T=TIM[timKey()],x=T&&curA>0&&T.find(o=>o.a===curA),d=qEl.duration;Q("tvL").style.width=(isFinite(d)&&d?qEl.currentTime/d*100:0)+"%";
 /* a verse longer than the screen moves up with the recitation */
 const m=Q("tvM"),over=m.scrollHeight-m.clientHeight;if(x&&wdE){const f=Math.max(0,Math.min(1,(qEl.currentTime-x.st)/Math.max(.3,x.en-x.st-.25)));let k=0;const wt=wtOf(PL.r,PL.s,x.a,x);if(wt&&wt.t.length===wds.length+1)k=wtAt(wt.t,qEl.currentTime);else while(k<wds.length-1&&wds[k][1]<=f)k++;const nw="tvw tvwn";wds[k]&&wds[k][0].className!==nw&&wds.forEach((o,i)=>o[0].className=i===k?nw:"tvw");
  if(over>4&&wds[k]){const b=wds[k][0].getBoundingClientRect(),c=m.getBoundingClientRect(),to=Math.max(0,Math.min(over,m.scrollTop+b.top+b.height/2-c.top-c.height*.45));Math.abs(to-m.scrollTop)>b.height*.6&&m.scrollTo({top:to,behavior:"smooth"})}}
 if(Date.now()>calm&&!qEl.paused&&Q("tvG").hidden)R.classList.contains("calm")||(R.classList.add("calm"),setTimeout(fit,560))}
function wake(){calm=Date.now()+8000;const c=R.classList.contains("calm");R.classList.remove("calm");c&&setTimeout(fit,560);return c}
function open(){if(PL.s==null)return;R.hidden=false;document.body.classList.add("tvon");wake();last="";draw();tvFocus(B.play)}
function close(){R.hidden=true;Q("tvG").hidden=true;document.body.classList.remove("tvon");nowBtn();tvSettle()}
function grid(h,items,cols,cls){const G=Q("tvG"),L=Q("tvGL");back=document.activeElement;Q("tvGH").textContent=h;L.innerHTML="";L.style.setProperty("--c",cols);L.className=cls||"";let c0=null;items.forEach(o=>{const b=el("button");b.type="button";b.innerHTML="<b></b><small></small>";b.firstChild.textContent=o.b;b.lastChild.textContent=o.s||"";o.on&&(b.setAttribute("aria-current","true"),c0=b);b.onclick=()=>{shut();o.f();setTimeout(draw,60)};L.appendChild(b)});G.hidden=false;(c0||L.firstChild).focus({preventScroll:true});(c0||L.firstChild).scrollIntoView({block:"center"})}
function shut(){Q("tvG").hidden=true;wake();tvFocus(R.hidden?tvDefault():back&&R.contains(back)?back:B.play)}
function recs(){const c=PL.r,A=[...RECITERS].sort((x,y)=>(y[0]===c)-(x[0]===c)||hasSync(y[0])-hasSync(x[0]));grid(t("recH"),A.map(r=>({b:rcName(r),s:rcStyle(r)+(hasSync(r[0])?" · "+t("syncOk"):""),on:r[0]===c,f:()=>switchReciter(r[0])})),4)}
function surahs(){grid(w("pickS"),SURA.map((x,i)=>({b:N(i+1)+" · "+suraLabel(i+1),s:ayahsTxt(x[2]),on:PL.s===i+1,f:()=>playSurah(i+1,PL.r)})),5)}
/* moving inside the screen: rows and columns, nothing hidden in between */
function key(e){const k=e.key,ar=/^Arrow/.test(k);if(R.hidden)return;
 if(k==="Escape"||k==="GoBack"||k==="BrowserBack"){e.preventDefault();e.stopImmediatePropagation();window.tvBack();return}
 const G=!Q("tvG").hidden;if(!ar&&k!=="Enter"&&k!==" ")return;const was=G?false:wake(),rtl=document.documentElement.dir==="rtl",dx=k==="ArrowRight"?(rtl?-1:1):k==="ArrowLeft"?(rtl?1:-1):0;
 if(was){e.preventDefault();e.stopImmediatePropagation();if(dx)step(dx);else if(!ar)togglePlay();tvFocus(B.play);return}
 if(!ar)return;e.preventDefault();e.stopImmediatePropagation();
 if(G){const L=[...Q("tvGL").children],n=+getComputedStyle(Q("tvGL")).getPropertyValue("--c"),i=L.indexOf(document.activeElement),j=dx?i+dx:k==="ArrowDown"?(i+n<L.length?i+n:Math.floor(i/n)<Math.floor((L.length-1)/n)?L.length-1:i):i-n;L[j]&&(L[j].focus({preventScroll:true}),L[j].scrollIntoView({block:"nearest",behavior:"smooth"}));return}
 const L=[...Q("tvBtns").children].filter(b=>!b.disabled),i=L.indexOf(document.activeElement);if(i<0){tvFocus(B.play);return}
 if(dx){L[i+dx]&&tvFocus(L[i+dx]);return}const up=k==="ArrowUp",r1=["ps","pa","play","na","ns"].map(x=>B[x]),r2=["rec","list","view","rep","sl"].map(x=>B[x]),A=document.activeElement;
 if(up&&r2.includes(A))tvFocus(B.play);else if(!up&&r1.includes(A))tvFocus(B.rec)}
addEventListener("keydown",key,true);
window.tvBack=()=>{if(R.hidden)return false;if(!Q("tvG").hidden)shut();else close();return true};
/* the small player is replaced by one button in the side menu */
const nb=el("button","nb tvnow");nb.type="button";nb.hidden=true;nb.onclick=open;const nav0=document.querySelector(".nav .nb");nav0&&nav0.parentNode.insertBefore(nb,nav0);
function nowBtn(){nb.hidden=PL.s==null;if(PL.s!=null)nb.innerHTML=(qEl.paused?ICO_PLAY:ICO_PAUSE)+"<span></span>",nb.querySelector("span").textContent=w("now")+": "+suraLabel(PL.s)}
{const p=playSurah;playSurah=function(){const v=p.apply(this,arguments);PL.s!=null&&(R.hidden?open():draw());nowBtn();return v};const d=drawPlayer;drawPlayer=function(){const v=d.apply(this,arguments);draw();nowBtn();return v};const s=stopPlayer;stopPlayer=function(){const v=s.apply(this,arguments);store.set(KEEP,null);R.hidden||close();nowBtn();awake();return v};openRecSheet=recs;const o=drawPlayState;drawPlayState=function(){const v=o.apply(this,arguments);draw();nowBtn();return v}}
/* the TV screensaver stays away while the recitation plays, and comes as usual when it is paused */
const awake=()=>{const b=typeof NAT!="undefined"&&NAT&&NAT.Bridge;if(b&&b.setKeepOn)try{b.setKeepOn({on:!qEl.paused&&PL.s!=null}).catch(()=>{})}catch(x){}};
/* where the listener stopped: if the TV closes the app, it opens again on the same verse, paused, one press from playing */
const KEEP="athkar:tvplay",keep=()=>{PL.s!=null&&!hold&&qEl.currentTime>0&&store.set(KEEP,{s:PL.s,r:PL.r,t:Math.floor(qEl.currentTime),at:Date.now()})};let hold=0,want=0;
["play","pause","ended","emptied"].forEach(e=>qEl.addEventListener(e,()=>{draw();nowBtn();awake();e==="pause"&&keep()}));setInterval(()=>{qEl.paused||keep()},5e3);
function again(){const k=store.get(KEEP,null);if(!k||!okS(k.s)||!RECITERS.some(r=>r[0]===k.r)||Date.now()-k.at>12*36e5||PL.s!=null)return;hold=1;want=0;qEl.muted=true;const done=()=>{if(!hold)return;hold=0;want||qEl.pause();qEl.muted=false;draw();tvFocus(B.play)};
 qEl.addEventListener("playing",()=>{if(!hold)return;try{qEl.currentTime=k.t}catch(x){}setTimeout(done,250)},{once:true});setTimeout(done,2e4);playSurah(k.s,k.r)}
{const g=togglePlay;togglePlay=function(){if(hold){want=1;return}return g.apply(this,arguments)}}
/* a TV reads best on a dark background: "automatic" means night blue here; light stays available in Settings */
{const f=applyTheme;applyTheme=function(){const v=f.apply(this,arguments);S.theme==="light"||S.theme==="dark"||document.documentElement.setAttribute("data-theme","dark");drawThemeControls();return v};applyTheme();NAT&&store.set("athkar:tv",1)}
setInterval(tick,70);setInterval(draw,15e3);
/* reading page and long adhkar: up and down scroll the text first, then move between the buttons */
{const c=tvCands;tvCands=function(){return c().filter(e=>!e.matches("#qBody [data-a],#qBody [data-k]"))};const m=tvMove;tvMove=function(k){const v=k==="ArrowDown"||k==="ArrowUp";const D=$("dtext"),X=D&&tvVis(D)&&!document.querySelector(".sheet:not([hidden])")&&!(document.activeElement&&document.activeElement.closest(".nav"))?D.scrollHeight-D.clientHeight:0;if(v&&X>8&&(k==="ArrowDown"?D.scrollTop<X-4:D.scrollTop>4)){D.scrollBy({top:(k==="ArrowDown"?1:-1)*D.clientHeight*.7,behavior:"smooth"});return true}if(v&&cur&&QR.test(cur)&&!document.querySelector(".sheet:not([hidden])")&&!(document.activeElement&&document.activeElement.closest(".nav"))){const y=scrollY,d=k==="ArrowDown"?1:-1;if(d>0?y+innerHeight<document.documentElement.scrollHeight-4:y>4){scrollBy({top:d*innerHeight*.55,behavior:"smooth"});return true}}return m(k)}}
setTimeout(again,300);
})();

if (!window.__MAZIAR_ACTIVE_USER__) { throw new Error("ورود معتبر نیست؛ انتقال به صفحه ورود."); }
const RAW=`charlie|Charlie Morningstar|چارلی مورنینگ‌استار|هتل
vaggie|Vaggie|واگی|هتل
alastor|Alastor|آلاستور|هتل
angel|Angel Dust|انجل داست|هتل
husk|Husk|هاسک|هتل
niffty|Niffty|نیفتی|هتل
pentious|Sir Pentious|سر پنشس|هتل
eggboiz|Egg Boiz (Pentious's Eggs)|تخم‌مرغ‌های پنشس|هتل
cherri|Cherri Bomb|چری بامب|هتل
fatnuggets|Fat Nuggets|فت ناگتس|هتل
lucifer|Lucifer Morningstar|لوسیفر مورنینگ‌استار|خانواده
lilith|Lilith Morningstar|لیلیت مورنینگ‌استار|خانواده
baxter|Baxter|باکستر|جهنم
mimzy|Mimzy|میمزی|جهنم
rosie|Rosie|رُزی|اورلرد
carmilla|Carmilla Carmine|کارمیلا کارمین|اورلرد
zestial|Zestial|زستیال|اورلرد
vox|Vox|واکس|وی‌ها
velvette|Velvette|ولوت|وی‌ها
valentino|Valentino|ولنتینو|وی‌ها
katie|Katie Killjoy|کیتی کیل‌جوی|جهنم
tom|Tom Trench|تام ترنچ|جهنم
odette|Odette|اودت|جهنم
arackniss|Arackniss|آراکنیس|جهنم
henroin|Henroin|هنروین|جهنم
molly|Molly|مولی|جهنم
razzle|Razzle|رازل|جهنم
dazzle|Dazzle|دازل|جهنم
adam|Adam|آدام|بهشت
lute|Lute|لوت|بهشت
emily|Emily|امیلی|بهشت
sera|Sera|سرا|بهشت
abel|Abel|هابیل|بهشت
michael|Michael|مایکل|بهشت
zeezi|Zeezi|زیزی|بهشت
saintpeter|Saint Peter|سنت پیتر|بهشت
travis|Travis|تراویس|بهشت`;
const C=RAW.split("\n").map(l=>{const[s,e,f,g]=l.split("|");return{s,e,f,g}});
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fa=n=>(+n).toLocaleString("fa-IR");
const touch=matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",touch);
const hue=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return h};

let activeUser = window.__MAZIAR_ACTIVE_USER__;
const accountKey = name => "hz_account_" + encodeURIComponent(name.toLowerCase());
const DB = {
 get(){
  try{return JSON.parse(localStorage.getItem(accountKey(activeUser))||"{}")}catch(e){return{}}
 },
 set(o){
  try{localStorage.setItem(accountKey(activeUser),JSON.stringify(o))}catch(e){console.warn("ذخیره‌سازی محلی در دسترس نیست.",e)}
 }
};

/* sound */
let mute=0,ac;
function sfx(f,d=.1,t="sine"){if(mute)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.value=f;g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function tgl(a){mute=!mute;a.innerHTML=`<span>${mute?"🔇":"🔊"}</span>صدا`}
/* particles */
const cv=$("#fx"),cx=cv.getContext("2d");let W,H,mx=-999,my=-999;
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener("resize",rs);
const COL=["255,23,68","139,43,226","199,125,255","255,207,90"];const SP={};COL.forEach(c=>{const o=document.createElement("canvas");o.width=o.height=48;const g=o.getContext("2d"),r=g.createRadialGradient(24,24,0,24,24,24);r.addColorStop(0,`rgba(${c},1)`);r.addColorStop(.3,`rgba(${c},.45)`);r.addColorStop(1,`rgba(${c},0)`);g.fillStyle=r;g.fillRect(0,0,48,48);SP[c]=o});
const A=Array.from({length:touch?30:50},()=>({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*3,vx:(Math.random()-.5)*.5,vy:touch?-.4-Math.random()*1.4:(Math.random()-.5)*.5,c:COL[Math.random()*4|0],a:.3+Math.random()*.6}));
let B=[];
function burst(x,y,n=50){for(let i=0;i<n;i++){const an=Math.random()*6.28,sp=2+Math.random()*7;B.push({x,y,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp-3,r:2+Math.random()*3,c:COL[Math.random()*4|0],l:60+Math.random()*40})}}
function loop(){cx.clearRect(0,0,W,H);cx.globalCompositeOperation="lighter";
 for(const p of A){p.x+=p.vx;p.y+=p.vy;
  if(touch){p.x+=Math.sin(p.y/40)*.4;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}}
  else{const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<130){p.x+=dx/d*2.2;p.y+=dy/d*2.2}if(p.y<0)p.y=H;if(p.y>H)p.y=0}
  if(p.x<0)p.x=W;if(p.x>W)p.x=0;
  cx.globalAlpha=p.a;cx.drawImage(SP[p.c],p.x-p.r*4,p.y-p.r*4,p.r*8,p.r*8)}
 B=B.filter(p=>p.l-->0);for(const p of B){p.x+=p.vx;p.y+=p.vy;p.vy+=.18;cx.globalAlpha=Math.min(1,p.l/30);cx.drawImage(SP[p.c],p.x-p.r*4,p.y-p.r*4,p.r*8,p.r*8)}
 requestAnimationFrame(loop)}loop();
/* cursor + tilt */
addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;$("#cur").style.transform=`translate(${mx}px,${my}px)`;
 const c=e.target.closest&&e.target.closest(".c");if(c&&!touch){const r=c.getBoundingClientRect();c.style.setProperty("--rx",((my-r.top)/r.height-.5)*-16+"deg");c.style.setProperty("--ry",((mx-r.left)/r.width-.5)*16+"deg")}});
addEventListener("pointerout",e=>{const c=e.target.closest&&e.target.closest(".c");if(c){c.style.removeProperty("--rx");c.style.removeProperty("--ry")}});
addEventListener("pointerdown",e=>{burst(e.clientX,e.clientY,touch?14:8)});
/* ui helpers */
const pic=c=>`<div class="pic" style="--h:${hue(c.s)}"><b>${c.e[0]}</b><img src="images/${c.s}.jpg" alt="" onerror="fb(this,'${c.s}')"></div>`;
function fb(i,s){const t=["png","webp"],k=+(i.dataset.i||0);if(k<2){i.dataset.i=k+1;i.src=`images/${s}.${t[k]}`}else i.remove()}
const card=(c,cls="",oc="")=>`<div class="c ${cls}" onclick="${oc}">${pic(c)}<div><div class="fa">${c.f}</div><div class="en">${c.e}</div><span class="gp">${c.g}</span></div></div>`;
function go(p){$$(".pg").forEach(e=>e.classList.toggle("on",e.id==p));$$("nav [data-p]").forEach(a=>a.classList.toggle("act",a.dataset.p==p));scrollTo(0,0);
 if(p=="chars")drawChars();if(p=="top")drawTop();if(p=="home")stats();sfx(520,.06,"triangle");if(navigator.vibrate)navigator.vibrate(10)}
function stats(){const d=DB.get(),w=Object.values(d.w||{}).reduce((a,b)=>a+b,0),f=Object.values(d.f||{}).reduce((a,b)=>a+b,0);
 [[C.length,"#s1"],[w,"#s2"],[f,"#s3"]].forEach(([v,id])=>{let n=0;const el=$(id),t=setInterval(()=>{n=Math.min(v,n+Math.ceil(v/30));el.textContent=fa(n);if(n>=v)clearInterval(t)},30)})}
$("#mq").innerHTML=("MAZIAR HELL ✦ THE INFERNAL ARENA ✦ ساخته مازیار ✦ ").repeat(14);
function flash(){const f=$("#fl");f.style.transition="none";f.style.opacity=.22;setTimeout(()=>{f.style.transition="opacity .5s";f.style.opacity=0},40)}
function shake(){document.body.classList.remove("sh");void document.body.offsetWidth;document.body.classList.add("sh")}
function modal(h){$("#mc").innerHTML=h;$("#m").classList.add("on")}
function guide(){modal(`<div class="box"><b>اسم فایل عکس‌ها (داخل پوشه images)</b><p style="font-size:13px">هر عکس رو دقیقاً با این اسم‌ها ذخیره کن (png و webp هم قبوله)</p><textarea readonly>${C.map(c=>`${c.s}.jpg  ←  ${c.e} (${c.f})`).join("\n")}</textarea><br><button class="btn" onclick="$('#m').classList.remove('on')">بستن</button></div>`)}
/* observers */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("v")}));
/* characters */
let flt="همه";
function drawChars(){const gs=["همه",...new Set(C.map(c=>c.g))];
 $("#chips").innerHTML=gs.map(g=>`<button class="chip ${g==flt?"on":""}" onclick="flt='${g}';drawChars()">${g}</button>`).join("");
 const q=$("#sr").value.trim().toLowerCase(),d=DB.get().w||{};
 const L=C.filter(c=>(flt=="همه"||c.g==flt)&&(!q||c.f.includes(q)||c.e.toLowerCase().includes(q)));
 $("#grid").innerHTML=L.map(c=>card(c,"rv",`info('${c.s}')`)).join("")||"<p class='q'>چیزی پیدا نشد 👻</p>";$$("#grid .rv").forEach(e=>io.observe(e))}
function info(s){
 const c=C.find(x=>x.s===s);if(!c)return;
 const d=DB.get(),w=(d.w||{})[s]||0,f=(d.f||{})[s]||0;
 const safe=v=>String(v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const known={
  charlie:["پرنسس جهنم و بنیان‌گذار هتل هازبین؛ او می‌خواهد راهی برای رستگاری ارواح پیدا کند.",["خوش‌بین","مهربان","مصمم"],["جادوی سلطنتی","قدرت‌های جهنمی"],["امیدبخشی","اراده قوی"],["اعتماد بیش از حد","ساده‌دلی"]],
  vaggie:["مدیر و محافظ هتل هازبین؛ وفاداری و محافظت از چارلی برای او اهمیت زیادی دارد.",["وفادار","جسور","سخت‌گیر"],["مهارت رزمی","استفاده از سلاح"],["انضباط","شجاعت"],["زود عصبانی شدن","سخت‌گیری"]],
  alastor:["یکی از قدرتمندترین اورلردهای جهنم که با لبخند دائمی و صدای رادیویی شناخته می‌شود.",["مرموز","بااعتمادبه‌نفس","حیله‌گر"],["جادوی سایه","قدرت‌های رادیویی"],["هوش و نفوذ","قدرت بالا"],["غرور","غیرقابل پیش‌بینی بودن"]],
  angel:["ستاره فیلم‌های بزرگسالان و یکی از ساکنان هتل؛ پشت شوخی‌هایش شخصیتی پیچیده دارد.",["شوخ‌طبع","زبان‌تیز","آسیب‌پذیر"],["مهارت استفاده از سلاح","چابکی"],["سرعت عمل","جسارت"],["رفتارهای پرخطر","پنهان کردن احساسات"]],
  husk:["بارتندر هتل و اورلرد سابق که اکنون با آلاستور قراردادی دارد.",["بدبین","رک","باتجربه"],["ترفندهای کارتی","توانایی‌های پروازی"],["تجربه","درک دیگران"],["بدبینی","بی‌حوصلگی"]],
  lucifer:["پادشاه جهنم و پدر چارلی؛ شخصیتی قدرتمند با روحیه‌ای عجیب و خلاق.",["خلاق","قدرتمند","تنها"],["جادوی سلطنتی","تغییر شکل"],["قدرت بسیار زیاد","هوش"],["انزوای عاطفی","بی‌توجهی"]],
  vox:["یکی از اعضای گروه وی‌ها و ارباب فناوری و رسانه در جهنم.",["کنترل‌گر","خودنما","رقابت‌جو"],["کنترل فناوری","نفوذ رسانه‌ای"],["قدرت ارتباطی","نفوذ"],["غرور","حساسیت به رقبا"]]
 };
 const data=known[s]||["پرونده این شخصیت در آرشیو جهنم مازیار ثبت شده است. جزئیات بیشتر با تکمیل دانشنامه شخصیت‌ها اضافه خواهد شد.",["شخصیت منحصربه‌فرد","دارای پیشینه داستانی"],["توانایی‌های ویژه مطابق داستان"],["ویژگی‌های اختصاصی"],["نقاط ضعف اختصاصی"]];
 const bullets=a=>`<ul>${a.map(x=>`<li>${safe(x)}</li>`).join("")}</ul>`;
 modal(`<div class="detail-modal">
  <div>${pic(c)}</div>
  <div class="detail-content">
   <div class="hero-kicker" style="margin:0 0 8px">CLASSIFIED CHARACTER FILE</div>
   <h2>${safe(c.f)}</h2><div class="en">${safe(c.e)}</div>
   <p><b style="color:#e4b4ff">گروه:</b> ${safe(c.g)}</p>
   <h3>پرونده شخصیت</h3><p>${safe(data[0])}</p>
   <h3>ویژگی‌های شخصیتی</h3>${bullets(data[1])}
   <h3>قدرت‌ها و توانایی‌ها</h3>${bullets(data[2])}
   <h3>نقاط قوت و ضعف</h3><p>قوت: ${safe(data[3].join("، "))}<br>ضعف: ${safe(data[4].join("، "))}</p>
   <p style="color:#e6c6f4">🏅 ${fa(w)} انتخاب در چالش &nbsp; · &nbsp; 👑 ${fa(f)} قهرمانی</p>
   <div class="detail-footer"><button class="btn s" onclick="$('#m').classList.remove('on')">بستن پرونده</button></div>
  </div>
 </div>`);
 sfx(700,.08);burst(innerWidth/2,innerHeight/2,40);
}
/* ranking */
function drawTop(){const d=DB.get(),w=d.w||{},f=d.f||{},L=C.filter(c=>w[c.s]).sort((a,b)=>w[b.s]-w[a.s]),mx=w[L[0]&&L[0].s]||1;
 $("#tl").innerHTML=L.length?L.map((c,i)=>`<div class="row"><div class="n">${fa(i+1)}</div>${pic(c)}<div class="bb"><b>${c.f}</b> <small>${c.e}</small><i style="width:${w[c.s]/mx*100}%"></i></div><div>${fa(w[c.s])} برد${f[c.s]?` · 🏆${fa(f[c.s])}`:""}</div></div>`).join(""):`<div class="box">هنوز چالشی انجام ندادی! برو شروع کن ⚔️<br><button class="btn" onclick="go('play');start()">شروع</button></div>`}
/* game */
let pool,king,chal,total,hist,lock;
function start(){pool=[...C].sort(()=>Math.random()-.5);king=pool.pop();total=C.length-1;hist=[];lock=0;next();sfx(300,.2,"sawtooth")}
function next(){if(!pool.length)return end();chal=pool.pop();const dn=total-pool.length-1;
 $("#app").innerHTML=`<div class="info"><span>مرحله ${fa(dn+1)} از ${fa(total)}</span><span>باقی‌مانده: ${fa(pool.length+2)} نفر</span></div><div class="bar"><i id="pb"></i></div>
 <div class="arena">${card(king,"king","pick(1)")}<div class="vs">VS</div>${card(chal,"in","pick(2)")}</div><div class="q" style="margin-top:14px;font-size:13px">آخرین حذفی‌ها: ${hist.slice(-3).reverse().join(" ، ")||"—"}</div>`;
 setTimeout(()=>{const b=$("#pb");if(b)b.style.width=dn/total*100+"%"},50)}
function pick(n){if(lock)return;lock=1;const cs=$$("#app .c"),w=cs[n==1?0:1],l=cs[n==1?1:0],win=n==1?king:chal,lose=n==1?chal:king;
 w.classList.add("win");l.classList.add("out");flash();shake();sfx(880,.15,"square");sfx(220,.3,"sawtooth");if(navigator.vibrate)navigator.vibrate([40,30,60]);
 const r=l.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,45);
 const d=DB.get();d.w=d.w||{};d.w[win.s]=(d.w[win.s]||0)+1;DB.set(d);hist.push("💀 "+lose.f);
 setTimeout(()=>{king=win;lock=0;next()},800)}
function end(){const d=DB.get();d.f=d.f||{};d.f[king.s]=(d.f[king.s]||0)+1;DB.set(d);
 $("#pq").textContent="";$("#app").innerHTML=`<div style="text-align:center"><div class="gl" data-t="برنده نهایی" style="font-size:54px">برنده نهایی</div><div style="max-width:340px;margin:20px auto">${card(king,"king win")}</div>
 <p>از بین ${fa(C.length)} شخصیت، تو اینو انتخاب کردی! 🔥</p><p style="color:var(--gd)">چالش ساخته مازیار 👑</p>
 <button class="btn" onclick="start()">🔄 دوباره</button><button class="btn s" onclick="go('top')">🏆 رتبه‌ها</button></div>`;
 [0,400,900,1500].forEach(t=>setTimeout(()=>{burst(Math.random()*W,H*.4,70);sfx(500+t/3,.2,"triangle")},t))}

/* Session controls: login is handled by the separate login.html page. */
function logoutLocal(){
 if(!confirm("از حساب محلی خارج می‌شوی. ادامه می‌دهی؟"))return;
 localStorage.removeItem("maziar_hell_local_session");
 window.location.replace("login.html");
}
$("#userBadge").textContent="بازیکن: "+activeUser;

/* init */
$$("nav [data-p]").forEach(a=>a.classList.toggle("act",a.dataset.p=="home"));
setTimeout(()=>{$("#load").classList.add("h");stats()},1700);

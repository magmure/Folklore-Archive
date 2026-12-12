/* Анимациялар: ашылу, ішектер, параллакс, ripple, прогресс-ішек, карусель. Қозғалысты азайту қосулы болса, ауыр әсерлер өшеді. */
(function(){
var D=document,R=D.documentElement,RM=false,HV=matchMedia("(hover:hover)").matches;
if(!RM&&"IntersectionObserver" in window)R.classList.add("js");
function top0(){R.style.scrollBehavior="auto";scrollTo(0,0);R.style.scrollBehavior=""}
var PRE=false;try{PRE=!RM&&!sessionStorage.getItem("pre")}catch(e){}if(PRE){R.classList.add("pre");try{history.scrollRestoration="manual"}catch(e){}addEventListener("load",function(){top0()});addEventListener("pageshow",function(){top0()})}
function words(){var s=D.querySelector(".hero h1 span");if(!s||RM)return;var w=s.textContent.trim().split(/\s+/);s.textContent="";
  w.forEach(function(t,i){var a=D.createElement("span"),b=D.createElement("span");a.className="w";b.style.setProperty("--i",i);b.textContent=t;a.append(b);s.append(a);if(i<w.length-1)s.append(" ")})}
/* домбыра ішектері: тышқан өткенде/басқанда дірілдеп, Karplus-Strong синтезімен дыбыс шығады */
function strings(){var c=D.querySelector(".hstr");if(!c)return;var x=c.getContext("2d"),W,H,ac,raf=0,col,gold,ly=null,
  S=[{y:.34,f:293.66,A:0,t:0,a:0},{y:.7,f:392,A:0,t:0,a:0}];
  function cc(){var s=getComputedStyle(R);col=s.getPropertyValue("--muted").trim();gold=s.getPropertyValue("--gold").trim()}
  function size(){var d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);draw(performance.now())}
  function draw(t){x.clearRect(0,0,W,H);var live=0;
    S.forEach(function(s){var y=s.y*H;s.a=s.A*Math.exp(-(t-s.t)/700);if(s.a>.05)live=1;
      x.beginPath();x.lineWidth=1.6;x.strokeStyle=s.a>.5?gold:col;
      for(var i=0;i<=W;i+=8){var u=i/W,d=s.a>.05?s.a*(Math.sin(Math.PI*u)*Math.cos(.075*(t-s.t))+.3*Math.sin(2*Math.PI*u)*Math.cos(.15*(t-s.t))):0;i?x.lineTo(i,y+d):x.moveTo(i,y+d)}
      x.stroke();x.fillStyle=gold;[10,W-10].forEach(function(px){x.beginPath();x.arc(px,y,4,0,7);x.fill()})});
    raf=live?requestAnimationFrame(draw):0}
  function snd(f,v){try{if(navigator.audioSession)navigator.audioSession.type="playback";ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();
    var sr=ac.sampleRate,n=Math.round(sr/f),L=sr*1.8|0,b=ac.createBuffer(1,L,sr),d=b.getChannelData(0),i,p=0;
    for(i=0;i<n;i++){p=p*.5+(Math.random()*2-1)*.5;d[i]=p}d[n]=d[0];
    for(i=n+1;i<L;i++)d[i]=.9965*.5*(d[i-n]+d[i-n-1]);
    var pk=0;for(i=0;i<L;i+=4)pk=Math.max(pk,Math.abs(d[i]));if(pk>0)for(i=0;i<L;i++)d[i]*=.9/pk;
    var s=ac.createBufferSource(),g=ac.createGain(),lp=ac.createBiquadFilter();g.gain.value=Math.min(1,.6+v*.4);lp.type="lowpass";lp.frequency.value=4500;
    s.buffer=b;s.connect(lp);lp.connect(g);g.connect(ac.destination);s.start()}catch(e){}}
  function pluck(i,v,mute){var s=S[i];s.A=Math.min(16,6+v*10);s.t=performance.now();if(!mute)snd(s.f,v);if(!raf)raf=requestAnimationFrame(draw)}
  c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),py=e.clientY-r.top;
    if(ly!==null&&e.pointerType==="mouse")S.forEach(function(s,i){var yy=s.y*H;if((py-yy)*(ly-yy)<0)pluck(i,Math.min(1,Math.abs(py-ly)/25))});ly=py});
  c.addEventListener("pointerleave",function(){ly=null});
  c.addEventListener("pointerdown",function(e){var r=c.getBoundingClientRect(),py=e.clientY-r.top;pluck(Math.abs(py-S[0].y*H)<Math.abs(py-S[1].y*H)?0:1,.7)});
  cc();size();addEventListener("resize",size);
  new MutationObserver(function(){cc();draw(performance.now())}).observe(R,{attributes:true,attributeFilter:["data-theme"]});
  if(!RM)setTimeout(function(){pluck(0,.5,1);setTimeout(function(){pluck(1,.5,1)},260)},1500)}
D.addEventListener("DOMContentLoaded",function(){
  if(R.classList.contains("js")){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
    D.querySelectorAll(".row,.points li,.slot,.tl,.tl li").forEach(function(e){io.observe(e)})}
  if(PRE){try{sessionStorage.setItem("pre","1")}catch(e){}var pe=D.createElement("div");pe.className="pre";
    pe.innerHTML='<svg viewBox="0 0 200 200" aria-hidden="true"><path pathLength="1" d="M100 4 196 100 100 196 4 100Z"/><path pathLength="1" d="M100 36 164 100 100 164 36 100Z"/><path pathLength="1" d="M100 68 132 100 100 132 68 100Z"/><path class="c" d="M100 88 112 100 100 112 88 100Z"/></svg>';D.body.append(pe);top0();
    setTimeout(function(){R.classList.add("pre-out");setTimeout(function(){pe.remove();R.classList.remove("pre","pre-out");top0()},650)},1500)}
  /* басты бет әрқашан жоғарыдан ашылады (Safari ескі орынды қайтарса да) */
  if(D.querySelector(".hero")&&!location.hash){var mv=0;try{history.scrollRestoration="manual"}catch(e){}
    ["wheel","touchstart","keydown","mousedown"].forEach(function(n){addEventListener(n,function(){mv=1},{once:true,passive:true})});
    top0();addEventListener("load",top0);addEventListener("pageshow",top0);[120,400,900].forEach(function(t){setTimeout(function(){if(!mv)top0()},t)})}
  words();addEventListener("langchange",words);strings();
  /* параллакс (тышқан) */
  var h=D.querySelector(".hero");if(h&&HV&&!RM){var tx=0,ty=0,cx=0,cy=0,rf=0,st=function(){cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;h.style.setProperty("--px",cx.toFixed(3));h.style.setProperty("--py",cy.toFixed(3));rf=Math.abs(tx-cx)+Math.abs(ty-cy)>.002?requestAnimationFrame(st):0};
    addEventListener("pointermove",function(e){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;if(!rf)rf=requestAnimationFrame(st)});
    var b=h.querySelector(".btn");if(b)addEventListener("pointermove",function(e){var r=b.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;b.style.translate=Math.hypot(dx,dy)<120?dx*.2+"px "+dy*.26+"px":"0 0"})}
  /* бет прогресі: ішек сызығы */
  var sp=D.createElement("div"),pr=0;sp.className="sp";D.body.append(sp);
  function up(){pr=0;var m=R.scrollHeight-innerHeight;sp.style.width=(m>0?scrollY/m*100:0)+"%"}
  addEventListener("scroll",function(){if(!pr)pr=requestAnimationFrame(up)},{passive:true});up();
  /* карточкалар еңкейеді: тышқан да, саусақ та (басып тұрғанда) */
  D.querySelectorAll(".points li").forEach(function(l){
    function tilt(e){if(e.pointerType!=="mouse"&&!e.buttons&&e.type==="pointermove")return;var r=l.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;l.classList.add("tilt");
      l.style.setProperty("--ry",((x-.5)*14).toFixed(1)+"deg");l.style.setProperty("--rx",((.5-y)*12).toFixed(1)+"deg");l.style.setProperty("--mx",x*100+"%");l.style.setProperty("--my",y*100+"%");l.style.setProperty("--g",1)}
    function rst(){l.classList.remove("tilt");l.style.setProperty("--rx","0deg");l.style.setProperty("--ry","0deg");l.style.setProperty("--g",0)}
    l.addEventListener("pointermove",tilt);l.addEventListener("pointerdown",tilt);
    ["pointerleave","pointerup","pointercancel"].forEach(function(n){l.addEventListener(n,rst)})});
  /* галерея карусель түймелері */
  var g=D.querySelector(".gallery");D.querySelectorAll(".cnav button").forEach(function(b){b.onclick=function(){g.scrollBy({left:b.dataset.d*g.clientWidth*.8,behavior:RM?"auto":"smooth"})}})});
/* ripple */
D.addEventListener("click",function(e){var b=e.target.closest(".btn,.pl");if(!b||RM)return;var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,i=D.createElement("i");
  i.className="rip";i.style.cssText="width:"+s+"px;height:"+s+"px;left:"+(e.clientX-r.left-s/2)+"px;top:"+(e.clientY-r.top-s/2)+"px";b.append(i);setTimeout(function(){i.remove()},700)});
})();

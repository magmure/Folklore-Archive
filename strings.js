/* Бөлімдер арасындағы домбыра ішегі: көрінгенде және курсор апарғанда бір рет діріл қағады */
(function(){
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches,NS="http://www.w3.org/2000/svg";
/* дыбыс: Karplus-Strong әдісімен жасалған шертілген ішек. Браузер тек пайдаланушы бір рет басқан/түрткен соң дыбысқа рұқсат береді */
var ctx=null,bufs={},NOTES=[146.83,174.61,196,220,261.63],last=0,idx=0;
function audio(){if(!ctx){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C()}if(ctx.state==="suspended")ctx.resume().catch(function(){});return ctx}
["pointerdown","keydown"].forEach(function(e){addEventListener(e,audio,{passive:true})});
function buf(f){if(bufs[f])return bufs[f];var sr=ctx.sampleRate,n=Math.round(sr/f),len=sr*1.8|0,b=ctx.createBuffer(1,len,sr),d=b.getChannelData(0),i;
  for(i=0;i<n;i++)d[i]=Math.random()*2-1;for(i=n;i<len;i++)d[i]=(d[i-n]+d[i-n+1])*.4985;return bufs[f]=b}
function ping(f,gest){if(document.querySelector("#bar.playing"))return;var now=Date.now();if(now-last<300)return;last=now;var c=audio();if(!c)return;
  function go(){var s=c.createBufferSource(),g=c.createGain();s.buffer=buf(f);g.gain.value=.3;s.connect(g);g.connect(c.destination);s.start()}
  if(c.state==="running")go();else if(gest)c.resume().then(go).catch(function(){})}
function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
function mk(host,pos){var f=NOTES[idx++%NOTES.length];
  var s=el("svg",{"class":"str "+pos,"aria-hidden":"true"}),p=el("path",{}),a=el("circle",{"class":"peg",cy:12,r:4.5}),b=el("circle",{"class":"peg",cy:12,r:4.5});
  s.append(p,a,b);host.append(s);var raf=0;
  function draw(A,t){var W=s.getBoundingClientRect().width||1,d="M8,12";
    for(var x=8;x<=W-8;x+=6){d+="L"+x+","+(12+Math.sin(Math.PI*(x-8)/(W-16))*A*Math.sin(x/16+t/35)).toFixed(1)}
    p.setAttribute("d",d+"L"+(W-8)+",12");s.setAttribute("viewBox","0 0 "+W+" 24");a.setAttribute("cx",8);b.setAttribute("cx",W-8)}
  function pluck(snd,gest){if(snd)ping(f,gest);if(RM)return;cancelAnimationFrame(raf);var t0=performance.now();
    (function f(n){var t=n-t0,A=7*Math.exp(-t/450);draw(A,t);if(A>.15)raf=requestAnimationFrame(f);else draw(0,0)})(t0)}
  draw(0,0);addEventListener("resize",function(){draw(0,0)});s.addEventListener("pointerenter",function(e){if(e.pointerType!=="touch")pluck(true,false)});s.addEventListener("pointerdown",function(){pluck(true,true)});
  new IntersectionObserver(function(en,o){if(en[0].isIntersecting){pluck(false);o.disconnect()}},{threshold:1}).observe(s)}
/* ішек тек бастапқы және соңғы жерде: басты бетте — баннерден кейін және футерде, плейлистте — тек тақырыптан кейін */
var r=document.querySelector(".row"),f=document.querySelector("footer");
if(r)mk(r,"top");
if(f){if(r)mk(f,"top");else f.style.borderTop="1px solid var(--line)"}
var h=document.querySelector(".page-head");if(h)mk(h,"bottom");
})();

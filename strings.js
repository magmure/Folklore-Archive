/* Бөлімдер арасындағы домбыра ішегі: көрінгенде және курсор апарғанда бір рет діріл қағады */
(function(){
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches,NS="http://www.w3.org/2000/svg";
function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
function mk(host,pos){
  var s=el("svg",{"class":"str "+pos,"aria-hidden":"true"}),p=el("path",{}),a=el("circle",{"class":"peg",cy:12,r:4.5}),b=el("circle",{"class":"peg",cy:12,r:4.5});
  s.append(p,a,b);host.append(s);var raf=0;
  function draw(A,t){var W=s.getBoundingClientRect().width||1,d="M8,12";
    for(var x=8;x<=W-8;x+=6){d+="L"+x+","+(12+Math.sin(Math.PI*(x-8)/(W-16))*A*Math.sin(x/16+t/35)).toFixed(1)}
    p.setAttribute("d",d+"L"+(W-8)+",12");s.setAttribute("viewBox","0 0 "+W+" 24");a.setAttribute("cx",8);b.setAttribute("cx",W-8)}
  function pluck(){if(RM)return;cancelAnimationFrame(raf);var t0=performance.now();
    (function f(n){var t=n-t0,A=7*Math.exp(-t/450);draw(A,t);if(A>.15)raf=requestAnimationFrame(f);else draw(0,0)})(t0)}
  draw(0,0);addEventListener("resize",function(){draw(0,0)});s.addEventListener("mouseenter",pluck);
  new IntersectionObserver(function(en,o){if(en[0].isIntersecting){pluck();o.disconnect()}},{threshold:1}).observe(s)}
document.querySelectorAll(".row").forEach(function(r){mk(r,"top")});
var f=document.querySelector("footer");if(f)mk(f,"top");
var h=document.querySelector(".page-head");if(h)mk(h,"bottom");
})();

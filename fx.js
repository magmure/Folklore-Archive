/* Анимация: секциялардың бірте-бірте пайда болуы (scroll reveal). Қозғалысты азайту қосулы болса, жұмыс істемейді. */
(function(){
if(matchMedia("(prefers-reduced-motion:reduce)").matches||!("IntersectionObserver" in window))return;
document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded",function(){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".row,.points li,.slot").forEach(function(e){io.observe(e)});
});
})();

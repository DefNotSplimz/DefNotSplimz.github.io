(function(){
  "use strict";
  if(!("IntersectionObserver" in window)||!window.matchMedia)return;
  var preference=window.matchMedia("(prefers-reduced-motion: reduce)");
  if(preference.matches)return;
  document.documentElement.classList.add("motion-ready");
  // Only short, one-time entrances. No scroll listeners, no animation loop,
  // and elements remain visible before intersection or if JavaScript fails.
  var items=document.querySelectorAll(".section-aside,.service-list article,.experience-copy,.process-head,.timeline li,.report,.practical,.about-copy,.documentation-intro,.doc-benefits article,.cooperation,.contact-top");
  var initialHeight=window.innerHeight;
  var observer=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(!entry.isIntersecting)return;
      observer.unobserve(entry.target);
      if(!preference.matches)entry.target.classList.add("enter-once");
    });
  },{root:null,rootMargin:"0px 0px -24px 0px",threshold:0});
  Array.prototype.forEach.call(items,function(el){
    // Avoid animating the initial viewport, and therefore delaying first paint.
    if(el.getBoundingClientRect().top>initialHeight)observer.observe(el);
  });
})();

// Preserve an existing section anchor when changing language.
(function(){
  var links=document.querySelectorAll(".language-switch a");
  function update(){
    var hash=location.hash;
    if(hash && !document.getElementById(hash.substring(1)))hash="";
    links.forEach(function(a){var base=a.getAttribute("href").split("#")[0];a.setAttribute("href",base+hash);});
  }
  update();window.addEventListener("hashchange",update);
})();

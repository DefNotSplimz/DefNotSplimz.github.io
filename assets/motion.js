(() => {
  'use strict';
  // Keep the anchor between languages; never rewrite the active page's URL.
  const languageLinks=Array.from(document.querySelectorAll('.language-switch a'));
  const languageSync=()=>{
    const hash=location.hash;
    const valid=hash && document.getElementById(hash.slice(1)) ? hash : '';
    languageLinks.forEach(link=>link.setAttribute('href',link.getAttribute('href').split('#')[0]+valid));
  };
  languageSync();
  window.addEventListener('hashchange',languageSync);
  if(!window.matchMedia)return;
  // Measure the actual sticky header rather than reserve a fixed, guessed height.
  const header=document.querySelector('.site-header');
  const sticky=window.matchMedia('(min-width: 1021px)');
  const root=document.documentElement;
  const offset=()=>root.style.setProperty('--header-offset',(header && sticky.matches?Math.ceil(header.getBoundingClientRect().height):0)+'px');
  offset();
  if(header && 'ResizeObserver' in window)new ResizeObserver(offset).observe(header);
  else window.addEventListener('resize',offset,{passive:true});
  if(sticky.addEventListener)sticky.addEventListener('change',offset);
  else sticky.addListener(offset);
  if(!('IntersectionObserver' in window))return;
  // Navigation shows the current section without interfering with history or scroll.
  const sectionLinks=Array.from(document.querySelectorAll('.site-header nav a,.header-link'));
  const sections=Array.from(document.querySelectorAll('main>section[id]'));
  const visible=new Set();
  function activeSection(){
    const candidates=sections.filter(section=>visible.has(section));
    const selected=candidates.length?candidates[0].id:'';
    sectionLinks.forEach(link=>{
      if(selected && link.getAttribute('href')==='#'+selected)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  const sectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting)visible.add(entry.target);else visible.delete(entry.target)});
    activeSection();
  },{root:null,rootMargin:'-80px 0px 0px 0px',threshold:0});
  sections.forEach(section=>sectionObserver.observe(section));
  // One short entrance per below-the-fold editorial block. Content is never hidden.
  const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(preference.matches)return;
  root.classList.add('motion-ready');
  const items=Array.from(document.querySelectorAll('.about-copy,.about-mark,.section-aside,.service-list>article,.service-mail,.experience-copy,.experience-visual,.process-head,.timeline>li,.cooperation,.documentation-intro,.report,.doc-benefits>article,.practical-title,.compact-questions,.contact-top'));
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      observer.unobserve(entry.target);
      if(!preference.matches)entry.target.classList.add('enter-once');
    });
  },{root:null,rootMargin:'0px 0px -18px 0px',threshold:0});
  items.forEach(el=>{
    if(el.getBoundingClientRect().top>window.innerHeight)observer.observe(el);
  });
})();

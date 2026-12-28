(() => {
  'use strict';
  // Parallax is limited to the decorative layers. Text, controls and scrolling remain normal.
  const fields = Array.from(document.querySelectorAll('.depth-field img'));
  if (!fields.length || !window.matchMedia || !('requestAnimationFrame' in window)) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const small = window.matchMedia('(max-width: 900px)');
  let requested = false;
  let running = false;
  function update() {
    requested = false;
    if (!running || reduced.matches) return;
    const height = window.innerHeight || 1;
    const strength = small.matches ? 0.035 : 0.064;
    const limit = small.matches ? 28 : 57;
    const values = fields.map(field => {
      const bounds = field.parentElement.getBoundingClientRect();
      if (bounds.bottom < -100 || bounds.top > height + 100) return null;
      return Math.max(-limit, Math.min(limit, ((height / 2) - (bounds.top + bounds.height / 2)) * strength));
    });
    fields.forEach((field, i) => { if (values[i] !== null) field.style.setProperty('--depth-shift', values[i].toFixed(2) + 'px'); });
  }
  function schedule() {
    if (!requested && running) { requested = true; window.requestAnimationFrame(update); }
  }
  function refreshPreference() {
    if (reduced.matches) {
      running = false;
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      fields.forEach(field => field.style.removeProperty('--depth-shift'));
    } else if (!running) {
      running = true;
      window.addEventListener('scroll', schedule, {passive:true});
      window.addEventListener('resize', schedule, {passive:true});
      schedule();
    }
  }
  document.addEventListener('toggle', schedule, true);
  if (reduced.addEventListener) reduced.addEventListener('change', refreshPreference);
  else if (reduced.addListener) reduced.addListener(refreshPreference);
  refreshPreference();
})();

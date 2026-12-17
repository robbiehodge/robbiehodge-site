(() => {
  const clip = document.querySelector('.service-film');
  if (!clip || !('IntersectionObserver' in window) || navigator.connection?.saveData) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;

  function update() {
    if (!visible || document.hidden || reduced.matches) {
      clip.pause();
      return;
    }
    if (!clip.hasAttribute('src')) {
      clip.src = matchMedia('(max-width: 760px)').matches
        ? clip.dataset.mobile : clip.dataset.desktop;
    }
    clip.play().catch(() => { /* Keep the poster when autoplay is blocked. */ });
  }

  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.15;
    update();
  }, {threshold: 0.15}).observe(clip);
})();

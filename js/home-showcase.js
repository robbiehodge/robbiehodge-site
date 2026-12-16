(() => {
  const board = document.querySelector('.showcase-board');
  if (!board || !('IntersectionObserver' in window)) return;

  const flow = board.querySelector('.showcase-window');
  const toggle = board.querySelector('.showcase-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;
  let pausedByUser = false;

  function syncPlayback() {
    toggle.hidden = reducedMotion.matches;
    board.toggleAttribute('data-running', inView && !document.hidden && !reducedMotion.matches && !pausedByUser);
  }

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.25;
    syncPlayback();
  }, { threshold: 0.25 });

  toggle.addEventListener('click', () => {
    pausedByUser = !pausedByUser;
    toggle.textContent = pausedByUser ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', (pausedByUser ? 'Play' : 'Pause') + ' workflow animation');
    syncPlayback();
  });
  reducedMotion.addEventListener('change', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);

  board.setAttribute('data-enhanced', '');
  syncPlayback();
  observer.observe(flow);
})();

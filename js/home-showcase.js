(() => {
  const board = document.querySelector('.showcase-board');
  if (!board || !('IntersectionObserver' in window)) return;

  const flow = board.querySelector('.showcase-window');
  const toggle = board.querySelector('.showcase-toggle');
  const film = board.querySelector('.showcase-film');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;
  let filmInView = false;
  let pausedByUser = false;

  function syncPlayback() {
    const allowMotion = !document.hidden && !reducedMotion.matches && !pausedByUser;
    toggle.hidden = reducedMotion.matches;
    board.toggleAttribute('data-running', inView && allowMotion);

    if (filmInView && allowMotion) {
      if (!film.hasAttribute('src')) film.src = film.dataset.src;
      if (film.paused) film.play().catch(() => {});
    } else if (!film.paused) {
      film.pause();
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.25;
    syncPlayback();
  }, { threshold: 0.25 });

  const filmObserver = new IntersectionObserver(([entry]) => {
    filmInView = entry.intersectionRatio >= 0.25;
    syncPlayback();
  }, { threshold: 0.25 });

  film.addEventListener('playing', () => film.setAttribute('data-ready', ''), { once: true });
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
  filmObserver.observe(film);
})();

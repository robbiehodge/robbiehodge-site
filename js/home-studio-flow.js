(() => {
  const flow = document.querySelector('.studio-flow');
  if (!flow || !('IntersectionObserver' in window)) return;

  const film = flow.querySelector('.studio-flow-film');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false;

  function syncStage() {
    if (!flow.hasAttribute('data-film-ready')) return;
    const time = film.currentTime;
    const stage = time < 1.08 || time >= 7.85 ? 'click' : time < 5.63 ? 'connect' : 'sale';
    if (flow.dataset.stage !== stage) flow.dataset.stage = stage;
  }

  function syncPlayback() {
    if (inView && !document.hidden && !reducedMotion.matches) {
      if (!film.hasAttribute('src')) film.src = film.dataset.src;
      if (film.paused) film.play().catch(() => {});
    } else {
      film.pause();
    }

    if (reducedMotion.matches) showPoster();
  }

  function showPoster() {
    flow.removeAttribute('data-film-ready');
    flow.removeAttribute('data-stage');
  }

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.25;
    syncPlayback();
  }, {threshold: 0.25});

  film.addEventListener('playing', () => {
    flow.setAttribute('data-film-ready', '');
    syncStage();
  });
  film.addEventListener('timeupdate', syncStage);
  film.addEventListener('error', showPoster);
  reducedMotion.addEventListener('change', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
  observer.observe(film.parentElement);
})();

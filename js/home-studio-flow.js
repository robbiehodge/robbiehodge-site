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

(() => {
  const clip = document.querySelector('.city-film');
  if (!clip || !('IntersectionObserver' in window) || navigator.connection?.saveData) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;

  function update() {
    if (!visible || document.hidden || reduced.matches) {
      clip.pause();
      if (reduced.matches) clip.classList.remove('is-playing');
      return;
    }
    if (!clip.hasAttribute('src')) {
      clip.src = matchMedia('(max-width: 760px)').matches
        ? clip.dataset.mobile : clip.dataset.desktop;
    }
    clip.play().catch(() => clip.classList.remove('is-playing'));
  }

  clip.addEventListener('playing', () => clip.classList.add('is-playing'));
  clip.addEventListener('error', () => clip.classList.remove('is-playing'));
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.15;
    update();
  }, {threshold: 0.15}).observe(clip);
})();

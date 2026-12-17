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
  const start = document.querySelector('.film-start');
  if (!clip || !start || navigator.connection?.saveData) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = !('IntersectionObserver' in window);
  let blocked = false;

  function update() {
    if (!visible || document.hidden || reduced.matches) {
      clip.pause();
      if (reduced.matches) {
        start.hidden = true;
        clip.classList.remove('is-playing');
      }
      return;
    }
    if (blocked) {
      start.hidden = false;
      return;
    }
    if (!clip.hasAttribute('src')) {
      clip.muted = true;
      clip.src = matchMedia('(max-width: 760px)').matches
        ? clip.dataset.mobile : clip.dataset.desktop;
    }
    clip.play().catch(error => {
      if (error.name === 'NotAllowedError' && clip.paused) {
        blocked = true;
        start.hidden = reduced.matches;
      }
    });
  }

  start.addEventListener('click', () => {
    blocked = false;
    update();
  });
  clip.addEventListener('playing', () => {
    blocked = false;
    start.hidden = true;
    clip.classList.add('is-playing');
  });
  clip.addEventListener('error', () => {
    start.hidden = true;
    clip.classList.remove('is-playing');
  });
  reduced.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }).observe(clip);
  } else {
    update();
  }
})();

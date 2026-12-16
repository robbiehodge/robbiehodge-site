(() => {
  const flow = document.querySelector('.studio-flow');
  if (!flow || !('IntersectionObserver' in window)) return;

  let inView = false;

  function syncPlayback() {
    flow.toggleAttribute('data-running', inView && !document.hidden);
  }

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= 0.25;
    syncPlayback();
  }, {threshold: 0.25});

  flow.setAttribute('data-motion', '');
  observer.observe(flow.querySelector('.studio-flow-screen'));
  document.addEventListener('visibilitychange', syncPlayback);
})();

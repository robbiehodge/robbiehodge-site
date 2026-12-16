(() => {
  const flow = document.querySelector('.studio-flow');
  if (!flow) return;

  const replay = flow.querySelector('.studio-flow-replay');
  const signal = flow.querySelector('.studio-flow-signal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function play() {
    if (reducedMotion.matches) return;
    flow.classList.remove('is-running');
    signal.getBoundingClientRect();
    flow.classList.add('is-running');
  }

  function syncMotionPreference() {
    replay.hidden = reducedMotion.matches;
    if (reducedMotion.matches) flow.classList.remove('is-running');
  }

  replay.addEventListener('click', play);
  signal.addEventListener('animationend', () => flow.classList.remove('is-running'));
  reducedMotion.addEventListener('change', syncMotionPreference);
  syncMotionPreference();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      play();
    }, { threshold: 0.5 });
    observer.observe(flow.querySelector('.studio-flow-visual'));
  }
})();

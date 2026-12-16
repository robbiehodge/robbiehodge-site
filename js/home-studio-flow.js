(() => {
  const flow = document.querySelector('.studio-flow');
  if (!flow) return;

  const control = flow.querySelector('.studio-flow-control');
  const signal = flow.querySelector('.studio-flow-signal');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setPlayback(state) {
    flow.dataset.playback = state;
    control.textContent = {playing: 'Pause animation', paused: 'Resume animation', idle: 'Replay animation'}[state];
  }

  function syncMotionPreference() {
    control.hidden = reducedMotion.matches;
    if (reducedMotion.matches) setPlayback('idle');
  }

  control.addEventListener('click', () => {
    setPlayback(flow.dataset.playback === 'playing' ? 'paused' : 'playing');
  });
  signal.addEventListener('animationend', () => setPlayback('idle'));
  reducedMotion.addEventListener('change', syncMotionPreference);
  setPlayback('idle');
  syncMotionPreference();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      if (!reducedMotion.matches && flow.dataset.playback === 'idle') setPlayback('playing');
    }, { threshold: 0.5 });
    observer.observe(flow.querySelector('.studio-flow-visual'));
  }
})();

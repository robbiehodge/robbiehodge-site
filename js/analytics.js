// Load only on the public site. QA runners can also set window.__RH_TEST__
// before navigation or start a test tab with ?rh_test=1.
(() => {
  if (location.hostname !== 'robbiehodge.com' || location.protocol !== 'https:') return;
  if (navigator.webdriver || window.__RH_TEST__ || window.gtag) return;

  const testVisit = new URLSearchParams(location.search).get('rh_test') === '1';
  try {
    if (testVisit) sessionStorage.setItem('rh_test', '1');
    if (sessionStorage.getItem('rh_test') === '1') return;
  } catch {
    // Storage may be unavailable. Still honor the explicit test flag.
    if (testVisit) return;
  }

  const id = 'G-9CPX0MFSJN';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // The config command sends the initial page view automatically.
  window.gtag('config', id);

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);
})();

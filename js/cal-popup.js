// Shared Calendly popup for the homepage and blog.
(function () {
  if (document.getElementById('calPopup') || sessionStorage.getItem('calPopupSeen')) return;

  document.body.insertAdjacentHTML('beforeend', `
    <dialog id="calPopup" class="cal-popup" aria-labelledby="calPopupTitle">
      <button type="button" class="cal-popup-close" aria-label="Close booking popup" autofocus>×</button>
      <p class="cal-popup-availability">Available for select engagements</p>
      <h2 id="calPopupTitle">Let's talk about <em>your business.</em></h2>
      <p class="cal-popup-description">30 minutes. No pitch. Just a direct conversation about your marketing and what would actually move the needle.</p>
      <a class="cal-popup-book" href="https://calendly.com/me-robbiehodge/30min" target="_blank" rel="noopener">Book a 30-Minute Call</a>
      <button type="button" class="cal-popup-later">Maybe later</button>
    </dialog>
  `);

  var popup = document.getElementById('calPopup');
  var shown = false;
  var cancelled = false;
  var loadedAt = Date.now();

  function show() {
    if (shown || cancelled || sessionStorage.getItem('calPopupSeen')) return;
    shown = true;
    popup.showModal();
  }

  // Show once, on desktop exit intent or after 45 seconds.
  setTimeout(show, 45000);
  document.addEventListener('mouseout', function (e) {
    if (!e.relatedTarget && e.clientY <= 0 && Date.now() - loadedAt > 5000) show();
  });
  ['overjaw:open', 'overjaw:lead'].forEach(function (name) {
    window.addEventListener(name, function () { cancelled = true; });
  });

  popup.querySelectorAll('button, a').forEach(function (control) {
    control.addEventListener('click', function () { popup.close(); });
  });
  popup.addEventListener('click', function (e) {
    if (e.target !== popup) return;
    var bounds = popup.getBoundingClientRect();
    if (e.clientX < bounds.left || e.clientX > bounds.right ||
        e.clientY < bounds.top || e.clientY > bounds.bottom) popup.close();
  });
  popup.addEventListener('close', function () {
    sessionStorage.setItem('calPopupSeen', '1');
  });
})();

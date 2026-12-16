(() => {
  const tablist = document.querySelector('.showcase-tabs');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  let activeIndex = 0;

  panels.forEach((panel, index) => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabs[index].id);
    panel.tabIndex = 0;
    panel.hidden = index !== activeIndex;
  });
  tablist.hidden = false;

  function select(index) {
    if (index === activeIndex) return;

    tabs[activeIndex].setAttribute('aria-selected', 'false');
    tabs[activeIndex].tabIndex = -1;
    panels[activeIndex].hidden = true;
    panels[activeIndex].classList.remove('showcase-animate');

    activeIndex = index;
    tabs[index].setAttribute('aria-selected', 'true');
    tabs[index].tabIndex = 0;
    panels[index].hidden = false;
    panels[index].classList.add('showcase-animate');
  }

  tabs.forEach((tab, index) => tab.addEventListener('click', () => select(index)));
  tablist.addEventListener('keydown', event => {
    const last = tabs.length - 1;
    let next;
    switch (event.key) {
      case 'ArrowLeft': next = (activeIndex + last) % tabs.length; break;
      case 'ArrowRight': next = (activeIndex + 1) % tabs.length; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    select(next);
    tabs[next].focus();
  });
})();

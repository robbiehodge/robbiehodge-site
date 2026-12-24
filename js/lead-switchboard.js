const switchboard = document.querySelector('.lead-switchboard');
const patchButton = switchboard.querySelector('button');
const status = switchboard.querySelector('[role="status"]');

patchButton.addEventListener('click', () => {
  const patched = switchboard.dataset.route === 'unassigned';
  switchboard.dataset.route = patched ? 'patched' : 'unassigned';
  patchButton.textContent = patched ? 'Reset demo' : 'Assign someone to call back';
  status.textContent = patched
    ? 'A teammate is assigned to call back.'
    : 'Nobody is assigned to call back.';
});

patchButton.hidden = false;

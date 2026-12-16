const switchboard = document.querySelector('.lead-switchboard');
const patchButton = switchboard.querySelector('button');
const handoff = switchboard.querySelector('[data-switchboard-handoff]');
const destination = switchboard.querySelector('[data-switchboard-destination]');
const outcome = switchboard.querySelector('[data-switchboard-result]');
const status = switchboard.querySelector('[role="status"]');

patchButton.addEventListener('click', () => {
  const patched = switchboard.dataset.route === 'unassigned';
  switchboard.dataset.route = patched ? 'patched' : 'unassigned';
  patchButton.setAttribute('aria-pressed', String(patched));
  handoff.textContent = patched ? 'Callback task' : 'Shared inbox';
  destination.textContent = patched ? 'On-call teammate' : 'No callback owner';
  outcome.textContent = patched ? 'Assigned' : 'Waiting';
  status.textContent = patched
    ? 'The on-call teammate now owns the callback.'
    : 'The voicemail was saved. Nobody has a callback task.';
});

patchButton.hidden = false;

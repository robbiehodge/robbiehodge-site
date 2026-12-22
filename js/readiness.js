(() => {
  const check = document.querySelector('#check');
  const questions = [...check.querySelectorAll('select')];

  function score() {
    const answers = questions.map(q => q.value);
    const completed = answers.filter(Boolean).length;
    const points = answers.filter(value => value === '1').length;
    const heading = check.querySelector('strong');
    const advice = check.querySelector('.readout p');
    if (completed < questions.length) {
      heading.textContent = completed + ' of 5 answered';
      advice.textContent = 'Answer all five for a suggested next step.';
      return;
    }

    heading.textContent = points + ' / 5 readiness checks passed';
    const steps = [
      'Look for a more frequent task or try a simple reminder first.',
      'Write down the repeatable steps and separate out exceptions.',
      'Choose which record decides whether the next step should happen.',
      'Name a reviewer who can stop an incorrect action before it reaches a customer.',
      'Time a manual run and count corrections so you have a baseline.'
    ];
    const gaps = [2, 3, 0, 1, 4].filter(i => answers[i] === '0');
    advice.textContent = gaps.length
      ? gaps.map(i => steps[i]).join(' ')
      : 'Try a small pilot. Replay ten past cases without sending anything. Compare review time and errors with the manual process. If a simple rule works, use it.';
  }

  check.addEventListener('change', score);
  check.querySelector('button').addEventListener('click', () => {
    questions.forEach(q => { q.value = ''; });
    score();
    questions[0].focus();
  });
  score();
  check.hidden = false;
})();

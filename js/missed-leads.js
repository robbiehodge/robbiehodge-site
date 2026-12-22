(() => {
  const get = id => document.getElementById(id);
  const set = (id, value) => { get(id).textContent = value; };
  const inputs = [...get('numbers').querySelectorAll('input')];
  const money = new Intl.NumberFormat('en-US', {
    style:'currency', currency:'USD', minimumFractionDigits:0, maximumFractionDigits:2
  });
  const dollars = n => n > 0 && n < .005 ? 'Under $0.01' : money.format(n);
  const count = n => n > 0 && n < .005 ? '<0.01' : n.toLocaleString('en-US',{maximumFractionDigits:2});

  function update() {
    const invalid = inputs.find(field => !field.validity.valid);
    inputs.forEach(field => field.setAttribute('aria-invalid', String(!field.validity.valid)));
    const [missed, reach, close, sale] = inputs.map(input => input.valueAsNumber);
    const conversations = missed * reach / 100;
    const wins = conversations * close / 100;
    const total = wins * sale;
    set('count', invalid ? '—' : count(missed));
    set('conversations', invalid ? '—' : count(conversations));
    set('wins', invalid ? '—' : count(wins));
    set('total', invalid ? '—' : dollars(total));
    get('result').style.setProperty('--all', invalid || !missed ? '0%' : '100%');
    get('result').style.setProperty('--reach', invalid || !missed ? '0%' : reach+'%');
    get('result').style.setProperty('--wins', invalid || !missed ? '0%' : reach*close/100+'%');
    if (invalid) {
      set('delta', invalid.id === 'missed' ? 'Use a whole number from 0 to 1,000,000 for missed leads.' :
        invalid.id === 'sale' ? 'Enter a sale value from $0 to $10,000,000 with up to two decimal places.' :
        'Use percentages from 0 to 100 with up to two decimal places.');
      return;
    }
    const next = Math.min(100, reach + 10);
    const extra = missed * (next - reach) * close / 10000 * sale;
    set('delta', !missed ? 'No missed leads in this example.' :
      !sale || !close ? 'This scenario has no revenue per conversation.' :
      reach === 100 ? 'This assumes every missed prospect responds.' :
      'At a '+count(next)+'% reach rate, the model adds '+dollars(extra).replace('Under','under')+' per month.');
  }
  inputs.forEach(input => input.addEventListener('input',update));
  get('reset').addEventListener('click',() => {
    inputs.forEach(input => { input.value = input.defaultValue; });
    update();
  });
  update();
})();

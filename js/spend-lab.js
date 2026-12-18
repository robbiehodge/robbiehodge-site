(() => {
  const get = id => document.getElementById(id);
  const inputs = ['monthly', 'clicks', 'cost'].map(get);
  const dollars = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2
  });
  function calculate() {
    const [budget, count, cost] = inputs.map(input => input.valueAsNumber);
    const monthly = count * Math.round(cost * 100);
    const cents = Math.round(budget * 100);
    const invalid = inputs.find(input => !input.validity.valid);
    let message = '';
    if (invalid) {
      message = invalid === inputs[1]
        ? 'Enter a whole number of clicks from 0 to 9,999,999.'
        : 'Enter a dollar amount from 0 to 999,999,999 with up to two decimal places.';
    } else if (monthly > cents) {
      message = 'Those clicks cost more than the monthly budget. Check the numbers and date range.';
    }
    inputs.forEach(input => input.setAttribute('aria-invalid', String(!input.validity.valid)));
    get('result-label').textContent = inputs.every(i => i.value === i.defaultValue)
      ? 'Example estimate' : 'Your estimate';
    get('lab-error').textContent = message;
    get('lab-error').hidden = !message;
    get('lab-figures').hidden = Boolean(message);
    if (message) return;
    const percent = cents ? monthly / cents * 100 : 0;
    get('amount').textContent = dollars.format(monthly / 100);
    get('annual').textContent = dollars.format(monthly * 12 / 100);
    get('share').textContent = percent > 0 && percent < .1 ? '<0.1%' :
      percent > 99.9 && percent < 100 ? '>99.9%' : Number(percent.toFixed(1)) + '%';
    get('lab-fill').style.width = percent + '%';
  }
  inputs.forEach(input => input.addEventListener('input', calculate));
  get('reset-spend').addEventListener('click', () => {
    inputs.forEach(input => { input.value = input.defaultValue; });
    calculate();
  });
  calculate();
})();

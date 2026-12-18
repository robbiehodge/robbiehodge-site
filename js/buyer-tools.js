(() => {
  const get = id => document.getElementById(id);
  const money = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});
  const put = (id, text) => { get(id).textContent = text; };
  const quotes = get('quotes');
  function update() {
    if (quotes) {
      for (const id of ['hire','agency','fraction']) {
        const input = get(id);
        put(id+'Out', input.validity.valid ? money.format(input.valueAsNumber * (id === 'hire' ? 1 : 12)) : 'Enter cost');
      }
      return;
    }
    const fields = [...get('profit').querySelectorAll('input')];
    const valid = fields.every(input => input.validity.valid);
    const [price, product, shipping, fees, ads] = fields.map(input => Math.round(input.valueAsNumber * 100));
    const cost = product + shipping + fees;
    const cap = price - cost;
    const net = cap - ads;
    const fmt = n => money.format(n / 100);
    put('net', valid ? fmt(net) : '—');
    put('cap', valid ? (cap < 0 ? 'None' : fmt(cap)) : '—');
    put('roas', valid && cap > 0 ? (price / cap).toFixed(2)+'×' : '—');
    put('legend', valid ? 'Costs '+fmt(cost)+' · Ads '+fmt(ads)+' · '+(net < 0 ? 'Loss ' : 'Left ')+fmt(Math.abs(net)) : '');
    put('note', !valid ? 'Use $0 to $999,999,999 with up to two decimal places in each field.' :
      cap < 0 ? 'You lose '+fmt(-cap)+' before paying for ads. Review pricing and costs first.' :
      net < 0 ? 'Cut acquisition cost by '+fmt(-net)+' per customer to break even before overhead.' :
      net === 0 ? 'This order breaks even before overhead.' : 'You have '+fmt(net)+' left to cover overhead and profit.');
    const chart = document.querySelector('.bar');
    chart.classList.toggle('loss',net < 0);
    const values = net < 0 ? [cost, cap > 0 ? cap : 0, -net] : [cost, ads, net];
    if (cap < 0) values[0] = price;
    [...chart.children].forEach((el,i) => { el.style.flexGrow = valid ? values[i] : 0; });
  }
  (quotes || get('profit')).addEventListener('input',update);
  get('reset')?.addEventListener('click',() => {
    get('profit').querySelectorAll('input').forEach(el => { el.value = el.defaultValue; });
    update();
  });
  update();
})();

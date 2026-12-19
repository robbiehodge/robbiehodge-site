(() => {
  const art = document.querySelector('.op-intro canvas');
  const ctx = art.getContext('2d');
  const variant = Number(art.dataset.variant);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let running = false, frame, last = 0;
  function draw(time) {
    const w = art.width, h = art.height;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w * .51, h * .52);
    const unit = Math.min(w, h) / 415;
    ctx.scale(unit, unit);
    ctx.rotate(-.34 + variant * .11);
    ctx.globalCompositeOperation = 'lighter';
    // Project a twisting bundle of filaments. Depth changes opacity and scale.
    for (let j = 0; j < 74; j++) {
      const phase = j * Math.PI * 2 / 74;
      const angle = phase + time * .32;
      ctx.beginPath();
      let point;
      const cursor = Math.floor(180 * ((time * .12 + j / 74) % 1));
      for (let i = 0; i <= 180; i++) {
        const t = i * Math.PI / 90;
        const a = angle + t * (2 + variant % 3);
        const radius = 123 + Math.cos(a) * 47 + 16 * Math.sin(3*t + time*.5);
        const z = 65 * Math.sin(a) + 59 * Math.sin(t + time * .3);
        const scale = 460 / (460 - z);
        const x = radius * Math.cos(t) * scale * 1.19;
        const y = (radius * Math.sin(t) * .72 + z * .6) * scale;
        ctx.lineTo(x, y);
        if (i === cursor) point = [x,y,scale];
      }
      ctx.closePath();
      ctx.strokeStyle = Math.sin(angle) > .24 ? 'rgba(186,248,83,.42)' : 'rgba(52,215,194,.28)';
      ctx.lineWidth = .45 + .28 * Math.sin(angle);
      ctx.stroke();
      if (j%3 === 0) {
        ctx.beginPath();
        ctx.arc(point[0],point[1],point[2]*1.6,0,Math.PI*2);
        ctx.fillStyle = '#ecffb0';
        ctx.fill();
      }
    }
    ctx.restore();
  }
  function tick(t) {
    if (t-last>40) { draw(t/1000); last=t; }
    frame=requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    if (running && !motion.matches && !document.hidden) frame=requestAnimationFrame(tick);
    else draw(0);
  }
  if (ctx) {
    new ResizeObserver(() => {
      const dpi = Math.min(devicePixelRatio, 1.6);
      art.width = Math.round(art.clientWidth*dpi);
      art.height = Math.round(art.clientHeight*dpi);
      draw(0);
    }).observe(art);
    new IntersectionObserver(([entry]) => { running=entry.isIntersecting; refresh(); }).observe(art);
    motion.addEventListener('change',refresh);
    document.addEventListener('visibilitychange',refresh);
  }

  const tool = document.querySelector('.op-tool');
  if (!tool) return;
  const get = id => document.getElementById(id);
  const set = (id,value) => { get(id).textContent=value; };
  const samples = [[3,4,2,1,2,2],[4,6,5,1,3,1],[1,3,1,4,3,7],[3,6,2,0,4,2],[1,1,1,1,1,1]];
  const ideas = [
    'Draft a reply from the inquiry. Let the owner confirm availability before sending.',
    'Prepare a proposal from approved notes. Have the owner check every price.',
    'Extract next steps from call notes. Check the record and owner before saving.',
    'Flag unusual search terms each morning. Review each exclusion before changing spend.',
    'Summarize changes in a weekly report. Match totals against the original export.',
    'Draft a response using current policies. Send exceptions to a supervisor.'
  ];
  const tasks = Array.from(tool.querySelectorAll('fieldset input'));
  const bars = Array.from({length:48}, () => tool.querySelector('.meter').appendChild(document.createElement('i')));
  const money = value => value.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2});
  const hours = value => value > 0 && value < .01 ? 'under 0.01' : value.toLocaleString('en-US',{maximumFractionDigits:2});
  function update() {
    const values = tasks.map(el=>el.valueAsNumber);
    const sum = values.reduce((a,b)=>a+b,0);
    const share = get('share').valueAsNumber / 100;
    set('percent', get('share').value+'%');
    const valid = !tool.querySelector(':invalid') && sum <= 168;
    const best = values.indexOf(Math.max(...values));
    const scale = get('people').valueAsNumber * share;
    const rate = get('rate').valueAsNumber;
    const total = sum * scale;
    bars.forEach((bar,i) => {
      const weight = valid && sum ? values[Math.floor(i/8)]/values[best] : 0;
      bar.style.setProperty('--height', (4+weight*96*Math.sin((i%8+.5)*Math.PI/8))+'%');
      bar.classList.toggle('lit',valid && total>0 && i < Math.round(48*share));
    });
    set('hours',valid ? hours(total)+' hours/week':'Check inputs');
    set('annual',valid ? money(total*52*rate)+' of annual labor capacity' :
      sum>168 ? 'Weekly hours per person cannot exceed 168.' : 'Complete every field. Use 1–10,000 people, $0–$100,000 per hour and nonnegative hours with up to two decimals.');
    set('best',!valid ? '' : total ? 'First pilot · '+tasks[best].parentElement.textContent.trim() : 'No time recovered');
    const examples = [
      'Turn job notes into a draft estimate. Ask the estimator to verify quantities and rates.',
      'Pull agreed next steps from meeting notes. Ask the account owner to verify dates before updating the CRM.',
      'Draft a return reply using the order status and store policy. Flag exceptions for a person.',
      'Turn an approved scope into a proposal. Ask the project lead to check exclusions and fees.'
    ];
    const industry = get('industry').selectedIndex;
    const example = [1,2,5,1][industry] === best ? examples[industry] : ideas[best];
    set('idea', valid && total ? example : '');
    const pilot = values[best]*scale;
    set('pilot',valid && total ? 'This task alone could return '+hours(pilot)+' hours a week, worth '+money(pilot*rate*52)+' per year. One build starts at $2,500.' : '');
  }
  function sample() {
    tasks.forEach((input,i)=>{input.value=samples[get('industry').selectedIndex][i];});
    update();
  }
  get('industry').addEventListener('change',sample);
  tool.addEventListener('input',update);
  get('reset').addEventListener('click',()=>{
    get('industry').selectedIndex=0;
    tool.querySelectorAll('input').forEach(input=>{input.value=input.defaultValue;});
    sample();
  });
  update();
})();

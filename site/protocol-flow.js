const figure = document.querySelector('.protocol-flow');
if (figure) {
  const svg = figure.querySelector('svg');
  const buttons = [...figure.querySelectorAll('button[data-path]')];
  const groups = [...svg.querySelectorAll('[data-route]')];
  const originalTransforms = groups.map(group => group.getAttribute('transform'));
  const note = figure.querySelector('[aria-live]');
  const descriptions = {
    compute: 'The scheduler assigns a task, the client runs it, and the verifier checks the result before the gateway grants access.',
    pay: 'The payment adapter confirms the agreed price has been paid or authorized. The gateway can then issue a pass for the resource.',
    contribute: 'The verifier checks a receipt for work already done for a project the site accepts. A valid receipt can qualify the client for access.'
  };
  let selected = 'compute';
  function draw() {
    const narrow = figure.clientWidth < 470;
    svg.setAttribute('viewBox', narrow ? '178 0 284 522' : '0 0 640 522');
    svg.classList.toggle('narrow', narrow);
    groups.forEach((group,i) => {
      const active = group.dataset.route === selected;
      group.classList.toggle('active',active);
      group.classList.toggle('omit',narrow && !active);
      group.setAttribute('transform', narrow ? 'translate(320 0)' : originalTransforms[i]);
    });
  }
  function select(path) {
    selected = path;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.path === path)));
    note.textContent = descriptions[path];
    draw();
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.path)));
  select(selected);
  new ResizeObserver(draw).observe(figure);
}

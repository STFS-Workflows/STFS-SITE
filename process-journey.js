(() => {
  const line = document.querySelector('.process-line');
  if (!line) return;

  const steps = [...line.querySelectorAll('.process-step')];
  if (steps.length < 2) return;

  const nodes = steps.map(step => step.querySelector('.process-node'));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 900px)');
  const rail = document.createElement('span');
  rail.className = 'process-rail';
  rail.setAttribute('aria-hidden', 'true');
  rail.append(document.createElement('span'));
  line.prepend(rail);

  const finale = document.createElement('span');
  finale.className = 'process-finale';
  finale.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 12; index++) {
    const ray = document.createElement('i');
    ray.style.setProperty('--ray-angle', (index * 30) + 'deg');
    finale.append(ray);
  }
  nodes.at(-1).append(finale);

  let frame = 0;
  function update() {
    frame = 0;
    const vertical = !desktop.matches;
    const bounds = line.getBoundingClientRect();
    const centers = nodes.map((node, index) => {
      const step = steps[index];
      return vertical
        ? step.offsetTop + node.offsetTop + node.offsetHeight / 2
        : step.offsetLeft + node.offsetLeft + node.offsetWidth / 2;
    });
    const start = centers[0];
    const length = centers.at(-1) - start;
    if (length <= 0) return;

    const entry = innerHeight * .86;
    const travel = vertical ? length + innerHeight * .12 : innerHeight * .47;
    const progress = Math.max(0, Math.min(1, (entry - bounds.top) / travel));
    const distance = progress * length;
    const active = centers.findLastIndex(center => center - start <= distance + 1);

    line.classList.add('process-animated');
    line.style.setProperty('--process-start', start + 'px');
    const rise = vertical ? 0 : 54;
    const railLength = Math.hypot(length, rise);
    line.style.setProperty('--process-length', railLength + 'px');
    line.style.setProperty('--process-angle', -Math.atan2(rise, length) + 'rad');
    line.style.setProperty('--process-distance', (motion.matches ? railLength : progress * railLength) + 'px');
    if (progress < .85 || motion.matches) line.classList.remove('process-finished');
    else if (progress >= .998) line.classList.add('process-finished');
    steps.forEach((step, index) => {
      step.classList.toggle('is-active', !motion.matches && progress > 0 && index === active);
      step.classList.toggle('is-complete', !motion.matches && index < active);
    });
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(schedule).observe(line);
  schedule();
})();

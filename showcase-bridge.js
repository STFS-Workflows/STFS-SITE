// Only changes the local portfolio preview, never the original client files.
(() => {
  if (window.parent === window) return;
  const style = document.createElement('style');
  style.textContent = 'html{overflow:hidden!important;scroll-behavior:auto!important}body{min-height:0!important}@media(min-width:761px){.hero{height:900px!important;min-height:900px!important}}.garden-banner{height:720px!important}.rating-card{bottom:54px!important}.reveal{opacity:1!important;transform:none!important;transition:none!important}.stfs-stage{transition:opacity .75s cubic-bezier(.22,1,.36,1)!important}@media(prefers-reduced-motion:reduce){.stfs-stage{transition:none!important}}';
  document.head.append(style);
  let queued = false, stages = [];
  const readiness = new Map(), prepared = new WeakSet(), revealed = new WeakSet();
  const signal = (key, ready) => {
    if (readiness.get(key) === ready) return;
    readiness.set(key, ready);
    parent.postMessage({ type: 'stfs-stage-ready', key, ready }, '*');
  };
  const report = () => {
    queued = false;
    const sections = {};
    stages = [...document.querySelectorAll('main > section')].map(section => {
      const key = section.id || section.classList[0];
      sections[key] = { y: section.getBoundingClientRect().top + scrollY, height: section.offsetHeight };
      section.classList.add('stfs-stage');
      if (!prepared.has(section)) {
        prepared.add(section);
        section.style.setProperty('opacity', '0', 'important');
      }
      return { node: section, key, y: sections[key].y };
    });
    parent.postMessage({ type: 'stfs-showcase-layout', height: Math.ceil(document.body.getBoundingClientRect().height), sections }, '*');
  };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(report); } };
  window.addEventListener('message', event => {
    if (event.source !== parent || event.data?.type !== 'stfs-showcase-scroll') return;
    const { frameTop, scale, viewportHeight } = event.data;
    if (![frameTop, scale, viewportHeight].every(Number.isFinite) || scale <= 0 || scale > 2 || viewportHeight <= 0) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (const stage of stages) {
      const top = frameTop + stage.y * scale;
      if (!revealed.has(stage.node) && (reduced || top < viewportHeight - 30)) {
        revealed.add(stage.node);
        stage.node.style.setProperty('opacity', '1', 'important');
        if (reduced) signal(stage.key, true);
        else setTimeout(() => signal(stage.key, true), 930);
      }
    }
  });
  new ResizeObserver(schedule).observe(document.body);
  document.querySelectorAll('img').forEach(img => { img.loading = 'eager'; img.addEventListener('load', schedule); });
  document.fonts?.ready.then(schedule);
  window.addEventListener('load', schedule);
  schedule();
})();

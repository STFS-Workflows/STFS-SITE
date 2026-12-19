// ---------- scroll reveal ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.reveal');

if (reduceMotion) {
  revealEls.forEach(el => el.classList.add('in'));
} else {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => io.observe(el));
}

// ---------- hero particle network canvas ----------
(() => {
  const canvas = document.getElementById('network');
  if (!canvas) return;
  // Decorative particle animation fights the browser's native momentum
  // scroll on touch devices and burns CPU for no visual payoff there —
  // skip it entirely on touch, matching the standing mobile-performance rule.
  if (window.matchMedia('(hover: none)').matches) {
    canvas.style.display = 'none';
    return;
  }
  const ctx = canvas.getContext('2d');
  let width, height, dpr;
  let particles = [];
  let animId = null;

  const POINT_COUNT_BASE = 60;
  const LINK_DIST = 130;
  const ACCENT = '53, 224, 193';

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.parentElement.clientWidth;
    height = canvas.parentElement.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const area = width * height;
    const count = Math.max(24, Math.min(70, Math.round(area / 18000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
    }));
  }

  function step() {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    }

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          const alpha = (1 - dist / LINK_DIST) * 0.35;
          ctx.strokeStyle = `rgba(${ACCENT}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACCENT}, 0.8)`;
      ctx.fill();
    }

    animId = requestAnimationFrame(step);
  }

  if (!reduceMotion) {
    resize();
    // Only run the (O(n^2) per frame) animation loop while the canvas is
    // actually visible — it was previously running forever in the
    // background even after scrolling past the hero, wasting CPU/GPU on
    // every frame for the rest of the page's lifetime (a real cause of
    // mobile jank/slowness).
    let isVisible = false;

    const io = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible && animId === null) {
        step();
      } else if (!isVisible && animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    });
    io.observe(canvas);

    window.addEventListener('resize', () => {
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
      resize();
      if (isVisible) step();
    });
  } else {
    resize();
    step();
    cancelAnimationFrame(animId);
  }
})();

// ---------- hero AI terminal demo ----------
(() => {
  const body = document.getElementById('termBody');
  if (!body) return;

  const script = [
    { who: 'user', text: 'Co się dzieje, gdy nie odbiorę telefonu?' },
    { who: 'ai', text: 'Centrala może przekazać numer do wspólnej kolejki.' },
    { who: 'user', text: 'Skąd zespół wie, kto ma oddzwonić?' },
    { who: 'ai', text: 'Sprawa trafia do konkretnej osoby wraz z godziną połączenia.' },
    { who: 'user', text: 'A po rozmowie?' },
    { who: 'ai', text: 'Pracownik zapisuje wynik. Reszta zespołu widzi, że sprawa jest zamknięta.' },
  ];

  if (reduceMotion) {
    script.forEach((line) => {
      const el = document.createElement('div');
      el.className = `term-line ${line.who}`;
      el.textContent = line.text;
      body.appendChild(el);
    });
    return;
  }

  let index = 0, offset = 0, timer, visible = false, line;
  const cursor = document.createElement('span');
  cursor.className = 'term-cursor';
  function advance() {
    if (!visible || document.hidden) return;
    if (index === script.length) {
      body.replaceChildren();
      index = 0;
    }
    const message = script[index];
    if (!offset) {
      line = document.createElement('div');
      line.className = 'term-line ' + message.who;
      body.append(line);
    }
    line.textContent = message.text.slice(0, ++offset);
    line.append(cursor);
    requestAnimationFrame(() => { body.scrollTop = body.scrollHeight; });
    let delay = 24;
    if (offset === message.text.length) {
      cursor.remove();
      offset = 0;
      delay = ++index === script.length ? 2600 : 700;
    }
    timer = setTimeout(advance, delay);
  }
  function syncPlayback() {
    clearTimeout(timer);
    if (visible && !document.hidden && !body.matches(':focus')) advance();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }, {threshold: .2}).observe(body);
  document.addEventListener('visibilitychange',syncPlayback);
  body.addEventListener('focus',syncPlayback);
  body.addEventListener('blur',syncPlayback);
})();

// ---------- mobile card sliders (Jak to dziala, Usługi, Współpraca) ----------
(() => {
  const sliders = [
    { grid: document.querySelector('#uslugi .services-grid--6'), key: 'uslugi' },
  ];

  sliders.forEach(({ grid, key }) => {
    if (!grid) return;
    const cards = Array.from(grid.children);
    grid.setAttribute('role','region');
    grid.setAttribute('aria-label', 'Pomysły dla firmy');
    grid.addEventListener('keydown', event => {
      if (event.target !== grid || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      goTo(activeIndex() + (event.key === 'ArrowRight' ? 1 : -1));
    });
    const dotsBox = document.querySelector(`[data-slider-dots="${key}"]`);
    const navBox = document.querySelector(`[data-slider-nav="${key}"]`);
    if (!dotsBox || !navBox || cards.length < 2) return;

    // Horizontal slides must not wait for scroll-reveal — otherwise every
    // swipe shows a blank card until IntersectionObserver catches up.
    cards.forEach((card) => card.classList.add('in'));

    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot';
      dot.setAttribute('aria-label', `Pokaż ${i + 1} z ${cards.length}`);
      dot.addEventListener('click', () => {
        cards[i].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest', inline: 'start' });
      });
      dotsBox.appendChild(dot);
    });
    const dots = Array.from(dotsBox.children);

    function activeIndex() {
      let best = 0, bestDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(card.offsetLeft - cards[0].offsetLeft - grid.scrollLeft);
        if (dist < bestDist) { bestDist = dist; best = i; }
      });
      return best;
    }

    const prevBtn = navBox.querySelector('.slider-arrow--prev');
    const nextBtn = navBox.querySelector('.slider-arrow--next');

    function update() {
      const idx = activeIndex();
      grid.tabIndex = grid.scrollWidth > grid.clientWidth ? 0 : -1;
      const count = key === 'uslugi' && innerWidth >= 900 ? cards.length - 2 : cards.length;
      dots.forEach((dot,i) => dot.setAttribute('aria-label', 'Widok ' + (i+1) + ' z ' + count));
      dots.forEach((d, i) => { d.classList.toggle('active', i === idx); d.setAttribute('aria-current',String(i===idx)); });
      prevBtn.disabled = idx <= 0;
      nextBtn.disabled = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2;
    }

    function goTo(idx) {
      const clamped = Math.max(0, Math.min(cards.length - 1, idx));
      cards[clamped].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest', inline: 'start' });
    }

    prevBtn.addEventListener('click', () => goTo(activeIndex() - 1));
    nextBtn.addEventListener('click', () => goTo(activeIndex() + 1));

    let ticking = false;
    grid.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    }, { passive: true });

    window.addEventListener('resize', update);
    update();
  });
})();


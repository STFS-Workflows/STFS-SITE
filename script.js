const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

if (navToggle && navMobile) {
  const setMenuOpen = open => {
    navMobile.hidden = !open;
    navMobile.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
  };

  navToggle.addEventListener('click', () => setMenuOpen(navMobile.hidden));
  navMobile.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    setMenuOpen(false);
    if (link.hash && link.pathname === location.pathname) {
      const section = document.getElementById(link.hash.slice(1));
      if (section) {
        section.tabIndex = -1;
        section.focus({preventScroll:true});
      }
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !navMobile.hidden) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!navMobile.hidden && !event.target.closest('#navMobile, #navToggle')) setMenuOpen(false);
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', event => {
    if (event.matches) setMenuOpen(false);
  });
}

document.querySelectorAll('[data-mobile-menu]').forEach(menu => {
  const summary = menu.querySelector('summary');
  menu.addEventListener('toggle', () => summary.setAttribute('aria-label', menu.open ? 'Zamknij menu' : 'Otwórz menu'));
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });
  document.addEventListener('click', event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
});

const projectInquiry = document.getElementById('projectInquiry');
if (projectInquiry) {
  const status = document.getElementById('inquiryStatus');
  const submit = projectInquiry.querySelector('[type="submit"]');
  const topic = document.getElementById('inquiryTopic');
  const description = document.getElementById('inquiryDescription');
  const scenarioNames = {
    'kontakt-po-wycenie': 'Kontakt po wycenie',
    'wolne-terminy': 'Zapełnianie wolnych terminów',
    'kontrola-platnosci': 'Kontrola płatności',
    'kosztorys-uslug': 'Automatyczny kosztorys',
    'brakujace-dokumenty': 'Zbieranie dokumentów',
    'nieodebrany-telefon': 'Nieodebrany telefon',
    'zapytania-z-gmaila': 'Zapytanie w Gmailu',
    'opinie-klientow': 'Nowa opinia klienta',
    'arkusze-google': 'Porządkowanie danych w arkuszu',
  };
  const query = new URLSearchParams(location.search);
  const slug = query.get('scenariusz');
  const scenario = Object.hasOwn(scenarioNames, slug) ? scenarioNames[slug] : null;

  const requestedTopic = query.get('temat');
  if (requestedTopic && [...topic.options].some(option => option.value === requestedTopic)) {
    topic.value = requestedTopic;
  }
  if (scenario && description && !description.value) {
    description.value = `Pytanie o przykład: ${scenario}.\n\nCo dzieje się dziś w naszej firmie? `;
  }
  if (scenario || requestedTopic) {
    query.delete('temat');
    query.delete('scenariusz');
    history.replaceState(history.state, '', location.pathname + (query.size ? '?' + query : '') + location.hash);
  }

  projectInquiry.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    if (description.value.trim().length < 10) {
      description.setCustomValidity('Opisz projekt w co najmniej 10 znakach.');
      description.reportValidity();
      return;
    }
    const body = new URLSearchParams(new FormData(projectInquiry));
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    submit.disabled = true;
    projectInquiry.setAttribute('aria-busy', 'true');
    status.dataset.state = 'pending';
    status.textContent = 'Wysyłamy zapytanie…';
    try {
      const response = await fetch(projectInquiry.action, {
        method: 'POST',
        credentials: 'omit',
        body,
        signal: controller.signal,
      });
      let result;
      try { result = await response.json(); } catch { result = null; }
      if (!response.ok || result?.ok !== true) throw new Error('inquiry-not-confirmed');
      projectInquiry.reset();
      status.dataset.state = 'success';
      status.textContent = 'Dziękujemy. Zapytanie zostało przyjęte.';
    } catch {
      status.dataset.state = 'error';
      status.textContent = 'Nie udało się potwierdzić wysyłki. Treść pozostała w formularzu. Spróbuj ponownie lub napisz na kontakt@stfs.pl.';
    } finally {
      window.clearTimeout(timeout);
      projectInquiry.removeAttribute('aria-busy');
      submit.disabled = false;
    }
  });
  projectInquiry.addEventListener('input', () => {
    description.setCustomValidity('');
    if (status.dataset.state === 'error') {
      status.textContent = '';
      delete status.dataset.state;
    }
  });
}

const copyButton = document.querySelector('[data-copy-email]');
if (copyButton) {
  const copyStatus = document.querySelector('[data-copy-status]');
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('kontakt@stfs.pl');
      copyStatus.textContent = 'Skopiowano adres e-mail.';
    } catch {
      copyStatus.textContent = 'Zaznacz i skopiuj adres kontakt@stfs.pl.';
    }
  });
}

const widget = document.getElementById('chatWidget');
const panel = document.getElementById('chatPanel');
const toggle = document.getElementById('chatToggle');
const closeButton = document.getElementById('chatClose');
const chatForm = document.getElementById('chatForm');
if (widget && panel && toggle && closeButton && chatForm) {
  const chatBody = document.getElementById('chatBody');
  const chatInput = document.getElementById('chatInput');
  const chatStatus = document.getElementById('chatStatus');
  const sendButton = chatForm.querySelector('[type="submit"]');
  const endpoint = 'https://n8n.stfs.pl/webhook/stfs-chat';
  let lastQuestion = '';
  let retryingFailedQuestion = false;

  const setChatOpen = (open, returnFocus = false) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Zamknij czat z asystentem STFS' : 'Otwórz czat z asystentem STFS');
    if (open) chatInput.focus();
    else if (returnFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => setChatOpen(panel.hidden));
  closeButton.addEventListener('click', () => setChatOpen(false, true));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) setChatOpen(false, true);
  });
  if (window.visualViewport) {
    const viewport = window.visualViewport;
    const updateKeyboardInset = () => {
      const inset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      widget.style.setProperty('--keyboard-inset', `${inset}px`);
    };
    viewport.addEventListener('resize', updateKeyboardInset);
    viewport.addEventListener('scroll', updateKeyboardInset);
    updateKeyboardInset();
  }

  const addChatMessage = (message, kind) => {
    const item = document.createElement('p');
    item.className = `chat-msg ${kind}`;
    item.textContent = message;
    chatBody.append(item);
    chatBody.scrollTop = chatBody.scrollHeight;
    return item;
  };

  chatForm.addEventListener('submit', async event => {
    event.preventDefault();
    const question = chatInput.value.trim();
    if (!question || sendButton.disabled) return;
    if (!retryingFailedQuestion || question !== lastQuestion) addChatMessage(question, 'user');
    lastQuestion = question;
    retryingFailedQuestion = false;
    chatStatus.textContent = 'Asystent pisze…';
    sendButton.disabled = true;
    chatForm.setAttribute('aria-busy', 'true');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Stfs-Client': 'stfs-site-widget-2026' },
        body: JSON.stringify({ question }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || typeof result?.answer !== 'string' || !result.answer.trim()) throw new Error('chat-response-unavailable');
      addChatMessage(result.answer.trim(), 'ai');
      if (chatInput.value.trim() === question) chatInput.value = '';
      chatStatus.textContent = '';
      retryingFailedQuestion = false;
    } catch {
      retryingFailedQuestion = true;
      chatStatus.textContent = 'Nie udało się uzyskać odpowiedzi. Pytanie pozostało w polu — spróbuj ponownie albo napisz na kontakt@stfs.pl.';
    } finally {
      window.clearTimeout(timeout);
      chatForm.removeAttribute('aria-busy');
      sendButton.disabled = false;
      if (!panel.hidden && panel.contains(document.activeElement)) chatInput.focus();
    }
  });

  const contact = document.getElementById('kontakt');
  if (contact && 'IntersectionObserver' in window) {
    const contactObserver = new IntersectionObserver(([entry]) => {
      const isObscured = entry.isIntersecting && window.matchMedia('(min-width: 681px)').matches;
      widget.classList.toggle('is-obscured', isObscured);
      if (isObscured && !panel.hidden) setChatOpen(false);
    }, { rootMargin: '0px' });
    contactObserver.observe(contact);
  }
}

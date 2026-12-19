const root = document.getElementById("bistro-player").shadowRoot;
const stories = {
  menu: {
    manual: [
      [
        "„Mam pół godziny. Co polecacie?”",
        "Jest 12:00. Ola stoi przed bistro. Ma 40 zł i ochotę na coś chrupiącego bez mięsa. W menu widzi kilka dań, więc chce zapytać, które wybrać.",
        "Zadzwoń do bistro",
        "Kto odbierze w porze lunchu?",
        "Kelner roznosi obiady. Zobacz, co dzieje się z gościem, który potrzebuje pomocy w wyborze.",
        "menu",
      ],
      [
        "Nikt nie odbiera.",
        "Jest 12:03. Po trzech minutach prób Ola odkłada telefon. Przez szybę widzi kelnera z pełną tacą. Wejść i zapytać osobiście czy iść dalej?",
        "Wejdź i zapytaj kelnera",
        "Telefon dzwoni, stoliki czekają",
        "Kelner obsługuje gości na sali. Żeby poznać rekomendację, Ola musi poczekać na swoją kolej.",
        "call",
      ],
      [
        "20 minut przerwy i dopiero zamówienie?!",
        "O 12:20 Ola zamawia burgera. O 12:27 dostaje talerz. Zostają jej 3 minuty na jedzenie i powrót do pracy.",
        null,
        "Brzmi znajomo? Pokażmy to jeszcze raz.",
        "Cofnij czas do 12:00. Tym razem Ola dostanie polecenie na stronie i sama wyśle zamówienie do kuchni.",
      ],
    ],
    auto: [
      [
        "„Coś chrupiącego do 40 zł?”",
        "Jest 12:00. Ola otwiera asystenta na stronie bistro. Szuka czegoś chrupiącego bez mięsa do 40 zł.",
        "Zapytaj asystenta STFS",
        "Kto pomoże wybrać lunch?",
        "Asystent korzysta z karty bistro. Kelner może dalej obsługiwać stoliki.",
        "chat",
      ],
      [
        "Burger z boczniakiem za 36 zł.",
        "Panierka panko pasuje do tego, na co Ola ma ochotę. Może zatwierdzić zamówienie na telefonie i wejść do bistro.",
        "Zamów za 36 zł i wejdź",
        "Jak zamówienie trafia do kuchni?",
        "W tym przykładzie strona jest połączona z systemem zamówień bistro. Po potwierdzeniu przez Olę kuchnia otrzymuje zamówienie, a Ola numer do odbioru.",
        "assistant",
      ],
      [
        "Ten sam burger. 21 minut w zapasie.",
        "O 12:02 kuchnia dostaje zamówienie. Po tych samych 7 minutach burger jest gotowy. Ola może spokojnie zjeść i wrócić do pracy.",
        null,
        "18 minut więcej na lunch",
        "W tej symulacji Ola składa zamówienie po 2 zamiast 20 minutach. Asystent pomaga wybrać danie, a integracja z kuchnią pozwala zamówić bez czekania na kelnera.",
      ],
    ],
  },
  lunch: {
    manual: [
      [
        "Czy Ola wróci na lunch?",
        "Poniedziałek, pora lunchu. Ola właśnie zapłaciła 36 zł za burgera. Na paragonie widzi tylko kwotę zakupu. Co przypomni jej o bistro za kilka dni?",
        "Przejdź do czwartku",
        "Co zostaje po pierwszej wizycie?",
        "Bistro rejestruje sprzedaż. Paragon nie daje Oli dodatkowego powodu, żeby wrócić właśnie tutaj.",
        "receipt",
      ],
      [
        "Czwartek. Gdzie dziś zjemy?",
        "Ola pamięta dobrego burgera. Koleżanka proponuje nowy lokal. Co wybiorą?",
        "Wróć do bistro",
        "Czy gość wrócił?",
        "Kasa pokaże kolejną sprzedaż. Bez identyfikatora gościa trudno ją powiązać z poniedziałkową wizytą.",
      ],
      [
        "Ola wraca po burgera.",
        "Smakował jej poniedziałkowy lunch, więc zabrała tu koleżankę.",
        null,
        "36 zł za lunch Oli · bez rabatu",
        "Ola wróciła z własnej inicjatywy. To ważne przy ocenie, czy opłaca się oferować kawę każdemu gościowi.",
      ],
    ],
    auto: [
      [
        "Czy Ola wróci na lunch?",
        "Na paragonie za burgera Ola widzi zaproszenie. Jeśli wróci do niedzieli i zamówi lunch, bistro dorzuci kawę gratis.",
        "Zeskanuj QR",
        "Jak działa zaproszenie?",
        "Po sprzedaży system wystawia jednorazowy kupon. Ola skanuje QR i zapisuje ofertę w telefonie.",
        "qr",
      ],
      [
        "Czwartek. Kupon wciąż działa.",
        "Ola przypomina sobie o kawie gratis. Do niedzieli może odebrać ją przy zakupie lunchu. Otwiera kupon i pokazuje go przy kasie.",
        "Wróć i pokaż kod",
        "Co sprawdza system?",
        "Przy kasie system sprawdza termin ważności i wcześniejsze użycie kodu. Po zakupie lunchu nalicza kawę za 0 zł i oznacza kupon jako wykorzystany.",
        "coupon",
      ],
      [
        "Kawa do lunchu odebrana.",
        "Ola zapłaciła 36 zł za burgera. Bistro odnotowało jedno użycie kuponu.",
        null,
        "36 zł sprzedaży · 3 zł kosztu kawy",
        "Żeby ocenić efekt promocji, porównaj odsetek powrotów w podobnych grupach gości z kuponem i bez niego. Sam kod potwierdza użycie oferty.",
      ],
    ],
  },
};
const screens = {
  menu: [
    "Chrup & Spółka · Menu",
    "Burger z boczniakiem · 36 zł",
    "Makaron z warzywami · 39 zł",
    "Kurczak z frytkami · 38 zł",
  ],
  chat: [
    "Asystent menu",
    "Cześć! Na co masz ochotę?",
    "Coś chrupiącego bez mięsa do 40 zł. Co polecasz?",
  ],
  call: ["Chrup & Spółka", "Połączenie wychodzące", "Dzwonię…"],
  assistant: [
    "Asystent menu",
    "Coś chrupiącego bez mięsa do 40 zł. Co polecasz?",
    "Burger z boczniakiem w panierce panko za 36 zł. Jest bez mięsa, a panierka przyjemnie chrupie.",
  ],
  receipt: [
    "Chrup & Spółka · Poniedziałek",
    "Burger z boczniakiem · 36 zł",
    "Zapłacono 36 zł",
  ],
  qr: [
    "Chrup & Spółka · Poniedziałek",
    "Zapłacono 36 zł",
    "Zeskanuj QR i odbierz kawę przy następnym lunchu.",
  ],
  coupon: [
    "Kupon na kawę",
    "KAWA-7F2 · ważny do niedzieli",
    "Pokaż kod przy kasie. Jedna kawa do lunchu za 0 zł.",
  ],
};
const get = (id) => root.getElementById(id);
const stage = root.querySelector(".stage");
let story = "menu",
  mode = "manual",
  step = 0,
  left = false;
function phone(screen) {
  get("scanner").hidden = screen !== "qr";
  get("phone").hidden = !screen;
  if (!screen) return;
  const [title, ...rows] = screens[screen];
  get("phone-title").textContent = title;
  get("phone-content").replaceChildren(
    ...rows.map((text, index) => {
      const row = document.createElement("p");
      row.textContent = text;
      if (index === 1 && screen !== "menu")
        row.className = screen === "call" ? "pending" : "message";
      return row;
    }),
  );
}
function action(text, handler) {
  const button = document.createElement("button");
  button.textContent = text;
  if (!get("actions").childElementCount) button.className = "primary";
  button.onclick = handler;
  get("actions").append(button);
}
function advance(next, leave = false) {
  step = next;
  left = leave;
  render();
  get("actions").firstElementChild.focus({ preventScroll: true });
}
function render() {
  const menu = story === "menu";
  const auto = mode === "auto";
  get("premise").textContent = menu
    ? "Pełna sala, telefon dzwoni, a Ola o 12:30 musi być z powrotem w pracy. Ile czasu zostanie jej na jedzenie, jeśli zamówi u kelnera, a ile, jeśli zrobi to przez telefon?"
    : "W poniedziałek Ola płaci za burgera. W czwartek znów szuka miejsca na lunch. Czy kawa gratis skłoni ją do powrotu? Porównaj zwykły paragon z kuponem QR i sprawdź koszt promocji.";
  const [title, caption, next, impact, detail, screen] =
    stories[story][mode][step];
  root.querySelectorAll(".toolbar button").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.mode === mode || button.dataset.story === story),
    );
  });
  stage.dataset.scene = left
    ? "street"
    : step === 2
      ? "food"
      : !menu && step === 0
        ? "room"
        : "street";
  stage.dataset.coffee = String(!menu && auto && step === 2 && !left);
  stage.style.setProperty(
    "--travel",
    left ? "62cqw" : step === 2 ? "27cqw" : "0px",
  );
  get("place").textContent = left
    ? "Poza bistro"
    : step === 2
      ? "Przy stoliku"
      : menu
        ? "Przed bistro"
        : step
          ? "Przed bistro"
          : "Przy kasie";
  get("time").textContent = menu
    ? "Przerwa na lunch"
    : step
      ? "Czwartek"
      : "Poniedziałek";
  get("line").textContent = left ? "Ola wybiera inny lokal." : title;
  get("caption").textContent = left
    ? menu
      ? "Ola ma mało czasu. Dziś zje w sąsiednim lokalu."
      : "Koleżanki próbują dziś czegoś nowego."
    : caption;
  get("mechanism-title").textContent = left
    ? "0 zł sprzedaży w tej scence"
    : impact;
  get("mechanism-text").textContent = left
    ? menu
      ? "Nie doszło do zamówienia. Wartość rozważanego lunchu wynosiła 36 zł."
      : auto
        ? "Kod pozostał niewykorzystany. Bistro nie poniosło kosztu kawy."
        : "Tym razem Ola nie wróciła do bistro."
    : detail;
  play(screen);

  get("actions").replaceChildren();
  if (next) {
    action(next, () => advance(step + 1));
    if (!auto && step === 1) action("Wybierz inny lokal", () => advance(2, true));
  } else {
    action(
      auto
        ? "Zobacz, jak było bez automatyzacji"
        : menu && !left
          ? "Tylko 3 minuty?! Zobacz, jak to działa ze STFS →"
          : "Zobacz tę historię z automatyzacją STFS →",
      () => {
        mode = auto ? "manual" : "auto";
        advance(0);
      },
    );
    const link = document.createElement("a");
    link.href = "/?temat=Automatyzacja%20AI#kontakt";
    link.className = "action";
    link.textContent = "Zapytaj STFS o wdrożenie ↗";
    get("actions").append(link);
  }
}
root.querySelector(".toolbar").onclick = (event) => {
  const button = event.target.closest("button");
  if (!button || button.getAttribute("aria-pressed") === "true") return;
  if (button.dataset.story) {
    story = button.dataset.story;
    step = 0;
    left = false;
  } else {
    mode = button.dataset.mode;
    if (left) {
      left = false;
      step = 1;
    }
  }
  render();
};
get("restart").onclick = () => advance(0);

const ola = stage.querySelector(".actor"),
  waiter = stage.querySelector(".waiter"),
  speech = get("speech");
let cueTimer, currentScreen;
function play(screen, skip = false) {
  currentScreen = screen;
  clearTimeout(cueTimer);
  phone(null);
  stage.getAnimations({ subtree: true }).forEach((a) => a.cancel());
  const still = skip || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const offer = story === "lunch" && mode === "auto";
  stage.classList.remove("reading", "arriving", "served", "scanning", "scanned");
  waiter.hidden = speech.hidden = true;
  ola.hidden = false;
  get("skip").hidden = still;
  const cues = [];
  function cue(delay, run) {
    cues.push({ delay, run });
  }
  function walk(person, from, to, duration) {
    person.hidden = false;
    person.style.left = to;
    if (still) return;
    person.animate([{ left: from }, { left: to }], {
      duration,
      easing: "ease-in-out",
    });
    for (const [index, leg] of [
      ...person.querySelectorAll("i:nth-child(n+3)"),
    ].entries()) {
      const angle = index ? 24 : -24;
      leg.animate(
        [
          { rotate: "0deg" },
          { rotate: angle + "deg" },
          { rotate: -angle + "deg" },
          { rotate: "0deg" },
        ],
        { duration: duration / 4, iterations: 4 },
      );
    }
  }
  function say(who, text) {
    speech.hidden = false;
    speech.textContent = who + " · " + text;
    speech.dataset.speaker = who;
    if (!still)
      speech.animate(
        [
          { opacity: 0, translate: "0 6px" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 230 },
      );
  }
  function display() {
    speech.hidden = true;
    waiter.hidden = true;
    stage.classList.add("reading");
    if (!still) stage.classList.add("arriving");
    phone(screen);
  }
  const menu = story === "menu";
  const manual = menu && mode === "manual";
  const finale = menu && step === 2 && !left;
  stage.classList.toggle("playing", finale && !still);
  if (finale) {
    get("line").textContent = manual ? "Pełna sala. Czas ucieka…" : "Kuchnia już ma zamówienie.";
    get("caption").textContent = manual ? "Ola wchodzi zapytać o lunch. Spójrz na zegar w rogu." : "Ola wchodzi do bistro z numerem odbioru.";
  }
  function time(minutes) {
    get("time").textContent =
      "12:" +
      String(minutes).padStart(2, "0") +
      " · zostało " +
      (30 - minutes) +
      " min";
    stage.classList.toggle("urgent", minutes >= 20);
  }
  stage.classList.remove("urgent", "calling", "rushing");
  stage.classList.toggle("busy", menu);
  if (menu) time(step === 0 ? 0 : manual ? 3 : 2);
  if (screen === "coupon") {
    cue(0, () => {
      stage.dataset.scene = "room";
      get("place").textContent = "Przy kasie";
      get("time").textContent = "Poniedziałek";
      get("line").textContent = "Ola skanuje kod z paragonu.";
      get("caption").textContent = "Telefon odczytuje kod i zapisuje kupon na kolejną wizytę.";
      ola.style.left = "8%";
      stage.classList.add("reading", "scanning");
      phone("qr");
      get("phone-title").textContent = "Skanowanie kodu QR…";
      get("phone-content").replaceChildren();
    });
    cue(1450, () => {
      stage.classList.remove("scanning");
      stage.classList.add("scanned");
      get("phone-title").textContent = "✓ Kupon zapisany";
    });
    cue(950, () => {
      stage.classList.remove("scanned");
      stage.dataset.scene = "street";
      get("place").textContent = "Przed bistro";
      get("time").textContent = "Czwartek";
      const [title, caption] = stories.lunch.auto[1];
      get("line").textContent = title;
      get("caption").textContent = caption;
      display();
    });
  } else if (menu && step === 1 && manual && !left) {
    cue(0, () => {
      ola.style.left = "8%";
      time(0);
      display();
      stage.classList.add("calling");
    });
    cue(800, () => time(1));
    cue(800, () => time(2));
    cue(800, () => {
      time(3);
      stage.classList.remove("calling");
      get("phone-content").lastElementChild.textContent = "Brak odpowiedzi";
    });
  } else if (left) {
    cue(0, () => {
      walk(ola, "8%", "105%", 1900);
      say("Ola", "Dziś spróbuję gdzieś indziej.");
    });
    cue(1950, () => {
      ola.hidden = true;
      speech.hidden = true;
    });
  } else if (step === 2) {
    cue(0, () => {
      stage.dataset.scene = "street";
      get("place").textContent = "Przed bistro";
      walk(ola, "8%", stage.clientWidth <= 680 ? "67%" : "49%", 1550);
      say(
        "Ola",
        manual
          ? "Wejdę i zapytam osobiście."
          : menu
            ? "Zamówienie nr 14 przyjęte!"
            : "Wracam po tego burgera!",
      );
    });
    cue(1250, () => {
      if (!still)
        stage
          .querySelector(".door")
          .animate(
            [
              { transform: "none" },
              { transform: "perspective(220px) rotateY(-78deg)" },
            ],
            { duration: 440, fill: "forwards" },
          );
    });
    cue(500, () => {
      speech.hidden = true;
      stage.dataset.scene = "food";
      get("place").textContent = "Przy stoliku";
      walk(ola, "-15%", "26%", 1000);
      if (!manual) walk(waiter, "94%", "62%", 1300);
    });
    if (manual) {
      cue(600, () => {
        time(5);
        walk(waiter, "95%", "75%", 1100);
        say("Ola", "Ale ruch! Poczekam przy stoliku.");
      });
      cue(1450, () => {
        time(12);
        walk(waiter, "75%", "94%", 850);
        say("Kelner", "Jeszcze dwa stoliki i już podchodzę!");
      });
      cue(1600, () => {
        time(18);
        walk(waiter, "94%", "62%", 950);
      });
      cue(950, () => say("Ola", "Coś chrupiącego bez mięsa do 40 zł?"));
      cue(1750, () => {
        time(19);
        say("Kelner", "Polecam burgera z boczniakiem za 36 zł.");
      });
      cue(1800, () => {
        time(20);
        say("Ola", "Poproszę! Zostało mi tylko 10 minut…");
      });
      cue(1600, () => {
        walk(waiter, "62%", "95%", 800);
        time(24);
        say("Ola", "Zaraz koniec przerwy…");
      });
      cue(1000, () => walk(waiter, "95%", "62%", 700));
      cue(700, () => {
        time(27);
        stage.classList.add("served");
        say("Kelner", "Proszę, burger z boczniakiem!");
      });
      cue(1500, () => {
        stage.classList.add("rushing");
        say("Ola", "Trzy minuty?! Muszę lecieć!");
      });
    } else if (menu) {
      cue(1300, () => {
        time(9);
        stage.classList.add("served");
        say("Kelner", "Numer 14! Burger z boczniakiem.");
      });
      cue(1700, () => say("Ola", "Dziękuję! Mam jeszcze 21 minut."));
    } else {
      cue(1200, () => say("Kelner", "Dzień dobry! Co podać?"));
      cue(1450, () =>
        say(
          "Ola",
          offer
            ? "Burgera i kawę. Mam kupon!"
            : "Poproszę burgera z boczniakiem.",
        ),
      );
      cue(1800, () => {
        stage.classList.add("served");
        say(
          "Kelner",
          offer ? "Kod przyjęty. Kawa gratis!" : "Proszę bardzo. Smacznego!",
        );
      });
    }
  } else if (story === "lunch" && step === 0) {
    cue(0, () => {
      ola.style.left = "8%";
      walk(waiter, "95%", "56%", 1100);
    });
    cue(950, () =>
      say(
        "Kelner",
        offer
          ? "Proszę zeskanować QR. Następnym razem kawa gratis!"
          : "Dziękuję za wizytę! Oto paragon.",
      ),
    );
    cue(2200, display);
  } else {
    cue(0, () => walk(ola, step ? "8%" : "-17%", "8%", 1100));
    if (screen) {
      cue(step ? 0 : 900, () => stage.classList.add("reading"));
      cue(550, display);
    } else cue(950, () => say("Ola", "Wracamy na burgera?"));
  }
  function runNext() {
    if (!cues.length) {
      if (finale) {
        const [title, caption] = stories.menu[mode][step];
        get("line").textContent = title;
        get("caption").textContent = caption;
        stage.classList.remove("playing");
      }
      get("skip").hidden = true;
      return;
    }
    const { delay, run } = cues.shift();
    if (still || !delay) {
      run();
      runNext();
      return;
    }
    cueTimer = setTimeout(() => {
      run();
      runNext();
    }, delay);
  }
  runNext();
}
get("skip").onclick = () => play(currentScreen, true);
get("replay").onclick = () => play(currentScreen);
render();

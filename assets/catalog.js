(() => {
  const panel = document.querySelector("#katalog");
  const filters = panel.querySelector(".catalog-filters");
  const buttons = [...filters.querySelectorAll("button")];
  const cards = [...panel.querySelectorAll("[data-groups]")];
  function select(key) {
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === key));
    }
    let count = 0;
    for (const card of cards) {
      card.hidden = key !== "all" && !card.dataset.groups.split(" ").includes(key);
      if (!card.hidden) count++;
    }
    panel.querySelector(".catalog-count").textContent =
      "Widoczne historie: " + count + " z " + cards.length;
  }
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const key = button.dataset.filter;
      select(key);
      const url = new URL(location.href);
      if (key === "all") url.searchParams.delete("problem");
      else url.searchParams.set("problem", key);
      url.hash = "katalog";
      history.replaceState(history.state, "", url);
    });
  }
  const initial = new URLSearchParams(location.search).get("problem");
  select(buttons.some(b => b.dataset.filter === initial) ? initial : "all");
  filters.hidden = false;

  const calc = document.querySelector("#kalkulator");
  const fields = [...calc.querySelectorAll("input")];
  const output = calc.querySelector("output");
  const formula = calc.querySelector(".loss-formula");
  const fmt = new Intl.NumberFormat("pl-PL", { maximumFractionDigits: 2 });
  function estimate() {
    const bad = fields.find(field => !field.validity.valid);
    if (bad) {
      output.value = "—";
      formula.textContent = bad.labels[0].firstChild.textContent +
        " · Wpisz wartość od " + bad.min + " do " + fmt.format(+bad.max) +
        " z dokładnością do " + fmt.format(+(bad.step || 1)) + ".";
      return;
    }
    const [missed, rate, price] = fields.map(field => field.valueAsNumber);
    const monthly = missed * rate / 100 * price * 52 / 12;
    output.value = fmt.format(monthly) + " zł";
    formula.textContent = fmt.format(missed) + " × " + fmt.format(rate) +
      "% × " + fmt.format(price) + " zł × 52 tygodnie ÷ 12 miesięcy";
  }
  calc.addEventListener("input", estimate);
  window.addEventListener("pageshow", estimate);
  estimate();
  calc.hidden = false;
})();

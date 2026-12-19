(() => {
  const demo = document.getElementById("call-demo");
  const data = document.getElementById("story-frames");
  if (!demo || !data) return;
  const scenes = JSON.parse(data.textContent);
  const split = scenes.findIndex(scene => scene.type === "rewind");
  demo.innerHTML = `
    <div class="call-modes" role="group" aria-label="Przejdź do początku wariantu"><button type="button">Bez automatyzacji</button><button type="button">Z automatyzacją STFS</button></div>
    <div class="call-stage">
      <div class="call-device" aria-hidden="true">
        <div class="call-bar"><time></time><span>▮▮▮　▰</span></div>
        <div class="call-screen">
          <small></small><div class="call-avatar"></div>
          <strong></strong><span></span><div class="call-extra"></div>
          <div class="call-handsets"><i>☎</i><i>☎</i></div>
        </div>
      </div>
      <div class="call-script" aria-live="polite" aria-atomic="true">
        <div class="call-phase"></div><h2></h2><p></p>
      </div>
    </div>
    <div class="call-track" aria-hidden="true">${scenes.map(() => "<i></i>").join("")}</div>
    <div class="call-buttons">
      <button class="button button--primary"></button>
      <div><button class="button" aria-label="Poprzednia scena">←</button><span></span><button class="button" aria-label="Następna scena">→</button></div>
    </div>`;
  const find = (selector) => demo.querySelector(selector);
  const symbols = { mail: "✉", review: "★", sheet: "▦", slot: "◷", cash: "zł", quote: "×", docs: "▤" };
  find(".call-avatar").textContent = symbols[demo.dataset.story] || "M";
  const [before, after, toggle, back, next] = demo.querySelectorAll("button");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0,
    timer;
  function show(playing = false) {
    clearTimeout(timer);
    timer = null;
    const frame = scenes[index];
    const end = index === scenes.length - 1;
    demo.dataset.frame = frame.type;
    demo.dataset.auto = String(index >= split);
    before.setAttribute("aria-pressed", String(index < split));
    after.setAttribute("aria-pressed", String(index >= split));
    find("time").textContent = frame.time;
    find("small").textContent = frame.app;
    find(".call-screen strong").textContent = frame.name;
    find(".call-screen span").textContent = frame.note;
    find(".call-extra").textContent = frame.extra || "";
    find(".call-phase").textContent = frame.time + "  /  " + frame.label;
    find("h2").textContent = frame.title;
    find("p").textContent = frame.story;
    find(".call-buttons span").textContent = index + 1 + " / " + scenes.length;
    demo
      .querySelectorAll(".call-track i")
      .forEach((item, i) => item.classList.toggle("seen", i <= index));
    back.disabled = index === 0;
    next.disabled = end;
    if (!reduced.matches && index) {
      find(".call-screen").animate(
        [
          { opacity: 0, translate: "0 12px" },
          { opacity: 1, translate: "0 0" },
        ],
        { duration: 380 },
      );
      if (frame.type === "rewind")
        find(".call-device").animate(
          [
            { rotate: "0deg" },
            { rotate: "-6deg", scale: 0.9 },
            { rotate: "0deg" },
          ],
          { duration: 500 },
        );
    }
    if (playing && !end) {
      toggle.textContent = "Ⅱ  Pauza";
      timer = setTimeout(
        () => {
          index++;
          show(true);
        },
        4500,
      );
    } else
      toggle.textContent = end
        ? "↻ Odtwórz ponownie"
        : index
          ? "▶ Wznów"
          : "▶ Odtwórz historię";
  }
  function jump(target) {
    index = target;
    show(Boolean(timer));
  }
  before.onclick = () => jump(0);
  after.onclick = () => jump(split);
  toggle.onclick = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
      toggle.textContent = "▶ Wznów";
      return;
    }
    if (index === scenes.length - 1) index = 0;
    show(true);
  };
  back.onclick = () => {
    index--;
    show();
  };
  next.onclick = () => {
    index++;
    show();
  };
  show();
  demo.hidden = false;
})();

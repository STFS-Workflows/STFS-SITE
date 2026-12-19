const launch = document.getElementById("bistro-start");
const player = document.getElementById("bistro-player");
const root = player.attachShadow({mode:"open"});
let attempt = 0;
launch.addEventListener("click", async () => {
  launch.disabled = true;
  launch.textContent = "Ładowanie…";
  try {
    const styles = document.createElement("link");
    styles.rel = "stylesheet";
    styles.href = "/assets/bistro/style.css";
    const ready = new Promise((resolve, reject) => {
      styles.onload = resolve;
      styles.onerror = reject;
    });
    root.replaceChildren(styles, document.getElementById("bistro-template").content.cloneNode(true));
    await ready;
    player.hidden = false;
    await import(attempt ? "./demo.js?retry=" + attempt : "./demo.js");
    launch.parentElement.hidden = true;
    root.querySelector("button").focus({preventScroll:true});
    player.scrollIntoView({block:"start"});
  } catch {
    attempt++;
    player.hidden = true;
    launch.disabled = false;
    launch.textContent = "Nie udało się załadować. Spróbuj ponownie";
  }
});
launch.hidden = false;

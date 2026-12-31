/* Bunga dekoratif untuk animasi setelah kode benar. */
function makeFlower(kind, id) {
  const palettes = [
    ["#fff1f6", "#f79acb", "#bc458f"],
    ["#fff7ac", "#ffcb27", "#d48505"],
    ["#c6ffff", "#36c8ec", "#3469b9"],
    ["#ffc1d6", "#f45d91", "#ab2457"]
  ];
  const [light, mid, dark] = palettes[kind];
  let petals = "";
  const petal = (angle, scale = 1) =>
    '<g transform="rotate(' + angle + ' 50 50) translate(50 50) scale(' + scale + ') translate(-50 -50)">' +
    '<path d="M50 53 C35 45 32 21 41 10 C48 2 60 8 64 17 C71 32 59 47 50 53Z" fill="url(#petal' + id + ')"/>' +
    '<path d="M50 49 Q43 28 47 15 M51 48 Q58 29 56 17" stroke="' + light + '" stroke-opacity=".45" stroke-width=".8" fill="none"/></g>';
  const count = kind === 1 ? 24 : kind === 2 ? 5 : kind === 3 ? 12 : 10;
  for (let n = 0; n < count; n++) petals += petal(n * 360 / count);
  if (kind === 0 || kind === 3) {
    for (let n = 0; n < 8; n++) petals += petal(n * 45 + 18, .66);
    for (let n = 0; n < 5; n++) petals += petal(n * 72 + 35, .38);
  }
  let center = "";
  if (kind === 1) {
    center = '<circle cx="50" cy="50" r="19" fill="#59301c"/><circle cx="48" cy="47" r="15" fill="#754322"/>';
    for (let n = 0; n < 65; n++) {
      const r = 16 * Math.sqrt(n / 65), a = n * 2.39996;
      center += '<circle cx="' + (50 + r * Math.cos(a)).toFixed(1) + '" cy="' + (50 + r * Math.sin(a)).toFixed(1) + '" r="1.2" fill="#b47a35" opacity=".8"/>';
    }
  } else if (kind === 2) {
    center = '<circle cx="50" cy="50" r="7" fill="#abdcff"/>';
    for (let n = 0; n < 16; n++) {
      const a = n * Math.PI / 8, x = 50 + 12 * Math.cos(a), y = 50 + 12 * Math.sin(a);
      center += '<path d="M50 50 L' + x + ' ' + y + '" stroke="#e2faff" stroke-width="1"/><circle cx="' + x + '" cy="' + y + '" r="1.5" fill="#fff5b8"/>';
    }
  } else {
    center = '<circle cx="50" cy="50" r="5" fill="' + dark + '"/><path d="M45 50 Q50 43 55 50 Q51 56 47 51" fill="none" stroke="' + light + '" stroke-width="1.5"/>';
  }
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="petal' + id + '" cx="50%" cy="90%" r="90%"><stop stop-color="' + dark + '"/><stop offset=".5" stop-color="' + mid + '"/><stop offset="1" stop-color="' + light + '"/></radialGradient></defs>' + petals + center + '</svg>';
}

function flowers() {
  const screen = document.getElementById("flowerscreen");
  screen.replaceChildren();
  screen.classList.add("flower-reveal");
  document.body.classList.add("reveal-active");
  const cols = Math.max(4, Math.ceil(window.innerWidth / 95));
  const rows = Math.max(4, Math.ceil(window.innerHeight / 95));
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const flower = document.createElement("div");
      const i = y * cols + x;
      const size = 80 + Math.random() * 90;
      flower.className = "reveal-flower";
      flower.style.left = ((x + .15 + Math.random() * .7) / cols * 100) + "%";
      flower.style.top = ((y + .15 + Math.random() * .7) / rows * 100) + "%";
      flower.style.width = size + "px";
      flower.style.setProperty("--turn", (Math.random() * 90 - 45) + "deg");
      flower.style.animationDelay = (Math.random() * .65) + "s";
      flower.innerHTML = makeFlower(i % 4, i);
      screen.append(flower);
    }
  }
  setTimeout(() => screen.classList.add("reveal-fade"), 2300);
  setTimeout(() => {
    screen.classList.remove("flower-reveal", "reveal-fade");
    screen.replaceChildren();
    document.body.classList.remove("reveal-active");
  }, 3100);
}

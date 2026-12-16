const $ = (id) => document.getElementById(id);
const color = (n) =>
  `hsl(${Math.max(0, Math.min(270, (700 - n) * 0.9))} 90% 60%)`;
function update() {
  let n = +$("wave").value,
    { f, ev } = physics.calculate(n);
  $("nm").textContent = n + " nm";
  $("freq").textContent = (f / 1e12).toFixed(2) + " THz";
  $("energy").textContent = ev.toFixed(3) + " eV";
  $("region").textContent =
    n < 380
      ? "Ultraviolet"
      : n > 750
        ? "Infrared"
        : "Visible light (approximate)";
  let c = $("light").getContext("2d");
  c.clearRect(0, 0, 900, 150);
  c.strokeStyle = n < 380 || n > 750 ? "#aaa" : color(n);
  c.lineWidth = 3;
  c.beginPath();
  for (let x = 0; x < 900; x++) {
    let y = 75 + 45 * Math.sin((x * 2 * Math.PI) / (n / 5));
    x ? c.lineTo(x, y) : c.moveTo(x, y);
  }
  c.stroke();
}
function draw(e, hide = false) {
  let c = $("spectrum").getContext("2d");
  c.clearRect(0, 0, 900, 150);
  for (let n of physics.lines[e]) {
    c.fillStyle = color(n);
    c.fillRect(((n - 380) / 370) * 900, 10, 2, 130);
  }
  $("lines").textContent = hide
    ? "Unknown sample"
    : physics.lines[e].join(", ") + " nm";
}
$("wave").oninput = update;
$("element").onchange = () => {
  $("quiz").hidden = true;
  draw($("element").value);
};
let answer;
$("challenge").onclick = () => {
  let keys = Object.keys(physics.lines);
  answer = keys[Math.floor(Math.random() * keys.length)];
  draw(answer, true);
  $("quiz").hidden = false;
  $("unknown").textContent =
    "Identify the unknown sample using the reference wavelengths.";
  $("feedback").textContent = "";
};
document.querySelectorAll("[data-guess]").forEach(
  (b) =>
    (b.onclick = () => {
      $("feedback").textContent =
        b.dataset.guess === answer
          ? "Correct!"
          : "Try again. Reference lines: " +
            physics.lines[answer].join(", ") +
            " nm";
    }),
);
let entries = [];
try {
  entries = JSON.parse(localStorage.getItem("spectralens") || "[]");
} catch {}
function render() {
  $("entries").replaceChildren();
  entries.forEach((e) => {
    let p = document.createElement("p");
    p.textContent =
      e.date +
      " | Prediction: " +
      e.prediction +
      " | Observation: " +
      e.observation;
    $("entries").append(p);
  });
}
$("save").onclick = () => {
  if (!$("prediction").value.trim() && !$("observation").value.trim()) return;
  entries.push({
    date: new Date().toISOString(),
    prediction: $("prediction").value,
    observation: $("observation").value,
    wavelength: +$("wave").value,
  });
  try {
    localStorage.setItem("spectralens", JSON.stringify(entries));
    $("status").textContent = "Saved locally";
  } catch {
    $("status").textContent = "Storage unavailable; export to retain entries";
  }
  render();
};
$("export").onclick = () => {
  let u = URL.createObjectURL(
      new Blob([JSON.stringify(entries, null, 2)], {
        type: "application/json",
      }),
    ),
    a = document.createElement("a");
  a.href = u;
  a.download = "spectralens-journal.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
};
update();
draw("Hydrogen");
render();
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js").catch(() => {});

const ctx = new (window.AudioContext || window.webkitAudioContext)();

function beep(freq, duration, type = "sine") {
  if (localStorage.getItem("musicOff") === "true") return;
  if (ctx.state === "suspended") ctx.resume();

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.value = 0.08;

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

function playClick() {
  beep(520, 0.08, "square");
}

function playPop() {
  beep(700, 0.1, "sine");
  setTimeout(() => beep(950, 0.12, "sine"), 80);
}

function playWin() {
  beep(523, 0.12, "triangle");
  setTimeout(() => beep(659, 0.12, "triangle"), 120);
  setTimeout(() => beep(784, 0.25, "triangle"), 240);
}

function playFail() {
  beep(220, 0.2, "sawtooth");
  setTimeout(() => beep(150, 0.3, "sawtooth"), 180);
}

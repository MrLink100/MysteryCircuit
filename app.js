// Switch states: false = OPEN, true = CLOSED
// A,B,C,D,E correspond to indexes 0..4
let switches = [false, false, false, false, false];

document.querySelectorAll(".sw").forEach((btn) => {
  btn.addEventListener("click", () => {
    const i = Number(btn.dataset.i);
    switches[i] = !switches[i];
    updateSwitchUI(i);
    updateLEDs();
  });
});

function updateSwitchUI(i) {
  const btn = document.getElementById(`sw${i}`);
  const state = btn.querySelector(".sw-state");
  const closed = switches[i];

  btn.classList.toggle("closed", closed);
  btn.setAttribute("aria-pressed", String(closed));
  state.textContent = closed ? "CLOSED" : "OPEN";
}

function setLED(ledIndex, isOn) {
  const el = document.getElementById(`led${ledIndex}`);
  el.classList.toggle("on", isOn);
}

function updateLEDs() {
  const A = switches[0];
  const B = switches[1];
  const C = switches[2];
  const D = switches[3];
  const E = switches[4];

  // Rules:
  // 1) If A is closed, LED 1 is on.
  const led1 = A;

  // 2) Only if B and C are BOTH closed, LED 2 is on.
  const led2 = B && C;

  // 3) LED 3 is on if E OR D are closed.
  const led3 = E || D;

  // 4) If E is closed, LEDs 4 and 5 are on UNLESS D is closed (shorts them).
  //    i.e., E AND NOT D
  const led4 = E && !D;
  const led5 = E && !D;

  setLED(0, led1);
  setLED(1, led2);
  setLED(2, led3);
  setLED(3, led4);
  setLED(4, led5);
}

// Initialize UI on first load
for (let i = 0; i < 5; i++) updateSwitchUI(i);
updateLEDs();

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let noClicks = 0;

const noTexts = [
  "Weet je het zeker? 🥺",
  "i beg yo 😭",
  "buddy just klik yes",
  "anders geen bday cadeau 🎁",
  "omd klik yesss 😤",
  "okay ga maar met arfa",
  "ill buy maltesers yo",
  "babyyy omd",
  "vgm haat je me",
  "just say u hate me",
  "mommy pweaseee 🥺",
  "ermmm buddy",
  "just give up",
  "ik koop je tulpen",
  "you know u love me",
  "wacht maar hz heb je nee geklikt",
  "omd wil je bryan ofz",
  "PLZZZZZZ"
];

// zorg dat JA altijd boven NEE kan komen
yesBtn.style.position = "relative";
yesBtn.style.zIndex = "10";

noBtn.style.position = "relative";
noBtn.style.zIndex = "1";

noBtn.addEventListener("mouseover", moveNoButton);

noBtn.addEventListener("click", () => {
  noClicks++;

  // tekst aanpassen
  const textIndex = noClicks % noTexts.length;
  noBtn.textContent = noTexts[textIndex];

  // JA groeit
  let scale = 1 + noClicks * 0.25;

  // na alle teksten → maak JA scherm-groot
  if (noClicks >= noTexts.length) {
    scale = Math.max(window.innerWidth, window.innerHeight) / 120;

    // extra zekerheid: JA blijft boven NEE
    yesBtn.style.zIndex = "999";
    noBtn.style.zIndex = "1";
  }

  yesBtn.style.transform = `scale(${scale})`;

  moveNoButton();
});

function moveNoButton() {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

// JA = overwinning
yesBtn.addEventListener("click", () => {
  window.location.href = "yes.html";
});


const uiClickSound = new Audio(new URL("click.mp3", document.baseURI).href);
uiClickSound.preload = "auto";

document.addEventListener("click", (event) => {
  const clickedElement = event.target;
  const interactiveElement = clickedElement instanceof Element
    && clickedElement.closest("a, button");

  if (!interactiveElement || interactiveElement.closest(".portrait-trigger")) return;

  uiClickSound.pause();
  uiClickSound.currentTime = 0;
  uiClickSound.play().catch((error) => {
    console.error("Unable to play the interface click sound.", error);
  });
});

const portraitTrigger = document.querySelector(".portrait-trigger");
const portraitGreeting = document.querySelector(".portrait-greeting");

if (portraitTrigger && portraitGreeting) {
  const voiceSound = new Audio(new URL("hi.MP3", document.baseURI).href);
  const barkSound = new Audio(new URL("woof.MP3", document.baseURI).href);
  const fartSound = new Audio(new URL("oops.MP3", document.baseURI).href);
  const sounds = [voiceSound, barkSound, fartSound];
  const greetings = [
    { text: "Hi", sound: voiceSound },
    { text: "Hello", sound: voiceSound },
    { text: "Woof!", sound: barkSound }
  ];
  const cooldownDuration = 1500;
  const surpriseChance = 0.2;
  let greetingIndex = 0;
  let greetingOnCooldown = false;
  let hideGreetingTimeout;

  sounds.forEach((sound) => {
    sound.preload = "none";
  });

  portraitTrigger.addEventListener("click", () => {
    if (greetingOnCooldown) return;

    greetingOnCooldown = true;
    portraitTrigger.setAttribute("aria-disabled", "true");
    const surprise = Math.random() < surpriseChance;
    const greeting = surprise
      ? { text: "*pffff*", sound: fartSound }
      : greetings[greetingIndex];
    if (!surprise) {
      greetingIndex = (greetingIndex + 1) % greetings.length;
    }

    portraitGreeting.textContent = greeting.text;
    portraitGreeting.classList.add("is-visible");

    sounds.forEach((sound) => {
      sound.pause();
      sound.currentTime = 0;
    });
    greeting.sound.play().catch((error) => {
      console.error("Unable to play the portrait greeting sound.", error);
    });

    window.setTimeout(() => {
      greetingOnCooldown = false;
      portraitTrigger.removeAttribute("aria-disabled");
    }, cooldownDuration);

    window.clearTimeout(hideGreetingTimeout);
    hideGreetingTimeout = window.setTimeout(() => {
      portraitGreeting.classList.remove("is-visible");
    }, 1800);
  });
}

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

const emailCopyButton = document.querySelector(".contact-button--email");
const emailCopyStatus = document.querySelector("#email-copy-status");

if (emailCopyButton && emailCopyStatus) {
  const emailAddress = "gianfranconasuti123@gmail.com";
  let statusTimeout;

  const copyWithFallback = (text) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();

    try {
      if (!document.execCommand("copy")) {
        throw new Error("The browser did not copy the email address.");
      }
    } finally {
      textarea.remove();
    }
  };

  emailCopyButton.addEventListener("click", async () => {
    window.clearTimeout(statusTimeout);

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
          await navigator.clipboard.writeText(emailAddress);
        } catch {
          copyWithFallback(emailAddress);
        }
      } else {
        copyWithFallback(emailAddress);
      }
      emailCopyStatus.textContent = "Email copied to clipboard.";
    } catch (error) {
      console.error("Unable to copy the email address to the clipboard.", error);
      emailCopyStatus.textContent = "Unable to copy email. Please copy it manually.";
    }

    emailCopyStatus.hidden = false;
    statusTimeout = window.setTimeout(() => {
      emailCopyStatus.hidden = true;
    }, 1800);
  });
}

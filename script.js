const portraitTrigger = document.querySelector(".portrait-trigger");
const portraitGreeting = document.querySelector(".portrait-greeting");

if (portraitTrigger && portraitGreeting) {
  const greetings = ["hi", "hello", "woof!", "nice to meet you!"];
  const cooldownDuration = 1500;
  let greetingIndex = 0;
  let greetingOnCooldown = false;
  let hideGreetingTimeout;

  portraitTrigger.addEventListener("click", () => {
    if (greetingOnCooldown) return;

    greetingOnCooldown = true;
    portraitTrigger.setAttribute("aria-disabled", "true");
    portraitGreeting.textContent = greetings[greetingIndex];
    greetingIndex = (greetingIndex + 1) % greetings.length;
    portraitGreeting.classList.add("is-visible");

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

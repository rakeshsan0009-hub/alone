const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

const skillTabs = document.querySelectorAll(".skill-tab");
const skillGroups = document.querySelectorAll(".skill-group");

skillTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const category = tab.dataset.filter;

    skillTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    skillGroups.forEach((group) => {
      const isVisible = group.dataset.category === category;
      group.hidden = !isVisible;
      group.classList.toggle("is-visible", isVisible);
    });
  });
});

const copyButton = document.querySelector(".copy-email");
const copyLabel = copyButton.querySelector(".copy-label");
const copyFeedback = copyButton.querySelector(".copy-feedback");
let copyFeedbackTimeout;

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("rakeshsan0009@gmail.com");
    copyLabel.textContent = "Copied!";
    copyFeedback.textContent = "✓";
    window.clearTimeout(copyFeedbackTimeout);
    copyFeedbackTimeout = window.setTimeout(() => {
      copyLabel.textContent = "Copy email";
      copyFeedback.textContent = "⧉";
    }, 2200);
  } catch (error) {
    copyLabel.textContent = "Copy unavailable";
    copyFeedback.textContent = "!";
    window.clearTimeout(copyFeedbackTimeout);
    copyFeedbackTimeout = window.setTimeout(() => {
      copyLabel.textContent = "Copy email";
      copyFeedback.textContent = "⧉";
    }, 2200);
  }
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-revealed"));
}

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

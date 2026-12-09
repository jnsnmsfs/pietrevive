const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const prayerForm = document.querySelector("#prayer-form");
const formMessage = document.querySelector("#form-message");

if (prayerForm && formMessage) {
  prayerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.classList.remove("error");

    if (!prayerForm.reportValidity()) {
      formMessage.textContent = "Controlla i campi e riprova.";
      formMessage.classList.add("error");
      return;
    }

    const nameValue = new FormData(prayerForm).get("name");
    const name = typeof nameValue === "string" ? nameValue.trim() : "";
    formMessage.textContent = `Grazie${name ? `, ${name}` : ""}. Questa dimostrazione non invia la tua richiesta.`;
    prayerForm.reset();
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

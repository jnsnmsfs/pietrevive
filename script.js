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

prayerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.classList.remove("error");

  if (!prayerForm.reportValidity()) {
    formMessage.textContent = "Controlla i campi e riprova.";
    formMessage.classList.add("error");
    return;
  }

  const name = new FormData(prayerForm).get("name").trim();
  formMessage.textContent = `Grazie, ${name}. Questa dimostrazione non invia la tua richiesta.`;
  prayerForm.reset();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

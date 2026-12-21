const form = document.getElementById("contactForm");

if (form) {
  const panels = [...form.querySelectorAll(".tab")];
  const infoPanel = panels.find((p) => p.dataset.step === "info");
  const inquiry = document.getElementById("inquiry-type");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const stepLabel = document.getElementById("stepLabel");
  const bars = document.querySelectorAll(".progress-bars span");
  const statusEl = document.getElementById("formStatus");
  const popup = document.querySelector(".confirmation-popup");
  const closeBtn = popup.querySelector(".close-btn");

  const TOTAL_STEPS = 2;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let step = 0;
  let lastFocus = null;

  function activePanel() {
    return step === 0
      ? infoPanel
      : panels.find((p) => p.dataset.step === inquiry.value);
  }

  function showStep(n) {
    step = n;
    const active = activePanel();
    const branch = panels.find((p) => p.dataset.step === inquiry.value);

    panels.forEach((p) => {
      p.hidden = p !== active;
      // Only the chosen branch is sent; the info panel always is
      if (p !== infoPanel) p.disabled = p !== branch;
    });

    stepLabel.textContent = `Step ${step + 1} of ${TOTAL_STEPS}`;
    bars.forEach((b, i) => b.classList.toggle("filled", i <= step));
    prevBtn.hidden = step === 0;
    nextBtn.textContent = step === TOTAL_STEPS - 1 ? "Send message" : "Next";
    statusEl.textContent = "";
  }

  function focusFirst() {
    const first = activePanel().querySelector("input, select, textarea");
    if (first) first.focus();
  }

  /* Validation */
  function showError(field, message) {
    field.setAttribute("aria-invalid", "true");
    let err = document.getElementById(`${field.id}-error`);
    if (!err) {
      err = document.createElement("p");
      err.className = "field-error";
      err.id = `${field.id}-error`;
      field.insertAdjacentElement("afterend", err);
      field.setAttribute("aria-describedby", err.id);
    }
    err.textContent = message;
  }

  function clearError(field) {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
    const err = document.getElementById(`${field.id}-error`);
    if (err) err.remove();
  }

  function validatePanel(panel) {
    let firstBad = null;
    panel.querySelectorAll("input, select, textarea").forEach((field) => {
      clearError(field);
      const value = field.value.trim();
      let message = "";

      if (field.required && !value) {
        message =
          field.tagName === "SELECT"
            ? "Please choose an option."
            : "This field is required.";
      } else if (field.type === "email" && value && !EMAIL_RE.test(value)) {
        message = "Please enter a valid email address.";
      }

      if (message) {
        showError(field, message);
        firstBad = firstBad || field;
      }
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  ["input", "change"].forEach((evt) =>
    form.addEventListener(evt, (e) => {
      if (e.target.hasAttribute("aria-invalid")) clearError(e.target);
    }),
  );

  /* Submit */
  async function submitForm() {
    nextBtn.disabled = prevBtn.disabled = true;
    nextBtn.textContent = "Sending…";
    statusEl.textContent = "";

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      showStep(0);
      openPopup();
    } catch (err) {
      statusEl.textContent =
        "Sorry, your message didn't send. Please try again, or reach out on LinkedIn.";
      nextBtn.textContent = "Send message";
    } finally {
      nextBtn.disabled = prevBtn.disabled = false;
    }
  }

  nextBtn.addEventListener("click", () => {
    if (!validatePanel(activePanel())) return;
    if (step < TOTAL_STEPS - 1) {
      showStep(step + 1);
      focusFirst();
    } else {
      submitForm();
    }
  });

  prevBtn.addEventListener("click", () => {
    showStep(step - 1);
    focusFirst();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    nextBtn.click();
  });

  /* Popup */
  function openPopup() {
    lastFocus = document.activeElement;
    popup.classList.add("show");
    document.documentElement.classList.add("no-scroll");
    document.body.classList.add("no-scroll");
    closeBtn.focus();
  }

  function closePopup() {
    popup.classList.remove("show");
    document.documentElement.classList.remove("no-scroll");
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  }

  closeBtn.addEventListener("click", closePopup);
  popup.addEventListener("click", (e) => {
    if (e.target === popup) closePopup();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popup.classList.contains("show")) closePopup();
  });

  showStep(0);
}

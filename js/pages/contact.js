(() => {
  const core = window.OASIC || {};
  const reduced = typeof core.reduced === "function" ? core.reduced() : false;
  const behavior = reduced ? "auto" : "smooth";
  const form = document.getElementById("contactForm");
  if (!form) return;

  const success = document.getElementById("formSuccess");
  const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]{2,})+$/;
  const phonePattern = /^[+\d][\d\s().-]{6,24}$/;
  const controls = Array.prototype.slice.call(
    form.querySelectorAll("input, select, textarea"),
  );

  controls.forEach((input, index) => {
    const field = input.closest(".field");
    if (!field) return;
    const error = field.querySelector(".error");
    if (error && !error.id) error.id = "form-error-" + (index + 1);
    if (error) input.setAttribute("aria-describedby", error.id);
  });

  const setError = (input, message) => {
    const field = input.closest(".field");
    if (!field) return false;
    const error = field.querySelector(".error");
    if (message) {
      field.classList.add("has-error");
      if (error) error.textContent = message;
      input.setAttribute("aria-invalid", "true");
      return false;
    }
    field.classList.remove("has-error");
    if (error) error.textContent = "";
    input.removeAttribute("aria-invalid");
    return true;
  };

  const clearAllErrors = () => controls.forEach((input) => setError(input, ""));

  const validateField = (input) => {
    const value = input.value.trim();
    const required = input.hasAttribute("required");

    if (!value) {
      if (required) return setError(input, "This field is required.");
      return setError(input, "");
    }

    if (input.type === "email" && !emailPattern.test(value)) {
      return setError(input, "Please enter a valid email address.");
    }

    if (input.id === "phone") {
      const main = value.split(/\s*(?:ext|x)\s*/i)[0];
      const digits = main.replace(/\D/g, "");
      if (
        !phonePattern.test(main) ||
        digits.length < 7 ||
        digits.length > 15
      ) {
        return setError(input, "Please enter a valid phone number.");
      }
    }

    return setError(input, "");
  };

  controls.forEach((input) => {
    input.addEventListener("blur", () => {
      if (input.hasAttribute("required") || input.value.trim())
        validateField(input);
    });
    input.addEventListener("input", () => {
      const field = input.closest(".field");
      if (field && field.classList.contains("has-error")) validateField(input);
      if (success) success.classList.remove("is-visible");
    });
    input.addEventListener("change", () => {
      if (input.tagName === "SELECT") validateField(input);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    let firstInvalid = null;

    controls.forEach((input) => {
      if (!validateField(input) && !firstInvalid) firstInvalid = input;
      if (
        input.closest(".field") &&
        input.closest(".field").classList.contains("has-error")
      )
        valid = false;
    });

    if (!valid) {
      if (firstInvalid && typeof firstInvalid.focus === "function")
        firstInvalid.focus();
      return;
    }

    const values = {};
    controls.forEach((input) => {
      values[input.name] = input.value.trim();
    });

    const recipient =
      form.getAttribute("data-recipient") || "hello@oasic.agency";
    const subject = "Project enquiry from " + (values.name || "OASIC website");
    const body = [
      "Name: " + (values.name || ""),
      "Email: " + (values.email || ""),
      "Phone: " + (values.phone || "Not provided"),
      "Service: " + (values.service || ""),
      "Budget: " + (values.budget || "Not provided"),
      "",
      "Message:",
      values.message || "",
    ].join("\n");
    const href =
      "mailto:" +
      recipient +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    if (success) {
      success.textContent =
        "Your email app should open with the message ready to send. If it does not, email " +
        recipient +
        " directly — your message is still in the form.";
      success.classList.add("is-visible");
      if (typeof success.scrollIntoView === "function") {
        try {
          success.scrollIntoView({ behavior: behavior, block: "center" });
        } catch (e) {
          success.scrollIntoView();
        }
      }
    }

    clearAllErrors();
    window.location.href = href;
  });
})();

(function () {
  var form = document.getElementById("notifyForm");
  var emailInput = document.getElementById("email");
  var message = document.getElementById("formMessage");
  var submitBtn = form ? form.querySelector("button[type='submit']") : null;

  // FormSubmit delivers submissions to this inbox. On the very first
  // submission it sends an activation email to contact@wedluk.com —
  // click the link in it once to activate, then all emails arrive there.
  var ENDPOINT = "https://formsubmit.co/ajax/contact@wedluk.com";

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = emailInput.value.trim();
    var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      message.textContent = "Please enter a valid email address.";
      emailInput.focus();
      return;
    }

    message.textContent = "Sending...";
    if (submitBtn) submitBtn.disabled = true;

    var controller = new AbortController();
    var timeout = setTimeout(function () {
      controller.abort();
    }, 15000);

    var formData = new FormData(form);
    formData.set("email", email);
    formData.append("name", "WedLuk Notify Me");
    formData.append("_subject", "New WedLuk launch notification signup");
    formData.append("_template", "table");
    formData.append("_captcha", "false");

    fetch(ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: formData,
      signal: controller.signal,
    })
      .then(function (res) {
        clearTimeout(timeout);
        return res.json().then(function (data) {
          if (!res.ok || (data.success !== true && data.success !== "true")) {
            throw new Error(data.message || "Request failed");
          }
          return data;
        });
      })
      .then(function () {
        message.textContent =
          "You're on the list! We'll let you know when WedLuk launches.";
        form.reset();
      })
      .catch(function (err) {
        clearTimeout(timeout);
        if (err && err.name === "AbortError") {
          message.textContent =
            "Request timed out. Please try again or email us at contact@wedluk.com.";
        } else {
          console.error("Notify form submission failed:", err);
          message.textContent =
            "Something went wrong" +
            (err && err.message ? ": " + err.message : ".") +
            " Please try again or email us at contact@wedluk.com.";
        }
      })
      .finally(function () {
        if (submitBtn) submitBtn.disabled = false;
      });
  });
})();

(function () {
  var form = document.getElementById("notifyForm");
  var emailInput = document.getElementById("email");
  var message = document.getElementById("formMessage");
  var submitBtn = form ? form.querySelector("button[type='submit']") : null;

  if (!form) return;

  if (new URLSearchParams(window.location.search).get("notify") === "success") {
    message.textContent =
      "You're on the list! We'll let you know when WedLuk launches.";
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.hash
    );
  }

  form.addEventListener("submit", function (event) {
    var email = emailInput.value.trim();
    var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!valid) {
      event.preventDefault();
      message.textContent = "Please enter a valid email address.";
      emailInput.focus();
      return;
    }

    emailInput.value = email;
    message.textContent = "Sending...";
    if (submitBtn) submitBtn.disabled = true;
  });
})();

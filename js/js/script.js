const showsButton = document.querySelector("#shows-button");

if (showsButton) {
  const shows = document.querySelector("#shows");
  shows.hidden = true;
  showsButton.hidden = false;

  showsButton.addEventListener("click", () => {
    const willShow = shows.hidden;
    shows.hidden = !willShow;
    showsButton.setAttribute("aria-expanded", String(willShow));
    showsButton.textContent = willShow ? "Hide the guide" : "Show the guide";
  });
}

const form = document.querySelector("#feedback-form");

if (form) {
  const name = document.querySelector("#visitor-name");
  const message = document.querySelector("#visitor-message");
  const status = document.querySelector("#form-status");

  form.addEventListener("input", (event) => {
    event.target.setCustomValidity("");
    status.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    name.setCustomValidity(
      name.value.trim() ? "" : "Enter your name."
    );
    message.setCustomValidity(
      message.value.trim().length >= 10
        ? ""
        : "Enter a message with at least 10 characters."
    );

    if (form.reportValidity()) {
      status.textContent = "Your entries passed validation. This form is a demo.";
    }
  });
}

"use strict";
// Reference-site helper only; students are learning HTML in LP5.
// Prevent all practice form submissions from reaching a server.
document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  event.preventDefault();
  const result = form.querySelector('[role="status"]');
  if (result) result.textContent = "Practice form passed browser validation. No data was sent.";
});

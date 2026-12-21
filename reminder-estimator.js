(() => {
  "use strict";
  const form = document.getElementById("reminder-volume-form");
  const button = document.getElementById("reminder-calculate");
  const output = document.getElementById("reminder-estimate");
  if (!form || !button || !output) return;
  const fields = ["reminder-visits", "reminder-eligible", "reminder-count"].map(id => document.getElementById(id));
  function calculate() {
    if (!form.reportValidity()) return;
    const [visits, eligible, reminders] = fields.map(field => Number(field.value));
    if (![visits, eligible, reminders].every(Number.isInteger) || visits < 0 || visits > 1000000 || eligible < 0 || eligible > 100 || reminders < 0 || reminders > 10) {
      output.textContent = "Enter whole numbers in each field, within the stated range.";
      return;
    }
    const attempts = visits * eligible / 100 * reminders;
    output.textContent = "Estimated planned attempts: " + attempts.toLocaleString("en-US", {maximumFractionDigits: 2}) + " per month (planning estimate only).";
  }
  form.addEventListener("submit", event => { event.preventDefault(); calculate(); });
  button.addEventListener("click", calculate);
})();

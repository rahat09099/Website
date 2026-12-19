document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const recipient = "devisha@rahatsewasansthan.in";
  const wireMailForm = (formId, subject, fields) => {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(form);
      const body = fields.map(([label, key]) => `${label}: ${data.get(key) || "Not provided"}`).join("\n");
      window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  };
  wireMailForm("volunteer-form", "Volunteer / Collaboration Enquiry", [
    ["Name", "name"], ["Email", "email"], ["Phone", "phone"],
    ["Area of interest", "interest"], ["Message", "message"]
  ]);
  wireMailForm("help-form", "Request for a Call - Her Counsel", [
    ["Name", "name"], ["Phone", "phone"], ["City", "city"],
    ["Preferred language", "language"], ["Type of issue", "issue"],
    ["Best time to call", "call_time"]
  ]);
});

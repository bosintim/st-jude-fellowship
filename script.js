
// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

// Event filter
const filterButtons = document.querySelectorAll(".filter-btn");
const eventRows = document.querySelectorAll(".event-row");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    eventRows.forEach((row) => {
      const show = filter === "all" || row.dataset.category === filter;
      row.style.display = show ? "flex" : "none";
    });
  });
});

// Simple form validation
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("message-error").textContent = "";
    document.getElementById("form-feedback").textContent = "";

    let ok = true;

    if (!name) {
      document.getElementById("name-error").textContent = "Please enter your name.";
      ok = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
      document.getElementById("email-error").textContent = "Please enter a valid email.";
      ok = false;
    }

    if (!message) {
      document.getElementById("message-error").textContent = "Please write a short message.";
      ok = false;
    }

    if (ok) {
      document.getElementById("form-feedback").textContent = "Thanks, your message was sent.";
      form.reset();
    }
  });
}

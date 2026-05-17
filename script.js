document.addEventListener("DOMContentLoaded", () => {
  // Mobile navbar
  const toggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  if (toggle && mobileMenu) {
    toggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // WhatsApp number (India +91) - TERA NUMBER
  const whatsappNumber = "919326885033";

  const openWhatsApp = (text) => {
    const encodedText = encodeURIComponent(text);
    const url = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
    window.open(url, "_blank");
  };

  // All Order / Buy buttons -> WhatsApp
  const orderButtons = document.querySelectorAll(".js-order-btn");

  orderButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.dataset.orderItem || "this item";
      const text = `Hi, I want to order "${item}" from The Urban Forks.`;
      openWhatsApp(text);
    });
  });

  // Reservation form submit -> WhatsApp
  const reservationForm = document.querySelector("[data-reservation-form]");
  if (reservationForm) {
    reservationForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = reservationForm.querySelector("#name")?.value || "";
      const phone = reservationForm.querySelector("#phone")?.value || "";
      const date = reservationForm.querySelector("#date")?.value || "";
      const time = reservationForm.querySelector("#time")?.value || "";
      const guests = reservationForm.querySelector("#guests")?.value || "";
      const message = reservationForm.querySelector("#message")?.value || "";

      const text = `New table reservation request for The Urban Forks:

Name: ${name}
Phone: ${phone}
Date: ${date}
Time: ${time}
Guests: ${guests}
Special requests: ${message || "None"}`;

      openWhatsApp(text);

      alert("Your reservation details are sent on WhatsApp. We'll get back to you soon.");
      reservationForm.reset();
    });
  }

  // Menu filters (All / Starters / Mains / Desserts)
  const filterButtons = document.querySelectorAll("[data-filter-btn]");
  const menuItems = document.querySelectorAll(".js-menu-item");

  if (filterButtons.length && menuItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const category = btn.dataset.category;

        // Reset button styles
        filterButtons.forEach((b) => {
          b.classList.remove("bg-slate-800", "text-orange-400", "font-semibold");
          b.classList.add("bg-slate-900", "text-slate-300", "border", "border-slate-700");
        });

        // Active button
        btn.classList.remove("bg-slate-900", "text-slate-300", "border", "border-slate-700");
        btn.classList.add("bg-slate-800", "text-orange-400", "font-semibold");

        // Filter items
        menuItems.forEach((item) => {
          const itemCategory = item.dataset.category;
          if (category === "all" || category === itemCategory) {
            item.classList.remove("hidden");
          } else {
            item.classList.add("hidden");
          }
        });
      });
    });
  }
});
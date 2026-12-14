document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Portfolio category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((button) => {
        button.classList.remove("active");
        button.setAttribute("aria-selected", "false");
      });

      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Advantages vs Disadvantages view toggle
  const compareButtons = document.querySelectorAll(".compare-btn");
  const comparisonGrid = document.getElementById("comparisonGrid");
  const advantagesCol = document.getElementById("advantagesCol");
  const disadvantagesCol = document.getElementById("disadvantagesCol");

  compareButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;

      compareButtons.forEach((button) => button.classList.remove("active"));
      btn.classList.add("active");

      if (!comparisonGrid || !advantagesCol || !disadvantagesCol) return;

      if (view === "advantages") {
        advantagesCol.classList.remove("is-hidden");
        disadvantagesCol.classList.add("is-hidden");
        comparisonGrid.classList.add("single-column");
      } else if (view === "disadvantages") {
        advantagesCol.classList.add("is-hidden");
        disadvantagesCol.classList.remove("is-hidden");
        comparisonGrid.classList.add("single-column");
      } else {
        advantagesCol.classList.remove("is-hidden");
        disadvantagesCol.classList.remove("is-hidden");
        comparisonGrid.classList.remove("single-column");
      }
    });
  });

  // Contact form feedback (client-side demo)
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("name");
      const senderName = nameInput ? nameInput.value.trim() : "Player";
      formFeedback.textContent = `Thanks, ${senderName || "Player"}! Your message has been recorded in this demo.`;
      contactForm.reset();
    });
  }
});

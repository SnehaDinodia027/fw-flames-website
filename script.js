// ===========================
// FW FLAMES INTERACTIONS
// ===========================

// Initialize AOS scroll animations
document.addEventListener("DOMContentLoaded", () => {
  if (window.AOS) {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
      offset: 80,
    });
  }

  // Update footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile hamburger menu toggle
  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.querySelector(".mobile-nav");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.classList.toggle("is-open");
      mobileNav.classList.toggle("open", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    // Close mobile nav on link click
    mobileNav.addEventListener("click", (e) => {
      const target = e.target;
      if (target.tagName === "A") {
        hamburger.classList.remove("is-open");
        mobileNav.classList.remove("open");
        document.body.style.overflow = "";
      }
    });
  }

  // Smooth scrolling for in-page nav links
  const navLinks = document.querySelectorAll(
    'a[href^="#"]:not([href="#"])'
  );

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const targetId = href.substring(1);
      const targetEl = document.getElementById(targetId);

      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Filter button demo interaction (visual only)
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });

  // Simple "Add to cart" demo toast using alert
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");
  addToCartButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card, .best-seller-inner");
      let name = "FW Flames Candle";

      const titleEl = card && card.querySelector("h3, h2");
      if (titleEl) {
        name = titleEl.textContent.trim();
      }

      alert(`Added "${name}" to your bag (demo only).`);
    });
  });

  // Newsletter form submission demo
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector("input[type='email']");
      const email = emailInput ? emailInput.value.trim() : "";
      if (!email) return;

      alert(`Thank you for subscribing, ${email}.`);
      emailInput.value = "";
    });
  }
});


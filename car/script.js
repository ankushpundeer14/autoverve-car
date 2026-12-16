const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const allNavItems = navLinks ? navLinks.querySelectorAll("a") : [];

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    const icon = menuBtn.querySelector("i");
    if (icon) {
      icon.className = isOpen ? "ri-close-line" : "ri-menu-line";
    }
  });

  allNavItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      const icon = menuBtn.querySelector("i");
      if (icon) {
        icon.className = "ri-menu-line";
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      const icon = menuBtn.querySelector("i");
      if (icon) {
        icon.className = "ri-menu-line";
      }
    }
  });
}

allNavItems.forEach((link) => {
  link.addEventListener("click", () => {
    allNavItems.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -30px 0px"
  }
);

revealItems.forEach((item, index) => {
  const delay = Math.min((index % 4) * 70, 210);
  item.style.transitionDelay = `${delay}ms`;
  observer.observe(item);
});

const tabButtons = document.querySelectorAll("#inventoryTabs button");
const carBoxes = document.querySelectorAll("#carList .box");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filterValue = btn.getAttribute("data-filter");

    carBoxes.forEach((card) => {
      const carType = card.getAttribute("data-type");
      const shouldShow = filterValue === "In Stock" || carType === filterValue;

      if (shouldShow) {
        card.classList.remove("is-hidden");
        card.classList.remove("is-visible");
        requestAnimationFrame(() => {
          card.classList.add("is-visible");
        });
      } else {
        card.classList.add("is-hidden");
      }
    });
  });
});

const heartButtons = document.querySelectorAll(".heart-btn");

heartButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isLiked = btn.classList.toggle("liked");
    const icon = btn.querySelector("i");
    if (icon) {
      icon.className = isLiked ? "ri-heart-fill" : "ri-heart-line";
    }
  });
});

const subscribeForm = document.getElementById("subscribeForm");

if (subscribeForm) {
  subscribeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = subscribeForm.querySelector("input[type='email']");
    if (input && input.value.trim()) {
      input.value = "";
    }
  });
}
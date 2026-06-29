// src/utils/scroll.js

// Smooth scroll to a section by ID
export const handleScrollToSection = (target) => {
  const section = document.getElementById(target);
  if (!section) return;

  const navbar = document.querySelector(".navbar");
  const navbarHeight = navbar?.offsetHeight || 0;
  const sectionTop = section.offsetTop - navbarHeight;

  window.history.pushState({}, "", `#${target}`);

  window.scrollTo({
    top: sectionTop,
    behavior: "smooth",
  });
};
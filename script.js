const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".navbar a");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("show");
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("show");
  });
});

// Active nav highlight on scroll
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 120;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.navbar a[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove("active"));
      if (navLink) navLink.classList.add("active");
    }
  });
});

// Animate skill bars on scroll into view
const skillFills = document.querySelectorAll(".skill-fill");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = "running";
    }
  });
}, { threshold: 0.2 });

skillFills.forEach(el => {
  el.style.animationPlayState = "paused";
  observer.observe(el);
});

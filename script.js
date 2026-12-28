/*Mobile Nav */
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.getElementById("nav-links");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  navLinks.classList.toggle("open", open);
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navLinks
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", () => setMenu(false)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
}

let openedAtY = 0;

menuToggle.addEventListener("click", () => {
  openedAtY = window.scrollY;
});

window.addEventListener(
  "scroll",
  () => {
    if (menuToggle.getAttribute("aria-expanded") !== "true") return;
    if (Math.abs(window.scrollY - openedAtY) > 40) setMenu(false);
  },
  { passive: true },
);

document.addEventListener("click", (e) => {
  if (!e.target.closest(".site-nav")) setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 800) setMenu(false);
});

/*Tech Stack Tabs*/
const tabs = document.querySelectorAll(".filters button");
const techItems = document.querySelectorAll(".tech-items");

tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabs.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });

    techItems.forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    document.getElementById(btn.dataset.target).classList.add("active");
  });
});

document.querySelectorAll(".dots").forEach((dots) => {
  const level = Number(dots.dataset.level);
  dots.setAttribute("role", "img");
  dots.setAttribute("aria-label", `${level} out of 5`);
  for (let i = 0; i < 5; i++) {
    const d = document.createElement("i");
    if (i < level) d.className = "filled";
    dots.appendChild(d);
  }
});

/* Project Carousel */
const projList = document.getElementById("projectsList");
const prevBtn = document.getElementById("projPrev");
const nextBtn = document.getElementById("projNext");

if (projList && prevBtn && nextBtn) {
  const cardStep = () => {
    const card = projList.querySelector(".project-card");
    const gap = parseFloat(getComputedStyle(projList).columnGap);
    return card.offsetWidth + gap;
  };

  prevBtn.addEventListener("click", () =>
    projList.scrollBy({ left: -cardStep(), behavior: "smooth" }),
  );
  nextBtn.addEventListener("click", () =>
    projList.scrollBy({ left: cardStep(), behavior: "smooth" }),
  );

  const updateArrows = () => {
    prevBtn.disabled = projList.scrollLeft <= 1;
    nextBtn.disabled =
      projList.scrollLeft + projList.clientWidth >= projList.scrollWidth - 1;
  };
  projList.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);
  updateArrows();
}

/* Screenshot Gallery */
// Open the Modal
function openModal() {
  document.getElementById("myModal").style.display = "block";
}

// Close the Modal
function closeModal() {
  document.getElementById("myModal").style.display = "none";
}

var slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides((slideIndex += n));
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides((slideIndex = n));
}

function showSlides(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("demo");
  var captionText = document.getElementById("caption");
  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
  captionText.innerHTML = dots[slideIndex - 1].alt;
}

const tabs = document.querySelectorAll(".filters button");
const techItems = document.querySelectorAll(".tech-items");

tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabs.forEach((b) => b.classList.remove("active"));
    techItems.forEach((p) => p.classList.remove("active"));
    tabs.forEach((b) => b.classList.add("inactive"));
    btn.classList.remove("inactive");
    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
  });
});

document.querySelectorAll(".dots").forEach((dot) => {
  const level = Number(dot.dataset.level);
  for (let i = 0; i < 5; i++) {
    const d = document.createElement("i");
    if (i <= level) d.className = "filled";
    dot.appendChild(d);
  }
});

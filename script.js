const openButtons = document.querySelectorAll("[data-open]");
const modals = document.querySelectorAll(".modal");

function openModal(name) {
  const modal = document.getElementById(`${name}-modal`);
  if (!modal) return;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

openButtons.forEach(button => {
  button.addEventListener("click", () => openModal(button.dataset.open));
});

document.querySelectorAll(".close-modal").forEach(button => {
  button.addEventListener("click", () => closeModal(button.closest(".modal")));
});

modals.forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal(modal);
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modals.forEach(modal => {
      if (modal.classList.contains("show")) closeModal(modal);
    });
  }
});

// Small, random snowflakes for a gentle falling-snow effect.
const snowLayer = document.querySelector(".snow-layer");
for (let i = 0; i < 22; i++) {
  const flake = document.createElement("span");
  flake.textContent = "❄";
  flake.style.position = "absolute";
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.top = `${Math.random() * -100}%`;
  flake.style.opacity = `${0.25 + Math.random() * 0.55}`;
  flake.style.fontSize = `${8 + Math.random() * 13}px`;
  flake.style.animation = `flakeFall ${8 + Math.random() * 12}s linear ${Math.random() * 10}s infinite`;
  snowLayer.appendChild(flake);
}
const snowStyle = document.createElement("style");
snowStyle.textContent = `@keyframes flakeFall { to { transform: translateY(115vh) rotate(360deg); } }`;
document.head.appendChild(snowStyle);

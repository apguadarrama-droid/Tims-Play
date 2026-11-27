const defaults = { points: 120, completed: ["welcome"] };
let state;
try {
  state = JSON.parse(localStorage.getItem("timsPlayDemo")) || defaults;
} catch (e) {
  state = {...defaults};
}
const challenges = {
  coffee: { points: 50, name: "Tu pausa favorita" },
  share: { points: 30, name: "Un momento para compartir" },
  discover: { points: 40, name: "Prueba algo diferente" }
};
const pointsDisplay = document.getElementById("pointsDisplay");
const completedDisplay = document.getElementById("completedDisplay");
const toast = document.getElementById("toast");
let toastTimer;
function save() {
  localStorage.setItem("timsPlayDemo", JSON.stringify(state));
  render();
}
function render() {
  pointsDisplay.textContent = state.points;
  completedDisplay.textContent = state.completed.length;
  document.querySelectorAll(".challenge-btn").forEach(button => {
    const done = state.completed.includes(button.dataset.id);
    button.textContent = done ? "Reto completado ✓" : "Completar reto";
    button.disabled = done;
    button.style.opacity = done ? ".55" : "1";
    button.style.cursor = done ? "default" : "pointer";
  });
}
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
document.querySelectorAll(".challenge-btn").forEach(button => {
  button.addEventListener("click", () => {
    const id = button.dataset.id;
    if (state.completed.includes(id)) return;
    state.completed.push(id);
    state.points += challenges[id].points;
    save();
    notify(`¡Reto completado! Ganaste ${challenges[id].points} puntos.`);
  });
});
document.querySelectorAll(".redeem-btn").forEach(button => {
  button.addEventListener("click", () => {
    const cost = Number(button.dataset.cost);
    const name = button.dataset.name;
    if (state.points < cost) {
      notify(`Te faltan ${cost - state.points} puntos para esta recompensa.`);
      return;
    }
    state.points -= cost;
    save();
    notify(`¡Canje de demostración! ${name} por ${cost} puntos.`);
  });
});
const modal = document.getElementById("modal");
function openModal() { modal.classList.add("open"); }
function closeModal() { modal.classList.remove("open"); }
document.getElementById("loginBtn").addEventListener("click", openModal);
document.getElementById("joinBtn").addEventListener("click", openModal);
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalOk").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.getElementById("menuToggle").addEventListener("click", () => {
  document.querySelector("nav").classList.toggle("open");
});
document.querySelectorAll("nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector("nav").classList.remove("open");
}));
render();

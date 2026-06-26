const data = {
  verduras: {
    kicker: "Grupo principal",
    title: "Verduras y frutas",
    text: "Ocupan la mitad del plato. Aportan vitaminas, minerales, fibra y agua para fortalecer las defensas.",
    chips: ["Brócoli", "Tomate", "Zanahoria", "Manzana"],
    score: 92
  },
  proteinas: {
    kicker: "Construcción muscular",
    title: "Proteínas",
    text: "Ayudan al crecimiento, reparación de tejidos y mantenimiento de músculos fuertes.",
    chips: ["Huevo", "Pollo", "Pescado", "Lentejas"],
    score: 88
  },
  carbohidratos: {
    kicker: "Energía inteligente",
    title: "Carbohidratos saludables",
    text: "Dan energía para estudiar, jugar y hacer actividad física. Es mejor elegir opciones integrales o naturales.",
    chips: ["Arroz integral", "Papa", "Yuca", "Avena"],
    score: 84
  },
  agua: {
    kicker: "Hidratación",
    title: "Agua",
    text: "Acompaña el plato con agua. Las gaseosas no sustituyen el agua porque tienen azúcar y no nutren igual.",
    chips: ["1.5 a 2 litros", "Sin azúcar", "Durante el día", "Después de moverse"],
    score: 95
  }
};

const buttons = document.querySelectorAll("[data-target]");
const title = document.querySelector("#detailTitle");
const kicker = document.querySelector("#detailKicker");
const text = document.querySelector("#detailText");
const chips = document.querySelector("#detailChips");
const score = document.querySelector("#scoreValue");

function renderSection(key) {
  const item = data[key];
  kicker.textContent = item.kicker;
  title.textContent = item.title;
  text.textContent = item.text;
  score.textContent = item.score;
  chips.replaceChildren(...item.chips.map((chip) => {
    const span = document.createElement("span");
    span.textContent = chip;
    return span;
  }));

  buttons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.target === key);
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => renderSection(button.dataset.target));
});

const range = document.querySelector("#minutesRange");
const minutesOut = document.querySelector("#minutesOut");
const activityText = document.querySelector("#activityText");

range.addEventListener("input", () => {
  const minutes = Number(range.value);
  minutesOut.textContent = `${minutes} min`;
  const level = minutes < 25
    ? "Empieza suave: caminar o estirar es un buen comienzo."
    : minutes < 45
      ? "Buen complemento: caminar, montar bicicleta o bailar durante 30 minutos."
      : "Excelente meta: combina cardio suave con estiramientos y descanso.";
  activityText.textContent = level;
});


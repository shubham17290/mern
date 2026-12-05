const btn = document.getElementById("generate-btn");
const colorText = document.getElementById("color-display-text");
const colorBox = document.getElementById("color-box");

function getRandomColorValue() {
  return Math.floor(Math.random() * 256);
}

function generateNewColor() {
  const r = getRandomColorValue();
  const g = getRandomColorValue();
  const b = getRandomColorValue();

  const newColor = `rgb(${r}, ${g}, ${b})`;

  colorText.textContent = newColor + " ,";
  colorBox.style.backgroundColor = newColor;
}

btn.addEventListener("click", generateNewColor);

let generateBtn = document.querySelector("#generateBtn");
let resetBtn = document.querySelector("#resetBtn");
let colorBox = document.querySelector("#colorBox");
let body = document.body;

// Generate Random Color
function getRandomColor() {
  let r = Math.floor(Math.random() * 256);
  let g = Math.floor(Math.random() * 256);
  let b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

// Apply Color to Page Background
generateBtn.addEventListener("click", () => {
  let newColor = getRandomColor();
  body.style.background = newColor;
  colorBox.textContent = newColor;
  colorBox.style.color = newColor;
});

// Reset Page Background to White
resetBtn.addEventListener("click", () => {
  body.style.background = "rgb(255,255,255)";
  colorBox.textContent = "RGB(255, 255, 255)";
});

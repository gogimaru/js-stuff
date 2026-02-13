let number = Number(document.getElementById("label").textContent);

document.getElementById("decrease").onclick = function () {
  number -= 1;
  document.getElementById("label").textContent = number;
};

document.getElementById("increase").onclick = function () {
  number += 1;
  document.getElementById("label").textContent = number;
};

document.getElementById("reset").onclick = function () {
  number =0;
  document.getElementById("label").textContent = number;
};
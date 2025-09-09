// prendo i riferimenti dal DOM
const lampadina = document.getElementById("lampadina");
const bottone = document.getElementById("bottone");

// aggiungo evento al click
bottone.addEventListener("click", () => {
  // cambio il src dell'immagine
  lampadina.src = "img/yellow_lamp.png";
  lampadina.alt = "lampadina accesa";
});
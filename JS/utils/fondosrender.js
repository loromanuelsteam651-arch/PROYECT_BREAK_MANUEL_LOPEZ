import { carrusel } from "../data/fondosdata.js";

const fondos = document.getElementById("bg-carrusel");
let indice = 0;

export function cargarFondos() {
  if (!fondos || carrusel.length === 0) return;

  const itemActual = carrusel[indice];
  if (!itemActual?.src) return;

  let img = fondos.querySelector("img");
  if (!img) {
    img = document.createElement("img");
    img.className = "bg-carrusel-img";
    fondos.appendChild(img);
  }

  img.src = itemActual.src;
  img.alt = itemActual.descripcion || "Imagen de fondo";

  indice++;
  if (indice >= carrusel.length) {
    indice = 0;
  }
}


import { cargarFondos } from "./utils/fondosrender.js";
import {generarContraseña} from "./utils/contraseñasGen.js";

cargarFondos();
setInterval(cargarFondos, 30000);

window.generarContraseña = generarContraseña;

/* ------------------------------------------ */

const contenNombreLink = document.getElementById("linksNombre");
const contenEnlaceLink = document.getElementById("linksEnlace");
const btnAñadirLink = document.getElementById("btn-link");
const cardsLink = document.getElementById("destinoLinks");


let linkSaves = [] 


btnAñadirLink.addEventListener("click", ()=> {
const nombreLink = contenNombreLink.value.trim()
const urlLink = contenEnlaceLink.value.trim()

if (!nombreLink || !urlLink) { 

    console.log("debes rellenar los dos campos")
    return
}

const idLink = Date.now()
const nuevoEnlace = {id: idLink, nombre: nombreLink, url: urlLink}

linkSaves.push(nuevoEnlace)
localStorage.setItem("enlace", JSON.stringify(linkSaves))

renderizarlinks()

contenEnlaceLink.value = ""
contenNombreLink.value = ""

})

function renderizarlinks(){
cardsLink.innerHTML = ""
linkSaves.forEach((enlace) => {
const a = document.createElement("a")
a.textContent = enlace.nombre
a.href = enlace.url
a.target = "_blank"
a.rel = "noopener noreferrer"

const card = document.createElement("article")
card.classList.add("card-link")
card.appendChild(a)
cardsLink.appendChild(card)

})

}
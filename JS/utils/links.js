
const contenNombreLink = document.getElementById("linksNombre");
const contenEnlaceLink = document.getElementById("linksEnlace");
const btnAñadirLink = document.getElementById("btn-link");
const cardsLink = document.getElementById("destinoLinks");

 
export function iniciarLink(){
let linkSaves = JSON.parse(localStorage.getItem("enlace")) || []
if (!btnAñadirLink || !contenNombreLink || !contenEnlaceLink) return


btnAñadirLink.addEventListener("click", ()=> {                          /* cuando pulse el boton, quiero que: */
const nombreLink = contenNombreLink.value.trim()
const urlLink = contenEnlaceLink.value.trim()                           /* Mires los valores de arriba y los metas en esas constantes  */

if (!nombreLink || !urlLink) {                                          /* Si viene vacios vuelve y dime lo que pone aquí */               

    console.log("debes rellenar los dos campos")
    return
}


const idLink = Date.now()                                               /* creo idLink que me guarda dentro el milisegundo en el que se a creado */
const nuevoEnlace = {id: idLink, nombre: nombreLink, url: urlLink}      /* defino como quiero que sea mi objeto y sus valores */

linkSaves.push(nuevoEnlace)                                              /* lo subo a las LinkSaves*/
localStorage.setItem("enlace", JSON.stringify(linkSaves))                /* lo subo al local */

renderizarlinks()                                                         /* esto es de lo ultimo,  creo la card */

contenEnlaceLink.value = ""                                               /* que por ultimo los campos queden vacios */
contenNombreLink.value = ""
})

function renderizarlinks(){
  if (!cardsLink) return
cardsLink.innerHTML = ""                                                  /* vacio la card, por si acaso */

linkSaves.forEach((enlace) => {                                              /* recorro la lista */
const a = document.createElement("a")                                       /* defino y creo "a"  */
a.textContent = enlace.nombre                                               /* le digo como se llama */
a.href = enlace.url                                                         /* y su contenido en general*/
a.target = "_blank"
a.rel = "noopener noreferrer"

const card = document.createElement("article")                              /* creo el article y la añado la class */
card.classList.add("card-link")
card.appendChild(a)                                                         /* le añado el "a" que cree antes */
cardsLink.appendChild(card)                                                  /* y añado esa card a "cardLink" que esta llamado en el botón */

const btnBorrar = document.createElement("button")  
btnBorrar.classList.add("btn-borrar")
btnBorrar.textContent = "X"

btnBorrar.addEventListener("click", ()=> {
  linkSaves= linkSaves.filter((item) => item.id !== enlace.id)
  localStorage.setItem("enlace", JSON.stringify(linkSaves))
  renderizarlinks()
})

card.appendChild(btnBorrar)

})

}


renderizarlinks()   
}
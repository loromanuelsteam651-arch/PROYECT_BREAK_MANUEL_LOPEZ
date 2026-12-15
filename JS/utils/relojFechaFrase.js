const horaReloj = document.getElementById("relojH2");
const fechaReloj = document.getElementById("relojH3");
const comentarioReloj = document.getElementById("relojSpan")

const comentariosPorFranja = [
  "Es hora de estar durmiendo, desconecta ya. 😴",              // 00:00 - 01:59
  "Ya deberías llevar un buen rato dormido. 🌙",                 // 02:00 - 03:59
  "Llevas mucho rato dormido, sigue descansando. 💤",           // 04:00 - 05:59
  "Ya te queda poco para despertarte. 🌅",                      // 06:00 - 07:59
  "Hora de despertarse y arrancar el día. ☀️",                  // 08:00 - 09:59
  "Buen momento para concentrarse y avanzar. 💻",               // 10:00 - 11:59
  "Media mañana superada, se acerca la pausa. ☕",              // 12:00 - 13:59
  "Hora de comer y recargar pilas. 🍽️",                         // 14:00 - 15:59
  "Arranca la tarde, buen tramo para rematar tareas. ⚡",        // 16:00 - 17:59
  "Finalizando la tarde, ve bajando el ritmo. 🌇",               // 18:00 - 19:59
  "Hora de cenar y cambiar de chip. 🍝",                         // 20:00 - 21:59
  "Recta final del día, preparando el descanso. 🕯️"            // 22:00 - 23:59
];

function sumarCero(numero) {
    const formateo = String(numero).padStart(2, "0") 
    return formateo
   
}

export function actualizarReloj(){

  if (!horaReloj || !fechaReloj || !comentarioReloj) return

const horaActual = new Date()

let horas= sumarCero(horaActual.getHours())
let minutos = sumarCero(horaActual.getMinutes())
let segundos = sumarCero(horaActual.getSeconds()) 

let horaTexto = `${horas}:${minutos}:${segundos}`


let dia = sumarCero(horaActual.getDate())
let mes = sumarCero(horaActual.getMonth() + 1)
let año = sumarCero(horaActual.getFullYear())

let fechaTexto = `${dia}/${mes}/${año}`

const indice = Math.floor(horaActual.getHours() / 2)

comentariosPorFranja[indice] 

comentarioReloj.textContent = comentariosPorFranja[indice]

horaReloj.textContent = horaTexto
fechaReloj.textContent = fechaTexto


return
}


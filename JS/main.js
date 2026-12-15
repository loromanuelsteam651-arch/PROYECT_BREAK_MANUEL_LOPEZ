import { cargarFondos } from "./utils/fondosrender.js";
import {generarContraseña} from "./utils/contraseñasGen.js";
import { iniciarLink } from "./utils/links.js"
import {actualizarReloj} from "./utils/relojFechaFrase.js"
import { getWeather } from "./utils/appMeteorológica.js";

cargarFondos();
setInterval(cargarFondos, 30000);

window.generarContraseña = generarContraseña;

iniciarLink()

actualizarReloj()
setInterval(actualizarReloj, 1000)

getWeather()











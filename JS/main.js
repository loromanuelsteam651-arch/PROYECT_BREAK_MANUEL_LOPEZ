import { cargarFondos } from "./utils/fondosrender.js";
import {generarContraseña} from "./utils/contraseñasGen.js";
import { iniciarLink } from "./utils/links.js"

cargarFondos();
setInterval(cargarFondos, 30000);

window.generarContraseña = generarContraseña;

iniciarLink()


/* ------------------------------------------ */

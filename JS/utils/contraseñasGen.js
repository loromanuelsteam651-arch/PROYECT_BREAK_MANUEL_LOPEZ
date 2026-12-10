export function generarContraseña(){
    const inputLargo = document.getElementById("largo");
    const valorLargo = parseInt(inputLargo.value);
    if (isNaN(valorLargo) || valorLargo < 12 || valorLargo > 50){ 
        alert("La contraseña debe tener entre 12 y 50 caracteres."); 
        return;
    }
    
    const contraseña = generarContraseñaAleatoria(valorLargo);
    const resultadoContraseña = document.getElementById("resultadoContraseña");
    resultadoContraseña.innerHTML = `Tú nueva contraseña: <span class="resultado-c"> ${contraseña}</span>`;
}

function generarContraseñaAleatoria(valorLargo){
    const caracteresMayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const caracteresMinusculas = "abcdefghijklmnopqrstuvwxyz";
    const caracteresNumeros = "0123456789";
    const caracteresSimbolos = "!@#$%^&*()-_=+";

    let contraseña ="";
    
    
/*  contraseña += obtenerCaracterAleatorio(caracteresMayusculas);
    contraseña += obtenerCaracterAleatorio(caracteresMinusculas);
    contraseña += obtenerCaracterAleatorio(caracteresNumeros);
    contraseña += obtenerCaracterAleatorio(caracteresSimbolos); */

    for (let i = contraseña.length; i < valorLargo; i++){
        const conjuntoCar = caracteresMayusculas + caracteresMinusculas + caracteresNumeros + caracteresSimbolos;
        const indicealeatorio = Math.floor(Math.random() * conjuntoCar.length);
        contraseña += conjuntoCar.charAt(indicealeatorio); 
    }
    return contraseña;
}

function obtenerCaracterAleatorio(caracteres){
    const indicealeatorio = Math.floor(Math.random() * caracteres.length); 
    return caracteres.charAt(indicealeatorio);
}
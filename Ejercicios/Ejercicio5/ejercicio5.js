let edad = Number(prompt("Ingresa tu edad"));
let permiso = prompt("¿Tienes permiso? (si/no)");

if (edad >= 18 && permiso.toLowerCase() == "si") {
    console.log("Acceso permitido");
} 
else {
    console.log("Acceso denegado");
}
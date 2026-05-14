let opcion = Number(prompt(
    "MENÚ DE OPCIONES\n" +
    "1. Saludar\n" +
    "2. Mostrar fecha\n" +
    "3. Salir\n\n" +
    "Ingrese una opción:"
));

switch (opcion) {

    case 1:
        alert("HOLIIIS, Bienvenido al sistema 😄");
        console.log("El usuario eligió saludar.");
        break;

    case 2:
        let fecha = new Date();
        alert("La fecha actual es: " + fecha);
        console.log("Fecha mostrada:", fecha);
        break;

    case 3:
        alert("Estas saliendo de el programa, regresa pronto");
        console.log("El usuario salió del sistema.");
        break;

    default:
        alert("Opción no válida.");
        console.log("El usuario ingresó una opción incorrecta.");
}
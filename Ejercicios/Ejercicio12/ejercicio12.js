let dia = Number(prompt("Ingrese un número del 1 al 7:"));

switch (dia) {

    case 1:
        alert("Lunes");
        console.log("El día es Lunes");
        break;

    case 2:
        alert("Martes");
        console.log("El día es Martes");
        break;

    case 3:
        alert("Miércoles");
        console.log("El día es Miércoles");
        break;

    case 4:
        alert("Jueves");
        console.log("El día es Jueves");
        break;

    case 5:
        alert("Viernes");
        console.log("El día es Viernes");
        break;

    case 6:
        alert("Sábado");
        console.log("El día es Sábado");
        break;

    case 7:
        alert("Domingo");
        console.log("El día es Domingo");
        break;

    default:
        alert("Número no válido");
        console.log("El usuario ingresó un número incorrecto");
}
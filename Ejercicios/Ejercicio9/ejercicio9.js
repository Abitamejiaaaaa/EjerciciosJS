let nota = Number(prompt("Ingresa tu nota:"));

if (nota >= 9 && nota <= 10) {
    alert("Excelente, aprobado");
    console.log("Excelente, aprobado");
} else if (nota >= 6 && nota < 9) {
    alert("Aprobado, pero puedes mejorar");
    console.log("Aprobado, pero puedes mejorar");
} else if (nota >= 0 && nota < 6) {
    alert("Desaprobado, hazlo mejor la próxima");
    console.log("Desaprobado, hazlo mejor la próxima");
} else {
    alert("Ingresa una nota válida");
    console.log("Ingresa una nota válida");
}
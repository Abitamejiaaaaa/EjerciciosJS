let suma = 0;

for (let i = 1; i <= 100; i++) {
    console.log(suma + " + " + i + " = " + (suma + i));
    suma += i;
}

console.log("Resultado final: " + suma);
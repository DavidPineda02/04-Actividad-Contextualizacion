let num = 1;

while (num <= 5) {
    const multiplicando = num;
    const multiplicador = 2;
    const resultadoEsperado = multiplicando * multiplicador;

    console.log(`Cuánto es ${multiplicando} x ${multiplicador}?`);

    let respuesta = prompt(`Ingresa el resultado de ${multiplicando} x ${multiplicador}:`);
    let resultMult = parseInt(respuesta);

    if (resultMult === resultadoEsperado) {
    console.log("¡Correcto!");
    num++;
    } else {
    console.log("Incorrecto. Intenta de nuevo.");
    }
}

console.log("¡Has completado todas las multiplicaciones!");

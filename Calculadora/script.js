// Seleccionamos la pantalla
const pantalla = document.getElementById("pantalla");

// Patrón para reconocer dos números y un operador
const patron = /^\s*([+-]?\d+(?:\.\d+)?)\s*([+\-*/%])\s*([+-]?\d+(?:\.\d+)?)\s*$/;


// Añadir números y operadores
function agregar(valor) {

    // Si aparece Error y pulsamos un número, limpiamos la pantalla
    if (pantalla.value === "Error" && !isNaN(valor)) {
        pantalla.value = "";
    }

    pantalla.value += valor;
}


// Limpiar pantalla
function limpiar() {
    pantalla.value = "";
}


// Borrar último carácter
function borrar() {
    pantalla.value = pantalla.value.slice(0, -1);
}


// Realizar operación
function calcular() {

    // Comprobar si la operación coincide con el patrón
    const resultado = pantalla.value.match(patron);

    if (resultado === null) {
        pantalla.value = "Error";
        return;
    }

    // Obtener los números y el operador
    const numero1 = Number(resultado[1]);
    const operador = resultado[2];
    const numero2 = Number(resultado[3]);

    let total;

    // Realizar la operación correspondiente
    if (operador === "+") {
        total = numero1 + numero2;
    }

    else if (operador === "-") {
        total = numero1 - numero2;
    }

    else if (operador === "*") {
        total = numero1 * numero2;
    }

    else if (operador === "/") {
        total = numero1 / numero2;
    }

    else if (operador === "%") {
        total = numero1 % numero2;
    }

    // Mostrar el resultado
    if (Number.isFinite(total)) {
        pantalla.value = total;
    } else {
        pantalla.value = "Error";
    }

}

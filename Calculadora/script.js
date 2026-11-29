
// Selecciona la pantalla de la calculadora
const pantalla = document.getElementById("pantalla");

// Patrón que reconoce dos números y un operador matemático
const patron = /^\s*([+-]?\d+(?:\.\d+)?)\s*([+\-/%])\s([+-]?\d+(?:\.\d+)?)\s*$/;


// Función para añadir números u operadores a la pantalla
function agregar(valor) {
    pantalla.value += valor;
}


// Función para limpiar toda la pantalla
function limpiar() {
    pantalla.value = "";
}


// Función para borrar el último carácter
function borrar() {
    pantalla.value = pantalla.value.slice(0, -1);
}


// Función para realizar el cálculo
function calcular() {

    // Comprueba si la operación coincide con el patrón
    const resultado = pantalla.value.match(patron);

    // Si no coincide, muestra un error
    if (!resultado) {
        pantalla.value = "Error";
        return;
    }

    // Guarda los dos números y el operador
    const numero1 = parseFloat(resultado[1]);
    const operador = resultado[2];
    const numero2 = parseFloat(resultado[3]);

    // Variable donde se guardará el resultado
    let total;

    // Comprueba qué operación se debe realizar
    switch (operador) {

        case "+":
            total = numero1 + numero2;
            break;

        case "-":
            total = numero1 - numero2;
            break;

        case "/":
            total = numero1 / numero2;
            break;

        case "%":
            total = numero1 % numero2;
            break;
    }

    // Comprueba si el resultado es válido
    if (!Number.isFinite(total)) {
        pantalla.value = "Error";
    } else {
        pantalla.value = total;
    }
}

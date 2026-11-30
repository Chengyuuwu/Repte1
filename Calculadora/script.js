
// Seleccionamos la pantalla
const pantalla = document.getElementById("pantalla");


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

    const texto = pantalla.value;

    // Separar números y operadores
    const partes = texto.match(/(?:\d+(?:\.\d*)?|\.\d+)|[+\-*/%]/g);

    // Comprobar que la operación sea válida
    if (partes === null || partes.join("") !== texto) {
        pantalla.value = "Error";
        return;
    }

    let posicion = 0;

    // Leer números y signos
    function numero() {

        let signo = 1;

        if (partes[posicion] === "-") {
            signo = -1;
            posicion++;
        } else if (partes[posicion] === "+") {
            posicion++;
        }

        const valor = Number(partes[posicion]);
        posicion++;

        return signo * valor;
    }

    // Multiplicaciones, divisiones y módulos
    function multiplicar() {

        let resultado = numero();

        while (partes[posicion] === "*" ||
               partes[posicion] === "/" ||
               partes[posicion] === "%") {

            const operador = partes[posicion];
            posicion++;

            const siguiente = numero();

            if (operador === "*") {
                resultado *= siguiente;
            } else if (operador === "/") {
                resultado /= siguiente;
            } else {
                resultado %= siguiente;
            }
        }

        return resultado;
    }

    // Sumas y restas
    function sumar() {

        let resultado = multiplicar();

        while (partes[posicion] === "+" ||
               partes[posicion] === "-") {

            const operador = partes[posicion];
            posicion++;

            const siguiente = multiplicar();

            if (operador === "+") {
                resultado += siguiente;
            } else {
                resultado -= siguiente;
            }
        }

        return resultado;
    }

    const total = sumar();

    // Comprobar el resultado
    if (posicion !== partes.length || !Number.isFinite(total)) {
        pantalla.value = "Error";
    } else {
        pantalla.value = total;
    }
}

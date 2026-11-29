const patron = /^\s*([+-]?\d+(?:\.\d+)?)\s*([+\-/%])\s([+-]?\d+(?:\.\d+)?)\s*$/;
/* Este patrón comprueba que la operación esté bien escrita.
   ^ y $ indican el principio y el final del texto.
   \s* permite espacios (o ninguno) entre los elementos.
   ([+-]?\d+(?:\.\d+)?) representa un número (con signo opcional y decimales opcionales).
   ([+\-*\/%]) representa UN operador: suma, resta, multiplicación, división o módulo.
   Admite cosas como 3+5, 3 * 5, -4/8 o 3.5%2. */

function calcular() {

    let entrada = document.getElementById("operacion").value;
    let salida = document.getElementById("resultado");

    try {

        // Comprobamos si está vacío
        if (entrada.trim() === "") {
            throw new Error("No has escrito ninguna operación.");
        }

        // Comprobamos si la operación está bien escrita
        let partes = entrada.match(patron);

        if (partes === null) {
            throw new Error("La operación está mal escrita.");
        }

        // Obtenemos los números y el operador
        let numero1 = Number(partes[1]);
        let operador = partes[2];
        let numero2 = Number(partes[3]);

        // Calculamos según el operador
        let total;

        if (operador === "+") {
            total = numero1 + numero2;
        } else if (operador === "-") {
            total = numero1 - numero2;
        } else if (operador === "*") {
            total = numero1 * numero2;
        } else if (operador === "/") {
            if (numero2 === 0) {
                throw new RangeError("No se puede dividir por 0.");
            }
            total = numero1 / numero2;
        } else if (operador === "%") {
            if (numero2 === 0) {
                throw new RangeError("El módulo no se puede hacer entre cero.");
            }
            total = numero1 % numero2;
        }

        // Mostramos el resultado
        salida.textContent = numero1 + " " + operador + " " + numero2 + " = " + total;

    }
    catch (error) {

        salida.textContent = "ERROR: " + error.message;

    }

}

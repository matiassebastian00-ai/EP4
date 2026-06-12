const secreto = Math.floor(Math.random() * 10) + 1;
let usados = [];
let intentos = 3;

function yaUsado(numero, lista) {
    return lista.includes(numero);
}

while (intentos > 0) {
    let entrada = prompt("Adivina el número (1-10). Te quedan " + intentos + " intento(s):");
    let n = parseInt(entrada);

    if (isNaN(n) || n < 1 || n > 10) {
        alert("Número fuera de rango. Ingresa un número entre 1 y 10.");
        continue;
    }

    if (yaUsado(n, usados)) {
        alert("Ya usaste el número " + n + ". Intenta con otro.");
        continue;
    }

    usados.push(n);
    document.getElementById('historial').innerHTML = "Intentos: " + usados.join(', ');

    if (n === secreto) {
        alert("¡Adivinaste! El número era " + secreto);
        break;
    } else {
        intentos--;
        if (intentos > 0) {
            alert("Incorrecto. Te quedan " + intentos + " intento(s).");
        } else {
            alert("Sin aciertos. El número era: " + secreto);
        }
    }
}
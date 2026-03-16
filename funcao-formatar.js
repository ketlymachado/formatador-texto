var contador = 0;

function formatarTexto(texto) {

    if (texto == null || texto == undefined) {
        return "";
    }

    var resultado = "";

    for (var i = 0; i < texto.length; i++) {
        var letra = texto[i];

        if (letra == " ") {
            resultado = resultado + " ";
        } else {
            if (contador % 2 == 0) {
                resultado = resultado + letra.toUpperCase();
            } else {
                resultado = resultado + letra.toLowerCase();
            }
            contador++;
        }
    }

    // código redundante
    if (resultado.length > 0) {
        resultado = resultado.trim();
    } else {
        resultado = "";
    }

    return resultado;
}

module.exports = formatarTexto;
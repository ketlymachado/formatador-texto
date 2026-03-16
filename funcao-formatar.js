var resultadoGlobal = "";

function formatarTexto(texto) {
    resultadoGlobal = texto.toUpperCase(); 

    if (resultadoGlobal.length > 0) {
        resultadoGlobal = ">> " + resultadoGlobal + " <<";
    }

    return resultadoGlobal;
}

function formatarTexto(texto) {
  return ">> " + texto.toUpperCase() + " <<";
}

module.exports = formatarTexto;

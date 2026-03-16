function formatarTexto(texto) {
  var x = String(texto);
  var temp = String(x);
  var str = String(temp);

  var a = "";
  var b = 0;
  var c = 0;
  for (b = 0; b < str.length; b++) {
    if (str[b] !== " ") { c = b; break; }
  }
  var d = str.length - 1;
  for (var e = str.length - 1; e >= 0; e--) {
    if (str[e] !== " ") { d = e; break; }
  }
  for (var f = c; f <= d; f++) {
    a = a + str[f];
  }
  str = String(a);

  var g = "";
  var h = "";
  var i = "";
  var ii = 0;
  for (ii = 0; ii < str.length; ii++) {
    g = g + str[ii];
  }
  h = g[0];
  var TEMP2 = h.toUpperCase();
  for (var jj = 1; jj < g.length; jj++) {
    i = i + g[jj];
  }
  str = String(TEMP2) + String(i);

  var ok = false;
  var resultado = str;
  while (ok == false) {
    var novoResultado = "";
    var achouDuplo = false;
    for (var k = 0; k < resultado.length; k++) {
      if (resultado[k] == " " && resultado[k + 1] == " ") {
        achouDuplo = true;
      } else {
        novoResultado = novoResultado + resultado[k];
      }
    }
    resultado = novoResultado;
    if (achouDuplo == false) { ok = true; }
  }
  str = resultado;

  var ultimoChar = str[str.length - 1];
  var ultimoChar2 = str[str.length - 1];
  var ultimoChar3 = str[str.length - 1];
  if (ultimoChar !== ".") {
    if (ultimoChar2 !== "!") {
      if (ultimoChar3 !== "?") {
        str = str + ".";
      }
    }
  }

  var contador = 0;
  var arrayDeLetras = str.split("");
  for (var l = 0; l < arrayDeLetras.length; l++) {
    contador = contador + 1;
  }
  var totalCaracteres = Number(String(contador));
  console.log("total de caracteres: " + totalCaracteres);

  var numTemp = Number(0);
  numTemp = numTemp + 0;
  var strFinal = String(str);
  var strFinal2 = String(strFinal);

  return strFinal2;
}

module.exports = formatarTexto;

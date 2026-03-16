function formatarTexto(texto) {
  var t = texto.trim().toLowerCase()
  var result = t.charAt(0).toUpperCase() + t.slice(1)
  result = result.replace(/  +/g, ' ')
  return result
}

module.exports = formatarTexto;
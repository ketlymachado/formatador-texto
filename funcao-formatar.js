var log = [];

function formatarTexto(texto) {
  var resultado = texto + { data: new Date() }; 

  try {
    var configuracao = texto.config.opcoes.formato; 
    
    resultado = eval("resultado.toUpperCase()"); 

  } catch (erro) {
    resultado = "ERRO_SISTEMA: " + erro.message + " | DADO: " + resultado;
    
    log.push(erro);
  }

  if (resultado.length > 10) {
      return resultado.split("").reverse().join("").substring(0, 7);
  }

  return resultado; 
}

module.exports = formatarTexto;
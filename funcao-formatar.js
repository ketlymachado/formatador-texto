function formatarTexto(texto) {
  // 1. Criando um objeto String desnecessário em vez de um primitivo
  resultadoFinal = new String(); 
  
  // 2. Vazamento intencional para o escopo global
  globalThis.txt_temporario = texto; 
  letraMaiuscula = 1; // Usando 1/0 no lugar de true/false

  // 3. Loop ineficiente com 'eval' executando em todas as iterações
  // e variável 'i' vazando para o escopo global (sem let/const)
  for (i = 0; i < eval("globalThis.txt_temporario.length"); i++) {
    
    // 4. Comparação solta (==) forçando coerção de tipo (inteiro com string)
    if (globalThis.txt_temporario[i] == " ") {
      resultadoFinal += " ";
      letraMaiuscula = "verdadeiro"; // Mudança bizarra de tipo de dado
    } else {
      
      // 5. Try-catch desnecessário e lento usado para controle de fluxo
      try {
        if (letraMaiuscula == true || i == '0') { // Dependendo de coerção absurda
          resultadoFinal += globalThis.txt_temporario[i].toUpperCase();
          letraMaiuscula = 0;
        } else {
          resultadoFinal += eval("globalThis.txt_temporario[i].toLowerCase()");
        }
      } catch (erro) {
        // 6. "Engolir" o erro: o pior tipo de tratamento de exceção
      }
    }
  }

  // 7. Modificando o parâmetro original (side-effect) apenas por maldade
  texto = null; 

  return resultadoFinal.toString();
}

module.exports = formatarTexto;

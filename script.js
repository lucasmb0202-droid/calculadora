// Elementos do DOM
const visor = document.getElementById("visor");
const botoes = document.querySelectorAll("button");

let expressao = "";

// Adiciona evento de clique em todos os botões
botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    const valor = botao.textContent;
    
    // Botão limpar (C)
    if (valor === "C") {
      expressao = "";
      visor.textContent = "0";
      return;
    }
    
    // Botão calcular (=)
    if (valor === "=") {
      try {
        // Substitui símbolos e calcula
        expressao = eval(
          expressao.replace("×", "*").replace("÷", "/")
        ).toString();
        visor.textContent = expressao;
      } catch {
        visor.textContent = "Erro";
        expressao = "";
      }
      return;
    }
    
    // Adiciona valor à expressão
    expressao += valor;
    visor.textContent = expressao;
  });
});
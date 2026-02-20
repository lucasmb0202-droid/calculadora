const visor = document.getElementById("visor");

const botoes = document.querySelectorAll("button");

let expressao = "";


botoes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const valor = botao.textContent;

        if (valor === "C") {

            expressao = "";
            visor.textContent = "0";
            return;

        }

        if (valor === "=") {

            try {

                expressao = eval(
                    expressao
                    .replace("×", "*")
                    .replace("÷", "/")
                ).toString();

                visor.textContent = expressao;

            } catch {

                visor.textContent = "Erro";
                expressao = "";

            }

            return;
        }

        expressao += valor;

        visor.textContent = expressao;

    });

});

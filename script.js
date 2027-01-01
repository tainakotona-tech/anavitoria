
const envelope = document.getElementById("envelope");
const instrucao = document.getElementById("instrucao");

const proximaCarta = document.getElementById("proximaCarta");

// ABRIR E FECHAR ENVELOPE

envelope.addEventListener("click", () => {

    if (envelope.classList.contains("aberto")) {
        envelope.classList.remove("aberto");
        envelope.classList.remove("mostrar-segunda");

        instrucao.textContent =
            "Clique no envelope para abrir 💌";

    } else {

        envelope.classList.add("aberto");

        instrucao.textContent =
            "Uma cartinha feita para você ♡";

        criarCoracoes();

    }

});

// MOSTRAR SEGUNDA CARTA

proximaCarta.addEventListener("click", (event) => {

    event.stopPropagation();

    envelope.classList.add("mostrar-segunda");

    instrucao.textContent =
        "Ainda tem muito carinho por aqui... 💗";

    criarCoracoes();

});

function criarCoracoes() {

    for (let i = 0; i < 20; i++) {

        const coracao = document.createElement("span");

        coracao.classList.add("coracao");
        coracao.textContent = "♥";

        coracao.style.left =
            Math.random() * 100 + "vw";

        coracao.style.animationDelay =
            Math.random() * 2 + "s";

        document.body.appendChild(coracao);

        setTimeout(() => {
            coracao.remove();
        }, 7000);

    }

}

const terceiraCarta = document.getElementById("terceiraCarta");

terceiraCarta.addEventListener("click", (event) => {

    event.stopPropagation();

    envelope.classList.add("mostrar-terceira");

    instrucao.textContent =
        "Uma playlist feita com carinho para você 🎧";

    criarCoracoes();

});

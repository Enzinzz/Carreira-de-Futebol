const botoes = document.querySelectorAll(".btn-proximo");

botoes.forEach(botao => {
    botao.addEventListener("click", function () {
        
        const proximoPasso = this.getAttribute("data-proximo");
        const passoAtual = document.querySelector(".passo.ativo");
        const passoSeguinte = document.getElementById(`passo-${proximoPasso}`);

        if (passoAtual) passoAtual.classList.remove("ativo");
        if (passoSeguinte) passoSeguinte.classList.add("ativo");

    });
});


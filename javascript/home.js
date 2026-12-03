const cartoes = document.querySelectorAll(".opcao[data-modal]");
const janelas = document.querySelectorAll(".modal");

cartoes.forEach(function (cartao) {
    cartao.addEventListener("click", function () {
        const janela = document.getElementById(cartao.dataset.modal);
        janela.showModal();
        document.body.classList.add("modal-aberto");
    });
});

janelas.forEach(function (janela) {
    janela.querySelector(".modal-fechar").addEventListener("click", function () {
        janela.close()
    })

    janela.addEventListener("click", function (evento) {
        if (evento.target === janela) janela.close();
    });
    
     janela.addEventListener("close", function () {
        document.body.classList.remove("modal-aberto");
    });
})



/* =====================================================
   SELECIONAR CARTÕES E MODAIS
===================================================== */

const cartoes = document.querySelectorAll(".opcao[data-modal]");
const janelas = document.querySelectorAll(".modal");


/* =====================================================
   ABRIR MODAIS
===================================================== */

cartoes.forEach(function (cartao) {

    cartao.addEventListener("click", function () {

        const janela = document.getElementById(cartao.dataset.modal);

        if (janela) {
            janela.showModal();

            document.body.classList.add("modal-aberto");
        }

    });

});


/* =====================================================
   FECHAR MODAIS
===================================================== */

janelas.forEach(function (janela) {

    const botaoFechar = janela.querySelector(".modal-fechar");

    if (botaoFechar) {

        botaoFechar.addEventListener("click", function () {
            janela.close();
        });

    }

    janela.addEventListener("click", function (evento) {

        if (evento.target === janela) {
            janela.close();
        }

    });

    janela.addEventListener("close", function () {

        document.body.classList.remove("modal-aberto");

    });

});

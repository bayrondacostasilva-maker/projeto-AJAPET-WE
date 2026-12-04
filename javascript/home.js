const cartoes = document.querySelectorAll(".opcao[data-modal]"); //Pega todos as classses .opcoe com a atributo modal
const janelas = document.querySelectorAll(".modal"); //Pega todos os atributos com a classe modal 

cartoes.forEach(function (cartao) {
    cartao.addEventListener("click", function () {
        const janela = document.getElementById(cartao.dataset.modal);
        janela.showModal(); //Abri a janela correspondende ao cortão. 
        document.body.classList.add("modal-aberto"); // Aplicar a classe modal-aberto para adicionar os elementos de css 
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


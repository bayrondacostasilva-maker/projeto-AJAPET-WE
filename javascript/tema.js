
const botaoTema = document.querySelector("#bnt-tema");
const pagina = document.body;

if (botaoTema) {

    const icone = botaoTema.querySelector("i");

    if (localStorage.getItem("tema") === "claro") {
        pagina.classList.add("tema-claro");
    }

    function atualizarIcone() {

        if (pagina.classList.contains("tema-claro")) {
            icone.classList.replace("fa-sun", "fa-moon");
            botaoTema.setAttribute("aria-label", "Ativar tema escuro");
        } else {
            icone.classList.replace("fa-moon", "fa-sun");
            botaoTema.setAttribute("aria-label", "Ativar tema claro");
        }
    }

    atualizarIcone();

    botaoTema.addEventListener("click", function () {

        pagina.classList.toggle("tema-claro");

        if (pagina.classList.contains("tema-claro")) {
            localStorage.setItem("tema", "claro");
        } else {
            localStorage.setItem("tema", "escuro");
        }

        atualizarIcone();
    });
}


/* =====================================================
   ROLAGEM SUAVE COM A RODINHA DO MOUSE
===================================================== */

let posicaoDesejada = window.scrollY;
let animacaoAtiva = false;

window.addEventListener("wheel", function(evento) {

    if (document.body.classList.contains("modal-aberto")) return;

    evento.preventDefault();

    posicaoDesejada += evento.deltaY;

    const limite = document.documentElement.scrollHeight - window.innerHeight;

    posicaoDesejada = Math.max(0, Math.min(posicaoDesejada, limite));

    if (!animacaoAtiva) {
        animacaoAtiva = true;
        animarRolagem();
    }

}, { passive: false });


function animarRolagem() {

    const posicaoAtual = window.scrollY;
    const diferenca = posicaoDesejada - posicaoAtual;

    window.scrollTo(0, posicaoAtual + diferenca * 0.12);

    if (Math.abs(diferenca) > 0.5) {
        requestAnimationFrame(animarRolagem);
    } else {
        window.scrollTo(0, posicaoDesejada);
        animacaoAtiva = false;
    }
}

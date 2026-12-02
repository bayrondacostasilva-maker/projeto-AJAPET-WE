const botaoMenu = document.querySelector("#menu-hb");
const listaMenu = document.querySelector("#menu-links");
const iconeMenu = botaoMenu.querySelector("i");

function fecharMenu() {
    listaMenu.classList.remove("aberto");
    iconeMenu.classList.replace("fa-xmark", "fa-bars");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.setAttribute("aria-label", "Abrir menu");
}

botaoMenu.addEventListener("click", function () {
    const aberto = listaMenu.classList.toggle("aberto");

    if (aberto) {
        iconeMenu.classList.replace("fa-bars", "fa-xmark");
    } else {
        iconeMenu.classList.replace("fa-xmark", "fa-bars");
    }

    botaoMenu.setAttribute("aria-expanded", aberto);
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

listaMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", fecharMenu);
});

window.addEventListener("resize", function () {
    if (window.innerWidth > 640) fecharMenu();
});

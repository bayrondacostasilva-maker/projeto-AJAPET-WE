
const botaoTema = document.querySelector("#bnt-tema");
const pagina = document.body;
const icone = botaoTema.querySelector("i");


if (localStorage.getItem("tema") === "claro") {
    pagina.classList.add("tema-claro")
}

if (pagina.classList.contains("tema-claro")) {

    icone.classList.replace("fa-sun", "fa-moon");
    botaoTema.setAttribute("aria-label", "Ativar tema escuro");

} else {
    icone.classList.replace("fa-moon", "fa-sun");
    botaoTema.setAttribute("aria-label", "Ativar tema claro");
}

botaoTema.addEventListener("click", function () {

    pagina.classList.toggle("tema-claro");

    if (pagina.classList.contains("tema-claro")) {

        localStorage.setItem("tema", "claro");

        icone.classList.replace("fa-sun", "fa-moon");
        botaoTema.setAttribute("aria-label", "Ativar tema escuro");
    } else {
        localStorage.setItem("tema", "escuro");

        icone.classList.replace("fa-moon", "fa-sun");
        botaoTema.setAttribute("aria-label", "Ativar tema claro");
    }
});

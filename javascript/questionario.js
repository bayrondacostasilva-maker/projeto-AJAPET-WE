// =====================================================
// AJ.APET — Questionário
// 1) Cabeçalho: menu hambúrguer e botão de tema
// 2) Formulário: validação e envio
// =====================================================


// =====================================================
// 1) CABEÇALHO
// =====================================================

const menuLinks = document.getElementById("menu-links");
const botaoMenu = document.getElementById("menu-hb");
const botaoTema = document.getElementById("bnt-tema");

const CLASSE_MENU_ABERTO = "menu-aberto";
const CLASSE_TEMA_CLARO = "tema-claro";
const CHAVE_TEMA = "tema";
const LARGURA_DESKTOP = 640; // mesmo ponto do "sm" do Tailwind

// ---------- Menu hambúrguer ----------

function definirMenu(aberto) {
    menuLinks.classList.toggle(CLASSE_MENU_ABERTO, aberto);
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");

    const icone = botaoMenu.querySelector("i");
    icone.classList.toggle("fa-bars", !aberto);
    icone.classList.toggle("fa-xmark", aberto);
}

if (menuLinks && botaoMenu) {
    botaoMenu.addEventListener("click", () => {
        definirMenu(!menuLinks.classList.contains(CLASSE_MENU_ABERTO));
    });

    // Fecha o menu ao clicar em um link
    menuLinks.addEventListener("click", (evento) => {
        if (evento.target.closest("a")) definirMenu(false);
    });

    // Fecha o menu com a tecla Esc
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") definirMenu(false);
    });

    // Se a tela voltar a ser grande, fecha o menu
    window.addEventListener("resize", () => {
        if (window.innerWidth >= LARGURA_DESKTOP) definirMenu(false);
    });
}

// ---------- Botão de tema (claro / escuro) ----------

function lerTemaSalvo() {
    try {
        return localStorage.getItem(CHAVE_TEMA) === "claro";
    } catch (erro) {
        return false; // sem acesso ao armazenamento: usa o tema escuro
    }
}

function salvarTema(claro) {
    try {
        localStorage.setItem(CHAVE_TEMA, claro ? "claro" : "escuro");
    } catch (erro) {
        // ignora: o tema só não será lembrado na próxima visita
    }
}

function aplicarTema(claro) {
    document.body.classList.toggle(CLASSE_TEMA_CLARO, claro);

    // No tema escuro mostra o sol (vai para o claro); no claro mostra a lua
    const icone = botaoTema.querySelector("i");
    icone.classList.toggle("fa-sun", !claro);
    icone.classList.toggle("fa-moon", claro);

    botaoTema.setAttribute(
        "aria-label",
        claro ? "Ativar modo escuro" : "Ativar modo claro"
    );
}

if (botaoTema) {
    aplicarTema(lerTemaSalvo());

    botaoTema.addEventListener("click", () => {
        const claro = !document.body.classList.contains(CLASSE_TEMA_CLARO);
        aplicarTema(claro);
        salvarTema(claro);
    });
}


// =====================================================
// 2) FORMULÁRIO
// =====================================================
const form = document.getElementById("form-questionario");
const resultado = document.getElementById("resultado-questionario");
const botaoEnviar = form.querySelector('button[type="submit"]');

// Desliga a validação nativa do navegador (atributo "required"),
// para que a validação e as mensagens sejam as nossas.
form.noValidate = true;

// Campos obrigatórios (o campo "observações" é opcional)
const campos = [
    { chave: "nome-tutor", rotulo: "Seu nome", tipo: "texto" },
    { chave: "tipo-animal", rotulo: "Tipo de animal", tipo: "select" },
    { chave: "nome-pet", rotulo: "Nome do pet", tipo: "texto" },
    { chave: "idade-pet", rotulo: "Idade do pet (anos)", tipo: "numero" },
    { chave: "porte", rotulo: "Porte", tipo: "select" },
    { chave: "vacinado", rotulo: "Está com a vacinação em dia?", tipo: "radio" },
    { chave: "castrado", rotulo: "Já é castrado(a)?", tipo: "radio" },
    { chave: "alimentacao", rotulo: "Como é a alimentação atual?", tipo: "select" }
];

// Caixa que mostra os avisos de erro (criada uma vez e reaproveitada)
const caixaErros = document.createElement("div");
caixaErros.id = "erros-questionario";
caixaErros.setAttribute("role", "alert");
caixaErros.hidden = true;
caixaErros.style.cssText = `
    margin-top: 20px;
    padding: 16px 20px;
    border-radius: 10px;
    background: rgba(185, 28, 28, 0.15);
    border: 1px solid var(--color-red);
    border-left: 5px solid var(--color-red);
    color: inherit;
    line-height: 1.6;
`;
form.insertBefore(caixaErros, botaoEnviar);

// Retorna o elemento que representa o campo na tela
// (para radios, o fieldset que envolve as opções)
function pegarElemento(campo) {
    if (campo.tipo === "radio") {
        const primeiroRadio = form.querySelector(`input[name="${campo.chave}"]`);
        return primeiroRadio.closest("fieldset");
    }
    return document.getElementById(campo.chave);
}

// Diz se o campo está inválido (vazio ou com valor incorreto)
function campoInvalido(campo) {
    if (campo.tipo === "radio") {
        return !form.querySelector(`input[name="${campo.chave}"]:checked`);
    }

    const valor = document.getElementById(campo.chave).value.trim();

    if (campo.tipo === "numero") {
        return valor === "" || Number(valor) < 0;
    }
    return valor === "";
}

function marcarErro(elemento) {
    elemento.style.borderColor = "var(--color-red)";
    elemento.style.boxShadow = "0 0 0 3px rgba(185, 28, 28, 0.35)";
}

function limparErro(elemento) {
    elemento.style.borderColor = "";
    elemento.style.boxShadow = "";
}

function mostrarErros(camposComErro) {
    caixaErros.innerHTML = "";

    const titulo = document.createElement("strong");
    titulo.textContent =
        camposComErro.length === 1
            ? "Falta preencher 1 campo:"
            : `Faltam ${camposComErro.length} campos para preencher:`;

    const lista = document.createElement("ul");
    lista.style.cssText = "margin-top: 8px; padding-left: 20px; list-style: disc;";

    for (const campo of camposComErro) {
        const item = document.createElement("li");
        item.dataset.chave = campo.chave;
        item.textContent = campo.rotulo;
        lista.append(item);
    }

    caixaErros.append(titulo, lista);
    caixaErros.hidden = false;
}

// Quando o usuário corrige um campo, o aviso dele some
function aoCorrigirCampo(evento) {
    const nome = evento.target.name;
    const campo = campos.find((c) => c.chave === nome);
    if (!campo || campoInvalido(campo)) return;

    limparErro(pegarElemento(campo));

    const item = caixaErros.querySelector(`li[data-chave="${campo.chave}"]`);
    if (item) item.remove();

    if (!caixaErros.querySelector("li")) {
        caixaErros.hidden = true;
    }
}

form.addEventListener("input", aoCorrigirCampo);
form.addEventListener("change", aoCorrigirCampo);

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    // Limpa os destaques e mensagens anteriores
    resultado.hidden = true;
    campos.forEach((campo) => limparErro(pegarElemento(campo)));

    // Descobre quais campos estão com problema
    const camposComErro = campos.filter(campoInvalido);

    if (camposComErro.length > 0) {
        camposComErro.forEach((campo) => marcarErro(pegarElemento(campo)));
        mostrarErros(camposComErro);

        // Leva o usuário até o primeiro campo com problema
        const primeiro = pegarElemento(camposComErro[0]);
        primeiro.scrollIntoView({ behavior: "smooth", block: "center" });
        const focavel =
            camposComErro[0].tipo === "radio"
                ? primeiro.querySelector("input")
                : primeiro;
        focavel.focus({ preventScroll: true });
        return; // não envia
    }

    // Tudo preenchido: "envia" o formulário
    caixaErros.hidden = true;

    const nomeTutor = document.getElementById("nome-tutor").value.trim();
    const nomePet = document.getElementById("nome-pet").value.trim();

    resultado.innerHTML = "";
    const titulo = document.createElement("h3");
    titulo.textContent = "Questionário enviado com sucesso!";
    const mensagem = document.createElement("p");
    mensagem.textContent =
        `Obrigado, ${nomeTutor}! Recebemos as informações de ${nomePet} ` +
        "e vamos preparar orientações de cuidado para ele(a).";
    resultado.append(titulo, mensagem);
    resultado.hidden = false;
    resultado.scrollIntoView({ behavior: "smooth", block: "center" });

    form.reset();
});
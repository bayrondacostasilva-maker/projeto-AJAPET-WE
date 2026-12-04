
const botoesDev = document.querySelectorAll(".dev-button");
const devInfo = document.getElementById("devInfo");
const closeInfo = document.getElementById("closeInfo");

const devRole = document.getElementById("devRole");
const devName = document.getElementById("devName");
const devSubtitle = document.getElementById("devSubtitle");
const devDescription = document.getElementById("devDescription");
const devContact = document.getElementById("devContact");

const desenvolvedores = {
    bayron: {
        role: "IDEALIZADOR DO PROJETO",
        name: "Bayron da Costa Silva",
        subtitle: "Idealizador e integrante da equipe de desenvolvimento do AJ.APET.",
        description: "Sou estudante da área de tecnologia e idealizador do AJ.APET. A ideia inicial do projeto partiu de mim, com o propósito de incentivar a adoção responsável de animais e compartilhar informações sobre seus cuidados. Sua construção é resultado do trabalho em equipe, com a colaboração de todos os envolvidos no desenvolvimento da plataforma.",
        email: "bayrondacostasilva@gmail.com",
        github: "Bayron C. Silva",
        username: "bayrondacostasilva-maker",
        link: "https://github.com/bayrondacostasilva-maker"
    },

    denys: {
        role: "INTEGRANTE DA EQUIPE",
        name: "Denys Celso Leal Reis",
        subtitle: "Integrante da equipe de desenvolvimento do AJ.APET.",
        description: "Sou estudante da área de tecnologia e faço parte da equipe de desenvolvimento do AJ.APET. Contribuo para a construção da plataforma, que tem como objetivo incentivar a adoção responsável de animais e compartilhar informações sobre seus cuidados. O projeto é resultado do trabalho em equipe, com a colaboração de todos os envolvidos no desenvolvimento.",
        email: "denyr@acad.ifma.edu.br",
        github: "Denys Celso Leal Reis",
        username: "denysr-pixel",
        link: "https://github.com/denysr-pixel"
    },


    daniel: {
        role: "DESENVOLVEDOR DO QUESTIONÁRIO",
        name: "Daniel Felipe Lacerda Pereira",
        subtitle: "Responsável pelo desenvolvimento da página de Questionário do AJ.APET.",
        description: "Sou estudante da área de tecnologia e integrante da equipe de desenvolvimento do AJ.APET. Fiquei responsável pela criação da página de Questionário, desenvolvendo sua estrutura em HTML, a estilização em CSS, incluindo os temas claro e escuro e a responsividade para diferentes dispositivos, além das funcionalidades em JavaScript, como a validação do formulário, o controle do menu hambúrguer e o botão de alternância de tema.",
        email: "danielfelipelacerda09@gmail.com",
        github: "Daniel Felipe Lacerda Pereira",
        username: "danielfelipelacerda09-hue",
        link: "https://github.com/danielfelipelacerda09-hue"
    }
};

botoesDev.forEach(botao => {
    botao.addEventListener("click", () => {

        botao.classList.remove("clicked");
        void botao.offsetWidth;
        botao.classList.add("clicked");

        const jaSelecionado = botao.classList.contains("selecionado");

        botoesDev.forEach(b => {
            b.classList.remove("selecionado");
        });

        if (jaSelecionado) {
            devInfo.hidden = true;
            devInfo.classList.remove("ativo");
            return;
        }

        const dev = desenvolvedores[botao.dataset.dev];

        if (!dev) {
            devInfo.hidden = true;
            devInfo.classList.remove("ativo");
            return;
        }

        devRole.textContent = dev.role;
        devName.textContent = dev.name;
        devSubtitle.textContent = dev.subtitle;
        devDescription.textContent = dev.description;

        devContact.innerHTML = `
                    <p>
                        📩 <strong>E-mail:</strong>
                        <a href="mailto:${dev.email}" class="break-all">${dev.email}</a>
                    </p>

                    <p>
                        🐙 <strong>GitHub:</strong> ${dev.github}
                    </p>

                    <p>
                        🔗 <strong>Usuário:</strong>
                        <a href="${dev.link}" target="_blank" rel="noopener noreferrer" class="break-all">
                            ${dev.username}
                        </a>
                    </p>
                `;

        devInfo.hidden = false;
        devInfo.classList.remove("ativo");

        void devInfo.offsetWidth;

        devInfo.classList.add("ativo");
        botao.classList.add("selecionado");

        devInfo.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });
});

closeInfo.addEventListener("click", () => {
    devInfo.hidden = true;
    devInfo.classList.remove("ativo");

    botoesDev.forEach(botao => {
        botao.classList.remove("selecionado");
    });
});
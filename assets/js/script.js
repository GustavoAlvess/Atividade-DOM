// Seleciona os elementos
const botao = document.getElementById("botao");
const header = document.querySelector("header");
const main = document.querySelector("main");
const footer = document.querySelector("footer");
const sobreMim = document.getElementById("sobre-mim");
const meusHobbies = document.getElementById("meus-hobbies");
const contato = document.getElementById("contato");

// Adiciona o evento de clique
botao.addEventListener("click", () => {
    // Verifica se o modo atual é claro
    if (main.classList.contains("claro")) {
        // Troca para o modo escuro
        header.classList.replace("claro", "escuro");
        main.classList.replace("claro", "escuro");
        footer.classList.replace("claro", "escuro");
        sobreMim.classList.replace("claro", "escuro");
        meusHobbies.classList.replace("claro", "escuro");
        contato.classList.replace("claro", "escuro");
        botao.textContent = "Ativar modo claro ☀️";
    } else {
        // Troca para o modo claro
        header.classList.replace("escuro", "claro");
        main.classList.replace("escuro", "claro");
        footer.classList.replace("escuro", "claro");
        sobreMim.classList.replace("escuro", "claro");
        meusHobbies.classList.replace("escuro", "claro");
        contato.classList.replace("escuro", "claro");
        botao.textContent = "Ativar modo escuro 🌙";
    }
});
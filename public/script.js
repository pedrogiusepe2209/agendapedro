const botaoParticular = document.getElementById("btnParticular");
const botaoTrabalho = document.getElementById("btnTrabalho");

if (botaoParticular) {
    botaoParticular.addEventListener("click", () => {
        window.location.href = "/html/particular.html";
    });
}

if (botaoTrabalho) {
    botaoTrabalho.addEventListener("click", () => {
        window.location.href = "/html/trabalho.html";
    });
}
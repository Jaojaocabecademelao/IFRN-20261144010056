
let cliques = 0;
let autorizado = false;

function mostrarTerminal() {
    cliques++;

    // O terminal aparece depois de alguns cliques no botão.
    if (cliques >= 5) {
        document.getElementById("terminal").style.display = "block";
    }
}

function executarComando(event) {
    event.preventDefault();

    let campo = document.getElementById("comando");
    let comando = campo.value.toLowerCase().trim();
    let resposta = document.getElementById("resposta");
    let arquivos = document.getElementById("arquivos");

    campo.value = "";

    if (comando === "help") {
        resposta.textContent = "Comandos: HELP, STATUS, AUTH, ARCHIVE";
    }
    else if (comando === "status") {
        resposta.textContent = "Sistema funcionando. Acesso aos arquivos restrito.";
    }
    else if (comando === "auth") {
        resposta.textContent = "Digite a referência do sexto ensaio como código: 17101989";
    }
    else if (comando === "17101989") {
        autorizado = true;
        resposta.textContent = "Acesso autorizado. Diretório de arquivos liberado.";
    }
    else if (comando === "archive") {
        if (autorizado) {
            arquivos.innerHTML =
                '<p>ARQUIVOS ENCONTRADOS:</p>' +
                '<p><a href="paginas/niveis/nivel_0.html">Level 0</a></p>' +
                '<p><a href="paginas/niveis/nivel_37.2.html">Level 37.2</a></p>' +
                '<p><a href="paginas/niveis/nivel_94.html">Level 94</a></p>' +
                '<p><a href="paginas/niveis/nivel_232.html">Level 232</a></p>';
            resposta.textContent = "Arquivos encontrados.";
        } else {
            resposta.textContent = "Acesso negado. Faça a autenticação primeiro.";
        }
    }
    else {
        resposta.textContent = "Comando não encontrado. Digite HELP.";
    }
}

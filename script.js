// Configurações iniciais
let numeroSecreto;
let tentativasRestantes;
const maxTentativas = 10;

// Seleção de elementos
const inputPalpite = document.getElementById('palpite');
const btnChutar = document.getElementById('btnChutar');
const btnReiniciar = document.getElementById('btnReiniciar');
const displayMensagem = document.getElementById('mensagem');
const displayContador = document.getElementById('contador');

function inicializarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativasRestantes = maxTentativas;
    
    displayContador.textContent = tentativasRestantes;
    displayMensagem.textContent = "Boa sorte!";
    displayMensagem.style.color = "#2d3436";
    inputPalpite.value = "";
    inputPalpite.disabled = false;
    btnChutar.disabled = false;
    btnReiniciar.style.display = "none";
}

function verificarPalpite() {
    const palpite = parseInt(inputPalpite.value);

    // Validação
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        displayMensagem.textContent = "⚠️ Digite um número válido entre 1 e 100.";
        displayMensagem.style.color = "#d63031";
        return;
    }

    tentativasRestantes--;
    displayContador.textContent = tentativasRestantes;

    if (palpite === numeroSecreto) {
        finalizarJogo(`🎉 Parabéns! Você acertou! O número era ${numeroSecreto}.`, "#00b894");
    } else if (tentativasRestantes === 0) {
        finalizarJogo(`❌ Você perdeu! O número secreto era ${numeroSecreto}.`, "#d63031");
    } else {
        const dica = palpite < numeroSecreto ? "maior" : "menor";
        displayMensagem.textContent = `O número secreto é ${dica}!`;
        displayMensagem.style.color = "#0984e3";
    }

    inputPalpite.value = "";
    inputPalpite.focus();
}

function finalizarJogo(msg, cor) {
    displayMensagem.textContent = msg;
    displayMensagem.style.color = cor;
    inputPalpite.disabled = true;
    btnChutar.disabled = true;
    btnReiniciar.style.display = "inline-block";
}

// Eventos
btnChutar.addEventListener('click', verificarPalpite);
btnReiniciar.addEventListener('click', inicializarJogo);

// Permitir chutar ao apertar "Enter"
inputPalpite.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') verificarPalpite();
});

// Inicia o jogo pela primeira vez
inicializarJogo();
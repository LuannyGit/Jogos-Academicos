const jogador = localStorage.getItem('usuarioLogado');
if (!jogador) {
    window.location.replace('index.html');
}

const tela = {
    nomeJogador: document.getElementById('nome-jogador'),
    nivel: document.getElementById('nivel'),
    relogio: document.getElementById('relogio'),
    pares: document.getElementById('pares'),
    tentativas: document.getElementById('tentativas'),
    btnPlay: document.getElementById('btn-play'),
    textoPlay: document.getElementById('texto-play'),
    btnPause: document.getElementById('btn-pause'),
    btnStop: document.getElementById('btn-stop'),
    btnSair: document.getElementById('btn-sair'),
    tabuleiro: document.getElementById('tabuleiro'),
    pausa: document.getElementById('pausa'),
    modal: document.getElementById('modal'),
    modalImg: document.getElementById('modal-img'),
    modalTitulo: document.getElementById('modal-titulo'),
    modalTexto: document.getElementById('modal-texto'),
    btnPular: document.getElementById('btn-pular')
};

let estado = 'parado';
let nivelAtual = tela.nivel.value;
let totalPares = 0;
let acertos = 0;
let tentativas = 0;
let tempoRestante = 0;

let primeira = null;     
let bloqueado = false;   

let intervaloJogo = null;  
let timeoutCarta = null;   
let timeoutModal = null;   

function embaralhar(lista) {
    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lista[i], lista[j]] = [lista[j], lista[i]];
    }
    return lista;
}

function formatarTempo(segundos) {
    const m = String(Math.floor(segundos / 60)).padStart(2, '0');
    const s = String(segundos % 60).padStart(2, '0');
    return `${m}:${s}`;
}

function limparTemporizadores() {
    clearInterval(intervaloJogo);
    clearTimeout(timeoutCarta);
    clearTimeout(timeoutModal);
}

function atualizarRelogio() {
    tela.relogio.textContent = formatarTempo(tempoRestante);
    const acabando = (estado === 'jogando' || estado === 'pausado' || estado === 'curiosidade')
        && tempoRestante <= 10;
    tela.relogio.classList.toggle('pouco-tempo', acabando);
}

function atualizarPlacar() {
    tela.pares.textContent = `${acertos}/${totalPares}`;
    tela.tentativas.textContent = tentativas;
}

function atualizarBotoes() {
    const parado = estado === 'parado' || estado === 'fim';
    const emJogo = estado === 'jogando';
    const pausado = estado === 'pausado';

    tela.btnPlay.disabled = estado === 'curiosidade';
    tela.btnPause.disabled = !emJogo;
    tela.btnStop.disabled = parado;
    tela.nivel.disabled = !parado;   // só troca de nível com o jogo parado

    tela.textoPlay.textContent = pausado ? 'Continuar' : emJogo ? 'Recomeçar' : 'Jogar';
}

function mostrarVazio() {
    tela.tabuleiro.className = 'tabuleiro vazio';
    tela.tabuleiro.innerHTML = '<p class="vazio-texto">Escolha o nível e clique em Jogar.</p>';
}

function prepararNivel() {
    nivelAtual = tela.nivel.value;
    totalPares = Math.min(NIVEIS[nivelAtual].pares, CARTAS.length);
    tempoRestante = NIVEIS[nivelAtual].tempo;
    acertos = 0;
    tentativas = 0;
    atualizarRelogio();
    atualizarPlacar();
}

function criarTabuleiro() {
    const { colunas } = NIVEIS[nivelAtual];
    const escolhidas = embaralhar([...CARTAS]).slice(0, totalPares);
    const baralho = embaralhar([...escolhidas, ...escolhidas]);
    const linhas = Math.ceil(baralho.length / colunas);

    tela.tabuleiro.className = 'tabuleiro';
    tela.tabuleiro.style.setProperty('--colunas', colunas);
    tela.tabuleiro.style.setProperty('--linhas', linhas);
    tela.tabuleiro.innerHTML = '';

    baralho.forEach((dados) => {
        const carta = document.createElement('button');
        carta.type = 'button';
        carta.className = 'carta';
        carta.dataset.id = dados.id;
        carta.setAttribute('aria-label', 'Carta virada para baixo');
        carta.innerHTML = `
        <span class="carta-interna">
        <span class="face costas"></span>
<span class="face frente"><img src="${dados.img}" alt="" style="object-position: ${dados.foco || 'center'}"></span>      </span>`;
        carta.addEventListener('click', () => virarCarta(carta));
        tela.tabuleiro.appendChild(carta);
    });
}

function iniciar() {
    limparTemporizadores();
    tela.modal.hidden = true;
    tela.pausa.hidden = true;
    prepararNivel();
    criarTabuleiro();
    primeira = null;
    bloqueado = false;
    estado = 'jogando';
    iniciarRelogio();
    atualizarBotoes();
}

function pausar() {
    if (estado !== 'jogando' || bloqueado) return;
    estado = 'pausado';
    clearInterval(intervaloJogo);
    tela.pausa.hidden = false;   
    atualizarBotoes();
}

function retomar() {
    estado = 'jogando';
    tela.pausa.hidden = true;
    iniciarRelogio();
    atualizarBotoes();
}

function parar() {
    limparTemporizadores();
    pararAchouPar();
    tela.modal.hidden = true;
    tela.pausa.hidden = true;
    estado = 'parado';
    primeira = null;
    bloqueado = false;
    prepararNivel();
    mostrarVazio();
    atualizarBotoes();
}

function sair() {
    limparTemporizadores();
    localStorage.removeItem('usuarioLogado');
    window.location.href = 'index.html';
}

// ---------- Relógio (regressivo) ----------
function iniciarRelogio() {
    clearInterval(intervaloJogo);
    intervaloJogo = setInterval(() => {
        tempoRestante--;
        atualizarRelogio();
        if (tempoRestante <= 0) derrota();
    }, 1000);
}

// ---------- Jogada ----------
function definirVirada(carta, virada, titulo) {
    carta.classList.toggle('virada', virada);
    carta.setAttribute('aria-label', virada ? titulo : 'Carta virada para baixo');
}

function tituloDaCarta(id) {
    return CARTAS.find((c) => c.id === id).titulo;
}

function virarCarta(carta) {
    if (estado !== 'jogando' || bloqueado) return;
    if (carta.classList.contains('virada')) return;   

    tocarVirandoCard();
    definirVirada(carta, true, tituloDaCarta(carta.dataset.id));

    if (!primeira) {
        primeira = carta;
        return;
    }

    const segunda = carta;
    const anterior = primeira;
    primeira = null;
    bloqueado = true;
    tentativas++;

    if (anterior.dataset.id === segunda.dataset.id) {
        acertos++;
        anterior.classList.add('par');
        segunda.classList.add('par');
        const dados = CARTAS.find((c) => c.id === segunda.dataset.id);
        timeoutCarta = setTimeout(() => abrirCuriosidade(dados), 700);
    } else {
        timeoutCarta = setTimeout(() => {
            definirVirada(anterior, false);
            definirVirada(segunda, false);
            bloqueado = false;
        }, 900);
    }
    atualizarPlacar();
}

function abrirCuriosidade(dados) {
    estado = 'curiosidade';
    clearInterval(intervaloJogo);         
    atualizarBotoes();
    tocarAchouPar();                      

    tela.modalImg.src = dados.img;
    tela.modalImg.alt = dados.titulo;
    tela.modalImg.style.objectPosition = dados.foco || 'center';
    tela.modalTitulo.textContent = dados.titulo;
    tela.modalTexto.textContent = dados.curiosidade;
    tela.modal.style.setProperty('--duracao', `${DURACAO_CURIOSIDADE}s`);
    tela.modal.hidden = false;
    tela.btnPular.focus();

    timeoutModal = setTimeout(fecharCuriosidade, DURACAO_CURIOSIDADE * 1000);
}

function fecharCuriosidade() {
    if (estado !== 'curiosidade') return;
    clearTimeout(timeoutModal);
    pararAchouPar();                       
    tela.modal.hidden = true;
    bloqueado = false;

    if (acertos === totalPares) {
        vitoria();
        return;
    }
    estado = 'jogando';
    iniciarRelogio();                     
    atualizarBotoes();
}

// ---------- Fim de jogo ----------
function encerrar() {
    limparTemporizadores();
    estado = 'fim';
    atualizarBotoes();
    atualizarRelogio();
}

function vitoria() {
    encerrar();
    tocarVitoria();
    const gasto = NIVEIS[nivelAtual].tempo - tempoRestante;
    mostrarMensagem(
        `Parabéns, ${jogador}!\nVocê achou todos os pares em ${formatarTempo(gasto)}, com ${tentativas} tentativas.`,
        { imagem: 'img/img-decoracao/preenche-gato-feliz.png' });
}

function derrota() {
    encerrar();
    tocarGameOver();
    mostrarMensagem(
        `O tempo acabou, ${jogador}.\nVocê achou ${acertos} de ${totalPares} pares.`
    );
}

tela.btnPlay.addEventListener('click', () => (estado === 'pausado' ? retomar() : iniciar()));
tela.btnPause.addEventListener('click', pausar);
tela.btnStop.addEventListener('click', parar);
tela.btnSair.addEventListener('click', sair);
tela.btnPular.addEventListener('click', fecharCuriosidade);
tela.nivel.addEventListener('change', parar);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharCuriosidade();
});

// ---------- Início ----------
tela.nomeJogador.textContent = jogador;
parar();   
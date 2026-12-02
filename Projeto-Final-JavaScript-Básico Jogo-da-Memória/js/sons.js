const SONS = {
  cliqueBotao: new Audio('sons/Clicando-botao.mp3'),
  teclado: new Audio('sons/Teclado.mp3'),
  usuarioRegistrado: new Audio('sons/Usuario-registrado.mp3'),
  usuarioNaoRegistrado: new Audio('sons/Usuario-nao-registrado.mp3'),
  virandoCard: new Audio('sons/Virando-card (edited with Audjust).mp3'),
  achouPar: new Audio('sons/Achou-um-par-cartao-de-curisidade.mp3'),
  vitoria: new Audio('sons/Vitoria.mp3'),
  gameOver: new Audio('sons/Game-Over.mp3')
};

Object.values(SONS).forEach((audio) => {
  audio.preload = 'auto';
  audio.load();
});

function reproduzirSom(audio) {
  if (!audio) return;
  const instancia = audio.cloneNode(true);
  instancia.play().catch(() => {
  });
}

function tocarCliqueBotao() {
  reproduzirSom(SONS.cliqueBotao);
}

function tocarTeclado() {
  reproduzirSom(SONS.teclado);
}

function tocarUsuarioRegistrado() {
  reproduzirSom(SONS.usuarioRegistrado);
}

function tocarUsuarioNaoRegistrado() {
  reproduzirSom(SONS.usuarioNaoRegistrado);
}

function tocarVirandoCard() {
  reproduzirSom(SONS.virandoCard);
}

function tocarAchouPar() {
  SONS.achouPar.currentTime = 0;
  SONS.achouPar.play().catch(() => {});
}

function pararAchouPar() {
  SONS.achouPar.pause();
  SONS.achouPar.currentTime = 0;
}

function tocarVitoria() {
  reproduzirSom(SONS.vitoria);
}

function tocarGameOver() {
  reproduzirSom(SONS.gameOver);
}

document.addEventListener('click', (e) => {
  if (e.target.closest('.botao, select')) {
    tocarCliqueBotao();
  }
});

document.addEventListener('click', (e) => {
  if (e.target.closest('.botao:not([type="submit"]), select')) {
    tocarCliqueBotao();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.target.matches('input') && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
    tocarTeclado();
  }
});
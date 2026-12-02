// Janela de aviso personalizada (substitui o alert padrão do navegador).
//
// Uso:
//   mostrarMensagem('Texto do aviso');
//   mostrarMensagem('Tudo certo!', { imagem: 'img/decoracao/gato-feliz.png', aoFechar: () => {...} });

function mostrarMensagem(texto, opcoes = {}) {
  const {
    imagem = 'img/img-decoracao/preenche-gato-triste-removebg-preview.png',
    botao = 'Fechar',
    aoFechar = null
  } = opcoes;

  const focoAnterior = document.activeElement;

  const aviso = document.createElement('div');
  aviso.className = 'aviso';
  aviso.setAttribute('role', 'alertdialog');
  aviso.setAttribute('aria-modal', 'true');
  aviso.setAttribute('aria-describedby', 'aviso-texto');

  const caixa = document.createElement('div');
  caixa.className = 'aviso-caixa';

  const conteudo = document.createElement('div');
  conteudo.className = 'aviso-conteudo';

  if (imagem) {
    const img = document.createElement('img');
    img.src = imagem;
    img.alt = '';
    img.onerror = () => img.remove(); // se a imagem não existir, o aviso continua funcionando
    conteudo.appendChild(img);
  }

  const p = document.createElement('p');
  p.id = 'aviso-texto';
  p.className = 'aviso-texto';
  p.textContent = texto; // textContent evita injeção de HTML

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'botao';
  btn.textContent = botao;

  conteudo.appendChild(p);
  caixa.append(conteudo, btn);
  aviso.appendChild(caixa);
  document.body.appendChild(aviso);
  btn.focus();

  function fechar() {
    document.removeEventListener('keydown', aoTeclar);
    aviso.remove();
    if (focoAnterior) focoAnterior.focus();
    if (aoFechar) aoFechar();
  }

  function aoTeclar(e) {
    if (e.key === 'Escape') fechar();
    if (e.key === 'Tab') { e.preventDefault(); btn.focus(); } 
  }

  btn.addEventListener('click', fechar);
  document.addEventListener('keydown', aoTeclar);
}

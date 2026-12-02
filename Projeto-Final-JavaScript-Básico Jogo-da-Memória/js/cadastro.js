const formCadastro = document.getElementById('form-cadastro');

formCadastro.addEventListener('submit', (e) => {
  e.preventDefault();
  tocarCliqueBotao();
  
  const usuario = document.getElementById('usuario').value.trim();
  const senha = document.getElementById('senha').value;
  const confirmar = document.getElementById('confirmar').value;

  if (!usuario || !senha || !confirmar) {
    return mostrarMensagem('Ops!\nPreencha todos os campos.');
  }

  if (senha.length < 4) {
    return mostrarMensagem('Essa senha é curtinha demais.\nUse pelo menos 4 caracteres.');
  }

  if (senha !== confirmar) {
    return mostrarMensagem('As senhas não são iguais.\nDigite novamente.');
  }

  const usuarios = lerUsuarios();
  const jaExiste = usuarios.some(
    (u) => u.usuario.toLowerCase() === usuario.toLowerCase()
  );

  if (jaExiste) {
    return mostrarMensagem('Esse nome de usuário já está em uso.\nEscolha outro.');
  }

  usuarios.push({ usuario, senha });
  salvarUsuarios(usuarios);

  tocarUsuarioRegistrado();
  mostrarMensagem('Cadastro feito com sucesso!\nAgora é só entrar.', {
    imagem: './img/img-decoracao/preenche-gato-feliz.png',
    botao: 'Ir para o login',
    aoFechar: () => { window.location.href = 'index.html'; }
  });
});

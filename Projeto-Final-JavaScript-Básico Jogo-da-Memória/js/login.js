const formLogin = document.getElementById('form-login');

formLogin.addEventListener('submit', (e) => {
  e.preventDefault();

  const usuario = document.getElementById('usuario').value.trim();
  const senha = document.getElementById('senha').value;

  if (!usuario || !senha) {
    tocarUsuarioNaoRegistrado();
    return mostrarMensagem('Ops!\nPreencha o usuário e a senha.');
  }

  const encontrado = lerUsuarios().find(
    (u) => u.usuario.toLowerCase() === usuario.toLowerCase()
  );

  if (!encontrado) {
    tocarUsuarioNaoRegistrado();
    return mostrarMensagem('Poxa vida :(\nEsse usuário não está cadastrado.');
  }

  if (encontrado.senha !== senha) {
    tocarUsuarioNaoRegistrado();
    return mostrarMensagem('Miau...\nA senha não confere. Tente de novo.');
  }

  tocarUsuarioRegistrado();
  localStorage.setItem('usuarioLogado', encontrado.usuario);
  setTimeout(() => {
    window.location.href = 'jogo.html';
  }, 1000);
});



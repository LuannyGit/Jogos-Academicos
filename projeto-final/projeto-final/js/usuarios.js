function lerUsuarios() {
  try {
    return JSON.parse(localStorage.getItem('usuarios')) || [];
  } catch (erro) {
    return []; 
  }
}

function salvarUsuarios(lista) {
  localStorage.setItem('usuarios', JSON.stringify(lista));
}

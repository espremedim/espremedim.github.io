// Começa sempre no claro; a escolha no botão vale até fechar a aba.
let guardado;
try { guardado = sessionStorage.getItem('tema'); } catch { }
document.documentElement.dataset.tema = guardado === 'escuro' ? 'escuro' : 'claro';

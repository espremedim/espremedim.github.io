const raiz = document.documentElement;
document.querySelector('.tema').addEventListener('click', e => {
  const escuro = raiz.dataset.tema !== 'escuro';
  raiz.dataset.tema = escuro ? 'escuro' : 'claro';
  try { sessionStorage.setItem('tema', raiz.dataset.tema); } catch { }
  e.currentTarget.setAttribute('aria-pressed', escuro);
});
document.querySelector('.tema').setAttribute('aria-pressed', raiz.dataset.tema === 'escuro');

const plasticos = document.querySelectorAll('.plastico');
plasticos.forEach(c => c.addEventListener('click', () => {
  const abrir = c.getAttribute('aria-pressed') === 'false';
  plasticos.forEach(o => o.setAttribute('aria-pressed', abrir && o === c));
}));

const meses = document.querySelectorAll('.meses button');
meses.forEach(b => b.addEventListener('click', () => {
  meses.forEach(o => o.setAttribute('aria-pressed', o === b));
  document.querySelector('#fatura-nome').textContent = b.dataset.nome;
  document.querySelector('#fatura-valor').textContent = b.dataset.valor;
  document.querySelector('#fatura-nota').textContent = b.dataset.nota;
}));

const abas = [...document.querySelectorAll('.navegar a')];
const partes = abas.map(a => document.querySelector(a.getAttribute('href')));
const marcar = () => {
  const fim = innerHeight + scrollY >= document.body.scrollHeight - 4;
  const atual = fim ? partes.length - 1 : partes.findLastIndex(p => p.getBoundingClientRect().top < innerHeight * .45);
  abas.forEach((a, i) => i === Math.max(atual, 0) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
};
addEventListener('scroll', marcar, { passive: true });
marcar();

const faixa = document.querySelector('.faixa');
const [volta, avanca] = document.querySelectorAll('.setas button');
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const passar = lado => faixa.scrollBy({ left: lado * faixa.clientWidth * .6, behavior: calmo.matches ? 'auto' : 'smooth' });
const limites = () => {
  volta.disabled = faixa.scrollLeft < 8;
  avanca.disabled = faixa.scrollLeft + faixa.clientWidth > faixa.scrollWidth - 8;
};
volta.addEventListener('click', () => passar(-1));
avanca.addEventListener('click', () => passar(1));
faixa.addEventListener('scroll', limites, { passive: true });
addEventListener('resize', limites);
limites();

const ampliada = document.querySelector('.ampliada');
faixa.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
  const origem = b.querySelector('img'), foto = ampliada.querySelector('img');
  foto.src = origem.src;
  foto.alt = origem.alt;
  ampliada.showModal();
}));
ampliada.addEventListener('click', e => { if (e.target.tagName !== 'IMG') ampliada.close(); });

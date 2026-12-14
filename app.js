const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(opened));
    menuButton.textContent = opened ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰';
  }));
}
const calculate = document.getElementById('calculate');
if (calculate) calculate.addEventListener('click', () => {
  const v = Number(document.getElementById('voltage').value);
  const i = Number(document.getElementById('current').value);
  const pf = Number(document.getElementById('pf').value);
  const out = document.getElementById('result');
  if (!(v > 0) || !(i >= 0) || !(pf >= 0 && pf <= 1)) { out.textContent = 'ورودی نامعتبر'; return; }
  const kw = Math.sqrt(3) * v * i * pf / 1000;
  out.textContent = `${kw.toFixed(2)} kW`;
});
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Menu mobile + formulaires simulés (maquette : rien n'est envoyé).
const bouton = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (bouton && nav) {
  bouton.addEventListener('click', () => {
    const ouvert = nav.classList.toggle('ouverte');
    bouton.setAttribute('aria-expanded', String(ouvert));
  });
}
document.querySelectorAll('form[data-maquette]').forEach((f) => {
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = f.querySelector('.merci');
    if (m) m.classList.add('visible');
    f.querySelector('button[type=submit]').disabled = true;
  });
});

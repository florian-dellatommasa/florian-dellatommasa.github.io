// 1. Menu mobile : ouvrir / fermer
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => links.classList.toggle('open'));
// Fermer le menu après un clic sur un lien
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => links.classList.remove('open'))
);

// 2. Mode sombre, mémorisé d'une visite à l'autre
const themeBtn = document.getElementById('theme-toggle');
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

// 3. Les sections apparaissent en douceur au défilement
const sections = document.querySelectorAll('main section:not(#accueil)');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
sections.forEach(s => { s.classList.add('reveal'); observer.observe(s); });

// 4. Année automatique dans le pied de page
document.getElementById('year').textContent = new Date().getFullYear();

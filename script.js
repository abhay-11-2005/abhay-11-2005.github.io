document.getElementById('year').textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  '.about > div, .skills h2, .skill-grid article, .timeline article, .contact h2, .contact-links, .location'
);

revealTargets.forEach((element) => element.classList.add('reveal'));

let lastScrollPosition = window.scrollY;
let scrollDirection = 'down';

window.addEventListener('scroll', () => {
  scrollDirection = window.scrollY < lastScrollPosition ? 'up' : 'down';
  lastScrollPosition = window.scrollY;
}, { passive: true });

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.toggle('from-bottom', scrollDirection === 'up');
        entry.target.closest('.skill-grid, .timeline')?.classList.toggle(
          'reverse-order',
          scrollDirection === 'up'
        );
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  },
  { threshold: 0.12 }
);

revealTargets.forEach((element) => revealObserver.observe(element));

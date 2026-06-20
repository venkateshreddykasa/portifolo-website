// Update Footer Year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll Animations (Fade-in / Slide-up)
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
};

const revealOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
  revealObserver.observe(el);
});

// Project Cards - Mouse Hover Glow Effect
const projectsGrid = document.querySelector('.projects-grid');

if (projectsGrid) {
  projectsGrid.addEventListener('mousemove', e => {
    for (const card of document.querySelectorAll('.project-card')) {
      const rect = card.getBoundingClientRect(),
            x = e.clientX - rect.left,
            y = e.clientY - rect.top;
            
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    }
  });
}

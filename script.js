document.addEventListener('DOMContentLoaded', () => {
  // Sticky header background on scroll
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Mobile menu toggle
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });

  // Smooth reveal on scroll (Intersection Observer)
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(s => {
    s.style.opacity = '0';
    s.style.transform = 'translateY(30px)';
    s.style.transition = 'opacity .6s ease, transform .6s ease';
    observer.observe(s);
  });

  document.querySelectorAll('.calendar__event-expand').forEach(button => {
    button.addEventListener('click', () => {
      const event = button.closest('.calendar__event');
      const expanded = event.classList.toggle('expanded');
      button.textContent = expanded ? '−' : '+';
    });
  });
});

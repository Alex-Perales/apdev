/* Alex.ap — Script */

// FAQ accordion
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = answer.classList.contains('open');
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-q').forEach(q => q.classList.remove('open'));
  if (!isOpen) {
    answer.classList.add('open');
    btn.classList.add('open');
  }
}

// Contact form → WhatsApp redirect
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const nombre   = document.getElementById('fNombre').value.trim();
      const contacto = document.getElementById('fContacto').value.trim();
      const negocio  = document.getElementById('fNegocio').value.trim();
      const servicio = document.getElementById('fServicio').value;
      const mensaje  = document.getElementById('fMensaje').value.trim();
      const text = `Hola Alex! Mi nombre es ${nombre}.\nContacto: ${contacto}\nNegocio: ${negocio}\nNecesito: ${servicio}\n\n${mensaje}`;
      window.open('https://wa.me/51932611296?text=' + encodeURIComponent(text), '_blank');
    });
  }

  // Scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(
    '.service-card, .step, .stat, .faq-item, .contact-item, .about-stats'
  ).forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .55s ease, transform .55s ease';
    observer.observe(el);
  });
});

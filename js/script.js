/* ============================================
   AHRA — Scripts compartidos
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ===== AÑO DINÁMICO EN FOOTER =====
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ===== HEADER: cambio de estilo al hacer scroll =====
  // Usa requestAnimationFrame para máximo rendimiento (1 cambio por frame máx.)
  const header = document.getElementById('header');
  if (header) {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          header.classList.toggle('scrolled', window.scrollY > 30);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ===== MENÚ MÓVIL =====
  const menuToggle = document.getElementById('menuToggle');
  const navMobile = document.getElementById('navMobile');

  if (menuToggle && navMobile) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMobile.classList.toggle('is-open');
      menuToggle.classList.toggle('is-active');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Cerrar el menú al hacer clic en un enlace
    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('is-open');
        menuToggle.classList.remove('is-active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú');
        document.body.style.overflow = '';
      });
    });
  }

  // ===== ACORDEÓN FAQ =====
  document.querySelectorAll('.faq-item').forEach(item => {
    const button = item.querySelector('.faq-question');
    if (!button) return;

    button.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Cerrar todos los demás
      document.querySelectorAll('.faq-item').forEach(other => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      // Abrir el actual si estaba cerrado
      if (!isOpen) {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ===== FORMULARIO DE DIAGNÓSTICO → WHATSAPP =====
  const form = document.getElementById('diagnosticForm');
  const WHATSAPP_NUMBER = '527228267101'; // México

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const unitsRaw = document.getElementById('units').value.trim();
      const pain = document.getElementById('pain').value;
      const urgencyRadio = form.querySelector('input[name="urgency"]:checked');
      const urgency = urgencyRadio ? urgencyRadio.value : '';

      // Validación
      if (!unitsRaw || !pain || !urgency) {
        alert('Por favor complete los tres pasos antes de continuar.');
        return;
      }

      const units = parseInt(unitsRaw, 10);
      if (isNaN(units) || units < 1) {
        alert('Ingrese un número válido de unidades.');
        return;
      }

      const message =
        `Hola AHRA, vengo de su página web. Mi condominio tiene ${units} unidades ` +
        `y nuestro mayor dolor de cabeza es ${pain}. ` +
        `Urgencia: ${urgency}. ` +
        `Me gustaría agendar la visita de diagnóstico sin costo.`;

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
    });
  }

  // ===== EFECTO DE APARICIÓN AL SCROLL (solo en index.html) =====
  // Solo se aplica en el index para evitar sensación "pegajosa" en páginas cortas.
  const path = window.location.pathname;
  const isIndex = path.endsWith('index.html') || path === '/' || path.endsWith('/');

  if (isIndex) {
    const revealElements = document.querySelectorAll('.card');
    if (revealElements.length > 0) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

      revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(16px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
      });
    }
  }

});
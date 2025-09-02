document.addEventListener('DOMContentLoaded', () => {
  // Hero bölümündeki metin ve buton animasyonları
  const heroElements = document.querySelectorAll('.hero-content .animate-text, .hero-content .animate-button');

  heroElements.forEach((el, index) => {
      el.style.transitionDelay = `${index * 0.2}s`;
      el.classList.add('is-visible');
  });

  // Kaydırma sırasında görünür olan elemanlar için animasyon (Intersection Observer)
  const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
          }
      });
  }, observerOptions);

  const elementsToAnimate = document.querySelectorAll('.service-item, .achievement-card, .testimonial-card');
  elementsToAnimate.forEach(el => {
      el.classList.add('animate-on-scroll');
      observer.observe(el);
  });
});
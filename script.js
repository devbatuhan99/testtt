document.addEventListener('DOMContentLoaded', () => {
  // Hero bölümündeki metin ve buton animasyonları
  const heroElements = document.querySelectorAll('.hero-content .animate-text, .hero-content .animate-button');

  heroElements.forEach((el, index) => {
      // Her eleman için farklı bir gecikme ekleyerek sıralı görünmesini sağla
      el.style.transitionDelay = `${index * 0.2}s`;
      el.classList.add('is-visible');
  });

  // Kaydırma sırasında görünür olan elemanlar için animasyon (Intersection Observer)
  const observerOptions = {
      root: null, // viewport'u kök olarak kullan
      rootMargin: '0px',
      threshold: 0.1 // Elemanın %10'u görünür olduğunda tetikle
  };

  const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              // Eleman görünür alana girdiğinde animasyonu tetikle
              entry.target.classList.add('is-visible');
              // Tek seferlik animasyon ise gözlemlemeyi bırak
              observer.unobserve(entry.target);
          }
      });
  }, observerOptions);

  // Animasyon eklemek istediğin diğer bölümleri buraya ekle
  const elementsToAnimate = document.querySelectorAll('.service-item, .achievement-card, .testimonial-card');
  elementsToAnimate.forEach(el => {
      el.classList.add('animate-on-scroll');
      observer.observe(el);
  });
});
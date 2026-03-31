// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize the carousel
  initCarousel();

  // Project card click event for page transitions
  const projectCards = document.querySelectorAll('.project-card');
  const pageTransition = document.querySelector('.page-transition');
  const projectIds = ['PathTracer', 'CurveEditor', 'DeferredShading', 'Minecraft', 'Flocking', 'Kinematics', 'PBR_PointLight', 'PBR_EnvironmentMaps', 'WoolX3D', 'Lumos'];

  projectCards.forEach(card => {
    card.addEventListener('click', function(e) {
      e.preventDefault();
      const projectId = this.getAttribute('data-project');

      if (projectIds.includes(projectId)) {
        pageTransition.classList.add('slide-in');
        card.classList.add('slide-out');

        setTimeout(() => {
          window.location.href = `SubPages/${projectId}.html`;
        }, 500);
      }
    });
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
});

// Carousel functionality
function initCarousel() {
  const carousel = document.querySelector('.carousel');
  if (!carousel) return;

  const carouselInner = carousel.querySelector('.carousel-inner');
  const slides = carousel.querySelectorAll('.carousel-item');
  const dots = carousel.querySelectorAll('.carousel-dot');
  const prevBtn = carousel.querySelector('.carousel-prev');
  const nextBtn = carousel.querySelector('.carousel-next');

  let currentSlide = 0;
  let slideInterval;
  const slideDelay = 5000;

  updateSlidePosition();
  startSlideshow();

  carousel.addEventListener('mouseenter', () => { clearInterval(slideInterval); });
  carousel.addEventListener('mouseleave', () => { startSlideshow(); });

  if (nextBtn) nextBtn.addEventListener('click', goToNextSlide);
  if (prevBtn) prevBtn.addEventListener('click', goToPrevSlide);

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => { goToSlide(index); });
  });

  function updateSlidePosition() {
    carouselInner.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentSlide);
    });
  }

  function goToSlide(index) { currentSlide = index; updateSlidePosition(); }
  function goToNextSlide() { currentSlide = (currentSlide + 1) % slides.length; updateSlidePosition(); }
  function goToPrevSlide() { currentSlide = (currentSlide - 1 + slides.length) % slides.length; updateSlidePosition(); }
  function startSlideshow() { clearInterval(slideInterval); slideInterval = setInterval(goToNextSlide, slideDelay); }
}

particlesJS("particles-js", {
  "particles": {
      "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
      "color": { "value": "#E3AE57" },
      "shape": { "type": "circle" },
      "opacity": { "value": 0.7 },
      "size": { "value": 2, "random": true },
      "line_linked": { "enable": true, "distance": 150, "color": "#E3AE57", "opacity": 0.4, "width": 1 },
      "move": { "enable": true, "speed": 2 }
  },
  "interactivity": {
      "detect_on": "canvas",
      "events": {
          "onhover": { "enable": true, "mode": "grab" },
          "onclick": { "enable": true, "mode": "push" },
          "resize": true
      },
      "modes": {
          "grab": { "distance": 150, "line_linked": { "opacity": 1 } },
          "bubble": { "distance": 400, "size": 40, "duration": 2, "opacity": 8, "speed": 3 },
          "repulse": { "distance": 200, "duration": 0.4 },
          "push": { "particles_nb": 4 },
          "remove": { "particles_nb": 2 }
      }
  },
  "retina_detect": true
});

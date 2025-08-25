export function initScrollEffects() {
  // Initialize fade-in animations
  initFadeInAnimations();
  
  // Initialize scroll to top button
  initScrollToTop();
  
  // Initialize scroll progress indicator
  initScrollIndicator();
  
  // Initialize parallax effects (only on devices that support hover)
  if (window.matchMedia('(hover: hover)').matches) {
    initParallaxEffects();
  }
}

function initFadeInAnimations() {
  // Check if IntersectionObserver is supported
  if (!('IntersectionObserver' in window)) {
    // Fallback: show all elements immediately
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Stop observing once visible
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  // Observe all fade-in elements
  const fadeElements = document.querySelectorAll('.fade-in');
  fadeElements.forEach(el => {
    observer.observe(el);
  });
}

function initScrollToTop() {
  // Create scroll-to-top button
  const scrollToTop = document.createElement('button');
  scrollToTop.innerHTML = '↑';
  scrollToTop.className = 'scroll-to-top';
  scrollToTop.setAttribute('aria-label', 'Scroll to top');
  
  // Add button to body
  document.body.appendChild(scrollToTop);
  
  // Show/hide button based on scroll position
  const toggleScrollToTop = throttle(() => {
    if (window.pageYOffset > 300) {
      scrollToTop.classList.add('visible');
    } else {
      scrollToTop.classList.remove('visible');
    }
  }, 100);
  
  window.addEventListener('scroll', toggleScrollToTop, { passive: true });
  
  // Scroll to top functionality
  scrollToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

function initScrollIndicator() {
  // Create scroll progress indicator
  const indicator = document.createElement('div');
  indicator.className = 'scroll-indicator';
  document.body.appendChild(indicator);
  
  const updateIndicator = () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    indicator.style.width = scrolled + '%';
  };
  
  window.addEventListener('scroll', updateIndicator, { passive: true });
}

function initParallaxEffects() {
  // Subtle parallax effect for hero sections
  const heroSections = document.querySelectorAll('#home');
  
  if (heroSections.length === 0) return;

  const handleScroll = throttle(() => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    heroSections.forEach(section => {
      if (isElementInViewport(section as HTMLElement)) {
        (section as HTMLElement).style.transform = `translateY(${rate}px)`;
      }
    });
  }, 16); // ~60fps

  window.addEventListener('scroll', handleScroll, { passive: true });
}

// Utility functions
function isElementInViewport(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

function throttle(func: Function, limit: number) {
  let inThrottle: boolean;
  return function(this: any, ...args: any[]) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

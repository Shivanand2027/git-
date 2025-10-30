// Theme toggle with localStorage persistence
(function initThemeToggle() {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const stored = localStorage.getItem('theme');
  if (stored === 'dark') {
    root.classList.add('dark');
    if (toggle) toggle.textContent = '☀️';
  }
  if (!toggle) return;
  toggle.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    toggle.textContent = isDark ? '☀️' : '🌙';
  });
})();

// Mobile nav toggle
(function initMobileNav() {
  const button = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!button || !menu) return;
  const sync = (expanded) => {
    button.setAttribute('aria-expanded', String(expanded));
    menu.setAttribute('aria-expanded', String(expanded));
  };
  let open = false;
  button.addEventListener('click', () => { open = !open; sync(open); });
  document.addEventListener('click', (e) => {
    if (!open) return;
    const target = e.target;
    if (!menu.contains(target) && !button.contains(target)) { open = false; sync(false); }
  });
})();

// Simple slider logic for stories and testimonials
(function initSliders() {
  const sliders = document.querySelectorAll('.slider');
  sliders.forEach((wrap) => {
    const scroller = wrap.querySelector('.slides');
    const prev = wrap.querySelector('.prev');
    const next = wrap.querySelector('.next');
    if (!scroller || !prev || !next) return;
    const scrollAmount = () => scroller.clientWidth * 0.9;
    prev.addEventListener('click', () => scroller.scrollBy({ left: -scrollAmount(), behavior: 'smooth' }));
    next.addEventListener('click', () => scroller.scrollBy({ left: scrollAmount(), behavior: 'smooth' }));
  });
})();

// Loading overlay
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loading-overlay')?.classList.add('hidden');
  }, 1000);
});

// Cursor glow effect (optional enhancement)
function initCursorGlow() {
  // Only enable on desktop devices
  if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-glow';
    document.body.appendChild(cursor);
    document.body.style.cursor = 'none';

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX - 10 + 'px';
      cursor.style.top = e.clientY - 10 + 'px';
    });

    // Add hover effects for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .card, .match, .feature-card');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }
}

// Navbar scroll effects
function initNavbarEffects() {
  const header = document.querySelector('.site-header');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Parallax effect for hero background
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
      const scrolled = window.pageYOffset;
      const parallax = scrolled * 0.5;
      heroBg.style.transform = `translateY(${parallax}px)`;
    }

    lastScrollY = currentScrollY;
  });
}

// Scroll-triggered animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, observerOptions);

// Lazy loading with fade-in effect
function initLazyLoading() {
  const lazyImages = document.querySelectorAll('.lazy-image');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        
        // Create a new image to preload
        const newImg = new Image();
        newImg.onload = () => {
          // Image loaded successfully
          img.classList.add('loaded');
          img.style.backgroundImage = `url(${img.src})`;
        };
        newImg.onerror = () => {
          // Image failed to load, show placeholder
          img.classList.add('loaded');
          img.style.background = 'linear-gradient(135deg, #f0d1c0, #d6c180)';
          img.style.display = 'flex';
          img.style.alignItems = 'center';
          img.style.justifyContent = 'center';
          img.style.color = '#8b4513';
          img.style.fontSize = '14px';
          img.textContent = 'Image Loading...';
        };
        newImg.src = img.src;
        
        observer.unobserve(img);
      }
    });
  }, {
    rootMargin: '50px 0px',
    threshold: 0.1
  });

  lazyImages.forEach(img => {
    imageObserver.observe(img);
  });
}

// Initialize all effects when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Observe all cards for animation
  document.querySelectorAll('.card').forEach(card => {
    observer.observe(card);
  });
  
  // Initialize all new effects
  initCursorGlow();
  initNavbarEffects();
  initCardInteractions();
  initLazyLoading();
  
  // Add staggered animation delays to feature cards
  document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
  
  // Add staggered animation delays to match cards
  document.querySelectorAll('.match').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.15}s`;
  });
});

// Enhanced typing effect with auto-looping phrases
const typingPhrases = [
  "Find Your Perfect Match",
  "Start Your Love Journey", 
  "Meet Your Life Partner",
  "Discover True Love"
];

let currentPhraseIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      setTimeout(() => {
        element.style.borderRight = 'none';
        // Start auto-looping after initial typing
        setTimeout(() => autoTypeLoop(element), 2000);
      }, 1000);
    }
  }
  type();
}

function autoTypeLoop(element) {
  const currentText = typingPhrases[currentPhraseIndex];
  
  if (isDeleting) {
    // Delete current text
    if (element.textContent.length > 0) {
      element.textContent = element.textContent.slice(0, -1);
      setTimeout(() => autoTypeLoop(element), 50);
    } else {
      isDeleting = false;
      currentPhraseIndex = (currentPhraseIndex + 1) % typingPhrases.length;
      setTimeout(() => autoTypeLoop(element), 500);
    }
  } else {
    // Type new text
    if (element.textContent.length < currentText.length) {
      element.textContent = currentText.slice(0, element.textContent.length + 1);
      setTimeout(() => autoTypeLoop(element), typeSpeed);
    } else {
      isDeleting = true;
      setTimeout(() => autoTypeLoop(element), 2000);
    }
  }
}

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
  const heroTitle = document.querySelector('.hero-copy h1');
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    typeWriter(heroTitle, originalText, 80);
  }
});

// Enhanced button interactions
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px) scale(1.05)';
  });
  
  btn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
  
  btn.addEventListener('mousedown', function() {
    this.style.transform = 'translateY(0) scale(0.98)';
  });
  
  btn.addEventListener('mouseup', function() {
    this.style.transform = 'translateY(-2px) scale(1.05)';
  });
});

// Chatbot interaction
document.querySelector('.chatbot')?.addEventListener('click', function() {
  this.style.transform = 'scale(0.9)';
  setTimeout(() => {
    this.style.transform = 'scale(1.1)';
    alert('Chat assistant coming soon! 💬');
  }, 150);
});

// Enhanced card interactions with 3D tilt
function initCardInteractions() {
  document.querySelectorAll('.match, .feature-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
  });
}

// Match card interactions with enhanced feedback
document.querySelectorAll('.match').forEach(match => {
  match.addEventListener('click', function() {
    // Create ripple effect
    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(179,92,92,0.3);
      transform: scale(0);
      animation: ripple 0.6s linear;
      pointer-events: none;
      width: 100px;
      height: 100px;
      left: 50%;
      top: 50%;
      margin-left: -50px;
      margin-top: -50px;
    `;
    
    this.style.position = 'relative';
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = 'translateY(-5px) scale(1.02)';
        // Play subtle sound feedback (if supported)
        playClickSound();
        alert('Profile view coming soon! 👤');
      }, 150);
    }, 600);
  });
});

// Sound feedback function
function playClickSound() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  } catch (e) {
    // Audio not supported, continue silently
  }
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Small UX niceties
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('quick-search-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.search-btn');
  const originalText = btn.textContent;
  btn.textContent = 'Searching...';
  btn.disabled = true;
  
  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
    alert('Found 127 potential matches! 🎉');
  }, 2000);
});

document.getElementById('subscribe-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = 'Subscribing...';
  btn.disabled = true;
  
  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
    alert('Thanks for subscribing! You\'ll receive our latest updates. 📧');
  }, 1500);
});



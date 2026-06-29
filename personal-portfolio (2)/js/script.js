/**
 * Personal Portfolio Website - Core JavaScript Logic
 * Contains preloader, light/dark mode toggle, hamburger menu, scroll revealing,
 * animated stats, typing effect, testimonials slider, and contact validation.
 */

const initAll = () => {
  initPreloader();
  initThemeToggle();
  initMobileMenu();
  initScrollEffects();
  initTypingEffect();
  initIntersectionObserverReveal();
  initCounters();
  initSkillBars();
  initButtonRipple();
  initTestimonialSlider();
  initContactForm();

  // Advanced Interactive Features
  initParticlesBackground();
  initCustomCursor();
  initCommandPalette();
  initContextMenu();
  initToastSystem();
  initResumePreviewModal();
  initLenisSmoothScroll();
  initGSAPScrollAnimations();
  initThreeHero();
  initSkillRadar();
  initProjectFilteringAndSearch();
  initGitHubIntegration();
  initFAQAccordion();
  initVisitorCounter();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll);
} else {
  initAll();
}

/* ==========================================
   1. PRELOADER
   ========================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    const hidePreloader = () => {
      preloader.classList.add('opacity-0');
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    };

    if (document.readyState === 'complete') {
      hidePreloader();
    } else {
      window.addEventListener('load', hidePreloader);
      // Fallback: If load event doesn't fire fast, remove after 1 second
      setTimeout(hidePreloader, 1000);
    }
  }
}

/* ==========================================
   GLOBAL THEME CONTROLLER
   ========================================== */
function applyThemeMode(mode) {
  const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let activeDark = false;
  
  if (mode === 'dark') {
    activeDark = true;
  } else if (mode === 'light') {
    activeDark = false;
  } else { // system
    activeDark = isSystemDark;
  }
  
  if (activeDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  
  // Save to localStorage
  localStorage.setItem('theme', mode);
  
  // Update all header & dock theme toggle icons
  const sunIcons = document.querySelectorAll('.sun-icon');
  const moonIcons = document.querySelectorAll('.moon-icon');
  
  sunIcons.forEach(icon => {
    if (activeDark) {
      icon.classList.remove('hidden');
    } else {
      icon.classList.add('hidden');
    }
  });
  
  moonIcons.forEach(icon => {
    if (activeDark) {
      icon.classList.add('hidden');
    } else {
      icon.classList.remove('hidden');
    }
  });
  
  // Highlight active display mode button in Aesthetic Hub
  const modeButtons = document.querySelectorAll('.mode-btn');
  modeButtons.forEach(btn => {
    const btnMode = btn.getAttribute('data-mode');
    if (btnMode === mode) {
      btn.classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-950', 'dark:text-white', 'shadow-sm');
      btn.classList.remove('text-slate-600', 'dark:text-slate-300');
    } else {
      btn.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-950', 'dark:text-white', 'shadow-sm');
      btn.classList.add('text-slate-600', 'dark:text-slate-300');
    }
  });
}

// Handle system theme preference changes in real-time
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'system') {
    applyThemeMode('system');
  }
});

/* ==========================================
   2. DARK / LIGHT MODE THEME TOGGLE
   ========================================== */
function initThemeToggle() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');

  // Check saved theme or system preference
  let savedTheme = localStorage.getItem('theme');
  if (!localStorage.getItem('theme-version-2')) {
    savedTheme = 'dark';
    localStorage.setItem('theme', 'dark');
    localStorage.setItem('theme-version-2', 'true');
  } else if (!savedTheme) {
    savedTheme = 'dark';
  }
  
  // Apply initially
  applyThemeMode(savedTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Add smooth transition class to avoid jagged flashing
      document.documentElement.classList.add('theme-transitioning');
      
      const isCurrentlyDark = document.documentElement.classList.contains('dark');
      const nextMode = isCurrentlyDark ? 'light' : 'dark';
      
      applyThemeMode(nextMode);

      // Remove transition class after animation completes
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 500);
    });
  });
}

/* ==========================================
   3. MOBILE HAMBURGER MENU
   ========================================== */
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');
  
  if (mobileMenuBtn && mobileMenu) {
    // Toggle menu visibility
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('translate-x-0');
      toggleMenu(!isOpen);
    });

    // Close menu when clicking links
    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        toggleMenu(false);
      });
    });

    // Close menu on overlay backdrop click
    if (mobileMenuOverlay) {
      mobileMenuOverlay.addEventListener('click', () => {
        toggleMenu(false);
      });
    }

    // Close menu on backdrop click
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target) && (!mobileMenuOverlay || !mobileMenuOverlay.contains(e.target))) {
        toggleMenu(false);
      }
    });
  }

  function toggleMenu(open) {
    const bars = mobileMenuBtn.querySelectorAll('span');
    if (open) {
      mobileMenu.classList.remove('translate-x-full');
      mobileMenu.classList.add('translate-x-0');
      if (mobileMenuOverlay) {
        mobileMenuOverlay.classList.remove('opacity-0', 'pointer-events-none');
        mobileMenuOverlay.classList.add('opacity-100', 'pointer-events-auto');
      }
      // Hamburger animations (convert 3 bars to X)
      if (bars.length >= 3) {
        bars[0].classList.add('rotate-45', 'translate-y-2');
        bars[1].classList.add('opacity-0');
        bars[2].classList.add('-rotate-45', '-translate-y-2');
      }
    } else {
      mobileMenu.classList.add('translate-x-full');
      mobileMenu.classList.remove('translate-x-0');
      if (mobileMenuOverlay) {
        mobileMenuOverlay.classList.add('opacity-0', 'pointer-events-none');
        mobileMenuOverlay.classList.remove('opacity-100', 'pointer-events-auto');
      }
      // Revert hamburger
      if (bars.length >= 3) {
        bars[0].classList.remove('rotate-45', 'translate-y-2');
        bars[1].classList.remove('opacity-0');
        bars[2].classList.remove('-rotate-45', '-translate-y-2');
      }
    }
  }
}

/* ==========================================
   4. SCROLL EFFECTS (PROGRESS BAR, STICKY NAV, BACK TO TOP)
   ========================================== */
function initScrollEffects() {
  const scrollProgress = document.getElementById('scroll-progress');
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;

    // Scroll progress bar
    if (scrollProgress) {
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    // Sticky / Glass Header transition
    if (header) {
      if (scrollTop > 50) {
        header.classList.add('shadow-lg', 'py-3');
        header.classList.remove('py-5');
      } else {
        header.classList.remove('shadow-lg', 'py-3');
        header.classList.add('py-5');
      }
    }

    // Back to top button visibility
    if (backToTopBtn) {
      if (scrollTop > 600) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-10');
        backToTopBtn.classList.add('opacity-100', 'translate-y-0');
      } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-10');
        backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
      }
    }
  });

  // Back to top click event
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/* ==========================================
   5. HERO ANIMATED TYPING EFFECT
   ========================================== */
function initTypingEffect() {
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const roles = JSON.parse(typingElement.getAttribute('data-roles') || '[]');
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // faster deletion
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 120; // normal typing
      }

      // Add typing class to simulate blinking cursor
      typingElement.classList.add('typing-cursor');

      // Check full word typed
      if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 1800; // Pause at full word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // brief pause before next word
      }

      setTimeout(type, typingSpeed);
    }

    // Start effect
    setTimeout(type, 1000);
  }
}

/* ==========================================
   6. SCROLL REVEAL ANIMATIONS (Intersection Observer)
   ========================================== */
function initIntersectionObserverReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Once revealed, unobserve to optimize performance
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px' // reveal slightly before entering viewport
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for browsers that don't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('revealed'));
  }
}

/* ==========================================
   7. STATS ANIMATED COUNTERS
   ========================================== */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  
  if ('IntersectionObserver' in window && counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.getAttribute('data-target') || '0', 10);
          const duration = 2000; // count up in 2 seconds
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease-out expo function for elegant deceleration
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const value = Math.floor(easeProgress * target);
            
            counter.textContent = value;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              counter.textContent = target; // absolute safety
            }
          }

          requestAnimationFrame(updateCounter);
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  } else {
    // Fallback
    counters.forEach(counter => {
      counter.textContent = counter.getAttribute('data-target');
    });
  }
}

/* ==========================================
   8. ANIMATED SKILL PROGRESS BARS
   ========================================== */
function initSkillBars() {
  const progressBars = document.querySelectorAll('.skill-progress-bar');

  if ('IntersectionObserver' in window && progressBars.length > 0) {
    const progressObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const percentage = bar.getAttribute('data-progress') || '0%';
          bar.style.width = percentage;
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.1 });

    progressBars.forEach(bar => {
      bar.style.width = '0%'; // Start at 0%
      progressObserver.observe(bar);
    });
  } else {
    // Fallback
    progressBars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-progress') || '0%';
    });
  }
}

/* ==========================================
   9. BUTTON RIPPLE CLICK EFFECT
   ========================================== */
function initButtonRipple() {
  const rippleButtons = document.querySelectorAll('.ripple-btn');

  rippleButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.classList.add('ripple-element');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      // Size calculation based on element dimensions
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      // offset to align center
      ripple.style.marginLeft = `-${size / 2}px`;
      ripple.style.marginTop = `-${size / 2}px`;

      this.appendChild(ripple);

      // Clean up after animation
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

/* ==========================================
   10. TESTIMONIALS SLIDER (DRAG / AUTOPLAY / NAV)
   ========================================== */
function initTestimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.querySelector('.testimonial-dots');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  
  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  let autoplayInterval;

  // Create DOTS dynamically
  dotsContainer.innerHTML = '';
  slides.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.className = `w-3 h-3 rounded-full transition-all duration-300 ${
      idx === 0 
        ? 'bg-brand-primary dark:bg-brand-primary-dark w-6' 
        : 'bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
    }`;
    dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
    dot.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoplay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('button');

  function goToSlide(index) {
    if (index < 0) {
      currentIndex = slides.length - 1;
    } else if (index >= slides.length) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    // Move track
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update dots styles
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('bg-brand-primary', 'dark:bg-brand-primary-dark', 'w-6');
        dot.classList.remove('bg-slate-300', 'dark:bg-slate-700', 'w-3');
      } else {
        dot.classList.remove('bg-brand-primary', 'dark:bg-brand-primary-dark', 'w-6');
        dot.classList.add('bg-slate-300', 'dark:bg-slate-700', 'w-3');
      }
    });
  }

  // Next / Prev actions
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      resetAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      resetAutoplay();
    });
  }

  // Autoplay function
  function startAutoplay() {
    autoplayInterval = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 5000);
  }

  function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
  }

  // Swipe support for touch screens
  let startX = 0;
  let endX = 0;

  track.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    endX = e.changedTouches[0].clientX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const swipeThreshold = 50;
    if (startX - endX > swipeThreshold) {
      // swipe left (next)
      goToSlide(currentIndex + 1);
      resetAutoplay();
    } else if (endX - startX > swipeThreshold) {
      // swipe right (prev)
      goToSlide(currentIndex - 1);
      resetAutoplay();
    }
  }

  // Start sliders
  startAutoplay();
}

/* ==========================================
   11. CONTACT FORM VALIDATION
   ========================================== */
function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const responseMessage = document.getElementById('contact-response-message');

  if (!contactForm) return;

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    let isValid = true;

    // Reset feedback messages
    clearErrors();

    // 1. Name Check
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Please tell me your name.');
      isValid = false;
    }

    // 2. Email Check
    const emailValue = emailInput.value.trim();
    if (!emailValue) {
      showError(emailInput, 'I need your email to write you back.');
      isValid = false;
    } else if (!validateEmail(emailValue)) {
      showError(emailInput, 'This email address looks invalid.');
      isValid = false;
    }

    // 3. Subject Check
    if (!subjectInput.value.trim()) {
      showError(subjectInput, 'Please specify a subject.');
      isValid = false;
    }

    // 4. Message Check
    if (!messageInput.value.trim()) {
      showError(messageInput, 'Please write down your message.');
      isValid = false;
    }

    // If valid, simulate submission with premium micro-interaction
    if (isValid) {
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending Message...';

      setTimeout(() => {
        // Successful message feedback
        responseMessage.innerHTML = `
          <div class="p-4 mb-4 text-sm text-emerald-800 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-900/50 flex items-start gap-3 animate-fade-in" role="alert">
            <i class="fas fa-check-circle mt-0.5 text-lg"></i>
            <div>
              <span class="font-semibold">Message sent successfully!</span> Thank you for reaching out, ${nameInput.value.trim()}. I will respond to your inquiry as soon as possible.
            </div>
          </div>
        `;
        
        // Reset form
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        // Clear notification after 6 seconds
        setTimeout(() => {
          responseMessage.innerHTML = '';
        }, 6000);
      }, 1500);
    }
  });

  function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  }

  function showError(inputElement, errorMessage) {
    inputElement.classList.add('border-rose-500', 'ring-2', 'ring-rose-500/20');
    
    // Find or create error paragraph
    const formGroup = inputElement.closest('.form-group') || inputElement.parentElement;
    const errorEl = document.createElement('p');
    errorEl.className = 'text-xs text-rose-500 mt-1 font-medium error-msg';
    errorEl.textContent = errorMessage;
    formGroup.appendChild(errorEl);
  }

  function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-msg');
    errorMessages.forEach(msg => msg.remove());

    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.classList.remove('border-rose-500', 'ring-2', 'ring-rose-500/20');
    });
  }
}

/* ==========================================
   12. CANVAS PARTICLE BACKGROUND
   ========================================== */
function initParticlesBackground() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });
  
  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.speedY = (Math.random() - 0.5) * 0.35;
      this.alpha = Math.random() * 0.4 + 0.15;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }
    draw() {
      const isDark = document.documentElement.classList.contains('dark');
      ctx.fillStyle = isDark 
        ? `rgba(20, 184, 166, ${this.alpha})` 
        : `rgba(13, 148, 136, ${this.alpha})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  
  const particleCount = Math.min(60, Math.floor(window.innerWidth / 20));
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================
   13. CUSTOM INTERACTIVE CURSOR
   ========================================== */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const cursorRing = document.getElementById('custom-cursor-ring');
  if (!cursor || !cursorRing) return;
  
  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;
  let active = false;
  
  window.addEventListener('mousemove', (e) => {
    if (!active) {
      cursor.style.opacity = '1';
      cursorRing.style.opacity = '1';
      active = true;
    }
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  }, { passive: true });
  
  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();
  
  // Hover events on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, input, textarea, .faq-trigger, [role="button"], .project-card');
  hoverTargets.forEach(target => {
    target.addEventListener('mouseenter', () => {
      cursorRing.style.width = '32px';
      cursorRing.style.height = '32px';
      cursorRing.style.backgroundColor = 'rgba(20, 184, 166, 0.08)';
      cursorRing.style.borderColor = 'rgba(20, 184, 166, 0.8)';
      cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(0)`;
    });
    
    target.addEventListener('mouseleave', () => {
      cursorRing.style.width = '24px';
      cursorRing.style.height = '24px';
      cursorRing.style.backgroundColor = 'transparent';
      cursorRing.style.borderColor = 'rgba(20, 184, 166, 0.4)';
      cursor.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(1)`;
    });
  });
  
  // Click animations
  window.addEventListener('mousedown', () => {
    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(0.7)`;
    cursorRing.style.borderColor = 'rgba(16, 185, 129, 0.8)';
  });
  
  window.addEventListener('mouseup', () => {
    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(1)`;
    cursorRing.style.borderColor = 'rgba(20, 184, 166, 0.4)';
  });
}

/* ==========================================
   14. COMMAND PALETTE (Ctrl + K) & STYLE HUB
   ========================================== */
function initCommandPalette() {
  const palette = document.getElementById('command-palette');
  const paletteInner = document.getElementById('command-palette-inner');
  const searchInput = document.getElementById('command-search-input');
  const commandList = document.getElementById('command-list');
  const commandBtn = document.getElementById('dock-command-btn');
  
  if (!palette || !searchInput || !commandList) return;
  
  const COMMANDS = [
    { icon: 'fa-house', title: 'Scroll to Home', action: () => scrollToSection('home'), keywords: 'home top start hero profile' },
    { icon: 'fa-user', title: 'Scroll to About', action: () => scrollToSection('about'), keywords: 'about bio history education introduction' },
    { icon: 'fa-laptop-code', title: 'Scroll to Skills', action: () => scrollToSection('skills'), keywords: 'skills stack capabilities radar expertise' },
    { icon: 'fa-code', title: 'Scroll to Projects', action: () => scrollToSection('projects'), keywords: 'projects portfolio cases code studies' },
    { icon: 'fa-timeline', title: 'Scroll to Journey', action: () => scrollToSection('timeline'), keywords: 'journey timeline education experience history' },
    { icon: 'fa-handshake', title: 'Scroll to Services', action: () => scrollToSection('services'), keywords: 'services help consulting contract build' },
    { icon: 'fa-trophy', title: 'Scroll to Achievements', action: () => scrollToSection('achievements'), keywords: 'achievements awards trophies highlights' },
    { icon: 'fa-comments', title: 'Scroll to Testimonials', action: () => scrollToSection('testimonials'), keywords: 'testimonials reviews recommendations clients' },
    { icon: 'fa-envelope', title: 'Scroll to Contact', action: () => scrollToSection('contact'), keywords: 'contact message mail email hire' },
    { icon: 'fa-circle-half-stroke', title: 'Toggle Dark / Light Mode', action: () => toggleThemeAction(), keywords: 'theme toggle light dark black white background' },
    { icon: 'fa-eye', title: 'Preview Resume / CV', action: () => openResumePreviewModal(), keywords: 'cv resume pdf download print preview' },
    { icon: 'fa-palette', title: 'Toggle Accent Styling Hub', action: () => toggleStyleHub(), keywords: 'color style palette hue theme' }
  ];
  
  let focusedIndex = 0;
  
  function renderCommands(filterText = '') {
    commandList.innerHTML = '';
    const query = filterText.toLowerCase().trim();
    
    const filtered = COMMANDS.filter(cmd => 
      cmd.title.toLowerCase().includes(query) || 
      cmd.keywords.toLowerCase().includes(query)
    );
    
    if (filtered.length === 0) {
      commandList.innerHTML = `
        <div class="p-4 text-center text-xs text-slate-400">
          <i class="fa-solid fa-triangle-exclamation text-lg mb-2 text-amber-500 block"></i>
          No commands found matching "${filterText}"
        </div>
      `;
      return;
    }
    
    filtered.forEach((cmd, idx) => {
      const item = document.createElement('div');
      item.className = `p-3 rounded-xl flex items-center gap-3 text-xs font-medium cursor-none transition-all ${
        idx === focusedIndex 
          ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 border-l-4 border-teal-500 pl-2' 
          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40'
      }`;
      
      item.innerHTML = `
        <i class="fa-solid ${cmd.icon} w-4 text-center"></i>
        <span>${cmd.title}</span>
        <span class="ml-auto text-[9px] opacity-40 font-mono">Action</span>
      `;
      
      item.addEventListener('click', () => {
        cmd.action();
        closeCommandPalette();
      });
      
      commandList.appendChild(item);
    });
  }
  
  function openCommandPalette() {
    palette.classList.remove('opacity-0', 'pointer-events-none');
    palette.classList.add('opacity-100', 'pointer-events-auto');
    paletteInner.classList.remove('scale-95');
    paletteInner.classList.add('scale-100');
    focusedIndex = 0;
    renderCommands();
    setTimeout(() => searchInput.focus(), 100);
  }
  
  function closeCommandPalette() {
    palette.classList.add('opacity-0', 'pointer-events-none');
    palette.classList.remove('opacity-100', 'pointer-events-auto');
    paletteInner.classList.add('scale-95');
    paletteInner.classList.remove('scale-100');
    searchInput.value = '';
  }
  
  // Shortcuts
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      if (palette.classList.contains('opacity-0')) {
        openCommandPalette();
      } else {
        closeCommandPalette();
      }
    }
    
    if (e.key === 'Escape') {
      closeCommandPalette();
    }
    
    if (!palette.classList.contains('opacity-0')) {
      const items = commandList.querySelectorAll('.p-3');
      if (items.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          focusedIndex = (focusedIndex + 1) % items.length;
          renderCommands(searchInput.value);
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          focusedIndex = (focusedIndex - 1 + items.length) % items.length;
          renderCommands(searchInput.value);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const activeItem = items[focusedIndex];
          if (activeItem) activeItem.click();
        }
      }
    }
  });
  
  searchInput.addEventListener('input', () => {
    focusedIndex = 0;
    renderCommands(searchInput.value);
  });
  
  if (commandBtn) {
    commandBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCommandPalette();
    });
  }
  
  palette.addEventListener('click', (e) => {
    if (e.target === palette) {
      closeCommandPalette();
    }
  });
  
  // Initialize Palette Style Hub Drawer
  initStyleHub();
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    if (window.lenisScrollInstance) {
      window.lenisScrollInstance.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

function toggleThemeAction() {
  const toggleBtn = document.querySelector('.theme-toggle-btn');
  if (toggleBtn) toggleBtn.click();
}

function toggleStyleHub() {
  const drawer = document.getElementById('palette-drawer');
  if (drawer) {
    const isClosed = drawer.classList.contains('translate-x-[320px]');
    if (isClosed) {
      drawer.classList.remove('translate-x-[320px]');
      drawer.classList.add('translate-x-0');
    } else {
      drawer.classList.add('translate-x-[320px]');
      drawer.classList.remove('translate-x-0');
    }
  }
}

function initStyleHub() {
  const drawer = document.getElementById('palette-drawer');
  const paletteBtn = document.getElementById('dock-palette-btn');
  const closeBtn = document.getElementById('close-palette-btn');
  const paletteButtons = document.querySelectorAll('.palette-btn');
  const modeButtons = document.querySelectorAll('.mode-btn');
  
  if (paletteBtn && drawer) {
    paletteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleStyleHub();
    });
  }
  
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      drawer.classList.add('translate-x-[320px]');
    });
  }
  
  // Close drawer clicking outside
  document.addEventListener('click', (e) => {
    if (drawer && !drawer.contains(e.target) && paletteBtn && !paletteBtn.contains(e.target)) {
      drawer.classList.add('translate-x-[320px]');
    }
  });
  
  paletteButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedTheme = btn.getAttribute('data-theme');
      if (selectedTheme) {
        document.documentElement.setAttribute('data-palette', selectedTheme);
        localStorage.setItem('color-palette', selectedTheme);
        
        // Spawn success toast
        showToast(`Theme changed to ${selectedTheme.toUpperCase()}!`, 'success');
        
        // Update radar chart colors if initialized
        if (window.updateRadarChartColors) {
          window.updateRadarChartColors();
        }
      }
    });
  });

  // Display mode switcher buttons
  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mode');
      if (mode) {
        document.documentElement.classList.add('theme-transitioning');
        applyThemeMode(mode);
        showToast(`Display mode set to ${mode.toUpperCase()}!`, 'success');
        setTimeout(() => {
          document.documentElement.classList.remove('theme-transitioning');
        }, 500);
      }
    });
  });

  // Apply initial active button highlight on load
  const savedTheme = localStorage.getItem('theme') || 'dark';
  applyThemeMode(savedTheme);
}

/* ==========================================
   15. CUSTOM RIGHT-CLICK CONTEXT MENU
   ========================================== */
function initContextMenu() {
  const menu = document.getElementById('custom-context-menu');
  if (!menu) return;
  
  window.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    
    // Prevent context menu on form inputs
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
      return;
    }
    
    const posX = e.clientX;
    const posY = e.clientY;
    
    const menuWidth = 210;
    const menuHeight = 240;
    const x = posX + menuWidth > window.innerWidth ? window.innerWidth - menuWidth - 10 : posX;
    const y = posY + menuHeight > window.innerHeight ? window.innerHeight - menuHeight - 10 : posY;
    
    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
    menu.classList.remove('opacity-0', 'scale-95', 'pointer-events-none');
    menu.classList.add('opacity-100', 'scale-100', 'pointer-events-auto');
  });
  
  window.addEventListener('click', () => {
    menu.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
  });
  
  // Item Action Bindings
  const menuItems = menu.querySelectorAll('.context-menu-item');
  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      const action = item.getAttribute('data-action');
      if (action === 'home') scrollToSection('home');
      else if (action === 'about') scrollToSection('about');
      else if (action === 'projects') scrollToSection('projects');
      else if (action === 'contact') scrollToSection('contact');
      else if (action === 'theme') toggleThemeAction();
      else if (action === 'palette') toggleStyleHub();
      else if (action === 'command') {
        const palette = document.getElementById('command-palette');
        if (palette) {
          palette.classList.remove('opacity-0', 'pointer-events-none');
          palette.classList.add('opacity-100', 'pointer-events-auto');
          const searchInput = document.getElementById('command-search-input');
          if (searchInput) searchInput.focus();
        }
      }
    });
  });
}

/* ==========================================
   16. TOAST NOTIFICATIONS SYSTEM
   ========================================== */
function initToastSystem() {
  window.showToast = function(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast-element p-4 rounded-xl shadow-xl flex items-center gap-3 border transition-all duration-300 transform translate-y-4 opacity-0';
    
    let icon = 'fa-circle-info text-teal-500';
    let bg = 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md';
    let borderColor = 'border-slate-100 dark:border-slate-800';
    
    if (type === 'success') {
      icon = 'fa-circle-check text-emerald-500';
      borderColor = 'border-emerald-100/55 dark:border-emerald-950/50';
    } else if (type === 'warning') {
      icon = 'fa-circle-exclamation text-amber-500';
      borderColor = 'border-amber-100/55 dark:border-amber-950/50';
    }
    
    toast.innerHTML = `
      <i class="fa-solid ${icon} text-lg shrink-0"></i>
      <span class="text-xs font-semibold text-slate-800 dark:text-slate-100">${message}</span>
      <button class="ml-auto text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-none"><i class="fa-solid fa-xmark text-[10px]"></i></button>
    `;
    
    toast.classList.add(...bg.split(' '), ...borderColor.split(' '));
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
    }, 50);
    
    const dismissToast = () => {
      toast.classList.add('translate-y-[-12px]', 'opacity-0', 'scale-95');
      setTimeout(() => toast.remove(), 300);
    };
    
    const timer = setTimeout(dismissToast, 4000);
    
    toast.querySelector('button').addEventListener('click', (e) => {
      e.stopPropagation();
      clearTimeout(timer);
      dismissToast();
    });
  };
}

function showToast(message, type = 'info') {
  if (window.showToast) {
    window.showToast(message, type);
  }
}

/* ==========================================
   17. RESUME PREVIEW MODAL
   ========================================== */
function initResumePreviewModal() {
  const modal = document.getElementById('resume-preview-modal');
  const inner = document.getElementById('resume-modal-inner');
  const closeBtn = document.getElementById('close-resume-modal');
  const printBtn = document.getElementById('resume-print-btn');
  
  if (!modal) return;
  
  window.openResumePreviewModal = function() {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('opacity-100', 'pointer-events-auto');
    inner.classList.remove('scale-95');
    inner.classList.add('scale-100');
    showToast('CV Preview loaded successfully!', 'success');
  };
  
  window.closeResumePreviewModal = function() {
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.classList.remove('opacity-100', 'pointer-events-auto');
    inner.classList.add('scale-95');
    inner.classList.remove('scale-100');
  };
  
  const resumeLinks = document.querySelectorAll('a[href*="resume.pdf"]');
  resumeLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      if (link.id === 'resume-modal-download-btn' || link.hasAttribute('data-force-download')) {
        return;
      }
      e.preventDefault();
      window.openResumePreviewModal();
    });
  });
  
  if (closeBtn) {
    closeBtn.addEventListener('click', window.closeResumePreviewModal);
  }
  
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      window.closeResumePreviewModal();
    }
  });
  
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      const printContents = document.getElementById('resume-print-area').innerHTML;
      
      const printWindow = window.open('', '_blank');
      printWindow.document.write(`
        <html>
          <head>
            <title>Alex Carter - Resume</title>
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
            <style>
              body {
                font-family: 'Inter', sans-serif;
                color: #1e293b;
                line-height: 1.6;
                padding: 40px;
                max-width: 800px;
                margin: 0 auto;
              }
              h1 { font-size: 28px; font-weight: 700; margin-bottom: 5px; color: #0d9488; }
              h2 { font-size: 18px; font-weight: 600; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; margin-top: 30px; color: #1e293b; }
              h3 { font-size: 14px; font-weight: 600; margin-bottom: 2px; }
              .header-meta { font-size: 12px; color: #64748b; margin-bottom: 20px; }
              .job { margin-bottom: 15px; }
              .job-header { display: flex; justify-content: space-between; font-weight: 500; font-size: 13px; }
              .date { color: #0d9488; font-weight: 600; }
              p, li { font-size: 13px; color: #475569; }
              ul { padding-left: 20px; margin-top: 5px; }
              @media print {
                body { padding: 0; }
                button { display: none; }
              }
            </style>
          </head>
          <body>
            ${printContents}
            <script>
              window.onload = function() {
                window.print();
                setTimeout(() => window.close(), 500);
              }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    });
  }
}

/* ==========================================
   18. LENIS SMOOTH SCROLLING
   ========================================== */
function initLenisSmoothScroll() {
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1.1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });
    
    window.lenisScrollInstance = lenis;
    
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    
    if (typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', () => {
        ScrollTrigger.update();
      });
    }
  }
}

/* ==========================================
   19. GSAP SCROLLTRIGGER ANIMATIONS
   ========================================== */
function initGSAPScrollAnimations() {
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    
    // Project cards are handled via the high-performance GPU-accelerated CSS reveal classes and filter animations
    
    gsap.to('.aurora-mesh', {
      x: 'random(-50, 50)',
      y: 'random(-50, 50)',
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.5
    });
  }
}

/* ==========================================
   20. THREE.JS HERO 3D SCENE
   ========================================== */
function initThreeHero() {
  const container = document.getElementById('three-hero-container');
  if (!container || typeof THREE === 'undefined') return;
  
  const width = container.clientWidth;
  const height = container.clientHeight;
  
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
  camera.position.z = 12;
  
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  
  const group = new THREE.Group();
  scene.add(group);
  
  const geometry = new THREE.BufferGeometry();
  const particleCount = 200;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  
  const primaryColor = new THREE.Color('#14b8a6');
  const accentColor = new THREE.Color('#f59e0b');
  
  for (let i = 0; i < particleCount; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = 4.5 + Math.random() * 0.8;
    
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
    
    const mixRatio = Math.random();
    const c = new THREE.Color().copy(primaryColor).lerp(accentColor, mixRatio);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  
  const pointsMaterial = new THREE.PointsMaterial({
    size: 0.12,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending
  });
  
  const points = new THREE.Points(geometry, pointsMaterial);
  group.add(points);
  
  const sphereGeo = new THREE.IcosahedronGeometry(4.8, 1);
  const sphereMat = new THREE.MeshBasicMaterial({
    color: 0x14b8a6,
    wireframe: true,
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending
  });
  const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
  group.add(sphereMesh);
  
  let targetRotationX = 0;
  let targetRotationY = 0;
  let mouseX = 0;
  let mouseY = 0;
  
  window.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / width) * 2 - 1;
    mouseY = -((e.clientY - rect.top) / height) * 2 + 1;
    
    targetRotationX = mouseY * 0.35;
    targetRotationY = mouseX * 0.35;
  }, { passive: true });
  
  function animate() {
    requestAnimationFrame(animate);
    
    group.rotation.y += 0.0015;
    group.rotation.x += 0.0005;
    
    group.rotation.x += (targetRotationX - group.rotation.x) * 0.05;
    group.rotation.y += (targetRotationY - group.rotation.y) * 0.05;
    
    renderer.render(scene, camera);
  }
  animate();
  
  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  resizeObserver.observe(container);
  
  window.updateRadarChartColors = () => {
    const p = document.documentElement.getAttribute('data-palette') || 'teal';
    let hex = '#14b8a6';
    if (p === 'indigo') hex = '#6366f1';
    else if (p === 'rose') hex = '#f43f5e';
    else if (p === 'amber') hex = '#f59e0b';
    
    const newColor = new THREE.Color(hex);
    sphereMat.color.copy(newColor);
  };
}

/* ==========================================
   21. HTML5 CANVAS SKILL RADAR CHART
   ========================================== */
function initSkillRadar() {
  const canvas = document.getElementById('skill-radar-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  const skills = [
    { name: 'Core Engine', value: 92 },
    { name: 'Interactivity', value: 95 },
    { name: 'Architecture', value: 88 },
    { name: 'Cloud APIs', value: 85 },
    { name: 'Typography', value: 90 }
  ];
  
  const axisCount = skills.length;
  
  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const size = canvas.parentElement.clientWidth;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);
    drawRadar(size);
  }
  
  function drawRadar(size) {
    const center = size / 2;
    const radius = size * 0.35;
    ctx.clearRect(0, 0, size, size);
    
    const isDark = document.documentElement.classList.contains('dark');
    const accentTheme = document.documentElement.getAttribute('data-palette') || 'teal';
    
    let activeColor = 'rgba(20, 184, 166, 0.45)';
    let activeStroke = '#14b8a6';
    if (accentTheme === 'indigo') { activeColor = 'rgba(99, 102, 241, 0.45)'; activeStroke = '#6366f1'; }
    else if (accentTheme === 'rose') { activeColor = 'rgba(244, 63, 94, 0.45)'; activeStroke = '#f43f5e'; }
    else if (accentTheme === 'amber') { activeColor = 'rgba(245, 158, 11, 0.45)'; activeStroke = '#f59e0b'; }
    
    const labelColor = isDark ? '#94a3b8' : '#475569';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.07)' : 'rgba(0, 0, 0, 0.07)';
    
    const rings = 4;
    for (let r = 1; r <= rings; r++) {
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(center, center, (radius / rings) * r, 0, Math.PI * 2);
      ctx.stroke();
    }
    
    ctx.font = 'bold 9px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    skills.forEach((skill, i) => {
      const angle = (Math.PI * 2 / axisCount) * i - Math.PI / 2;
      const ax = center + radius * Math.cos(angle);
      const ay = center + radius * Math.sin(angle);
      
      ctx.strokeStyle = gridColor;
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.lineTo(ax, ay);
      ctx.stroke();
      
      const lx = center + (radius + 15) * Math.cos(angle);
      const ly = center + (radius + 15) * Math.sin(angle);
      ctx.fillStyle = labelColor;
      ctx.fillText(skill.name, lx, ly);
    });
    
    ctx.beginPath();
    skills.forEach((skill, i) => {
      const angle = (Math.PI * 2 / axisCount) * i - Math.PI / 2;
      const dist = (skill.value / 100) * radius;
      const x = center + dist * Math.cos(angle);
      const y = center + dist * Math.sin(angle);
      
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    
    ctx.fillStyle = activeColor;
    ctx.fill();
    ctx.strokeStyle = activeStroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  
  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.updateRadarChartColors = resize;
}

/* ==========================================
   22. PROJECTS REAL-TIME FILTER & SEARCH ENGINE
   ========================================== */
function initProjectFilteringAndSearch() {
  const searchInput = document.getElementById('project-search');
  const filterButtons = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  if (projectCards.length === 0) return;
  
  let activeFilter = 'all';
  let searchQuery = '';
  
  function applyFilterAndSearch() {
    projectCards.forEach(card => {
      const category = card.getAttribute('data-category') || '';
      const title = card.querySelector('h3').textContent.toLowerCase();
      const desc = card.querySelector('p').textContent.toLowerCase();
      
      const matchesFilter = activeFilter === 'all' || category === activeFilter;
      const matchesSearch = title.includes(searchQuery) || desc.includes(searchQuery);
      
      // Clear any pending timeout for this card to prevent race conditions
      if (card.dataset.timeoutId) {
        clearTimeout(parseInt(card.dataset.timeoutId, 10));
        card.removeAttribute('data-timeoutId');
      }
      
      if (matchesFilter && matchesSearch) {
        card.style.display = 'flex';
        // Force reflow to ensure the transition from display: none works smoothly
        void card.offsetHeight;
        
        const timeoutId = setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1) translateY(0)';
          card.removeAttribute('data-timeoutId');
        }, 10);
        card.setAttribute('data-timeoutId', timeoutId.toString());
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95) translateY(10px)';
        
        const timeoutId = setTimeout(() => {
          card.style.display = 'none';
          card.removeAttribute('data-timeoutId');
        }, 300);
        card.setAttribute('data-timeoutId', timeoutId.toString());
      }
    });
  }
  
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value.toLowerCase().trim();
      applyFilterAndSearch();
    });
  }
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.getAttribute('data-filter') || 'all';
      applyFilterAndSearch();
    });
  });

  // Run once initially to ensure all matching project cards are visible on load
  applyFilterAndSearch();
}

/* ==========================================
   23. LIVE GITHUB ACTIVITY & PORTFOLIO REPOS
   ========================================== */
function initGitHubIntegration() {
  const container = document.getElementById('github-repos-container');
  const graphContainer = document.getElementById('github-graph-container');
  
  if (!container) return;
  
  const fallbackRepos = [
    { name: 'CloudSync-Core', description: 'Enterprise Node sync framework featuring WebSockets metrics reporting and cluster load balancers.', stars: 124, forks: 34, lang: 'TypeScript' },
    { name: 'EcoSphere-App', description: 'Raspberry Pi IoT telemetry client interfacing serverless queues and real-time visualization dials.', stars: 95, forks: 12, lang: 'JavaScript' }
  ];
  
  function renderRepos(repos) {
    container.innerHTML = '';
    repos.forEach(repo => {
      const card = document.createElement('div');
      card.className = 'p-6 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/80 hover:shadow-xl transition-all duration-300 flex flex-col justify-between';
      card.innerHTML = `
        <div>
          <div class="flex items-center gap-2 mb-2">
            <i class="fa-solid fa-book text-xs text-teal-600 dark:text-teal-400"></i>
            <h4 class="font-display font-bold text-sm text-slate-900 dark:text-white">${repo.name}</h4>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-4">${repo.description}</p>
        </div>
        <div class="flex items-center gap-4 text-[10px] font-mono text-slate-500 dark:text-slate-400">
          <span class="flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-teal-500"></span> ${repo.lang}</span>
          <span class="flex items-center gap-1"><i class="fa-solid fa-star text-amber-500"></i> ${repo.stars}</span>
          <span class="flex items-center gap-1"><i class="fa-solid fa-code-fork"></i> ${repo.forks}</span>
        </div>
      `;
      container.appendChild(card);
    });
  }
  
  fetch('https://api.github.com/users/alexcarter/repos?sort=updated&per_page=2')
    .then(res => {
      if (!res.ok) throw new Error();
      return res.json();
    })
    .then(data => {
      if (data && data.length > 0) {
        const mapped = data.slice(0, 2).map(r => ({
          name: r.name,
          description: r.description || 'Open source collaboration repository.',
          stars: r.stargazers_count,
          forks: r.forks_count,
          lang: r.language || 'HTML'
        }));
        renderRepos(mapped);
      } else {
        renderRepos(fallbackRepos);
      }
    })
    .catch(() => {
      renderRepos(fallbackRepos);
    });
    
  if (graphContainer) {
    graphContainer.innerHTML = '';
    const contributionValues = [0, 1, 3, 2, 4, 1, 0, 2, 3, 1, 0, 4, 2, 3, 0, 1, 2, 4, 3, 0, 2, 1, 4, 3, 0, 1, 2];
    
    for (let w = 0; w < 32; w++) {
      const col = document.createElement('div');
      col.className = 'flex flex-col gap-1 shrink-0';
      
      for (let d = 0; d < 7; d++) {
        const dot = document.createElement('span');
        const level = contributionValues[Math.floor(Math.random() * contributionValues.length)];
        
        let color = 'bg-slate-100 dark:bg-slate-800';
        if (level === 1) color = 'bg-emerald-100 dark:bg-emerald-950/40';
        else if (level === 2) color = 'bg-emerald-300 dark:bg-emerald-800/60';
        else if (level === 3) color = 'bg-emerald-500 dark:bg-emerald-600';
        else if (level === 4) color = 'bg-emerald-700 dark:bg-emerald-400';
        
        dot.className = `w-2 h-2 rounded-[1.5px] transition-all hover:scale-125 ${color}`;
        col.appendChild(dot);
      }
      graphContainer.appendChild(col);
    }
  }
}

/* ==========================================
   24. FAQ ACCORDION TRANSITIONS
   ========================================== */
function initFAQAccordion() {
  const triggers = document.querySelectorAll('.faq-trigger');
  
  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest('.faq-item');
      const content = parent.querySelector('.faq-content');
      const icon = trigger.querySelector('.faq-icon-wrapper i');
      
      const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';
      
      document.querySelectorAll('.faq-content').forEach(el => {
        el.style.maxHeight = '0px';
        const item = el.closest('.faq-item');
        item.querySelector('.faq-icon-wrapper i').className = 'fa-solid fa-plus';
        item.classList.remove('border-teal-500/30', 'bg-teal-50/10', 'dark:bg-teal-950/10');
      });
      
      if (!isOpen) {
        content.style.maxHeight = `${content.scrollHeight}px`;
        icon.className = 'fa-solid fa-minus';
        parent.classList.add('border-teal-500/30', 'bg-teal-50/10', 'dark:bg-teal-950/10');
      }
    });
  });
}

/* ==========================================
   25. VISITOR COUNTER PERSISTENCE
   ========================================== */
function initVisitorCounter() {
  let count = parseInt(localStorage.getItem('portfolio-visits') || '104', 10);
  count++;
  localStorage.setItem('portfolio-visits', count);
  
  showToast(`Welcome! You are visitor #${count} to this portfolio.`, 'info');
}

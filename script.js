/**
 * AIML Deemed to be University - AIML Department Website
 * Core Interactive Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  // === 1. Toast Notifications System ===
  const toastContainer = document.createElement('div');
  toastContainer.id = 'toast-container';
  document.body.appendChild(toastContainer);

  window.showToast = function(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
      </svg>
      <span>${message}</span>
    `;
    toastContainer.appendChild(toast);
    
    // Auto remove toast
    setTimeout(() => {
      toast.style.animation = 'toast-in 0.4s ease reverse forwards';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  };

  // === 2. Loading Screen Handler ===
  const loadingScreen = document.getElementById('loading-screen');
  if (loadingScreen) {
    window.addEventListener('load', () => {
      loadingScreen.style.opacity = '0';
      loadingScreen.style.visibility = 'hidden';
      
      // Welcome toast notification
      setTimeout(() => {
        showToast('Welcome to AIML Deemed to be University!');
      }, 800);
    });
  }

  // === 3. Sticky Navigation & Scroll Progress ===
  const header = document.querySelector('header');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      if (backToTop) backToTop.classList.add('show');
    } else {
      if (backToTop) backToTop.classList.remove('show');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // === 4. Hamburger Menu (Mobile Navigation) ===
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('open');
    });

    // Close menu when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('open');
      });
    });
  }

  // === 5. Dark Mode Switcher ===
  const themeToggle = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme-preference');

  if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
  } else {
    // Default to system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      let targetTheme = theme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', targetTheme);
      localStorage.setItem('theme-preference', targetTheme);
      showToast(`Switched to ${targetTheme === 'dark' ? 'Dark' : 'Light'} Mode`);
    });
  }

  // === 6. Automatic Hero Slider ===
  const slides = document.querySelectorAll('.slide');
  const indicatorsContainer = document.querySelector('.slider-indicators');
  const prevBtn = document.querySelector('.slider-arrow-left');
  const nextBtn = document.querySelector('.slider-arrow-right');
  let currentSlide = 0;
  let slideInterval;

  if (slides.length > 0) {
    // Initialize indicators
    slides.forEach((_, idx) => {
      const indicator = document.createElement('div');
      indicator.className = `indicator ${idx === 0 ? 'active' : ''}`;
      indicator.addEventListener('click', () => goToSlide(idx));
      indicatorsContainer.appendChild(indicator);
    });

    const indicators = document.querySelectorAll('.indicator');

    const updateSlider = () => {
      slides.forEach((slide, idx) => {
        if (idx === currentSlide) {
          slide.classList.add('active');
          indicators[idx].classList.add('active');
        } else {
          slide.classList.remove('active');
          indicators[idx].classList.remove('active');
        }
      });
    };

    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlider();
    };

    const prevSlide = () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      updateSlider();
    };

    const goToSlide = (idx) => {
      currentSlide = idx;
      updateSlider();
      resetInterval();
    };

    const startInterval = () => {
      slideInterval = setInterval(nextSlide, 5000);
    };

    const resetInterval = () => {
      clearInterval(slideInterval);
      startInterval();
    };

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetInterval(); });

    startInterval();
  }

  // === 7. Live Countdown Timer ===
  const countdownElements = document.querySelectorAll('.countdown-container');
  if (countdownElements.length > 0) {
    // Set upcoming event countdown to 30 days from now dynamically so it is always active
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      countdownElements.forEach(container => {
        const daysVal = container.querySelector('.days-val');
        const hoursVal = container.querySelector('.hours-val');
        const minutesVal = container.querySelector('.minutes-val');
        const secondsVal = container.querySelector('.seconds-val');

        if (daysVal) daysVal.innerText = String(days).padStart(2, '0');
        if (hoursVal) hoursVal.innerText = String(hours).padStart(2, '0');
        if (minutesVal) minutesVal.innerText = String(minutes).padStart(2, '0');
        if (secondsVal) secondsVal.innerText = String(seconds).padStart(2, '0');
      });

      if (distance < 0) {
        clearInterval(timerInterval);
        countdownElements.forEach(container => {
          container.innerHTML = '<span style="color: var(--accent-primary); font-weight:700">Event is Live!</span>';
        });
      }
    };

    const timerInterval = setInterval(updateCountdown, 1000);
    updateCountdown(); // Run immediately
  }

  // === 8. Statistics Counter Animation ===
  const statsSection = document.querySelector('.stats-grid');
  if (statsSection) {
    const statsNumbers = document.querySelectorAll('.stat-number');
    let counted = false;

    const countUp = (element) => {
      const target = parseInt(element.getAttribute('data-target'), 10);
      const suffix = element.getAttribute('data-suffix') || '';
      let current = 0;
      const duration = 2000; // 2 seconds
      const steps = 50;
      const stepValue = target / steps;
      const intervalTime = duration / steps;

      const timer = setInterval(() => {
        current += stepValue;
        if (current >= target) {
          element.innerText = Math.round(target) + suffix;
          clearInterval(timer);
        } else {
          element.innerText = Math.round(current) + suffix;
        }
      }, intervalTime);
    };

    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          statsNumbers.forEach(num => countUp(num));
          counted = true;
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  }

  // === 9. Accordion FAQ Handler ===
  document.querySelectorAll('.faq-header').forEach(header => {
    header.addEventListener('click', () => {
      const faqItem = header.parentElement;
      const body = faqItem.querySelector('.faq-body');
      
      const isActive = faqItem.classList.contains('active');
      
      // Close all open FAQs
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-body').style.maxHeight = null;
      });

      if (!isActive) {
        faqItem.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // === 10. Scroll Animations Observer ===
  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        animationObserver.unobserve(entry.target); // Trigger once
      }
    });
  }, { threshold: 0.15 });

  const animClasses = [
    '.animate-fade-in',
    '.animate-zoom-in',
    '.animate-slide-up',
    '.animate-slide-left'
  ];

  animClasses.forEach(cls => {
    document.querySelectorAll(cls).forEach(el => {
      animationObserver.observe(el);
    });
  });

  // === 11. Custom Lightbox Gallery ===
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('gallery-lightbox');
  
  if (galleryItems.length > 0 && lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevArrow = lightbox.querySelector('.lightbox-arrow-left');
    const nextArrow = lightbox.querySelector('.lightbox-arrow-right');
    let activeImageIndex = 0;
    
    // Store image elements for navigation
    const imagesList = Array.from(galleryItems).map(item => item.querySelector('img'));

    const openLightbox = (index) => {
      activeImageIndex = index;
      lightboxImg.src = imagesList[activeImageIndex].src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto';
    };

    const nextImage = (e) => {
      if (e) e.stopPropagation();
      activeImageIndex = (activeImageIndex + 1) % imagesList.length;
      lightboxImg.src = imagesList[activeImageIndex].src;
    };

    const prevImage = (e) => {
      if (e) e.stopPropagation();
      activeImageIndex = (activeImageIndex - 1 + imagesList.length) % imagesList.length;
      lightboxImg.src = imagesList[activeImageIndex].src;
    };

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => openLightbox(index));
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (nextArrow) nextArrow.addEventListener('click', nextImage);
    if (prevArrow) prevArrow.addEventListener('click', prevImage);
    
    // Close on overlay click
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    });
  }

  // === 12. Local Storage Form Auto-Draft & Submission ===
  const contactForm = document.getElementById('contact-form');
  const admissionForm = document.getElementById('admission-form');

  const enableFormDrafts = (form, storageKey) => {
    if (!form) return;
    
    // Load drafts
    const savedDraft = JSON.parse(localStorage.getItem(storageKey));
    if (savedDraft) {
      Object.keys(savedDraft).forEach(name => {
        const input = form.querySelector(`[name="${name}"]`);
        if (input) input.value = savedDraft[name];
      });
    }

    // Auto save drafts on typing
    form.addEventListener('input', () => {
      const formData = new FormData(form);
      const draftObj = {};
      formData.forEach((val, key) => {
        // Don't save files or passwords
        if (form.querySelector(`[name="${key}"]`).type !== 'file') {
          draftObj[key] = val.toString();
        }
      });
      localStorage.setItem(storageKey, JSON.stringify(draftObj));
    });
  };

  enableFormDrafts(contactForm, 'contact-form-draft');
  enableFormDrafts(admissionForm, 'admission-form-draft');

  // General Validation Helper
  const validateForm = (form) => {
    let isValid = true;
    const inputs = form.querySelectorAll('[required]');
    
    inputs.forEach(input => {
      const group = input.closest('.form-group');
      if (!input.value.trim()) {
        isValid = false;
        if (group) group.classList.add('has-error');
      } else {
        if (group) group.classList.remove('has-error');
      }

      // Email regex check
      if (input.type === 'email' && input.value.trim()) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(input.value.trim())) {
          isValid = false;
          if (group) group.classList.add('has-error');
        }
      }

      // Phone length check
      if (input.type === 'tel' && input.value.trim()) {
        const phonePattern = /^\d{10}$/;
        if (!phonePattern.test(input.value.trim().replace(/\D/g, ''))) {
          isValid = false;
          if (group) group.classList.add('has-error');
        }
      }
    });

    return isValid;
  };

  // Form Submit Listeners
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validateForm(contactForm)) {
        showToast('✔ Thank You for Contacting Us');
        localStorage.removeItem('contact-form-draft');
        contactForm.reset();
      } else {
        showToast('Please fix the errors in the contact form.');
      }
    });
  }

  if (admissionForm) {
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validateForm(admissionForm)) {
        showToast('✔ Admission Form Submitted Successfully');
        localStorage.removeItem('admission-form-draft');
        admissionForm.reset();
      } else {
        showToast('Please fill all required fields correctly.');
      }
    });
  }

  // Simulated Brochure Download Trigger
  const brochureBtn = document.getElementById('download-brochure');
  if (brochureBtn) {
    brochureBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('✔ Brochure Download Started');
    });
  }

  // === 13. Search Filters ===
  // Faculty live search
  const searchFacultyInput = document.getElementById('search-faculty');
  const filterFacultyDept = document.getElementById('filter-faculty-dept');
  const facultyCards = document.querySelectorAll('.faculty-card');

  const filterFaculty = () => {
    const query = searchFacultyInput ? searchFacultyInput.value.toLowerCase() : '';
    const deptFilter = filterFacultyDept ? filterFacultyDept.value.toLowerCase() : '';

    facultyCards.forEach(card => {
      const name = card.querySelector('h3').innerText.toLowerCase();
      const qualification = card.querySelector('.faculty-details-list').innerText.toLowerCase();
      const cardDept = card.getAttribute('data-department').toLowerCase();

      const matchesQuery = name.includes(query) || qualification.includes(query);
      const matchesDept = !deptFilter || cardDept === deptFilter;

      if (matchesQuery && matchesDept) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  };

  if (searchFacultyInput) searchFacultyInput.addEventListener('input', filterFaculty);
  if (filterFacultyDept) filterFacultyDept.addEventListener('change', filterFaculty);

  // Departments learn more analytics trigger
  document.querySelectorAll('.btn-learn-more').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const deptName = btn.getAttribute('data-dept');
      if (deptName) {
        localStorage.setItem('last-viewed-department', deptName);
      }
    });
  });

  // Display welcome banner on Department page if preference exists
  const lastDeptDisplay = document.getElementById('last-viewed-alert');
  const savedDept = localStorage.getItem('last-viewed-department');
  if (lastDeptDisplay && savedDept) {
    lastDeptDisplay.innerHTML = `
      <div style="background-color: var(--bg-secondary); border-left: 4px solid var(--accent-primary); padding: 12px 20px; border-radius: 6px; font-weight: 500; font-size: 0.9rem; margin-bottom: 30px;">
        💡 Welcome back! Interested in more details about <strong>${savedDept}</strong>? Scroll down to check its curriculum.
      </div>
    `;
  }
});

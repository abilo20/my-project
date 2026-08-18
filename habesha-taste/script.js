/* ==========================================================================
   HABESHA TASTE RESTAURANT & CAFÉ - MAIN JAVASCRIPT
   Clean vanilla JS covering theme, slider, navigation, lightbox & forms.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. DARK MODE TOGGLE (WITH LOCALSTORAGE)
     ------------------------------------------------------------------------ */
  const themeToggleBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  
  // Retrieve saved theme or default to 'light'
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });

  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.className = 'fa-solid fa-sun';
    } else {
      themeIcon.className = 'fa-solid fa-moon';
    }
  }

  /* ------------------------------------------------------------------------
     2. MOBILE NAVIGATION HAMBURGER MENU
     ------------------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');

  hamburgerBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close nav menu when clicking outside or clicking any nav link
  document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  /* ------------------------------------------------------------------------
     3. MENU CATEGORY FILTERING
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuItems = document.querySelectorAll('.menu-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Manage active state on buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      menuItems.forEach(item => {
        if (filterValue === 'all' || item.classList.contains(filterValue)) {
          item.classList.remove('hide');
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. IMAGE GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  const galleryItems = document.querySelectorAll('.gallery-item img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('active');
    });
  });

  // Close lightbox on button click
  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });

  // Close lightbox when clicking outside image
  lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) {
      lightbox.classList.remove('active');
    }
  });

  /* ------------------------------------------------------------------------
     5. CUSTOMER REVIEWS SLIDER
     ------------------------------------------------------------------------ */
  const slides = document.querySelectorAll('.review-slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((slide, idx) => {
      slide.classList.remove('active');
      if (idx === index) {
        slide.classList.add('active');
      }
    });
  }

  nextBtn.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  });

  prevBtn.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  });

  /* ------------------------------------------------------------------------
     6. RESERVATION FORM VALIDATION
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById('bookingForm');
  const formAlert = document.getElementById('formAlert');

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Helper functions for validation
    const validateField = (id, errorId, condition) => {
      const field = document.getElementById(id);
      const parent = field.parentElement;
      if (condition) {
        parent.classList.add('invalid');
        isValid = false;
      } else {
        parent.classList.remove('invalid');
      }
    };

    const name = document.getElementById('resName').value.trim();
    const email = document.getElementById('resEmail').value.trim();
    const phone = document.getElementById('resPhone').value.trim();
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const guests = document.getElementById('resGuests').value;

    validateField('resName', 'nameError', name === '');
    validateField('resEmail', 'emailError', !email.includes('@') || !email.includes('.'));
    validateField('resPhone', 'phoneError', phone === '');
    validateField('resDate', 'dateError', date === '');
    validateField('resTime', 'timeError', time === '');
    validateField('resGuests', 'guestsError', guests === '');

    if (isValid) {
      formAlert.className = 'form-alert success';
      formAlert.textContent = `Thank you, ${name}! Your table reservation for ${guests} on ${date} at ${time} has been received.`;
      bookingForm.reset();

      setTimeout(() => {
        formAlert.style.display = 'none';
      }, 6000);
    }
  });

  /* ------------------------------------------------------------------------
     7. SCROLL ANIMATIONS (Intersection Observer)
     ------------------------------------------------------------------------ */
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  const observerOptions = {
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Trigger statistics counter animation when About Section is visible
        if (entry.target.contains(document.getElementById('statsSection'))) {
          animateStats();
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(el => observer.observe(el));

  /* ------------------------------------------------------------------------
     8. ANIMATED NUMERIC COUNTER FOR STATISTICS
     ------------------------------------------------------------------------ */
  let statsAnimated = false;

  function animateStats() {
    if (statsAnimated) return;
    statsAnimated = true;

    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
      const target = +stat.getAttribute('data-target');
      const increment = target / 100;
      let count = 0;

      const updateCount = () => {
        count += increment;
        if (count < target) {
          stat.innerText = Math.ceil(count);
          setTimeout(updateCount, 20);
        } else {
          stat.innerText = target;
        }
      };
      updateCount();
    });
  }

  /* ------------------------------------------------------------------------
     9. BACK TO TOP BUTTON
     ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

});

/**
 * Venite University - Core Portal Scripts
 * Handles preloader, counters, form validations, scroll features, and modal controls.
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Loading Screen Preloader Dismissal
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
      }, 800);
    });
    // Fallback if load event doesn't fire immediately
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
    }, 1500);
  }

  // 2. Sticky Navbar scroll effect
  const navbar = document.getElementById('main-navbar');
  if (navbar) {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled', 'shadow');
        navbar.classList.remove('py-4');
      } else {
        navbar.classList.remove('scrolled', 'shadow');
        navbar.classList.add('py-4');
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger immediately to check current state
  }

  // 3. Scroll to Top floating button
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 4. Counter increment animation
  const counters = document.querySelectorAll('.counter-value');
  const duration = 1500; // Animation duration in ms

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const start = 0;
      let startTimestamp = null;

      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const currentValue = Math.floor(progress * target);
        
        // Format with commas if target > 1000
        counter.innerText = target >= 1000 ? currentValue.toLocaleString() : currentValue;

        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          counter.innerText = target >= 1000 ? target.toLocaleString() : target;
        }
      };
      window.requestAnimationFrame(step);
    });
  };

  // Intersection Observer to trigger counter when it enters viewport
  const statsSection = document.getElementById('about-stats');
  if (statsSection && counters.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target); // Animate once
        }
      });
    }, { threshold: 0.1 });
    observer.observe(statsSection);
  }

  // 5. Contact Form Client-side Validation & Feedback
  const contactForm = document.getElementById('contactForm');
  const contactFeedback = document.getElementById('contactFeedback');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const message = document.getElementById('contactMessage').value.trim();
      
      let isValid = true;
      
      // Basic validation checks
      if (!name) {
        setInvalid('contactName', 'Please provide your full name');
        isValid = false;
      } else {
        setValid('contactName');
      }
      
      if (!email || !/\S+@\S+\.\S+/.test(email)) {
        setInvalid('contactEmail', 'Please enter a valid email address');
        isValid = false;
      } else {
        setValid('contactEmail');
      }
      
      if (!phone || !/^\+?[\d\s-]{8,15}$/.test(phone)) {
        setInvalid('contactPhone', 'Please provide a valid telephone number');
        isValid = false;
      } else {
        setValid('contactPhone');
      }
      
      if (!subject) {
        setInvalid('contactSubject', 'Please specify a subject');
        isValid = false;
      } else {
        setValid('contactSubject');
      }
      
      if (!message) {
        setInvalid('contactMessage', 'Write a message describing your inquiry');
        isValid = false;
      } else {
        setValid('contactMessage');
      }
      
      if (isValid) {
        // Mock submission loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>Sending Inquiry...`;
        
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          
          // Show beautiful feedback page
          contactForm.classList.add('d-none');
          contactFeedback.classList.remove('d-none');
        }, 1500);
      }
    });

    // Reset feedback click
    const resetFormBtn = document.getElementById('resetFormBtn');
    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        contactForm.reset();
        clearValidations(contactForm);
        contactForm.classList.remove('d-none');
        contactFeedback.classList.add('d-none');
      });
    }
  }

  // 6. Apply Admission Form Client-side Validation
  const applyForm = document.getElementById('applyForm');
  const applyFeedback = document.getElementById('applyFeedback');
  if (applyForm) {
    applyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('applyName').value.trim();
      const email = document.getElementById('applyEmail').value.trim();
      const phone = document.getElementById('applyPhone').value.trim();
      const programme = document.getElementById('applyProgramme').value;
      
      let isValid = true;
      
      if (!name) {
        setInvalid('applyName', 'Full name is required');
        isValid = false;
      } else {
        setValid('applyName');
      }
      
      if (!email || !/\S+@\S+\.\S+/.test(email)) {
        setInvalid('applyEmail', 'A valid email address is required');
        isValid = false;
      } else {
        setValid('applyEmail');
      }
      
      if (!phone || !/^\+?[\d\s-]{8,15}$/.test(phone)) {
        setInvalid('applyPhone', 'A valid phone number is required');
        isValid = false;
      } else {
        setValid('applyPhone');
      }
      
      if (isValid) {
        const submitBtn = applyForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>Processing...`;
        
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          
          // Generate simulated tracking admission ID
          const trackingId = `VU-2026-${Math.floor(100000 + Math.random() * 900000)}`;
          document.getElementById('feedbackTrackingId').innerText = trackingId;
          document.getElementById('feedbackStudentName').innerText = name;
          document.getElementById('feedbackProgrammeName').innerText = programme;
          document.getElementById('feedbackEmailName').innerText = email;
          
          applyForm.classList.add('d-none');
          applyFeedback.classList.remove('d-none');
        }, 1800);
      }
    });

    // Reset apply modal
    const resetApplyBtn = document.getElementById('resetApplyBtn');
    if (resetApplyBtn) {
      resetApplyBtn.addEventListener('click', () => {
        applyForm.reset();
        clearValidations(applyForm);
        applyForm.classList.remove('d-none');
        applyFeedback.classList.add('d-none');
        
        // Close Bootstrap Modal
        const applyModalEl = document.getElementById('applyModal');
        if (applyModalEl) {
          const modal = bootstrap.Modal.getInstance(applyModalEl);
          if (modal) modal.hide();
        }
      });
    }
  }

  // Helper validation functions
  function setInvalid(inputId, message) {
    const el = document.getElementById(inputId);
    if (el) {
      el.classList.add('is-invalid');
      el.classList.remove('is-valid');
      let feedback = el.nextElementSibling;
      if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.innerText = message;
      } else {
        // Create it if not exists
        feedback = document.createElement('div');
        feedback.className = 'invalid-feedback text-xs mt-1';
        feedback.innerText = message;
        el.parentNode.insertBefore(feedback, el.nextSibling);
      }
    }
  }

  function setValid(inputId) {
    const el = document.getElementById(inputId);
    if (el) {
      el.classList.add('is-valid');
      el.classList.remove('is-invalid');
    }
  }

  function clearValidations(formEl) {
    formEl.querySelectorAll('.form-control, .form-select').forEach(el => {
      el.classList.remove('is-valid', 'is-invalid');
    });
  }

  // 7. Active Navigation Link highlighting
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

});

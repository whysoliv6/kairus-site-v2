/* ============================================
   MODAL FUNCTIONS
   ============================================ */

function openBookModal() {
  const modal = document.getElementById('bookModal');
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeBookModal() {
  const modal = document.getElementById('bookModal');
  modal.classList.remove('show');
  document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
  const modal = document.getElementById('bookModal');
  if (event.target === modal) {
    closeBookModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeBookModal();
  }
});

/* ============================================
   FORM SUBMISSIONS
   ============================================ */

function handleBookingSubmit(event) {
  event.preventDefault();

  // Get form data
  const formData = new FormData(event.target);
  const name = event.target.elements[0].value;
  const email = event.target.elements[1].value;
  const title = event.target.elements[2].value;
  const message = event.target.elements[3].value;

  // Log the submission (in a real app, send to backend)
  console.log('Booking submission:', { name, email, title, message });

  // Show success message
  showNotification('Thanks for reaching out! I\'ll get back to you soon.');

  // Reset form
  event.target.reset();

  // Close modal
  closeBookModal();
}

function handleNewsletterSubmit(event) {
  event.preventDefault();

  const email = event.target.elements[0].value;

  // Log the submission
  console.log('Newsletter subscription:', { email });

  // Show success message
  showNotification('Successfully subscribed to the newsletter!');

  // Reset form
  event.target.reset();
}

/* ============================================
   NOTIFICATION SYSTEM
   ============================================ */

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 20px;
    background-color: rgb(0, 0, 0);
    color: white;
    padding: 16px 24px;
    border-radius: 50px;
    font-size: 14px;
    z-index: 101;
    animation: slideInFromRight 0.3s ease-out;
    box-shadow: rgba(0, 0, 0, 0.3) 0px 10px 30px;
  `;

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOutToRight 0.3s ease-out';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInFromRight {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideOutToRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

/* ============================================
   FAQ ACCORDION
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  const faqTriggers = document.querySelectorAll('.faq-trigger');

  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', function() {
      const faqItem = this.closest('.faq-item');
      const isActive = faqItem.classList.contains('active');

      // Close all other items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      // Toggle current item
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });

  /* ============================================
     SMOOTH SCROLL NAVIGATION
     ============================================ */

  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  /* ============================================
     INTERSECTION OBSERVER FOR ANIMATIONS
     ============================================ */

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    observer.observe(section);
  });

  /* ============================================
     SERVICE CARD INTERACTIONS
     ============================================ */

  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-15px)';
    });

    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  /* ============================================
     ACTIVE NAV LINK BASED ON SCROLL
     ============================================ */

  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  /* ============================================
     SCROLL ANIMATION FOR ELEMENTS
     ============================================ */

  const scrollElements = document.querySelectorAll('[data-animate]');

  const elementInView = (el, dividend = 1) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
      elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
    );
  };

  const elementOutofView = (el) => {
    const elementTop = el.getBoundingClientRect().top;
    return elementTop > (window.innerHeight || document.documentElement.clientHeight);
  };

  const displayScrollElements = () => {
    scrollElements.forEach((element) => {
      if (elementInView(element, 1.25)) {
        element.classList.add('scrolled');
      } else if (elementOutofView(element)) {
        element.classList.remove('scrolled');
      }
    });
  };

  window.addEventListener('scroll', () => {
    displayScrollElements();
  });

  /* ============================================
     PARALLAX EFFECT ON BACKGROUND
     ============================================ */

  const bgOverlay = document.querySelector('.bg-overlay');

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    bgOverlay.style.transform = `translateY(${scrolled * 0.5}px)`;
  });

  /* ============================================
     MARQUEE ANIMATION INITIALIZATION
     ============================================ */

  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    // Clone items for infinite loop
    const items = marqueeTrack.querySelectorAll('.marquee-item');
    items.forEach(item => {
      const clone = item.cloneNode(true);
      marqueeTrack.appendChild(clone);
    });
  }

  /* ============================================
     SMOOTH COUNTER ANIMATION FOR NUMBERS
     ============================================ */

  function animateCounter(element, target, duration = 2000) {
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    };

    updateCounter();
  }

  /* ============================================
     CLICK OUTSIDE MODAL TO CLOSE
     ============================================ */

  const modal = document.getElementById('bookModal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeBookModal();
      }
    });
  }

  /* ============================================
     PROFILE GROUP CLICK TO OPEN BIO
     ============================================ */

  const profileGroup = document.querySelector('.profile-group');
  if (profileGroup) {
    profileGroup.addEventListener('click', function() {
      showBioModal();
    });
  }

  /* ============================================
     PREVENT MULTIPLE FORM SUBMISSIONS
     ============================================ */

  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function() {
      const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton) {
        submitButton.disabled = true;
        setTimeout(() => {
          submitButton.disabled = false;
        }, 1000);
      }
    });
  });

  /* ============================================
     LAZY LOAD IMAGES
     ============================================ */

  const images = document.querySelectorAll('img');

  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.style.opacity = '1';
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.3s ease';
    imageObserver.observe(img);
  });
});

/* ============================================
   BIO MODAL FUNCTION
   ============================================ */

function showBioModal() {
  const bioContent = `
    <div class="bio-modal-content">
      <h3>About Me</h3>
      <p>Hi! I'm Jax Orion, a passionate web designer and developer with a love for creating beautiful digital experiences.</p>

      <h4 style="margin-top: 30px; margin-bottom: 15px;">Experience</h4>
      <ul style="list-style: none; padding: 0;">
        <li style="margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #ebeced;">
          <strong>Freelance Web Developer & UI/UX Designer</strong><br>
          <small>2020 – Present</small><br>
          <p style="font-size: 14px; margin: 5px 0 0;">Creating stunning digital experiences for startups and established brands.</p>
        </li>
        <li style="margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #ebeced;">
          <strong>Framer Developer & Prototyping Specialist</strong><br>
          <small>2021 – Present</small><br>
          <p style="font-size: 14px; margin: 5px 0 0;">Building interactive prototypes and production-ready Framer websites.</p>
        </li>
        <li style="margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #ebeced;">
          <strong>Creative Designer at Innovise</strong><br>
          <small>2018 – 2020</small><br>
          <p style="font-size: 14px; margin: 5px 0 0;">Led design initiatives for digital transformation projects.</p>
        </li>
        <li style="margin-bottom: 15px;">
          <strong>Graphic Designer</strong><br>
          <small>2017 – 2018</small><br>
          <p style="font-size: 14px; margin: 5px 0 0;">Designed visual assets and brand materials for various clients.</p>
        </li>
      </ul>

      <h4 style="margin-top: 30px; margin-bottom: 15px;">Education</h4>
      <ul style="list-style: none; padding: 0;">
        <li style="margin-bottom: 15px;">
          <strong>Bachelor's in Computer Science</strong><br>
          <small>Oxford University</small>
        </li>
        <li>
          <strong>Web Development & Design Certifications</strong><br>
          <small>Specialized courses in Figma, Framer, and modern web technologies</small>
        </li>
      </ul>
    </div>
  `;

  const modal = document.createElement('div');
  modal.className = 'modal show';
  modal.id = 'bioModal';
  modal.innerHTML = `
    <div class="modal-content">
      <button class="modal-close" onclick="this.closest('.modal').remove()">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 6L6 18M6 6l12 12"/>
        </svg>
      </button>
      ${bioContent}
    </div>
  `;

  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';

  modal.addEventListener('click', function(e) {
    if (e.target === this) {
      this.remove();
      document.body.style.overflow = 'auto';
    }
  });

  // Close on Escape
  const closeOnEscape = (e) => {
    if (e.key === 'Escape') {
      modal.remove();
      document.body.style.overflow = 'auto';
      document.removeEventListener('keydown', closeOnEscape);
    }
  };
  document.addEventListener('keydown', closeOnEscape);
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

// Debounce function for scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/* ============================================
   PERFORMANCE OPTIMIZATION
   ============================================ */

// Use requestAnimationFrame for smooth animations
function smoothScroll(target) {
  const targetPosition = target.offsetTop;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  const duration = 1000;
  let start = null;

  window.requestAnimationFrame(function step(timestamp) {
    if (!start) start = timestamp;
    const progress = timestamp - start;
    const percentage = Math.min(progress / duration, 1);

    window.scrollBy(0, distance * percentage - (distance * (progress - 16) / duration));

    if (progress < duration) {
      window.requestAnimationFrame(step);
    }
  });
}

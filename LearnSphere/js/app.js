/* ============================================
   MAIN APPLICATION MODULE
   Handles: Navbar, Mobile Menu, Scroll Animations,
   Modals, Accordions, Tabs, Dropdowns,
   Newsletter, Testimonial Carousel, Toast System,
   Skeleton Loaders, Image Slider, Tooltips
   ============================================ */

const App = {
  init() {
    this.initNavbar();
    this.initMobileMenu();
    this.initScrollAnimations();
    this.initModals();
    this.initAccordions();
    this.initTabs();
    this.initDropdowns();
    this.initNewsletter();
    this.initTestimonialCarousel();
    this.initSkeletonLoaders();
    this.initSmoothScroll();
    this.initImageSliders();
    this.initBackToTop();
  },

  /* ==========================================
     NAVBAR — Sticky behavior + active links
     ========================================== */
  initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScrollY = 0;
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;

          // Add/remove scrolled class for glass effect
          if (scrollY > 50) {
            navbar.classList.add('scrolled');
          } else {
            navbar.classList.remove('scrolled');
          }

          // Hide navbar on scroll down, show on scroll up (optional subtle effect)
          if (scrollY > lastScrollY && scrollY > 300) {
            navbar.style.transform = 'translateY(-100%)';
          } else {
            navbar.style.transform = 'translateY(0)';
          }

          lastScrollY = scrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    // Mark current page as active in navigation
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;

      // Exact match
      if (href === currentPage) {
        link.classList.add('active');
        return;
      }

      // Index page match (empty href or index.html)
      if ((currentPage === '' || currentPage === 'index.html') && href === 'index.html') {
        link.classList.add('active');
      }
    });

    // Ensure smooth transition for navbar hide/show
    navbar.style.transition = 'transform 0.3s ease, background 0.25s ease, padding 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease';
  },

  /* ==========================================
     MOBILE MENU — Hamburger toggle
     ========================================== */
  initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeBtn = document.querySelector('.mobile-menu-close');

    if (!hamburger || !mobileMenu) return;

    const openMenu = () => {
      hamburger.classList.add('active');
      mobileMenu.classList.add('open');
      document.body.style.overflow = 'hidden';
      // Trap focus inside mobile menu
      const firstLink = mobileMenu.querySelector('a, button');
      if (firstLink) firstLink.focus();
    };

    const closeMenu = () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    };

    // Hamburger click
    hamburger.addEventListener('click', openMenu);

    // Hamburger keyboard support
    hamburger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (mobileMenu.classList.contains('open')) {
          closeMenu();
        } else {
          openMenu();
        }
      }
    });

    // Close button
    if (closeBtn) {
      closeBtn.addEventListener('click', closeMenu);
    }

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        closeMenu();
        hamburger.focus();
      }
    });

    // Close on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && mobileMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  },

  /* ==========================================
     SCROLL ANIMATIONS — Intersection Observer
     ========================================== */
  initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
      '.fade-in, .fade-in-left, .fade-in-right, .scale-in'
    );

    if (animatedElements.length === 0) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      // Show everything immediately
      animatedElements.forEach(el => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            // Stagger animation for sibling elements
            const parent = entry.target.parentElement;
            const siblings = parent ? parent.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in') : [];
            let delay = 0;

            if (siblings.length > 1) {
              const siblingIndex = Array.from(siblings).indexOf(entry.target);
              delay = siblingIndex * 80;
            }

            setTimeout(() => {
              entry.target.classList.add('visible');
            }, delay);

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    animatedElements.forEach(el => observer.observe(el));
  },

  /* ==========================================
     MODALS — Open, close, focus trap
     ========================================== */
  initModals() {
    // Open triggers
    document.querySelectorAll('[data-modal]').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = trigger.dataset.modal;
        this.openModal(modalId);
      });
    });

    // Close on overlay click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          this.closeModal(overlay.id);
        }
      });
    });

    // Close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', () => {
        const overlay = btn.closest('.modal-overlay');
        if (overlay) this.closeModal(overlay.id);
      });
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal-overlay.open');
        if (openModal) {
          this.closeModal(openModal.id);
        }
      }
    });
  },

  openModal(id) {
    const overlay = document.getElementById(id);
    if (!overlay) return;

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Focus first focusable element inside modal
    requestAnimationFrame(() => {
      const focusable = overlay.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable) focusable.focus();
    });

    // Fire custom event for external listeners
    overlay.dispatchEvent(new CustomEvent('modal:opened', { detail: { id } }));
  },

  closeModal(id) {
    const overlay = document.getElementById(id);
    if (!overlay) return;

    overlay.classList.remove('open');
    document.body.style.overflow = '';

    // Return focus to trigger
    const trigger = document.querySelector(`[data-modal="${id}"]`);
    if (trigger) trigger.focus();

    overlay.dispatchEvent(new CustomEvent('modal:closed', { detail: { id } }));
  },

  /* ==========================================
     ACCORDIONS — Expand/collapse
     ========================================== */
  initAccordions() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        const body = item.querySelector('.accordion-body');
        const inner = item.querySelector('.accordion-body-inner');
        const isOpen = item.classList.contains('open');

        // Close siblings in the same group
        const parent = item.parentElement;
        if (parent && parent.hasAttribute('data-accordion-single')) {
          parent.querySelectorAll('.accordion-item.open').forEach(openItem => {
            if (openItem !== item) {
              openItem.classList.remove('open');
              const openBody = openItem.querySelector('.accordion-body');
              openBody.style.maxHeight = '0';
            }
          });
        }

        // Toggle current
        if (isOpen) {
          item.classList.remove('open');
          body.style.maxHeight = '0';
        } else {
          item.classList.add('open');
          body.style.maxHeight = inner.scrollHeight + 'px';
        }

        // Update ARIA
        header.setAttribute('aria-expanded', !isOpen);
        body.setAttribute('aria-hidden', isOpen);
      });

      // Set initial ARIA attributes
      const body = item => item.querySelector('.accordion-body');
      const item = header.parentElement;
      const isOpen = item.classList.contains('open');
      header.setAttribute('aria-expanded', isOpen);
      if (body(item)) body(item).setAttribute('aria-hidden', !isOpen);
      header.setAttribute('role', 'button');
    });
  },

  /* ==========================================
     TABS — Switch tab content
     ========================================== */
  initTabs() {
    document.querySelectorAll('.tabs').forEach(tabGroup => {
      const buttons = tabGroup.querySelectorAll('.tab-btn');

      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          const targetId = btn.dataset.tab;
          if (!targetId) return;

          // Deactivate all buttons in this group
          buttons.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
          });

          // Activate clicked button
          btn.classList.add('active');
          btn.setAttribute('aria-selected', 'true');

          // Find the container that holds both tabs and content
          let container = tabGroup.parentElement;

          // If tabs are inside a specific wrapper, look for sibling content
          if (!container.querySelector('.tab-content')) {
            container = tabGroup.closest('.section') || tabGroup.closest('main') || document.body;
          }

          // Toggle content visibility
          container.querySelectorAll('.tab-content').forEach(content => {
            if (content.id === targetId) {
              content.classList.add('active');
              content.setAttribute('aria-hidden', 'false');

              // Re-render any charts inside newly shown tab
              const charts = content.querySelectorAll('.css-chart');
              charts.forEach(chart => {
                chart.querySelectorAll('.chart-bar').forEach((bar, i) => {
                  const targetHeight = bar.style.height;
                  bar.style.height = '0%';
                  setTimeout(() => { bar.style.height = targetHeight; }, i * 50);
                });
              });
            } else {
              content.classList.remove('active');
              content.setAttribute('aria-hidden', 'true');
            }
          });
        });

        // Keyboard navigation for tabs
        btn.addEventListener('keydown', (e) => {
          const btns = Array.from(buttons);
          const idx = btns.indexOf(btn);

          if (e.key === 'ArrowRight') {
            e.preventDefault();
            const next = btns[(idx + 1) % btns.length];
            next.click();
            next.focus();
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            const prev = btns[(idx - 1 + btns.length) % btns.length];
            prev.click();
            prev.focus();
          }
        });

        // Initial ARIA
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', btn.classList.contains('active'));
      });
    });
  },

  /* ==========================================
     DROPDOWNS — Toggle open/close
     ========================================== */
  initDropdowns() {
    document.querySelectorAll('.dropdown').forEach(dropdown => {
      const trigger = dropdown.querySelector('button, .btn-icon, [data-dropdown-trigger]');

      if (!trigger) return;

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.contains('open');

        // Close all other dropdowns
        document.querySelectorAll('.dropdown.open').forEach(d => {
          if (d !== dropdown) d.classList.remove('open');
        });

        dropdown.classList.toggle('open', !isOpen);
        trigger.setAttribute('aria-expanded', !isOpen);
      });

      // Keyboard support
      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger.click();
        } else if (e.key === 'Escape') {
          dropdown.classList.remove('open');
          trigger.setAttribute('aria-expanded', 'false');
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          const firstItem = dropdown.querySelector('.dropdown-item');
          if (firstItem) firstItem.focus();
        }
      });

      // Keyboard nav inside dropdown
      dropdown.querySelectorAll('.dropdown-item').forEach((item, i, items) => {
        item.setAttribute('tabindex', '-1');

        item.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            const next = items[(i + 1) % items.length];
            next.focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const prev = items[(i - 1 + items.length) % items.length];
            prev.focus();
          } else if (e.key === 'Escape') {
            dropdown.classList.remove('open');
            trigger.focus();
          }
        });
      });
    });

    // Close all dropdowns on outside click
    document.addEventListener('click', () => {
      document.querySelectorAll('.dropdown.open').forEach(d => {
        d.classList.remove('open');
        const trigger = d.querySelector('button, .btn-icon, [data-dropdown-trigger]');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
    });
  },

  /* ==========================================
     NEWSLETTER — Footer subscription
     ========================================== */
  initNewsletter() {
    document.querySelectorAll('.newsletter-form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (!input) return;

        const email = input.value.trim();

        if (!email) {
          Toast.show('Missing Email', 'Please enter your email address.', 'warning');
          input.focus();
          return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          Toast.show('Invalid Email', 'Please enter a valid email address.', 'error');
          input.focus();
          return;
        }

        // Simulate subscription
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = '...';
        btn.disabled = true;

        setTimeout(() => {
          Toast.show('Subscribed!', 'You\'ll receive our latest updates and offers.', 'success');
          input.value = '';
          btn.textContent = originalText;
          btn.disabled = false;
        }, 600);
      });
    });
  },

  /* ==========================================
     TESTIMONIAL CAROUSEL — Auto-scroll track
     ========================================== */
  initTestimonialCarousel() {
    const track = document.querySelector('.testimonials-track');
    if (!track) return;

    let scrollAmount = 0;
    let isPaused = false;
    const cardWidth = 380; // Approximate card width + gap
    const speed = 0.5; // Pixels per frame

    // Pause on hover
    track.addEventListener('mouseenter', () => { isPaused = true; });
    track.addEventListener('mouseleave', () => { isPaused = false; });
    track.addEventListener('touchstart', () => { isPaused = true; }, { passive: true });
    track.addEventListener('touchend', () => { isPaused = false; }, { passive: true });

    // Auto-scroll
    function autoScroll() {
      if (!isPaused) {
        scrollAmount += speed;
        if (scrollAmount >= track.scrollWidth - track.clientWidth) {
          scrollAmount = 0;
        }
        track.scrollLeft = scrollAmount;
      }
      requestAnimationFrame(autoScroll);
    }

    // Only auto-scroll if there's overflow
    if (track.scrollWidth > track.clientWidth) {
      requestAnimationFrame(autoScroll);
    }

    // Add drag-to-scroll functionality
    let isDragging = false;
    let startX = 0;
    let scrollStart = 0;

    track.addEventListener('mousedown', (e) => {
      isDragging = true;
      isPaused = true;
      startX = e.pageX - track.offsetLeft;
      scrollStart = track.scrollLeft;
      track.style.cursor = 'grabbing';
      track.style.userSelect = 'none';
    });

    track.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.5;
      track.scrollLeft = scrollStart - walk;
      scrollAmount = track.scrollLeft;
    });

    const stopDrag = () => {
      isDragging = false;
      isPaused = false;
      track.style.cursor = '';
      track.style.userSelect = '';
    };

    track.addEventListener('mouseup', stopDrag);
    track.addEventListener('mouseleave', stopDrag);
  },

  /* ==========================================
     SKELETON LOADERS — Show then replace
     ========================================== */
  initSkeletonLoaders() {
    document.querySelectorAll('[data-skeleton]').forEach(container => {
      const count = parseInt(container.dataset.skeleton) || 3;
      const type = container.dataset.skeletonType || 'card';

      // Generate skeleton HTML
      let skeletonHTML = '';

      if (type === 'card') {
        for (let i = 0; i < count; i++) {
          skeletonHTML += `
            <div class="glass-card" style="padding:0; overflow:hidden;">
              <div class="skeleton skeleton-image"></div>
              <div style="padding: var(--space-lg);">
                <div class="skeleton skeleton-text" style="width:40%;"></div>
                <div class="skeleton skeleton-title"></div>
                <div class="skeleton skeleton-text" style="width:80%;"></div>
                <div class="skeleton skeleton-text" style="width:60%;"></div>
              </div>
            </div>
          `;
        }
      } else if (type === 'list') {
        for (let i = 0; i < count; i++) {
          skeletonHTML += `
            <div style="display:flex; gap: var(--space-md); padding: var(--space-md); align-items:center;">
              <div class="skeleton skeleton-avatar"></div>
              <div style="flex:1;">
                <div class="skeleton skeleton-text" style="width:50%;"></div>
                <div class="skeleton skeleton-text" style="width:80%; margin-top: 8px;"></div>
              </div>
            </div>
          `;
        }
      } else if (type === 'text') {
        for (let i = 0; i < count; i++) {
          skeletonHTML += `
            <div class="skeleton skeleton-text" style="width:${60 + Math.random() * 40}%;"></div>
          `;
        }
      }

      container.innerHTML = skeletonHTML;

      // Auto-remove skeletons after a delay (if content hasn't been loaded)
      // The actual content loading should remove skeletons by replacing innerHTML
      container._skeletonTimeout = setTimeout(() => {
        if (container.querySelector('.skeleton')) {
          container.innerHTML = '<p style="text-align:center; color: var(--text-tertiary); padding: var(--space-xl);">Unable to load content.</p>';
        }
      }, 10000);
    });
  },

  /* ==========================================
     SMOOTH SCROLL — Anchor links
     ========================================== */
  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Update URL without jumping
          history.pushState(null, '', href);
        }
      });
    });
  },

  /* ==========================================
     IMAGE SLIDERS — Simple auto-rotate
     ========================================== */
  initImageSliders() {
    document.querySelectorAll('[data-slider]').forEach(slider => {
      const slides = slider.querySelectorAll('[data-slide]');
      if (slides.length === 0) return;

      let currentSlide = 0;
      const interval = parseInt(slider.dataset.slider) || 5000;
      let timer = null;

      const showSlide = (index) => {
        slides.forEach((slide, i) => {
          slide.style.display = i === index ? 'block' : 'none';
          slide.style.opacity = i === index ? '1' : '0';
          slide.style.transition = 'opacity 0.5s ease';
        });
        currentSlide = index;
      };

      const nextSlide = () => {
        showSlide((currentSlide + 1) % slides.length);
      };

      // Initialize
      showSlide(0);

      // Auto-rotate
      timer = setInterval(nextSlide, interval);

      // Pause on hover
      slider.addEventListener('mouseenter', () => clearInterval(timer));
      slider.addEventListener('mouseleave', () => { timer = setInterval(nextSlide, interval); });

      // Store controls for external use
      slider._sliderControls = { showSlide, nextSlide, currentSlide: () => currentSlide };
    });
  },

  /* ==========================================
     BACK TO TOP — Floating button
     ========================================== */
  initBackToTop() {
    // Create back-to-top button if there's enough content
    if (document.body.scrollHeight < 800) return;

    const btn = document.createElement('button');
    btn.className = 'btn-icon theme-toggle';
    btn.innerHTML = '&#8593;';
    btn.setAttribute('aria-label', 'Back to top');
    btn.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      z-index: 200;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--bg-card);
      backdrop-filter: blur(16px);
      border: 1px solid var(--border-color);
      box-shadow: var(--shadow-lg);
      font-size: 1.2rem;
      color: var(--text-secondary);
      opacity: 0;
      visibility: hidden;
      transform: translateY(10px);
      transition: all 0.3s ease;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    `;

    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) {
        btn.style.opacity = '1';
        btn.style.visibility = 'visible';
        btn.style.transform = 'translateY(0)';
      } else {
        btn.style.opacity = '0';
        btn.style.visibility = 'hidden';
        btn.style.transform = 'translateY(10px)';
      }
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
};


/* ============================================
   TOAST NOTIFICATION SYSTEM
   ============================================ */
const Toast = {
  container: null,
  queue: [],
  maxToasts: 4,
  defaultDuration: 4000,

  init() {
    this.container = document.getElementById('toast-container');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      this.container.className = 'toast-container';
      this.container.setAttribute('aria-live', 'polite');
      document.body.appendChild(this.container);
    }
  },

  show(title, message, type = 'info', duration = null) {
    this.init();

    // Icon map
    const icons = {
      success: '&#10003;',
      error: '&#10007;',
      warning: '&#9888;',
      info: '&#8505;'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <div class="toast-icon">${icons[type] || icons.info}</div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        ${message ? `<div class="toast-message">${message}</div>` : ''}
      </div>
      <button class="toast-close" aria-label="Dismiss notification">&times;</button>
    `;

    // Close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
      this.dismiss(toast);
    });

    // Add to container
    this.container.appendChild(toast);

    // Limit visible toasts
    const visibleToasts = this.container.querySelectorAll('.toast:not(.removing)');
    if (visibleToasts.length > this.maxToasts) {
      this.dismiss(visibleToasts[0]);
    }

    // Auto-dismiss
    const autoDuration = duration !== null ? duration : this.defaultDuration;
    if (autoDuration > 0) {
      toast._autoTimer = setTimeout(() => {
        this.dismiss(toast);
      }, autoDuration);
    }

    // Pause auto-dismiss on hover
    toast.addEventListener('mouseenter', () => {
      if (toast._autoTimer) clearTimeout(toast._autoTimer);
    });

    toast.addEventListener('mouseleave', () => {
      if (toast._autoTimer) {
        toast._autoTimer = setTimeout(() => {
          this.dismiss(toast);
        }, 2000);
      }
    });

    return toast;
  },

  dismiss(toast) {
    if (!toast || toast.classList.contains('removing')) return;

    if (toast._autoTimer) clearTimeout(toast._autoTimer);

    toast.classList.add('removing');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  },

  // Convenience methods
  success(title, message) { return this.show(title, message, 'success'); },
  error(title, message) { return this.show(title, message, 'error'); },
  warning(title, message) { return this.show(title, message, 'warning'); },
  info(title, message) { return this.show(title, message, 'info'); },

  // Clear all toasts
  clearAll() {
    if (!this.container) return;
    this.container.querySelectorAll('.toast').forEach(t => this.dismiss(t));
  }
};


/* ============================================
   UTILITY FUNCTIONS
   ============================================ */
const Utils = {
  // Debounce function
  debounce(fn, delay = 250) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  },

  // Throttle function
  throttle(fn, limit = 100) {
    let inThrottle;
    return function (...args) {
      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(() => { inThrottle = false; }, limit);
      }
    };
  },

  // Format number with commas
  formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  },

  // Format currency
  formatCurrency(amount, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency
    }).format(amount);
  },

  // Relative time (e.g., "2 hours ago")
  timeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    const intervals = [
      { label: 'year', seconds: 31536000 },
      { label: 'month', seconds: 2592000 },
      { label: 'week', seconds: 604800 },
      { label: 'day', seconds: 86400 },
      { label: 'hour', seconds: 3600 },
      { label: 'minute', seconds: 60 }
    ];

    for (const interval of intervals) {
      const count = Math.floor(seconds / interval.seconds);
      if (count >= 1) {
        return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
      }
    }

    return 'Just now';
  },

  // Truncate text
  truncate(text, maxLength = 100) {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trim() + '...';
  },

  // Generate unique ID
  uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  },

  // Copy text to clipboard
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const success = document.execCommand('copy');
      document.body.removeChild(textarea);
      return success;
    }
  },

  // Animate number counter
  animateValue(element, start, end, duration = 2000) {
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * eased);

      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  },

  // Check if element is in viewport
  isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
      rect.bottom > 0 &&
      rect.left < (window.innerWidth || document.documentElement.clientWidth) &&
      rect.right > 0
    );
  },

  // Simple template engine (no XSS protection — use only with trusted data)
  template(str, data) {
    return str.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      return data[key] !== undefined ? data[key] : match;
    });
  }
};


/* ============================================
   LOADING OVERLAY
   ============================================ */
const Loading = {
  overlay: null,

  show() {
    if (!this.overlay) {
      this.overlay = document.createElement('div');
      this.overlay.className = 'loading-overlay';
      this.overlay.innerHTML = '<div class="spinner"></div>';
      document.body.appendChild(this.overlay);
    }
    // Force reflow before adding class
    this.overlay.offsetHeight;
    this.overlay.classList.add('active');
  },

  hide() {
    if (this.overlay) {
      this.overlay.classList.remove('active');
    }
  }
};


/* ============================================
   KEYBOARD SHORTCUTS (Global)
   ============================================ */
const Shortcuts = {
  init() {
    document.addEventListener('keydown', (e) => {
      // Skip if typing in an input
      if (e.target.matches('input, textarea, select, [contenteditable]')) return;

      // Ctrl+K or / — Focus search
      if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && !e.ctrlKey)) {
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
          e.preventDefault();
          searchInput.focus();
          searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }

      // D — Toggle dark mode
      if (e.key === 'd' && !e.ctrlKey && !e.altKey) {
        Theme.toggle();
      }

      // Escape — Close any open overlay
      if (e.key === 'Escape') {
        const mobileMenu = document.querySelector('.mobile-menu.open');
        if (mobileMenu) {
          document.querySelector('.hamburger')?.click();
          return;
        }
      }
    });
  }
};


/* ============================================
   INITIALIZATION — Boot the app
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all modules in order
  App.init();
  Shortcuts.init();

  // Remove any lingering skeleton loaders after content loads
  window.addEventListener('load', () => {
    document.querySelectorAll('[data-skeleton]').forEach(container => {
      if (container.querySelector('.skeleton')) {
        // Clear the safety timeout
        if (container._skeletonTimeout) {
          clearTimeout(container._skeletonTimeout);
        }
        // If still showing skeletons after full load, the dynamic content failed
        // Remove skeletons silently
        const skeletons = container.querySelectorAll('.skeleton');
        if (skeletons.length === container.children.length) {
          container.innerHTML = '';
        }
      }
    });
  });

  // Performance: defer non-critical animations
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      document.body.classList.add('app-ready');
      // Dispatch custom event
      document.dispatchEvent(new CustomEvent('app:ready'));
    });
  } else {
    document.body.classList.add('app-ready');
    document.dispatchEvent(new CustomEvent('app:ready'));
  }
});


/* ============================================
   ERROR BOUNDARY — Catch unhandled errors
   ============================================ */
window.addEventListener('error', (event) => {
  // Silently log to console, don't crash the UI
  console.error('App Error:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.warn('Unhandled Promise:', event.reason);
});
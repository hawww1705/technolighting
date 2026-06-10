/**
 * ============================================================
 *  Techno Lighting – Main Interactive Script
 *  Vanilla JavaScript · No dependencies
 * ============================================================
 *  Features:
 *   1.  Navigation (scroll-aware, smooth scroll, hamburger)
 *   2.  Hero animations & parallax
 *   3.  Animate-on-scroll (IntersectionObserver)
 *   4.  Stats counter animation
 *   5.  Portfolio filter
 *   6.  Equipment modal
 *   7.  Testimonials carousel
 *   8.  Floating WhatsApp widget
 *   9.  Contact form → WhatsApp redirect
 *  10.  BenchCode Dev easter egg
 *  11.  Constellation canvas (footer)
 *  12.  Back-to-top button
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* --------------------------------------------------------
   *  1. NAVIGATION
   * ------------------------------------------------------ */

  const nav = document.getElementById('main-nav');
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const navLinks = document.querySelectorAll('#main-nav a[href^="#"]');
  const sections = document.querySelectorAll('section[id]');

  // --- Scroll-aware nav class ---
  const SCROLL_THRESHOLD = 80;

  function handleNavScroll() {
    if (!nav) return;
    if (window.scrollY > SCROLL_THRESHOLD) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run once on load

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const navHeight = nav ? nav.offsetHeight : 0;
      const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    });
  });

  // --- Mobile hamburger toggle ---
  if (hamburgerBtn && nav) {
    hamburgerBtn.addEventListener('click', () => {
      nav.classList.toggle('nav-open');
    });
  }

  // --- Close mobile nav on link click ---
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (nav) nav.classList.remove('nav-open');
    });
  });

  // --- Active nav link highlighting ---
  function highlightActiveLink() {
    const scrollY = window.scrollY;
    const navHeight = nav ? nav.offsetHeight : 0;

    let currentSection = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - navHeight - 100;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', highlightActiveLink, { passive: true });

  /* --------------------------------------------------------
   *  2. HERO ANIMATIONS & PARALLAX
   * ------------------------------------------------------ */

  const heroContent = document.querySelector('.hero-content');
  const heroSection = document.querySelector('.hero, #hero');

  // Animate hero content on load
  if (heroContent) {
    setTimeout(() => {
      heroContent.classList.add('animate');
    }, 300);
  }

  // Parallax effect on hero background
  function heroParallax() {
    if (!heroSection) return;
    const scrollY = window.scrollY;
    const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;

    // Only apply when the hero is in view
    if (scrollY < heroBottom) {
      const offset = scrollY * 0.35;
      heroSection.style.backgroundPositionY = `calc(50% + ${offset}px)`;
    }
  }

  window.addEventListener('scroll', heroParallax, { passive: true });

  /* --------------------------------------------------------
   *  3. ANIMATE ON SCROLL (Intersection Observer)
   * ------------------------------------------------------ */

  const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');

  if (animateOnScrollElements.length) {
    const scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.dataset.delay, 10) || 0;

            setTimeout(() => {
              el.classList.add('is-visible');
            }, delay);

            scrollObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    animateOnScrollElements.forEach((el) => scrollObserver.observe(el));
  }

  /* --------------------------------------------------------
   *  4. STATS COUNTER ANIMATION
   * ------------------------------------------------------ */

  let statsAnimated = false;
  const whyUsSection = document.getElementById('why-us');

  /**
   * Animate a single stat number from 0 → target.
   * @param {HTMLElement} el  The .stat-number element
   */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target)) return;

    const duration = 2000; // ms
    const startTime = performance.now();

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      el.textContent = current + '+';

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  if (whyUsSection) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;

            const statNumbers = whyUsSection.querySelectorAll('.stat-number');
            statNumbers.forEach((el) => animateCounter(el));

            statsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    statsObserver.observe(whyUsSection);
  }

  /* --------------------------------------------------------
   *  5. PORTFOLIO FILTER
   * ------------------------------------------------------ */

  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Toggle active class
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      portfolioItems.forEach((item) => {
        const category = item.dataset.category;

        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* --------------------------------------------------------
   *  6. EQUIPMENT MODAL
   * ------------------------------------------------------ */

  const equipmentData = {
    'moving-head': {
      name: 'Moving Head Light',
      image: 'assets/images/equipment-movinghead.png',
      description:
        'Professional intelligent moving head lights with precise beam control, color mixing, and gobo patterns. Perfect for concerts, live shows, and large-scale events.',
      specs: [
        'Pan/Tilt: 540°/270°',
        'Light Source: 380W LED',
        'Color Wheel: 14 Colors + White',
        'Gobo Wheel: 9 Patterns + Open',
        'DMX Channels: 16/24CH',
        'IP Rating: IP20',
      ],
      applications: 'Concerts, Live Shows, Corporate Events, Festivals',
    },
    'beam-light': {
      name: 'Beam Light',
      image: 'assets/images/equipment-movinghead.png',
      description:
        'High-intensity beam lights producing sharp, concentrated beams of light. Ideal for creating dramatic aerial effects and dynamic lighting shows.',
      specs: [
        'Beam Angle: 0°-3.8°',
        'Light Source: 260W',
        'Color Wheel: 14 Colors',
        'Prism: 8-Facet + 16-Facet',
        'Strobe: 1-13 flashes/sec',
        'Control: DMX512/Master-Slave',
      ],
      applications: 'Stage Shows, Concerts, Nightclubs, Special Events',
    },
    'wash-light': {
      name: 'Wash Light',
      image: 'assets/images/equipment-movinghead.png',
      description:
        'Professional LED wash lights providing smooth, even color washing for stages and venues. Features seamless color mixing and wide beam angles.',
      specs: [
        'Light Source: 36x15W RGBWA',
        'Beam Angle: 15°-60° Zoom',
        'CRI: >90',
        'Color Temp: 2700K-10000K',
        'Dimming: 0-100% Linear',
        'Control: DMX/RDM/WiFi',
      ],
      applications: 'Weddings, Corporate Events, Architectural Lighting',
    },
    'led-screen': {
      name: 'LED Screen Display',
      image: 'assets/images/service-led.png',
      description:
        'High-resolution indoor LED display panels for crystal-clear visuals. Seamless modular design for custom configurations and sizes.',
      specs: [
        'Pixel Pitch: P2.5/P3/P4',
        'Brightness: 1200-1500 nits',
        'Refresh Rate: 3840Hz',
        'Viewing Angle: 160°',
        'Cabinet Size: 500x500mm',
        'Processing: Novastar',
      ],
      applications: 'Conferences, Weddings, Exhibitions, Broadcast',
    },
    videotron: {
      name: 'Videotron (Outdoor LED)',
      image: 'assets/images/service-led.png',
      description:
        'Weather-resistant outdoor LED displays designed for maximum visibility under direct sunlight. Perfect for outdoor events and festivals.',
      specs: [
        'Pixel Pitch: P4.81/P5/P6',
        'Brightness: 5500-6500 nits',
        'Refresh Rate: 3840Hz',
        'IP Rating: IP65 Front/IP54 Rear',
        'Cabinet: Die-cast Aluminum',
        'Wind Resistance: Level 8',
      ],
      applications: 'Outdoor Concerts, Festivals, Sports Events, Public Displays',
    },
    'truss-system': {
      name: 'Truss System',
      image: 'assets/images/equipment-truss.png',
      description:
        'Professional aluminum truss systems for building strong, reliable structures. Available in various configurations for any event setup.',
      specs: [
        'Material: 6082-T6 Aluminum',
        'Load Capacity: 500-2000kg',
        'Span: Up to 30 meters',
        'Types: Box/Triangle/Circle',
        'Connection: Conical/Spigot',
        'Certification: TUV/CE',
      ],
      applications: 'All Event Types, Exhibitions, Stage Construction',
    },
    'rigging-equipment': {
      name: 'Rigging Equipment',
      image: 'assets/images/service-rigging.png',
      description:
        'Professional rigging hardware including motors, hoists, and safety equipment for secure overhead installations and flying systems.',
      specs: [
        'Motor Capacity: 500-2000kg',
        'Speed: Variable 0-4m/min',
        'Chain: Grade 80 Steel',
        'Safety: Double Brake System',
        'Control: Direct/DMX/Network',
        'Certification: BGV-D8+',
      ],
      applications: 'Concert Rigging, Theater, Arena Events, Large Installations',
    },
    'stage-equipment': {
      name: 'Stage Equipment',
      image: 'assets/images/equipment-truss.png',
      description:
        'Complete stage solutions including portable stages, risers, barriers, and accessories for professional event setups of all sizes.',
      specs: [
        'Stage Height: 0.4-2.0m',
        'Platform: 1x2m / 2x2m',
        'Load Capacity: 750kg/m²',
        'Surface: Anti-slip Plywood',
        'Frame: Aluminum/Steel',
        'Accessories: Stairs, Rails, Skirts',
      ],
      applications: 'Concerts, Corporate Events, Weddings, Presentations',
    },
  };

  const modal = document.getElementById('equipment-modal');
  const equipmentCards = document.querySelectorAll('.equipment-card');

  /**
   * Populate and open the equipment modal.
   * @param {string} key  Equipment data key
   */
  function openEquipmentModal(key) {
    const data = equipmentData[key];
    if (!data || !modal) return;

    // Build specs list
    const specsHTML = data.specs.map((s) => `<li>${s}</li>`).join('');

    // Populate modal inner HTML
    const body = modal.querySelector('.modal-body') || modal;

    body.innerHTML = `
      <button class="modal-close" aria-label="Close modal">&times;</button>
      <div class="modal-image">
        <img src="${data.image}" alt="${data.name}" loading="lazy" />
      </div>
      <div class="modal-info">
        <h3 class="modal-title">${data.name}</h3>
        <p class="modal-description">${data.description}</p>
        <h4>Specifications</h4>
        <ul class="modal-specs">${specsHTML}</ul>
        <h4>Applications</h4>
        <p class="modal-applications">${data.applications}</p>
        <a
          href="https://wa.me/6281795551952?text=${encodeURIComponent(
            `Hi, I'd like to inquire about the ${data.name} for my event.`
          )}"
          class="btn btn-whatsapp modal-cta"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.75.75 0 00.917.918l4.462-1.494A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.24 0-4.326-.724-6.022-1.955a.75.75 0 00-.636-.112l-3.2 1.07 1.07-3.2a.75.75 0 00-.112-.636A9.956 9.956 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
          Book a Consultation
        </a>
      </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Bind close button inside newly created markup
    const closeBtn = body.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeEquipmentModal);
    }
  }

  function closeEquipmentModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Card click → open modal
  equipmentCards.forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.dataset.equipment;
      if (key) openEquipmentModal(key);
    });
  });

  // Overlay click → close
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeEquipmentModal();
    });
  }

  // Escape key → close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeEquipmentModal();
  });

  /* --------------------------------------------------------
   *  7. TESTIMONIALS CAROUSEL
   * ------------------------------------------------------ */

  const testimonialTrack = document.querySelector('.testimonial-track');
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  const dotsContainer = document.querySelector('.testimonial-dots');

  if (testimonialTrack && testimonialCards.length) {
    let currentSlide = 0;
    const totalSlides = testimonialCards.length;
    let autoPlayInterval = null;
    let touchStartX = 0;
    let touchEndX = 0;

    // Build dot indicators
    if (dotsContainer) {
      testimonialCards.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('testimonial-dot');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      });
    }

    function updateDots() {
      if (!dotsContainer) return;
      const dots = dotsContainer.querySelectorAll('.testimonial-dot');
      dots.forEach((d, i) => {
        d.classList.toggle('active', i === currentSlide);
      });
    }

    function goToSlide(index) {
      currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
      testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      updateDots();
    }

    function nextSlide() {
      goToSlide(currentSlide + 1);
    }

    function prevSlide() {
      goToSlide(currentSlide - 1);
    }

    // Button navigation
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Auto-play (every 5 s)
    function startAutoPlay() {
      stopAutoPlay();
      autoPlayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoPlay() {
      if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
      }
    }

    startAutoPlay();

    // Pause on hover
    const carouselWrapper =
      testimonialTrack.closest('.testimonial-carousel') || testimonialTrack.parentElement;

    if (carouselWrapper) {
      carouselWrapper.addEventListener('mouseenter', stopAutoPlay);
      carouselWrapper.addEventListener('mouseleave', startAutoPlay);
    }

    // Touch / swipe support
    testimonialTrack.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
      },
      { passive: true }
    );

    testimonialTrack.addEventListener(
      'touchend',
      (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) {
          diff > 0 ? nextSlide() : prevSlide();
        }

        startAutoPlay();
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------
   *  8. FLOATING WHATSAPP WIDGET
   * ------------------------------------------------------ */

  const whatsappWidget = document.getElementById('whatsapp-widget');
  const whatsappToggle = document.querySelector('.whatsapp-toggle');
  const whatsappClose = document.querySelector('.whatsapp-close');
  const whatsappChatbox = document.querySelector('.whatsapp-chatbox');

  // Show widget after 5 seconds
  if (whatsappWidget) {
    setTimeout(() => {
      whatsappWidget.classList.add('active');
    }, 5000);
  }

  // Toggle chatbox
  if (whatsappToggle && whatsappChatbox) {
    whatsappToggle.addEventListener('click', () => {
      whatsappChatbox.classList.toggle('open');
    });
  }

  // Close chatbox
  if (whatsappClose && whatsappChatbox) {
    whatsappClose.addEventListener('click', () => {
      whatsappChatbox.classList.remove('open');
    });
  }

  /* --------------------------------------------------------
   *  9. CONTACT FORM → WhatsApp
   * ------------------------------------------------------ */

  const contactForm = document.getElementById('contact-form');

  /**
   * Very basic email regex for client-side validation.
   * @param {string} email
   * @returns {boolean}
   */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /**
   * Show inline error on a field.
   * @param {HTMLElement} field
   * @param {string} message
   */
  function showFieldError(field, message) {
    field.classList.add('error');
    let errorEl = field.parentElement.querySelector('.field-error');
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.className = 'field-error';
      field.parentElement.appendChild(errorEl);
    }
    errorEl.textContent = message;
  }

  function clearFieldError(field) {
    field.classList.remove('error');
    const errorEl = field.parentElement.querySelector('.field-error');
    if (errorEl) errorEl.remove();
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.querySelector('[name="name"]');
      const email = contactForm.querySelector('[name="email"]');
      const phone = contactForm.querySelector('[name="phone"]');
      const eventType = contactForm.querySelector('[name="event_type"]');
      const message = contactForm.querySelector('[name="message"]');

      let isValid = true;

      // Reset errors
      [name, email, phone, eventType, message].forEach((f) => {
        if (f) clearFieldError(f);
      });

      // Required checks
      if (name && !name.value.trim()) {
        showFieldError(name, 'Name is required');
        isValid = false;
      }

      if (email && !email.value.trim()) {
        showFieldError(email, 'Email is required');
        isValid = false;
      } else if (email && !isValidEmail(email.value.trim())) {
        showFieldError(email, 'Please enter a valid email');
        isValid = false;
      }

      if (phone && !phone.value.trim()) {
        showFieldError(phone, 'Phone number is required');
        isValid = false;
      }

      if (eventType && !eventType.value) {
        showFieldError(eventType, 'Please select an event type');
        isValid = false;
      }

      if (message && !message.value.trim()) {
        showFieldError(message, 'Message is required');
        isValid = false;
      }

      if (!isValid) return;

      // Build WhatsApp message
      const waMessage = [
        `*New Inquiry — Techno Lighting*`,
        ``,
        `*Name:* ${name.value.trim()}`,
        `*Email:* ${email.value.trim()}`,
        `*Phone:* ${phone.value.trim()}`,
        `*Event Type:* ${eventType ? eventType.value : 'N/A'}`,
        ``,
        `*Message:*`,
        message.value.trim(),
      ].join('\n');

      const waURL = `https://wa.me/6281795551952?text=${encodeURIComponent(waMessage)}`;
      window.open(waURL, '_blank', 'noopener,noreferrer');

      // Show success state
      contactForm.reset();

      let successEl = contactForm.querySelector('.form-success');
      if (!successEl) {
        successEl = document.createElement('div');
        successEl.className = 'form-success';
        contactForm.appendChild(successEl);
      }
      successEl.textContent = 'Thank you! Redirecting you to WhatsApp…';
      successEl.classList.add('visible');

      setTimeout(() => {
        successEl.classList.remove('visible');
      }, 5000);
    });
  }

  /* --------------------------------------------------------
   *  10. BENCHCODE DEV EASTER EGG
   * ------------------------------------------------------ */

  const constellation = document.querySelector('.benchcode-constellation');
  const benchcodeReveal = document.querySelector('.benchcode-reveal');

  if (constellation && benchcodeReveal) {
    let hoverTimer = null;
    let fadeOutTimer = null;

    constellation.addEventListener('mouseenter', () => {
      if (fadeOutTimer) {
        clearTimeout(fadeOutTimer);
        fadeOutTimer = null;
      }

      hoverTimer = setTimeout(() => {
        benchcodeReveal.classList.add('revealed');
      }, 3000);
    });

    constellation.addEventListener('mouseleave', () => {
      if (hoverTimer) {
        clearTimeout(hoverTimer);
        hoverTimer = null;
      }

      fadeOutTimer = setTimeout(() => {
        benchcodeReveal.classList.remove('revealed');
      }, 2000);
    });
  }

  /* --------------------------------------------------------
   *  11. CONSTELLATION CANVAS ANIMATION (Footer)
   * ------------------------------------------------------ */

  const constellationCanvas = document.getElementById('constellation-canvas');

  if (constellationCanvas) {
    const ctx = constellationCanvas.getContext('2d');
    let cWidth, cHeight;
    const PARTICLE_COUNT = 40;
    const CONNECTION_DISTANCE = 120;
    const COLORS = ['#0F1E4D', '#C0C0C0', '#FFD447'];

    /** @type {{ x: number, y: number, vx: number, vy: number, r: number, color: string }[]} */
    const particles = [];

    function resizeCanvas() {
      const parent = constellationCanvas.parentElement;
      cWidth = parent ? parent.offsetWidth : window.innerWidth;
      cHeight = parent ? parent.offsetHeight : 300;
      constellationCanvas.width = cWidth;
      constellationCanvas.height = cHeight;
    }

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * cWidth,
          y: Math.random() * cHeight,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 2 + 1,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, cWidth, cHeight);
      ctx.globalAlpha = 0.05;

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DISTANCE) {
            ctx.beginPath();
            ctx.strokeStyle = '#C0C0C0';
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.fillStyle = p.color;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;
    }

    function updateParticles() {
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = cWidth;
        if (p.x > cWidth) p.x = 0;
        if (p.y < 0) p.y = cHeight;
        if (p.y > cHeight) p.y = 0;
      });
    }

    function animateConstellation() {
      updateParticles();
      drawParticles();
      requestAnimationFrame(animateConstellation);
    }

    resizeCanvas();
    initParticles();
    animateConstellation();

    window.addEventListener('resize', () => {
      resizeCanvas();
      initParticles();
    });
  }

  /* --------------------------------------------------------
   *  12. SMOOTH SECTION REVEALS (staggered children)
   * ------------------------------------------------------ */

  const revealSections = document.querySelectorAll('.section-reveal');

  if (revealSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const section = entry.target;
          const children = section.querySelectorAll('.reveal-child');

          children.forEach((child, index) => {
            const baseDelay = parseInt(child.dataset.delay, 10) || 0;
            const stagger = index * 120; // 120ms stagger between each child

            setTimeout(() => {
              child.classList.add('is-visible');
            }, baseDelay + stagger);
          });

          // Also mark the section itself
          section.classList.add('is-visible');
          sectionObserver.unobserve(section);
        });
      },
      { threshold: 0.1 }
    );

    revealSections.forEach((s) => sectionObserver.observe(s));
  }

  /* --------------------------------------------------------
   *  13. BACK TO TOP BUTTON
   * ------------------------------------------------------ */

  // Create the button dynamically if it doesn't exist in markup
  let backToTopBtn = document.getElementById('back-to-top');

  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    backToTopBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"
           fill="none" stroke="currentColor" stroke-width="2.5"
           stroke-linecap="round" stroke-linejoin="round">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    `;
    document.body.appendChild(backToTopBtn);
  }

  function handleBackToTop() {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });
  handleBackToTop();

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* --------------------------------------------------------
   *  UTILITIES — Debounced scroll handler consolidation
   * ------------------------------------------------------ */

  // All per-frame scroll work is already using passive listeners.
  // No additional throttling needed for the current feature set.
});

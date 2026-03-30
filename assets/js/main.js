/* ============================================
   SaaStar - Main JavaScript
   GSAP Animations, Interactions & Utilities
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Mobile Menu ---------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Sticky Header ---------- */
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  /* ---------- Scroll to Top ---------- */
  const scrollTop = document.querySelector('.scroll-top');
  if (scrollTop) {
    window.addEventListener('scroll', () => {
      scrollTop.classList.toggle('visible', window.scrollY > 400);
    });
    scrollTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Accordion ---------- */
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const content = trigger.nextElementSibling;
      const isOpen = trigger.classList.contains('active');
      
      // Close siblings in same parent
      const parent = trigger.closest('.accordion-group');
      if (parent) {
        parent.querySelectorAll('.accordion-trigger.active').forEach(t => {
          if (t !== trigger) {
            t.classList.remove('active');
            t.nextElementSibling.style.maxHeight = null;
          }
        });
      }
      
      trigger.classList.toggle('active');
      if (!isOpen) {
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        content.style.maxHeight = null;
      }
    });
  });

  /* ---------- Tabs ---------- */
  document.querySelectorAll('.tabs-nav').forEach(nav => {
    const tabBtns = nav.querySelectorAll('.tab-btn');
    const container = nav.closest('.tabs-wrapper') || nav.parentElement;
    const contents = container.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        tabBtns.forEach(b => b.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        const targetEl = container.querySelector(`[data-tab-content="${target}"]`);
        if (targetEl) targetEl.classList.add('active');
      });
    });
  });

  /* ---------- Pricing Toggle ---------- */
  const pricingToggle = document.querySelector('.toggle');
  if (pricingToggle) {
    pricingToggle.addEventListener('click', () => {
      pricingToggle.classList.toggle('active');
      const isYearly = pricingToggle.classList.contains('active');
      
      document.querySelectorAll('.toggle-label').forEach(label => {
        label.classList.toggle('active', 
          (isYearly && label.dataset.period === 'yearly') || 
          (!isYearly && label.dataset.period === 'monthly')
        );
      });
      
      document.querySelectorAll('[data-monthly]').forEach(el => {
        el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
      });
    });
  }

  /* ---------- Modal ---------- */
  document.querySelectorAll('[data-modal-open]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modal = document.querySelector(btn.dataset.modalOpen);
      if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-overlay').classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* ---------- Simple Slider ---------- */
  document.querySelectorAll('.slider-container').forEach(slider => {
    const track = slider.querySelector('.slider-track');
    const slides = slider.querySelectorAll('.slider-slide');
    const dots = slider.querySelectorAll('.slider-dot');
    const prevBtn = slider.querySelector('.slider-arrow-prev');
    const nextBtn = slider.querySelector('.slider-arrow-next');
    let current = 0;
    const total = slides.length;

    function goTo(index) {
      current = ((index % total) + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

    // Auto-play
    let autoPlay = setInterval(() => goTo(current + 1), 5000);
    slider.addEventListener('mouseenter', () => clearInterval(autoPlay));
    slider.addEventListener('mouseleave', () => {
      autoPlay = setInterval(() => goTo(current + 1), 5000);
    });
  });

  /* ---------- FAQ Search ---------- */
  const faqSearch = document.querySelector('#faq-search');
  if (faqSearch) {
    faqSearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      document.querySelectorAll('.accordion-item').forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  /* ---------- Form Validation ---------- */
  // Moved to enhanced validation below

  /* ---------- GSAP Animations ---------- */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Scroll reveal for .gsap-fade-up elements
    gsap.utils.toArray('.gsap-fade-up').forEach((el, i) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: (el.dataset.delay || 0) * 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Scroll reveal for .gsap-fade-left
    gsap.utils.toArray('.gsap-fade-left').forEach(el => {
      gsap.to(el, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Scroll reveal for .gsap-fade-right
    gsap.utils.toArray('.gsap-fade-right').forEach(el => {
      gsap.to(el, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Scale in
    gsap.utils.toArray('.gsap-scale-in').forEach(el => {
      gsap.to(el, {
        opacity: 1,
        scale: 1,
        duration: 0.7,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Stagger children
    gsap.utils.toArray('.gsap-stagger').forEach(container => {
      const children = container.children;
      gsap.fromTo(children, 
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Counters
    gsap.utils.toArray('.counter-value').forEach(el => {
      const target = parseInt(el.dataset.target || el.textContent);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      
      gsap.fromTo(el, 
        { textContent: 0 },
        {
          textContent: target,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          onUpdate: function() {
            el.textContent = prefix + Math.round(this.targets()[0].textContent).toLocaleString() + suffix;
          }
        }
      );
    });

    // Hero animation
    const heroTimeline = gsap.timeline({ delay: 0.2 });
    const heroEl = document.querySelector('.hero');
    if (heroEl) {
      heroTimeline
        .from('.hero-badge', { opacity: 0, y: 20, duration: 0.5 })
        .from('.hero h1', { opacity: 0, y: 30, duration: 0.6 }, '-=0.2')
        .from('.hero p', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
        .from('.hero .btn', { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, '-=0.3')
        .from('.hero-image', { opacity: 0, y: 40, duration: 0.8, ease: 'power3.out' }, '-=0.3');
    }

    // Hover effects for cards
    document.querySelectorAll('.card, .pricing-card, .blog-card, .testimonial-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { scale: 1.02, duration: 0.3, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { scale: 1, duration: 0.3, ease: 'power2.out' });
      });
    });

    // Parallax on hero background shapes
    gsap.utils.toArray('.hero-shape').forEach(shape => {
      gsap.to(shape, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });
    });
  }

  /* ---------- Smooth anchor scrolling ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- Active nav highlighting ---------- */
  const sections = document.querySelectorAll('section[id]');
  if (sections.length) {
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY + 100;
      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
          link.classList.toggle('active', scrollPos >= top && scrollPos < top + height);
        }
      });
    });
  }


  /* ---------- Dark Mode Toggle ---------- */
  const darkToggle = document.querySelector('.dark-mode-toggle');
  const savedTheme = localStorage.getItem('saastar-theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
  }
  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      const isDark = document.body.classList.contains('dark-theme');
      localStorage.setItem('saastar-theme', isDark ? 'dark' : 'light');
    });
  }

  /* ---------- Enhanced Form Validation ---------- */
  document.querySelectorAll('form[data-validate]').forEach(form => {
    // Remove old listener by replacing form
    const newForm = form.cloneNode(true);
    form.parentNode.replaceChild(newForm, form);
    
    // Password strength indicator
    const pwField = newForm.querySelector('input[type="password"]');
    if (pwField && newForm.querySelector('input[type="email"]') && !newForm.querySelector('.password-strength')) {
      const strengthBar = document.createElement('div');
      strengthBar.className = 'password-strength';
      strengthBar.style.background = 'var(--border-color)';
      const hint = document.createElement('div');
      hint.className = 'password-hint';
      pwField.parentElement.appendChild(strengthBar);
      pwField.parentElement.appendChild(hint);
      
      pwField.addEventListener('input', () => {
        const val = pwField.value;
        strengthBar.style.display = val.length > 0 ? 'block' : 'none';
        hint.style.display = val.length > 0 ? 'block' : 'none';
        if (val.length < 6) {
          strengthBar.className = 'password-strength weak';
          hint.textContent = 'Weak — add more characters';
        } else if (val.length < 10 || !/[A-Z]/.test(val) || !/[0-9]/.test(val)) {
          strengthBar.className = 'password-strength medium';
          hint.textContent = 'Medium — add uppercase & numbers';
        } else {
          strengthBar.className = 'password-strength strong';
          hint.textContent = 'Strong password ✓';
        }
      });
    }

    newForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      // Clear old errors
      newForm.querySelectorAll('.form-error').forEach(el => el.remove());
      newForm.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

      newForm.querySelectorAll('[required]').forEach(field => {
        let errorMsg = '';

        if (field.type === 'checkbox' && !field.checked) {
          errorMsg = 'You must agree to continue';
          valid = false;
        } else if (!field.value.trim()) {
          errorMsg = 'This field is required';
          valid = false;
        } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          errorMsg = 'Please enter a valid email address';
          valid = false;
        } else if (field.type === 'password' && field.value.length < 8) {
          errorMsg = 'Password must be at least 8 characters';
          valid = false;
        } else if (field.type === 'text' && field.value.trim().length < 2) {
          errorMsg = 'Must be at least 2 characters';
          valid = false;
        }

        if (errorMsg) {
          field.classList.add('error');
          const msg = document.createElement('div');
          msg.className = 'form-error';
          msg.textContent = errorMsg;
          if (field.type === 'checkbox') {
            field.closest('label').parentElement.appendChild(msg);
          } else {
            field.parentElement.appendChild(msg);
          }
        }
      });

      if (valid) {
        const btn = newForm.querySelector('[type="submit"]');
        const original = btn.textContent;
        btn.textContent = '✓ Success!';
        btn.disabled = true;
        btn.style.background = 'var(--success)';
        setTimeout(() => {
          btn.textContent = original;
          btn.disabled = false;
          btn.style.background = '';
          newForm.reset();
          // Reset password strength
          const sb = newForm.querySelector('.password-strength');
          if (sb) { sb.style.display = 'none'; sb.className = 'password-strength'; }
          const h = newForm.querySelector('.password-hint');
          if (h) h.style.display = 'none';
        }, 2500);
      }
    });

    // Real-time validation on blur
    newForm.querySelectorAll('input[required]').forEach(field => {
      field.addEventListener('blur', () => {
        const existing = field.parentElement.querySelector('.form-error');
        if (existing) existing.remove();
        field.classList.remove('error');

        if (!field.value.trim() && field.type !== 'checkbox') {
          field.classList.add('error');
          const msg = document.createElement('div');
          msg.className = 'form-error';
          msg.textContent = 'This field is required';
          field.parentElement.appendChild(msg);
        } else if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          field.classList.add('error');
          const msg = document.createElement('div');
          msg.className = 'form-error';
          msg.textContent = 'Please enter a valid email address';
          field.parentElement.appendChild(msg);
        }
      });
    });
  });

});

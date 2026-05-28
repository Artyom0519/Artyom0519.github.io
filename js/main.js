/**
 * ================================================================
 *  JEYABALAN ABINAAS — PORTFOLIO JAVASCRIPT
 *  Features: Particles, Typing animation, Scroll reveal,
 *            Project filter, Mobile nav, Skill bars, Contact form
 * ================================================================
 */

/* ── 1. DOM Ready ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initTypingAnimation();
  initScrollReveal();
  initNavbar();
  initMobileNav();
  initProjectFilter();
  initSkillBars();
  initContactForm();
  initFooterYear();
});


/* ── 2. PARTICLE BACKGROUND ────────────────────────────────────── */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let width, height;

  const CONFIG = {
    count:        80,
    minRadius:    1,
    maxRadius:    2.5,
    speed:        0.3,
    connectDist:  140,
    primaryColor: '0, 200, 255',
    secondColor:  '168, 85, 247',
    opacity:      0.5,
  };

  /* Resize handler */
  function resize() {
    width  = canvas.width  = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  /* Create a single particle */
  function createParticle() {
    const color = Math.random() < 0.7 ? CONFIG.primaryColor : CONFIG.secondColor;
    return {
      x:  Math.random() * width,
      y:  Math.random() * height,
      vx: (Math.random() - 0.5) * CONFIG.speed,
      vy: (Math.random() - 0.5) * CONFIG.speed,
      r:  CONFIG.minRadius + Math.random() * (CONFIG.maxRadius - CONFIG.minRadius),
      color,
      opacity: 0.3 + Math.random() * 0.5,
    };
  }

  /* Spawn all particles */
  function spawnParticles() {
    particles = [];
    for (let i = 0; i < CONFIG.count; i++) {
      particles.push(createParticle());
    }
  }

  /* Draw each frame */
  function draw() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      /* Move */
      p.x += p.vx;
      p.y += p.vy;

      /* Bounce off walls */
      if (p.x < 0 || p.x > width)  p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      /* Draw dot */
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
      ctx.fill();
    });

    /* Connect nearby particles */
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.connectDist) {
          const alpha = (1 - dist / CONFIG.connectDist) * 0.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${a.color}, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  /* Init */
  resize();
  spawnParticles();
  draw();
  window.addEventListener('resize', () => { resize(); spawnParticles(); });
}


/* ── 3. TYPING ANIMATION ────────────────────────────────────────── */
function initTypingAnimation() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const phrases = [
    'Geospatial Data Analyst',
    'Remote Sensing Researcher',
    'InSAR Specialist',
    'GIS Developer',
    'Surveying Scientist',
    'Cartographer',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let delay     = 120;

  function type() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        delay = 2000; // pause before deleting
      } else {
        delay = 100 + Math.random() * 50; // human-like typing speed
      }
    } else {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      delay = 55;
      if (charIdx === 0) {
        deleting  = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        delay     = 400;
      }
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 800); // initial delay
}


/* ── 4. SCROLL REVEAL (IntersectionObserver) ────────────────────── */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          /* Stagger children inside a container */
          const siblings = entry.target.parentElement.querySelectorAll('[data-aos]');
          let delay = 0;
          siblings.forEach((el, i) => {
            if (el === entry.target) delay = i * 80;
          });
          setTimeout(() => {
            entry.target.classList.add('aos-animate');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}


/* ── 5. NAVBAR — Scroll & Active Link ───────────────────────────── */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const navLinks  = document.querySelectorAll('.nav-link');
  const sections  = document.querySelectorAll('section[id]');

  /* Scroll handler: shrink navbar + active link highlight */
  function onScroll() {
    /* Toggle scrolled state */
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    /* Highlight the current section link */
    let currentId = '';
    sections.forEach(section => {
      const top    = section.offsetTop - 100;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}


/* ── 6. MOBILE NAV — Hamburger Toggle ──────────────────────────── */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const allLinks  = document.querySelectorAll('.nav-link, .nav-cv-btn');

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  /* Close on link click */
  allLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* Close on outside click */
  document.addEventListener('click', e => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}


/* ── 7. PROJECT FILTER ──────────────────────────────────────────── */
function initProjectFilter() {
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      /* Update active button */
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      /* Show / hide cards */
      projectCards.forEach(card => {
        const categories = card.dataset.category || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
          /* Re-trigger entrance animation */
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity    = '1';
            card.style.transform  = 'translateY(0)';
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}


/* ── 8. SKILL BARS — Animate on Scroll ─────────────────────────── */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-bar-fill');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill  = entry.target;
          const width = fill.dataset.width || '0';
          /* Small delay for visual effect */
          setTimeout(() => {
            fill.style.width = width + '%';
          }, 200);
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.1 }
  );

  fills.forEach(fill => observer.observe(fill));
}


/* ── 9. CONTACT FORM ────────────────────────────────────────────── */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const error   = document.getElementById('formError');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    /* If using Formspree, replace YOUR_FORM_ID in index.html */
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body:   new FormData(form),
        headers: { 'Accept': 'application/json' },
      });

      if (response.ok) {
        form.reset();
        success.style.display = 'flex';
        error.style.display   = 'none';
        btn.innerHTML = '<i class="fas fa-check"></i> Sent!';
        setTimeout(() => {
          btn.disabled = false;
          btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
          success.style.display = 'none';
        }, 4000);
      } else {
        throw new Error('Server error');
      }
    } catch (err) {
      error.style.display   = 'flex';
      success.style.display = 'none';
      btn.disabled  = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    }
  });
}


/* ── 10. FOOTER YEAR ────────────────────────────────────────────── */
function initFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}


/* ── 11. SMOOTH SCROLL for anchor links ────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = document.getElementById('navbar')?.offsetHeight || 70;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

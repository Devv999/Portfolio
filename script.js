/**
 * ADMOND DHUNGEL — PORTFOLIO
 * script.js | Vanilla JS | Production-Ready
 */

'use strict';

/* ═══════════════════════════════════════
   1. CUSTOM CURSOR
═══════════════════════════════════════ */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;
  let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();
})();

/* ═══════════════════════════════════════
   2. NAVBAR — Glass Effect on Scroll
═══════════════════════════════════════ */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ═══════════════════════════════════════
   3. HAMBURGER MOBILE MENU
═══════════════════════════════════════ */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!hamburger || !mobileMenu) return;
  const toggle = () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  hamburger.addEventListener('click', toggle);
  mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
})();

/* ═══════════════════════════════════════
   4. TYPING ANIMATION
═══════════════════════════════════════ */
(function initTyping() {
  const el = document.getElementById('typedText');
  if (!el) return;
  const words = ['Developer.', 'Designer.', 'Problem Solver.', 'Creator.'];
  let wordIdx = 0, charIdx = 0, deleting = false;
  function type() {
    const word = words[wordIdx];
    if (!deleting) {
      el.textContent = word.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(type, 1600);
        return;
      }
    } else {
      el.textContent = word.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        setTimeout(type, 400);
        return;
      }
    }
    setTimeout(type, deleting ? 45 : 80);
  }
  type();
})();

/* ═══════════════════════════════════════
   5. PARTICLE CANVAS
═══════════════════════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  const COUNT = 70;
  const resize = () => {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  };
  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * (W || 1200);
      this.y = init ? Math.random() * (H || 800) : (H || 800) + 10;
      this.r = Math.random() * 1.5 + 0.4;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = -(Math.random() * 0.4 + 0.1);
      this.alpha = Math.random() * 0.4 + 0.1;
      const palette = ['59,130,246','139,92,246','20,184,166'];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }
    update() { this.x += this.vx; this.y += this.vy; if (this.y < -10) this.reset(); }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + this.color + ',' + this.alpha + ')';
      ctx.fill();
    }
  }
  const init = () => { resize(); particles = Array.from({ length: COUNT }, () => new Particle()); };
  const animate = () => {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(59,130,246,' + (0.04 * (1 - dist/120)) + ')';
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  };
  init(); animate();
  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(init, 100); });
})();

/* ═══════════════════════════════════════
   6. SCROLL REVEAL ANIMATIONS
═══════════════════════════════════════ */
(function initReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => observer.observe(el));
})();

/* ═══════════════════════════════════════
   7. SKILL BAR ANIMATION
═══════════════════════════════════════ */
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-bar-fill');
  const pcts  = document.querySelectorAll('.skill-pct');
  if (!fills.length) return;
  let animated = false;
  const animateBars = () => {
    if (animated) return;
    animated = true;
    fills.forEach((fill, i) => {
      const width = fill.dataset.width || 0;
      const pctEl = pcts[i];
      setTimeout(() => {
        fill.style.width = width + '%';
        if (pctEl) {
          const target = parseInt(pctEl.dataset.pct, 10);
          let current = 0;
          const step = Math.ceil(target / 60);
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            pctEl.textContent = current + '%';
            if (current >= target) clearInterval(timer);
          }, 20);
        }
      }, i * 80);
    });
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { animateBars(); observer.disconnect(); } });
  }, { threshold: 0.3 });
  const section = document.getElementById('skills');
  if (section) observer.observe(section);
})();

/* ═══════════════════════════════════════
   8. CONTACT FORM
═══════════════════════════════════════ */
(function initForm() {
  const form      = document.getElementById('contactForm');
  const success   = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');
  const btnText   = document.getElementById('btnText');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = form.querySelector('#name').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();
    if (!name || !email || !message) {
      [form.querySelector('#name'), form.querySelector('#email'), form.querySelector('#message')].forEach(f => {
        if (!f.value.trim()) {
          f.style.borderColor = '#ef4444';
          f.addEventListener('input', () => f.style.borderColor = '', { once: true });
        }
      });
      return;
    }
    submitBtn.disabled = true;
    btnText.textContent = 'Sending...';
    setTimeout(() => {
      submitBtn.disabled = false;
      btnText.textContent = 'Send Message';
      success.classList.add('show');
      form.reset();
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1400);
  });
})();

/* ═══════════════════════════════════════
   9. BACK TO TOP
═══════════════════════════════════════ */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ═══════════════════════════════════════
   10. SCROLL SPY — Active Nav Link
═══════════════════════════════════════ */
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + id ? 'var(--blue)' : '';
        });
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(sec => observer.observe(sec));
})();

/* ═══════════════════════════════════════
   11. SMOOTH ANCHOR SCROLLING
═══════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ═══════════════════════════════════════
   12. LAZY LOAD IMAGES
═══════════════════════════════════════ */
(function initLazyImages() {
  if ('loading' in HTMLImageElement.prototype) {
    document.querySelectorAll('img[data-src]').forEach(img => { img.src = img.dataset.src; });
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.src = entry.target.dataset.src; observer.unobserve(entry.target); }
      });
    });
    document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));
  }
})();

/* ═══════════════════════════════════════
   13. PROJECT CARD — 3D Tilt
═══════════════════════════════════════ */
(function initCardTilt() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top  + rect.height / 2)) / (rect.height / 2);
      card.style.transform = 'translateY(-6px) rotateY(' + (dx * 4) + 'deg) rotateX(' + (-dy * 4) + 'deg)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });
})();

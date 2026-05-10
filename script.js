/* ===========================
   DINAS PERIKANAN KAB. SUBANG
   Interactive JavaScript
=========================== */

// ===========================
// LOADER
// ===========================
(function initLoader() {
  const loader = document.getElementById('loader');
  const progress = document.getElementById('loaderProgress');
  let pct = 0;

  const interval = setInterval(() => {
    pct += Math.random() * 15 + 5;
    if (pct >= 100) {
      pct = 100;
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.style.overflow = '';
        initAll();
      }, 400);
    }
    progress.style.width = pct + '%';
  }, 120);

  document.body.style.overflow = 'hidden';
})();

// ===========================
// INIT ALL
// ===========================
function initAll() {
  initCursor();
  initNavbar();
  initHamburger();
  initBubbles();
  initFishSwim();
  initHeroCounters();
  initScrollReveal();
  initTabs();
  initGaleriFilter();
  initGaleriModal();
  initProgressBars();
  initCounters();
  initChart();
  initBackToTop();
  initContactForm();
  initParallax();
  initActiveNav();
  initParticles();
  initMouseTrail();
}

// ===========================
// CUSTOM CURSOR
// ===========================
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Hover effects
  const hoverEls = document.querySelectorAll('a, button, .program-card, .galeri-item, .layanan-card, .stat-card');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    });
  });
}

// ===========================
// MOUSE TRAIL
// ===========================
function initMouseTrail() {
  const trail = [];
  const trailCount = 8;

  for (let i = 0; i < trailCount; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed;
      width: ${6 - i * 0.5}px;
      height: ${6 - i * 0.5}px;
      background: rgba(0, 229, 255, ${0.6 - i * 0.07});
      border-radius: 50%;
      pointer-events: none;
      z-index: 99990;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s ease;
    `;
    document.body.appendChild(dot);
    trail.push({ el: dot, x: 0, y: 0 });
  }

  let mx = 0, my = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animateTrail() {
    let px = mx, py = my;
    trail.forEach((t, i) => {
      t.x += (px - t.x) * (0.3 - i * 0.025);
      t.y += (py - t.y) * (0.3 - i * 0.025);
      t.el.style.left = t.x + 'px';
      t.el.style.top = t.y + 'px';
      px = t.x;
      py = t.y;
    });
    requestAnimationFrame(animateTrail);
  }
  animateTrail();
}

// ===========================
// PARTICLE CANVAS
// ===========================
function initParticles() {
  const canvas = document.createElement('canvas');
  canvas.id = 'particleCanvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const particles = [];
  const count = 60;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.1,
    });
  }

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 188, 212, ${p.opacity})`;
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 188, 212, ${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(drawParticles);
  }
  drawParticles();
}

// ===========================
// NAVBAR
// ===========================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ===========================
// HAMBURGER MENU
// ===========================
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

// ===========================
// BUBBLES
// ===========================
function initBubbles() {
  const container = document.getElementById('bubbles');
  if (!container) return;

  for (let i = 0; i < 20; i++) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    const size = Math.random() * 60 + 10;
    bubble.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 10 + 8}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(bubble);
  }
}

// ===========================
// FISH SWIM
// ===========================
function initFishSwim() {
  const container = document.getElementById('fishSwim');
  if (!container) return;

  const fishes = ['🐟', '🐠', '🐡', '🦈', '🐬', '🦐'];
  for (let i = 0; i < 8; i++) {
    const fish = document.createElement('div');
    fish.className = 'fish-item';
    fish.textContent = fishes[Math.floor(Math.random() * fishes.length)];
    fish.style.cssText = `
      top: ${Math.random() * 80 + 10}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 15}s;
      font-size: ${Math.random() * 1.5 + 0.8}rem;
    `;
    container.appendChild(fish);
  }
}

// ===========================
// HERO COUNTERS
// ===========================
function initHeroCounters() {
  const counters = document.querySelectorAll('.hero-stats .stat-num');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    let current = 0;
    const increment = target / 80;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current).toLocaleString('id-ID');
    }, 20);
  });
}

// ===========================
// SCROLL REVEAL
// ===========================
function initScrollReveal() {
  const elements = document.querySelectorAll('.section-header, .tentang-visual, .tentang-info, .berita-featured, .berita-list, .kontak-info, .kontak-form, .layanan-card, .komoditas-card, .stat-card, .chart-card, .bl-item');

  elements.forEach(el => {
    el.classList.add('reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => observer.observe(el));
}

// ===========================
// TABS
// ===========================
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      const target = document.getElementById('tab-' + tab);
      if (target) target.classList.add('active');
    });
  });
}

// ===========================
// GALERI FILTER
// ===========================
function initGaleriFilter() {
  const filterBtns = document.querySelectorAll('.gf-btn');
  const items = document.querySelectorAll('.galeri-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      items.forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

// ===========================
// GALERI MODAL
// ===========================
function initGaleriModal() {
  const items = document.querySelectorAll('.galeri-item');
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.gi-img');
      const title = item.querySelector('.gi-overlay h4');
      const desc = item.querySelector('.gi-overlay p');
      const emoji = item.querySelector('.gi-emoji');

      modalImg.style.background = img.style.background;
      modalImg.innerHTML = `<span style="font-size:6rem">${emoji.textContent}</span>`;
      modalTitle.textContent = title ? title.textContent : '';
      modalDesc.textContent = desc ? desc.textContent : '';

      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

// ===========================
// PROGRESS BARS
// ===========================
function initProgressBars() {
  const bars = document.querySelectorAll('.pcp-fill, .kc-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        if (el.classList.contains('pcp-fill')) {
          const width = el.style.width;
          el.style.width = '0%';
          setTimeout(() => { el.style.width = width; }, 100);
        } else if (el.classList.contains('kc-fill')) {
          const parent = el.closest('.kc-bar');
          const targetW = getComputedStyle(parent).getPropertyValue('--w').trim();
          el.style.width = '0%';
          setTimeout(() => { el.style.width = targetW; }, 100);
        }
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

// ===========================
// COUNTERS
// ===========================
function initCounters() {
  const counters = document.querySelectorAll('.counter');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const increment = target / 80;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current).toLocaleString('id-ID');
        }, 20);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ===========================
// PROGRAM CARDS ANIMATION
// ===========================
(function initProgramCards() {
  const cards = document.querySelectorAll('.program-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => observer.observe(card));
})();

// ===========================
// CHART.JS
// ===========================
function initChart() {
  const canvas = document.getElementById('produksiChart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  const gradient1 = ctx.createLinearGradient(0, 0, 0, 250);
  gradient1.addColorStop(0, 'rgba(0, 188, 212, 0.6)');
  gradient1.addColorStop(1, 'rgba(0, 188, 212, 0.05)');

  const gradient2 = ctx.createLinearGradient(0, 0, 0, 250);
  gradient2.addColorStop(0, 'rgba(0, 150, 136, 0.6)');
  gradient2.addColorStop(1, 'rgba(0, 150, 136, 0.05)');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['2020', '2021', '2022', '2023', '2024'],
      datasets: [
        {
          label: 'Budidaya (Ton)',
          data: [7200, 7800, 8500, 9200, 10500],
          borderColor: '#00BCD4',
          backgroundColor: gradient1,
          borderWidth: 3,
          pointBackgroundColor: '#00BCD4',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Tangkap (Ton)',
          data: [1800, 1900, 1950, 2000, 2000],
          borderColor: '#009688',
          backgroundColor: gradient2,
          borderWidth: 3,
          pointBackgroundColor: '#009688',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
          fill: true,
          tension: 0.4,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(10, 22, 40, 0.95)',
          borderColor: 'rgba(0, 188, 212, 0.3)',
          borderWidth: 1,
          titleColor: '#E8F5E9',
          bodyColor: '#B2DFDB',
          padding: 12,
          callbacks: {
            label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString('id-ID')} Ton`
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: { color: '#80CBC4', font: { size: 12 } },
          border: { color: 'rgba(255,255,255,0.1)' }
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.05)' },
          ticks: {
            color: '#80CBC4',
            font: { size: 12 },
            callback: (v) => v.toLocaleString('id-ID')
          },
          border: { color: 'rgba(255,255,255,0.1)' }
        }
      }
    }
  });
}

// ===========================
// BACK TO TOP
// ===========================
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===========================
// CONTACT FORM
// ===========================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const span = btn.querySelector('span');

    btn.classList.add('success');
    span.textContent = 'Pesan Terkirim! ✓';

    setTimeout(() => {
      btn.classList.remove('success');
      span.textContent = 'Kirim Pesan';
      form.reset();
    }, 3000);
  });

  // Input focus effects
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.style.transform = 'scale(1.01)';
    });
    input.addEventListener('blur', () => {
      input.parentElement.style.transform = 'scale(1)';
    });
  });
}

// ===========================
// PARALLAX
// ===========================
function initParallax() {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const hero = document.querySelector('.hero');
    if (hero) {
      const heroContent = hero.querySelector('.hero-content');
      if (heroContent) {
        heroContent.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
    }
  });
}

// ===========================
// ACTIVE NAV
// ===========================
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => observer.observe(s));
}

// ===========================
// SMOOTH SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===========================
// TILT EFFECT ON CARDS
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  const tiltCards = document.querySelectorAll('.program-card, .layanan-card, .stat-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / centerY * -5;
      const rotateY = (x - centerX) / centerX * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
});

// ===========================
// GLITCH TEXT EFFECT
// ===========================
(function initGlitch() {
  const gradientTexts = document.querySelectorAll('.gradient-text');
  gradientTexts.forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.style.animation = 'gradientShift 0.5s ease infinite';
    });
    el.addEventListener('mouseleave', () => {
      el.style.animation = 'gradientShift 4s ease infinite';
    });
  });
})();

// ===========================
// RIPPLE EFFECT ON BUTTONS
// ===========================
document.querySelectorAll('.btn-primary, .btn-submit, .btn-nav, .lc-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255,255,255,0.3);
      border-radius: 50%;
      transform: scale(0);
      animation: rippleAnim 0.6s ease-out forwards;
      pointer-events: none;
    `;

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(style);

// ===========================
// TYPING EFFECT FOR HERO
// ===========================
(function initTyping() {
  const words = ['Perikanan', 'Budidaya', 'Kelautan', 'Nelayan'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const el = document.querySelector('.title-line.gradient-text');
  if (!el) return;

  function type() {
    const word = words[wordIndex];
    if (isDeleting) {
      el.textContent = word.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = word.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === word.length) {
      setTimeout(() => { isDeleting = true; }, 2000);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }

    const speed = isDeleting ? 80 : 120;
    setTimeout(type, speed);
  }

  setTimeout(type, 2000);
})();

// ===========================
// SCROLL PROGRESS BAR
// ===========================
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #006064, #00BCD4, #00E5FF);
    z-index: 99999;
    transition: width 0.1s ease;
    width: 0%;
  `;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (scrollTop / docHeight) * 100;
    bar.style.width = pct + '%';
  });
})();

// ===========================
// FLOATING LABELS
// ===========================
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
  input.addEventListener('input', function() {
    if (this.value) {
      this.style.borderColor = 'rgba(0, 188, 212, 0.5)';
    } else {
      this.style.borderColor = '';
    }
  });
});

// ===========================
// SECTION ENTRANCE ANIMATIONS
// ===========================
(function initSectionAnimations() {
  const sections = document.querySelectorAll('section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.05 });

  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
  });
})();

// ===========================
// TICKER PAUSE ON HOVER
// ===========================
const ticker = document.querySelector('.ticker-track');
if (ticker) {
  ticker.addEventListener('mouseenter', () => {
    ticker.style.animationPlayState = 'paused';
  });
  ticker.addEventListener('mouseleave', () => {
    ticker.style.animationPlayState = 'running';
  });
}

// ===========================
// KOMODITAS BAR ANIMATION
// ===========================
(function initKomoditasBars() {
  const bars = document.querySelectorAll('.kc-bar');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.kc-fill');
        const w = getComputedStyle(entry.target).getPropertyValue('--w').trim();
        if (fill) {
          fill.style.width = '0%';
          setTimeout(() => { fill.style.width = w; }, 200);
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(b => observer.observe(b));
})();

console.log('%c🐠 Dinas Perikanan Kabupaten Subang', 'color: #00BCD4; font-size: 18px; font-weight: bold;');
console.log('%cWebsite berhasil dimuat!', 'color: #009688; font-size: 14px;');

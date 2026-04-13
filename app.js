/* ============================================================
   BEST AIR CARGO LTD — app.js
   Features: Navbar, Tracking, Scroll Reveal, Form, Animations
   ============================================================ */

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initSmoothScroll();
  initActiveNavLinks();
  // Trigger hero reveal immediately
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('visible'));
  }, 200);
});

// ===== Navbar: Scroll + Hamburger =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Scroll handler
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // Animate hamburger lines
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '1';
      spans[2].style.transform = '';
    }
  });

  // Close nav on link click (mobile)
  document.querySelectorAll('.nav-link, .nav-cta-btn').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const spans = hamburger.querySelectorAll('span');
      spans[0].style.transform = '';
      spans[1].style.opacity = '1';
      spans[2].style.transform = '';
    });
  });
}

// ===== Active Nav Links on Scroll =====
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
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
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ===== Scroll Reveal =====
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

// ===== Tracking Simulation =====
const trackingData = {
  'BAC-2024-008821': {
    status: 'Delivered',
    statusClass: 'delivered',
    steps: [
      { icon: '✅', label: 'Received at Warehouse', time: 'Dec 10, 2024 — 09:14', location: 'Guangzhou Warehouse, China', done: true },
      { icon: '✅', label: 'Inspection & Packing Complete', time: 'Dec 10, 2024 — 14:30', location: 'Guangzhou Warehouse, China', done: true },
      { icon: '✅', label: 'Departed on Flight CZ613', time: 'Dec 11, 2024 — 22:00', location: 'Guangzhou Baiyun International Airport', done: true },
      { icon: '✅', label: 'Arrived in Tanzania', time: 'Dec 13, 2024 — 07:45', location: 'Julius Nyerere International Airport, DSM', done: true },
      { icon: '✅', label: 'Delivered to Recipient', time: 'Dec 13, 2024 — 15:22', location: 'Kariakoo, Dar es Salaam', done: true },
    ]
  },
  'BAC-2024-003156': {
    status: 'In Transit ✈',
    statusClass: 'in-transit',
    steps: [
      { icon: '✅', label: 'Received at Warehouse', time: 'Dec 18, 2024 — 10:00', location: 'Yiwu Warehouse, China', done: true },
      { icon: '✅', label: 'Inspection & Packing Complete', time: 'Dec 18, 2024 — 16:45', location: 'Yiwu Warehouse, China', done: true },
      { icon: '🔄', label: 'In Flight — CZ627', time: 'Dec 19, 2024 — 23:30', location: 'Currently over Indian Ocean', done: false, active: true },
      { icon: '⏳', label: 'Arriving in Tanzania', time: 'Expected: Dec 21, 2024', location: 'Julius Nyerere International Airport, DSM', done: false },
      { icon: '⏳', label: 'Delivery to Recipient', time: 'Expected: Dec 21–22, 2024', location: 'Tanzania', done: false },
    ]
  }
};

// Generate a random tracking result for unknown numbers
function generateRandomTracking(num) {
  const stages = Math.floor(Math.random() * 3) + 1;
  const allSteps = [
    { icon: '✅', label: 'Received at Warehouse', time: 'Dec 15, 2024 — 08:30', location: 'Guangzhou Warehouse, China', done: true },
    { icon: '✅', label: 'Inspection & Packing Complete', time: 'Dec 15, 2024 — 14:00', location: 'Guangzhou Warehouse, China', done: true },
    { icon: '🔄', label: 'Ready for Flight', time: 'Dec 16, 2024 — 20:00', location: 'Guangzhou Baiyun International Airport', done: false, active: true },
    { icon: '⏳', label: 'Arriving in Tanzania', time: 'Expected: Dec 18, 2024', location: 'Julius Nyerere International Airport, DSM', done: false },
    { icon: '⏳', label: 'Delivery to Recipient', time: 'Expected: Dec 18–19, 2024', location: 'Tanzania', done: false },
  ];
  return {
    status: stages < 3 ? 'Processing' : 'In Transit ✈',
    steps: allSteps.slice(0, stages + 2)
  };
}

function fillDemo(num) {
  document.getElementById('trackingInput').value = num;
  simulateTracking();
}

function simulateTracking() {
  const input = document.getElementById('trackingInput').value.trim();
  if (!input) {
    shakeElement(document.getElementById('trackingInput'));
    document.getElementById('trackingInput').placeholder = '⚠ Please enter a tracking number';
    return;
  }

  const resultDiv = document.getElementById('trackingResult');
  const timelineDiv = document.getElementById('trackingTimeline');
  const displayNum = document.getElementById('displayTrackingNum');
  const statusBadge = document.getElementById('trackingStatusBadge');

  // Get tracking data
  const data = trackingData[input.toUpperCase()] || generateRandomTracking(input);

  displayNum.textContent = input.toUpperCase();
  statusBadge.textContent = data.status;

  // Style badge
  statusBadge.style.background = data.status.includes('Delivered') ? '#16a34a' :
                                   data.status.includes('Transit') ? 'var(--orange)' : 'var(--blue)';

  // Build timeline
  timelineDiv.innerHTML = '';
  data.steps.forEach((step, index) => {
    const item = document.createElement('div');
    item.className = 'track-item';
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';

    const dotClass = step.active ? 'track-dot active' : step.done ? 'track-dot done' : 'track-dot';
    const dotIcon = step.done ? '✓' : step.active ? '●' : '○';
    const statusClass = step.active ? 'track-status active-status' : 'track-status';

    item.innerHTML = `
      <div class="track-dot-wrap">
        <div class="${dotClass}" style="color:white;font-size:0.8rem;">${dotIcon}</div>
      </div>
      <div class="track-info">
        <div class="${statusClass}">${step.label}</div>
        <div class="track-time">${step.time}</div>
        <div class="track-location">${step.location}</div>
      </div>
    `;
    timelineDiv.appendChild(item);

    // Stagger animation
    setTimeout(() => {
      item.style.transition = 'all 0.4s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateX(0)';
    }, index * 120);
  });

  // Show result
  resultDiv.style.display = 'block';
  setTimeout(() => resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

// ===== Shake Animation for Validation =====
function shakeElement(el) {
  el.style.animation = 'none';
  el.offsetHeight; // Reflow
  el.style.animation = 'shake 0.4s ease';
  el.style.borderColor = 'var(--orange)';
  setTimeout(() => {
    el.style.borderColor = '';
    el.style.animation = '';
  }, 800);
}

// Add shake keyframes dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-6px); }
    40% { transform: translateX(6px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
  }
`;
document.head.appendChild(shakeStyle);

// ===== Track on Enter Key =====
document.addEventListener('DOMContentLoaded', () => {
  const trackInput = document.getElementById('trackingInput');
  if (trackInput) {
    trackInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') simulateTracking();
    });
    trackInput.addEventListener('focus', () => {
      trackInput.placeholder = 'e.g. BAC-2024-001234';
    });
  }
});

// ===== Contact Form Validation =====
function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  if (!isValidEmail(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  // Simulate form submission
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = 'Send Message ✈';
    btn.disabled = false;
    document.getElementById('formSuccess').style.display = 'block';
    e.target.reset();
    setTimeout(() => {
      document.getElementById('formSuccess').style.display = 'none';
    }, 5000);
  }, 1500);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== Plane Animation in Hero =====
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  // Create animated plane dots along route
  function createPlaneDot() {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: absolute;
      width: 6px;
      height: 6px;
      background: var(--orange);
      border-radius: 50%;
      opacity: 0.8;
      z-index: 1;
      pointer-events: none;
      top: ${40 + Math.random() * 20}%;
      left: -10px;
      box-shadow: 0 0 8px var(--orange);
    `;
    hero.querySelector('.hero-bg').appendChild(dot);

    let pos = -5;
    const speed = 0.3 + Math.random() * 0.3;
    const animate = () => {
      pos += speed;
      dot.style.left = pos + '%';
      dot.style.opacity = pos > 80 ? (100 - pos) / 20 : 0.8;
      if (pos < 105) requestAnimationFrame(animate);
      else dot.remove();
    };
    requestAnimationFrame(animate);
  }

  setInterval(createPlaneDot, 3000);
  setTimeout(createPlaneDot, 800);
});

// ===== Counter Animation for Stats =====
document.addEventListener('DOMContentLoaded', () => {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statNums = entry.target.querySelectorAll('.stat-num');
        statNums.forEach(stat => {
          const target = stat.textContent;
          animateValue(stat, target);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);
});

function animateValue(el, target) {
  const num = parseFloat(target);
  if (isNaN(num)) return;

  const suffix = target.replace(num.toString(), '').replace(num.toString().split('.')[0], '');
  const duration = 1500;
  const start = Date.now();
  const startVal = 0;

  const update = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOut cubic
    const current = startVal + (num - startVal) * eased;

    if (Number.isInteger(num)) {
      el.textContent = Math.round(current) + suffix;
    } else {
      el.textContent = current.toFixed(0) + suffix;
    }

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };

  requestAnimationFrame(update);
}

// ===== Service Cards Tilt Effect =====
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -4;
      const rotY = ((x - cx) / cx) * 4;
      card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
});

console.log('%c✈ BEST AIR CARGO LTD', 'color: #FF7A00; font-size: 18px; font-weight: bold; background: #0d1b2a; padding: 8px 16px; border-radius: 6px;');
console.log('%cWebsite loaded successfully. Fast. Reliable. Affordable.', 'color: #0B5ED7; font-size: 13px;');

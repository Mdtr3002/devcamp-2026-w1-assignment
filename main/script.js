<<<<<<< HEAD


/* custom con trỏ */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursorDot');
  if (!cursor || !dot) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Smooth cursor follow
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll(
    'a, button, .topic-card, .algo-card, .why-card'
  );
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
  });
})();

/* ===== NAV SCROLL ===== */
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  // Hamburger menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }
})();

/* ===== BINARY RAIN CANVAS ===== */
(function initBinaryRain() {
  const container = document.getElementById('binaryRain');
  if (!container) return;

  const canvas = document.createElement('canvas');
  container.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;
  }
  resize();

  const fontSize = 13;
  const chars = '0123456789'.split(''); // phần tử mảng là các ký tự số
  let columns = Math.floor(canvas.width / fontSize);
  let drops = Array(columns).fill(0).map(() => Math.random() * -50);

  function draw() {
    ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const progress = drops[i] / (canvas.height / fontSize);

      // Color gradient: bright at head, fades out
      if (drops[i] * fontSize > canvas.height * 0.8) {
        ctx.fillStyle = 'rgba(122, 255, 178, 0.15)';
      } else {
        ctx.fillStyle = `rgba(122, 255, 178, ${0.4 + Math.random() * 0.3})`;
      }

      ctx.font = `${fontSize}px 'Space Mono', monospace`;
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 55);

  window.addEventListener('resize', () => {
    resize();
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(0).map(() => Math.random() * -50);
  });
})();

/* hiệu ứng đếm */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 1500;
      const step = target / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current) + (current >= target ? '+' : '');
        if (current >= target) clearInterval(timer);
      }, 16);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* hiệu ứng reveal */
(function initReveal() {
  // Add reveal class to target elements
  const revealTargets = [
    '.topic-card',
    '.algo-card',
    '.roadmap-step',
    '.why-card',
    '.section-header',
  ];

  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 0.07}s`;
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* hiệu ứng phát sáng của thẻ */
(function initCardGlow() {
  document.querySelectorAll('.topic-card, .algo-card, .why-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(122,255,178,0.04) 0%, var(--bg2, #0f0f1a) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
})();

/* hiệu ứng cuộn mượt */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();

/* kích hoạt liên kết điều hướng */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--accent)' : '';
      });
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();


(function initRoadmapLine() {
  const line = document.querySelector('.roadmap-line');
  if (!line) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        line.style.transition = 'background-size 1.5s ease';
        line.style.backgroundImage = 'linear-gradient(to bottom, var(--accent), var(--border))';
        line.style.backgroundSize = '1px 100%';
        observer.unobserve(line);
      }
    });
  }, { threshold: 0.2 });
  observer.observe(line);
})();

/* hiệu ứng di chuột trên tiêu đề */
(function initTitleHover() {
  const title = document.querySelector('.hero-title');
  if (!title) return;

  title.addEventListener('mouseenter', () => {
    title.querySelectorAll('.line').forEach((line, i) => {
      setTimeout(() => {
        line.style.transform = `translateX(${Math.random() > 0.5 ? 3 : -3}px)`;
        setTimeout(() => { line.style.transform = ''; }, 120);
      }, i * 60);
    });
  });
})();

console.log('%c DSA — Cấu trúc dữ liệu & Giải thuật ', 
  'background: #7affb2; color: #000; font-weight: bold; font-size: 14px; padding: 4px 8px; border-radius: 4px;');
console.log('%c Chào mừng bạn đến với trang học DSA! ', 
  'color: #7affb2; font-family: monospace;');
=======
/* Atropos JS Initialization */
document.addEventListener('DOMContentLoaded', () => {
    Atropos({
        el: '.my-atropos',
        activeOffset: 40,
        shadow: true,
        shadowScale: 1.05,
        onRotate(x, y) {
            console.log('Rotate', x, y);
        }
    });
});

/*  Chạy đến phần tử tên ID khi nhấp vào liên kết */
    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const footer = document.querySelector('footer');
    const header = document.querySelector('nav');
    // Nếu có các phần tử sections và navLinks thì mới thêm sự kiện cuộn
    if (sections.length > 0 && navLinks.length > 0) {
        window.addEventListener('scroll', () => {
            let current = '';

            // Kiểm tra xem đã cuộn đến cuối trang chưa
            const isAtBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 50;

            if (isAtBottom && footer.id) {
                // Nếu ở cuối trang, ưu tiên active mục của footer
                current = footer.id;
            } else {
                // Nếu không, tính toán như bình thường
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    if (pageYOffset >= sectionTop - (header.offsetHeight * 1.5)) {
                        current = section.getAttribute('id');
                    }
                });
            }

            // Gán class 'active' cho link tương ứng
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
    }
>>>>>>> c0bf1ea71b92e3a667aa1f90a51c82f77de05353

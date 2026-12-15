(() => {
  /* =========================================================
     1. Interactive Crystalline Snowflake Canvas
        - Mouse-following crystalline snowflake trail
        - Click snowflake burst
        - Gentle ambient winter snowfall
        - Toggleable via navbar button (persisted in localStorage)
     ========================================================= */
  const canvas = document.getElementById('snow-canvas');
  const snowToggle = document.getElementById('snow-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const SNOW_STORAGE_KEY = 'kaicheng-snow-enabled';
  const savedPref = (() => {
    try {
      return localStorage.getItem(SNOW_STORAGE_KEY);
    } catch {
      return null;
    }
  })();

  let snowEnabled = savedPref === null ? !reducedMotion.matches : savedPref === 'true';

  const ctx = canvas ? canvas.getContext('2d') : null;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let animId = 0;

  // Ice-blue & winter-crystal palette visible on both light gray and white cards
  const palette = [
    { stroke: '56, 189, 248', glow: '186, 230, 253' },  // sky-400
    { stroke: '37, 99, 235', glow: '191, 219, 254' },   // blue-600
    { stroke: '14, 165, 233', glow: '224, 242, 254' },  // sky-500
    { stroke: '99, 102, 241', glow: '224, 231, 255' },  // indigo-500
    { stroke: '125, 211, 252', glow: '240, 249, 255' }, // sky-300
  ];

  const trailFlakes = [];
  const ambientFlakes = [];
  const MAX_TRAIL = 160;
  const AMBIENT_COUNT = 26;

  let lastPointerX = null;
  let lastPointerY = null;
  let lastSpawnTime = 0;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createAmbientFlake(startAnywhere = false) {
    const color = palette[Math.floor(Math.random() * palette.length)];
    return {
      x: rand(0, width || window.innerWidth),
      y: startAnywhere ? rand(0, height || window.innerHeight) : rand(-40, -8),
      size: rand(4.5, 9.5),
      vy: rand(0.32, 0.85),
      vx: rand(-0.22, 0.22),
      swayAmp: rand(0.25, 0.8),
      swayFreq: rand(0.008, 0.02),
      phase: rand(0, Math.PI * 2),
      angle: rand(0, Math.PI * 2),
      spin: rand(-0.012, 0.012),
      alpha: rand(0.22, 0.48),
      color,
      variant: Math.random() > 0.35 ? 'crystal' : 'star',
    };
  }

  function initAmbient() {
    ambientFlakes.length = 0;
    for (let i = 0; i < AMBIENT_COUNT; i += 1) {
      ambientFlakes.push(createAmbientFlake(true));
    }
  }

  function spawnTrailFlake(x, y, vxBase = 0, vyBase = 0, isBurst = false) {
    if (trailFlakes.length >= MAX_TRAIL) {
      trailFlakes.shift();
    }
    const color = palette[Math.floor(Math.random() * palette.length)];
    const spread = isBurst ? rand(1.1, 3.2) : rand(0.25, 1.0);
    const theta = rand(0, Math.PI * 2);

    trailFlakes.push({
      x: x + rand(-4, 4),
      y: y + rand(-4, 4),
      vx: Math.cos(theta) * spread + vxBase * 0.06,
      vy: Math.sin(theta) * spread + vyBase * 0.04 + (isBurst ? -0.4 : rand(0.35, 1.05)),
      gravity: isBurst ? 0.032 : 0.018,
      drag: isBurst ? 0.965 : 0.985,
      size: isBurst ? rand(5.5, 11.5) : rand(5.5, 12.5),
      angle: rand(0, Math.PI * 2),
      spin: rand(-0.045, 0.045),
      life: 0,
      maxLife: isBurst ? rand(52, 86) : rand(48, 82),
      swayPhase: rand(0, Math.PI * 2),
      color,
      variant: Math.random() > 0.28 ? 'crystal' : 'star',
    });
  }

  function drawSnowflake(x, y, radius, angle, alpha, color, variant) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Soft icy halo
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.15, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${color.glow}, ${alpha * 0.28})`;
    ctx.fill();

    ctx.strokeStyle = `rgba(${color.stroke}, ${alpha})`;
    ctx.lineWidth = Math.max(1, radius * 0.135);
    ctx.lineCap = 'round';

    const branches = 6;
    for (let i = 0; i < branches; i += 1) {
      const a = (Math.PI * 2 * i) / branches;
      const cos = Math.cos(a);
      const sin = Math.sin(a);

      // Main crystal arm
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(cos * radius, sin * radius);
      ctx.stroke();

      if (variant === 'crystal' && radius >= 5.2) {
        // Two symmetric V-shaped dendritic side branches
        const mid = radius * 0.58;
        const arm = radius * 0.34;
        const mx = cos * mid;
        const my = sin * mid;

        ctx.beginPath();
        ctx.moveTo(mx, my);
        ctx.lineTo(mx + Math.cos(a + 0.62) * arm, my + Math.sin(a + 0.62) * arm);
        ctx.moveTo(mx, my);
        ctx.lineTo(mx + Math.cos(a - 0.62) * arm, my + Math.sin(a - 0.62) * arm);
        ctx.stroke();
      }
    }

    // Crisp white center sparkle
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(1.1, radius * 0.16), 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha * 1.15)})`;
    ctx.fill();

    ctx.restore();
  }

  function tickSnow() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // 1. Update & render ambient snowflakes
    for (let i = 0; i < ambientFlakes.length; i += 1) {
      const f = ambientFlakes[i];
      f.phase += f.swayFreq;
      f.x += f.vx + Math.sin(f.phase) * f.swayAmp;
      f.y += f.vy;
      f.angle += f.spin;

      if (f.y > height + 20 || f.x < -30 || f.x > width + 30) {
        ambientFlakes[i] = createAmbientFlake(false);
        continue;
      }

      drawSnowflake(f.x, f.y, f.size, f.angle, f.alpha, f.color, f.variant);
    }

    // 2. Update & render mouse trail & click burst snowflakes
    for (let i = trailFlakes.length - 1; i >= 0; i -= 1) {
      const p = trailFlakes[i];
      p.life += 1;
      if (p.life >= p.maxLife) {
        trailFlakes.splice(i, 1);
        continue;
      }

      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.swayPhase += 0.08;
      p.x += p.vx + Math.sin(p.swayPhase) * 0.35;
      p.y += p.vy;
      p.angle += p.spin;

      const progress = p.life / p.maxLife;
      const fadeIn = Math.min(1, p.life / 6);
      const fadeOut = 1 - Math.pow(progress, 1.7);
      const alpha = fadeIn * fadeOut * 0.85;
      const scale = 0.72 + fadeIn * 0.28 - progress * 0.22;

      drawSnowflake(p.x, p.y, p.size * scale, p.angle, alpha, p.color, p.variant);
    }

    if (snowEnabled) {
      animId = requestAnimationFrame(tickSnow);
    }
  }

  function syncSnowUI() {
    if (!snowToggle) return;
    snowToggle.setAttribute('aria-pressed', String(snowEnabled));
    const label = snowToggle.querySelector('.effect-label');
    if (label) {
      label.textContent = snowEnabled ? 'Snow On' : 'Snow Off';
    }
  }

  function startSnow() {
    if (!canvas || !ctx) return;
    cancelAnimationFrame(animId);
    if (!ambientFlakes.length) initAmbient();
    animId = requestAnimationFrame(tickSnow);
  }

  function stopSnow() {
    cancelAnimationFrame(animId);
    trailFlakes.length = 0;
    if (ctx) ctx.clearRect(0, 0, width, height);
  }

  if (canvas && ctx) {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    window.addEventListener('pointermove', (event) => {
      if (!snowEnabled) return;
      const now = performance.now();
      const x = event.clientX;
      const y = event.clientY;

      if (lastPointerX !== null && lastPointerY !== null) {
        const dx = x - lastPointerX;
        const dy = y - lastPointerY;
        const dist = Math.hypot(dx, dy);

        if (dist >= 10 || now - lastSpawnTime > 45) {
          const count = dist > 36 ? 2 : 1;
          for (let i = 0; i < count; i += 1) {
            spawnTrailFlake(x, y, dx, dy, false);
          }
          lastSpawnTime = now;
        }
      }
      lastPointerX = x;
      lastPointerY = y;
    }, { passive: true });

    window.addEventListener('pointerdown', (event) => {
      if (!snowEnabled) return;
      // Avoid burst when clicking inside modal close or toggle
      if (event.target.closest('#snow-toggle')) return;
      const burstCount = 12;
      for (let i = 0; i < burstCount; i += 1) {
        spawnTrailFlake(event.clientX, event.clientY, 0, 0, true);
      }
    }, { passive: true });

    if (snowToggle) {
      snowToggle.addEventListener('click', () => {
        snowEnabled = !snowEnabled;
        try {
          localStorage.setItem(SNOW_STORAGE_KEY, String(snowEnabled));
        } catch {
          // ignore storage errors
        }
        syncSnowUI();
        if (snowEnabled) {
          startSnow();
          showToast('Snowflake effects enabled ❄');
        } else {
          stopSnow();
          showToast('Snowflake effects paused');
        }
      });
    }

    syncSnowUI();
    if (snowEnabled) {
      startSnow();
    }
  }

  /* =========================================================
     2. Toast helper & Click-to-copy Email
     ========================================================= */
  const toastEl = document.getElementById('toast');
  let toastTimer = 0;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Email copied: ${email}`);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });

  /* =========================================================
     3. Publication Filter Tabs
     ========================================================= */
  const pubTabs = document.querySelectorAll('[data-pub-filter]');
  const pubItems = document.querySelectorAll('.pub-item');
  const pubHeading = document.getElementById('publications-heading');

  pubTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.pubFilter;
      pubTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (pubHeading) {
        if (filter === 'selected') pubHeading.textContent = 'Selected Publications';
        else if (filter === 'highlight') pubHeading.textContent = 'Oral & Highlight Publications';
        else pubHeading.textContent = 'All Publications';
      }

      pubItems.forEach((item) => {
        const isFeatured = item.dataset.featured === 'true';
        const isHighlight = item.dataset.highlight === 'true';
        const show =
          filter === 'all' ||
          (filter === 'selected' && isFeatured) ||
          (filter === 'highlight' && isHighlight);
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* =========================================================
     4. News Expand / Collapse
     ========================================================= */
  const newsGroups = document.getElementById('news-groups');
  const newsToggle = document.getElementById('news-toggle');

  if (newsGroups && newsToggle) {
    const defaultLabel = newsToggle.textContent.trim();
    newsToggle.addEventListener('click', () => {
      const expanded = newsGroups.classList.toggle('is-expanded');
      newsToggle.setAttribute('aria-expanded', String(expanded));
      newsToggle.textContent = expanded ? 'Show recent news only' : defaultLabel;
    });
  }

  /* =========================================================
     5. Paper Figure Lightbox
     ========================================================= */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = btn.dataset.lightboxSrc;
      lightboxImg.alt = btn.dataset.lightboxCaption || 'Paper figure';
      if (lightboxCaption) {
        lightboxCaption.textContent = btn.dataset.lightboxCaption || '';
      }
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  /* =========================================================
     6. Mobile Menu, Scroll Reveal, Progress Bar & Back-to-Top
     ========================================================= */
  const mobileNav = document.querySelector('.mobile-nav');
  if (mobileNav) {
    mobileNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        mobileNav.open = false;
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (lightbox && !lightbox.hidden) closeLightbox();
      if (mobileNav && mobileNav.open) mobileNav.open = false;
    }
  });

  // Scroll Reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Reading progress bar, active nav highlight & back-to-top
  const progressBar = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('[data-nav-target]');
  const sections = Array.from(navLinks)
    .map((link) => document.getElementById(link.dataset.navTarget))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
    }
    if (backToTop) {
      backToTop.hidden = scrollTop < 360;
    }

    let currentId = sections[0]?.id;
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 130) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.navTarget === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();

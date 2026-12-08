(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsFineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const projectData = {
    schoolsafe: {
      title: 'SchoolSafe',
      summary:
        'Sistem penjemputan siswa multi-sekolah yang membantu pihak sekolah mencatat, memverifikasi, dan mengaudit proses penjemputan siswa secara terstruktur.',
      image: 'assets/schoolsafe-landing.png',
      alt: 'Tampilan aplikasi SchoolSafe',
      tech: ['Laravel 12', 'React', 'TypeScript', 'Inertia', 'MySQL', 'Pest / Vitest'],
      contributions: [
        'Menyusun alur role untuk Super Admin, School Admin, Gate Officer, Teacher, dan Parent.',
        'Membangun alur pickup person, face profile, liveness challenge, dan pickup event dengan fokus pada logika backend.',
        'Menerapkan isolasi data per sekolah, transaksi database, idempotency, rate limit, dan audit aktivitas.',
        'Menyusun pengujian untuk authorization, tenant isolation, concurrency, dan alur bisnis utama.'
      ],
      focus:
        'Refactoring controller dan halaman besar menjadi service, action, component, dan reusable hook.',
      actions: [
        { label: 'Buka Live Demo', href: 'https://imkul7.github.io/schoolsafe/', primary: true },
        { label: 'Lihat GitHub', href: 'https://github.com/imKul7', primary: false }
      ]
    },
    studyflow: {
      title: 'StudyFlow',
      summary:
        'Aplikasi manajemen belajar yang menyatukan perencanaan tugas, catatan, agenda, timer fokus, sesi belajar, analytics, dan dashboard admin.',
      image: 'assets/studyflow-landing.png',
      alt: 'Tampilan aplikasi StudyFlow',
      tech: ['Laravel 12 API', 'Sanctum', 'React', 'TypeScript', 'Vite', 'MySQL'],
      contributions: [
        'Menghubungkan Laravel REST API dengan frontend React dan TypeScript.',
        'Membangun CRUD subjects, tasks, notes, agendas, dan study sessions dengan fokus pada struktur API dan data.',
        'Mengerjakan alur focus timer, analytics, profil pengguna, dan dashboard admin.',
        'Menerapkan autentikasi bearer token menggunakan Laravel Sanctum.'
      ],
      focus:
        'Memperkuat reset password dengan token/OTP, mengurangi penyimpanan token di localStorage, dan menambah feature test.',
      actions: [
        { label: 'Buka Live Demo', href: 'https://studyflow.xo.je/', primary: true },
        { label: 'Lihat GitHub', href: 'https://github.com/imKul7', primary: false }
      ]
    },
    workout: {
      title: 'WorkoutApp',
      summary:
        'Aplikasi kebugaran yang membantu pengguna memilih program latihan, menjalankan sesi workout, mencatat progres, dan memantau statistik profil.',
      image: 'assets/workoutapp-landing.png',
      alt: 'Tampilan aplikasi WorkoutApp',
      tech: ['Laravel 9', 'Blade', 'JavaScript', 'Vite', 'MySQL'],
      contributions: [
        'Membangun alur register/login, pemilihan profil latihan, dan program Gym, Cardio, serta Calisthenics.',
        'Mengembangkan workout session, pencatatan progres, serta penyelesaian sesi menggunakan database transaction.',
        'Menampilkan perhitungan BMI, riwayat workout, statistik profil, dan tingkat penyelesaian.',
        'Menerapkan pemeriksaan kepemilikan sesi dan validasi program di sisi backend.'
      ],
      focus:
        'Melengkapi migration dan seeder domain, menambah feature test, serta memindahkan data latihan menjadi database-driven.',
      actions: [
        { label: 'Buka Live Demo', href: 'https://workoutapp.xo.je/', primary: true },
        { label: 'Lihat GitHub', href: 'https://github.com/imKul7', primary: false }
      ]
    },
    edugate: {
      title: 'EduGate',
      summary:
        'Sistem penerimaan peserta didik dengan alur formulir admisi, unggah dokumen, pembayaran, verifikasi admin, seleksi, dan notifikasi.',
      image: 'assets/edugate-landing.png',
      alt: 'Tampilan aplikasi EduGate',
      tech: ['Node.js', 'Express', 'React', 'Vite', 'MySQL', 'JWT', 'Multer'],
      contributions: [
        'Mengintegrasikan frontend React dengan backend Node.js dan Express.',
        'Mengerjakan alur auth, admissions, documents, payments, selections, dan notifications.',
        'Membuat dashboard pendaftar dan admin untuk menjalankan proses admisi end-to-end.',
        'Menggunakan MySQL, JWT, dan Multer untuk pengelolaan data, autentikasi, dan unggah dokumen.'
      ],
      focus:
        'Menambahkan middleware verifikasi JWT dan role di backend, private file storage, validasi unggahan, rate limiting, dan pengujian otomatis.',
      actions: [
        { label: 'Buka Live Demo', href: 'https://imkul7.github.io/edugate/', primary: true },
        { label: 'Lihat GitHub', href: 'https://github.com/imKul7/edugate', primary: false }
      ]
    }
  };

  const heroReadyListeners = [];
  const onHeroReady = (fn) => heroReadyListeners.push(fn);
  const triggerHeroReady = () => {
    heroReadyListeners.forEach((fn) => fn());
  };

  /* =========================================================
     1. PRELOADER (00:00 - 00:04)
     ========================================================= */
  const preloader = document.getElementById('preloader');
  const preloaderValue = document.getElementById('preloader-value');
  const preloaderFill = document.getElementById('preloader-fill');

  const finishPreloader = (instant = false) => {
    if (!preloader) {
      triggerHeroReady();
      return;
    }
    if (instant) {
      preloader.remove();
      document.body.classList.remove('is-loading');
      triggerHeroReady();
      return;
    }
    if (preloaderValue) preloaderValue.textContent = '100';
    if (preloaderFill) preloaderFill.style.width = '100%';
    window.setTimeout(() => {
      preloader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      try {
        sessionStorage.setItem('drr_preloader_seen', '1');
      } catch (_) {}
      triggerHeroReady();
      window.setTimeout(() => preloader.remove(), 500);
    }, 160);
  };

  const initPreloader = () => {
    const hash = window.location.hash;
    const isDirectHash =
      hash.startsWith('#proyek/') ||
      hash === '#tentang' ||
      hash === '#portofolio' ||
      hash === '#kontak';
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem('drr_preloader_seen') === '1';
    } catch (_) {}

    if (!preloader || reducedMotion || isDirectHash || alreadySeen) {
      finishPreloader(true);
      return;
    }

    document.body.classList.add('is-loading');
    const criticalAssets = [
      'assets/foto-dwi.jpg',
      'assets/schoolsafe-landing.png',
      'assets/studyflow-landing.png'
    ];

    let loadedCount = 0;
    let targetPercent = 18;
    let displayedPercent = 0;
    let done = false;

    const markOne = () => {
      loadedCount += 1;
      const ratio = loadedCount / criticalAssets.length;
      targetPercent = Math.max(targetPercent, Math.round(25 + ratio * 75));
    };

    criticalAssets.forEach((src) => {
      const img = new Image();
      img.onload = markOne;
      img.onerror = markOne;
      img.src = src;
    });

    const maxTimeout = window.setTimeout(() => {
      targetPercent = 100;
    }, 2000);

    const tick = () => {
      if (done) return;
      if (document.readyState === 'complete' && loadedCount >= criticalAssets.length) {
        targetPercent = 100;
      }
      const step = Math.max(1.4, (targetPercent - displayedPercent) * 0.18);
      displayedPercent = Math.min(targetPercent, displayedPercent + step);
      const rounded = Math.round(displayedPercent);
      if (preloaderValue) preloaderValue.textContent = String(rounded);
      if (preloaderFill) preloaderFill.style.width = `${rounded}%`;

      if (rounded >= 100) {
        done = true;
        window.clearTimeout(maxTimeout);
        finishPreloader(false);
        return;
      }
      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  /* =========================================================
     2. METEOR SHOWER (5-10 DESKTOP, 3-5 MOBILE) & TWINKLING STARS
     ========================================================= */
  const initParticlesAndMeteors = () => {
    const canvas = document.getElementById('bg-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars = [];
    let meteors = [];
    let rafId = 0;
    let isRunning = false;

    const isMobile = () => width <= 760;

    const starPalette = [
      [244, 242, 233], // Soft Ivory
      [200, 205, 213], // Soft Silver
      [118, 174, 255]  // Light Blue
    ];

    const createMeteor = (initialStagger = false) => {
      const mobile = isMobile();
      const angleDeg = 136 + Math.random() * 14; // Diagonal upper-right -> lower-left
      const rad = (angleDeg * Math.PI) / 180;
      const speed = mobile ? 6.5 + Math.random() * 3.2 : 8.5 + Math.random() * 5.2;
      const tailLen = mobile ? 85 + Math.random() * 55 : 120 + Math.random() * 110;
      const brightness = 0.58 + Math.random() * 0.42;
      const tint = Math.random() < 0.35 ? 'ivory' : 'blue';

      const startX = width * (0.28 + Math.random() * 0.86);
      const startY = -30 + Math.random() * (height * 0.48);

      return {
        x: startX,
        y: startY,
        vx: Math.cos(rad) * speed,
        vy: Math.sin(rad) * speed,
        ux: Math.cos(rad),
        uy: Math.sin(rad),
        tailLen,
        brightness,
        tint,
        width: (mobile ? 1.1 : 1.3) + Math.random() * 0.85,
        life: 0,
        maxLife: (mobile ? 38 : 48) + Math.random() * 26,
        delay: initialStagger ? Math.floor(Math.random() * 90) : Math.floor(Math.random() * 38)
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mobile = isMobile();
      const starCount = mobile
        ? Math.min(58, Math.max(36, Math.floor((width * height) / 9000)))
        : Math.min(130, Math.max(78, Math.floor((width * height) / 11500)));

      stars = Array.from({ length: starCount }, (_, idx) => {
        const rgb = starPalette[idx % starPalette.length];
        const isCross = idx < (mobile ? 5 : 10);
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: isCross ? 1.35 + Math.random() * 0.7 : 0.45 + Math.random() * 1.05,
          baseA: isCross ? 0.48 + Math.random() * 0.3 : 0.16 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.015 + Math.random() * 0.035,
          rgb,
          isCross
        };
      });

      const targetMeteors = mobile ? 4 : 7;
      meteors = Array.from({ length: targetMeteors }, () => createMeteor(true));

      if (reducedMotion) drawStatic();
    };

    const drawCrossSparkle = (x, y, size, alpha, rgb) => {
      ctx.save();
      ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(alpha * 0.82).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(x - size, y);
      ctx.lineTo(x + size, y);
      ctx.moveTo(x, y - size);
      ctx.lineTo(x, y + size);
      ctx.stroke();

      ctx.fillStyle = `rgba(244, 242, 233, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, 1.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        if (s.isCross) {
          drawCrossSparkle(s.x, s.y, 4.5, s.baseA, s.rgb);
        } else {
          ctx.fillStyle = `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, ${s.baseA})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const frame = () => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);

      // Persistent twinkling stars + cross-sparkle stars
      for (const s of stars) {
        s.phase += s.twinkleSpeed;
        const twinkle = 0.55 + 0.45 * Math.sin(s.phase);
        const alpha = Math.min(1, s.baseA * twinkle);

        if (s.isCross) {
          drawCrossSparkle(s.x, s.y, 3.8 + twinkle * 2.8, alpha, s.rgb);
        } else {
          ctx.fillStyle = `rgba(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Concurrent meteor shower
      for (let i = 0; i < meteors.length; i += 1) {
        const m = meteors[i];
        if (m.delay > 0) {
          m.delay -= 1;
          continue;
        }

        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;

        const progress = m.life / m.maxLife;
        const fadeIn = Math.min(1, progress * 5.5);
        const fadeOut = Math.max(0, 1 - Math.max(0, (progress - 0.62) / 0.38));
        const alpha = fadeIn * fadeOut * m.brightness;

        const tailX = m.x - m.ux * m.tailLen;
        const tailY = m.y - m.uy * m.tailLen;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        if (m.tint === 'ivory') {
          grad.addColorStop(0, `rgba(244, 242, 233, ${(alpha * 0.96).toFixed(3)})`);
          grad.addColorStop(0.22, `rgba(200, 205, 213, ${(alpha * 0.68).toFixed(3)})`);
          grad.addColorStop(0.6, `rgba(118, 174, 255, ${(alpha * 0.24).toFixed(3)})`);
        } else {
          grad.addColorStop(0, `rgba(244, 242, 233, ${(alpha * 0.95).toFixed(3)})`);
          grad.addColorStop(0.2, `rgba(118, 174, 255, ${(alpha * 0.78).toFixed(3)})`);
          grad.addColorStop(0.58, `rgba(56, 123, 255, ${(alpha * 0.28).toFixed(3)})`);
        }
        grad.addColorStop(1, 'rgba(56, 123, 255, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = m.width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        // Bright meteor head
        const headGlow = ctx.createRadialGradient(m.x, m.y, 0.4, m.x, m.y, 8);
        headGlow.addColorStop(0, `rgba(244, 242, 233, ${(alpha * 0.95).toFixed(3)})`);
        headGlow.addColorStop(0.4, `rgba(118, 174, 255, ${(alpha * 0.5).toFixed(3)})`);
        headGlow.addColorStop(1, 'rgba(56, 123, 255, 0)');
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.6, 0, Math.PI * 2);
        ctx.fill();

        if (m.life >= m.maxLife || m.x < -160 || m.y > height + 160) {
          meteors[i] = createMeteor(false);
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reducedMotion || isRunning || document.hidden) return;
      isRunning = true;
      rafId = requestAnimationFrame(frame);
    };

    const stop = () => {
      isRunning = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stop();
      } else if (!reducedMotion) {
        start();
      }
    });

    onHeroReady(() => {
      const heroTitle = document.querySelector('.noir-hero');
      if (heroTitle) heroTitle.classList.add('noir-revealed');
      if (!reducedMotion) start();
    });
  };

  /* =========================================================
     3. UNIFIED SURFACE CURSOR LIGHTING (HOVER + FINE POINTER)
     ========================================================= */
  const initCursorLighting = () => {
    if (!supportsFineHover || reducedMotion) return;

    // Smoothly lagging cobalt spotlight in Hero
    const hero = document.getElementById('beranda');
    const heroLight = document.getElementById('hero-cursor-light');
    if (hero && heroLight) {
      let targetX = hero.clientWidth * 0.45;
      let targetY = hero.clientHeight * 0.4;
      let curX = targetX;
      let curY = targetY;
      let active = false;
      let rafId = 0;

      const tickHeroLight = () => {
        curX += (targetX - curX) * 0.11;
        curY += (targetY - curY) * 0.11;
        heroLight.style.setProperty('--hx', `${curX.toFixed(1)}px`);
        heroLight.style.setProperty('--hy', `${curY.toFixed(1)}px`);

        const dist = Math.hypot(targetX - curX, targetY - curY);
        if (active || dist > 0.6) {
          rafId = requestAnimationFrame(tickHeroLight);
        } else {
          rafId = 0;
        }
      };

      const ensureRunning = () => {
        if (!rafId && !document.hidden) {
          rafId = requestAnimationFrame(tickHeroLight);
        }
      };

      hero.addEventListener(
        'pointermove',
        (event) => {
          const rect = hero.getBoundingClientRect();
          targetX = event.clientX - rect.left;
          targetY = event.clientY - rect.top;
          if (!active) {
            active = true;
            heroLight.classList.add('is-active');
          }
          ensureRunning();
        },
        { passive: true }
      );

      hero.addEventListener('pointerleave', () => {
        active = false;
        heroLight.classList.remove('is-active');
      });
    }

    // Local LED edge reflection on interactive & framed surfaces
    const interactiveSurfaces = document.querySelectorAll(
      '.btn, .icon-btn, .project-card, .credential-card, .stat-card, .tech-tile, .direct-row, .nav-capsule'
    );

    interactiveSurfaces.forEach((el) => {
      el.addEventListener(
        'pointermove',
        (event) => {
          const rect = el.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          el.style.setProperty('--mx', `${x.toFixed(1)}px`);
          el.style.setProperty('--my', `${y.toFixed(1)}px`);
          el.style.setProperty('--spot-alpha', '1');
        },
        { passive: true }
      );

      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--spot-alpha', '0');
      });
    });

    // Subtle magnetic hover on primary controls & social icons
    document.querySelectorAll('.btn, .icon-btn, .back-to-top').forEach((el) => {
      el.addEventListener(
        'pointermove',
        (event) => {
          const rect = el.getBoundingClientRect();
          const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
          el.style.transform = `translate3d(${(dx * 4.5).toFixed(2)}px, ${(dy * 3.5).toFixed(2)}px, 0)`;
        },
        { passive: true }
      );

      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });

    // Gentle 3D perspective tilt on project cards
    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener(
        'pointermove',
        (event) => {
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width - 0.5;
          const py = (event.clientY - rect.top) / rect.height - 0.5;
          const rotY = (px * 7.5).toFixed(2);
          const rotX = (-py * 6.5).toFixed(2);
          card.style.transform = `perspective(920px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
        },
        { passive: true }
      );

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  };

  /* =========================================================
     4. INTERACTIVE LANYARD ID CARD (CONNECTED SVG STRAP + WEIGHTED PHYSICS)
     ========================================================= */
  const initLanyardCard = () => {
    const heroEl = document.getElementById('beranda');
    const stage = document.getElementById('lanyard-stage');
    const unit = document.getElementById('lanyard-card-unit');
    const card = document.getElementById('id-card');
    const lineEdge = document.getElementById('lanyard-line-edge');
    const lineMain = document.getElementById('lanyard-line-main');
    const lineStitch = document.getElementById('lanyard-line-stitch');

    if (!stage || !unit || !card || !lineMain) return;

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
    // Smooth rubber-band resistance near drag limits
    const softLimit = (val, max) => {
      if (max <= 0) return 0;
      const abs = Math.abs(val);
      if (abs <= max * 0.65) return val;
      const excess = abs - max * 0.65;
      const range = max * 0.35;
      const damped = max * 0.65 + (range * excess) / (range + excess * 0.9);
      return Math.sign(val) * Math.min(max * 1.12, damped);
    };

    const metrics = {
      anchorX: 160,
      anchorY: -90,
      restX: 160,
      restY: 110,
      unitHalfW: 120,
      maxSide: 190,
      maxDown: 190,
      maxUp: 70
    };

    const state = {
      x: 160,
      y: 110,
      vx: 0,
      vy: 0,
      angle: 0,
      vAngle: 0,
      rotY: 0,
      vRotY: 0,
      dragging: false,
      pointerId: null,
      grabOffsetX: 0,
      grabOffsetY: 0,
      lastClientX: 0,
      lastClientY: 0,
      lastTime: 0,
      smoothVx: 0,
      smoothVy: 0,
      rafId: 0
    };

    const measureStage = (resetToRest = false) => {
      const stageRect = stage.getBoundingClientRect();
      const heroRect = heroEl ? heroEl.getBoundingClientRect() : stageRect;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw <= 760;

      metrics.unitHalfW = (unit.offsetWidth || card.offsetWidth || 228) / 2;
      metrics.anchorX = stageRect.width / 2;
      // Scroll-independent top anchor pinned strictly above the hero stage
      const stageOffsetInHero = Math.max(0, stageRect.top - heroRect.top);
      metrics.anchorY = mobile ? -24 : -Math.min(180, stageOffsetInHero + 12);

      metrics.restX = metrics.anchorX;
      // Leave generous vertical room below the card for deep downward drag
      metrics.restY = mobile ? 76 : clamp(vh * 0.13, 66, 128);

      // Target drag distances: ~22-25% vh down, ~14-18% vw sideways
      metrics.maxDown = mobile ? clamp(vh * 0.18, 95, 160) : clamp(vh * 0.25, 155, 250);
      // Never allow upward pull to invert above the top anchor
      metrics.maxUp = Math.min(84, Math.max(18, metrics.restY - (metrics.anchorY + 48)));
      metrics.maxSide = mobile ? clamp(vw * 0.24, 80, 130) : clamp(vw * 0.16, 140, 245);

      if (resetToRest) {
        state.x = metrics.restX;
        state.y = metrics.restY;
        state.vx = 0;
        state.vy = 0;
        state.angle = 0;
        state.vAngle = 0;
        state.rotY = 0;
        state.vRotY = 0;
      }
      render();
    };

    const setLine = (el, x1, y1, x2, y2) => {
      if (!el) return;
      el.setAttribute('x1', x1.toFixed(1));
      el.setAttribute('y1', y1.toFixed(1));
      el.setAttribute('x2', x2.toFixed(1));
      el.setAttribute('y2', y2.toFixed(1));
    };

    const render = () => {
      // Strap strictly connects fixed top anchor -> top clasp ring (never below card)
      const claspX = state.x;
      const claspY = Math.max(metrics.anchorY + 12, state.y + 6);

      setLine(lineEdge, metrics.anchorX, metrics.anchorY, claspX, claspY);
      setLine(lineMain, metrics.anchorX, metrics.anchorY, claspX, claspY);
      setLine(lineStitch, metrics.anchorX, metrics.anchorY, claspX, claspY);

      const leftPos = state.x - metrics.unitHalfW;
      unit.style.transform = `translate3d(${leftPos.toFixed(2)}px, ${state.y.toFixed(2)}px, 0) rotate(${state.angle.toFixed(2)}deg)`;

      const tiltX = clamp(-(state.y - metrics.restY) * 0.045, -10, 10);
      card.style.transform = `rotateY(${state.rotY.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg)`;

      // Brief specular sheen reacts to angle/tilt change
      const motionEnergy = Math.min(
        1,
        (Math.abs(state.angle) + Math.abs(state.rotY) + Math.abs(state.vx) * 2) / 28
      );
      const sheenX = clamp(50 + state.angle * 1.5 + state.rotY * 1.6, 6, 94);
      const sheenY = clamp(24 + (state.y - metrics.restY) * 0.18, 8, 90);
      card.style.setProperty('--sheen-x', `${sheenX.toFixed(1)}%`);
      card.style.setProperty('--sheen-y', `${sheenY.toFixed(1)}%`);
      card.style.setProperty('--sheen-opacity', (0.2 + motionEnergy * 0.48).toFixed(2));
    };

    const startPhysicsLoop = () => {
      if (state.rafId || document.hidden) return;
      state.rafId = requestAnimationFrame(stepPhysics);
    };

    const stepPhysics = () => {
      state.rafId = 0;

      if (state.dragging) {
        // Compute natural strap angle from fixed top anchor to current clasp
        const dxAnchor = state.x - metrics.anchorX;
        const dyAnchor = Math.max(30, state.y - metrics.anchorY);
        const strapAngle = -(Math.atan2(dxAnchor, dyAnchor) * 180) / Math.PI;
        const targetAngle = clamp(strapAngle * 0.92 - state.smoothVx * 0.35, -42, 42);
        const targetRotY = clamp(state.smoothVx * 0.7 + dxAnchor * 0.05, -24, 24);

        state.angle += (targetAngle - state.angle) * 0.25;
        state.rotY += (targetRotY - state.rotY) * 0.22;
        render();
        state.rafId = requestAnimationFrame(stepPhysics);
        return;
      }

      if (reducedMotion) {
        // Calm direct return without bouncing
        state.x += (metrics.restX - state.x) * 0.22;
        state.y += (metrics.restY - state.y) * 0.22;
        state.angle *= 0.8;
        state.rotY *= 0.8;
        render();
        const settled =
          Math.abs(state.x - metrics.restX) < 0.25 &&
          Math.abs(state.y - metrics.restY) < 0.25 &&
          Math.abs(state.angle) < 0.1;
        if (settled) {
          state.x = metrics.restX;
          state.y = metrics.restY;
          state.angle = 0;
          state.rotY = 0;
          render();
          return;
        }
        state.rafId = requestAnimationFrame(stepPhysics);
        return;
      }

      // Weighted damped spring-pendulum solver
      const dx = state.x - metrics.restX;
      const dy = state.y - metrics.restY;

      // Horizontal pendulum restoring force (softer -> realistic wide swing)
      // Vertical lanyard elasticity (firmer -> crisp rebound when pulled down)
      const kX = 0.052;
      const kY = 0.095;
      const dampX = 0.935;
      const dampY = 0.885;

      state.vx = (state.vx - dx * kX) * dampX;
      state.vy = (state.vy - dy * kY) * dampY;
      state.x += state.vx;
      state.y += state.vy;

      // Couple card rotation to strap angle + horizontal inertia
      const dxAnchor = state.x - metrics.anchorX;
      const dyAnchor = Math.max(30, state.y - metrics.anchorY);
      const strapAngle = -(Math.atan2(dxAnchor, dyAnchor) * 180) / Math.PI;
      const targetAngle = clamp(strapAngle * 1.05 - state.vx * 0.65, -45, 45);
      state.vAngle = (state.vAngle + (targetAngle - state.angle) * 0.14) * 0.86;
      state.angle += state.vAngle;

      // Coupled 3D yaw twist
      const targetRotY = clamp(state.vx * 0.85, -24, 24);
      state.vRotY = (state.vRotY + (targetRotY - state.rotY) * 0.12) * 0.88;
      state.rotY += state.vRotY;

      render();

      // Settle cleanly to rest with zero perpetual micro-jitter
      const isSettled =
        Math.abs(dx) < 0.25 &&
        Math.abs(dy) < 0.25 &&
        Math.abs(state.vx) < 0.08 &&
        Math.abs(state.vy) < 0.08 &&
        Math.abs(state.angle) < 0.12 &&
        Math.abs(state.vAngle) < 0.08 &&
        Math.abs(state.rotY) < 0.12;

      if (isSettled) {
        state.x = metrics.restX;
        state.y = metrics.restY;
        state.vx = 0;
        state.vy = 0;
        state.angle = 0;
        state.vAngle = 0;
        state.rotY = 0;
        state.vRotY = 0;
        render();
        return;
      }

      state.rafId = requestAnimationFrame(stepPhysics);
    };

    // Entrance weighted swing right when Hero becomes visible
    onHeroReady(() => {
      measureStage(true);
      if (!reducedMotion) {
        state.x = metrics.restX - 38;
        state.y = metrics.restY - 26;
        state.vx = 4.4;
        state.vy = 3.2;
        state.vRotY = -5.2;
        startPhysicsLoop();
      }
    });

    card.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      const stageRect = stage.getBoundingClientRect();
      const pointerX = event.clientX - stageRect.left;
      const pointerY = event.clientY - stageRect.top;

      state.dragging = true;
      state.pointerId = event.pointerId;
      // Preserve exact grab point so card never jumps to center
      state.grabOffsetX = pointerX - state.x;
      state.grabOffsetY = pointerY - state.y;
      state.lastClientX = event.clientX;
      state.lastClientY = event.clientY;
      state.lastTime = performance.now();
      state.smoothVx = 0;
      state.smoothVy = 0;
      state.vx = 0;
      state.vy = 0;

      card.classList.add('is-dragging');
      if (card.setPointerCapture) {
        try {
          card.setPointerCapture(event.pointerId);
        } catch (_) {}
      }
      startPhysicsLoop();
    });

    card.addEventListener('pointermove', (event) => {
      if (!state.dragging || event.pointerId !== state.pointerId) return;
      const stageRect = stage.getBoundingClientRect();
      const pointerX = event.clientX - stageRect.left;
      const pointerY = event.clientY - stageRect.top;

      const rawDx = pointerX - state.grabOffsetX - metrics.restX;
      const rawDy = pointerY - state.grabOffsetY - metrics.restY;

      const limitedDx = softLimit(rawDx, metrics.maxSide);
      const limitedDy =
        rawDy >= 0
          ? softLimit(rawDy, metrics.maxDown)
          : -softLimit(Math.abs(rawDy), metrics.maxUp);

      const now = performance.now();
      const dt = Math.max(8, now - state.lastTime);
      const instVx = ((event.clientX - state.lastClientX) / dt) * 16;
      const instVy = ((event.clientY - state.lastClientY) / dt) * 16;

      state.smoothVx = state.smoothVx * 0.55 + clamp(instVx, -34, 34) * 0.45;
      state.smoothVy = state.smoothVy * 0.55 + clamp(instVy, -34, 34) * 0.45;
      state.lastClientX = event.clientX;
      state.lastClientY = event.clientY;
      state.lastTime = now;

      state.x = metrics.restX + limitedDx;
      state.y = metrics.restY + limitedDy;
      startPhysicsLoop();
    });

    const releasePointer = (event) => {
      if (!state.dragging || (state.pointerId !== null && event.pointerId !== state.pointerId)) {
        return;
      }
      state.dragging = false;
      card.classList.remove('is-dragging');
      if (card.releasePointerCapture && state.pointerId !== null) {
        try {
          card.releasePointerCapture(state.pointerId);
        } catch (_) {}
      }
      state.pointerId = null;

      // If pointer paused briefly before release, bleed off release throw velocity
      const timeSinceMove = performance.now() - state.lastTime;
      const throwScale = timeSinceMove > 90 ? 0.18 : 0.72;
      state.vx = clamp(state.smoothVx * throwScale, -22, 22);
      state.vy = clamp(state.smoothVy * throwScale, -18, 18);

      // Gentle tactile tap swing if clicked without dragging
      if (
        !reducedMotion &&
        Math.abs(state.x - metrics.restX) < 3 &&
        Math.abs(state.y - metrics.restY) < 3 &&
        Math.hypot(state.vx, state.vy) < 1
      ) {
        state.vx = 5.5;
        state.vRotY = -6;
      }

      startPhysicsLoop();
    };

    card.addEventListener('pointerup', releasePointer);
    card.addEventListener('pointercancel', releasePointer);

    // Keyboard swing support
    card.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        state.vx = -10;
        startPhysicsLoop();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        state.vx = 10;
        startPhysicsLoop();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        state.vy = 11;
        startPhysicsLoop();
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        state.vx = state.x >= metrics.restX ? -11 : 11;
        state.vy = 5;
        startPhysicsLoop();
      }
    });

    let resizeTimer = 0;
    window.addEventListener(
      'resize',
      () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => measureStage(!state.dragging), 80);
      },
      { passive: true }
    );

    measureStage(true);
  };

  /* =========================================================
     5. TYPING ROLE EFFECT (HERO)
     ========================================================= */
  const initTypingRole = () => {
    const el = document.getElementById('typing-role');
    if (!el) return;
    const roles = [
      'Junior Web Developer',
      'Laravel & PHP Backend Developer',
      'REST API & MySQL Builder',
      'React & TypeScript Learner'
    ];

    if (reducedMotion) {
      el.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let deleting = false;

    const tick = () => {
      const current = roles[roleIndex];
      if (!deleting) {
        charIndex += 1;
        el.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          deleting = true;
          window.setTimeout(tick, 1800);
          return;
        }
        window.setTimeout(tick, 72);
      } else {
        charIndex -= 1;
        el.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(tick, 320);
          return;
        }
        window.setTimeout(tick, 38);
      }
    };

    window.setTimeout(() => {
      deleting = true;
      tick();
    }, 1800);
  };

  /* =========================================================
     6. SLIDING NAVBAR INDICATOR, UNIFIED TARGET SCROLL & REVEAL
     ========================================================= */
  const initNavigationAndReveal = () => {
    const capsule = document.getElementById('nav-capsule');
    const indicator = document.getElementById('nav-indicator');
    const navLinks = [...document.querySelectorAll('.nav-link')];
    const sections = [...document.querySelectorAll('main > section[id]')];
    const validSectionIds = new Set(sections.map((s) => s.id));

    let currentSection = 'beranda';
    let programmaticSeq = 0;
    let isProgrammaticScroll = false;
    let settleFallbackTimer = 0;

    const getNavbarClearance = () => {
      const navRect = capsule ? capsule.getBoundingClientRect() : null;
      const navBottom = navRect ? navRect.bottom : 62;
      const breathingGap = window.innerWidth <= 760 ? 18 : 22;
      return Math.round(navBottom + breathingGap);
    };

    const getSectionAnchorElement = (sectionId) => {
      if (sectionId === 'tentang') {
        return (
          document.querySelector('#tentang .about-trio') ||
          document.getElementById('about-heading') ||
          document.getElementById('tentang')
        );
      }
      if (sectionId === 'portofolio') {
        return (
          document.getElementById('portfolio-heading') ||
          document.getElementById('portofolio')
        );
      }
      if (sectionId === 'kontak') {
        return (
          document.getElementById('contact-heading') ||
          document.getElementById('kontak')
        );
      }
      return document.getElementById(sectionId);
    };

    const getLayoutTop = (el) => {
      let top = 0;
      let node = el;
      while (node) {
        top += node.offsetTop || 0;
        node = node.offsetParent;
      }
      return top;
    };

    const computeSectionScrollTop = (sectionId) => {
      if (sectionId === 'beranda') return 0;
      const targetEl = getSectionAnchorElement(sectionId);
      if (!targetEl) return 0;
      // Use layout offsetTop so pre-reveal translateY(20px) never skews final landing position
      const absoluteTop = getLayoutTop(targetEl);
      const clearance = getNavbarClearance();
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.max(0, Math.min(maxScroll, Math.round(absoluteTop - clearance)));
    };

    const moveIndicator = (targetLink, animate = true) => {
      if (!indicator || !targetLink) return;
      if (!animate) {
        indicator.classList.remove('is-animated');
      } else {
        indicator.classList.add('is-animated');
      }
      indicator.style.width = `${targetLink.offsetWidth}px`;
      indicator.style.transform = `translate3d(${targetLink.offsetLeft}px, 0, 0)`;
      indicator.classList.add('is-ready');
    };

    const setActiveNav = (id, { animate = true } = {}) => {
      if (!validSectionIds.has(id)) return;
      currentSection = id;
      let activeLink = null;
      navLinks.forEach((link) => {
        const isActive = link.dataset.section === id;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
          activeLink = link;
        } else {
          link.removeAttribute('aria-current');
        }
      });
      if (activeLink) moveIndicator(activeLink, animate);
    };

    const releaseProgrammaticLock = () => {
      isProgrammaticScroll = false;
      window.clearTimeout(settleFallbackTimer);
      settleFallbackTimer = 0;
    };

    const scrollToSection = (
      sectionId,
      { smooth = true, updateHash = true } = {}
    ) => {
      if (!validSectionIds.has(sectionId)) return;

      // Cancel any previous navigation so rapid clicks always honor the last target
      programmaticSeq += 1;
      const seq = programmaticSeq;
      window.clearTimeout(settleFallbackTimer);

      const targetY = computeSectionScrollTop(sectionId);
      const useSmooth = smooth && !reducedMotion;

      if (updateHash) {
        const nextHash = `#${sectionId}`;
        if (window.location.hash !== nextHash) {
          history.pushState(null, '', nextHash);
        }
      }

      setActiveNav(sectionId, { animate: useSmooth });

      if (!useSmooth || Math.abs(window.scrollY - targetY) <= 1) {
        isProgrammaticScroll = false;
        window.scrollTo({ top: targetY, behavior: 'auto' });
        return;
      }

      isProgrammaticScroll = true;
      window.scrollTo({ top: targetY, behavior: 'smooth' });

      // Release lock right when smooth scroll settles (scrollend + idle fallback)
      const onScrollEnd = () => {
        if (seq !== programmaticSeq) return;
        releaseProgrammaticLock();
      };
      window.addEventListener('scrollend', onScrollEnd, { once: true });

      settleFallbackTimer = window.setTimeout(() => {
        if (seq !== programmaticSeq) return;
        releaseProgrammaticLock();
      }, 1100);
    };

    // Single unified click handler for ALL in-page section links (navbar, hero CTAs, about, footer)
    document
      .querySelectorAll('a[href^="#"]')
      .forEach((anchor) => {
        const href = anchor.getAttribute('href');
        if (!href || href.length < 2) return;
        const targetId = href.slice(1);
        if (!validSectionIds.has(targetId)) return;

        anchor.addEventListener('click', (event) => {
          event.preventDefault();
          scrollToSection(targetId, { smooth: true, updateHash: true });
        });
      });

    // If user starts manual wheel/touch scroll during smooth scroll, immediately hand control back
    window.addEventListener('wheel', releaseProgrammaticLock, { passive: true });
    window.addEventListener('touchstart', releaseProgrammaticLock, { passive: true });

    // Scroll spy aligned with actual visual content anchors + hysteresis
    let scrollTicking = false;
    const evaluateScrollSection = () => {
      scrollTicking = false;
      if (isProgrammaticScroll) return;

      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const docH = document.documentElement.scrollHeight;

      if (scrollY <= 12) {
        if (currentSection !== 'beranda') setActiveNav('beranda');
        return;
      }

      if (scrollY + vh >= docH - 48) {
        if (currentSection !== 'kontak') setActiveNav('kontak');
        return;
      }

      const probeLine = getNavbarClearance() + Math.min(140, vh * 0.18);
      let bestId = 'beranda';

      for (const sec of sections) {
        if (sec.id === 'beranda') continue;
        const anchorEl = getSectionAnchorElement(sec.id);
        if (!anchorEl) continue;
        const topInView = anchorEl.getBoundingClientRect().top;
        const hysteresis = sec.id === currentSection ? 36 : -36;
        if (topInView <= probeLine + hysteresis) {
          bestId = sec.id;
        }
      }

      if (bestId !== currentSection) {
        setActiveNav(bestId, { animate: true });
      }
    };

    window.addEventListener(
      'scroll',
      () => {
        if (isProgrammaticScroll) {
          // Keep extending short idle-settle timer while smooth scroll is actively moving
          window.clearTimeout(settleFallbackTimer);
          settleFallbackTimer = window.setTimeout(releaseProgrammaticLock, 180);
          return;
        }
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(evaluateScrollSection);
        }
      },
      { passive: true }
    );

    // Handle direct URL reload on #tentang, #portofolio, #kontak and Back/Forward
    const handleHashLanding = (smooth = false) => {
      const hash = window.location.hash;
      if (!hash || hash.startsWith('#proyek/')) return;
      const targetId = hash.slice(1);
      if (validSectionIds.has(targetId)) {
        scrollToSection(targetId, { smooth, updateHash: false });
      }
    };

    window.addEventListener('hashchange', () => handleHashLanding(true));
    window.addEventListener('popstate', () => {
      const hash = window.location.hash;
      if (hash && !hash.startsWith('#proyek/')) {
        handleHashLanding(true);
      }
    });

    const syncIndicatorNoAnim = () => {
      const active = navLinks.find((l) => l.dataset.section === currentSection) || navLinks[0];
      moveIndicator(active, false);
    };

    window.addEventListener('resize', syncIndicatorNoAnim, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        syncIndicatorNoAnim();
        if (window.location.hash && !window.location.hash.startsWith('#proyek/')) {
          handleHashLanding(false);
        }
      });
    }

    if (capsule) {
      requestAnimationFrame(() => {
        const initialHash = window.location.hash.slice(1);
        if (validSectionIds.has(initialHash)) {
          scrollToSection(initialHash, { smooth: false, updateHash: false });
        } else {
          setActiveNav('beranda', { animate: false });
        }
      });
    }

    // Scroll reveal + brief section title transition
    document.querySelectorAll('[data-delay]').forEach((el) => {
      el.style.setProperty('--delay', `${el.dataset.delay}ms`);
    });

    const reveals = [...document.querySelectorAll('.reveal')];
    if (reducedMotion) {
      reveals.forEach((el) => el.classList.add('is-visible'));
    } else {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            if (entry.target.classList.contains('glitch-title')) {
              entry.target.classList.add('glitch-active');
              window.setTimeout(() => entry.target.classList.remove('glitch-active'), 360);
            }
            revealObs.unobserve(entry.target);
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => revealObs.observe(el));
    }

    document.getElementById('back-to-top')?.addEventListener('click', () => {
      scrollToSection('beranda', { smooth: true, updateHash: true });
    });
  };

  /* =========================================================
     7. ACCESSIBLE PORTFOLIO TABS (PROYEK / TEKNOLOGI)
     ========================================================= */
  let activeTabName = 'proyek';
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = [...document.querySelectorAll('[role="tabpanel"]')];

  const activateTab = (tabName, { moveFocus = false } = {}) => {
    const keepScrollY = window.scrollY;
    activeTabName = tabName;

    tabs.forEach((tab) => {
      const selected = tab.dataset.tab === tabName;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && moveFocus) {
        tab.focus({ preventScroll: true });
      }
      if (selected && tab.scrollIntoView) {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });

    panels.forEach((panel) => {
      const match = panel.id === `panel-${tabName}`;
      if (match) {
        panel.removeAttribute('hidden');
      } else {
        panel.hidden = 'until-found';
      }
    });

    if (Math.abs(window.scrollY - keepScrollY) > 2) {
      window.scrollTo({ top: keepScrollY, behavior: 'auto' });
    }
  };

  const initTabs = () => {
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activateTab(tab.dataset.tab));
      tab.addEventListener('keydown', (event) => {
        let nextIndex = null;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex].dataset.tab, { moveFocus: true });
        }
      });
    });

    panels.forEach((panel) => {
      panel.addEventListener('beforematch', () => {
        const name = panel.id.replace('panel-', '');
        activateTab(name);
      });
    });
  };

  /* =========================================================
     8. FULL-PAGE PROJECT DETAIL VIEW (00:38 - 00:43)
     ========================================================= */
  const detailView = document.getElementById('project-detail-view');
  const detailBackBtn = document.getElementById('detail-back-btn');
  const detailCrumb = document.getElementById('detail-crumb');
  const detailTitle = document.getElementById('detail-title');
  const detailSummary = document.getElementById('detail-summary');
  const detailTech = document.getElementById('detail-tech');
  const detailContributions = document.getElementById('detail-contributions');
  const detailFocus = document.getElementById('detail-focus');
  const detailActions = document.getElementById('detail-actions');
  const detailImage = document.getElementById('detail-image');

  let returnState = { scrollY: 0, tab: 'proyek', triggerEl: null };

  const openProjectDetail = (key, { pushHash = true, triggerEl = null } = {}) => {
    const data = projectData[key];
    if (!data || !detailView) return;

    if (detailView.hidden) {
      returnState = {
        scrollY: window.scrollY,
        tab: activeTabName,
        triggerEl
      };
    }

    if (detailCrumb) detailCrumb.textContent = data.title;
    if (detailTitle) detailTitle.textContent = data.title;
    if (detailSummary) detailSummary.textContent = data.summary;
    if (detailFocus) detailFocus.textContent = data.focus;

    if (detailImage) {
      detailImage.src = data.image;
      detailImage.alt = data.alt;
    }

    if (detailTech) {
      detailTech.innerHTML = data.tech
        .map((item) => `<span class="detail-tech-chip">${item}</span>`)
        .join('');
    }

    if (detailContributions) {
      detailContributions.innerHTML = data.contributions
        .map((item) => `<li>${item}</li>`)
        .join('');
    }

    if (detailActions) {
      detailActions.innerHTML = data.actions
        .map(
          (act) =>
            `<a class="btn ${act.primary ? 'btn-primary' : 'btn-secondary'}" href="${act.href}" target="_blank" rel="noopener noreferrer">${act.label}</a>`
        )
        .join('');
    }

    detailView.hidden = false;
    detailView.scrollTop = 0;
    document.body.classList.add('detail-open');

    if (pushHash) {
      history.pushState({ project: key }, '', `#proyek/${key}`);
    }

    detailBackBtn?.focus({ preventScroll: true });
  };

  const closeProjectDetail = ({ updateHash = true } = {}) => {
    if (!detailView || detailView.hidden) return;
    detailView.hidden = true;
    document.body.classList.remove('detail-open');

    if (updateHash && window.location.hash.startsWith('#proyek/')) {
      history.replaceState(null, '', '#portofolio');
    }

    activateTab(returnState.tab || 'proyek');
    window.scrollTo({ top: returnState.scrollY || 0, behavior: 'auto' });

    if (returnState.triggerEl && typeof returnState.triggerEl.focus === 'function') {
      returnState.triggerEl.focus({ preventScroll: true });
    }
  };

  const initProjectDetail = () => {
    document.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openProjectDetail(btn.dataset.openProject, { pushHash: true, triggerEl: btn });
      });
    });

    detailBackBtn?.addEventListener('click', () => {
      if (window.location.hash.startsWith('#proyek/') && window.history.length > 1) {
        history.back();
      } else {
        closeProjectDetail({ updateHash: true });
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && detailView && !detailView.hidden) {
        closeProjectDetail({ updateHash: true });
      }
    });

    window.addEventListener('popstate', () => {
      const hash = window.location.hash;
      if (hash.startsWith('#proyek/')) {
        const key = hash.replace('#proyek/', '');
        openProjectDetail(key, { pushHash: false });
      } else if (detailView && !detailView.hidden) {
        closeProjectDetail({ updateHash: false });
      }
    });

    if (window.location.hash.startsWith('#proyek/')) {
      const key = window.location.hash.replace('#proyek/', '');
      if (projectData[key]) {
        openProjectDetail(key, { pushHash: false });
      }
    }
  };

  /* =========================================================
     9. CONTACT FORM (REAL WHATSAPP & EMAIL ACTIONS)
     ========================================================= */
  const initContactForm = () => {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    const emailBtn = document.getElementById('send-email-btn');
    if (!form) return;

    const getValidatedValues = () => {
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !email || !message) {
        if (feedback) {
          feedback.textContent = 'Mohon lengkapi nama, email, dan pesan terlebih dahulu.';
          feedback.classList.add('is-error');
        }
        return null;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (feedback) {
          feedback.textContent = 'Format email belum valid. Contoh: nama@email.com';
          feedback.classList.add('is-error');
        }
        return null;
      }

      if (feedback) feedback.classList.remove('is-error');
      return { name, email, message };
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const values = getValidatedValues();
      if (!values) return;
      const text = `Halo Dwi, saya ${values.name} (${values.email}).\n\n${values.message}`;
      const url = `https://wa.me/6281283332378?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      if (feedback) {
        feedback.textContent = 'Membuka WhatsApp dengan pesan Anda...';
      }
    });

    emailBtn?.addEventListener('click', () => {
      const values = getValidatedValues();
      if (!values) return;
      const subject = `Pesan Portofolio dari ${values.name}`;
      const body = `Halo Dwi,\n\nNama: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;
      window.location.href = `mailto:raffikuldwi@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (feedback) {
        feedback.textContent = 'Membuka aplikasi email Anda...';
      }
    });
  };

  /* =========================================================
     INIT ALL
     ========================================================= */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initParticlesAndMeteors();
  initLanyardCard();
  initCursorLighting();
  initTypingRole();
  initNavigationAndReveal();
  initTabs();
  initProjectDetail();
  initContactForm();
  initPreloader();
})();

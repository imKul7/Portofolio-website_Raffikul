(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  /* =========================================================
     1. PRELOADER (00:00 - 00:04)
     ========================================================= */
  const preloader = document.getElementById('preloader');
  const preloaderValue = document.getElementById('preloader-value');
  const preloaderFill = document.getElementById('preloader-fill');
  let onHeroReadyCallback = null;

  const finishPreloader = (instant = false) => {
    if (!preloader) return;
    if (instant) {
      preloader.remove();
      document.body.classList.remove('is-loading');
      if (typeof onHeroReadyCallback === 'function') onHeroReadyCallback();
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
      if (typeof onHeroReadyCallback === 'function') onHeroReadyCallback();
      window.setTimeout(() => preloader.remove(), 500);
    }, 180);
  };

  const initPreloader = () => {
    const hash = window.location.hash;
    const isDetailDeepLink = hash.startsWith('#proyek/');
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem('drr_preloader_seen') === '1';
    } catch (_) {}

    if (!preloader || reducedMotion || isDetailDeepLink || alreadySeen) {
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

    // Safety ceiling so preloader never stalls on slow connections
    const maxTimeout = window.setTimeout(() => {
      targetPercent = 100;
    }, 2200);

    const tick = () => {
      if (done) return;
      if (document.readyState === 'complete' && loadedCount >= criticalAssets.length) {
        targetPercent = 100;
      }
      const step = Math.max(1.2, (targetPercent - displayedPercent) * 0.16);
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
     2. SUBTLE SPARSE STARFIELD PARTICLES
     ========================================================= */
  const initParticles = () => {
    const canvas = document.getElementById('bg-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars = [];
    let shootingStar = null;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(55, Math.max(24, Math.floor((width * height) / 26000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.15 + 0.35,
        a: Math.random() * 0.45 + 0.12,
        vy: Math.random() * 0.08 + 0.02
      }));
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        ctx.fillStyle = `rgba(219, 234, 254, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const spawnShootingStar = () => {
      if (shootingStar || Math.random() > 0.004) return;
      shootingStar = {
        x: Math.random() * width * 0.75 + width * 0.1,
        y: Math.random() * height * 0.45,
        vx: -4.2 - Math.random() * 2,
        vy: 2.2 + Math.random() * 1.2,
        life: 0,
        maxLife: 42
      };
    };

    const loop = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(loop);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.y += s.vy;
        if (s.y > height + 4) {
          s.y = -4;
          s.x = Math.random() * width;
        }
        ctx.fillStyle = `rgba(219, 234, 254, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      spawnShootingStar();
      if (shootingStar) {
        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life += 1;
        const alpha = Math.max(0, 1 - shootingStar.life / shootingStar.maxLife) * 0.5;
        const grad = ctx.createLinearGradient(
          shootingStar.x,
          shootingStar.y,
          shootingStar.x - shootingStar.vx * 12,
          shootingStar.y - shootingStar.vy * 12
        );
        grad.addColorStop(0, `rgba(147, 197, 253, ${alpha})`);
        grad.addColorStop(1, 'rgba(147, 197, 253, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x - shootingStar.vx * 12, shootingStar.y - shootingStar.vy * 12);
        ctx.stroke();
        if (shootingStar.life >= shootingStar.maxLife) shootingStar = null;
      }

      rafId = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (reducedMotion) {
      drawStatic();
    } else {
      rafId = requestAnimationFrame(loop);
    }

    return () => cancelAnimationFrame(rafId);
  };

  /* =========================================================
     3. INTERACTIVE LANYARD ID CARD PHYSICS
     ========================================================= */
  const initLanyardCard = () => {
    const rig = document.getElementById('lanyard-rig');
    const card = document.getElementById('id-card');
    if (!rig || !card) return;

    const state = {
      angle: 0,
      velAngle: 0,
      rotY: 0,
      velRotY: 0,
      pullY: 0,
      velPullY: 0,
      dragging: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastTime: 0,
      targetAngle: 0,
      targetPullY: 0,
      targetRotY: 0,
      idlePhase: 0
    };

    const applyTransform = () => {
      rig.style.transform = `translate3d(0, ${state.pullY.toFixed(2)}px, 0) rotate(${state.angle.toFixed(2)}deg)`;
      card.style.transform = `rotateY(${state.rotY.toFixed(2)}deg) rotateX(${(-state.pullY * 0.14).toFixed(2)}deg)`;
      const sheenX = 50 + state.angle * 1.4 + state.rotY * 1.5;
      const sheenY = 24 + state.pullY * 0.8;
      card.style.setProperty('--sheen-x', `${Math.max(5, Math.min(95, sheenX)).toFixed(1)}%`);
      card.style.setProperty('--sheen-y', `${Math.max(5, Math.min(95, sheenY)).toFixed(1)}%`);
    };

    const impulse = (angVel, rotYVel = 0) => {
      if (reducedMotion) return;
      state.velAngle += angVel;
      state.velRotY += rotYVel;
    };

    // Initial weighted drop/swing when hero appears
    onHeroReadyCallback = () => {
      if (reducedMotion) return;
      state.angle = -16;
      state.pullY = -18;
      state.velAngle = 2.6;
      state.velPullY = 3.2;
      state.velRotY = -3.4;
    };

    if (!reducedMotion) {
      const step = () => {
        if (!document.hidden) {
          if (state.dragging) {
            state.angle += (state.targetAngle - state.angle) * 0.28;
            state.pullY += (state.targetPullY - state.pullY) * 0.28;
            state.rotY += (state.targetRotY - state.rotY) * 0.24;
          } else {
            // Natural gentle ambient breeze when nearly at rest
            state.idlePhase += 0.018;
            const breeze = Math.sin(state.idlePhase) * 0.032;

            // Weighted pendulum spring physics
            const stiffness = 0.048;
            const damping = 0.945;
            state.velAngle += (-state.angle * stiffness) + breeze;
            state.velAngle *= damping;
            state.angle += state.velAngle;

            // Vertical bounce
            state.velPullY += -state.pullY * 0.11;
            state.velPullY *= 0.84;
            state.pullY += state.velPullY;

            // 3D yaw twist coupling
            state.velRotY += -state.rotY * 0.065;
            state.velRotY *= 0.91;
            state.rotY += state.velRotY;
          }
          applyTransform();
        }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    card.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      state.dragging = true;
      state.pointerId = event.pointerId;
      state.startX = event.clientX;
      state.startY = event.clientY;
      state.lastX = event.clientX;
      state.lastTime = performance.now();
      card.classList.add('is-dragging');
      if (card.setPointerCapture) {
        try {
          card.setPointerCapture(event.pointerId);
        } catch (_) {}
      }
    });

    card.addEventListener('pointermove', (event) => {
      if (!state.dragging || event.pointerId !== state.pointerId) return;
      const dx = event.clientX - state.startX;
      const dy = event.clientY - state.startY;
      const now = performance.now();
      const dt = Math.max(8, now - state.lastTime);
      const vx = (event.clientX - state.lastX) / dt;

      // Dragging left swings card clockwise (pivot at top), dragging right counter-clockwise
      state.targetAngle = Math.max(-34, Math.min(34, -dx * 0.16));
      state.targetPullY = Math.max(-14, Math.min(28, dy * 0.16));
      state.targetRotY = Math.max(-22, Math.min(22, dx * 0.11));
      state.velAngle = -vx * 4.5;
      state.velRotY = vx * 3.8;

      state.lastX = event.clientX;
      state.lastTime = now;
    });

    const releaseCard = (event) => {
      if (!state.dragging || (state.pointerId !== null && event.pointerId !== state.pointerId)) return;
      state.dragging = false;
      card.classList.remove('is-dragging');
      if (card.releasePointerCapture && state.pointerId !== null) {
        try {
          card.releasePointerCapture(state.pointerId);
        } catch (_) {}
      }
      state.pointerId = null;
      // Add subtle tactile kick if tapped lightly
      if (Math.abs(state.angle) < 2 && Math.abs(state.velAngle) < 0.5) {
        impulse(3.2, -4.5);
      }
    };

    card.addEventListener('pointerup', releaseCard);
    card.addEventListener('pointercancel', releaseCard);

    // Keyboard swing interaction
    card.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        impulse(4.2, -5.5);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        impulse(-4.2, 5.5);
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        impulse(state.angle >= 0 ? -4.8 : 4.8, 5);
      }
    });
  };

  /* =========================================================
     4. TYPING ROLE EFFECT (HERO)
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
     5. NAVBAR ACTIVE PILL & SECTION REVEAL
     ========================================================= */
  const initNavigationAndReveal = () => {
    const navLinks = [...document.querySelectorAll('.nav-link')];
    const sections = [...document.querySelectorAll('main > section[id]')];

    const setActiveNav = (id) => {
      navLinks.forEach((link) => {
        const isActive = link.dataset.section === id;
        link.classList.toggle('active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveNav(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );
    sections.forEach((sec) => spy.observe(sec));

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

    // Back to top button
    document.getElementById('back-to-top')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  };

  /* =========================================================
     6. ACCESSIBLE PORTFOLIO TABS (PROYEK / TEKNOLOGI)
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

    // Preserve vertical scroll context on tab switch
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

    // Support browser find-in-page revealing hidden="until-found" panels
    panels.forEach((panel) => {
      panel.addEventListener('beforematch', () => {
        const name = panel.id.replace('panel-', '');
        activateTab(name);
      });
    });
  };

  /* =========================================================
     7. FULL-PAGE PROJECT DETAIL VIEW (00:38 - 00:43)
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

    // Support direct deep link like #proyek/schoolsafe
    if (window.location.hash.startsWith('#proyek/')) {
      const key = window.location.hash.replace('#proyek/', '');
      if (projectData[key]) {
        openProjectDetail(key, { pushHash: false });
      }
    }
  };

  /* =========================================================
     8. CONTACT FORM (REAL WHATSAPP & EMAIL ACTIONS)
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

  initLanyardCard();
  initPreloader();
  initParticles();
  initTypingRole();
  initNavigationAndReveal();
  initTabs();
  initProjectDetail();
  initContactForm();
})();

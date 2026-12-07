(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  const progress = document.querySelector('.scroll-progress span');
  const cursorGlow = document.querySelector('.cursor-glow');
  const modal = document.querySelector('#project-modal');
  const closeModal = document.querySelector('.modal-close');
  const storageKey = 'drr-portfolio-theme';

  const projectData = {
    schoolsafe: {
      kicker: 'PROJECT 01 • FULL-STACK',
      title: 'SchoolSafe',
      summary: 'Sistem penjemputan siswa multi-sekolah yang membantu sekolah mencatat dan memverifikasi proses penjemputan secara lebih terstruktur.',
      contributions: [
        'Menyusun dan memahami alur role untuk Super Admin, School Admin, Gate Officer, Teacher, dan Parent.',
        'Mengerjakan alur pickup person, face profile, liveness challenge, dan pickup event dengan fokus pada logika serta integrasi backend.',
        'Menerapkan isolasi data sekolah, transaction, idempotency, rate limit, dan audit aktivitas.',
        'Menyusun pengujian untuk authorization, tenant isolation, concurrency, dan alur bisnis penting.'
      ],
      tech: ['Laravel 12', 'React', 'TypeScript', 'Inertia', 'Tailwind CSS', 'Pest / Vitest'],
      focus: 'Refactoring controller dan halaman besar menjadi service, action, component, dan reusable hook.',
      actions: [{ label: 'Lihat GitHub', href: 'https://github.com/imKul7' }]
    },
    studyflow: {
      kicker: 'PROJECT 02 • PRODUCTIVITY',
      title: 'StudyFlow',
      summary: 'Aplikasi manajemen belajar yang menyatukan perencanaan tugas, catatan, agenda, timer fokus, sesi belajar, dan analytics.',
      contributions: [
        'Menghubungkan Laravel REST API dengan frontend React dan TypeScript sebagai bagian dari proses belajar.',
        'Membangun CRUD subjects, tasks, notes, agendas, dan study sessions dengan fokus pada API dan pengelolaan data.',
        'Mengerjakan alur focus timer, analytics, profil pengguna, dan dashboard admin sambil mempelajari struktur frontend React.',
        'Menerapkan autentikasi bearer token menggunakan Laravel Sanctum.'
      ],
      tech: ['Laravel 12 API', 'Sanctum', 'React', 'TypeScript', 'Vite', 'Tailwind CSS'],
      focus: 'Memperkuat reset password dengan token/OTP, mengurangi penggunaan localStorage untuk token, dan menambah feature test.',
      actions: [{ label: 'Lihat GitHub', href: 'https://github.com/imKul7' }]
    },
    workout: {
      kicker: 'PROJECT 03 • FITNESS',
      title: 'WorkoutApp',
      summary: 'Aplikasi kebugaran yang membantu pengguna memilih program latihan, menjalankan sesi, menyimpan progres, dan memantau statistik.',
      contributions: [
        'Membangun alur register/login, pemilihan gender, dan program Gym, Cardio, atau Calisthenics.',
        'Mengembangkan workout session, pencatatan progress, serta penyelesaian sesi dengan transaction.',
        'Menampilkan BMI, riwayat workout, statistik profil, dan tingkat penyelesaian.',
        'Menerapkan pemeriksaan kepemilikan sesi dan validasi program pada backend.'
      ],
      tech: ['Laravel 9', 'Blade', 'Vanilla JavaScript', 'Vite', 'MySQL'],
      focus: 'Melengkapi migration dan seeder domain, menambah feature test, serta memindahkan data exercise menjadi database-driven.',
      actions: [
        { label: 'Buka Live Demo', href: 'https://workoutapp.xo.je' },
        { label: 'Lihat GitHub', href: 'https://github.com/imKul7', secondary: true }
      ]
    },
    edugate: {
      kicker: 'PROJECT 04 • ADMISSION',
      title: 'EduGate',
      summary: 'Sistem penerimaan peserta didik dengan workflow formulir admisi, dokumen, pembayaran, verifikasi, seleksi, dan notifikasi.',
      contributions: [
        'Mengintegrasikan frontend React dengan backend Node.js dan Express sambil mempelajari struktur komponen dan alur API.',
        'Mengerjakan alur auth, admissions, documents, payments, selections, dan notifications dengan fokus pada workflow aplikasi.',
        'Membuat dashboard applicant dan admin untuk menjalankan proses admisi end-to-end.',
        'Menggunakan MySQL, JWT, dan Multer untuk data, autentikasi, dan upload dokumen.'
      ],
      tech: ['Node.js', 'Express', 'React', 'Vite', 'Tailwind CSS', 'MySQL', 'JWT'],
      focus: 'Menambahkan middleware verifikasi JWT dan role pada backend, private file storage, validasi upload, rate limiting, dan test otomatis.',
      actions: [
        { label: 'Buka Live Demo', href: 'https://imkul7.github.io/edugate/' },
        { label: 'Lihat GitHub', href: 'https://github.com/imKul7/edugate', secondary: true }
      ]
    }
  };

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    localStorage.setItem(storageKey, theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#07111f' : '#f4f8ff');
  };

  const savedTheme = localStorage.getItem(storageKey);
  const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  setTheme(savedTheme || preferredTheme);

  themeButton?.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  menuButton?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  document.querySelectorAll('[data-delay]').forEach(el => el.style.setProperty('--delay', `${el.dataset.delay}ms`));
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  const sections = [...document.querySelectorAll('main section[id]')];
  const navLinks = [...document.querySelectorAll('.primary-nav a')];
  const spyObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`));
  }, { rootMargin: '-28% 0px -58% 0px', threshold: [0.05, 0.2, 0.5] });
  sections.forEach(section => spyObserver.observe(section));

  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${percentage}%`;
  };
  updateScroll();
  addEventListener('scroll', updateScroll, { passive: true });

  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    addEventListener('mousemove', event => {
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    }, { passive: true });
  }

  const fillModal = (key) => {
    const data = projectData[key];
    if (!data || !modal) return;
    document.querySelector('#modal-kicker').textContent = data.kicker;
    document.querySelector('#modal-title').textContent = data.title;
    document.querySelector('#modal-summary').textContent = data.summary;
    document.querySelector('#modal-contributions').innerHTML = data.contributions.map(item => `<li>${item}</li>`).join('');
    document.querySelector('#modal-tech').innerHTML = data.tech.map(item => `<span>${item}</span>`).join('');
    document.querySelector('#modal-focus').textContent = data.focus;
    document.querySelector('#modal-actions').innerHTML = data.actions.map(action => `<a class="button ${action.secondary ? 'button-secondary' : 'button-primary'}" href="${action.href}" target="_blank" rel="noreferrer">${action.label} <span aria-hidden="true"></span></a>`).join('');
    modal.showModal();
    document.body.classList.add('modal-open');
  };

  document.querySelectorAll('.project-open').forEach(button => button.addEventListener('click', () => {
    fillModal(button.closest('[data-project]')?.dataset.project);
  }));

  const closeProjectModal = () => {
    modal?.close();
    document.body.classList.remove('modal-open');
  };
  closeModal?.addEventListener('click', closeProjectModal);
  modal?.addEventListener('click', event => { if (event.target === modal) closeProjectModal(); });
  modal?.addEventListener('close', () => document.body.classList.remove('modal-open'));

  document.querySelector('#year').textContent = new Date().getFullYear();

// FIX: detail hosted projects
[
  {
    selector: 'a[href*="studyflow.xo.je"]',
    project: "studyflow"
  },
  {
    selector: 'a[href*="workoutapp.xo.je"]',
    project: "workout"
  },
  {
    selector: 'a[href*="imkul7.github.io/edugate"]',
    project: "edugate"
  }
].forEach(({ selector, project }) => {
  const card = document.querySelector(selector);

  if (!card || card.querySelector(".project-detail-trigger")) {
    return;
  }

  card.dataset.project = project;

  const openApplication = card.querySelector(".project-demo-link");

  if (!openApplication) {
    return;
  }

  const actions = document.createElement("div");
  actions.className = "project-links hosted-project-links";

  const detailButton = document.createElement("span");
  detailButton.className = "text-link project-detail-trigger";
  detailButton.setAttribute("role", "button");
  detailButton.setAttribute("tabindex", "0");
  detailButton.innerHTML =
    'Lihat detail <span aria-hidden="true">↗</span>';

  const showDetails = (event) => {
    event.preventDefault();
    event.stopPropagation();
    fillModal(project);
  };

  detailButton.addEventListener("click", showDetails);

  detailButton.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      showDetails(event);
    }
  });

  openApplication.replaceWith(actions);
  actions.append(detailButton, openApplication);
});
})();

// FIX: tombol kembali ke atas
document.addEventListener("click", function (event) {
  const tombol = event.target.closest("a, button");

  if (!tombol) return;

  const teks = tombol.textContent.trim().toLowerCase();

  if (teks.includes("kembali ke atas")) {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
});




// CLEANUP MOJIBAKE DAN MODAL CLOSE
(function () {
  const corruptedArrowPattern =
    /\u00e2\u2020\u2014|\u00e2\u2020\u2019|\u00e2\u2020\u2018/g;

  function cleanInterface() {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {
      let cleaned = node.nodeValue.replace(corruptedArrowPattern, "");

      cleaned = cleaned.replace(
        /Lihat GitHub\s*[\u2197\u2192]+/g,
        "Lihat GitHub"
      );

      if (cleaned !== node.nodeValue) {
        node.nodeValue = cleaned;
      }
    }

    document.querySelectorAll(
      ".modal-close, #modalClose, [data-modal-close]"
    ).forEach((button) => {
      button.textContent = "\u00D7";
      button.setAttribute("aria-label", "Tutup");
    });
  }

  document.addEventListener("DOMContentLoaded", cleanInterface);
  document.addEventListener("click", function () {
    setTimeout(cleanInterface, 0);
  });

// SCHOOLSAFE HOSTED CARD START
document.addEventListener("DOMContentLoaded", function () {
  const schoolSafeCard = document.querySelector(
    '[data-project="schoolsafe"][data-live-url]'
  );

  if (!schoolSafeCard) {
    return;
  }

  const schoolSafeUrl = "https://imkul7.github.io/schoolsafe/";

  const openSchoolSafe = function () {
    const newWindow = window.open(
      schoolSafeUrl,
      "_blank",
      "noopener,noreferrer"
    );

    if (newWindow) {
      newWindow.opener = null;
    }
  };

  schoolSafeCard.addEventListener("click", function (event) {
    if (event.target.closest("a, button")) {
      return;
    }

    openSchoolSafe();
  });

  schoolSafeCard.addEventListener("keydown", function (event) {
    if (
      event.key === "Enter" &&
      !event.target.closest("a, button")
    ) {
      event.preventDefault();
      openSchoolSafe();
    }
  });

  const detailButton = schoolSafeCard.querySelector(
    ".project-detail-trigger"
  );

  if (detailButton) {
    detailButton.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (typeof fillModal === "function") {
        fillModal("schoolsafe");
      }
    });
  }
});
// SCHOOLSAFE HOSTED CARD END


})();

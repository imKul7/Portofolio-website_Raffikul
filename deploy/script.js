(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsFineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* =========================================================
     SINGLE SOURCE OF TRUTH: PROJECT CATALOG (EXACT ORDER)
     ========================================================= */
  const PROJECTS = [
    {
      id: 'bmc-qualityhub',
      category: 'Aplikasi perusahaan · Manajemen dokumen',
      title: 'BMC QualityHub',
      role: 'Peran: Mengembangkan aplikasi web dalam program magang di PT Braja Mukti Cakra.',
      cardSummary:
        'Aplikasi pengelolaan dokumen yang saya kembangkan saat magang di PT Braja Mukti Cakra. Pengguna dapat memindai, mencari, dan mengarsipkan dokumen sesuai hak aksesnya.',
      context:
        'Dokumen perusahaan perlu tersimpan secara terstruktur agar pengguna dapat menemukan kembali berkas yang dibutuhkan.',
      flow:
        'Pengguna memindai atau mengunggah dokumen, melengkapi informasi, lalu menyimpannya. Setelah itu, dokumen dapat dicari, difilter, dan diarsipkan sesuai hak akses.',
      featuresHeading: 'Fitur Utama',
      features: [
        'Pemindaian beberapa halaman dalam satu alur unggah',
        'Pengaturan urutan foto dokumen sebelum disimpan',
        'Pencarian dan filter dokumen sesuai hak akses',
        'Pengelolaan kategori dokumen',
        'Riwayat aktivitas pengguna'
      ],
      tech: ['Laravel', 'PHP', 'MariaDB', 'Blade', 'Alpine.js', 'Tailwind CSS'],
      mediaDir: 'assets/projects/bmc-qualityhub',
      actions: []
    },
    {
      id: 'panitia-hub-rt03',
      category: 'Aplikasi komunitas · Manajemen kegiatan',
      title: 'Panitia Hub RT 03',
      cardSummary:
        'Website untuk membantu panitia RT 03 mengelola kegiatan 17 Agustus dan memudahkan warga melihat jadwal, lomba, pengumuman, serta hasil kegiatan.',
      context:
        'Saya membangun aplikasi ini untuk membantu serah terima kepanitiaan agar panitia berikutnya punya satu tempat untuk mengatur kegiatan mendatang dan menyampaikan informasi kepada warga.',
      flow:
        'Panitia mengelola lomba, mencatat peserta, memperbarui jadwal, lalu memublikasikan informasi yang dapat dibaca warga melalui portal warga untuk kegiatan mendatang.',
      featuresHeading: 'Fitur Utama',
      features: [
        'Portal warga untuk melihat jadwal, lomba, pengumuman, dan hasil kegiatan',
        'Pendaftaran peserta dan pengelolaan lomba',
        'Jadwal kegiatan dan publikasi hasil lomba',
        'Galeri dokumentasi dan pembagian tugas panitia',
        'Pencatatan serta laporan keuangan di area internal panitia'
      ],
      tech: ['Laravel', 'PHP', 'Blade', 'Tailwind CSS', 'Vite'],
      mediaDir: 'assets/projects/panitia-hub-rt03',
      actions: []
    },
    {
      id: 'schoolsafe',
      category: 'Aplikasi sekolah · Sistem penjemputan',
      title: 'SchoolSafe',
      cardSummary:
        'Sistem penjemputan siswa multi-sekolah dengan pengelolaan siswa, pickup person, verifikasi wajah, liveness, dan akses berbasis role.',
      context:
        'Sistem penjemputan siswa multi-sekolah yang membantu pihak sekolah mencatat, memverifikasi, dan mengaudit proses penjemputan siswa secara terstruktur.',
      flow:
        'Admin sekolah mengelola data siswa dan penjemput, sementara petugas gerbang memverifikasi identitas penjemput melalui profil wajah dan liveness challenge hingga pickup event tercatat.',
      featuresHeading: 'Fitur & Kontribusi Utama',
      features: [
        'Alur role untuk Super Admin, School Admin, Gate Officer, Teacher, dan Parent',
        'Pengelolaan pickup person, face profile, liveness challenge, dan pickup event',
        'Isolasi data per sekolah, transaksi database, idempotency, rate limit, dan audit aktivitas',
        'Pengujian authorization, tenant isolation, concurrency, dan alur bisnis utama'
      ],
      tech: ['Laravel 12', 'React', 'TypeScript', 'Inertia', 'MySQL', 'Pest / Vitest'],
      videoDir: 'assets/projects/schoolsafe',
      staticImages: [{ src: 'assets/schoolsafe-landing.png', label: 'Tampilan aplikasi SchoolSafe' }],
      liveUrl: 'https://imkul7.github.io/schoolsafe/',
      actions: [
        { label: 'Buka Live Demo', href: 'https://imkul7.github.io/schoolsafe/', primary: true },
        { label: 'Lihat GitHub', href: 'https://github.com/imKul7', primary: false }
      ]
    },
    {
      id: 'studyflow',
      category: 'Aplikasi produktivitas · Manajemen belajar',
      title: 'StudyFlow',
      cardSummary:
        'Aplikasi manajemen belajar dengan subject, task, catatan, agenda, focus timer, study session, analytics, dan dashboard admin.',
      context:
        'Aplikasi manajemen belajar yang menyatukan perencanaan tugas, catatan, agenda, timer fokus, sesi belajar, analytics, dan dashboard admin dalam satu antarmuka.',
      flow:
        'Pengguna masuk menggunakan autentikasi token Sanctum, membuat subject dan task, menjalankan sesi belajar dengan focus timer, lalu memantau ringkasan progres di analytics.',
      featuresHeading: 'Fitur & Kontribusi Utama',
      features: [
        'Integrasi Laravel REST API dengan frontend React dan TypeScript',
        'CRUD subjects, tasks, notes, agendas, dan study sessions',
        'Focus timer, analytics belajar, profil pengguna, dan dashboard admin',
        'Autentikasi bearer token menggunakan Laravel Sanctum'
      ],
      tech: ['Laravel 12 API', 'Sanctum', 'React', 'TypeScript', 'Vite', 'MySQL'],
      videoDir: 'assets/projects/studyflow',
      staticImages: [{ src: 'assets/studyflow-landing.png', label: 'Tampilan aplikasi StudyFlow' }],
      liveUrl: 'https://studyflow.xo.je/',
      actions: [
        { label: 'Buka Live Demo', href: 'https://studyflow.xo.je/', primary: true },
        { label: 'Lihat GitHub', href: 'https://github.com/imKul7', primary: false }
      ]
    },
    {
      id: 'workout',
      category: 'Aplikasi kebugaran · Pelacakan latihan',
      title: 'WorkoutApp',
      cardSummary:
        'Aplikasi kebugaran untuk memilih program latihan, menjalankan workout session, mencatat progres, dan memantau statistik profil.',
      context:
        'Aplikasi kebugaran yang membantu pengguna memilih program latihan, menjalankan sesi workout, mencatat progres, dan memantau statistik profil secara teratur.',
      flow:
        'Pengguna mendaftar dan memilih program Gym, Cardio, atau Calisthenics, menjalankan sesi latihan, lalu menyelesaikan sesi untuk menyimpan progres dan statistik BMI.',
      featuresHeading: 'Fitur & Kontribusi Utama',
      features: [
        'Alur register/login, pemilihan profil latihan, dan program Gym, Cardio, serta Calisthenics',
        'Workout session, pencatatan progres, dan penyelesaian sesi berbasis database transaction',
        'Perhitungan BMI, riwayat workout, statistik profil, dan tingkat penyelesaian',
        'Pemeriksaan kepemilikan sesi dan validasi program di sisi backend'
      ],
      tech: ['Laravel 9', 'Blade', 'JavaScript', 'Vite', 'MySQL'],
      videoDir: 'assets/projects/workout',
      staticImages: [{ src: 'assets/workoutapp-landing.png', label: 'Tampilan aplikasi WorkoutApp' }],
      liveUrl: 'https://workoutapp.xo.je/',
      actions: [
        { label: 'Buka Live Demo', href: 'https://workoutapp.xo.je/', primary: true },
        { label: 'Lihat GitHub', href: 'https://github.com/imKul7', primary: false }
      ]
    },
    {
      id: 'edugate',
      category: 'Aplikasi kampus · Penerimaan mahasiswa baru',
      title: 'EduGate',
      cardSummary:
        'Sistem penerimaan mahasiswa baru dengan formulir pendaftaran, unggah dokumen, pembayaran, verifikasi admin, seleksi, dan notifikasi.',
      context:
        'Sistem penerimaan mahasiswa baru yang menghubungkan pendaftaran online, pemilihan program studi, unggah berkas, pembayaran, verifikasi admin, seleksi, dan notifikasi dalam satu portal.',
      flow:
        'Calon mahasiswa mendaftar akun, mengisi formulir dan memilih program studi, mengunggah dokumen persyaratan, menyelesaikan pembayaran, lalu memantau hasil verifikasi dan seleksi.',
      featuresHeading: 'Fitur & Kontribusi Utama',
      features: [
        'Integrasi frontend React dengan backend Node.js dan Express',
        'Alur pendaftaran mahasiswa baru: auth, admissions, documents, payments, selections, dan notifications',
        'Dashboard calon mahasiswa dan admin untuk proses penerimaan mahasiswa baru end-to-end',
        'Pengelolaan data MySQL, autentikasi JWT, dan unggah dokumen dengan Multer'
      ],
      tech: ['Node.js', 'Express', 'React', 'Vite', 'MySQL', 'JWT', 'Multer'],
      videoDir: 'assets/projects/edugate',
      staticImages: [{ src: 'assets/edugate-landing.png', label: 'Tampilan aplikasi EduGate' }],
      liveUrl: 'https://imkul7.github.io/edugate/',
      actions: [
        { label: 'Buka Live Demo', href: 'https://imkul7.github.io/edugate/', primary: true },
        { label: 'Lihat GitHub', href: 'https://github.com/imKul7/edugate', primary: false }
      ]
    },
    {
      id: 'inventra',
      category: 'Web Fullstack',
      title: 'INVENTRA',
      detailTitle: 'INVENTRA — Sistem Informasi Persediaan Barang Dagang',
      role: 'Proyek mata kuliah Interaksi Manusia dan Komputer (IMK).',
      cardSummary:
        'Aplikasi inventori untuk mencatat barang masuk dan keluar, memantau saldo stok, dan menemukan produk yang perlu dipesan kembali.',
      context:
        'INVENTRA saya kembangkan untuk mata kuliah Interaksi Manusia dan Komputer (IMK). Pengguna dapat mencatat pergerakan barang, memeriksa saldo stok, dan melihat produk yang mencapai ambang pemesanan kembali. Antarmuka React terhubung ke API Laravel, dan setiap transaksi yang berhasil disimpan di database.',
      flowHeading: 'Contoh alur stok',
      flow:
        'Stok awal 10 unit. Setelah 5 unit masuk dan 4 unit keluar, saldo menjadi 11 unit. Saat pengguna mencoba mengeluarkan 12 unit, aplikasi menolak transaksi. Setelah halaman dimuat ulang, saldo tetap 11 unit.',
      featuresHeading: 'Fitur Utama',
      features: [
        'Mengelola data barang.',
        'Mencatat barang masuk dan keluar dengan validasi ketersediaan stok.',
        'Menyimulasikan input kode barcode saat memasukkan data barang.',
        'Menampilkan rekomendasi restock berdasarkan ambang stok minimum.',
        'Mengekspor laporan ke PDF dan Excel.'
      ],
      tech: ['React', 'Vite', 'JavaScript', 'Laravel 12', 'Laravel Sanctum'],
      staticImages: [
        {
          src: 'assets/projects/inventra/dashboard.png',
          label: 'Dashboard INVENTRA dengan ringkasan persediaan dan saldo stok.'
        },
        {
          src: 'assets/projects/inventra/data-barang.png',
          label: 'Halaman Data Barang INVENTRA dengan daftar barang persediaan.'
        },
        {
          src: 'assets/projects/inventra/laporan.png',
          label: 'Halaman Laporan INVENTRA untuk meninjau laporan persediaan.'
        }
      ],
      liveUrl: 'https://inventra-fullstack.vercel.app',
      liveLabel: 'Lihat Demo',
      actions: [
        { label: 'Lihat Demo', href: 'https://inventra-fullstack.vercel.app', primary: true }
      ]
    }
  ];

  const projectById = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

  /* =========================================================
     DROP-FILE-AND-REFRESH SCREENSHOT RESOLVER (WEBP > PNG > JPG > JPEG)
     ========================================================= */
  const MEDIA_SLOTS = ['cover', '01', '02', '03', '04', '05', '06'];
  const MEDIA_EXTS = ['webp', 'png', 'jpg', 'jpeg'];
  const slotCache = new Map();

  const probeImage = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img.naturalWidth > 0 ? src : null);
      img.onerror = () => resolve(null);
      img.src = src;
    });

  const resolveSlot = async (mediaDir, slot) => {
    const cacheKey = `${mediaDir}/${slot}`;
    if (slotCache.has(cacheKey)) return slotCache.get(cacheKey);
    for (const ext of MEDIA_EXTS) {
      const candidate = `${mediaDir}/${slot}.${ext}`;
      const ok = await probeImage(candidate);
      if (ok) {
        slotCache.set(cacheKey, ok);
        return ok;
      }
    }
    slotCache.set(cacheKey, null);
    return null;
  };

  const resolveProjectMedia = async (project) => {
    if (!project) return [];
    const baseImages = Array.isArray(project.staticImages)
      ? [...project.staticImages]
      : [];
    const dir = project.mediaDir || project.videoDir;
    if (!dir) return baseImages;

    // If project already has a static cover, probe extra gallery slots 01..06; otherwise probe cover + 01..06
    const slotsToProbe = baseImages.length
      ? MEDIA_SLOTS.filter((s) => s !== 'cover')
      : MEDIA_SLOTS;

    const folderResults = await Promise.all(
      slotsToProbe.map(async (slot) => {
        const src = await resolveSlot(dir, slot);
        if (!src) return null;
        const label =
          slot === 'cover'
            ? `${project.title} — Cover`
            : `${project.title} — Tampilan ${slot}`;
        return { src, label, slot };
      })
    );
    return [...baseImages, ...folderResults.filter(Boolean)];
  };

  /* =========================================================
     DYNAMIC CATALOG, TECH STACK & STATS RENDERING
     ========================================================= */
  const isValidExternalUrl = (url) => {
    if (typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (!/^https?:\/\//i.test(trimmed)) return false;
    if (/(example\.com|placeholder|your-|localhost|127\.0\.0\.1|\btodo\b|\btbd\b)/i.test(trimmed)) {
      return false;
    }
    try {
      const parsed = new URL(trimmed);
      return Boolean(parsed.hostname && parsed.hostname.includes('.'));
    } catch (_) {
      return false;
    }
  };

  const normalizeTechName = (raw) => {
    const clean = raw.trim();
    if (/sanctum/i.test(clean)) return 'Sanctum';
    if (/^laravel\b/i.test(clean)) return 'Laravel';
    if (/^mysql$/i.test(clean)) return 'MySQL';
    if (/^mariadb$/i.test(clean)) return 'MariaDB';
    if (/^php$/i.test(clean)) return 'PHP';
    if (/^blade$/i.test(clean)) return 'Blade';
    if (/^alpine\.?js$/i.test(clean)) return 'Alpine.js';
    if (/^tailwind/i.test(clean)) return 'Tailwind CSS';
    if (/^vite$/i.test(clean)) return 'Vite';
    if (/^react$/i.test(clean)) return 'React';
    if (/^typescript$/i.test(clean)) return 'TypeScript';
    if (/^inertia$/i.test(clean)) return 'Inertia';
    if (/^javascript$/i.test(clean)) return 'JavaScript';
    if (/^node\.?js$/i.test(clean)) return 'Node.js';
    if (/^express$/i.test(clean)) return 'Express';
    if (/^sanctum$/i.test(clean)) return 'Sanctum';
    if (/^jwt$/i.test(clean)) return 'JWT';
    if (/^multer$/i.test(clean)) return 'Multer';
    if (/^pest/i.test(clean)) return 'Pest / Vitest';
    return clean;
  };

  const TECH_META = {
    Laravel: { code: 'LV', cls: 'tech-laravel', note: 'Fokus utama' },
    PHP: { code: 'PHP', cls: 'tech-php', note: 'Fokus utama' },
    MariaDB: { code: 'MDB', cls: 'tech-mariadb', note: 'Database' },
    MySQL: { code: 'SQL', cls: 'tech-mysql', note: 'Database' },
    Blade: { code: 'BL', cls: 'tech-blade', note: 'Templating' },
    'Alpine.js': { code: 'AL', cls: 'tech-alpine', note: 'Interaksi UI' },
    'Tailwind CSS': { code: 'TW', cls: 'tech-tailwind', note: 'Styling' },
    Vite: { code: 'VT', cls: 'tech-vite', note: 'Build Tool' },
    Sanctum: { code: 'SC', cls: 'tech-sanctum', note: 'Auth API' },
    React: { code: 'RX', cls: 'tech-react', note: 'Frontend' },
    TypeScript: { code: 'TS', cls: 'tech-ts', note: 'Frontend' },
    Inertia: { code: 'IN', cls: 'tech-inertia', note: 'Full-Stack' },
    JavaScript: { code: 'JS', cls: 'tech-js', note: 'Frontend' },
    'Node.js': { code: 'ND', cls: 'tech-node', note: 'Backend' },
    Express: { code: 'EX', cls: 'tech-express', note: 'Backend' },
    JWT: { code: 'JWT', cls: 'tech-jwt', note: 'Auth API' },
    Multer: { code: 'ML', cls: 'tech-multer', note: 'File Upload' },
    'Pest / Vitest': { code: 'TS', cls: 'tech-pest', note: 'Testing' },
    'REST API': { code: 'API', cls: 'tech-api', note: 'Integrasi' },
    HTML5: { code: 'H5', cls: 'tech-html', note: 'Web Dasar' },
    CSS3: { code: 'C3', cls: 'tech-css', note: 'Web Dasar' },
    Postman: { code: 'PM', cls: 'tech-postman', note: 'API Testing' },
    'Git & GitHub': { code: 'GT', cls: 'tech-git', note: 'Workflow' }
  };

  const renderCatalogAndStats = () => {
    // 1. Sync stats dynamically from PROJECTS
    const totalEl = document.getElementById('stat-total-projects');
    const laravelEl = document.getElementById('stat-laravel-projects');
    if (totalEl) totalEl.textContent = String(PROJECTS.length);
    if (laravelEl) {
      const laravelCount = PROJECTS.filter((p) =>
        p.tech.some((t) => /laravel/i.test(t))
      ).length;
      laravelEl.textContent = String(laravelCount);
    }

    // 2. Render 6 project cards in exact order inside stationary 3D pointer wrappers
    const grid = document.getElementById('projects-grid');
    if (grid) {
      grid.innerHTML = '';
      PROJECTS.forEach((project) => {
        const slot = document.createElement('div');
        slot.className = 'project-card-slot';
        slot.dataset.projectId = project.id;

        const card = document.createElement('article');
        card.className = 'project-card';
        card.dataset.projectId = project.id;

        const thumb = document.createElement('div');
        thumb.className = 'project-thumb';

        const stage = document.createElement('div');
        stage.className = 'project-thumb-stage';

        const img = document.createElement('img');
        img.className = 'project-cover-img';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.width = 640;
        img.height = 360;
        img.alt =
          (project.staticImages && project.staticImages[0]?.label) ||
          `Tampilan aplikasi ${project.title}`;

        const slideImg = document.createElement('img');
        slideImg.className = 'project-slide-img';
        slideImg.alt = '';
        slideImg.setAttribute('aria-hidden', 'true');

        const progress = document.createElement('div');
        progress.className = 'preview-progress';
        progress.setAttribute('aria-hidden', 'true');
        const progressBar = document.createElement('span');
        progressBar.className = 'preview-progress-bar';
        progress.appendChild(progressBar);

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'preview-toggle-btn';
        toggleBtn.setAttribute('aria-label', `Putar pratinjau ${project.title}`);
        toggleBtn.innerHTML =
          '<svg class="icon-play" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></svg>' +
          '<svg class="icon-pause" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z"/></svg>';

        if (project.staticImages && project.staticImages[0]) {
          img.src = project.staticImages[0].src;
        } else {
          thumb.hidden = true;
        }

        stage.append(img, slideImg, progress, toggleBtn);
        thumb.appendChild(stage);

        const body = document.createElement('div');
        body.className = 'project-body';

        const cat = document.createElement('p');
        cat.className = 'project-category';
        cat.textContent = project.category;

        const heading = document.createElement('h3');
        heading.textContent = project.title;

        const desc = document.createElement('p');
        desc.textContent = project.cardSummary;

        const actions = document.createElement('div');
        actions.className = 'project-actions';

        const detailBtn = document.createElement('button');
        detailBtn.type = 'button';
        detailBtn.className = 'project-detail-btn';
        detailBtn.dataset.openProject = project.id;
        detailBtn.innerHTML =
          '<span>Lihat Detail</span><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        actions.appendChild(detailBtn);

        if (isValidExternalUrl(project.liveUrl)) {
          const liveLink = document.createElement('a');
          liveLink.className = 'project-live-link';
          liveLink.href = project.liveUrl.trim();
          liveLink.target = '_blank';
          liveLink.rel = 'noopener noreferrer';
          liveLink.textContent = project.liveLabel || 'Live Demo';
          liveLink.addEventListener('click', (event) => {
            event.stopPropagation();
          });
          actions.appendChild(liveLink);
        }

        body.append(cat, heading, desc, actions);
        card.append(thumb, body);
        slot.appendChild(card);
        grid.appendChild(slot);

        // Auto-discover cover.{webp|png|jpg|jpeg} for folder-based case studies
        if (project.mediaDir) {
          resolveSlot(project.mediaDir, 'cover').then((coverSrc) => {
            if (coverSrc) {
              img.src = coverSrc;
              thumb.hidden = false;
            }
          });
        }
      });
    }

    // 3. Render normalized, deduplicated Tech Stack (Dual-Row Marquee + Optional Full Grid)
    const techGrid = document.getElementById('tech-grid');
    const track1 = document.getElementById('tech-track-1');
    const track2 = document.getElementById('tech-track-2');
    const techToggleLabel = document.getElementById('tech-view-toggle-label');
    if (techGrid) {
      const seen = new Map();
      PROJECTS.forEach((p) => {
        p.tech.forEach((raw) => {
          const name = normalizeTechName(raw);
          const key = name.toLowerCase();
          if (!seen.has(key)) seen.set(key, name);
        });
      });
      ['REST API', 'HTML5', 'CSS3', 'Postman', 'Git & GitHub'].forEach((extra) => {
        const key = extra.toLowerCase();
        if (!seen.has(key)) seen.set(key, extra);
      });

      const allTechs = [...seen.values()];
      if (techToggleLabel) {
        techToggleLabel.textContent = `Tampilkan semua (${allTechs.length})`;
      }

      const createTechTile = (name, isClone = false) => {
        const meta = TECH_META[name] || {
          code: name.slice(0, 2).toUpperCase(),
          cls: 'tech-api',
          note: 'Teknologi'
        };
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'tech-tile';
        tile.dataset.techName = name;
        tile.dataset.techNote = meta.note;
        if (isClone) {
          tile.setAttribute('aria-hidden', 'true');
          tile.tabIndex = -1;
        }
        const slug = name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        const iconKey = slug === 'laravel' ? 'laravel' : `tech-${slug}`;
        tile.innerHTML = `<span class="tech-badge ${meta.cls}" data-custom-icon="${iconKey}">${meta.code}</span><strong>${name}</strong><small>${meta.note}</small>`;
        return tile;
      };

      techGrid.innerHTML = '';
      allTechs.forEach((name) => {
        techGrid.appendChild(createTechTile(name, false));
      });

      if (track1 && track2) {
        const backendSet = new Set([
          'Laravel',
          'PHP',
          'MariaDB',
          'MySQL',
          'Node.js',
          'Express',
          'Sanctum',
          'JWT',
          'REST API',
          'Multer',
          'Pest / Vitest'
        ]);
        const row1Items = allTechs.filter((n) => backendSet.has(n));
        const row2Items = allTechs.filter((n) => !backendSet.has(n));

        track1.innerHTML = '';
        track2.innerHTML = '';
        // Duplicate each row 2x for seamless infinite horizontal wrap
        [false, true].forEach((isClone) => {
          row1Items.forEach((name) => track1.appendChild(createTechTile(name, isClone)));
          row2Items.forEach((name) => track2.appendChild(createTechTile(name, isClone)));
        });
      }
    }
  };

  const heroReadyListeners = [];
  const onHeroReady = (fn) => heroReadyListeners.push(fn);
  const triggerHeroReady = (meta = {}) => {
    heroReadyListeners.forEach((fn) => fn(meta));
  };

  let navigateToSection = () => {};
  let prepareProjectContactDraft = () => {};
  let mountBmcSimulation = () => {};
  let setNightEngineActive = () => {};
  let setMorningEngineActive = () => {};
  let setCrimsonEngineActive = () => {};
  let syncBgmForTheme = () => {};
  let clearClickFeedback = () => {};
  let triggerClickBurstAt = () => {};
  let isThemeTransitioning = false;
  const uiSound = {
    enabled: false,
    ctx: null,
    init() {
      try {
        this.enabled = localStorage.getItem('drr_sound') === 'on';
      } catch (_) {
        this.enabled = false;
      }
      const btn = document.getElementById('sound-toggle-btn');
      const syncBtn = () => {
        if (!btn) return;
        btn.classList.toggle('is-sound-on', this.enabled);
        btn.setAttribute('aria-pressed', String(this.enabled));
        btn.setAttribute(
          'aria-label',
          this.enabled ? 'Matikan suara antarmuka' : 'Aktifkan suara antarmuka'
        );
        btn.title = this.enabled ? 'Suara antarmuka (aktif)' : 'Suara antarmuka (mati)';
      };
      syncBtn();
      if (btn) {
        btn.addEventListener('click', () => {
          this.toggle();
          syncBtn();
        });
      }
    },
    ensureCtx() {
      if (!this.enabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        try {
          this.ctx = new AudioCtx();
        } catch (_) {
          return null;
        }
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },
    toggle() {
      this.enabled = !this.enabled;
      try {
        localStorage.setItem('drr_sound', this.enabled ? 'on' : 'off');
      } catch (_) {}
      const btn = document.getElementById('sound-toggle-btn');
      if (btn) {
        btn.classList.toggle('is-sound-on', this.enabled);
        btn.setAttribute('aria-pressed', String(this.enabled));
        btn.setAttribute(
          'aria-label',
          this.enabled ? 'Matikan suara antarmuka' : 'Aktifkan suara antarmuka'
        );
        btn.title = this.enabled ? 'Suara antarmuka (aktif)' : 'Suara antarmuka (mati)';
      }
      if (this.enabled) this.playTick();
    },
    playTick() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.032);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    },
    playLampClick() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      // Crisp 2-stage mechanical pull-switch click
      [0, 0.038].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx === 0 ? 780 : 460, now + offset);
        osc.frequency.exponentialRampToValueAtTime(idx === 0 ? 220 : 140, now + offset + 0.028);
        gain.gain.setValueAtTime(idx === 0 ? 0.22 : 0.16, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.036);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.035);
      });
    },
    playCardFlip() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.065);
      const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(620, now + 0.065);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    },
    playPaletteOpen() {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.055);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    }
  };
  const lanyardApi = {
    prepareRestPose: null,
    triggerLandingSwing: null
  };

  /* =========================================================
     1. OPENING CHOREOGRAPHY (1-100 -> PORTRAIT -> FLY TO ID CARD)
     ========================================================= */
  const preloader = document.getElementById('preloader');
  const preloaderValue = document.getElementById('preloader-value');
  const preloaderFill = document.getElementById('preloader-fill');
  const preloaderSkip = document.getElementById('preloader-skip');
  const introPhotoFrame = document.getElementById('intro-photo-frame');
  const introPhotoImg = document.getElementById('intro-photo-img');
  const idPhotoFrame = document.getElementById('id-photo-frame');

  const initPreloader = () => {
    let finished = false;
    let rafId = 0;
    const timers = [];
    const schedule = (fn, ms) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
      return id;
    };

    const clearAllTimers = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      while (timers.length) {
        window.clearTimeout(timers.pop());
      }
    };

    const cleanupAndReveal = ({ instant = false, fromLanding = false, markSeen = true } = {}) => {
      if (finished) return;
      finished = true;
      clearAllTimers();

      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('orientationchange', onViewportChange);
      if (preloaderSkip) preloaderSkip.removeEventListener('click', onSkipClick);

      if (idPhotoFrame) idPhotoFrame.classList.remove('is-intro-handoff');
      document.body.classList.remove('is-loading');

      if (markSeen) {
        try {
          sessionStorage.setItem('drr_preloader_seen', '1');
        } catch (_) {}
      }

      if (preloader) {
        if (instant || fromLanding) {
          preloader.remove();
        } else {
          preloader.classList.add('is-done');
          window.setTimeout(() => preloader.remove(), 300);
        }
      }

      if (fromLanding && typeof lanyardApi.triggerLandingSwing === 'function') {
        lanyardApi.triggerLandingSwing();
      }
      triggerHeroReady({ fromIntroLanding: fromLanding });
    };

    const onSkipClick = () => {
      cleanupAndReveal({ instant: false, fromLanding: false, markSeen: true });
    };

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        cleanupAndReveal({ instant: false, fromLanding: false, markSeen: true });
      }
    };

    let needsRemeasure = false;
    let isFlyingPhase = false;
    const onViewportChange = () => {
      if (isFlyingPhase) {
        needsRemeasure = true;
      }
    };

    try {
      const params = new URLSearchParams(window.location.search);
      const forceIntro = params.get('intro') === '1';
      const hash = window.location.hash || '';
      const isHomeHash = !hash || hash === '#beranda' || hash === '#top';

      let alreadySeen = false;
      try {
        alreadySeen = sessionStorage.getItem('drr_preloader_seen') === '1';
      } catch (_) {}

      const navEntry = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      const isBackForward = Boolean(navEntry && navEntry.type === 'back_forward');
      const isScrolled = window.scrollY > 40;

      const shouldSkip =
        !preloader ||
        (!forceIntro && (reducedMotion || !isHomeHash || alreadySeen || isBackForward || isScrolled));

      if (shouldSkip) {
        document.documentElement.classList.add('skip-intro');
        cleanupAndReveal({
          instant: true,
          fromLanding: false,
          markSeen: !isBackForward && isHomeHash && !reducedMotion
        });
        return;
      }

      document.documentElement.classList.remove('skip-intro');
      document.body.classList.add('is-loading');

      if (preloaderSkip) preloaderSkip.addEventListener('click', onSkipClick);
      document.addEventListener('keydown', onKeyDown);
      window.addEventListener('resize', onViewportChange, { passive: true });
      window.addEventListener('orientationchange', onViewportChange, { passive: true });

      // Hard failsafe so page is never trapped even on stalled assets
      schedule(() => {
        cleanupAndReveal({ instant: false, fromLanding: false, markSeen: true });
      }, 4500);

      // Parallel portrait preload & decode
      let portraitStatus = 'pending'; // 'ready' | 'failed'
      const preloadPortrait = new Image();
      preloadPortrait.src = 'assets/foto-dwi.jpg';
      const markPortraitReady = () => {
        if (portraitStatus !== 'pending') return;
        portraitStatus = preloadPortrait.naturalWidth > 0 ? 'ready' : 'failed';
      };
      const markPortraitFailed = () => {
        if (portraitStatus !== 'pending') return;
        portraitStatus = 'failed';
      };

      if (preloadPortrait.complete && preloadPortrait.naturalWidth > 0) {
        portraitStatus = 'ready';
      } else {
        preloadPortrait.onload = () => {
          if (typeof preloadPortrait.decode === 'function') {
            preloadPortrait.decode().then(markPortraitReady, markPortraitReady);
          } else {
            markPortraitReady();
          }
        };
        preloadPortrait.onerror = markPortraitFailed;
      }

      // If portrait takes too long (> 1300ms), fall back cleanly to normal Hero
      schedule(() => {
        if (portraitStatus === 'pending') portraitStatus = 'failed';
      }, 1300);

      const startPhotoStage = () => {
        if (finished) return;
        if (portraitStatus !== 'ready' || !introPhotoFrame || !introPhotoImg) {
          cleanupAndReveal({ instant: false, fromLanding: false, markSeen: true });
          return;
        }

        // Ensure card is measured at exact stationary rest position before flight
        if (typeof lanyardApi.prepareRestPose === 'function') {
          lanyardApi.prepareRestPose();
        }

        preloader.classList.add('is-photo-phase');
        introPhotoImg.style.objectPosition = '50% 20%';
        introPhotoFrame.classList.add('is-visible');

        // Hold fullscreen portrait briefly (~420ms) so visitor recognizes the face
        schedule(() => {
          if (finished) return;

          const measureTarget = () => {
            if (typeof lanyardApi.prepareRestPose === 'function') {
              lanyardApi.prepareRestPose();
            }
            return idPhotoFrame ? idPhotoFrame.getBoundingClientRect() : null;
          };

          let targetRect = measureTarget();
          const vw = window.innerWidth;
          const vh = window.innerHeight;
          const isTargetVisible = Boolean(
            targetRect &&
              targetRect.width >= 40 &&
              targetRect.height >= 40 &&
              targetRect.top >= -8 &&
              targetRect.bottom <= vh + 28 &&
              targetRect.left >= 0 &&
              targetRect.right <= vw
          );

          // On narrow/short mobile where card slot sits below viewport: short crossfade to Hero without forced scroll
          if (!isTargetVisible) {
            preloader.classList.add('is-revealing', 'is-handoff');
            introPhotoFrame.classList.add('is-fading-out');
            schedule(() => {
              cleanupAndReveal({ instant: true, fromLanding: false, markSeen: true });
            }, 380);
            return;
          }

          // Hide original card photo (preserving layout space) to prevent double-face overlap
          if (idPhotoFrame) idPhotoFrame.classList.add('is-intro-handoff');
          preloader.classList.add('is-revealing');
          introPhotoFrame.classList.add('is-flying');
          isFlyingPhase = true;

          const startLeft = 0;
          const startTop = 0;
          const startW = vw;
          const startH = vh;
          const flightDuration = 880;
          const flightStart = performance.now();
          // Decisive start, silky smooth deceleration into the card slot
          const easeLanding = (t) => 1 - Math.pow(1 - t, 3.6);

          const stepFlight = (now) => {
            if (finished) return;

            if (needsRemeasure) {
              needsRemeasure = false;
              const updated = measureTarget();
              if (
                updated &&
                updated.width >= 40 &&
                updated.height >= 40 &&
                updated.bottom <= window.innerHeight + 28
              ) {
                targetRect = updated;
              } else {
                cleanupAndReveal({ instant: false, fromLanding: false, markSeen: true });
                return;
              }
            }

            const raw = Math.min(1, (now - flightStart) / flightDuration);
            const e = easeLanding(raw);

            const curLeft = startLeft + (targetRect.left - startLeft) * e;
            const curTop = startTop + (targetRect.top - startTop) * e;
            const curW = startW + (targetRect.width - startW) * e;
            const curH = startH + (targetRect.height - startH) * e;
            const curRadius = 9 * e;
            const curBorder = 2 * e;
            const curObjY = 20 - 2 * e; // 20% -> 18% exact match to .id-photo-frame img
            const curShadow = 0.45 * e;

            introPhotoFrame.style.left = `${curLeft.toFixed(2)}px`;
            introPhotoFrame.style.top = `${curTop.toFixed(2)}px`;
            introPhotoFrame.style.width = `${curW.toFixed(2)}px`;
            introPhotoFrame.style.height = `${curH.toFixed(2)}px`;
            introPhotoFrame.style.borderRadius = `${curRadius.toFixed(2)}px`;
            introPhotoFrame.style.borderWidth = `${curBorder.toFixed(2)}px`;
            introPhotoFrame.style.boxShadow = `0 ${(10 * e).toFixed(1)}px ${(22 * e).toFixed(1)}px rgba(2, 6, 23, ${curShadow.toFixed(3)})`;
            introPhotoImg.style.objectPosition = `50% ${curObjY.toFixed(2)}%`;

            if (raw >= 0.82) {
              preloader.classList.add('is-handoff');
            }

            if (raw >= 1) {
              isFlyingPhase = false;
              cleanupAndReveal({ instant: true, fromLanding: true, markSeen: true });
              return;
            }

            rafId = requestAnimationFrame(stepFlight);
          };

          rafId = requestAnimationFrame(stepFlight);
        }, 420);
      };

      // Stage 1: Smooth 1 -> 100 counter (~860ms)
      const countDuration = 860;
      const countStart = performance.now();
      const stepCounter = (now) => {
        if (finished) return;
        const raw = Math.min(1, (now - countStart) / countDuration);
        // Gentle acceleration then crisp arrival at 100
        const eased = 1 - Math.pow(1 - raw, 2.2);
        const value = Math.max(1, Math.min(100, Math.round(1 + eased * 99)));

        if (preloaderValue) preloaderValue.textContent = String(value);
        if (preloaderFill) preloaderFill.style.width = `${value}%`;

        if (raw >= 1) {
          if (preloaderValue) preloaderValue.textContent = '100';
          if (preloaderFill) preloaderFill.style.width = '100%';
          if (portraitStatus === 'pending') {
            // Brief grace window (max 240ms) if portrait decode is nearly done
            schedule(startPhotoStage, 240);
          } else {
            schedule(startPhotoStage, 90);
          }
          return;
        }

        rafId = requestAnimationFrame(stepCounter);
      };

      rafId = requestAnimationFrame(stepCounter);
    } catch (_) {
      cleanupAndReveal({ instant: true, fromLanding: false, markSeen: false });
    }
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

    let nightDesired = (document.documentElement.dataset.theme || 'dark') !== 'light';

    const start = () => {
      if (reducedMotion || isRunning || document.hidden || !nightDesired) return;
      isRunning = true;
      rafId = requestAnimationFrame(frame);
    };

    const stop = () => {
      isRunning = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    };

    setNightEngineActive = (active, { resetMeteors = false } = {}) => {
      nightDesired = Boolean(active);
      if (nightDesired) {
        if (resetMeteors) {
          const targetMeteors = isMobile() ? 4 : 7;
          meteors = Array.from({ length: targetMeteors }, (_, idx) => {
            const m = createMeteor(true);
            // First meteor enters shortly after sky finishes darkening
            m.delay = idx === 0 ? 32 : 55 + idx * 24;
            return m;
          });
        }
        if (reducedMotion) {
          drawStatic();
        } else {
          start();
        }
      } else {
        stop();
      }
    };

    const nightStage = document.getElementById('night-stage');
    const updateNightMoonFade = () => {
      if (!nightStage) return;
      const vh = Math.max(1, window.innerHeight);
      const ratio = Math.min(1, window.scrollY / (vh * 0.9));
      const fade = 1 - ratio * 0.5;
      nightStage.style.setProperty('--night-scroll-fade', fade.toFixed(3));
    };

    resize();
    updateNightMoonFade();
    window.addEventListener('scroll', updateNightMoonFade, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stop();
      } else if (nightDesired && !reducedMotion) {
        start();
      }
    });

    onHeroReady(() => {
      const heroTitle = document.querySelector('.noir-hero');
      if (heroTitle) heroTitle.classList.add('noir-revealed');
      if (nightDesired && !reducedMotion) start();
    });
  };

  /* =========================================================
     2B. LIVING MORNING MOUNTAIN SCENE (CLOUDS, 3-DEPTH LEAVES, FLOCKS & PERCHER)
     ========================================================= */
  const initMorningScene = () => {
    const stage = document.getElementById('morning-stage');
    const canvas = document.getElementById('morning-canvas');
    const branchEl = document.getElementById('morning-branch');
    if (!stage || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Pengaturan kepadatan daun & kawanan burung (mudah disetel ulang)
    const MORNING_CONFIG = {
      desktopLeaves: 16,      // 12-20 daun bersamaan di desktop
      mobileLeaves: 8,        // 6-10 daun bersamaan di HP
      desktopFlocks: 3,       // 2-3 kawanan di desktop (3-5 burung per kawanan)
      mobileFlocks: 2         // 1-2 kawanan di HP (2-3 burung per kawanan)
    };

    let width = 0;
    let height = 0;
    let clouds = [];
    let leaves = [];
    let flocks = [];
    let percher = null;
    let rafId = 0;
    let isRunning = false;
    let morningDesired = document.documentElement.dataset.theme === 'light';
    let nextPercherAt = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let pointerActive = false;

    // Cohesive periodic wind gust state
    const wind = {
      active: false,
      dir: -1,
      strength: 0,
      targetStrength: 0,
      bandY: 0.35,
      endAt: 0,
      nextAt: 0
    };

    const isMobile = () => width <= 760;

    const updateScrollSoftness = () => {
      const vh = Math.max(1, window.innerHeight);
      const ratio = Math.min(1, window.scrollY / (vh * 0.85));
      const fade = 1 - ratio * 0.56;
      stage.style.setProperty('--scene-scroll-fade', fade.toFixed(3));
    };

    const initClouds = () => {
      const mobile = isMobile();
      const specs = mobile
        ? [
            { x: 0.14, y: 0.14, scale: 0.82, speed: 0.14, alpha: 0.66 },
            { x: 0.58, y: 0.22, scale: 0.68, speed: 0.1, alpha: 0.54 },
            { x: 0.86, y: 0.12, scale: 0.74, speed: 0.16, alpha: 0.58 }
          ]
        : [
            { x: 0.12, y: 0.13, scale: 1.05, speed: 0.16, alpha: 0.68 },
            { x: 0.36, y: 0.22, scale: 0.82, speed: 0.11, alpha: 0.52 },
            { x: 0.62, y: 0.14, scale: 0.96, speed: 0.14, alpha: 0.62 },
            { x: 0.84, y: 0.26, scale: 0.76, speed: 0.12, alpha: 0.48 },
            { x: 0.24, y: 0.34, scale: 0.7, speed: 0.09, alpha: 0.4 }
          ];
      clouds = specs.map((s) => ({
        x: s.x * width,
        y: s.y * height,
        scale: s.scale,
        speed: s.speed,
        alpha: s.alpha,
        pushX: 0,
        gustBoost: 0
      }));
    };

    const drawCloud = (c) => {
      ctx.save();
      ctx.translate(c.x + c.pushX, c.y);
      ctx.scale(c.scale, c.scale);
      ctx.fillStyle = `rgba(255, 253, 249, ${c.alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(-34, 8, 22, 0, Math.PI * 2);
      ctx.arc(-8, -2, 30, 0, Math.PI * 2);
      ctx.arc(24, 4, 25, 0, Math.PI * 2);
      ctx.arc(48, 12, 16, 0, Math.PI * 2);
      ctx.arc(-52, 14, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    // 3-depth natural leaves (far, mid, near) in olive, pale green, and morning gold
    const LEAF_PALETTE = [
      ['#8aa693', '#9bb5a3', '#a9b89c'], // Far (paler)
      ['#5e826c', '#769876', '#b89f63'], // Mid (olive, sage, warm gold)
      ['#4d735d', '#6e8f6b', '#c6a256']  // Near (richer)
    ];

    const pickLeafX = (entryMode) => {
      // Favor outer edges & sky corridors so center reading areas stay calm
      if (entryMode === 'left') return -12 + Math.random() * (width * 0.22);
      if (entryMode === 'right') return width * 0.78 + Math.random() * (width * 0.24);
      const r = Math.random();
      if (r < 0.36) return Math.random() * width * 0.26;
      if (r < 0.72) return width * 0.72 + Math.random() * width * 0.28;
      return width * 0.26 + Math.random() * width * 0.46;
    };

    const createLeaf = (midFlight = false) => {
      const rDepth = Math.random();
      const depth = rDepth < 0.36 ? 0 : rDepth < 0.84 ? 1 : 2;
      const modes = ['top', 'left', 'right'];
      const entry = modes[Math.floor(Math.random() * modes.length)];

      // Natural varied horizontal drift: some left, some right, some near-vertical sway
      const dirChoice = Math.random();
      const baseVx =
        dirChoice < 0.42
          ? -(0.22 + Math.random() * 0.42)
          : dirChoice < 0.76
          ? 0.22 + Math.random() * 0.42
          : (Math.random() - 0.5) * 0.2;

      const speedScale = depth === 0 ? 0.62 : depth === 1 ? 1 : 1.38;
      const size =
        depth === 0
          ? 4.2 + Math.random() * 1.6
          : depth === 1
          ? 6 + Math.random() * 2.2
          : 8.5 + Math.random() * 2.4;

      const palette = LEAF_PALETTE[depth];
      return {
        depth,
        x: midFlight ? pickLeafX('top') : pickLeafX(entry),
        y: midFlight
          ? height * (0.04 + Math.random() * 0.86)
          : entry === 'top'
          ? -14 - Math.random() * 60
          : height * (0.02 + Math.random() * 0.36),
        vx: baseVx * speedScale,
        vy: (0.48 + Math.random() * 0.36) * speedScale,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * (depth === 2 ? 0.068 : 0.042),
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.024 + Math.random() * 0.028,
        swayAmp: (0.28 + Math.random() * 0.4) * speedScale,
        size,
        aspect: 0.52 + Math.random() * 0.24,
        tone: palette[Math.floor(Math.random() * palette.length)],
        alpha: depth === 0 ? 0.46 : depth === 1 ? 0.74 : 0.86
      };
    };

    const initLeaves = () => {
      const target = isMobile()
        ? MORNING_CONFIG.mobileLeaves
        : MORNING_CONFIG.desktopLeaves;
      leaves = Array.from({ length: target }, () => createLeaf(true));
    };

    const drawLeaf = (l) => {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.globalAlpha = l.alpha;
      ctx.fillStyle = l.tone;
      ctx.beginPath();
      ctx.moveTo(-l.size, 0);
      ctx.quadraticCurveTo(0, -l.size * l.aspect, l.size, 0);
      ctx.quadraticCurveTo(0, l.size * l.aspect, -l.size, 0);
      ctx.fill();
      // Subtle center vein on mid/near leaves
      if (l.depth >= 1) {
        ctx.strokeStyle = 'rgba(255, 252, 240, 0.35)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(-l.size * 0.75, 0);
        ctx.lineTo(l.size * 0.7, 0);
        ctx.stroke();
      }
      ctx.restore();
    };

    // Multiple bird flocks with varied routes + individual wing/glide phases
    const createFlock = (routeIndex, initialDelay = 0) => {
      const mobile = isMobile();
      const count = mobile
        ? 2 + Math.floor(Math.random() * 2) // 2-3 birds on mobile
        : 3 + Math.floor(Math.random() * 3); // 3-5 birds on desktop

      // 0: Far left->right over ridge | 1: Mid right->left dip & climb | 2: Nearer curved arc
      const route = routeIndex % 3;
      const goRight = route === 0;
      const baseSpeed =
        route === 0
          ? 0.95 + Math.random() * 0.25
          : route === 1
          ? 1.35 + Math.random() * 0.3
          : 1.55 + Math.random() * 0.3;
      const scale = route === 0 ? 0.62 : route === 1 ? 0.84 : 1.0;
      const baseY =
        route === 0
          ? height * (0.44 + Math.random() * 0.1)
          : route === 1
          ? height * (0.2 + Math.random() * 0.12)
          : height * (0.3 + Math.random() * 0.12);

      const startX = goRight ? -48 : width + 48;
      const members = Array.from({ length: count }, (_, idx) => ({
        offsetX: (goRight ? -1 : 1) * (idx * (22 + Math.random() * 14)),
        offsetY: (idx % 2 === 0 ? -1 : 1) * (6 + Math.random() * 14) + idx * 3,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: 0.2 + Math.random() * 0.08,
        glideCycle: Math.random() * Math.PI * 2,
        sizeScale: scale * (0.88 + Math.random() * 0.24)
      }));

      return {
        route,
        goRight,
        x: startX,
        y: baseY,
        baseY,
        vx: (goRight ? 1 : -1) * baseSpeed,
        vy: 0,
        curvePhase: Math.random() * Math.PI * 2,
        delay: initialDelay,
        alpha: route === 0 ? 0.52 : route === 1 ? 0.72 : 0.84,
        members
      };
    };

    const initFlocks = () => {
      const count = isMobile()
        ? MORNING_CONFIG.mobileFlocks
        : MORNING_CONFIG.desktopFlocks;
      // Stagger initial entry so Flock 1 appears within ~1.2s, Flock 2 ~4.5s, Flock 3 ~8.5s
      flocks = Array.from({ length: count }, (_, i) =>
        createFlock(i, i === 0 ? 50 : i === 1 ? 260 : 500)
      );
    };

    const getBranchPerchPoint = () => {
      if (!branchEl || width < 820) return null;
      const rect = branchEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      return {
        x: rect.left + rect.width * (58 / 260),
        y: rect.top + rect.height * (98 / 150)
      };
    };

    const spawnPercher = (now) => {
      const perch = getBranchPerchPoint();
      if (!perch) {
        nextPercherAt = now + 18000;
        return;
      }
      percher = {
        phase: 'arrive',
        t: 0,
        x: width + 28,
        y: Math.max(48, perch.y - 72),
        startX: width + 28,
        startY: Math.max(48, perch.y - 72),
        perchX: perch.x,
        perchY: perch.y,
        wingPhase: 0,
        perchUntil: 0,
        vx: -2,
        vy: -1
      };
      nextPercherAt = now + 18000 + Math.random() * 10000;
    };

    const drawFlyingBird = (x, y, scale, facingLeft, pitchRad, wingPhase, isGliding, alpha) => {
      ctx.save();
      ctx.translate(x, y);
      if (!facingLeft) ctx.scale(-1, 1);
      ctx.rotate(pitchRad);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#253948';
      ctx.strokeStyle = '#253948';

      const flap = isGliding ? -2.2 : Math.sin(wingPhase) * 7.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 6.6, 3, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-6.2, -1.4, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-1, -1);
      ctx.quadraticCurveTo(2, -7 + flap, 9, -4 + flap);
      ctx.moveTo(1, 0);
      ctx.quadraticCurveTo(4, -5 + flap * 0.65, 10, -2 + flap * 0.65);
      ctx.stroke();
      ctx.restore();
    };

    const drawPerchedBird = (x, y, now) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = '#253948';
      ctx.strokeStyle = '#253948';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-2, -4);
      ctx.lineTo(-2, 0);
      ctx.moveTo(2, -4);
      ctx.lineTo(2, 0);
      ctx.stroke();

      const headBob = Math.sin(now * 0.004) * 0.75;
      ctx.beginPath();
      ctx.ellipse(0, -8, 7.4, 4.5, -0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(6, -7);
      ctx.lineTo(13, -3.5);
      ctx.lineTo(12, -1.5);
      ctx.lineTo(5, -5.5);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-6.2, -11.6 + headBob, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-9, -11.8 + headBob);
      ctx.lineTo(-12, -11 + headBob);
      ctx.lineTo(-9, -10.3 + headBob);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      clouds.forEach(drawCloud);
      leaves.slice(0, 8).forEach(drawLeaf);
    };

    const frame = (now) => {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);

      // Update periodic cohesive wind gust
      if (!wind.active && now >= wind.nextAt) {
        wind.active = true;
        wind.dir = Math.random() < 0.65 ? -1 : 1;
        wind.targetStrength = 0.65 + Math.random() * 0.55;
        wind.bandY = 0.15 + Math.random() * 0.55;
        wind.endAt = now + 3000 + Math.random() * 1800;
      } else if (wind.active && now >= wind.endAt) {
        wind.active = false;
        wind.targetStrength = 0;
        wind.nextAt = now + 5500 + Math.random() * 5500;
      }
      wind.strength += (wind.targetStrength - wind.strength) * 0.025;

      // 1. Clouds (slow drift + desktop pointer yield + wind gust coupling)
      for (const c of clouds) {
        const gustEffect = wind.strength * (wind.dir < 0 ? 0.35 : -0.15);
        c.x -= c.speed + c.gustBoost + gustEffect;
        c.gustBoost *= 0.96;
        if (c.x < -120) c.x = width + 110;
        if (c.x > width + 130) c.x = -110;

        let targetPush = 0;
        if (supportsFineHover && pointerActive) {
          const dx = c.x - pointerX;
          const dy = c.y - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist < 165) {
            const strength = (1 - dist / 165) * 26;
            targetPush = dx >= 0 ? strength : -strength;
          }
        }
        c.pushX += (targetPush - c.pushX) * 0.06;
        drawCloud(c);
      }

      // 2. Bird flocks (multiple groups, varied routes, staggered flaps + glides)
      for (let i = 0; i < flocks.length; i += 1) {
        const f = flocks[i];
        if (f.delay > 0) {
          f.delay -= 1;
          continue;
        }
        f.curvePhase += 0.014;
        const prevY = f.y;
        f.x += f.vx;
        if (f.route === 0) {
          f.y = f.baseY + Math.sin(f.curvePhase) * 14;
        } else if (f.route === 1) {
          // Dip slightly then climb smoothly
          const progress = Math.max(0, Math.min(1, 1 - f.x / Math.max(1, width)));
          f.y = f.baseY + Math.sin(progress * Math.PI) * 34 - progress * 22;
        } else {
          // Gentle curved arc
          f.y = f.baseY + Math.sin(f.curvePhase * 0.85) * 28;
        }
        f.vy = f.y - prevY;
        const pitch = Math.max(-0.28, Math.min(0.28, Math.atan2(f.vy, Math.abs(f.vx)) * 0.8));

        for (const m of f.members) {
          m.wingPhase += m.wingSpeed;
          m.glideCycle += 0.018;
          const isGliding = Math.sin(m.glideCycle) > 0.68;
          drawFlyingBird(
            f.x + m.offsetX,
            f.y + m.offsetY + Math.sin(m.glideCycle) * 3.5,
            m.sizeScale,
            !f.goRight,
            pitch,
            m.wingPhase,
            isGliding,
            f.alpha
          );
        }

        const outOfBounds = f.goRight ? f.x > width + 180 : f.x < -180;
        if (outOfBounds) {
          flocks[i] = createFlock(f.route, 140 + Math.floor(Math.random() * 220));
        }
      }

      // 3. Occasional solo branch percher (desktop/tablet where branch is visible)
      if (!percher && now >= nextPercherAt) {
        spawnPercher(now);
      }
      if (percher) {
        if (percher.phase === 'arrive' || percher.phase === 'glide') {
          percher.t = Math.min(1, percher.t + 0.014);
          const ease = 1 - Math.pow(1 - percher.t, 3);
          const nextX = percher.startX + (percher.perchX - percher.startX) * ease;
          const arcLift = percher.phase === 'arrive' ? Math.sin(percher.t * Math.PI) * 24 : 0;
          const nextY = percher.startY + (percher.perchY - percher.startY) * ease - arcLift;
          percher.vx = nextX - percher.x;
          percher.vy = nextY - percher.y;
          percher.x = nextX;
          percher.y = nextY;
          percher.wingPhase += 0.3;
          if (percher.t >= 0.72) percher.phase = 'glide';
          if (percher.t >= 1) {
            percher.phase = 'perch';
            percher.x = percher.perchX;
            percher.y = percher.perchY;
            percher.perchUntil = now + 3400 + Math.random() * 1400;
          }
          drawFlyingBird(
            percher.x,
            percher.y,
            0.96,
            true,
            Math.max(-0.3, Math.min(0.3, Math.atan2(percher.vy, Math.abs(percher.vx) + 0.1))),
            percher.wingPhase,
            percher.phase === 'glide',
            0.92
          );
        } else if (percher.phase === 'perch') {
          drawPerchedBird(percher.x, percher.y, now);
          if (now >= percher.perchUntil) {
            percher.phase = 'depart';
            percher.vx = -2.2;
            percher.vy = -1.1;
          }
        } else if (percher.phase === 'depart') {
          percher.x += percher.vx;
          percher.y += percher.vy;
          percher.vx -= 0.025;
          percher.wingPhase += 0.35;
          drawFlyingBird(percher.x, percher.y, 0.96, true, -0.25, percher.wingPhase, false, 0.92);
          if (percher.x < -48 || percher.y < -48) percher = null;
        }
      }

      // 4. Abundant 3-depth falling leaves (recycled cleanly in fixed pool)
      for (let i = 0; i < leaves.length; i += 1) {
        const l = leaves[i];
        l.swayPhase += l.swaySpeed;
        const bandProximity = Math.max(
          0,
          1 - Math.abs(l.y / Math.max(1, height) - wind.bandY) * 2.4
        );
        const gustPush = wind.strength * wind.dir * bandProximity * (0.55 + l.depth * 0.35);

        l.x += l.vx + Math.sin(l.swayPhase) * l.swayAmp + gustPush;
        l.y += l.vy + Math.abs(Math.cos(l.swayPhase * 0.7)) * 0.16;
        l.rot += l.vRot + gustPush * 0.025;

        drawLeaf(l);

        if (l.y > height + 26 || l.x < -56 || l.x > width + 56) {
          leaves[i] = createLeaf(false);
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initClouds();
      initLeaves();
      initFlocks();
      updateScrollSoftness();
      if (morningDesired && reducedMotion) drawStatic();
    };

    const start = () => {
      if (!morningDesired || document.hidden) return;
      if (reducedMotion) {
        drawStatic();
        return;
      }
      if (isRunning) return;
      if (!leaves.length) initLeaves();
      if (!flocks.length) initFlocks();
      const now = performance.now();
      wind.nextAt = now + 2400;
      nextPercherAt = now + 6800;
      isRunning = true;
      rafId = requestAnimationFrame(frame);
    };

    const stop = () => {
      isRunning = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      percher = null;
      wind.active = false;
      wind.strength = 0;
      wind.targetStrength = 0;
    };

    setMorningEngineActive = (active) => {
      morningDesired = Boolean(active);
      if (morningDesired) {
        updateScrollSoftness();
        start();
      } else {
        stop();
        ctx.clearRect(0, 0, width, height);
      }
    };

    if (supportsFineHover && !reducedMotion) {
      window.addEventListener(
        'pointermove',
        (event) => {
          pointerX = event.clientX;
          pointerY = event.clientY;
          pointerActive = true;
        },
        { passive: true }
      );
      window.addEventListener('pointerleave', () => {
        pointerActive = false;
      });
    }

    window.addEventListener('scroll', updateScrollSoftness, { passive: true });
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stop();
      } else if (morningDesired) {
        start();
      }
    });

    resize();
    if (morningDesired) start();
  };

  /* =========================================================
     2D. THEME-AWARE CLICK / TAP BURST FEEDBACK
     ========================================================= */
  const initClickFeedback = () => {
    const canvas = document.getElementById('click-fx-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const MAX_PARTICLES = 110;
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = 0;

    // --- Theme-Aware Click SFX (Crimson Fire Whoosh, Night Star Chime, Morning Leaf Breeze) ---
    let clickAudioCtx = null;
    let customFireSrc = null;
    let customNightClickSrc = null;
    let customMorningClickSrc = null;
    let lastClickSfxTime = 0;

    const getClickAudioCtx = () => {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!clickAudioCtx) {
        try {
          clickAudioCtx = new Ctx();
        } catch (_) {
          return null;
        }
      }
      if (clickAudioCtx.state === 'suspended') {
        clickAudioCtx.resume().catch(() => {});
      }
      return clickAudioCtx;
    };

    const probeClickSfx = async (baseName) => {
      for (const ext of ['mp3', 'm4a', 'ogg', 'wav', 'webm', 'aac', 'flac', 'opus']) {
        const url = `assets/audio/${baseName}.${ext}`;
        try {
          const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
          if (res.ok && !(res.headers.get('content-type') || '').includes('text/html')) {
            return url;
          }
        } catch (_) {}
      }
      return null;
    };

    probeClickSfx('fire').then((src) => {
      customFireSrc = src;
    });
    probeClickSfx('click-night').then((src) => {
      customNightClickSrc = src;
    });
    probeClickSfx('click-morning').then((src) => {
      customMorningClickSrc = src;
    });

    const canPlayClickSfx = () => {
      const nowMs = performance.now();
      if (nowMs - lastClickSfxTime < 90) return false;
      lastClickSfxTime = nowMs;
      return true;
    };

    const playFireBurstSfx = () => {
      if (!canPlayClickSfx()) return;
      if (customFireSrc) {
        const a = new Audio(customFireSrc);
        a.volume = 0.95;
        a.playbackRate = 0.94 + Math.random() * 0.14;
        a.play().catch(() => {});
        return;
      }
      const actx = getClickAudioCtx();
      if (!actx) return;
      const now = actx.currentTime;
      const dur = 0.42;

      // 1. Roaring flame-jet whoosh (filtered turbulent noise burst)
      const bufLen = Math.floor(actx.sampleRate * dur);
      const buf = actx.createBuffer(1, bufLen, actx.sampleRate);
      const data = buf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufLen; i += 1) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.08 * white) / 1.08;
        const crackle = Math.random() < 0.008 ? (Math.random() * 2 - 1) * 0.85 : 0;
        data[i] = Math.max(-1, Math.min(1, lastOut * 3.8 + white * 0.24 + crackle));
      }
      const src = actx.createBufferSource();
      src.buffer = buf;

      const bp = actx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(340, now);
      bp.frequency.exponentialRampToValueAtTime(1250, now + 0.09);
      bp.frequency.exponentialRampToValueAtTime(220, now + dur);
      bp.Q.value = 1.1;

      const gain = actx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.42, now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(bp);
      bp.connect(gain);
      gain.connect(actx.destination);
      src.start(now);

      // 2. Low combustion ignition thump ("WHOOSH-BOOM")
      const thump = actx.createOscillator();
      const thumpGain = actx.createGain();
      thump.type = 'triangle';
      thump.frequency.setValueAtTime(125, now);
      thump.frequency.exponentialRampToValueAtTime(38, now + 0.24);
      thumpGain.gain.setValueAtTime(0.28, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      thump.connect(thumpGain);
      thumpGain.connect(actx.destination);
      thump.start(now);
      thump.stop(now + 0.3);
    };

    const playNightClickSfx = () => {
      if (!canPlayClickSfx()) return;
      if (customNightClickSrc) {
        const a = new Audio(customNightClickSrc);
        a.volume = 0.88;
        a.playbackRate = 0.95 + Math.random() * 0.12;
        a.play().catch(() => {});
        return;
      }
      const actx = getClickAudioCtx();
      if (!actx) return;
      const now = actx.currentTime;
      // Celestial star sparkle chime (crystalline harmonic shimmer)
      const notes = [1174.66, 1318.51, 1567.98, 1760.0];
      const base = notes[Math.floor(Math.random() * notes.length)];

      [
        { freq: base, delay: 0, vol: 0.16, dur: 0.24 },
        { freq: base * 1.5, delay: 0.045, vol: 0.11, dur: 0.22 }
      ].forEach((n) => {
        const osc = actx.createOscillator();
        const g = actx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.freq, now + n.delay);
        osc.frequency.exponentialRampToValueAtTime(n.freq * 1.03, now + n.delay + n.dur);
        g.gain.setValueAtTime(0.0001, now + n.delay);
        g.gain.linearRampToValueAtTime(n.vol, now + n.delay + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, now + n.delay + n.dur);
        osc.connect(g);
        g.connect(actx.destination);
        osc.start(now + n.delay);
        osc.stop(now + n.delay + n.dur + 0.02);
      });
    };

    const playMorningClickSfx = () => {
      if (!canPlayClickSfx()) return;
      if (customMorningClickSrc) {
        const a = new Audio(customMorningClickSrc);
        a.volume = 0.88;
        a.playbackRate = 0.95 + Math.random() * 0.12;
        a.play().catch(() => {});
        return;
      }
      const actx = getClickAudioCtx();
      if (!actx) return;
      const now = actx.currentTime;

      // 1. Crisp morning leaf rustle (airy high-bandpass flutter)
      const dur = 0.15;
      const bufLen = Math.floor(actx.sampleRate * dur);
      const buf = actx.createBuffer(1, bufLen, actx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i += 1) {
        const envShape = Math.sin((i / bufLen) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * envShape;
      }
      const noise = actx.createBufferSource();
      noise.buffer = buf;
      const bp = actx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2200, now);
      bp.frequency.exponentialRampToValueAtTime(3800, now + dur);
      bp.Q.value = 1.6;
      const ng = actx.createGain();
      ng.gain.setValueAtTime(0.16, now);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      noise.connect(bp);
      bp.connect(ng);
      ng.connect(actx.destination);
      noise.start(now);

      // 2. Warm morning wooden/bamboo breeze chime
      const scale = [587.33, 659.25, 783.99, 880.0];
      const f = scale[Math.floor(Math.random() * scale.length)];
      const osc = actx.createOscillator();
      const g = actx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.985, now + 0.22);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(g);
      g.connect(actx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const clearAll = () => {
      particles = [];
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      ctx.clearRect(0, 0, width, height);
    };

    clearClickFeedback = clearAll;

    const spawnBurst = (x, y, themeOverride, compact = false) => {
      if (reducedMotion || document.hidden) return;
      const rawTheme = document.documentElement.dataset.theme;
      const theme =
        themeOverride ||
        (rawTheme === 'light' ? 'light' : rawTheme === 'crimson' ? 'crimson' : 'dark');

      if (theme === 'crimson') {
        // Crimson Mode: Blazing flame jet burst + shockwave ring + rising glowing embers + fire whoosh SFX
        if (!compact) playFireBurstSfx();
        particles.push({
          kind: 'fireRing',
          x,
          y,
          maxR: compact ? 36 : 56,
          life: 0,
          maxLife: 22
        });

        const flameCount = compact ? 10 : 16;
        for (let i = 0; i < flameCount; i += 1) {
          const spread = (Math.random() - 0.5) * Math.PI * 1.15;
          const speed = (compact ? 1.4 : 2.1) + Math.random() * 2.6;
          particles.push({
            kind: 'flame',
            x: x + (Math.random() - 0.5) * 14,
            y: y + (Math.random() - 0.5) * 10,
            vx: Math.sin(spread) * speed * 0.9,
            vy: -(1.6 + Math.random() * 3.4),
            radius: (compact ? 9 : 13) + Math.random() * 11,
            wobblePhase: Math.random() * Math.PI * 2,
            wobbleFreq: 0.16 + Math.random() * 0.12,
            life: 0,
            maxLife: 28 + Math.floor(Math.random() * 20)
          });
        }

        const emberCount = compact ? 8 : 14;
        for (let i = 0; i < emberCount; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 2.0 + Math.random() * 3.6;
          particles.push({
            kind: 'fireEmber',
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.6,
            size: 1.6 + Math.random() * 2.1,
            life: 0,
            maxLife: 32 + Math.floor(Math.random() * 22)
          });
        }
      } else if (theme === 'light') {
        // Morning burst: 4-7 crisp close-up leaves popping outward then curving down + leaf breeze chime SFX
        if (!compact) playMorningClickSfx();
        const count = compact ? 4 : 5 + Math.floor(Math.random() * 3);
        const tones = ['#5a8268', '#779a74', '#c9a355'];
        for (let i = 0; i < count; i += 1) {
          const angle = -Math.PI * 0.85 + (i / Math.max(1, count - 1)) * Math.PI * 0.7 + (Math.random() - 0.5) * 0.35;
          const speed = (compact ? 1.5 : 2.1) + Math.random() * 1.8;
          particles.push({
            kind: 'leaf',
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.8,
            gravity: 0.085 + Math.random() * 0.03,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.16,
            size: (compact ? 4.8 : 5.6) + Math.random() * 2.2,
            tone: tones[i % tones.length],
            life: 0,
            maxLife: 52 + Math.floor(Math.random() * 32) // ~0.85-1.4s at 60fps
          });
        }
      } else {
        // Night burst: white-silver 4-point star + 4-6 ice-blue sparks + star chime SFX
        if (!compact) playNightClickSfx();
        particles.push({
          kind: 'star',
          x,
          y,
          size: compact ? 8 : 11,
          life: 0,
          maxLife: 24
        });
        const sparkCount = compact ? 4 : 5 + Math.floor(Math.random() * 2);
        for (let i = 0; i < sparkCount; i += 1) {
          const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.45;
          const speed = (compact ? 1.4 : 2.0) + Math.random() * 1.9;
          particles.push({
            kind: 'spark',
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 1.5 + Math.random() * 1.3,
            life: 0,
            maxLife: 28 + Math.floor(Math.random() * 16)
          });
        }
        if (!compact && Math.random() < 0.38) {
          particles.push({
            kind: 'crescent',
            x: x + (Math.random() - 0.5) * 14,
            y: y + (Math.random() - 0.5) * 14,
            vx: (Math.random() - 0.5) * 0.7,
            vy: -0.6 - Math.random() * 0.4,
            rot: -0.6 + Math.random() * 1.2,
            size: 5.5,
            life: 0,
            maxLife: 34
          });
        }
      }

      // Enforce upper cap so rapid clicks stay light
      if (particles.length > MAX_PARTICLES) {
        particles.splice(0, particles.length - MAX_PARTICLES);
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    triggerClickBurstAt = spawnBurst;

    const tick = () => {
      rafId = 0;
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += 1;
        const progress = p.life / p.maxLife;
        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }
        const alpha = progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85;

        if (p.kind === 'fireRing') {
          const r = p.maxR * (0.2 + (1 - Math.pow(1 - progress, 3)) * 0.8);
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = Math.max(0, (1 - progress) * 0.85);
          ctx.strokeStyle = progress < 0.45 ? '#fde047' : '#ef4444';
          ctx.lineWidth = Math.max(1, (1 - progress) * 4.5);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (p.kind === 'flame') {
          p.vx *= 0.96;
          p.vy -= 0.05; // Buoyant hot air updraft
          p.wobblePhase += p.wobbleFreq;
          p.x += p.vx + Math.sin(p.wobblePhase) * 0.9;
          p.y += p.vy;
          const curR = p.radius * (1 - progress * 0.55);
          const stretchY = 1.35 + progress * 0.45;

          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.translate(p.x, p.y);
          ctx.scale(1, stretchY);
          const g = ctx.createRadialGradient(0, 0, curR * 0.1, 0, 0, curR);
          const a = Math.max(0, (1 - progress) * 0.88);
          if (progress < 0.35) {
            g.addColorStop(0, `rgba(255, 250, 205, ${a.toFixed(3)})`);
            g.addColorStop(0.38, `rgba(255, 145, 0, ${(a * 0.88).toFixed(3)})`);
            g.addColorStop(0.75, `rgba(220, 38, 38, ${(a * 0.5).toFixed(3)})`);
            g.addColorStop(1, 'rgba(127, 29, 29, 0)');
          } else {
            g.addColorStop(0, `rgba(255, 180, 40, ${(a * 0.9).toFixed(3)})`);
            g.addColorStop(0.45, `rgba(239, 68, 68, ${(a * 0.72).toFixed(3)})`);
            g.addColorStop(0.82, `rgba(153, 27, 27, ${(a * 0.28).toFixed(3)})`);
            g.addColorStop(1, 'rgba(69, 10, 10, 0)');
          }
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(0, 0, curR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'fireEmber') {
          p.vx *= 0.95;
          p.vy -= 0.03;
          p.x += p.vx + Math.sin(p.life * 0.22) * 0.4;
          p.y += p.vy;
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.fillStyle = progress < 0.4 ? '#fef08a' : '#f97316';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 - progress * 0.4), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'leaf') {
          p.vy += p.gravity;
          p.vx *= 0.975;
          p.x += p.vx + Math.sin(p.life * 0.16) * 0.45;
          p.y += p.vy;
          p.rot += p.vRot;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, alpha * 0.92);
          ctx.fillStyle = p.tone;
          ctx.beginPath();
          ctx.moveTo(-p.size, 0);
          ctx.quadraticCurveTo(0, -p.size * 0.62, p.size, 0);
          ctx.quadraticCurveTo(0, p.size * 0.62, -p.size, 0);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'star') {
          const r = p.size * (0.45 + Math.sin(progress * Math.PI) * 0.85);
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.strokeStyle = '#f4f8ff';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(-r, 0);
          ctx.lineTo(r, 0);
          ctx.moveTo(0, -r);
          ctx.lineTo(0, r);
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'spark') {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.93;
          p.vy *= 0.93;
          ctx.save();
          ctx.globalAlpha = Math.max(0, alpha);
          ctx.fillStyle = '#8bd3ff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'crescent') {
          p.x += p.vx;
          p.y += p.vy;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, alpha * 0.85);
          ctx.strokeStyle = '#dbeafe';
          ctx.lineWidth = 1.3;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, -Math.PI * 0.65, Math.PI * 0.55);
          ctx.stroke();
          ctx.restore();
        }
      }

      if (particles.length > 0 && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Single unified pointer stream: 1 tap/click = 1 burst; ignores drags, swipes, text selection & inputs
    let downX = 0;
    let downY = 0;
    let downTime = 0;
    let activePointerId = null;

    document.addEventListener(
      'pointerdown',
      (event) => {
        if (event.button !== 0 && event.pointerType === 'mouse') return;
        activePointerId = event.pointerId;
        downX = event.clientX;
        downY = event.clientY;
        downTime = performance.now();
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerup',
      (event) => {
        if (activePointerId !== event.pointerId) return;
        activePointerId = null;

        const moved = Math.hypot(event.clientX - downX, event.clientY - downY);
        const elapsed = performance.now() - downTime;
        // Skip drags (ID card, lamp pull, scroll swipes) and long holds
        if (moved > 10 || elapsed > 500) return;

        const target = event.target;
        if (
          target instanceof Element &&
          (target.closest('input, textarea, select, [contenteditable="true"]') ||
            target.closest('#theme-lamp-btn'))
        ) {
          return;
        }

        // Skip if user just dragged to select text
        const sel = window.getSelection ? window.getSelection().toString() : '';
        if (sel && sel.trim().length > 0) return;

        spawnBurst(event.clientX, event.clientY);
      },
      { passive: true }
    );

    document.addEventListener('pointercancel', () => {
      activePointerId = null;
    });

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearAll();
    });

    resize();
  };

  /* =========================================================
     2C. PULL-CORD LAMP SWITCH & SINGLE THEME SOURCE OF TRUTH
     ========================================================= */
  const initThemeController = () => {
    const btn = document.getElementById('theme-lamp-btn');
    const sharinganBtn = document.getElementById('theme-sharingan-btn');
    const assembly = document.getElementById('lamp-assembly');
    const cordLine = document.getElementById('lamp-cord-line');
    const cordKnob = document.getElementById('lamp-cord-knob');
    if (!btn) return;

    const THEME_KEY = 'drr_theme';
    const PULL_THRESHOLD = 24;
    const MAX_PULL = 36;

    let themeSeq = 0;
    let phaseTimer = 0;
    const rawInitial = document.documentElement.dataset.theme;
    let currentTheme =
      rawInitial === 'dark' ? 'dark' : rawInitial === 'crimson' ? 'crimson' : 'light';
    let lastNormalTheme = currentTheme === 'dark' ? 'dark' : 'light';

    const updateButtonA11y = (theme) => {
      const nextLabel =
        theme === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang';
      btn.setAttribute('aria-label', nextLabel);
      if (sharinganBtn) {
        const isCrimson = theme === 'crimson';
        sharinganBtn.setAttribute('aria-pressed', String(isCrimson));
        sharinganBtn.setAttribute(
          'aria-label',
          isCrimson ? 'Keluar dari mode Crimson Sharingan' : 'Aktifkan mode Crimson Sharingan'
        );
      }
    };

    const triggerLampSway = () => {
      if (!assembly || reducedMotion) return;
      assembly.classList.remove('is-swaying');
      void assembly.offsetWidth;
      assembly.classList.add('is-swaying');
    };

    const setCordPull = (px) => {
      const clamped = Math.max(0, Math.min(MAX_PULL, px));
      if (cordLine) cordLine.setAttribute('y2', (44 + clamped).toFixed(1));
      if (cordKnob) cordKnob.style.transform = `translateY(${clamped.toFixed(1)}px)`;
      if (assembly && !reducedMotion) {
        assembly.style.transform = clamped > 0 ? `rotate(${(clamped * 0.14).toFixed(2)}deg)` : '';
      }
    };

    const applyTheme = (
      nextTheme,
      { persist = true, animate = true, deferEngines = false } = {}
    ) => {
      themeSeq += 1;
      const seq = themeSeq;
      window.clearTimeout(phaseTimer);

      currentTheme =
        nextTheme === 'light' ? 'light' : nextTheme === 'crimson' ? 'crimson' : 'dark';
      if (currentTheme !== 'crimson') {
        lastNormalTheme = currentTheme;
      }
      document.documentElement.dataset.theme = currentTheme;
      updateButtonA11y(currentTheme);
      syncBgmForTheme(currentTheme);

      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute(
          'content',
          currentTheme === 'light'
            ? '#e7f0fa'
            : currentTheme === 'crimson'
            ? '#0d0407'
            : '#060912'
        );
      }

      if (persist && currentTheme !== 'crimson') {
        try {
          localStorage.setItem(THEME_KEY, currentTheme);
        } catch (_) {}
      }

      if (deferEngines) {
        // Pause all atmosphere canvas loops during View Transition for 60fps GPU compositing
        setNightEngineActive(false);
        setMorningEngineActive(false);
        setCrimsonEngineActive(false);
        return;
      }

      if (currentTheme === 'crimson') {
        setNightEngineActive(false);
        setMorningEngineActive(false);
        setCrimsonEngineActive(true);
      } else if (currentTheme === 'light') {
        setCrimsonEngineActive(false);
        if (!animate || reducedMotion) {
          setNightEngineActive(false);
          setMorningEngineActive(true);
        } else {
          phaseTimer = window.setTimeout(() => {
            if (seq !== themeSeq) return;
            setNightEngineActive(false);
            setMorningEngineActive(true);
          }, 260);
        }
      } else {
        setCrimsonEngineActive(false);
        setMorningEngineActive(false);
        if (!animate || reducedMotion) {
          setNightEngineActive(true, { resetMeteors: false });
        } else {
          phaseTimer = window.setTimeout(() => {
            if (seq !== themeSeq) return;
            setNightEngineActive(true, { resetMeteors: true });
          }, 260);
        }
      }
    };

    let activeViewTransition = null;
    const transitionToTheme = (
      next,
      { originEl = btn, shrink = false, onAfter = null } = {}
    ) => {
      clearClickFeedback();
      const rect = (originEl || btn).getBoundingClientRect();
      const originX = rect.left + rect.width / 2;
      const originY =
        originEl === btn ? rect.top + rect.height * 0.44 : rect.top + rect.height / 2;

      if (!document.startViewTransition || reducedMotion) {
        applyTheme(next, { persist: true, animate: true });
        if (typeof onAfter === 'function') onAfter(originX, rect.bottom - 6, next);
        return;
      }

      if (activeViewTransition && typeof activeViewTransition.skipTransition === 'function') {
        activeViewTransition.skipTransition();
      }

      const maxRadius = Math.hypot(
        Math.max(originX, window.innerWidth - originX),
        Math.max(originY, window.innerHeight - originY)
      );
      const rootEl = document.documentElement;
      isThemeTransitioning = true;
      rootEl.classList.add('is-theme-transitioning');
      rootEl.classList.toggle('theme-transition-shrink', shrink);

      const transition = document.startViewTransition(() => {
        applyTheme(next, { persist: true, animate: false, deferEngines: true });
      });
      activeViewTransition = transition;

      transition.ready
        .then(() => {
          const clipFrames = shrink
            ? [
                `circle(${maxRadius.toFixed(1)}px at ${originX.toFixed(1)}px ${originY.toFixed(1)}px)`,
                `circle(0px at ${originX.toFixed(1)}px ${originY.toFixed(1)}px)`
              ]
            : [
                `circle(0px at ${originX.toFixed(1)}px ${originY.toFixed(1)}px)`,
                `circle(${maxRadius.toFixed(1)}px at ${originX.toFixed(1)}px ${originY.toFixed(1)}px)`
              ];

          rootEl.animate(
            { clipPath: clipFrames },
            {
              duration: shrink ? 420 : 460,
              easing: shrink
                ? 'cubic-bezier(0.32, 0, 0.2, 1)'
                : 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'forwards',
              pseudoElement: shrink
                ? '::view-transition-old(root)'
                : '::view-transition-new(root)'
            }
          );
        })
        .catch(() => {});

      transition.finished.finally(() => {
        if (activeViewTransition === transition) activeViewTransition = null;
        isThemeTransitioning = false;
        rootEl.classList.remove('is-theme-transitioning', 'theme-transition-shrink');
        setNightEngineActive(currentTheme === 'dark', { resetMeteors: false });
        setMorningEngineActive(currentTheme === 'light');
        setCrimsonEngineActive(currentTheme === 'crimson');
        if (typeof onAfter === 'function') onAfter(originX, rect.bottom - 6, currentTheme);
      });
    };

    const toggleTheme = () => {
      const next = currentTheme === 'light' ? 'dark' : 'light';
      uiSound.playLampClick();
      transitionToTheme(next, {
        originEl: btn,
        shrink: next === 'dark',
        onAfter: (ox, oy, themeNow) => {
          triggerLampSway();
          triggerClickBurstAt(ox, oy, themeNow, true);
        }
      });
    };

    if (sharinganBtn) {
      sharinganBtn.addEventListener('click', () => {
        const enteringCrimson = currentTheme !== 'crimson';
        const next = enteringCrimson ? 'crimson' : lastNormalTheme || 'light';

        if (!reducedMotion) {
          sharinganBtn.classList.remove('is-activating');
          void sharinganBtn.offsetWidth;
          sharinganBtn.classList.add('is-activating');
          window.setTimeout(() => sharinganBtn.classList.remove('is-activating'), 560);
        }

        if (typeof window.__playSharinganShingg === 'function') {
          window.__playSharinganShingg();
        }

        transitionToTheme(next, {
          originEl: sharinganBtn,
          shrink: !enteringCrimson
        });
      });
    }

    // Dual interaction: click/tap/keyboard OR pull-cord drag (24-36px)
    // Guaranteed 1 physical action = 1 toggle (suppresses trailing click after drag)
    let dragging = false;
    let pointerId = null;
    let startY = 0;
    let pullY = 0;
    let suppressClickUntil = 0;

    btn.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      dragging = true;
      pointerId = event.pointerId;
      startY = event.clientY;
      pullY = 0;
      if (btn.setPointerCapture) {
        try {
          btn.setPointerCapture(event.pointerId);
        } catch (_) {}
      }
    });

    btn.addEventListener('pointermove', (event) => {
      if (!dragging || event.pointerId !== pointerId) return;
      const dy = Math.max(0, event.clientY - startY);
      // Smooth slight resistance near max pull
      pullY = dy <= 28 ? dy : 28 + ((dy - 28) * 8) / (8 + (dy - 28));
      setCordPull(pullY);
    });

    const endDrag = (event, cancelled = false) => {
      if (!dragging || (pointerId !== null && event.pointerId !== pointerId)) return;
      dragging = false;
      if (btn.releasePointerCapture && pointerId !== null) {
        try {
          btn.releasePointerCapture(pointerId);
        } catch (_) {}
      }
      pointerId = null;

      const finalPull = pullY;
      pullY = 0;
      setCordPull(0);

      if (cancelled) {
        suppressClickUntil = performance.now() + 260;
        return;
      }

      if (finalPull >= PULL_THRESHOLD) {
        // Full pull toggles once and suppresses trailing synthetic click
        suppressClickUntil = performance.now() + 280;
        toggleTheme();
      } else if (finalPull > 6) {
        // Short pull cancels without toggling and suppresses trailing click
        suppressClickUntil = performance.now() + 280;
        triggerLampSway();
      }
      // If finalPull <= 6, allow normal click event to fire cleanly once
    };

    btn.addEventListener('pointerup', (e) => endDrag(e, false));
    btn.addEventListener('pointercancel', (e) => endDrag(e, true));

    btn.addEventListener('click', (event) => {
      if (performance.now() < suppressClickUntil) {
        event.preventDefault();
        return;
      }
      // Subtle brief cord dip on click/Enter/Space
      if (!reducedMotion) {
        setCordPull(12);
        window.setTimeout(() => setCordPull(0), 110);
      }
      toggleTheme();
    });

    // Initialize button label & active engine cleanly on page load
    updateButtonA11y(currentTheme);
    applyTheme(currentTheme, { persist: false, animate: false });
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
    // (project cards are handled by the unified 3D card controller below)
    const interactiveSurfaces = document.querySelectorAll(
      '.btn, .icon-btn, .direct-row, .nav-capsule'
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
  };

  /* =========================================================
     3B. UNIFIED 3D PROJECT CARDS & LAZY MOTION PREVIEW ENGINE
     ========================================================= */
  let stopAllCardPreviews = () => {};

  const initProjectCardExperience = () => {
    const slots = [...document.querySelectorAll('.project-card-slot')];
    if (!slots.length) return;

    const VIDEO_EXTS = ['mp4', 'webm'];
    const videoCache = new Map(); // projectId -> { status: 'video'|'none', videoEl?: HTMLVideoElement }
    const videoPending = new Map(); // projectId -> Promise

    let activePreview = null; // { id, slot, pinnedByUser, stop }
    let hoverIntentTimer = 0;
    let previewSeq = 0;

    const loadLocalVideo = (src) =>
      new Promise((resolve) => {
        const video = document.createElement('video');
        video.className = 'project-preview-video';
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', '');
        video.preload = 'metadata';

        const cleanup = () => {
          video.removeEventListener('loadeddata', onReady);
          video.removeEventListener('error', onFail);
        };
        const onReady = () => {
          cleanup();
          resolve(video);
        };
        const onFail = () => {
          cleanup();
          video.removeAttribute('src');
          video.load();
          resolve(null);
        };

        video.addEventListener('loadeddata', onReady, { once: true });
        video.addEventListener('error', onFail, { once: true });
        video.src = src;
        video.load();
      });

    // Probed lazily on first watch intent only; cached & reused thereafter
    const resolveProjectVideo = (project) => {
      if (videoCache.has(project.id)) {
        return Promise.resolve(videoCache.get(project.id));
      }
      if (videoPending.has(project.id)) {
        return videoPending.get(project.id);
      }

      const dir = project.videoDir || project.mediaDir;
      if (!dir) {
        const none = { status: 'none' };
        videoCache.set(project.id, none);
        return Promise.resolve(none);
      }

      const promise = (async () => {
        for (const ext of VIDEO_EXTS) {
          const videoEl = await loadLocalVideo(`${dir}/preview.${ext}`);
          if (videoEl) {
            const found = { status: 'video', videoEl };
            videoCache.set(project.id, found);
            videoPending.delete(project.id);
            return found;
          }
        }
        const none = { status: 'none' };
        videoCache.set(project.id, none);
        videoPending.delete(project.id);
        return none;
      })();

      videoPending.set(project.id, promise);
      return promise;
    };

    const clearHoverTimer = () => {
      if (hoverIntentTimer) {
        window.clearTimeout(hoverIntentTimer);
        hoverIntentTimer = 0;
      }
    };

    stopAllCardPreviews = () => {
      clearHoverTimer();
      previewSeq += 1;
      if (activePreview) {
        const prev = activePreview;
        activePreview = null;
        prev.stop();
      }
    };

    const startCardPreview = async (slot, { pinnedByUser = false } = {}) => {
      const projectId = slot.dataset.projectId;
      const project = projectById[projectId];
      const thumb = slot.querySelector('.project-thumb');
      const stage = slot.querySelector('.project-thumb-stage');
      const slideImg = slot.querySelector('.project-slide-img');
      const progressBar = slot.querySelector('.preview-progress-bar');
      const toggleBtn = slot.querySelector('.preview-toggle-btn');

      if (!project || !thumb || thumb.hidden || !stage) return;

      // If this exact card is already previewing, optionally promote to pinned
      if (activePreview && activePreview.id === projectId) {
        if (pinnedByUser) activePreview.pinnedByUser = true;
        return;
      }

      // Enforce strictly one active preview at a time
      stopAllCardPreviews();
      const seq = previewSeq;

      let slideTimer = 0;
      let progressRaf = 0;
      let mountedVideo = null;
      let stopped = false;

      const updateProgress = (ratio) => {
        if (progressBar) {
          progressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio)).toFixed(3)})`;
        }
      };

      const stop = () => {
        if (stopped) return;
        stopped = true;
        if (slideTimer) window.clearInterval(slideTimer);
        if (progressRaf) cancelAnimationFrame(progressRaf);
        slideTimer = 0;
        progressRaf = 0;

        if (mountedVideo) {
          mountedVideo.pause();
          mountedVideo.classList.remove('is-visible');
          try {
            mountedVideo.currentTime = 0;
          } catch (_) {}
        }

        if (slideImg) {
          slideImg.classList.remove('is-visible');
        }
        stage.classList.remove('is-drifting');
        slot.classList.remove('is-previewing');
        updateProgress(0);
        if (toggleBtn) {
          toggleBtn.setAttribute('aria-label', `Putar pratinjau ${project.title}`);
        }
      };

      activePreview = { id: projectId, slot, pinnedByUser, stop };
      slot.classList.add('is-previewing');
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-label', `Jeda pratinjau ${project.title}`);
      }

      // 1. Check lazy local video (preview.mp4 -> preview.webm)
      const videoResult = await resolveProjectVideo(project);
      if (stopped || seq !== previewSeq) return;

      if (videoResult.status === 'video' && videoResult.videoEl) {
        mountedVideo = videoResult.videoEl;
        if (mountedVideo.parentElement !== stage) {
          stage.appendChild(mountedVideo);
        }
        try {
          mountedVideo.currentTime = 0;
          await mountedVideo.play();
          if (stopped || seq !== previewSeq) {
            mountedVideo.pause();
            return;
          }
          mountedVideo.classList.add('is-visible');

          const tickVideoProgress = () => {
            if (stopped || seq !== previewSeq) return;
            if (mountedVideo.duration && Number.isFinite(mountedVideo.duration)) {
              updateProgress(mountedVideo.currentTime / mountedVideo.duration);
            }
            progressRaf = requestAnimationFrame(tickVideoProgress);
          };
          progressRaf = requestAnimationFrame(tickVideoProgress);
          return;
        } catch (_) {
          // Autoplay blocked or decode failure -> gracefully fall back to screenshot preview
          mountedVideo.classList.remove('is-visible');
          mountedVideo = null;
        }
      }

      // 2. Fallback: real-screenshot motion preview (multi-screen or single-cover drift)
      const images = await resolveProjectMedia(project);
      if (stopped || seq !== previewSeq) return;

      if (!images.length) {
        stop();
        if (activePreview && activePreview.id === projectId) activePreview = null;
        return;
      }

      stage.classList.add('is-drifting');
      const cycleDuration = images.length > 1 ? Math.min(10000, Math.max(6400, images.length * 1600)) : 8000;
      const cycleStart = performance.now();

      const tickCycleProgress = (now) => {
        if (stopped || seq !== previewSeq) return;
        const elapsed = (now - cycleStart) % cycleDuration;
        updateProgress(elapsed / cycleDuration);
        progressRaf = requestAnimationFrame(tickCycleProgress);
      };
      progressRaf = requestAnimationFrame(tickCycleProgress);

      if (images.length > 1 && slideImg) {
        const stepMs = Math.round(cycleDuration / images.length);
        let idx = 0;
        const showNextSlide = () => {
          if (stopped || seq !== previewSeq) return;
          idx = (idx + 1) % images.length;
          if (idx === 0) {
            slideImg.classList.remove('is-visible');
          } else {
            slideImg.src = images[idx].src;
            requestAnimationFrame(() => {
              if (!stopped && seq === previewSeq) {
                slideImg.classList.add('is-visible');
              }
            });
          }
        };
        slideTimer = window.setInterval(showNextSlide, stepMs);
      }
    };

    // Stop active preview automatically when its card leaves viewport
    const cardVisibilityObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            !entry.isIntersecting &&
            activePreview &&
            activePreview.slot === entry.target
          ) {
            stopAllCardPreviews();
          }
        });
      },
      { threshold: 0.12 }
    );

    slots.forEach((slot) => {
      const card = slot.querySelector('.project-card');
      const toggleBtn = slot.querySelector('.preview-toggle-btn');
      if (!card) return;

      cardVisibilityObs.observe(slot);

      // Play/Pause button (works on mobile tap, desktop click, keyboard Enter/Space, and reduced-motion)
      toggleBtn?.addEventListener('click', (event) => {
        event.stopPropagation();
        const id = slot.dataset.projectId;
        if (activePreview && activePreview.id === id) {
          stopAllCardPreviews();
        } else {
          startCardPreview(slot, { pinnedByUser: true });
        }
      });

      // Desktop 3D lift + tilt + 300ms hover preview intent (on stationary outer wrapper)
      if (supportsFineHover && !reducedMotion) {
        const resetCard3D = () => {
          slot.classList.remove('is-tilting', 'is-lifted');
          card.style.setProperty('--card-lift', '0px');
          card.style.setProperty('--card-rx', '0deg');
          card.style.setProperty('--card-ry', '0deg');
          card.style.setProperty('--shadow-x', '0px');
          card.style.setProperty('--shadow-y', '12px');
          card.style.setProperty('--shadow-alpha', '0.34');
          card.style.setProperty('--glow-alpha', '0');
          card.style.setProperty('--spot-alpha', '0');
        };

        slot.addEventListener('pointerenter', () => {
          slot.classList.add('is-lifted');
          card.style.setProperty('--card-lift', '-8px');
          card.style.setProperty('--shadow-alpha', '0.56');
          card.style.setProperty('--glow-alpha', '0.18');

          clearHoverTimer();
          // Immediately stop another card's preview when moving onto a new card
          if (activePreview && activePreview.slot !== slot) {
            stopAllCardPreviews();
          }
          hoverIntentTimer = window.setTimeout(() => {
            hoverIntentTimer = 0;
            startCardPreview(slot, { pinnedByUser: false });
          }, 300);
        });

        slot.addEventListener(
          'pointermove',
          (event) => {
            const rect = slot.getBoundingClientRect();
            const relX = event.clientX - rect.left;
            const relY = event.clientY - rect.top;
            // Normalized [-1, 1] from center of stationary slot
            const nx = Math.max(-1, Math.min(1, (relX / rect.width) * 2 - 1));
            const ny = Math.max(-1, Math.min(1, (relY / rect.height) * 2 - 1));

            // Left hover (nx < 0) -> positive rotateY -> left edge approaches viewer
            // Top hover (ny < 0) -> negative rotateX -> top edge approaches viewer
            const rotY = (-nx * 4.2).toFixed(2);
            const rotX = (ny * 4.2).toFixed(2);
            const shadowX = (nx * 12).toFixed(1);
            const shadowY = (22 + ny * 8).toFixed(1);

            slot.classList.add('is-tilting');
            card.style.setProperty('--card-lift', '-8px');
            card.style.setProperty('--card-rx', `${rotX}deg`);
            card.style.setProperty('--card-ry', `${rotY}deg`);
            card.style.setProperty('--shadow-x', `${shadowX}px`);
            card.style.setProperty('--shadow-y', `${shadowY}px`);
            card.style.setProperty('--shadow-alpha', '0.58');
            card.style.setProperty('--glow-alpha', '0.22');
            card.style.setProperty('--mx', `${relX.toFixed(1)}px`);
            card.style.setProperty('--my', `${relY.toFixed(1)}px`);
            card.style.setProperty('--spot-alpha', '1');
          },
          { passive: true }
        );

        slot.addEventListener('pointerleave', () => {
          clearHoverTimer();
          resetCard3D();
          if (activePreview && activePreview.slot === slot && !activePreview.pinnedByUser) {
            stopAllCardPreviews();
          }
        });
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAllCardPreviews();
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

    // Expose stationary rest pose & gentle damped landing swing for intro photo handoff
    lanyardApi.prepareRestPose = () => {
      measureStage(true);
    };

    lanyardApi.triggerLandingSwing = () => {
      if (reducedMotion || state.dragging) return;
      // Short, readable damped pendulum swing as the photo lands inside the card
      state.vx = 2.1;
      state.vy = 2.8;
      state.vAngle = 0.7;
      state.vRotY = -2.2;
      startPhysicsLoop();
    };

    // Entrance weighted swing right when Hero becomes visible (unless intro landing swing already fired)
    onHeroReady((meta = {}) => {
      if (meta && meta.fromIntroLanding) return;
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

    const frontFace = document.getElementById('id-card-front');
    const backFace = document.getElementById('id-card-back');
    const flipToBackBtn = document.getElementById('id-flip-to-back');
    const flipToFrontBtn = document.getElementById('id-flip-to-front');
    const backPortfolioLink = document.getElementById('id-back-portfolio-link');

    let isFlipped = false;
    let dragDistance = 0;
    let suppressClickUntil = 0;

    const setCardFlipped = (flipped, { moveFocus = true } = {}) => {
      const nextFlipped = Boolean(flipped);
      if (nextFlipped !== isFlipped) uiSound.playCardFlip();
      isFlipped = nextFlipped;
      card.classList.toggle('is-flipped', isFlipped);

      if (frontFace) {
        frontFace.inert = isFlipped;
        frontFace.setAttribute('aria-hidden', String(isFlipped));
      }
      if (backFace) {
        backFace.inert = !isFlipped;
        backFace.setAttribute('aria-hidden', String(!isFlipped));
      }

      if (moveFocus) {
        const focusTarget = isFlipped ? backPortfolioLink || flipToFrontBtn : flipToBackBtn;
        focusTarget?.focus({ preventScroll: true });
      }
    };

    // Suppress accidental click when releasing a long drag over a button/link
    card.addEventListener(
      'click',
      (event) => {
        if (performance.now() < suppressClickUntil) {
          event.preventDefault();
          event.stopPropagation();
        }
      },
      true
    );

    flipToBackBtn?.addEventListener('click', (event) => {
      event.stopPropagation();
      setCardFlipped(true, { moveFocus: true });
    });

    flipToFrontBtn?.addEventListener('click', (event) => {
      event.stopPropagation();
      setCardFlipped(false, { moveFocus: true });
    });

    card.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return;
      // Let interactive buttons & links on the card receive normal clicks/taps
      if (event.target.closest('button, a')) return;

      const stageRect = stage.getBoundingClientRect();
      const pointerX = event.clientX - stageRect.left;
      const pointerY = event.clientY - stageRect.top;

      state.dragging = true;
      state.pointerId = event.pointerId;
      dragDistance = 0;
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
      dragDistance += Math.hypot(
        event.clientX - state.lastClientX,
        event.clientY - state.lastClientY
      );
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
      if (dragDistance > 8) {
        suppressClickUntil = performance.now() + 240;
      }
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
    const siteHeader = document.getElementById('site-header');
    const capsule = document.getElementById('nav-capsule');
    const indicator = document.getElementById('nav-indicator');
    const navLinks = [...document.querySelectorAll('.nav-link')];
    const sections = [...document.querySelectorAll('main > section[id]')];
    const validSectionIds = new Set(sections.map((s) => s.id));

    let isHeaderCompact = false;
    const syncHeaderCompact = () => {
      if (!siteHeader) return;
      const y = window.scrollY;
      // Hysteresis prevents rapid toggle jitter near the threshold
      const nextCompact = isHeaderCompact ? y > 24 : y > 48;
      if (nextCompact !== isHeaderCompact) {
        isHeaderCompact = nextCompact;
        siteHeader.classList.toggle('is-scrolled', isHeaderCompact);
      }
    };
    syncHeaderCompact();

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
        syncHeaderCompact();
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

    navigateToSection = scrollToSection;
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
    if (tabName !== 'proyek') {
      stopAllCardPreviews();
    }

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
        if (!reducedMotion) {
          const items = panel.querySelectorAll('.project-card-slot, .tech-tile');
          items.forEach((item, idx) => {
            item.classList.remove('is-stagger-item');
            item.style.setProperty('--stagger', `${Math.min(idx * 42, 320)}ms`);
            void item.offsetWidth;
            item.classList.add('is-stagger-item');
          });
        }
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
      tab.addEventListener('click', () => {
        uiSound.playTick();
        activateTab(tab.dataset.tab);
      });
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
     8. FULL-PAGE PROJECT DETAIL VIEW & FULLSCREEN LIGHTBOX
     ========================================================= */
  const detailView = document.getElementById('project-detail-view');
  const detailGrid = document.getElementById('detail-grid');
  const detailBackBtn = document.getElementById('detail-back-btn');
  const detailCrumb = document.getElementById('detail-crumb');
  const detailCategory = document.getElementById('detail-category');
  const detailTitle = document.getElementById('detail-title');
  const detailRole = document.getElementById('detail-role');
  const detailContext = document.getElementById('detail-context');
  const detailFlowBlock = document.getElementById('detail-flow-block');
  const detailFlowHeading = document.getElementById('detail-flow-heading');
  const detailFlow = document.getElementById('detail-flow');
  const detailFeaturesHeading = document.getElementById('detail-features-heading');
  const detailFeatures = document.getElementById('detail-features');
  const detailTech = document.getElementById('detail-tech');
  const detailActions = document.getElementById('detail-actions');
  const detailVisual = document.getElementById('detail-visual');
  const detailMainTrigger = document.getElementById('detail-main-trigger');
  const detailImage = document.getElementById('detail-image');
  const detailGallery = document.getElementById('detail-gallery');

  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxClose = document.getElementById('lightbox-close');

  let returnState = { scrollY: 0, tab: 'proyek', triggerEl: null };
  let detailRenderSeq = 0;
  let currentImages = [];
  let currentImageIndex = 0;

  const setActiveDetailImage = (index) => {
    if (!currentImages.length || !detailImage) return;
    currentImageIndex = (index + currentImages.length) % currentImages.length;
    const item = currentImages[currentImageIndex];
    detailImage.src = item.src;
    detailImage.alt = item.label;
    if (detailGallery) {
      detailGallery.querySelectorAll('.gallery-thumb').forEach((btn, idx) => {
        btn.classList.toggle('is-active', idx === currentImageIndex);
      });
    }
  };

  const renderLightboxImage = (index, { animate = false } = {}) => {
    if (!currentImages.length || !lightboxImg) return;
    currentImageIndex = (index + currentImages.length) % currentImages.length;
    const item = currentImages[currentImageIndex];
    const apply = () => {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.label;
      if (lightboxCaption) {
        lightboxCaption.textContent =
          currentImages.length > 1
            ? `${item.label} (${currentImageIndex + 1}/${currentImages.length})`
            : item.label;
      }
      const multi = currentImages.length > 1;
      if (lightboxPrev) lightboxPrev.hidden = !multi;
      if (lightboxNext) lightboxNext.hidden = !multi;
      lightboxImg.classList.remove('is-switching');
    };

    if (animate && !reducedMotion && lightbox?.open) {
      lightboxImg.classList.add('is-switching');
      window.setTimeout(apply, 110);
    } else {
      apply();
    }
  };

  const openLightbox = (index) => {
    if (!lightbox || !currentImages.length) return;
    renderLightboxImage(index, { animate: false });
    if (!lightbox.open) lightbox.showModal();
  };

  let activeDetailProjectId = null;

  const openProjectDetail = (key, { pushHash = true, triggerEl = null } = {}) => {
    const data = projectById[key];
    if (!data || !detailView) return;

    stopAllCardPreviews();
    activeDetailProjectId = key;

    const wasHidden = detailView.hidden;
    if (wasHidden) {
      returnState = {
        scrollY: window.scrollY,
        tab: activeTabName,
        triggerEl
      };
    }

    const sourceCardImg = document.querySelector(
      `.project-card[data-project-id="${key}"] .project-cover-img`
    );
    const hasLiveSourceCover = Boolean(
      wasHidden &&
        sourceCardImg &&
        sourceCardImg.complete &&
        sourceCardImg.naturalWidth > 0 &&
        sourceCardImg.getBoundingClientRect().width > 0
    );

    const populateDetailDom = () => {
      detailRenderSeq += 1;
      const seq = detailRenderSeq;
      currentImages = [];
      currentImageIndex = 0;

      if (detailCrumb) detailCrumb.textContent = data.title;
      if (detailCategory) detailCategory.textContent = data.category || '';
      if (detailTitle) detailTitle.textContent = data.detailTitle || data.title;

      if (detailRole) {
        if (data.role) {
          detailRole.textContent = data.role;
          detailRole.hidden = false;
        } else {
          detailRole.textContent = '';
          detailRole.hidden = true;
        }
      }

      if (detailContext) detailContext.textContent = data.context || data.cardSummary;

      if (detailFlowBlock && detailFlow) {
        if (data.flow) {
          if (detailFlowHeading) {
            detailFlowHeading.textContent = data.flowHeading || 'Alur Penggunaan';
          }
          detailFlow.textContent = data.flow;
          detailFlowBlock.hidden = false;
        } else {
          detailFlowBlock.hidden = true;
        }
      }

      if (detailFeaturesHeading) {
        detailFeaturesHeading.textContent = data.featuresHeading || 'Fitur Utama';
      }

      if (detailFeatures) {
        detailFeatures.innerHTML = (data.features || [])
          .map((item) => `<li>${item}</li>`)
          .join('');
      }

      if (detailTech) {
        detailTech.innerHTML = (data.tech || [])
          .map((item) => `<span class="detail-tech-chip">${item}</span>`)
          .join('');
      }

      if (detailActions) {
        const validActions = Array.isArray(data.actions)
          ? data.actions.filter((act) => act && isValidExternalUrl(act.href))
          : [];
        const hasExternal = validActions.length > 0;
        const parts = [];

        if (hasExternal) {
          const primaryAct = validActions.find((a) => a.primary);
          const secondaryActs = validActions.filter((a) => !a.primary);

          if (primaryAct) {
            parts.push(
              `<a class="btn btn-primary" href="${primaryAct.href.trim()}" target="_blank" rel="noopener noreferrer">${primaryAct.label}</a>`
            );
          }
          parts.push(
            `<button type="button" class="btn btn-secondary" data-discuss-project="${data.id}">Bahas proyek ini</button>`
          );
          secondaryActs.forEach((act) => {
            parts.push(
              `<a class="btn btn-ghost" href="${act.href.trim()}" target="_blank" rel="noopener noreferrer">${act.label}</a>`
            );
          });
        } else {
          parts.push(
            `<button type="button" class="btn btn-primary" data-discuss-project="${data.id}">Bahas proyek ini</button>`
          );
        }

        detailActions.innerHTML = parts.join('');
        detailActions.hidden = false;
      }

      // Mount BMC QualityHub document search simulation only on BMC QualityHub
      mountBmcSimulation(key === 'bmc-qualityhub');

      if (detailGallery) {
        detailGallery.innerHTML = '';
        detailGallery.hidden = true;
      }

      if (hasLiveSourceCover && detailImage && detailVisual) {
        // Seed immediately from card cover so View Transition can morph smoothly without waiting
        detailImage.src = sourceCardImg.src;
        detailImage.alt =
          (data.staticImages && data.staticImages[0]?.label) ||
          `Tampilan aplikasi ${data.title}`;
        detailVisual.hidden = false;
        if (detailGrid) detailGrid.classList.remove('is-text-only');
      } else {
        if (detailVisual) detailVisual.hidden = true;
        if (detailGrid) detailGrid.classList.add('is-text-only');
        if (detailImage) {
          detailImage.removeAttribute('src');
          detailImage.alt = '';
        }
      }

      detailView.hidden = false;
      detailView.scrollTop = 0;
      document.body.classList.add('detail-open');

      if (pushHash) {
        history.pushState({ project: key }, '', `#proyek/${key}`);
      }

      // Resolve static or drop-in folder screenshots asynchronously with race-condition guard
      resolveProjectMedia(data).then((images) => {
        if (seq !== detailRenderSeq || detailView.hidden) return;
        currentImages = images;
        if (!images.length) {
          if (detailVisual) detailVisual.hidden = true;
          if (detailGrid) detailGrid.classList.add('is-text-only');
          return;
        }

        if (detailVisual) detailVisual.hidden = false;
        if (detailGrid) detailGrid.classList.remove('is-text-only');
        setActiveDetailImage(0);

        if (detailGallery) {
          if (images.length > 1) {
            detailGallery.innerHTML = '';
            images.forEach((item, idx) => {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = `gallery-thumb${idx === 0 ? ' is-active' : ''}`;
              btn.setAttribute('aria-label', `Lihat ${item.label}`);
              const thumbImg = document.createElement('img');
              thumbImg.src = item.src;
              thumbImg.alt = item.label;
              btn.appendChild(thumbImg);
              btn.addEventListener('click', () => {
                setActiveDetailImage(idx);
                openLightbox(idx);
              });
              detailGallery.appendChild(btn);
            });
            detailGallery.hidden = false;
          } else {
            detailGallery.hidden = true;
          }
        }
      });
    };

    if (document.startViewTransition && !reducedMotion && hasLiveSourceCover && detailImage) {
      sourceCardImg.style.viewTransitionName = 'project-hero-morph';
      const vt = document.startViewTransition(() => {
        sourceCardImg.style.viewTransitionName = '';
        populateDetailDom();
        detailImage.style.viewTransitionName = 'project-hero-morph';
      });
      vt.finished.finally(() => {
        sourceCardImg.style.viewTransitionName = '';
        detailImage.style.viewTransitionName = '';
        detailBackBtn?.focus({ preventScroll: true });
      });
    } else {
      populateDetailDom();
      detailBackBtn?.focus({ preventScroll: true });
    }
  };

  const closeProjectDetail = ({
    updateHash = true,
    restoreScroll = true,
    restoreFocus = true
  } = {}) => {
    if (!detailView || detailView.hidden) return;
    if (lightbox?.open) lightbox.close();

    const targetCardImg = activeDetailProjectId
      ? document.querySelector(
          `.project-card[data-project-id="${activeDetailProjectId}"] .project-cover-img`
        )
      : null;
    const canMorphBack = Boolean(
      document.startViewTransition &&
        !reducedMotion &&
        detailImage &&
        detailVisual &&
        !detailVisual.hidden &&
        targetCardImg
    );

    const applyCloseDom = () => {
      detailRenderSeq += 1;
      detailView.hidden = true;
      document.body.classList.remove('detail-open');
      mountBmcSimulation(false);

      if (updateHash && window.location.hash.startsWith('#proyek/')) {
        history.replaceState(null, '', '#portofolio');
      }

      if (restoreScroll) {
        activateTab(returnState.tab || 'proyek');
        window.scrollTo({ top: returnState.scrollY || 0, behavior: 'auto' });
      }
    };

    const restoreFocusTarget = () => {
      if (
        restoreFocus &&
        returnState.triggerEl &&
        typeof returnState.triggerEl.focus === 'function'
      ) {
        returnState.triggerEl.focus({ preventScroll: true });
      }
    };

    if (canMorphBack) {
      detailImage.style.viewTransitionName = 'project-hero-morph';
      const vt = document.startViewTransition(() => {
        detailImage.style.viewTransitionName = '';
        applyCloseDom();
        targetCardImg.style.viewTransitionName = 'project-hero-morph';
      });
      vt.finished.finally(() => {
        detailImage.style.viewTransitionName = '';
        targetCardImg.style.viewTransitionName = '';
        restoreFocusTarget();
      });
    } else {
      applyCloseDom();
      restoreFocusTarget();
    }
  };

  /* =========================================================
     8B. BMC QUALITYHUB DOCUMENT SEARCH SIMULATION (LOCAL DATA)
     ========================================================= */
  const initBmcSearchSimulation = () => {
    const block = document.getElementById('bmc-sim-block');
    const searchInput = document.getElementById('bmc-sim-search');
    const countEl = document.getElementById('bmc-sim-count');
    const listEl = document.getElementById('bmc-sim-list');
    const emptyEl = document.getElementById('bmc-sim-empty');
    const clearBtn = document.getElementById('bmc-sim-clear');
    const previewEl = document.getElementById('bmc-sim-preview');
    const backBtn = document.getElementById('bmc-sim-back');
    const previewName = document.getElementById('bmc-sim-preview-name');
    const previewCat = document.getElementById('bmc-sim-preview-cat');
    const previewSummary = document.getElementById('bmc-sim-preview-summary');

    if (!block || !searchInput || !listEl) return;

    const BMC_SAMPLE_DOCS = [
      {
        id: 'inspeksi-harian',
        name: 'Laporan Inspeksi Harian',
        category: 'Inspeksi',
        summary:
          'Catatan pemeriksaan kualitas harian pada lini produksi beserta status tindak lanjut.'
      },
      {
        id: 'checklist-akhir',
        name: 'Checklist Inspeksi Akhir',
        category: 'Inspeksi',
        summary:
          'Daftar periksa tahap akhir untuk memastikan kelengkapan komponen dan standar mutu sebelum pengiriman.'
      },
      {
        id: 'panduan-arsip',
        name: 'Panduan Pengarsipan Dokumen',
        category: 'Panduan',
        summary:
          'Acuan penamaan berkas, klasifikasi kategori, dan alur penyimpanan dokumen digital perusahaan.'
      },
      {
        id: 'form-penerimaan',
        name: 'Formulir Penerimaan Barang',
        category: 'Formulir',
        summary:
          'Lembar pencatatan barang masuk dari pemasok lengkap dengan jumlah, kondisi fisik, dan tanggal terima.'
      },
      {
        id: 'rekap-bulanan',
        name: 'Rekap Pemeriksaan Bulanan',
        category: 'Rekap',
        summary:
          'Ringkasan hasil inspeksi selama satu bulan sebagai bahan evaluasi tim mutu dan manajemen.'
      }
    ];

    let selectedDocId = null;

    const getFilteredDocs = (rawQuery) => {
      const q = rawQuery.trim().toLowerCase();
      if (!q) return BMC_SAMPLE_DOCS;
      return BMC_SAMPLE_DOCS.filter(
        (doc) =>
          doc.name.toLowerCase().includes(q) ||
          doc.category.toLowerCase().includes(q)
      );
    };

    const renderSimulation = () => {
      const filtered = getFilteredDocs(searchInput.value);

      if (countEl) {
        countEl.textContent = `Menampilkan ${filtered.length} dari ${BMC_SAMPLE_DOCS.length} dokumen`;
      }

      // Close stale summary if previously selected document was filtered out
      if (selectedDocId && !filtered.some((doc) => doc.id === selectedDocId)) {
        selectedDocId = null;
      }

      if (selectedDocId) {
        const doc = filtered.find((d) => d.id === selectedDocId);
        if (doc && previewEl) {
          if (previewName) previewName.textContent = doc.name;
          if (previewCat) previewCat.textContent = doc.category;
          if (previewSummary) previewSummary.textContent = doc.summary;
          previewEl.hidden = false;
          listEl.hidden = true;
          if (emptyEl) emptyEl.hidden = true;
          return;
        }
      }

      if (previewEl) previewEl.hidden = true;

      if (!filtered.length) {
        listEl.innerHTML = '';
        listEl.hidden = true;
        if (emptyEl) emptyEl.hidden = false;
        return;
      }

      if (emptyEl) emptyEl.hidden = true;
      listEl.hidden = false;
      listEl.innerHTML = '';

      filtered.forEach((doc) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bmc-sim-item-btn';
        btn.innerHTML =
          `<span class="bmc-sim-name">${doc.name}</span>` +
          `<span class="bmc-sim-cat">${doc.category}</span>`;
        btn.addEventListener('click', () => {
          selectedDocId = doc.id;
          renderSimulation();
          backBtn?.focus({ preventScroll: true });
        });
        li.appendChild(btn);
        listEl.appendChild(li);
      });
    };

    searchInput.addEventListener('input', renderSimulation);

    backBtn?.addEventListener('click', () => {
      selectedDocId = null;
      renderSimulation();
      searchInput.focus({ preventScroll: true });
    });

    clearBtn?.addEventListener('click', () => {
      searchInput.value = '';
      selectedDocId = null;
      renderSimulation();
      searchInput.focus({ preventScroll: true });
    });

    mountBmcSimulation = (active) => {
      searchInput.value = '';
      selectedDocId = null;
      if (active) {
        block.hidden = false;
        renderSimulation();
      } else {
        block.hidden = true;
        if (previewEl) previewEl.hidden = true;
        if (emptyEl) emptyEl.hidden = true;
        listEl.innerHTML = '';
      }
    };
  };

  const initProjectDetail = () => {
    document.addEventListener('click', (event) => {
      const discussBtn = event.target.closest('[data-discuss-project]');
      if (discussBtn) {
        const project = projectById[discussBtn.dataset.discussProject];
        if (!project) return;
        // Close detail without jumping back to Portfolio, then navigate to Contact
        closeProjectDetail({
          updateHash: false,
          restoreScroll: false,
          restoreFocus: false
        });
        prepareProjectContactDraft(project);
        navigateToSection('kontak', { smooth: true, updateHash: true });
        document.getElementById('contact-message')?.focus({ preventScroll: true });
        return;
      }

      const btn = event.target.closest('[data-open-project]');
      if (!btn) return;
      const key = btn.dataset.openProject;
      if (projectById[key]) {
        openProjectDetail(key, { pushHash: true, triggerEl: btn });
      }
    });

    detailMainTrigger?.addEventListener('click', () => openLightbox(currentImageIndex));
    lightboxPrev?.addEventListener('click', () => renderLightboxImage(currentImageIndex - 1));
    lightboxNext?.addEventListener('click', () => renderLightboxImage(currentImageIndex + 1));
    lightboxClose?.addEventListener('click', () => lightbox?.close());
    lightbox?.addEventListener('click', (event) => {
      if (event.target === lightbox) lightbox.close();
    });

    detailBackBtn?.addEventListener('click', () => {
      if (window.location.hash.startsWith('#proyek/') && window.history.length > 1) {
        history.back();
      } else {
        closeProjectDetail({ updateHash: true });
      }
    });

    document.addEventListener('keydown', (event) => {
      if (lightbox?.open) {
        if (event.key === 'ArrowLeft') renderLightboxImage(currentImageIndex - 1);
        if (event.key === 'ArrowRight') renderLightboxImage(currentImageIndex + 1);
        return;
      }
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
        const goingToCatalog = !hash || hash === '#portofolio';
        closeProjectDetail({
          updateHash: false,
          restoreScroll: goingToCatalog,
          restoreFocus: goingToCatalog
        });
      }
    });

    if (window.location.hash.startsWith('#proyek/')) {
      const key = window.location.hash.replace('#proyek/', '');
      if (projectById[key]) {
        openProjectDetail(key, { pushHash: false });
      }
    }
  };

  /* =========================================================
     9. CONTACT FORM (WHATSAPP EMAIL-OPTIONAL + EMAIL PATH)
     ========================================================= */
  const initContactForm = () => {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    const emailBtn = document.getElementById('send-email-btn');
    const messageEl = document.getElementById('contact-message');
    if (!form) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let lastAutoDraft = null;
    let userEditedMessage = false;

    messageEl?.addEventListener('input', () => {
      const val = messageEl.value;
      if (!val.trim()) {
        userEditedMessage = false;
        lastAutoDraft = null;
      } else if (val !== lastAutoDraft) {
        userEditedMessage = true;
      }
    });

    prepareProjectContactDraft = (project) => {
      if (!messageEl || !project) return;
      const draft = `Halo Dwi, saya tertarik dengan ${project.title} dan ingin berdiskusi lebih lanjut.`;
      const currentVal = messageEl.value;
      const canAutofill =
        !currentVal.trim() || (!userEditedMessage && currentVal === lastAutoDraft);

      if (canAutofill) {
        messageEl.value = draft;
        lastAutoDraft = draft;
        userEditedMessage = false;
        if (feedback) {
          feedback.classList.remove('is-error');
          feedback.textContent = `Draf pesan untuk ${project.title} siap — Anda bisa mengeditnya lalu pilih WhatsApp atau Email.`;
        }
      } else if (feedback) {
        feedback.classList.remove('is-error');
        feedback.textContent = 'Pesan yang sudah Anda tulis tetap dipertahankan.';
      }
    };

    const validateForm = ({ requireEmail = false } = {}) => {
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim();
      const message = form.elements.message.value.trim();

      if (!name || !message) {
        if (feedback) {
          feedback.textContent = 'Mohon lengkapi nama dan pesan terlebih dahulu.';
          feedback.classList.add('is-error');
        }
        return null;
      }

      if (requireEmail && !email) {
        if (feedback) {
          feedback.textContent = 'Mohon isi alamat email Anda untuk mengirim lewat Email.';
          feedback.classList.add('is-error');
        }
        return null;
      }

      if (email && !emailRegex.test(email)) {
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
      const values = validateForm({ requireEmail: false });
      if (!values) return;
      const intro = values.email
        ? `Halo Dwi, saya ${values.name} (${values.email}).`
        : `Halo Dwi, saya ${values.name}.`;
      const text = `${intro}\n\n${values.message}`;
      const url = `https://wa.me/6281283332378?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      if (feedback) {
        feedback.textContent = 'Membuka draf WhatsApp dengan pesan Anda...';
      }
    });

    emailBtn?.addEventListener('click', () => {
      const values = validateForm({ requireEmail: true });
      if (!values) return;
      const subject = `Pesan Portofolio dari ${values.name}`;
      const body = `Halo Dwi,\n\nNama: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;
      window.location.href = `mailto:raffikuldwi@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (feedback) {
        feedback.textContent = 'Membuka draf aplikasi email Anda...';
      }
    });
  };

  /* =========================================================
     3C. ABOUT PORTRAIT: VOLUMETRIC ROLLING SMOKE AURA & POINTER FLOW
     ========================================================= */
  const initAboutPortraitAura = () => {
    const stage = document.getElementById('about-portrait-stage');
    const waveEl = document.getElementById('portrait-hover-wave');
    const smokeCanvas = document.getElementById('portrait-smoke-canvas');
    if (!stage) return;

    let inViewport = false;
    let hasIgnited = false;
    let leftBoost = 0;
    let rightBoost = 0;
    let targetLeftBoost = 0;
    let targetRightBoost = 0;

    // --- Volumetric Cold Smoke Engine on #portrait-smoke-canvas ---
    const ctx = smokeCanvas ? smokeCanvas.getContext('2d') : null;
    const frameEl = stage.querySelector('.portrait-frame');
    let sw = 0;
    let sh = 0;
    let frameBox = { left: 100, right: 400, top: 80, bottom: 440, width: 300, height: 360 };
    let plumes = [];
    let embers = [];
    let smokeRaf = 0;
    let smokeRunning = false;
    let smokeTime = 0;

    const isMobile = () => window.innerWidth <= 760;

    const smoothstep01 = (edge0, edge1, value) => {
      if (edge1 === edge0) return value < edge0 ? 0 : 1;
      const t = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };

    const getCanvasSafeFade = (x, y, margin) => {
      const safeMargin = Math.max(18, margin);
      const fadeLeft = smoothstep01(4, safeMargin, x);
      const fadeRight = smoothstep01(4, safeMargin, sw - x);
      const fadeTop = smoothstep01(4, safeMargin, y);
      const fadeBottom = smoothstep01(4, safeMargin, sh - y);
      return fadeLeft * fadeRight * fadeTop * fadeBottom;
    };

    const createPlume = (side, index, preseed = false) => {
      // side: -1 (left edge) or +1 (right edge)
      const mobile = isMobile();
      const frameLeft = frameBox.left;
      const frameRight = frameBox.right;
      const frameBottom = frameBox.bottom;
      const frameH = Math.max(200, frameBox.height);
      const availPadX = Math.max(36, side < 0 ? frameLeft : sw - frameRight);

      const isThickBillow = index % 3 === 0;
      const isThinTendril = index % 3 === 2;
      const baseX =
        side < 0
          ? frameLeft + (isThickBillow ? 8 : -2) - Math.random() * (mobile ? 10 : 18)
          : frameRight + (isThickBillow ? -8 : 2) + Math.random() * (mobile ? 10 : 18);
      const startY = frameBottom - Math.random() * (frameH * 0.28);
      const maxLife = (isThickBillow ? 195 : isThinTendril ? 150 : 175) + Math.floor(Math.random() * 65);
      const life = preseed ? Math.floor(Math.random() * maxLife) : 0;

      // Varied horizontal reach per tendril so curls dissolve at organically different distances
      const minReach = mobile ? 20 : 32;
      const maxReach = Math.max(minReach + 10, Math.min(availPadX - 24, mobile ? 50 : 94));
      const reachFactor = isThinTendril
        ? 0.55 + Math.random() * 0.45
        : isThickBillow
        ? 0.36 + Math.random() * 0.36
        : 0.44 + Math.random() * 0.44;
      const fadeReachX = minReach + (maxReach - minReach) * reachFactor;

      return {
        side,
        isThickBillow,
        isThinTendril,
        originX: baseX,
        originY: startY,
        frameH,
        riseSpeed: (isThinTendril ? 1.2 : isThickBillow ? 0.78 : 0.98) + Math.random() * 0.34,
        curlFreq: 0.02 + Math.random() * 0.018,
        curlAmp: (isThickBillow ? 11 : isThinTendril ? 15 : 10) + Math.random() * 7,
        curlPhase: Math.random() * Math.PI * 2,
        outwardDrift: side * ((isThickBillow ? 0.12 : 0.18) + Math.random() * 0.15),
        fadeReachX,
        fadeStartRatio: 0.38 + Math.random() * 0.18,
        baseRadius: (isThickBillow ? 25 : isThinTendril ? 12 : 18) * (mobile ? 0.78 : 1),
        rot: (Math.random() - 0.5) * 0.7,
        vRot: side * (0.004 + Math.random() * 0.008),
        life,
        maxLife
      };
    };

    const createEmber = (preseed = false) => {
      const mobile = isMobile();
      const side = Math.random() < 0.5 ? -1 : 1;
      const spreadX = mobile ? 20 : 42;
      const x =
        side < 0
          ? frameBox.left - Math.random() * spreadX
          : frameBox.right + Math.random() * spreadX;
      const maxLife = 95 + Math.floor(Math.random() * 65);
      return {
        side,
        x,
        y: preseed
          ? frameBox.top + Math.random() * (frameBox.height * 0.92)
          : frameBox.bottom - 12 - Math.random() * 64,
        vx: side * (0.07 + Math.random() * 0.14),
        vy: -(0.72 + Math.random() * 0.82),
        size: 1.2 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        life: preseed ? Math.floor(Math.random() * maxLife) : 0,
        maxLife
      };
    };

    const initSmokePools = () => {
      if (!ctx || sw <= 0 || sh <= 0) return;
      const mobile = isMobile();
      const perSide = mobile ? 6 : 9;
      plumes = [];
      for (let i = 0; i < perSide; i += 1) {
        plumes.push(createPlume(-1, i, true));
        plumes.push(createPlume(1, i, true));
      }
      const emberCount = mobile ? 5 : 12;
      embers = Array.from({ length: emberCount }, () => createEmber(true));
    };

    const drawSmokeFrame = (advance = true) => {
      if (!ctx || sw <= 0 || sh <= 0) return;
      const curTheme = document.documentElement.dataset.theme;
      const isLight = curTheme === 'light';
      const isCrimson = curTheme === 'crimson';
      const mobile = isMobile();

      if (advance) {
        smokeTime += 0.016;
        leftBoost += (targetLeftBoost - leftBoost) * 0.08;
        rightBoost += (targetRightBoost - rightBoost) * 0.08;
      }

      ctx.clearRect(0, 0, sw, sh);

      // 1. Asymmetric, staggered base vapor pools near lower corners & broken bottom mist
      // Every puff radius finishes well before canvas edges so no flat bottom or side cutoff forms
      const fb = frameBox;
      const s = mobile ? 0.72 : 1;
      const avgBoost = (leftBoost + rightBoost) * 0.5;
      const driftA = Math.sin(smokeTime * 0.65) * 4 * s;
      const driftB = Math.cos(smokeTime * 0.52 + 1.1) * 3.5 * s;
      const pools = [
        // Dense lower-left corner anchor
        {
          x: fb.left + 12 * s + driftA * 0.6,
          y: fb.bottom - 16 * s,
          rx: 58 * s,
          ry: 46 * s,
          strength: 1.0,
          boost: leftBoost
        },
        // Dense lower-right corner anchor (slightly higher & wider for organic asymmetry)
        {
          x: fb.right - 10 * s - driftB * 0.6,
          y: fb.bottom - 20 * s,
          rx: 62 * s,
          ry: 42 * s,
          strength: 0.96,
          boost: rightBoost
        },
        // Mid-left trailing mist tongue (reaches slightly lower than center)
        {
          x: fb.left + fb.width * 0.27 + driftB * 0.8,
          y: fb.bottom - 6 * s,
          rx: 46 * s,
          ry: 32 * s,
          strength: 0.72,
          boost: leftBoost * 0.7
        },
        // Center-right recessed mist (higher than left tongue so bottom never forms a straight line)
        {
          x: fb.left + fb.width * 0.68 - driftA * 0.7,
          y: fb.bottom - 18 * s,
          rx: 50 * s,
          ry: 28 * s,
          strength: 0.68,
          boost: rightBoost * 0.7
        },
        // Soft low wisp near center-left
        {
          x: fb.left + fb.width * 0.46 + driftA * 0.9,
          y: fb.bottom - 2 * s,
          rx: 36 * s,
          ry: 24 * s,
          strength: 0.52,
          boost: avgBoost * 0.6
        }
      ];

      for (const pool of pools) {
        const safeFade = getCanvasSafeFade(pool.x, pool.y, Math.max(pool.rx, pool.ry) * 0.95);
        if (safeFade <= 0.01) continue;
        const scaleY = pool.ry / pool.rx;
        ctx.save();
        ctx.translate(pool.x, pool.y);
        ctx.scale(1, scaleY);
        const g = ctx.createRadialGradient(0, 0, 3, 0, 0, pool.rx);
        if (isLight) {
          const a0 = (0.31 + pool.boost * 0.13) * pool.strength * safeFade;
          g.addColorStop(0, `rgba(92, 114, 138, ${a0.toFixed(3)})`);
          g.addColorStop(0.52, `rgba(130, 154, 178, ${(a0 * 0.48).toFixed(3)})`);
          g.addColorStop(0.84, `rgba(148, 170, 192, ${(a0 * 0.12).toFixed(3)})`);
          g.addColorStop(1, 'rgba(148, 170, 192, 0)');
        } else if (isCrimson) {
          const a0 = (0.68 + pool.boost * 0.16) * pool.strength * safeFade;
          g.addColorStop(0, `rgba(42, 6, 12, ${a0.toFixed(3)})`);
          g.addColorStop(0.46, `rgba(185, 28, 28, ${(a0 * 0.44).toFixed(3)})`);
          g.addColorStop(0.8, `rgba(127, 29, 29, ${(a0 * 0.14).toFixed(3)})`);
          g.addColorStop(1, 'rgba(24, 4, 8, 0)');
        } else {
          const a0 = (0.64 + pool.boost * 0.16) * pool.strength * safeFade;
          g.addColorStop(0, `rgba(14, 34, 68, ${a0.toFixed(3)})`);
          g.addColorStop(0.46, `rgba(42, 102, 210, ${(a0 * 0.42).toFixed(3)})`);
          g.addColorStop(0.8, `rgba(20, 56, 128, ${(a0 * 0.12).toFixed(3)})`);
          g.addColorStop(1, 'rgba(10, 22, 46, 0)');
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, pool.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Asymmetric rolling cold-smoke plumes & tapered upper tendrils on both sides
      for (let i = 0; i < plumes.length; i += 1) {
        const p = plumes[i];
        const sideBoost = p.side < 0 ? leftBoost : rightBoost;
        if (advance) {
          p.life += 1 + sideBoost * 0.35;
          if (p.life >= p.maxLife) {
            plumes[i] = createPlume(p.side, i, false);
            continue;
          }
        }

        const t = p.life / p.maxLife;
        // Fade in smoothly from bottom pool, stay vivid along mid-sides, dissolve near top
        const alphaEnv =
          t < 0.16
            ? t / 0.16
            : t > 0.66
            ? Math.max(0, 1 - (t - 0.66) / 0.34)
            : 1;

        const riseDist = p.life * p.riseSpeed;
        const y = p.originY - riseDist;
        const curl = Math.sin(p.life * p.curlFreq + p.curlPhase) * p.curlAmp * (0.45 + t * 0.72);
        const x = p.originX + curl + p.outwardDrift * p.life * 0.3;

        // Billow expands near shoulders then tapers into a slender upper wisp
        let rx = p.baseRadius * (t < 0.45 ? 0.78 + t * 0.72 : Math.max(0.28, 1.1 - (t - 0.45) * 1.18));
        const ry = p.baseRadius * (p.isThinTendril ? 1.82 + t * 0.72 : 1.32 + t * 0.56);
        const rot = p.rot + p.vRot * p.life + Math.cos(p.life * p.curlFreq + p.curlPhase) * 0.22;

        // Spatial distance fade: each plume dissolves at its own unique distance before canvas bounds
        const outwardDist = p.side < 0 ? fb.left - x : x - fb.right;
        const availPadX = p.side < 0 ? fb.left : sw - fb.right;
        const hardReachCap = Math.max(24, availPadX - Math.max(rx, ry * 0.65) - 14);
        const reachLimit = Math.min(hardReachCap, p.fadeReachX * (1 + sideBoost * 0.2));
        const radialFadeX =
          outwardDist <= 0
            ? 1
            : 1 - smoothstep01(reachLimit * p.fadeStartRatio, reachLimit, outwardDist);

        // Secondary canvas border guard so neither smoke fill nor rim stroke ever clips against edges
        const safeFade = getCanvasSafeFade(x, y, Math.max(rx, ry) + 12);
        const finalAlpha = alphaEnv * radialFadeX * safeFade;
        if (finalAlpha <= 0.008) continue;

        // Taper tendril width gently as it dissolves outward
        rx *= 0.68 + 0.32 * radialFadeX;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);

        // Dark/mist volumetric smoke body (distinct silhouette even in still frame)
        const bodyGrad = ctx.createRadialGradient(0, 0, rx * 0.12, 0, 0, Math.max(rx, ry));
        if (isLight) {
          const coreA = (0.34 + sideBoost * 0.14) * finalAlpha;
          bodyGrad.addColorStop(0, `rgba(98, 120, 144, ${coreA.toFixed(3)})`);
          bodyGrad.addColorStop(0.52, `rgba(148, 170, 192, ${(coreA * 0.58).toFixed(3)})`);
          bodyGrad.addColorStop(0.84, `rgba(176, 194, 212, ${(coreA * 0.16).toFixed(3)})`);
          bodyGrad.addColorStop(1, 'rgba(180, 198, 214, 0)');
        } else if (isCrimson) {
          const coreA = (0.64 + sideBoost * 0.18) * finalAlpha;
          bodyGrad.addColorStop(0, `rgba(34, 5, 10, ${coreA.toFixed(3)})`);
          bodyGrad.addColorStop(0.48, `rgba(165, 24, 32, ${(coreA * 0.62).toFixed(3)})`);
          bodyGrad.addColorStop(0.82, `rgba(110, 18, 26, ${(coreA * 0.18).toFixed(3)})`);
          bodyGrad.addColorStop(1, 'rgba(28, 4, 8, 0)');
        } else {
          const coreA = (0.62 + sideBoost * 0.18) * finalAlpha;
          bodyGrad.addColorStop(0, `rgba(9, 20, 42, ${coreA.toFixed(3)})`);
          bodyGrad.addColorStop(0.48, `rgba(28, 72, 152, ${(coreA * 0.6).toFixed(3)})`);
          bodyGrad.addColorStop(0.82, `rgba(18, 48, 108, ${(coreA * 0.16).toFixed(3)})`);
          bodyGrad.addColorStop(1, 'rgba(16, 44, 96, 0)');
        }

        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();

        // Crisp rim-lit crescent edge along the outer curl so smoke folds read sharply
        const rimAlpha = (isLight ? 0.54 : 0.46) * finalAlpha * (1 + sideBoost * 0.5);
        ctx.strokeStyle = isLight
          ? `rgba(255, 250, 240, ${Math.min(0.85, rimAlpha).toFixed(3)})`
          : isCrimson
          ? `rgba(252, 165, 165, ${Math.min(0.84, rimAlpha).toFixed(3)})`
          : `rgba(156, 218, 255, ${Math.min(0.82, rimAlpha).toFixed(3)})`;
        ctx.lineWidth = p.isThinTendril ? 1.1 : 1.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        const startAng = p.side < 0 ? Math.PI * 0.68 : -Math.PI * 0.32;
        const endAng = p.side < 0 ? Math.PI * 1.38 : Math.PI * 0.38;
        ctx.ellipse(p.side * rx * 0.16, -ry * 0.08, rx * 0.78, ry * 0.78, 0, startAng, endAng);
        ctx.stroke();

        ctx.restore();
      }

      // 3. Updraft embers carried in the smoke current
      for (let i = 0; i < embers.length; i += 1) {
        const e = embers[i];
        const sideBoost = e.side < 0 ? leftBoost : rightBoost;
        if (advance) {
          e.life += 1;
          e.phase += 0.06;
          e.x += e.vx + Math.sin(e.phase) * 0.25;
          e.y += e.vy * (1 + sideBoost * 0.35);
          if (e.life >= e.maxLife || e.y < 14) {
            embers[i] = createEmber(false);
            continue;
          }
        }
        const progress = e.life / e.maxLife;
        const safeFade = getCanvasSafeFade(e.x, e.y, 24);
        const a =
          (progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8) *
          (0.65 + sideBoost * 0.3) *
          safeFade;
        if (a <= 0.01) continue;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, a));
        ctx.fillStyle = isLight ? '#fff8eb' : '#d8f0ff';
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const resizeSmoke = () => {
      if (!smokeCanvas || !ctx) return;
      const cRect = smokeCanvas.getBoundingClientRect();
      if (cRect.width <= 0 || cRect.height <= 0) return;
      const fRect = frameEl ? frameEl.getBoundingClientRect() : stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sw = cRect.width;
      sh = cRect.height;
      frameBox = {
        left: fRect.left - cRect.left,
        right: fRect.right - cRect.left,
        top: fRect.top - cRect.top,
        bottom: fRect.bottom - cRect.top,
        width: fRect.width,
        height: fRect.height
      };
      smokeCanvas.width = Math.floor(sw * dpr);
      smokeCanvas.height = Math.floor(sh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initSmokePools();
      drawSmokeFrame(false);
    };

    const smokeLoop = () => {
      if (!smokeRunning) return;
      if (!isThemeTransitioning) drawSmokeFrame(true);
      smokeRaf = requestAnimationFrame(smokeLoop);
    };

    const syncPauseState = () => {
      const shouldPause = document.hidden || !inViewport;
      stage.classList.toggle('is-paused', shouldPause);
      if (shouldPause || reducedMotion) {
        smokeRunning = false;
        if (smokeRaf) cancelAnimationFrame(smokeRaf);
        smokeRaf = 0;
        if (reducedMotion && inViewport) drawSmokeFrame(false);
      } else if (!smokeRunning && ctx) {
        if (sw <= 0) resizeSmoke();
        smokeRunning = true;
        smokeRaf = requestAnimationFrame(smokeLoop);
      }
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inViewport = entry.isIntersecting;
          syncPauseState();

          if (inViewport && !hasIgnited && !reducedMotion) {
            hasIgnited = true;
            stage.classList.add('is-igniting');
            window.setTimeout(() => stage.classList.remove('is-igniting'), 1050);
          }
        });
      },
      { threshold: 0.14 }
    );
    obs.observe(stage);

    window.addEventListener('resize', resizeSmoke, { passive: true });
    document.addEventListener('visibilitychange', syncPauseState);
    requestAnimationFrame(() => {
      resizeSmoke();
      syncPauseState();
    });

    // Pointer-responsive rim flow + side smoke boost + 300ms dwell wave (desktop fine pointer only)
    if (!supportsFineHover || reducedMotion) return;

    let targetX = 0.5;
    let targetY = 0.5;
    let curX = 0.5;
    let curY = 0.5;
    let hovering = false;
    let rafId = 0;
    let dwellTimer = 0;
    let waveFiredThisEntry = false;

    const triggerDwellWave = () => {
      if (!waveEl || waveFiredThisEntry || !hovering) return;
      waveFiredThisEntry = true;
      const cornerX = targetX < 0.5 ? '0%' : '100%';
      const cornerY = targetY < 0.5 ? '0%' : '100%';
      waveEl.style.setProperty('--wave-x', cornerX);
      waveEl.style.setProperty('--wave-y', cornerY);
      waveEl.classList.remove('is-pulsing');
      void waveEl.offsetWidth;
      waveEl.classList.add('is-pulsing');
    };

    const tick = () => {
      rafId = 0;
      const goalX = hovering ? targetX : 0.5;
      const goalY = hovering ? targetY : 0.5;

      curX += (goalX - curX) * 0.14;
      curY += (goalY - curY) * 0.14;

      stage.style.setProperty('--pa-mx', `${(curX * 100).toFixed(1)}%`);
      stage.style.setProperty('--pa-my', `${(curY * 100).toFixed(1)}%`);

      const shiftX = hovering ? (curX - 0.5) * 6.5 : 0;
      const shiftY = hovering ? (curY - 0.5) * 6.5 : 0;
      stage.style.setProperty('--pa-shift-x', `${shiftX.toFixed(2)}px`);
      stage.style.setProperty('--pa-shift-y', `${shiftY.toFixed(2)}px`);

      const dist = Math.hypot(goalX - curX, goalY - curY);
      if (hovering || dist > 0.004) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const ensureLoop = () => {
      if (!rafId && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const updateSideBoost = (normX) => {
      targetLeftBoost = Math.max(0, 1 - normX * 1.5);
      targetRightBoost = Math.max(0, (normX - 0.33) * 1.5);
    };

    stage.addEventListener('pointerenter', (event) => {
      const rect = stage.getBoundingClientRect();
      targetX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      targetY = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      hovering = true;
      waveFiredThisEntry = false;
      updateSideBoost(targetX);
      stage.style.setProperty('--pa-pointer-alpha', '1');
      ensureLoop();

      window.clearTimeout(dwellTimer);
      dwellTimer = window.setTimeout(triggerDwellWave, 300);
    });

    stage.addEventListener(
      'pointermove',
      (event) => {
        if (!hovering) return;
        const rect = stage.getBoundingClientRect();
        targetX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        targetY = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
        updateSideBoost(targetX);
        ensureLoop();
      },
      { passive: true }
    );

    stage.addEventListener('pointerleave', () => {
      hovering = false;
      targetLeftBoost = 0;
      targetRightBoost = 0;
      window.clearTimeout(dwellTimer);
      dwellTimer = 0;
      stage.style.setProperty('--pa-pointer-alpha', '0');
      ensureLoop();
    });
  };

  /* =========================================================
     DROP-IN UNIVERSITY LOGO LOADER (assets/logo-esa-unggul.*)
     ========================================================= */
  const initUniversityLogo = async () => {
    const slot = document.getElementById('ueu-logo-slot');
    const img = document.getElementById('ueu-logo-img');
    if (!slot || !img) return;
    const candidates = [
      'assets/logo-esa-unggul.webp',
      'assets/logo-esa-unggul.png',
      'assets/logo-esa-unggul.svg',
      'assets/logo-esa-unggul.jpg'
    ];
    for (const src of candidates) {
      const ok = await probeImage(src);
      if (ok) {
        img.src = ok;
        img.hidden = false;
        const fallback = slot.querySelector('.ueu-fallback-icon');
        if (fallback) fallback.style.display = 'none';
        slot.classList.add('has-logo');
        return;
      }
    }
  };

  /* =========================================================
     MULTI-LAYER SCROLL PARALLAX & 3D EXPLODED VIEW CONTROLLER
     ========================================================= */
  const initScrollParallaxAndExplodedView = () => {
    if (reducedMotion) return;

    const rootStyle = document.documentElement.style;
    const showcase = document.getElementById('schoolsafe-exploded');
    const stage = document.getElementById('exploded-stage');
    const toggleBtn = document.getElementById('exploded-toggle-btn');
    const toggleLabel = document.getElementById('exploded-toggle-label');

    let curScrollRatio = 0;
    let targetScrollRatio = 0;
    let curExp = 0;
    let targetExp = 0;
    let curRx = 0;
    let curRy = 0;
    let targetRx = 0;
    let targetRy = 0;
    let manualState = null; // null = auto scroll-driven, true = forced exploded, false = forced stacked
    let rafId = 0;

    const updateToggleUi = (isExpanded) => {
      if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(isExpanded));
      if (toggleLabel) toggleLabel.textContent = isExpanded ? 'Rapatkan' : 'Urai lapisan';
    };

    const sampleScrollTargets = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScrollRatio = Math.max(0, Math.min(1, window.scrollY / maxScroll));

      if (showcase) {
        if (manualState !== null) {
          targetExp = manualState ? 1 : 0;
        } else {
          const rect = showcase.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          // Smoothly explode as the panel rises from lower viewport into the reading sweet spot
          const startY = vh * 0.94;
          const endY = vh * 0.34;
          const raw = (startY - rect.top) / Math.max(120, startY - endY);
          targetExp = Math.max(0, Math.min(1, raw));
          updateToggleUi(targetExp > 0.55);
        }
      }
    };

    const tick = () => {
      rafId = 0;
      curScrollRatio += (targetScrollRatio - curScrollRatio) * 0.12;
      curExp += (targetExp - curExp) * 0.12;
      curRx += (targetRx - curRx) * 0.14;
      curRy += (targetRy - curRy) * 0.14;

      // Apply multi-layer scroll parallax depths
      const r = curScrollRatio;
      rootStyle.setProperty('--px-far', `${(r * 18).toFixed(2)}px`);
      rootStyle.setProperty('--px-mid', `${(r * 34).toFixed(2)}px`);
      rootStyle.setProperty('--px-mist', `${(r * 24).toFixed(2)}px`);
      rootStyle.setProperty('--px-near', `${(r * 54).toFixed(2)}px`);
      rootStyle.setProperty('--px-sun', `${(r * 26).toFixed(2)}px`);
      rootStyle.setProperty('--px-moon', `${(r * 30).toFixed(2)}px`);
      rootStyle.setProperty('--px-glow-l', `${(r * -32).toFixed(2)}px`);
      rootStyle.setProperty('--px-glow-r', `${(r * 28).toFixed(2)}px`);

      if (showcase) {
        showcase.style.setProperty('--exp', curExp.toFixed(4));
        showcase.style.setProperty('--exp-rx', `${curRx.toFixed(2)}deg`);
        showcase.style.setProperty('--exp-ry', `${curRy.toFixed(2)}deg`);
      }

      const settled =
        Math.abs(targetScrollRatio - curScrollRatio) < 0.0008 &&
        Math.abs(targetExp - curExp) < 0.002 &&
        Math.abs(targetRx - curRx) < 0.05 &&
        Math.abs(targetRy - curRy) < 0.05;

      if (!settled && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      sampleScrollTargets();
      if (!rafId && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake, { passive: true });

    if (toggleBtn && showcase) {
      toggleBtn.addEventListener('click', () => {
        const currentlyExpanded = manualState !== null ? manualState : targetExp > 0.55;
        manualState = !currentlyExpanded;
        updateToggleUi(manualState);
        wake();
      });
    }

    if (stage && supportsFineHover) {
      stage.addEventListener(
        'pointermove',
        (event) => {
          const rect = stage.getBoundingClientRect();
          const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
          targetRx = -ny * 5.5;
          targetRy = nx * 6.5;
          wake();
        },
        { passive: true }
      );

      stage.addEventListener('pointerleave', () => {
        targetRx = 0;
        targetRy = 0;
        wake();
      });
    }

    wake();
  };

  /* =========================================================
     HERO MAGNETIC REPULSION & IDLE FLOATING TYPOGRAPHY
     ========================================================= */
  const initMagneticHeroTitle = () => {
    const heading = document.getElementById('hero-heading');
    const heroSection = document.getElementById('beranda');
    if (!heading || reducedMotion) return;

    const lines = [...heading.querySelectorAll('.title-main')];
    if (!lines.length) return;

    // Preserve full accessible sentence for screen readers while animating per-character spans
    const fullText = lines.map((l) => l.textContent.trim()).join(' — ');
    heading.setAttribute('aria-label', fullText);
    heading.classList.add('is-magnetic');

    const chars = [];
    let globalIndex = 0;

    lines.forEach((lineEl) => {
      const words = lineEl.textContent.trim().split(/\s+/);
      lineEl.textContent = '';
      lineEl.setAttribute('aria-hidden', 'true');

      words.forEach((word, wIdx) => {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'mag-word';

        [...word].forEach((ch) => {
          const span = document.createElement('span');
          span.className = 'mag-char';
          span.textContent = ch;
          wordSpan.appendChild(span);

          chars.push({
            el: span,
            cx: 0,
            cy: 0,
            x: 0,
            y: 0,
            vx: 0,
            vy: 0,
            rot: 0,
            vRot: 0,
            scale: 1,
            phase: globalIndex * 0.42,
            freq: 1.55 + (globalIndex % 4) * 0.14,
            amp: 2.8 + (globalIndex % 3) * 0.65
          });
          globalIndex += 1;
        });

        lineEl.appendChild(wordSpan);
        if (wIdx < words.length - 1) {
          const sp = document.createElement('span');
          sp.className = 'mag-space';
          sp.textContent = ' ';
          lineEl.appendChild(sp);
        }
      });
    });

    const measureRestCenters = () => {
      // Temporarily zero transforms to capture exact layout centers
      chars.forEach((c) => {
        c.el.style.transform = '';
      });
      const hRect = heading.getBoundingClientRect();
      chars.forEach((c) => {
        const r = c.el.getBoundingClientRect();
        c.cx = r.left - hRect.left + r.width * 0.5;
        c.cy = r.top - hRect.top + r.height * 0.5;
      });
    };

    let pointerActive = false;
    let pointerX = 0; // relative to heading
    let pointerY = 0;
    let inViewport = true;
    let rafId = 0;
    let startTime = performance.now();

    const repelRadius = 138;
    const maxPushX = 34;
    const maxPushY = 28;

    const step = (now) => {
      rafId = 0;
      if (!inViewport || document.hidden) return;
      if (isThemeTransitioning) {
        rafId = requestAnimationFrame(step);
        return;
      }

      const t = (now - startTime) * 0.001;

      for (let i = 0; i < chars.length; i += 1) {
        const c = chars[i];
        // Gentle ambient wave floating when idle
        const floatY = Math.sin(t * c.freq + c.phase) * c.amp;
        const floatRot = Math.cos(t * c.freq * 0.85 + c.phase) * 1.15;

        let targetX = 0;
        let targetY = floatY;
        let targetRot = floatRot;
        let targetScale = 1;

        if (pointerActive) {
          const dx = c.cx - pointerX;
          const dy = c.cy - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist < repelRadius) {
            const safeDist = Math.max(8, dist);
            const strength = Math.pow(1 - dist / repelRadius, 1.5);
            const nx = dx / safeDist;
            const ny = dy / safeDist;
            targetX = nx * strength * maxPushX;
            targetY = floatY * (1 - strength * 0.7) + ny * strength * maxPushY;
            targetRot = floatRot + nx * strength * 14;
            targetScale = 1 + strength * 0.06;
          }
        }

        // Tactile spring-damped motion
        c.vx = (c.vx + (targetX - c.x) * 0.16) * 0.76;
        c.vy = (c.vy + (targetY - c.y) * 0.16) * 0.76;
        c.x += c.vx;
        c.y += c.vy;

        c.vRot = (c.vRot + (targetRot - c.rot) * 0.16) * 0.76;
        c.rot += c.vRot;
        c.scale += (targetScale - c.scale) * 0.18;

        c.el.style.transform = `translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0) rotate(${c.rot.toFixed(2)}deg) scale(${c.scale.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(step);
    };

    const syncLoop = () => {
      if (inViewport && !document.hidden) {
        if (!rafId) rafId = requestAnimationFrame(step);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    if (supportsFineHover && heroSection) {
      heroSection.addEventListener(
        'pointermove',
        (event) => {
          const hRect = heading.getBoundingClientRect();
          const relX = event.clientX - hRect.left;
          const relY = event.clientY - hRect.top;
          const insideField =
            relX >= -repelRadius &&
            relX <= hRect.width + repelRadius &&
            relY >= -repelRadius &&
            relY <= hRect.height + repelRadius;
          pointerActive = insideField;
          if (insideField) {
            pointerX = relX;
            pointerY = relY;
          }
        },
        { passive: true }
      );

      heroSection.addEventListener('pointerleave', () => {
        pointerActive = false;
      });
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          inViewport = entry.isIntersecting;
          syncLoop();
        });
      },
      { threshold: 0.05 }
    );
    obs.observe(heroSection || heading);

    window.addEventListener('resize', measureRestCenters, { passive: true });
    document.addEventListener('visibilitychange', syncLoop);

    measureRestCenters();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureRestCenters);
    }
    syncLoop();
  };

  /* =========================================================
     DROP-IN CUSTOM ICON SLOTS (assets/icons/<name>.*)
     ========================================================= */
  const initCustomIconSlots = () => {
    const slots = [...document.querySelectorAll('[data-custom-icon]')];
    if (!slots.length) return;
    const exts = ['webp', 'png', 'svg', 'jpg'];

    slots.forEach(async (slot) => {
      const name = slot.getAttribute('data-custom-icon');
      if (!name) return;
      for (const ext of exts) {
        const src = `assets/icons/${name}.${ext}`;
        const ok = await probeImage(src);
        if (ok) {
          const img = document.createElement('img');
          img.className = 'custom-slot-img';
          img.src = ok;
          img.alt = '';
          img.decoding = 'async';
          img.loading = 'lazy';
          slot.querySelectorAll('svg').forEach((svg) => {
            svg.style.display = 'none';
          });
          slot.appendChild(img);
          slot.classList.add('has-custom-icon');
          return;
        }
      }
    });
  };

  /* =========================================================
     MICRO-INTERACTIONS: SCROLL PROGRESS, MAGNETIC CTAs, STATS COUNT-UP
     ========================================================= */
  const initMicroInteractions = () => {
    // 1. Top 2px GPU-accelerated scroll progress bar
    const progressEl = document.getElementById('scroll-progress');
    if (progressEl) {
      let ticking = false;
      const syncProgress = () => {
        ticking = false;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
        progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
      };
      window.addEventListener(
        'scroll',
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(syncProgress);
          }
        },
        { passive: true }
      );
      window.addEventListener('resize', syncProgress, { passive: true });
      syncProgress();
    }

    // 2. Subtle magnetic attraction on primary CTA buttons (desktop fine pointer only)
    if (supportsFineHover && !reducedMotion) {
      const magButtons = document.querySelectorAll(
        '.hero-actions .btn, .spotlight-actions .btn, .back-to-top'
      );
      magButtons.forEach((btn) => {
        btn.addEventListener(
          'pointermove',
          (event) => {
            const rect = btn.getBoundingClientRect();
            const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
            const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
            btn.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
          },
          { passive: true }
        );
        btn.addEventListener('pointerleave', () => {
          btn.style.transform = '';
        });
      });
    }

    // 3. One-time animated count-up for the 3 stat cards when scrolled into view
    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid && !reducedMotion) {
      const values = [...statsGrid.querySelectorAll('.stat-value')];
      let counted = false;
      const runCountUp = () => {
        if (counted) return;
        counted = true;
        values.forEach((el) => {
          const rawText = el.textContent.trim();
          const hasComma = rawText.includes(',');
          const target = parseFloat(rawText.replace(',', '.'));
          if (Number.isNaN(target)) return;
          const decimals = hasComma ? (rawText.split(',')[1] || '').length : 0;
          const start = performance.now();
          const duration = 740;

          const step = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            const cur = target * eased;
            el.textContent =
              decimals > 0
                ? cur.toFixed(decimals).replace('.', ',')
                : String(Math.round(cur));
            if (p < 1) {
              requestAnimationFrame(step);
            } else {
              el.textContent = rawText;
            }
          };
          requestAnimationFrame(step);
        });
      };

      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            runCountUp();
            obs.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      obs.observe(statsGrid);
    }
    // 4. Quick Copy Email, Share Project Link & Glass Toast Notification
    const toastEl = document.getElementById('site-toast');
    let toastTimer = 0;
    const showToast = (msg) => {
      if (!toastEl) return;
      toastEl.textContent = msg;
      toastEl.classList.add('is-visible');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toastEl.classList.remove('is-visible');
      }, 2400);
    };

    const copyTextWithToast = async (text, successMsg) => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        uiSound.playTick();
        showToast(successMsg);
      } catch (_) {
        showToast('Gagal menyalin ke clipboard');
      }
    };

    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        const text = copyEmailBtn.dataset.copyText || 'raffikuldwi@gmail.com';
        copyTextWithToast(text, 'Email disalin ke clipboard');
      });
    }

    const detailShareBtn = document.getElementById('detail-share-btn');
    if (detailShareBtn) {
      detailShareBtn.addEventListener('click', () => {
        const slug = activeDetailProjectId ? `#proyek/${activeDetailProjectId}` : window.location.hash;
        const shareUrl = `${window.location.origin}${window.location.pathname}${slug}`;
        copyTextWithToast(shareUrl, 'Tautan proyek disalin');
      });
    }

    // 4B. Portfolio stack filter pills (Semua / Laravel / React & API)
    const filterWrap = document.getElementById('project-filters');
    if (filterWrap) {
      const filterBtns = [...filterWrap.querySelectorAll('.filter-pill')];
      const matchesFilter = (project, filterKey) => {
        if (!project || filterKey === 'all') return true;
        if (filterKey === 'laravel') {
          return project.tech.some((t) => /laravel/i.test(t));
        }
        if (filterKey === 'react') {
          return project.tech.some((t) => /react|node\.?js|express|sanctum/i.test(t));
        }
        return true;
      };

      // Sync exact badge counts from PROJECTS catalog
      const allCount = PROJECTS.length;
      const laravelCount = PROJECTS.filter((p) => matchesFilter(p, 'laravel')).length;
      const reactCount = PROJECTS.filter((p) => matchesFilter(p, 'react')).length;
      const cAll = document.getElementById('filter-count-all');
      const cLaravel = document.getElementById('filter-count-laravel');
      const cReact = document.getElementById('filter-count-react');
      if (cAll) cAll.textContent = String(allCount);
      if (cLaravel) cLaravel.textContent = String(laravelCount);
      if (cReact) cReact.textContent = String(reactCount);

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.filter || 'all';
          uiSound.playTick();
          stopAllCardPreviews();

          filterBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });

          const slots = [...document.querySelectorAll('#projects-grid .project-card-slot')];
          let visibleIdx = 0;
          slots.forEach((slot) => {
            const proj = projectById[slot.dataset.projectId];
            const show = matchesFilter(proj, key);
            slot.hidden = !show;
            if (show && !reducedMotion) {
              slot.classList.remove('is-stagger-item');
              slot.style.setProperty('--stagger', `${Math.min(visibleIdx * 42, 240)}ms`);
              void slot.offsetWidth;
              slot.classList.add('is-stagger-item');
              visibleIdx += 1;
            }
          });
        });
      });
    }

    // 5. Lightbox keyboard arrows + mobile horizontal swipe + smooth crossfade
    if (lightbox) {
      document.addEventListener('keydown', (event) => {
        if (!lightbox.open || currentImages.length < 2) return;
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          uiSound.playTick();
          renderLightboxImage(currentImageIndex + 1, { animate: true });
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          uiSound.playTick();
          renderLightboxImage(currentImageIndex - 1, { animate: true });
        }
      });

      let touchStartX = 0;
      let touchStartY = 0;
      lightbox.addEventListener(
        'touchstart',
        (event) => {
          if (!event.touches || event.touches.length !== 1) return;
          touchStartX = event.touches[0].clientX;
          touchStartY = event.touches[0].clientY;
        },
        { passive: true }
      );

      lightbox.addEventListener(
        'touchend',
        (event) => {
          if (!event.changedTouches || event.changedTouches.length !== 1 || currentImages.length < 2) return;
          const dx = event.changedTouches[0].clientX - touchStartX;
          const dy = event.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            renderLightboxImage(currentImageIndex + (dx < 0 ? 1 : -1), { animate: true });
          }
        },
        { passive: true }
      );
    }
  };

  /* =========================================================
     INTERACTIVE COMMAND PALETTE (CTRL+K / CMD+K)
     ========================================================= */
  const initCommandPalette = () => {
    const dialog = document.getElementById('cmd-palette');
    const openBtn = document.getElementById('cmd-open-btn');
    const input = document.getElementById('cmd-input');
    const resultsEl = document.getElementById('cmd-results');
    if (!dialog || !input || !resultsEl) return;

    const buildCommands = () => [
      {
        group: 'Navigasi',
        title: 'Beranda',
        sub: 'Kembali ke layar utama dan kartu identitas',
        hint: '#beranda',
        keywords: 'home hero beranda awal',
        run: () => navigateToSection('beranda')
      },
      {
        group: 'Navigasi',
        title: 'Tentang Saya',
        sub: 'Profil, pendidikan Universitas Esa Unggul & SchoolSafe',
        hint: '#tentang',
        keywords: 'about profil pendidikan esa unggul statistik',
        run: () => navigateToSection('tentang')
      },
      {
        group: 'Navigasi',
        title: 'Portofolio & Teknologi',
        sub: 'Jelajahi 6 proyek dan stack Laravel / PHP',
        hint: '#portofolio',
        keywords: 'proyek project portfolio teknologi tech stack',
        run: () => navigateToSection('portofolio')
      },
      {
        group: 'Navigasi',
        title: 'Kontak',
        sub: 'Kirim pesan via WhatsApp atau Email',
        hint: '#kontak',
        keywords: 'contact hubungi pesan wa email',
        run: () => navigateToSection('kontak')
      },
      ...PROJECTS.map((p) => ({
        group: 'Studi Kasus',
        title: p.title,
        sub: p.category,
        hint: 'Detail',
        keywords: `${p.title} ${p.category} ${p.tech.join(' ')}`,
        run: () => openProjectDetail(p.id, { pushHash: true })
      })),
      {
        group: 'Aksi Cepat',
        title:
          document.documentElement.dataset.theme === 'light'
            ? 'Aktifkan Mode Malam (Gelap)'
            : 'Aktifkan Mode Pagi (Terang)',
        sub: 'Ganti suasana langit malam ↔ pegunungan pagi',
        hint: 'Tema',
        keywords: 'theme tema dark light gelap terang lampu',
        run: () => {
          const lamp = document.getElementById('theme-lamp-btn');
          if (lamp) lamp.click();
        }
      },
      {
        group: 'Aksi Cepat',
        title:
          document.documentElement.dataset.theme === 'crimson'
            ? 'Keluar dari Mode Crimson Sharingan'
            : 'Aktifkan Mode Crimson Sharingan',
        sub: 'Langit merah gerhana, desa hancur, dan kawanan gagak',
        hint: 'Sharingan',
        keywords: 'sharingan crimson merah gagak itachi genjutsu tema',
        run: () => {
          const eyeBtn = document.getElementById('theme-sharingan-btn');
          if (eyeBtn) eyeBtn.click();
        }
      },
      {
        group: 'Aksi Cepat',
        title: uiSound.enabled ? 'Matikan Suara Antarmuka' : 'Aktifkan Suara Antarmuka',
        sub: 'Efek suara klik halus berbasis Web Audio API',
        hint: 'Audio',
        keywords: 'sound audio suara mute unmute',
        run: () => uiSound.toggle()
      },
      {
        group: 'Aksi Cepat',
        title: 'Buka CV (PDF)',
        sub: 'CV_Dwi_Raffikul_Rahman.pdf',
        hint: 'PDF ↗',
        keywords: 'cv resume pdf curriculum vitae',
        run: () => window.open('assets/CV_Dwi_Raffikul_Rahman.pdf', '_blank', 'noopener,noreferrer')
      },
      {
        group: 'Aksi Cepat',
        title: 'Hubungi via WhatsApp',
        sub: '0812 8333 2378',
        hint: 'WA ↗',
        keywords: 'whatsapp wa chat telepon',
        run: () => window.open('https://wa.me/6281283332378', '_blank', 'noopener,noreferrer')
      },
      {
        group: 'Aksi Cepat',
        title: 'Buka Profil GitHub',
        sub: 'github.com/imKul7',
        hint: 'GitHub ↗',
        keywords: 'github repo kode source',
        run: () => window.open('https://github.com/imKul7', '_blank', 'noopener,noreferrer')
      }
    ];

    let filtered = [];
    let selectedIndex = 0;

    const renderList = (query = '') => {
      const q = query.trim().toLowerCase();
      const all = buildCommands();
      filtered = q
        ? all.filter((item) =>
            `${item.title} ${item.sub} ${item.group} ${item.keywords}`.toLowerCase().includes(q)
          )
        : all;

      selectedIndex = 0;
      resultsEl.innerHTML = '';

      if (!filtered.length) {
        const empty = document.createElement('p');
        empty.className = 'cmd-empty';
        empty.textContent = 'Perintah tidak ditemukan.';
        resultsEl.appendChild(empty);
        return;
      }

      let lastGroup = '';
      filtered.forEach((cmd, idx) => {
        if (cmd.group !== lastGroup) {
          lastGroup = cmd.group;
          const label = document.createElement('div');
          label.className = 'cmd-group-label';
          label.textContent = lastGroup;
          resultsEl.appendChild(label);
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cmd-item${idx === 0 ? ' is-selected' : ''}`;
        btn.setAttribute('role', 'option');
        btn.setAttribute('aria-selected', String(idx === 0));
        btn.dataset.cmdIndex = String(idx);
        btn.innerHTML =
          `<span class="cmd-item-main">` +
          `<span class="cmd-item-title">${cmd.title}</span>` +
          `<span class="cmd-item-sub">${cmd.sub}</span>` +
          `</span>` +
          `<span class="cmd-item-hint">${cmd.hint}</span>`;

        btn.addEventListener('mouseenter', () => setSelected(idx));
        btn.addEventListener('click', () => executeItem(idx));
        resultsEl.appendChild(btn);
      });
    };

    const setSelected = (idx) => {
      if (!filtered.length) return;
      selectedIndex = (idx + filtered.length) % filtered.length;
      const items = resultsEl.querySelectorAll('.cmd-item');
      items.forEach((el, i) => {
        const active = i === selectedIndex;
        el.classList.toggle('is-selected', active);
        el.setAttribute('aria-selected', String(active));
        if (active) el.scrollIntoView({ block: 'nearest' });
      });
    };

    const closePalette = () => {
      if (dialog.open) dialog.close();
    };

    const executeItem = (idx) => {
      const cmd = filtered[idx];
      if (!cmd) return;
      uiSound.playTick();
      closePalette();
      cmd.run();
    };

    const openPalette = () => {
      if (dialog.open) return;
      input.value = '';
      renderList('');
      uiSound.playPaletteOpen();
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      requestAnimationFrame(() => input.focus());
    };

    if (openBtn) openBtn.addEventListener('click', openPalette);

    input.addEventListener('input', () => renderList(input.value));
    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelected(selectedIndex + 1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelected(selectedIndex - 1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        executeItem(selectedIndex);
      }
    });

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) closePalette();
    });

    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialog.open) {
          closePalette();
        } else {
          openPalette();
        }
      }
    });
  };

  /* =========================================================
     INTERACTIVE DUAL-ROW TECH MARQUEE, DRAG & CLICK INSPECTOR
     ========================================================= */
  const initTechMarquee = () => {
    const panel = document.getElementById('panel-teknologi');
    const wrap = document.getElementById('tech-marquee-wrap');
    const techGrid = document.getElementById('tech-grid');
    const toggleBtn = document.getElementById('tech-view-toggle');
    const toggleLabel = document.getElementById('tech-view-toggle-label');
    const inspector = document.getElementById('tech-inspector');
    const inspName = document.getElementById('tech-inspector-name');
    const inspNote = document.getElementById('tech-inspector-note');
    const inspProjects = document.getElementById('tech-inspector-projects');
    const inspClose = document.getElementById('tech-inspector-close');
    if (!panel || !wrap || !techGrid) return;

    const totalTechCount = techGrid.querySelectorAll('.tech-tile').length;
    let isGridMode = false;
    let selectedTech = null;

    const selectTech = (techName, techNote, clickedTile) => {
      uiSound.playTick();
      selectedTech = techName;

      panel.querySelectorAll('.tech-tile').forEach((el) => {
        el.classList.toggle('is-selected', el.dataset.techName === techName);
      });

      if (clickedTile && !reducedMotion) {
        clickedTile.classList.remove('is-popping');
        void clickedTile.offsetWidth;
        clickedTile.classList.add('is-popping');
      }

      if (!inspector || !inspName || !inspNote || !inspProjects) return;
      inspName.textContent = techName;
      inspNote.textContent = techNote ? `· ${techNote}` : '';

      const related = PROJECTS.filter((p) =>
        p.tech.some((raw) => normalizeTechName(raw).toLowerCase() === techName.toLowerCase())
      );

      inspProjects.innerHTML = '';
      if (related.length) {
        related.forEach((p) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'tech-proj-pill';
          btn.innerHTML = `<span>${p.title}</span><span aria-hidden="true">↗</span>`;
          btn.addEventListener('click', () => {
            uiSound.playTick();
            openProjectDetail(p.id, { pushHash: true, triggerEl: btn });
          });
          inspProjects.appendChild(btn);
        });
      } else {
        const note = document.createElement('p');
        note.className = 'tech-inspector-empty';
        note.textContent = 'Digunakan dalam alur pengembangan dan pengujian aplikasi web sehari-hari.';
        inspProjects.appendChild(note);
      }

      inspector.hidden = false;
    };

    if (inspClose && inspector) {
      inspClose.addEventListener('click', () => {
        inspector.hidden = true;
        selectedTech = null;
        panel.querySelectorAll('.tech-tile.is-selected').forEach((el) => el.classList.remove('is-selected'));
      });
    }

    // Bind click on grid tiles
    techGrid.addEventListener('click', (event) => {
      const tile = event.target.closest('.tech-tile');
      if (!tile) return;
      selectTech(tile.dataset.techName, tile.dataset.techNote, tile);
    });

    // Toggle between Dual-Row Auto-Marquee and Full Grid
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        uiSound.playTick();
        isGridMode = !isGridMode;
        wrap.hidden = isGridMode;
        techGrid.hidden = !isGridMode;
        toggleBtn.setAttribute('aria-pressed', String(isGridMode));
        if (toggleLabel) {
          toggleLabel.textContent = isGridMode
            ? 'Mode pita berjalan'
            : `Tampilkan semua (${totalTechCount})`;
        }
        if (isGridMode && !reducedMotion) {
          techGrid.querySelectorAll('.tech-tile').forEach((tile, idx) => {
            tile.classList.remove('is-stagger-item');
            tile.style.setProperty('--stagger', `${Math.min(idx * 24, 240)}ms`);
            void tile.offsetWidth;
            tile.classList.add('is-stagger-item');
          });
        } else if (!isGridMode) {
          requestAnimationFrame(() => {
            measureRows();
            wake();
          });
        }
      });
    }

    // Marquee physics per row (auto-drift + hover pause + pointer drag with inertia)
    const rows = [...wrap.querySelectorAll('.tech-marquee-row')].map((rowEl) => {
      const trackEl = rowEl.querySelector('.tech-marquee-track');
      const dir = Number(rowEl.dataset.marqueeDir || -1);
      return {
        rowEl,
        trackEl,
        dir,
        baseSpeed: dir * (dir < 0 ? 0.5 : 0.44),
        speedScale: 1,
        offset: 0,
        halfW: 0,
        hovering: false,
        dragging: false,
        pointerId: null,
        startX: 0,
        lastX: 0,
        dragDist: 0,
        velocity: 0,
        suppressClickUntil: 0
      };
    });

    const measureRows = () => {
      rows.forEach((r) => {
        if (!r.trackEl) return;
        const w = r.trackEl.scrollWidth / 2;
        if (w > 0) {
          r.halfW = w;
          if (r.dir > 0 && r.offset === 0) {
            r.offset = -w * 0.5;
          }
        }
      });
    };

    const wrapOffset = (r) => {
      if (r.halfW <= 0) return;
      while (r.offset <= -r.halfW) r.offset += r.halfW;
      while (r.offset > 0) r.offset -= r.halfW;
    };

    rows.forEach((r) => {
      r.rowEl.addEventListener('pointerenter', () => {
        r.hovering = true;
      });
      r.rowEl.addEventListener('pointerleave', () => {
        r.hovering = false;
      });

      r.rowEl.addEventListener('pointerdown', (event) => {
        if (event.button !== 0 && event.pointerType === 'mouse') return;
        r.dragging = true;
        r.captured = false;
        r.pointerId = event.pointerId;
        r.startX = event.clientX;
        r.lastX = event.clientX;
        r.dragDist = 0;
        r.velocity = 0;
        r.rowEl.classList.add('is-dragging');
      });

      r.rowEl.addEventListener('pointermove', (event) => {
        if (!r.dragging || event.pointerId !== r.pointerId) return;
        const dx = event.clientX - r.lastX;
        r.lastX = event.clientX;
        r.dragDist += Math.abs(dx);
        if (!r.captured && r.dragDist >= 5 && r.rowEl.setPointerCapture) {
          try {
            r.rowEl.setPointerCapture(event.pointerId);
            r.captured = true;
          } catch (_) {}
        }
        r.offset += dx;
        r.velocity = dx * 0.85;
        wrapOffset(r);
        if (r.trackEl) {
          r.trackEl.style.transform = `translate3d(${r.offset.toFixed(2)}px, 0, 0)`;
        }
      });

      const endDrag = (event) => {
        if (!r.dragging || (event.pointerId != null && event.pointerId !== r.pointerId)) return;
        r.dragging = false;
        if (r.captured && r.rowEl.releasePointerCapture) {
          try {
            r.rowEl.releasePointerCapture(r.pointerId);
          } catch (_) {}
        }
        r.captured = false;
        r.rowEl.classList.remove('is-dragging');
        if (r.dragDist >= 7) {
          r.suppressClickUntil = performance.now() + 260;
        }
      };

      r.rowEl.addEventListener('pointerup', endDrag);
      r.rowEl.addEventListener('pointercancel', endDrag);

      r.rowEl.addEventListener('click', (event) => {
        if (performance.now() < r.suppressClickUntil) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        const tile = event.target.closest('.tech-tile');
        if (!tile) return;
        selectTech(tile.dataset.techName, tile.dataset.techNote, tile);
      });
    });

    let inViewport = false;
    let rafId = 0;

    const step = () => {
      rafId = 0;
      const isVisible =
        inViewport &&
        !isGridMode &&
        !panel.hasAttribute('hidden') &&
        !document.hidden &&
        !reducedMotion;

      if (!isVisible) return;

      if (!isThemeTransitioning) {
        rows.forEach((r) => {
          if (r.halfW <= 0) measureRows();
          if (!r.dragging) {
            const targetScale = r.hovering ? 0 : 1;
            r.speedScale += (targetScale - r.speedScale) * 0.1;
            r.offset += r.baseSpeed * r.speedScale + r.velocity;
            r.velocity *= 0.92;
            if (Math.abs(r.velocity) < 0.04) r.velocity = 0;
            wrapOffset(r);
            if (r.trackEl) {
              r.trackEl.style.transform = `translate3d(${r.offset.toFixed(2)}px, 0, 0)`;
            }
          }
        });
      }

      rafId = requestAnimationFrame(step);
    };

    const wake = () => {
      measureRows();
      if (!rafId && inViewport && !isGridMode && !panel.hasAttribute('hidden') && !reducedMotion) {
        rafId = requestAnimationFrame(step);
      }
    };

    const obs = new IntersectionObserver(
      (entries) => {
        inViewport = entries.some((e) => e.isIntersecting);
        if (inViewport) wake();
      },
      { threshold: 0.05 }
    );
    obs.observe(panel);

    // Wake whenever Tab Teknologi becomes active
    const mutObs = new MutationObserver(() => {
      if (!panel.hasAttribute('hidden')) {
        requestAnimationFrame(() => {
          measureRows();
          wake();
        });
      }
    });
    mutObs.observe(panel, { attributes: true, attributeFilter: ['hidden'] });

    window.addEventListener('resize', measureRows, { passive: true });
    document.addEventListener('visibilitychange', wake);
  };

  /* =========================================================
     DROP-IN BACKGROUND MUSIC (NORMAL BGM <-> CRIMSON SHARINGAN BGM)
     ========================================================= */
  const initBackgroundMusic = async () => {
    const btn = document.getElementById('bgm-toggle-btn');
    if (!btn) return;

    const BGM_KEY = 'drr_bgm';
    const NORMAL_VOL = 0.28;
    const CRIMSON_VOL = 0.4;
    const formats = ['mp3', 'm4a', 'ogg', 'wav', 'webm', 'aac', 'flac', 'opus'];

    const probeAudioFile = async (baseName) => {
      for (const ext of formats) {
        const url = `assets/audio/${baseName}.${ext}`;
        try {
          const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
          if (res.ok && !(res.headers.get('content-type') || '').includes('text/html')) {
            return url;
          }
        } catch (_) {}
      }
      return null;
    };

    const [normalSrc, crimsonSrc] = await Promise.all([
      probeAudioFile('bgm'),
      probeAudioFile('crimson-bgm')
    ]);
    if (!normalSrc && !crimsonSrc) return;

    const makeTrack = (src) => {
      if (!src) return null;
      const a = new Audio(src);
      a.loop = true;
      a.preload = 'auto';
      a.volume = 0;
      return a;
    };

    const normalAudio = makeTrack(normalSrc);
    const crimsonAudio = makeTrack(crimsonSrc);
    const fadeRafs = new WeakMap();

    const fadeTrack = (track, target, durationMs = 520, onDone) => {
      if (!track) return;
      const prevRaf = fadeRafs.get(track);
      if (prevRaf) cancelAnimationFrame(prevRaf);
      const startVol = track.volume;
      const startTime = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - startTime) / durationMs);
        track.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * p));
        if (p < 1) {
          fadeRafs.set(track, requestAnimationFrame(step));
        } else {
          fadeRafs.delete(track);
          if (typeof onDone === 'function') onDone();
        }
      };
      fadeRafs.set(track, requestAnimationFrame(step));
    };

    const getDesiredTrack = (theme) => {
      const t = theme || document.documentElement.dataset.theme;
      if (t === 'crimson' && crimsonAudio) return { track: crimsonAudio, vol: CRIMSON_VOL };
      if (normalAudio) return { track: normalAudio, vol: NORMAL_VOL };
      return { track: crimsonAudio, vol: CRIMSON_VOL };
    };

    let activeTrack = null;
    let isPlaying = false;
    let userPaused = false;
    try {
      userPaused = localStorage.getItem(BGM_KEY) === 'off';
    } catch (_) {}

    const syncUi = () => {
      btn.hidden = false;
      btn.classList.toggle('is-playing', isPlaying);
      btn.setAttribute('aria-pressed', String(isPlaying));
      btn.setAttribute('aria-label', isPlaying ? 'Jeda musik latar' : 'Putar musik latar');
      btn.title = isPlaying ? 'Musik latar (sedang diputar)' : 'Musik latar (dijeda)';
    };

    const startPlayback = async (theme) => {
      const { track, vol } = getDesiredTrack(theme);
      if (!track) return false;

      if (activeTrack && activeTrack !== track) {
        const oldTrack = activeTrack;
        fadeTrack(oldTrack, 0, 340, () => {
          if (oldTrack !== activeTrack) oldTrack.pause();
        });
      }

      activeTrack = track;
      try {
        if (track.paused) {
          track.volume = 0;
          await track.play();
        }
        isPlaying = true;
        syncUi();
        fadeTrack(track, vol, 580);
        return true;
      } catch (_) {
        isPlaying = false;
        syncUi();
        return false;
      }
    };

    const pausePlayback = ({ savePref = false } = {}) => {
      if (savePref) {
        userPaused = true;
        try {
          localStorage.setItem(BGM_KEY, 'off');
        } catch (_) {}
      }
      isPlaying = false;
      syncUi();
      [normalAudio, crimsonAudio].forEach((t) => {
        if (!t) return;
        fadeTrack(t, 0, 300, () => {
          if (!isPlaying) t.pause();
        });
      });
    };

    syncBgmForTheme = (nextTheme) => {
      if (userPaused || document.hidden) return;
      startPlayback(nextTheme);
    };

    const unlockEvents = ['pointerdown', 'keydown', 'touchstart', 'click'];
    const detachUnlock = () => {
      unlockEvents.forEach((ev) => window.removeEventListener(ev, onFirstGesture, true));
    };
    const onFirstGesture = () => {
      detachUnlock();
      if (!userPaused && !isPlaying && !document.hidden) {
        startPlayback();
      }
    };

    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      detachUnlock();
      if (isPlaying) {
        pausePlayback({ savePref: true });
      } else {
        userPaused = false;
        try {
          localStorage.setItem(BGM_KEY, 'on');
        } catch (_) {}
        startPlayback();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (activeTrack && isPlaying) activeTrack.pause();
      } else if (isPlaying && !userPaused) {
        startPlayback();
      }
    });

    syncUi();

    if (!userPaused) {
      const started = await startPlayback();
      if (!started) {
        unlockEvents.forEach((ev) =>
          window.addEventListener(ev, onFirstGesture, { capture: true, passive: true })
        );
      }
    }
  };

  /* =========================================================
     CRIMSON SHARINGAN WORLD: MULTI-DIRECTIONAL CROWS & SHINGG AUDIO
     ========================================================= */
  const initCrimsonScene = () => {
    const stageEl = document.getElementById('crimson-stage');
    const canvas = document.getElementById('crimson-canvas');
    if (!stageEl || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // --- Sharingan "Shingg!" & Organic Crow Caw Audio Engine ---
    let audioCtx = null;
    let customShinggSrc = null;
    let customCrowSrc = null;

    const getCrimsonAudioCtx = () => {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) {
        try {
          audioCtx = new Ctx();
        } catch (_) {
          return null;
        }
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    };

    const probeOptionalSfx = async (baseName) => {
      for (const ext of ['mp3', 'm4a', 'ogg', 'wav', 'webm', 'aac', 'flac', 'opus']) {
        const url = `assets/audio/${baseName}.${ext}`;
        try {
          const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
          if (res.ok && !(res.headers.get('content-type') || '').includes('text/html')) {
            return url;
          }
        } catch (_) {}
      }
      return null;
    };

    probeOptionalSfx('sharingan').then((src) => {
      customShinggSrc = src;
    });
    probeOptionalSfx('crow').then((src) => {
      customCrowSrc = src;
    });

    // Plays user's downloaded real Sharingan activation sound from assets/audio/sharingan.*
    const playSharinganShingg = () => {
      if (!customShinggSrc) return;
      const a = new Audio(customShinggSrc);
      a.volume = 1.0;
      a.play().catch(() => {});
    };

    window.__playSharinganShingg = playSharinganShingg;

    let activeCrowAudio = null;
    const stopCrowAudio = () => {
      if (activeCrowAudio) {
        try {
          activeCrowAudio.pause();
          activeCrowAudio.currentTime = 0;
        } catch (_) {}
        activeCrowAudio = null;
      }
    };

    // Plays user's downloaded real crow sound from assets/audio/crow.*
    const playCrowCaw = () => {
      if (!active || document.hidden || !customCrowSrc) return;
      stopCrowAudio();
      const a = new Audio(customCrowSrc);
      a.volume = 0.9 + Math.random() * 0.1;
      a.playbackRate = 0.92 + Math.random() * 0.16;
      activeCrowAudio = a;
      a.onended = () => {
        if (activeCrowAudio === a) activeCrowAudio = null;
      };
      a.play().catch(() => {});
    };

    // --- Organic Multi-Directional Crow Flock & Crimson Ash Engine ---
    let w = 0;
    let h = 0;
    let crows = [];
    let ashes = [];
    let active = false;
    let rafId = 0;
    let crowTimer = 0;

    const spawnCrow = (preseed = false) => {
      const mobile = window.innerWidth <= 760;
      const tierRoll = Math.random();
      const tier = tierRoll < 0.42 ? 0 : tierRoll < 0.84 ? 1 : 2;
      const scale =
        tier === 0
          ? 0.55 + Math.random() * 0.25
          : tier === 1
          ? 0.9 + Math.random() * 0.35
          : 1.45 + Math.random() * 0.45;
      const speedBase =
        (tier === 0 ? 1.15 : tier === 1 ? 2.1 : 3.3) * (mobile ? 0.82 : 1);

      const route = Math.floor(Math.random() * 6);
      let x = 0;
      let y = 0;
      let vx = 0;
      let vy = 0;

      if (route === 0) {
        x = preseed ? Math.random() * w : -60 * scale;
        y = h * (0.1 + Math.random() * 0.65);
        vx = speedBase * (0.85 + Math.random() * 0.4);
        vy = (Math.random() - 0.5) * 0.65;
      } else if (route === 1) {
        x = preseed ? Math.random() * w : w + 60 * scale;
        y = h * (0.08 + Math.random() * 0.68);
        vx = -speedBase * (0.85 + Math.random() * 0.4);
        vy = (Math.random() - 0.5) * 0.65;
      } else if (route === 2) {
        x = preseed ? Math.random() * w : -40 + Math.random() * (w * 0.35);
        y = preseed ? Math.random() * h * 0.75 : -40 * scale;
        vx = speedBase * (0.78 + Math.random() * 0.35);
        vy = speedBase * (0.28 + Math.random() * 0.26);
      } else if (route === 3) {
        x = preseed ? Math.random() * w : w * 0.65 + Math.random() * (w * 0.4);
        y = preseed ? Math.random() * h * 0.75 : -40 * scale;
        vx = -speedBase * (0.78 + Math.random() * 0.35);
        vy = speedBase * (0.28 + Math.random() * 0.26);
      } else if (route === 4) {
        x = preseed ? Math.random() * w : Math.random() * (w * 0.45);
        y = preseed ? h * (0.25 + Math.random() * 0.65) : h + 40 * scale;
        vx = speedBase * (0.65 + Math.random() * 0.4);
        vy = -speedBase * (0.42 + Math.random() * 0.28);
      } else {
        x = preseed ? Math.random() * w : w * 0.55 + Math.random() * (w * 0.45);
        y = preseed ? h * (0.25 + Math.random() * 0.65) : h + 40 * scale;
        vx = -speedBase * (0.65 + Math.random() * 0.4);
        vy = -speedBase * (0.42 + Math.random() * 0.28);
      }

      return {
        tier,
        scale,
        x,
        y,
        vx,
        vy,
        curveFreq: 0.012 + Math.random() * 0.018,
        curveAmp: 0.35 + Math.random() * 0.65,
        curvePhase: Math.random() * Math.PI * 2,
        flapPhase: Math.random() * Math.PI * 2,
        flapSpeed: 0.14 + Math.random() * 0.09,
        glideTimer: Math.floor(Math.random() * 90),
        gliding: false,
        alpha: tier === 0 ? 0.52 : tier === 1 ? 0.82 : 0.94
      };
    };

    const spawnAsh = (preseed = false) => ({
      x: Math.random() * w,
      y: preseed ? Math.random() * h : h + 12,
      vx: (Math.random() - 0.5) * 0.55,
      vy: -(0.35 + Math.random() * 0.85),
      size: 1.1 + Math.random() * 2.1,
      phase: Math.random() * Math.PI * 2,
      crimson: Math.random() < 0.65,
      alpha: 0.3 + Math.random() * 0.55
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mobile = w <= 760;
      const crowCount = mobile ? 18 : 34;
      const ashCount = mobile ? 18 : 36;
      crows = Array.from({ length: crowCount }, () => spawnCrow(true));
      ashes = Array.from({ length: ashCount }, () => spawnAsh(true));
    };

    const drawCrow = (c) => {
      const facingLeft = c.vx < 0;
      const bankAngle = Math.atan2(c.vy, Math.abs(c.vx)) * 0.55;
      const flap = c.gliding ? 0.18 : Math.sin(c.flapPhase);

      ctx.save();
      ctx.translate(c.x, c.y);
      if (facingLeft) ctx.scale(-1, 1);
      ctx.rotate(bankAngle);
      ctx.scale(c.scale, c.scale);
      ctx.globalAlpha = c.alpha;

      ctx.fillStyle = c.tier === 0 ? '#180408' : '#080204';
      ctx.beginPath();
      ctx.moveTo(12, -1);
      ctx.quadraticCurveTo(6, -4.2, 0, -2.8);
      ctx.quadraticCurveTo(-8, -2, -15, -4.5);
      ctx.lineTo(-13, 0.5);
      ctx.lineTo(-16, 3.6);
      ctx.quadraticCurveTo(-6, 3.4, 3, 2.6);
      ctx.quadraticCurveTo(8, 2.2, 12, -1);
      ctx.closePath();
      ctx.fill();

      const backWingY = -12 * flap - 2;
      ctx.beginPath();
      ctx.moveTo(1, -1.5);
      ctx.quadraticCurveTo(-3, backWingY * 0.9, -11, backWingY);
      ctx.quadraticCurveTo(-5, backWingY * 0.35, -3, -0.5);
      ctx.closePath();
      ctx.fill();

      const frontWingY = -16 * flap - 1.5;
      ctx.beginPath();
      ctx.moveTo(3, 0);
      ctx.quadraticCurveTo(-2, frontWingY * 0.85, -14, frontWingY);
      ctx.quadraticCurveTo(-7, frontWingY * 0.32, -4, 1.4);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(239, 68, 68, 0.34)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(3, -0.8);
      ctx.quadraticCurveTo(-2, frontWingY * 0.84, -13, frontWingY);
      ctx.stroke();

      ctx.restore();
    };

    const scheduleNextCaw = () => {
      window.clearTimeout(crowTimer);
      if (!active) return;
      const delay = 2200 + Math.random() * 3000;
      crowTimer = window.setTimeout(() => {
        playCrowCaw();
        scheduleNextCaw();
      }, delay);
    };

    const syncScrollFade = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 800;
      const fade = Math.max(0.28, 1 - (y / (vh * 1.35)) * 0.72);
      stageEl.style.setProperty('--crimson-scroll-fade', fade.toFixed(3));
    };

    const loop = () => {
      rafId = 0;
      if (!active || document.hidden) return;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < ashes.length; i += 1) {
        const a = ashes[i];
        a.phase += 0.03;
        a.x += a.vx + Math.sin(a.phase) * 0.3;
        a.y += a.vy;
        if (a.y < -14 || a.x < -20 || a.x > w + 20) {
          ashes[i] = spawnAsh(false);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = a.alpha;
        ctx.fillStyle = a.crimson ? '#ef4444' : '#fca5a5';
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const margin = 120;
      for (let i = 0; i < crows.length; i += 1) {
        const c = crows[i];
        c.curvePhase += c.curveFreq;
        c.x += c.vx;
        c.y += c.vy + Math.sin(c.curvePhase) * c.curveAmp;

        c.glideTimer -= 1;
        if (c.glideTimer <= 0) {
          c.gliding = !c.gliding && Math.random() < 0.45;
          c.glideTimer = c.gliding ? 28 + Math.floor(Math.random() * 38) : 45 + Math.floor(Math.random() * 85);
        }
        if (!c.gliding) {
          c.flapPhase += c.flapSpeed;
        }

        if (c.x < -margin || c.x > w + margin || c.y < -margin || c.y > h + margin) {
          crows[i] = spawnCrow(false);
          continue;
        }

        drawCrow(c);
      }

      rafId = requestAnimationFrame(loop);
    };

    setCrimsonEngineActive = (on) => {
      const next = Boolean(on) && !reducedMotion;
      if (next === active) return;
      active = next;
      if (active) {
        if (w <= 0) resize();
        syncScrollFade();
        if (!rafId && !document.hidden) rafId = requestAnimationFrame(loop);
        window.clearTimeout(crowTimer);
        crowTimer = window.setTimeout(() => {
          playCrowCaw();
          scheduleNextCaw();
        }, 450);
      } else {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
        window.clearTimeout(crowTimer);
        crowTimer = 0;
        stopCrowAudio();
        ctx.clearRect(0, 0, w, h);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', syncScrollFade, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopCrowAudio();
      } else if (active && !rafId) {
        rafId = requestAnimationFrame(loop);
      }
    });

    resize();
    syncScrollFade();
  };

  /* =========================================================
     INIT ALL
     ========================================================= */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  uiSound.init();
  renderCatalogAndStats();
  initUniversityLogo();
  initCustomIconSlots();
  initTechMarquee();
  initBackgroundMusic();
  initScrollParallaxAndExplodedView();
  initMagneticHeroTitle();
  initMicroInteractions();
  initCommandPalette();
  initProjectCardExperience();
  initParticlesAndMeteors();
  initMorningScene();
  initCrimsonScene();
  initClickFeedback();
  initThemeController();
  initAboutPortraitAura();
  initLanyardCard();
  initCursorLighting();
  initTypingRole();
  initNavigationAndReveal();
  initTabs();
  initBmcSearchSimulation();
  initProjectDetail();
  initContactForm();
  initPreloader();
})();

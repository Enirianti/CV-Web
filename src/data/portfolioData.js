export const PROFILE = {
  name: 'Enirianti',
  role: {
    en: 'Back-End Developer',
    id: 'Back-End Developer',
  },
  location: 'Jakarta, Indonesia',
  phone: '+62 831-7553-1686',
  email: 'enirianti17@gmail.com',
  github: 'https://github.com/Enirianti',
  githubUsername: 'Enirianti',
  githubExcludedRepos: ['cv-web'],
  summary: {
    en: "I'm a Back-End Developer with experience in building enterprise applications across different industries. Throughout my career, I've worked with Java Spring Boot on Bank Nobu's CMS, .NET Core 8 on MPM's SCM system, and I'm currently focusing on .NET Core 8 and SQL Server for Toyota's DMS. Beyond back-end development, I've also explored React and Node.js to expand my skills and understanding of full-stack web development.",
    id: 'Saya adalah seorang Back-End Developer berpengalaman dalam membangun aplikasi enterprise di berbagai industri. Sepanjang karier saya, saya menggunakan Java Spring Boot pada sistem CMS Bank Nobu, .NET Core 8 pada sistem SCM MPM, dan saat ini berfokus pada .NET Core 8 serta SQL Server untuk sistem DMS Toyota. Selain pengembangan back-end, saya juga mengeksplorasi React dan Node.js untuk memperluas wawasan pengembangan web full-stack.',
  },
};

export const EXPERIENCE = [
  {
    id: 'besmart',
    role: 'Back-End Developer',
    company: 'PT Besmart Global Indonesia',
    period: '08/2022 – Present',
    location: 'Jakarta, Indonesia',
    highlights: {
      en: [
        'Developed enterprise systems across banking (Bank Nobu), automotive distribution (Toyota), and supply chain (MPM).',
        'Maintained code quality and automated delivery using SonarQube, GitLab, and Jenkins CI/CD pipelines.',
      ],
      id: [
        'Mengembangkan sistem enterprise lintas industri perbankan (Bank Nobu), otomotif (Toyota), dan rantai pasok (MPM).',
        'Menjaga kualitas kode dan otomatisasi deployment menggunakan SonarQube, GitLab, dan pipeline CI/CD Jenkins.',
      ],
    },
    devopsTools: ['SonarQube', 'GitLab', 'Jenkins CI/CD'],
  },
];

export const PROJECTS = [
  {
    id: 'bank-nobu-cms',
    client: 'Bank Nobu',
    system: 'CMS (Corporate Management System)',
    industry: {
      en: 'Banking & Financial Services',
      id: 'Perbankan & Layanan Keuangan',
    },
    stack: [
      'Java Spring Boot',
      'Elasticsearch',
      'Redis',
      'RabbitMQ',
      'Talend Open Studio',
    ],
    category: 'Java',
    summary: {
      en: 'Core corporate banking management modules with high-throughput logging, caching, message brokering, and database migration.',
      id: 'Modul inti manajemen perbankan korporat dengan logging terpusat, caching in-memory, message brokering, serta migrasi basis data.',
    },
    details: {
      en: [
        'Developed features for the password module, managed the list of active tokens, added dashboard charts, and displayed audit logs, FAQs, and terms & conditions data using Java Spring Boot.',
        'Utilized Elasticsearch for production bug log searches, Redis for in-memory data storage, and RabbitMQ for message brokering.',
        'Created TSD (Technical Specification Document) files along with sequence diagrams and ERD diagrams.',
        'Migrated data between databases using Talend Open Studio.',
      ],
      id: [
        'Mengembangkan fitur modul kata sandi, mengelola daftar token aktif, menambahkan grafik dashboard, serta menampilkan audit log, FAQ, dan data syarat & ketentuan menggunakan Java Spring Boot.',
        'Memanfaatkan Elasticsearch untuk pencarian log bug di produksi, Redis untuk penyimpanan data in-memory, dan RabbitMQ untuk message brokering.',
        'Menyusun dokumen TSD (Technical Specification Document) lengkap dengan sequence diagram dan ERD diagram.',
        'Melakukan migrasi data antar-database menggunakan Talend Open Studio.',
      ],
    },
    deliverables: ['REST APIs', 'TSD Docs', 'Sequence & ERD Diagrams', 'ETL Migration'],
  },
  {
    id: 'toyota-dms',
    client: 'Toyota',
    system: 'DMS (Dealer Management System)',
    industry: {
      en: 'Automotive Enterprise',
      id: 'Otomotif Enterprise',
    },
    stack: [
      '.NET Core 8',
      'SQL Server',
      'SSRS',
      'Stored Procedures',
      'Sevola Encryption',
    ],
    category: '.NET',
    summary: {
      en: 'Current focus: dealer operational modules, multi-warranty claim workflows, cryptographic data handling, and enterprise reporting.',
      id: 'Fokus saat ini: modul operasional dealer, alur klaim multi-garansi, enkripsi data, dan pelaporan enterprise.',
    },
    details: {
      en: [
        'Developed partial UNTECO modules for Toyota DMS (Dealer Management System), multi-warranty claims, and Sevola encryption & decryption.',
        'Implemented unit tests using .NET Core 8 REST API to ensure reliability across business logic.',
        'Created operational reports using SQL Server Reporting Services (SSRS) and filtered complex datasets via Stored Procedures in SQL Server.',
      ],
      id: [
        'Mengembangkan sebagian modul UNTECO untuk Toyota DMS (Dealer Management System), klaim multi-garansi, serta enkripsi dan dekripsi Sevola.',
        'Menerapkan unit test menggunakan .NET Core 8 REST API untuk menjaga keandalan logika bisnis.',
        'Membuat laporan menggunakan SQL Server Reporting Services (SSRS) dan memfilter data dengan Stored Procedures di SQL Server.',
      ],
    },
    deliverables: ['REST APIs', 'Unit Tests', 'SSRS Reports', 'Stored Procedures'],
  },
  {
    id: 'mpm-scm',
    client: 'MPM',
    system: 'SCM (Supply Chain Management)',
    industry: {
      en: 'Supply Chain & Distribution',
      id: 'Rantai Pasok & Distribusi',
    },
    stack: ['.NET Core 8', 'REST API', 'BIRT Server', 'Unit Testing'],
    category: '.NET',
    summary: {
      en: 'Supply chain modules handling dealer purchase orders, picking parts, content naming, and automated BIRT reporting.',
      id: 'Modul rantai pasok yang menangani purchase order dealer, picking part, manajemen konten nama, dan pelaporan BIRT.',
    },
    details: {
      en: [
        'Developed MPM SCM (Supply Chain Management) modules for core data such as name contents, Dealer PO, and PDT Picking Part.',
        'Created unit tests using .NET Core 8 REST API.',
        'Generated structured business reports using BIRT Server.',
      ],
      id: [
        'Mengembangkan modul MPM SCM (Supply Chain Management) untuk data seperti name contents, Dealer PO, dan PDT Picking Part.',
        'Membuat unit test menggunakan .NET Core 8 REST API.',
        'Menghasilkan laporan bisnis terstruktur menggunakan BIRT Server.',
      ],
    },
    deliverables: ['SCM Modules', 'REST APIs', 'Unit Tests', 'BIRT Reports'],
  },
];

export const SKILL_GROUPS = [
  {
    id: 'backend',
    title: {
      en: 'Back-End & APIs',
      id: 'Back-End & API',
    },
    items: ['Java Spring Boot', '.NET Core 8', 'REST API', 'Node.js', 'Python (Certified)', 'JavaScript (Certified)'],
  },
  {
    id: 'data',
    title: {
      en: 'Databases, Caching & Messaging',
      id: 'Database, Caching & Messaging',
    },
    items: ['SQL Server', 'Stored Procedures', 'Redis', 'RabbitMQ', 'Elasticsearch', 'Talend Open Studio'],
  },
  {
    id: 'reporting',
    title: {
      en: 'Reporting & Documentation',
      id: 'Pelaporan & Dokumentasi',
    },
    items: ['SQL Server Reporting Services (SSRS)', 'BIRT Server', 'TSD Documentation', 'Sequence & ERD Diagrams'],
  },
  {
    id: 'devops',
    title: {
      en: 'Quality, DevOps & Front-End',
      id: 'Kualitas Kode, DevOps & Front-End',
    },
    items: ['SonarQube', 'GitLab', 'Jenkins CI/CD', 'Unit Testing', 'React', 'Sevola Encryption'],
  },
];

export const EDUCATION = {
  degree: 'Sarjana Komputer (S.Kom) in Information Systems',
  institution: 'Universitas Bunda Mulia',
  period: '08/2018 – 08/2022',
};

export const CERTIFICATIONS = [
  {
    title: 'Back-End Development for Beginners with JavaScript',
    subtitle: 'Belajar Back-End Pemula dengan JavaScript',
    issuer: 'Dicoding Indonesia',
    valid: '02/2025 – 02/2028',
    credentialId: 'NVP75JY4WXR0',
    tag: 'Back-End',
  },
  {
    title: 'Back-End Development Fundamentals with Python',
    subtitle: 'Belajar Fundamental Back-End dengan Python',
    issuer: 'Dicoding Indonesia',
    valid: '04/2026 – 04/2029',
    credentialId: '81P2OVYYNZOY',
    tag: 'Back-End',
  },
  {
    title: 'Building Web Applications with React',
    subtitle: 'Belajar Membuat Aplikasi Web dengan React',
    issuer: 'Dicoding Indonesia',
    valid: '04/2026 – 04/2029',
    credentialId: '1RXYWLVEKZVM',
    tag: 'Front-End',
  },
  {
    title: 'Generative AI Fundamentals',
    subtitle: 'Belajar Fundamental Generative AI',
    issuer: 'Dicoding Indonesia',
    valid: '09/2026 – 09/2029',
    credentialId: 'JLX1KWRVGP72',
    tag: 'AI',
  },
];

export const UI_TEXT = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      github: 'GitHub',
      skills: 'Skills',
      credentials: 'Credentials',
      contact: 'Contact',
    },
    hero: {
      badge: 'Available for enterprise back-end & full-stack opportunities',
      greeting: "Hi, I'm",
      ctaProjects: 'Explore Systems Built',
      ctaContact: 'Get in Touch',
      ctaDownload: 'Download CV',
      stats: [
        { value: '4+ yrs', label: 'Enterprise Experience' },
        { value: '3 Major', label: 'Enterprise Systems' },
        { value: '4 Certs', label: 'Dicoding Verified' },
      ],
    },
    sections: {
      aboutTitle: 'Professional Summary',
      aboutSubtitle: 'Engineering reliable, scalable back-end architectures across banking, automotive, and supply chain.',
      expTitle: 'Work Experience',
      expSubtitle: 'Delivering production enterprise platforms with strict code quality and CI/CD discipline.',
      projTitle: 'Enterprise Systems & Projects',
      projSubtitle: 'Key enterprise platforms developed at PT Besmart Global Indonesia.',
      filterAll: 'All Systems',
      githubTitle: 'GitHub Portfolio',
      githubSubtitle: 'Public repositories and open-source code synced live from GitHub.',
      githubVisit: 'Visit GitHub Profile',
      githubReposLabel: 'Public Repos',
      githubFollowersLabel: 'Followers',
      githubAllLangs: 'All Languages',
      githubNoDesc: 'No description provided for this repository.',
      githubViewCode: 'View Repository',
      githubLiveDemo: 'Live Demo',
      githubUpdated: 'Updated',
      githubLoading: 'Fetching repositories from GitHub...',
      githubEmpty: 'No public repositories found for this filter.',
      githubError: 'Could not load repositories from GitHub API right now. You can still browse them directly on GitHub.',
      githubRetry: 'Retry',
      copyGithub: 'Copy URL',
      skillsTitle: 'Technical Stack',
      skillsSubtitle: 'Core back-end frameworks, data infrastructure, reporting tools, and DevOps pipelines.',
      eduTitle: 'Education',
      certTitle: 'Certifications',
      certSubtitle: 'Verified credentials from Dicoding Indonesia.',
      contactTitle: 'Let’s Connect',
      contactSubtitle: 'Open to discussing back-end architecture, enterprise APIs, or full-stack opportunities.',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
      copyPhone: 'Copy Phone',
      copyId: 'Copy ID',
      validLabel: 'Valid',
      credentialLabel: 'Credential ID',
      devopsLabel: 'Engineering & DevOps Workflow',
      deliverablesLabel: 'Key Deliverables',
      footerText: 'Built with React JS • Based on verified CV data of Enirianti.',
    },
  },
  id: {
    nav: {
      about: 'Tentang',
      experience: 'Pengalaman',
      projects: 'Proyek',
      github: 'GitHub',
      skills: 'Keahlian',
      credentials: 'Sertifikasi',
      contact: 'Kontak',
    },
    hero: {
      badge: 'Terbuka untuk peluang Back-End Enterprise & Full-Stack',
      greeting: 'Halo, saya',
      ctaProjects: 'Lihat Sistem yang Dibangun',
      ctaContact: 'Hubungi Saya',
      ctaDownload: 'Unduh CV',
      stats: [
        { value: '4+ thn', label: 'Pengalaman Enterprise' },
        { value: '3 Sistem', label: 'Skala Enterprise' },
        { value: '4 Sertifikat', label: 'Terverifikasi Dicoding' },
      ],
    },
    sections: {
      aboutTitle: 'Ringkasan Profesional',
      aboutSubtitle: 'Merancang arsitektur back-end yang andal dan terukur di sektor perbankan, otomotif, dan rantai pasok.',
      expTitle: 'Pengalaman Kerja',
      expSubtitle: 'Mengembangkan platform enterprise produksi dengan standar kualitas kode dan disiplin CI/CD.',
      projTitle: 'Sistem & Proyek Enterprise',
      projSubtitle: 'Platform utama yang dikembangkan selama berkarya di PT Besmart Global Indonesia.',
      filterAll: 'Semua Sistem',
      githubTitle: 'Portofolio GitHub',
      githubSubtitle: 'Repositori publik yang tersinkronisasi langsung dari akun GitHub.',
      githubVisit: 'Buka Profil GitHub',
      githubReposLabel: 'Repo Publik',
      githubFollowersLabel: 'Pengikut',
      githubAllLangs: 'Semua Bahasa',
      githubNoDesc: 'Belum ada deskripsi untuk repositori ini.',
      githubViewCode: 'Lihat Repositori',
      githubLiveDemo: 'Demo Langsung',
      githubUpdated: 'Diperbarui',
      githubLoading: 'Memuat repositori dari GitHub...',
      githubEmpty: 'Tidak ada repositori publik untuk filter ini.',
      githubError: 'Gagal memuat data dari GitHub API saat ini. Anda tetap dapat melihatnya langsung di GitHub.',
      githubRetry: 'Coba Lagi',
      copyGithub: 'Salin URL',
      skillsTitle: 'Keahlian Teknis',
      skillsSubtitle: 'Framework back-end, infrastruktur data, pelaporan enterprise, dan pipeline DevOps.',
      eduTitle: 'Pendidikan',
      certTitle: 'Sertifikasi',
      certSubtitle: 'Sertifikat resmi terverifikasi dari Dicoding Indonesia.',
      contactTitle: 'Mari Terhubung',
      contactSubtitle: 'Terbuka untuk diskusi seputar arsitektur back-end, API enterprise, atau pengembangan web.',
      copyEmail: 'Salin Email',
      copied: 'Tersalin!',
      copyPhone: 'Salin Telepon',
      copyId: 'Salin ID',
      validLabel: 'Berlaku',
      credentialLabel: 'ID Kredensial',
      devopsLabel: 'Alur Kerja Engineering & DevOps',
      deliverablesLabel: 'Hasil Utama',
      footerText: 'Dibangun dengan React JS • Berdasarkan data CV resmi Enirianti.',
    },
  },
};

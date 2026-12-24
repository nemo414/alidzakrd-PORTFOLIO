export type Locale = 'en' | 'id';

export type NodeId =
  | 'profile'
  | 'experience'
  | 'projects'
  | 'research'
  | 'contact';

export type CameraStopId = 'overview' | NodeId | 'finale';

export type ProjectDomain = 'all' | 'quant' | 'data-science' | 'software';

export interface LocalizedText {
  en: string;
  id: string;
}

export interface ProjectItem {
  slug: string;
  caseCode: string;
  title: string;
  subtitle: LocalizedText;
  year: string;
  featured: boolean;
  featuredRank?: number;
  domains: Exclude<ProjectDomain, 'all'>[];
  primaryLanguage: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  summary: LocalizedText;
  problem: LocalizedText;
  architecture: {
    en: string[];
    id: string[];
  };
  highlights: {
    en: string[];
    id: string[];
  };
  badgeLabel: LocalizedText;
}

export interface WebsiteShowcaseItem {
  id: string;
  code: string;
  title: string;
  domain: string;
  role: LocalizedText;
  subtitle: LocalizedText;
  screenshotSrc: string;
  liveUrl?: string;
  repoUrl?: string;
  isMobile?: boolean;
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  code: string;
  kind: 'internship' | 'education' | 'competition';
  title: LocalizedText;
  organization: string;
  subdivision?: LocalizedText;
  period: LocalizedText;
  location: string;
  summary: LocalizedText;
  bullets: {
    en: string[];
    id: string[];
  };
  tags: string[];
}

export interface PublicationItem {
  id: string;
  code: string;
  year: string;
  venue: string;
  title: string;
  roleNote: LocalizedText;
  summary: LocalizedText;
  stack: string[];
  doi?: string;
  doiUrl?: string;
  pdfUrl?: string;
  liveUrl?: string;
  relatedProjectSlug?: string;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  code: string;
  skills: string[];
}

export const IDENTITY = {
  fullName: 'Muhammad Ali Dzaki Arridho',
  shortName: 'Ali Dzaki',
  handle: 'nemo414',
  codeforcesHandle: 'alidzakrd',
  kaggleHandle: 'alidzaki',
  email: 'alidzaki20@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/alidzaki',
  githubUrl: 'https://github.com/nemo414',
  codeforcesUrl: 'https://codeforces.com/profile/alidzakrd',
  kaggleUrl: 'https://www.kaggle.com/alidzaki',
  location: 'Palembang, Indonesia',
  roles: {
    en: 'Software Engineer · System Analyst · Data Analyst',
    id: 'Software Engineer · System Analyst · Data Analyst',
  },
  institution: {
    en: 'Information Systems, Faculty of Computer Science, Universitas Sriwijaya',
    id: 'Sistem Informasi, Fakultas Ilmu Komputer, Universitas Sriwijaya',
  },
  availability: {
    en: 'Open for Internships, Full-Time & Select Projects',
    id: 'Terbuka untuk Peluang Kerja & Kolaborasi Proyek',
  },
  bio: {
    en: [
      'Information Systems undergraduate at Universitas Sriwijaya focused on software engineering, system analysis, and data analytics.',
      'I build structured applications and analytical tools, ranging from full-stack web information systems and statistical forecasting models to low-latency matching engines in Go.',
      'Currently working as a System Analyst Intern at PT PLN (Persero) UID S2JB Palembang in the Distribution System Planning subdivision.',
    ],
    id: [
      'Mahasiswa Sistem Informasi Universitas Sriwijaya dengan fokus di bidang software engineering, system analysis, dan data analytics.',
      'Saya membangun aplikasi dan sistem analitik yang terstruktur, mulai dari sistem informasi web full-stack dan model forecasting statistik hingga matching engine berlatensi rendah dengan Go.',
      'Saat ini sedang menjalani magang sebagai System Analyst di PT PLN (Persero) UID S2JB Palembang pada Divisi Distribusi, Subdivisi Rencana Sistem Distribusi.',
    ],
  },
  focusPillars: [
    {
      code: '01',
      title: { en: 'Software Engineering', id: 'Software Engineering' },
      desc: {
        en: 'Full-stack web platforms (Next.js, TypeScript, MySQL), Go daemons, binary IPC protocols, and native Android apps.',
        id: 'Platform web full-stack (Next.js, TypeScript, MySQL), daemon Go, protokol IPC biner, dan aplikasi Android native.',
      },
    },
    {
      code: '02',
      title: { en: 'System & Data Analysis', id: 'System & Data Analysis' },
      desc: {
        en: 'System requirement specifications, data-flow modeling, demand forecasting (XGBoost, Holt-Winters), and statistical diagnostics.',
        id: 'Spesifikasi kebutuhan sistem, pemodelan alur data, forecasting permintaan (XGBoost, Holt-Winters), dan diagnostik statistik.',
      },
    },
    {
      code: '03',
      title: { en: 'Quant & Systems', id: 'Quant & Systems' },
      desc: {
        en: 'Deterministic HFT backtesting engines, market-making simulators, game-theoretic modeling, and constant-product AMMs.',
        id: 'Mesin backtesting HFT deterministik, simulator market-making, pemodelan game theory, dan constant-product AMM.',
      },
    },
  ],
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'pln-intern',
    code: 'LOG-01',
    kind: 'internship',
    title: {
      en: 'System Analyst Intern',
      id: 'System Analyst Intern',
    },
    organization: 'PT PLN (Persero) UID S2JB Palembang',
    subdivision: {
      en: 'Distribution Division, Distribution System Planning Subdivision',
      id: 'Divisi Distribusi, Subdivisi Rencana Sistem Distribusi',
    },
    period: {
      en: 'Current · Active Internship',
      id: 'Saat Ini · Magang Aktif',
    },
    location: 'Palembang, South Sumatra',
    summary: {
      en: 'Supporting system analysis workflows for regional electricity distribution planning within the Distribution Division.',
      id: 'Mendukung alur kerja analisis sistem untuk perencanaan sistem distribusi kelistrikan regional pada Divisi Distribusi.',
    },
    bullets: {
      en: [
        'Translating operational planning requirements into structured system specifications and traceable data flows.',
        'Analyzing existing distribution planning processes and identifying opportunities for cleaner reporting and workflow standardization.',
        'Collaborating with engineers and planning analysts inside the Rencana Sistem Distribusi subdivision.',
      ],
      id: [
        'Menerjemahkan kebutuhan perencanaan operasional menjadi spesifikasi sistem terstruktur dan alur data yang dapat ditelusuri.',
        'Menganalisis proses perencanaan sistem distribusi yang berjalan untuk mengidentifikasi peluang standardisasi alur kerja dan pelaporan.',
        'Berkolaborasi langsung bersama tim engineer dan analis pada Subdivisi Rencana Sistem Distribusi.',
      ],
    },
    tags: ['System Analysis', 'Distribution Planning', 'Process Modeling', 'Data Flows'],
  },
  {
    id: 'unsri-is',
    code: 'LOG-02',
    kind: 'education',
    title: {
      en: 'Information Systems ’24',
      id: 'Sistem Informasi ’24',
    },
    organization: 'Universitas Sriwijaya',
    subdivision: {
      en: 'Faculty of Computer Science (FASILKOM)',
      id: 'Fakultas Ilmu Komputer (FASILKOM)',
    },
    period: {
      en: '2024 - Present',
      id: '2024 - Sekarang',
    },
    location: 'Palembang, Indonesia',
    summary: {
      en: 'Undergraduate focus spanning software architecture, database systems, statistical modeling, and AI-enabled management information systems.',
      id: 'Fokus studi mencakup arsitektur perangkat lunak, sistem basis data, pemodelan statistik, serta sistem informasi manajemen berbasis AI.',
    },
    bullets: {
      en: [
        'Authored two peer-reviewed 2026 journal publications in Simtek and Infomatek covering AI forecasting and SME web information systems.',
        'Independent research and engineering across Go limit order books, Monte Carlo Bayesian simulation, and Solidity AMMs.',
      ],
      id: [
        'Menghasilkan dua publikasi jurnal ilmiah tahun 2026 di Simtek dan Infomatek terkait forecasting AI dan sistem informasi web UMKM.',
        'Mengembangkan riset dan proyek mandiri seputar limit order book berbasis Go, simulasi Bayesian Monte Carlo, dan AMM Solidity.',
      ],
    },
    tags: ['Information Systems', 'Databases', 'Software Architecture', 'Applied AI'],
  },
  {
    id: 'smait-al-kahfi',
    code: 'LOG-03',
    kind: 'education',
    title: {
      en: 'High School',
      id: 'Sekolah Menengah Atas',
    },
    organization: 'SMAIT Al-Kahfi',
    period: {
      en: '2021 - 2024',
      id: '2021 - 2024',
    },
    location: 'Indonesia',
    summary: {
      en: 'Completed senior high school education prior to pursuing Information Systems at Universitas Sriwijaya.',
      id: 'Menyelesaikan pendidikan sekolah menengah atas sebelum melanjutkan studi S1 Sistem Informasi di Universitas Sriwijaya.',
    },
    bullets: {
      en: [
        'Built strong analytical and mathematical foundations supporting university-level computer science, data science, and quantitative engineering.',
      ],
      id: [
        'Membangun fondasi analitis dan matematika sebagai dasar studi ilmu komputer, data science, dan rekayasa kuantitatif di perguruan tinggi.',
      ],
    },
    tags: ['High School', 'Class of 2024'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'hftbacktest-baseline',
    caseCode: 'FILE-01',
    title: 'hftbacktest-baseline',
    subtitle: {
      en: 'Deterministic HFT Limit Order Book & Backtesting Engine',
      id: 'Mesin Backtesting & Limit Order Book HFT Deterministik',
    },
    year: '2026',
    featured: true,
    featuredRank: 1,
    domains: ['quant', 'software'],
    primaryLanguage: 'Go',
    stack: ['Go', 'Python', 'TCP Binary IPC', 'Limit Order Book', 'Bitmap Index'],
    repoUrl: 'https://github.com/nemo414/hftbacktest-baseline',
    badgeLabel: {
      en: 'FEATURED // 01',
      id: 'UNGGULAN // 01',
    },
    summary: {
      en: 'A deterministic HFT backtesting baseline that strictly isolates the hot matching path in Go from strategy generation and PnL analytics in Python.',
      id: 'Baseline backtesting HFT deterministik yang memisahkan jalur panas matching engine di Go dari strategi dan analitik PnL di Python.',
    },
    problem: {
      en: 'High-frequency simulations often lose determinism and incur garbage-collection jitter when order matching, networking, and strategy analytics share one runtime.',
      id: 'Simulasi frekuensi tinggi sering kehilangan determinisme dan terkena jitter garbage collection ketika matching, transport, dan analitik strategi bercampur dalam satu runtime.',
    },
    architecture: {
      en: [
        'Price-ladder array mapping priceTicks directly to indices (priceTicks - minPriceTicks) for deterministic memory locality.',
        'Hash map orderID -> *Order paired with doubly linked FIFO price levels for O(1) add, head removal, and cancel.',
        'Hierarchical bitmap index tracking active price levels; best bid/ask lookup runs in bounded log_64(range) word steps.',
        'Intrusive Order structs with sync.Pool, bounded single-writer goroutine inbox, and fixed-size 26/34-byte binary TCP IPC frames linked to a Python market-maker simulator.',
      ],
      id: [
        'Array price-ladder yang memetakan priceTicks langsung ke indeks (priceTicks - minPriceTicks) untuk lokalitas memori yang deterministik.',
        'Hash map orderID -> *Order dengan doubly linked list FIFO per level harga agar add, remove head, dan cancel berjalan O(1).',
        'Bitmap bertingkat untuk melacak harga aktif; pencarian best bid/ask hanya menyentuh log_64(range) word.',
        'Struct Order intrusif dengan sync.Pool, single-writer goroutine dengan bounded inbox, serta frame TCP biner fixed-size 26/34 byte yang terhubung ke simulator market maker Python.',
      ],
    },
    highlights: {
      en: [
        'Clean hot-path separation between matching daemon (cmd/hftd) and Python PnL harness (strategy_pump.py).',
        'Practical O(1) data-structure design engineered specifically for deterministic replay.',
      ],
      id: [
        'Pemisahan bersih antara daemon matching (cmd/hftd) dan harness PnL Python (strategy_pump.py).',
        'Desain struktur data O(1) praktis untuk replay simulasi yang konsisten.',
      ],
    },
  },
  {
    slug: 'simulasi-audit-benford',
    caseCode: 'FILE-02',
    title: 'simulasi-audit-benford',
    subtitle: {
      en: "Monte Carlo Tax Audit Simulator (Benford's Law & Game Theory)",
      id: 'Simulasi Audit Pajak Monte Carlo (Hukum Benford & Game Theory)',
    },
    year: '2026',
    featured: true,
    featuredRank: 2,
    domains: ['data-science', 'quant'],
    primaryLanguage: 'Python',
    stack: ['Python', 'NumPy', 'SciPy', 'Matplotlib', 'Monte Carlo', 'Bayes'],
    repoUrl: 'https://github.com/nemo414/simulasi-audit-benford',
    badgeLabel: {
      en: 'FEATURED // 02',
      id: 'UNGGULAN // 02',
    },
    summary: {
      en: 'Monte Carlo adaptive audit simulation combining Benford’s Law anomalies, inspection-game incentives, audit budget allocation, and Bayesian belief updates on synthetic data.',
      id: 'Simulasi Monte Carlo pemeriksaan pajak adaptif yang menggabungkan Hukum Benford, inspection game, alokasi anggaran audit, dan pembaruan Bayes pada data sintetis.',
    },
    problem: {
      en: 'Static audit targeting under constrained budgets allows strategic non-compliance to adapt; policymakers need reproducible comparisons of adaptive prioritization rules.',
      id: 'Target audit statis di bawah keterbatasan anggaran rentan dihindari secara strategis; diperlukan perbandingan yang dapat direproduksi untuk strategi prioritas adaptif.',
    },
    architecture: {
      en: [
        'Multi-period synthetic simulation loop running strategy comparisons, learning trajectories, and deterrence assumptions.',
        'Shared JSON experiment snapshot ensuring identical underlying values across generated tables, charts, and the accompanying UEC LOGIKA UI 2026 essay.',
        'Automated CLI exporter (--hanya-output or full rerun) producing 5 CSV summary tables (aggregate, paired diffs, period averages, AUC/FPR diagnostics, main scenario).',
        'Generates 7 diagnostic PNG visualizations covering precision, inter-period learning, budget sensitivity, stress testing, and adaptation.',
      ],
      id: [
        'Loop simulasi sintetis multi-periode untuk perbandingan strategi, kurva pembelajaran antarperiode, dan asumsi efek jera.',
        'Satu snapshot JSON eksperimen yang dipakai bersama agar seluruh tabel, grafik, dan esai UEC LOGIKA UI 2026 selalu sinkron.',
        'Eksporter CLI otomatis (--hanya-output atau rerun penuh) yang menghasilkan 5 tabel CSV (agregat, selisih berpasangan, rata-rata periode, diagnostik AUC/FPR, skenario utama).',
        'Menghasilkan 7 grafik diagnostik PNG mencakup presisi, pembelajaran antarperiode, sensitivitas anggaran, uji tekanan, dan adaptasi.',
      ],
    },
    highlights: {
      en: [
        'Built as reproducible supporting codebase for the UEC LOGIKA UI 2026 competition essay.',
        'Strictly documented synthetic assumptions (NumPy 2.3, SciPy 1.17, Matplotlib 3.10).',
      ],
      id: [
        'Kode pendukung yang dapat direproduksi untuk esai kompetisi UEC LOGIKA UI 2026.',
        'Asumsi parameter sintetis terdokumentasi transparan (NumPy 2.3, SciPy 1.17, Matplotlib 3.10).',
      ],
    },
  },
  {
    slug: 'Retail-SIM-with-AI-Forecasting',
    caseCode: 'FILE-03',
    title: 'Retail-SIM-with-AI-Forecasting',
    subtitle: {
      en: 'AI-Based Retail Management System & Demand Forecasting',
      id: 'Sistem Informasi Retail Berbasis AI & Forecasting Permintaan',
    },
    year: '2026',
    featured: true,
    featuredRank: 3,
    domains: ['data-science', 'software'],
    primaryLanguage: 'Python',
    stack: ['Python', 'XGBoost', 'Holt-Winters', 'Node.js', 'Docker'],
    repoUrl: 'https://github.com/nemo414/Retail-SIM-with-AI-Forecasting',
    badgeLabel: {
      en: 'FEATURED // 03',
      id: 'UNGGULAN // 03',
    },
    summary: {
      en: 'Integrated retail store management information system combining operational transaction records with XGBoost and Holt-Winters demand forecasting for order recommendations.',
      id: 'Sistem informasi manajemen toko retail terintegrasi yang memadukan pencatatan transaksi dengan forecasting permintaan XGBoost dan Holt-Winters untuk rekomendasi pesanan.',
    },
    problem: {
      en: 'Small and mid-scale retail stores frequently rely on guesswork for restocking, creating alternating stockouts and overstock costs.',
      id: 'Toko retail skala kecil-menengah sering mengandalkan perkiraan manual saat restock sehingga menimbulkan risiko kehabisan stok atau penumpukan barang.',
    },
    architecture: {
      en: [
        'Modular repository separating data pipelines (data/), ML forecasting notebooks and models (ml/), backend server (server/), and documentation (docs/).',
        'Combines gradient-boosted regression (XGBoost) with classical time-series smoothing (Holt-Winters) for demand estimation.',
        'Docker Compose development environment enabling consistent local orchestration between backend services and ML workflows.',
      ],
      id: [
        'Struktur repositori modular memisahkan pipeline data (data/), model forecasting ML (ml/), backend server (server/), dan dokumentasi (docs/).',
        'Menggabungkan regresi gradient-boosted (XGBoost) dengan smoothing time-series klasik (Holt-Winters) untuk estimasi permintaan.',
        'Lingkungan Docker Compose agar orkestrasi layanan backend dan eksperimen ML tetap konsisten.',
      ],
    },
    highlights: {
      en: [
        'Accompanies peer-reviewed publication in Simtek: Jurnal Sistem Informasi dan Teknik Komputer (2026).',
        'End-to-end bridge between business information systems and statistical ML forecasting.',
      ],
      id: [
        'Menjadi bagian dari publikasi ilmiah di Simtek: Jurnal Sistem Informasi dan Teknik Komputer (2026).',
        'Menjembatani sistem informasi bisnis langsung dengan forecasting ML statistik.',
      ],
    },
  },
  {
    slug: 'constant-product-amm',
    caseCode: 'FILE-04',
    title: 'constant-product-amm',
    subtitle: {
      en: 'Solidity Two-Token Constant-Product AMM (x · y = k)',
      id: 'Smart Contract Constant-Product AMM Dua Token (x · y = k)',
    },
    year: '2026',
    featured: false,
    domains: ['quant', 'software'],
    primaryLanguage: 'Solidity',
    stack: ['Solidity', 'Hardhat', 'JavaScript', 'Docker', 'Sepolia'],
    repoUrl: 'https://github.com/nemo414/constant-product-amm',
    badgeLabel: {
      en: 'DEFI // AMM',
      id: 'DEFI // AMM',
    },
    summary: {
      en: 'A Hardhat smart-contract suite implementing a two-token constant-product Automated Market Maker (x · y = k) with full safety invariants and integration tests.',
      id: 'Rangkaian smart contract Hardhat yang mengimplementasikan Automated Market Maker constant-product (x · y = k) dua token beserta pengujian integrasi menyeluruh.',
    },
    problem: {
      en: 'Building decentralized liquidity pools requires strict invariant preservation, safe rounding direction, slippage bounds, and resilience against token donation or reentrancy attacks.',
      id: 'Membangun liquidity pool terdesentralisasi menuntut penjagaan invarian k, arah pembulatan yang aman, proteksi slippage, serta ketahanan terhadap donasi token dan reentrancy.',
    },
    architecture: {
      en: [
        'AmmPool.sol implementing liquidity provisioning, LP shares, swap fees, slippage protection, reserve sync, and reentrancy guards alongside MockERC20.sol.',
        'Integration test suite (AmmPool.test.js) covering liquidity edge cases, swap math, rounding behavior, k-invariant growth, slippage, and donation recovery.',
        'Dockerized local Hardhat node plus scripted Sepolia testnet deployment pipeline writing deployed addresses to deployments/sepolia.json.',
      ],
      id: [
        'AmmPool.sol mengimplementasikan likuiditas, LP share, biaya swap, proteksi slippage, sinkronisasi reserve, dan reentrancy guard bersama MockERC20.sol.',
        'Suite uji integrasi (AmmPool.test.js) menguji likuiditas, perhitungan swap, pembulatan, pertumbuhan k, slippage, dan pemulihan donasi.',
        'Node Hardhat lokal berbasis Docker ditambah skrip deployment Sepolia yang mencatat alamat kontrak ke deployments/sepolia.json.',
      ],
    },
    highlights: {
      en: [
        'Verifies invariant monotonicity (x · y = k growth under fees) directly in automated tests.',
        'Clean environment configuration supporting isolated local nodes or Sepolia RPC.',
      ],
      id: [
        'Memverifikasi pertumbuhan monotonik invarian (x · y = k dengan fee) secara otomatis di pengujian.',
        'Konfigurasi lingkungan rapi untuk node lokal terisolasi maupun testnet Sepolia.',
      ],
    },
  },
  {
    slug: 'the-machine-poi',
    caseCode: 'FILE-05',
    title: 'the-machine-poi',
    subtitle: {
      en: 'Local Face-Recognition Surveillance HUD (Person of Interest)',
      id: 'HUD Pengenalan Wajah Lokal (Terinspirasi Person of Interest)',
    },
    year: '2026',
    featured: false,
    domains: ['software', 'data-science'],
    primaryLanguage: 'Python',
    stack: ['Python', 'Computer Vision', 'OpenCV', 'CSV Logging'],
    repoUrl: 'https://github.com/nemo414/the-machine-poi',
    badgeLabel: {
      en: 'CV // HUD',
      id: 'CV // HUD',
    },
    summary: {
      en: 'A low-budget local webcam recognition HUD inspired by The Machine in Person of Interest, designed with privacy-aware local processing and neutral UNKNOWN tagging.',
      id: 'HUD pengenalan wajah lokal berbiaya rendah terinspirasi The Machine di Person of Interest, diproses lokal dengan penandaan netral UNKNOWN.',
    },
    problem: {
      en: 'Wanted to explore real-time face matching and tactical HUD overlays locally without relying on external cloud APIs or storing intrusive camera snapshots.',
      id: 'Mengeksplorasi pencocokan wajah real-time dan overlay HUD taktis secara lokal tanpa API cloud eksternal atau penyimpanan foto deteksi.',
    },
    architecture: {
      en: [
        'CLI runner (comvi/machine_hud.py) supporting both single-admin reference photo (--admin) and multi-identity folder registries (--known-dir).',
        'Conservative labeling semantics: unmatched faces are tagged neutrally as UNKNOWN rather than treated as threats.',
        'Throttled CSV telemetry (events.csv) logging only local timestamps and labels (at most once per 30s per identity) with no captured frames saved.',
      ],
      id: [
        'CLI runner (comvi/machine_hud.py) mendukung mode satu foto admin (--admin) maupun direktori multi-identitas (--known-dir).',
        'Semantik label konservatif: wajah yang tidak cocok ditandai netral sebagai UNKNOWN, bukan ancaman.',
        'Telemetri CSV ter-throttle (events.csv) yang hanya mencatat waktu lokal dan label (maksimal sekali per 30 detik) tanpa menyimpan foto.',
      ],
    },
    highlights: {
      en: [
        '100% local execution with explicit opt-out (--no-event-log) and mirrored webcam display.',
        'Source of the portrait workflow behind this very portfolio’s detective-machine aesthetic.',
      ],
      id: [
        'Eksekusi 100% lokal dengan opsi nonaktif log (--no-event-log) dan mode cermin webcam.',
        'Terinspirasi langsung menjadi bagian dari estetika investigasi di portofolio ini.',
      ],
    },
  },
  {
    slug: 'chessmaster',
    caseCode: 'FILE-06',
    title: 'chessmaster',
    subtitle: {
      en: 'Native Android Chess Application',
      id: 'Aplikasi Catur Android Native',
    },
    year: '2026',
    featured: false,
    domains: ['software'],
    primaryLanguage: 'Java',
    stack: ['Java', 'Android SDK', 'Gradle Kotlin DSL'],
    repoUrl: 'https://github.com/nemo414/chessmaster',
    badgeLabel: {
      en: 'ANDROID // JAVA',
      id: 'ANDROID // JAVA',
    },
    summary: {
      en: 'A native Android chess game application engineered with Java and Gradle Kotlin DSL.',
      id: 'Aplikasi permainan catur Android native yang dibangun dengan Java dan Gradle Kotlin DSL.',
    },
    problem: {
      en: 'Implementing turn-based board state, rule enforcement, and interactive UI cleanly within the native Android activity lifecycle.',
      id: 'Mengimplementasikan state papan berbasis giliran, aturan permainan, dan antarmuka interaktif secara rapi pada lifecycle Android native.',
    },
    architecture: {
      en: [
        'Standard Android Gradle Kotlin-DSL project structure (app/, build.gradle.kts, settings.gradle.kts).',
        'Java codebase structuring board interactions and mobile UI rendering cleanly inside Android Studio.',
      ],
      id: [
        'Struktur proyek Android standar berbasis Gradle Kotlin DSL (app/, build.gradle.kts, settings.gradle.kts).',
        'Basis kode Java yang menata interaksi papan serta rendering antarmuka mobile di Android Studio.',
      ],
    },
    highlights: {
      en: [
        'Demonstrates cross-platform software breadth beyond web and Python systems.',
        'Open-source repository ready for local Gradle build.',
      ],
      id: [
        'Menunjukkan cakupan rekayasa perangkat lunak lintas platform di luar web dan Python.',
        'Repositori terbuka siap build langsung lewat Gradle.',
      ],
    },
  },
  {
    slug: 'rekagizi-mbg',
    caseCode: 'FILE-07',
    title: 'REKAGIZI MBG',
    subtitle: {
      en: 'Nutrition Fulfillment Service Management System (SPPG Sungai Selayur 1)',
      id: 'Sistem Informasi Manajemen SPPG Sungai Selayur 1 (Badan Gizi Nasional)',
    },
    year: '2026',
    featured: false,
    domains: ['software', 'data-science'],
    primaryLanguage: 'TypeScript',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'RBAC', 'Management IS'],
    liveUrl: 'https://makan-bergizi-gratis-nine.vercel.app/',
    badgeLabel: {
      en: 'TEAM // WEB IS',
      id: 'TIM // SIM WEB',
    },
    summary: {
      en: 'Multi-role operations dashboard built for SPPG Sungai Selayur 1 covering 7 operational roles, master data readiness checks, BGN SOP compliance, and activity audit logs.',
      id: 'Dashboard operasional multi-peran untuk SPPG Sungai Selayur 1 mencakup 7 peran operasional, kesiapan data master, checklist SOP BGN, dan log aktivitas sistem.',
    },
    problem: {
      en: 'Coordinating nutritionists, kitchen leads, accountants, suppliers, distribution teams, and school PICs requires strict master-data tracking and clear role separation.',
      id: 'Koordinasi ahli gizi, kepala dapur, akuntan, pemasok, tim distribusi, dan guru PIC sekolah memerlukan pelacakan data master yang rapi serta pemisahan peran yang jelas.',
    },
    architecture: {
      en: [
        'Role-based admin dashboard monitoring active accounts across 7 roles (System Admin, Nutritionist, Accountant, Kitchen Lead, Field Assistant, Distribution Team, School PIC).',
        'Master data readiness module validating recipient locations, categories, portion standards, ingredients, suppliers, budget parameters, and BGN SOP checklists.',
        'Automated backup status monitoring, security failed-login counters, and full activity audit trail.',
      ],
      id: [
        'Dashboard admin berbasis peran yang memantau akun aktif di 7 peran (Administrator Sistem, Ahli Gizi, Akuntan, Kepala Dapur, Asisten Lapangan, Tim Distribusi, Guru PIC).',
        'Modul kelengkapan data master untuk lokasi penerima, kategori, standar porsi, daftar bahan, pemasok, parameter PAGU, dan checklist SOP BGN.',
        'Pemantauan status backup otomatis, metrik audit keamanan login, serta catatan log aktivitas sistem.',
      ],
    },
    highlights: {
      en: [
        'Contributed as Frontend Developer designing and implementing the admin dashboard and operational workflows.',
        'Deployed on Vercel with real-time master-data completeness indicators.',
      ],
      id: [
        'Berkontribusi sebagai Frontend Developer dalam merancang dan membangun antarmuka dashboard admin serta alur operasional.',
        'Di-deploy di Vercel dengan indikator kelengkapan data master secara langsung.',
      ],
    },
  },
  {
    slug: 'siperla-fasilkom',
    caseCode: 'FILE-08',
    title: 'SIPERLA FASILKOM',
    subtitle: {
      en: 'Equipment Lending Information System (Faculty of Computer Science)',
      id: 'Sistem Informasi Peminjaman Peralatan (FASILKOM Universitas Sriwijaya)',
    },
    year: '2026',
    featured: false,
    domains: ['software'],
    primaryLanguage: 'TypeScript',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'RBAC', 'Information Systems'],
    badgeLabel: {
      en: 'CAMPUS // PORTAL',
      id: 'KAMPUS // PORTAL',
    },
    summary: {
      en: 'Internal campus equipment lending portal for the Faculty of Computer Science, Universitas Sriwijaya, supporting Logistics & BMN staff role authentication and asset tracking.',
      id: 'Portal internal peminjaman peralatan Fakultas Ilmu Komputer Universitas Sriwijaya dengan autentikasi peran Logistik & BMN dan manajemen peminjaman aset.',
    },
    problem: {
      en: 'Manual paper-based equipment borrowing across faculty rooms and events makes asset availability hard to track and slows approval workflows.',
      id: 'Peminjaman peralatan secara manual di lingkungan fakultas menyulitkan pelacakan ketersediaan aset dan memperlambat proses persetujuan.',
    },
    architecture: {
      en: [
        'Dedicated internal staff portal with role-scoped login (Logistics & BMN and related faculty administration roles).',
        'Structured inventory borrowing flow built around campus asset management procedures.',
      ],
      id: [
        'Portal internal khusus pengurus dengan login berbasis peran (Logistik & BMN serta peran administrasi fakultas terkait).',
        'Alur peminjaman inventaris terstruktur mengikuti prosedur pengelolaan aset kampus.',
      ],
    },
    highlights: {
      en: [
        'Designed clean split-screen campus portal UI tailored for Faculty of Computer Science operations.',
        'Documented as part of an applied Information Systems engineering project.',
      ],
      id: [
        'Merancang antarmuka portal kampus split-screen yang bersih untuk operasional Fakultas Ilmu Komputer.',
        'Terdokumentasi sebagai bagian dari proyek rekayasa Sistem Informasi terapan.',
      ],
    },
  },
  {
    slug: 'code-of-the-mystery',
    caseCode: 'FILE-09',
    title: 'Code of the Mystery',
    subtitle: {
      en: 'Gamified Coding RPG Mobile Application (Kotlin Android)',
      id: 'Aplikasi Mobile RPG Belajar Pemrograman (Kotlin Android)',
    },
    year: '2026',
    featured: false,
    domains: ['software'],
    primaryLanguage: 'Kotlin',
    stack: ['Kotlin', 'Android SDK', 'Gamification', 'RPG Progression', 'Mobile UI'],
    repoUrl: 'https://github.com/akira4n/code-of-the-mistery',
    badgeLabel: {
      en: 'ANDROID // KOTLIN',
      id: 'ANDROID // KOTLIN',
    },
    summary: {
      en: 'Story-driven Android RPG game built in Kotlin that teaches programming logic (such as Python branching if/elif/else) through 7 interactive chapters, XP leveling, badges, loadouts, and leaderboards.',
      id: 'Game RPG Android berbasis cerita yang dibangun dengan Kotlin untuk melatih logika pemrograman (seperti percabangan if/elif/else) melalui 7 chapter interaktif, sistem XP, badge, loadout, dan peringkat.',
    },
    problem: {
      en: 'Introductory programming exercises often feel dry and disconnected; wrapping core logic drills inside an RPG mission loop improves learner retention and motivation.',
      id: 'Latihan dasar pemrograman sering terasa kaku; membungkus latihan logika inti ke dalam alur misi RPG membantu meningkatkan retensi dan motivasi belajar.',
    },
    architecture: {
      en: [
        'Native Kotlin Android application featuring player progression (levels, XP bars, points, leaderboard ranks, and unlockable badges).',
        'Structured 7-chapter campaign map with active mission briefings, in-app Codex reference, item loadouts, and reward redemption screens.',
      ],
      id: [
        'Aplikasi Android native berbasis Kotlin dengan sistem progresi pemain (level, XP bar, poin, peringkat, dan koleksi badge).',
        'Peta kampanye 7 chapter terstruktur lengkap dengan briefing misi aktif, referensi Codex, slot loadout item, dan halaman redeem hadiah.',
      ],
    },
    highlights: {
      en: [
        'Collaborative Kotlin Android game project with dark cyberpunk-mystery mobile UI.',
        'Open-source team repository available on GitHub.',
      ],
      id: [
        'Proyek kolaborasi game Android Kotlin dengan antarmuka mobile bertema misteri-cyberpunk.',
        'Repositori tim terbuka tersedia di GitHub.',
      ],
    },
  },
  {
    slug: 'nemolabs-trading-journal',
    caseCode: 'FILE-10',
    title: 'nemolabs-trading-journal',
    subtitle: {
      en: 'Quantitative Trading Journal, Bybit WebSocket Hub & Backtesting Suite',
      id: 'Jurnal Trading Kuantitatif, Hub WebSocket Bybit & Suite Backtesting',
    },
    year: '2026',
    featured: true,
    featuredRank: 4,
    domains: ['quant', 'data-science', 'software'],
    primaryLanguage: 'Python / TS',
    stack: ['Python', 'TypeScript', 'Bybit WS', 'Backtesting', 'Docker'],
    repoUrl: 'https://github.com/nemo414/nemolabs-trading-journal',
    badgeLabel: {
      en: 'FEATURED // QUANT',
      id: 'UNGGULAN // QUANT',
    },
    summary: {
      en: 'Full-stack quantitative trading terminal and journal featuring live Bybit WebSocket sync, global market Session & Flow Map (New York, London, Tokyo, Singapore), WIB profit calendar, screener, analytics, and backtesting tools.',
      id: 'Terminal dan jurnal trading kuantitatif full-stack dengan sinkronisasi live WebSocket Bybit, peta Session & Flow pasar global (New York, London, Tokyo, Singapore), kalender profit WIB, screener, analitik, dan backtesting.',
    },
    problem: {
      en: 'Active quantitative traders often juggle fragmented spreadsheets, exchange dashboards, and standalone backtest scripts without a unified live execution and PnL review workspace.',
      id: 'Trader kuantitatif sering harus berpindah antara spreadsheet, dashboard exchange, dan skrip backtest terpisah tanpa satu ruang kerja terpadu untuk memantau sesi live dan evaluasi PnL.',
    },
    architecture: {
      en: [
        'Python backend services paired with a TypeScript web frontend and Dockerized deployment workflow.',
        'Real-time Bybit WebSocket feed powering live balance sync, session activity indicators, and an interactive world Session & Flow Map.',
        'Six dedicated modules: Overview, Analytics, Journal, Tools, Screener, and Backtest alongside a daily WIB Profit Calendar.',
      ],
      id: [
        'Layanan backend Python yang dipadukan dengan antarmuka web TypeScript dan konfigurasi Docker.',
        'Koneksi live WebSocket Bybit untuk sinkronisasi saldo, indikator sesi pasar aktif, serta peta interaktif Session & Flow global.',
        'Enam modul terintegrasi: Overview, Analytics, Journal, Tools, Screener, dan Backtest dilengkapi Kalender Profit harian (WIB).',
      ],
    },
    highlights: {
      en: [
        'Bridges live exchange telemetry (Bybit WS) with structured post-trade journaling and backtesting.',
        'Custom dark quant terminal UI designed for fast daily PnL and session-overlap inspection.',
      ],
      id: [
        'Menghubungkan telemetri exchange real-time (Bybit WS) dengan pencatatan jurnal dan backtesting terstruktur.',
        'Antarmuka terminal quant gelap yang dirancang khusus untuk evaluasi PnL harian dan overlap sesi pasar.',
      ],
    },
  },
  {
    slug: 'loftin',
    caseCode: 'FILE-11',
    title: 'Loftin',
    subtitle: {
      en: 'Interactive 3D Cozy Study Room & Focus Productivity Web App',
      id: 'Ruang Belajar 3D Interaktif & Aplikasi Fokus Produktivitas',
    },
    year: '2026',
    featured: true,
    featuredRank: 5,
    domains: ['software'],
    primaryLanguage: 'TypeScript',
    stack: ['Next.js', 'Three.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://loftin-ten.vercel.app/',
    badgeLabel: {
      en: 'FEATURED // 3D WEB',
      id: 'UNGGULAN // WEB 3D',
    },
    summary: {
      en: 'Immersive 3D virtual study room web application combining a customizable desk environment and day/night lighting with four structured focus techniques: Pomodoro, Flowtime, Feynman, and Active Recall.',
      id: 'Aplikasi web ruang belajar virtual 3D interaktif yang memadukan lingkungan meja belajar dengan pencahayaan siang/malam serta empat metode fokus terstruktur: Pomodoro, Flowtime, Feynman, dan Active Recall.',
    },
    problem: {
      en: 'Plain countdown timers often fail to create a calm deep-work atmosphere; pairing study timers with an interactive 3D workspace makes lock-in sessions more engaging and sustainable.',
      id: 'Timer belajar biasa sering terasa membosankan untuk deep work; memadukan metode fokus dengan ruang kerja 3D interaktif membuat sesi belajar lebih nyaman dan konsisten.',
    },
    architecture: {
      en: [
        'Interactive 3D loft room scene with dynamic Day/Night lighting modes, multi-camera angles, ambient sound controls, task panel, and avatar customization.',
        'Built-in multi-mode focus engine supporting Pomodoro (25/5, 50/10), Flowtime, Feynman, and Active Recall workflows.',
      ],
      id: [
        'Ruang belajar 3D interaktif dengan mode pencahayaan Siang/Malam, sudut kamera fleksibel, kontrol suara ambient, panel tugas, dan kustomisasi avatar.',
        'Mesin fokus multi-mode bawaan yang mendukung alur kerja Pomodoro (25/5, 50/10), Flowtime, Feynman, dan Active Recall.',
      ],
    },
    highlights: {
      en: [
        'Live deployed 3D web productivity app hosted on Vercel.',
        'Blends real-time 3D scene rendering with clean minimal HUD controls.',
      ],
      id: [
        'Aplikasi produktivitas web 3D yang sudah live di Vercel.',
        'Memadukan rendering 3D real-time dengan kontrol HUD yang bersih dan intuitif.',
      ],
    },
  },
];

export const WEB_SHOWCASE: WebsiteShowcaseItem[] = [
  {
    id: 'para-laundry',
    code: 'WEB-01',
    title: 'Para Laundry',
    domain: 'para-laundry.vercel.app',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    subtitle: {
      en: 'Web-based laundry service information system for SMEs in Indralaya with order tracking, service catalog, and pricing. Featured in Infomatek (2026).',
      id: 'Sistem informasi layanan laundry berbasis web untuk UMKM di Indralaya dengan pelacakan pesanan, katalog layanan, dan daftar harga. Dipublikasikan di Infomatek (2026).',
    },
    screenshotSrc: '/images/showcase/para-laundry.webp',
    liveUrl: 'https://para-laundry.vercel.app/',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Vercel'],
  },
  {
    id: 'berkode',
    code: 'WEB-02',
    title: 'BerKode',
    domain: 'berkode.vercel.app',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    subtitle: {
      en: 'Digital agency landing page and service showcase offering web development, app engineering, and UI/UX design for SMEs and startups in Palembang.',
      id: 'Landing page dan profil layanan digital agency untuk jasa pembuatan website, aplikasi, serta desain UI/UX bagi UMKM dan startup di Palembang.',
    },
    screenshotSrc: '/images/showcase/berkode.webp',
    liveUrl: 'https://berkode.vercel.app/',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'UI/UX', 'Vercel'],
  },
  {
    id: 'indralaya-fitpulse',
    code: 'WEB-03',
    title: 'Indralaya FitPulse',
    domain: 'indralayafitpulse.vercel.app',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    subtitle: {
      en: 'Campus fitness center web platform at Universitas Sriwijaya featuring virtual facility tours, training zones, equipment catalog, schedules, and membership plans.',
      id: 'Platform web pusat kebugaran kampus di Universitas Sriwijaya lengkap dengan virtual tour fasilitas, zona latihan, katalog alat, jadwal, dan paket keanggotaan.',
    },
    screenshotSrc: '/images/showcase/indralaya-fitpulse.webp',
    liveUrl: 'https://indralayafitpulse.vercel.app/',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Virtual Tour', 'Vercel'],
  },
  {
    id: 'makan-bergizi-gratis',
    code: 'WEB-04',
    title: 'REKAGIZI MBG',
    domain: 'makan-bergizi-gratis-nine.vercel.app',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    subtitle: {
      en: 'Multi-role operations dashboard for SPPG Sungai Selayur 1 (Badan Gizi Nasional) tracking 7 operational roles, master data readiness, BGN SOP checklists, and backups.',
      id: 'Dashboard operasional multi-peran untuk SPPG Sungai Selayur 1 (Badan Gizi Nasional) dengan pemantauan 7 peran, kesiapan data master, checklist SOP BGN, dan backup.',
    },
    screenshotSrc: '/images/showcase/makan-bergizi-gratis.webp',
    liveUrl: 'https://makan-bergizi-gratis-nine.vercel.app/',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'RBAC', 'Vercel'],
  },
  {
    id: 'sim-ritel-ai',
    code: 'WEB-05',
    title: 'SIM Ritel AI',
    domain: 'github.com/nemo414/Retail-SIM-with-AI-Forecasting',
    role: { en: 'Contributor · Frontend & AI', id: 'Kontributor · Frontend & AI' },
    subtitle: {
      en: 'Role-based web portal (Admin & Cashier) for the AI-driven retail management system combining transaction workflows with XGBoost and Holt-Winters demand forecasting.',
      id: 'Portal web berbasis peran (Admin & Kasir) untuk sistem manajemen ritel berbasis AI yang menggabungkan transaksi dengan forecasting permintaan XGBoost dan Holt-Winters.',
    },
    screenshotSrc: '/images/showcase/sim-ritel-ai.webp',
    repoUrl: 'https://github.com/nemo414/Retail-SIM-with-AI-Forecasting',
    stack: ['Next.js', 'Python', 'XGBoost', 'Holt-Winters', 'Docker'],
  },
  {
    id: 'siperla',
    code: 'WEB-06',
    title: 'SIPERLA FASILKOM',
    domain: 'internal-portal // archive',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    subtitle: {
      en: 'Internal equipment lending portal for Faculty of Computer Science, Universitas Sriwijaya with Logistics & BMN role-based sign-in and asset management workflow.',
      id: 'Portal internal peminjaman peralatan Fakultas Ilmu Komputer Universitas Sriwijaya dengan login peran Logistik & BMN dan alur manajemen aset.',
    },
    screenshotSrc: '/images/showcase/siperla.webp',
    stack: ['Web Portal', 'UI/UX', 'Role Auth', 'Information Systems'],
  },
  {
    id: 'kicau-flights',
    code: 'WEB-07',
    title: 'kicau.com',
    domain: 'flight-booking // archive',
    role: { en: 'Frontend Developer', id: 'Frontend Developer' },
    subtitle: {
      en: 'Flight search and booking web interface featuring route selection, multi-day fare comparison cards, airline filtering, and direct booking flow.',
      id: 'Antarmuka web pencarian dan pemesanan tiket pesawat dengan pemilih rute, perbandingan harga harian, filter maskapai, dan alur pemesanan langsung.',
    },
    screenshotSrc: '/images/showcase/kicau.webp',
    stack: ['React', 'Tailwind CSS', 'Booking UI', 'Frontend'],
  },
  {
    id: 'birthday-20th',
    code: 'WEB-08',
    title: 'Interactive 20th Tribute',
    domain: 'creative-web // archive',
    role: { en: 'Creator · Frontend', id: 'Kreator · Frontend' },
    subtitle: {
      en: 'Custom interactive web storytelling experience with live time-together counter, atmospheric visual composition, and smooth scroll choreography.',
      id: 'Pengalaman web storytelling interaktif khusus dengan penghitung waktu real-time, komposisi visual atmosferik, dan animasi scroll yang halus.',
    },
    screenshotSrc: '/images/showcase/birthday-20th.webp',
    stack: ['Frontend', 'Interactive UI', 'Scroll Storytelling', 'CSS Motion'],
  },
  {
    id: 'code-of-the-mystery',
    code: 'APP-09',
    title: 'Code of the Mystery',
    domain: 'github.com/akira4n/code-of-the-mistery',
    role: { en: 'Contributor · Android', id: 'Kontributor · Android' },
    subtitle: {
      en: 'Gamified Kotlin Android RPG app for learning programming logic through 7 mission chapters, XP progression, Codex reference, item loadouts, and rankings.',
      id: 'Aplikasi RPG Android berbasis Kotlin untuk belajar logika pemrograman melalui 7 chapter misi, progresi XP, referensi Codex, loadout item, dan peringkat.',
    },
    screenshotSrc: '/images/showcase/code-of-the-mystery.webp',
    repoUrl: 'https://github.com/akira4n/code-of-the-mistery',
    isMobile: true,
    stack: ['Kotlin', 'Android', 'RPG Game', 'Gamification'],
  },
  {
    id: 'nemolabs-trading-journal',
    code: 'WEB-10',
    title: 'Nemolabs Trading Journal',
    domain: 'github.com/nemo414/nemolabs-trading-journal',
    role: { en: 'Creator · Quant & Full-Stack', id: 'Kreator · Quant & Full-Stack' },
    subtitle: {
      en: 'Quantitative trading terminal with live Bybit WebSocket sync, global Session & Flow Map (NY, London, Tokyo, Singapore), WIB Profit Calendar, Screener, Analytics, and Backtest.',
      id: 'Terminal trading kuantitatif dengan sinkronisasi live WebSocket Bybit, peta Session & Flow global (NY, London, Tokyo, Singapore), Kalender Profit WIB, Screener, Analytics, dan Backtest.',
    },
    screenshotSrc: '/images/showcase/nemolabs-trading-journal.webp',
    repoUrl: 'https://github.com/nemo414/nemolabs-trading-journal',
    stack: ['Python', 'TypeScript', 'Bybit WS', 'Backtest', 'Docker'],
  },
  {
    id: 'loftin',
    code: 'WEB-11',
    title: 'Loftin',
    domain: 'loftin-ten.vercel.app',
    role: { en: 'Creator · 3D & Full-Stack', id: 'Kreator · 3D & Full-Stack' },
    subtitle: {
      en: 'Interactive 3D cozy study room web app featuring Day/Night lighting, customizable workspace, ambient audio, and 4 study modes (Pomodoro, Flowtime, Feynman, Active Recall).',
      id: 'Aplikasi web ruang belajar 3D interaktif dengan mode pencahayaan Siang/Malam, kustomisasi ruang, suara ambient, dan 4 mode fokus (Pomodoro, Flowtime, Feynman, Active Recall).',
    },
    screenshotSrc: '/images/showcase/loftin.webp',
    liveUrl: 'https://loftin-ten.vercel.app/',
    stack: ['Next.js', 'Three.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
  },
];

export const KAGGLE_HIGHLIGHT = {
  competition: 'Kaggriculture',
  rank: '#18',
  medal: 'GOLD MEDAL',
  score: '3026.3',
  handle: 'alidzaki',
  profileUrl: 'https://www.kaggle.com/alidzaki',
  screenshotSrc: '/images/showcase/kaggle-kaggriculture.webp',
  summary: {
    en: 'Placed Rank #18 (Gold Medal zone, score 3026.3) on the Kaggle Kaggriculture AI Agent competition leaderboard.',
    id: 'Meraih peringkat #18 (zona Gold Medal, skor 3026.3) pada leaderboard kompetisi AI Agent Kaggriculture di Kaggle.',
  },
} as const;

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'simtek-2026',
    code: 'PUB-01',
    year: '2026',
    venue: 'Simtek: Jurnal Sistem Informasi dan Teknik Komputer',
    title:
      'Design and Development of an AI-Based Retail Store Management Information System for Demand Forecasting and Order Recommendation',
    roleNote: {
      en: 'Published Academic Paper · 2026',
      id: 'Publikasi Jurnal Ilmiah · 2026',
    },
    summary: {
      en: 'Integrates retail transaction management with AI-driven demand forecasting models (XGBoost and Holt-Winters) to deliver actionable restock order recommendations.',
      id: 'Mengintegrasikan manajemen transaksi toko retail dengan model forecasting permintaan berbasis AI (XGBoost dan Holt-Winters) untuk rekomendasi pemesanan stok.',
    },
    stack: ['XGBoost', 'Holt-Winters', 'Time-Series', 'Information Systems'],
    doi: '10.51876/simtek.v11i2.1897',
    doiUrl: 'https://doi.org/10.51876/simtek.v11i2.1897',
    relatedProjectSlug: 'Retail-SIM-with-AI-Forecasting',
  },
  {
    id: 'infomatek-2026',
    code: 'PUB-02',
    year: '2026',
    venue: 'Infomatek',
    title:
      'Design and Implementation of a Website-Based Laundry Service Information System for Laundry SMEs using the Waterfall Method',
    roleNote: {
      en: 'Published Academic Paper · 2026',
      id: 'Publikasi Jurnal Ilmiah · 2026',
    },
    summary: {
      en: 'Full-stack web information system built for laundry SMEs using Next.js, TypeScript, and MySQL, deployed on Vercel with automated GitHub CI/CD pipelines.',
      id: 'Sistem informasi web full-stack untuk UMKM laundry menggunakan Next.js, TypeScript, dan MySQL, di-deploy ke Vercel dengan integrasi CI/CD GitHub.',
    },
    stack: ['Next.js', 'TypeScript', 'MySQL', 'Vercel CI/CD', 'Waterfall'],
    doi: '10.23969/infomatek.v28i1.36729',
    doiUrl: 'https://doi.org/10.23969/infomatek.v28i1.36729',
    liveUrl: 'https://para-laundry.vercel.app/',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'quant-systems',
    code: 'SPEC-A',
    title: {
      en: 'Quant & Systems',
      id: 'Quant & Systems',
    },
    skills: [
      'Go',
      'Limit Order Books',
      'Monte Carlo Simulation',
      'Bayesian Updating',
      'Game Theory',
      'Solidity / AMM',
      'Binary IPC Protocols',
      'Competitive Programming',
    ],
  },
  {
    id: 'data-science',
    code: 'SPEC-B',
    title: {
      en: 'Data Science & ML',
      id: 'Data Science & ML',
    },
    skills: [
      'Python',
      'NumPy',
      'SciPy',
      'XGBoost',
      'Holt-Winters',
      'Matplotlib',
      'OpenCV / Computer Vision',
      'Statistical Diagnostics',
    ],
  },
  {
    id: 'software-web',
    code: 'SPEC-C',
    title: {
      en: 'Software & Web',
      id: 'Software & Web',
    },
    skills: [
      'TypeScript',
      'Next.js',
      'React',
      'Tailwind CSS',
      'Node.js',
      'MySQL',
      'Java (Android)',
      'Docker & Git CI/CD',
    ],
  },
];

export const NODE_LABELS: Record<
  NodeId,
  {
    index: string;
    short: LocalizedText;
    title: LocalizedText;
    ribbon: LocalizedText;
    cardSubtitle: LocalizedText;
  }
> = {
  profile: {
    index: '01',
    short: { en: 'PROFILE', id: 'PROFIL' },
    title: { en: 'Subject Profile', id: 'Profil Subjek' },
    ribbon: { en: 'SUBJECT // OPEN PROFILE ›', id: 'SUBJEK // BUKA PROFIL ›' },
    cardSubtitle: { en: 'ALI DZAKI · PALEMBANG', id: 'ALI DZAKI · PALEMBANG' },
  },
  experience: {
    index: '02',
    short: { en: 'EXPERIENCE', id: 'PENGALAMAN' },
    title: { en: 'Experience & Education', id: 'Pengalaman & Pendidikan' },
    ribbon: { en: 'EXPERIENCE // OPEN ›', id: 'PENGALAMAN // BUKA ›' },
    cardSubtitle: { en: 'PLN · UNIV. SRIWIJAYA · AL-KAHFI', id: 'PLN · UNIV. SRIWIJAYA · AL-KAHFI' },
  },
  projects: {
    index: '03',
    short: { en: 'PROJECTS', id: 'PROYEK' },
    title: { en: 'Project Case Files', id: 'Berkas Kasus Proyek' },
    ribbon: { en: 'CASE FILES // 11 ›', id: 'BERKAS PROYEK // 11 ›' },
    cardSubtitle: { en: 'QUANT · DS · SOFTWARE', id: 'QUANT · DS · SOFTWARE' },
  },
  research: {
    index: '04',
    short: { en: 'RESEARCH', id: 'RISET' },
    title: { en: 'Research & Skills', id: 'Riset & Keahlian' },
    ribbon: { en: 'RESEARCH // SKILLS ›', id: 'RISET // KEAHLIAN ›' },
    cardSubtitle: { en: '2 PAPERS · CODEFORCES', id: '2 JURNAL · CODEFORCES' },
  },
  contact: {
    index: '05',
    short: { en: 'CONTACT', id: 'KONTAK' },
    title: { en: 'Make Contact', id: 'Hubungi Saya' },
    ribbon: { en: 'CONTACT // DISPATCH ›', id: 'KONTAK // KIRIM PESAN ›' },
    cardSubtitle: { en: 'RECRUITERS & PROJECTS', id: 'REKRUTER & PROYEK' },
  },
};

export const UI_COPY = {
  preloader: {
    initializing: { en: 'INITIALIZING CASE BOARD...', id: 'MENYIAPKAN PAPAN KASUS...' },
    loadingAssets: { en: 'PINNING EVIDENCE & STRINGS...', id: 'MEMASANG BUKTI & BENANG...' },
    calibrating: { en: 'CALIBRATING SPOTLIGHT RIG...', id: 'MENYELARASKAN LAMPU SOROT...' },
    ready: { en: 'PORTFOLIO READY', id: 'PORTOFOLIO SIAP' },
    skip: { en: 'SKIP ›', id: 'LEWATI ›' },
    subjectLine: {
      en: 'SUBJECT // MUHAMMAD ALI DZAKI ARRIDHO',
      id: 'SUBJEK // MUHAMMAD ALI DZAKI ARRIDHO',
    },
  },
  hud: {
    overview: { en: 'OVERVIEW', id: 'IKHTISAR' },
    commandMenu: { en: 'COMMAND MENU', id: 'MENU NAVIGASI' },
    collapse: { en: 'HIDE', id: 'TUTUP' },
    sfxOn: { en: 'SFX: ON', id: 'SFX: ON' },
    sfxOff: { en: 'SFX: OFF', id: 'SFX: OFF' },
    mode2d: { en: '2D PORTFOLIO', id: 'MODE 2D' },
    mode3d: { en: '3D BOARD', id: 'PAPAN 3D' },
    scrollHint: { en: 'SCROLL TO INVESTIGATE', id: 'SCROLL UNTUK TELUSURI' },
    clickHint: { en: 'CLICK ANY PIN OR CARD', id: 'KLIK PIN ATAU KARTU' },
    closeEsc: { en: 'CLOSE [ESC]', id: 'TUTUP [ESC]' },
  },
  profile: {
    heading: { en: 'SUBJECT PROFILE', id: 'PROFIL SUBJEK' },
    sub: { en: 'CONFIDANT FILE // #00', id: 'BERKAS SUBJEK // #00' },
    viewInk: { en: 'ANONYMOUS MODE', id: 'MODE ANONIM' },
    viewReal: { en: 'REVEAL REAL PHOTO', id: 'TAMPILKAN FOTO ASLI' },
    exploreProjects: { en: 'INSPECT CASE FILES ›', id: 'LIHAT BERKAS PROYEK ›' },
    contactNow: { en: 'MAKE CONTACT ›', id: 'HUBUNGI SAYA ›' },
    pillarsHeading: { en: 'CORE DISCIPLINES', id: 'DISIPLIN UTAMA' },
  },
  experience: {
    heading: { en: 'EXPERIENCE & EDUCATION', id: 'PENGALAMAN & PENDIDIKAN' },
    sub: { en: 'TIMELINE LOG // PALEMBANG', id: 'RIWAYAT // PALEMBANG' },
  },
  projects: {
    heading: { en: 'PROJECT CASE FILES', id: 'BERKAS KASUS PROYEK' },
    sub: { en: 'GITHUB // NEMO414', id: 'GITHUB // NEMO414' },
    filters: {
      all: { en: 'ALL', id: 'SEMUA' },
      quant: { en: 'QUANT', id: 'QUANT' },
      'data-science': { en: 'DATA SCIENCE', id: 'DATA SCIENCE' },
      software: { en: 'SOFTWARE', id: 'SOFTWARE' },
    },
    inspectCase: { en: 'OPEN CASE FILE ›', id: 'BUKA BERKAS ›' },
    backToList: { en: '‹ ALL CASE FILES', id: '‹ SEMUA BERKAS' },
    problem: { en: 'THE PROBLEM', id: 'MASALAH' },
    architecture: { en: 'ARCHITECTURE & DESIGN', id: 'ARSITEKTUR & DESAIN' },
    highlights: { en: 'KEY HIGHLIGHTS', id: 'SOROTAN UTAMA' },
    viewRepo: { en: 'VIEW ON GITHUB ↗', id: 'LIHAT DI GITHUB ↗' },
    liveSite: { en: 'LIVE SITE ↗', id: 'BUKA WEBSITE ↗' },
    showcaseHeading: { en: 'DEPLOYED WEBSITE SHOWCASE', id: 'SHOWCASE WEBSITE TERDEPLOY' },
    tabCaseFiles: { en: 'CASE FILES', id: 'BERKAS KASUS' },
    tabWebShowcase: { en: 'VISUAL SHOWCASE', id: 'SHOWCASE VISUAL' },
    openFolder: { en: 'OPEN FOLDER ›', id: 'BUKA BERKAS ›' },
    backToFolders: { en: '‹ ALL FOLDERS', id: '‹ SEMUA BERKAS' },
    folderHint: {
      en: 'HOVER A FOLDER TO PEEK INSIDE · CLICK TO OPEN FULL FILE',
      id: 'ARAHKAN KURSOR KE BERKAS UNTUK MENGINTIP · KLIK UNTUK MEMBUKA',
    },
    zoomShot: { en: 'FULLSCREEN PREVIEW', id: 'LIHAT LAYAR PENUH' },
  },
  research: {
    heading: { en: 'RESEARCH & SKILLS', id: 'RISET & KEAHLIAN' },
    sub: { en: 'PUBLICATIONS · SKILLS · CP', id: 'PUBLIKASI · SKILL · CP' },
    papersHeading: { en: 'PEER-REVIEWED PUBLICATIONS (2026)', id: 'PUBLIKASI JURNAL (2026)' },
    arsenalHeading: { en: 'TECHNICAL SKILLS', id: 'KEAHLIAN TEKNIS' },
    cpHeading: { en: 'COMPETITIVE PROGRAMMING', id: 'COMPETITIVE PROGRAMMING' },
    cpBody: {
      en: 'Active practice handle on Codeforces sharpening algorithms, data structures, and problem-solving speed.',
      id: 'Akun latihan aktif di Codeforces untuk mengasah algoritma, struktur data, dan kecepatan problem solving.',
    },
    cpCta: { en: 'OPEN CODEFORCES ↗', id: 'BUKA CODEFORCES ↗' },
    openRelated: { en: 'LINKED REPO ›', id: 'REPO TERKAIT ›' },
    openDoi: { en: 'DOI ↗', id: 'DOI ↗' },
    downloadPdf: { en: 'DOWNLOAD PDF', id: 'UNDUH PDF' },
  },
  contact: {
    heading: { en: 'MAKE CONTACT', id: 'HUBUNGI SAYA' },
    sub: { en: 'DIRECT DISPATCH // OPEN CHANNEL', id: 'SALURAN LANGSUNG // TERBUKA' },
    intro: {
      en: 'Available for software engineering, system analyst, data analyst, and quantitative developer internships, full-time roles, and select technical collaborations.',
      id: 'Terbuka untuk peluang magang, full-time, dan kolaborasi proyek di bidang software engineering, system analyst, data analyst, maupun quantitative development.',
    },
    copyEmail: { en: 'COPY EMAIL', id: 'SALIN EMAIL' },
    copied: { en: 'COPIED!', id: 'TERSALIN!' },
    formName: { en: 'YOUR NAME', id: 'NAMA ANDA' },
    formEmail: { en: 'YOUR EMAIL', id: 'EMAIL ANDA' },
    formTopic: { en: 'TOPIC', id: 'TOPIK' },
    formMessage: { en: 'MESSAGE', id: 'PESAN' },
    topicOptions: {
      recruiter: { en: 'Recruiter / Role Opportunity', id: 'Rekruter / Peluang Kerja' },
      project: { en: 'Project Collaboration', id: 'Kolaborasi Proyek' },
      general: { en: 'General Inquiry', id: 'Pertanyaan Umum' },
    },
    submit: { en: 'SEND DISPATCH ›', id: 'KIRIM PESAN ›' },
    sending: { en: 'TRANSMITTING...', id: 'MENGIRIM...' },
    sentTitle: { en: 'DISPATCH PREPARED', id: 'PESAN SIAP DIKIRIM' },
    sentMailto: {
      en: 'Your email client has been launched with a pre-filled draft to alidzaki20@gmail.com. You can also copy the email address above directly.',
      id: 'Aplikasi email Anda dibuka dengan draf pesan menuju alidzaki20@gmail.com. Anda juga bisa langsung menyalin alamat email di atas.',
    },
    sentApi: {
      en: 'Message delivered successfully. Thanks for reaching out!',
      id: 'Pesan berhasil terkirim. Terima kasih sudah menghubungi!',
    },
    errorMsg: {
      en: 'Please fill in your name, a valid email, and a short message.',
      id: 'Mohon lengkapi nama, email valid, dan pesan singkat Anda.',
    },
    networkFallback: {
      en: 'Endpoint unavailable, switched to pre-filled email draft.',
      id: 'Endpoint tidak tersedia, dialihkan ke draf email otomatis.',
    },
    channels: { en: 'DIRECT CHANNELS', id: 'TAUTAN LANGSUNG' },
  },
  mode2d: {
    backToBoard: { en: 'SWITCH TO 3D BOARD ›', id: 'BUKA PAPAN 3D ›' },
    heroTag: { en: 'PORTFOLIO // 2D VIEW', id: 'PORTOFOLIO // MODE 2D' },
  },
} as const;

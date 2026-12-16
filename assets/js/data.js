/* ============================================================
   IBRAHIM ELSHISHTAWY — PORTFOLIO DATA ENGINE
   Verified Flagship, Web Portfolio & Secondary Project Datasets
   ============================================================ */

'use strict';

const PROJECTS_DATA = {
  /* ── A. DEAL ONE (FEATURED FLAGSHIP — IN DEVELOPMENT) ────── */
  deal_one: {
    id: "deal_one",
    title: "Deal One — Multi-Vendor Marketplace",
    titleAr: "ديل وان — منصة سوق متعدد البائعين",
    type: "mobile",
    categoryFilter: "flagship mobile",
    projectClass: "Featured Flagship Product · In Development",
    client: "Ongoing Product Development",
    clientAr: "مشروع منتج رئيسي قيد التطوير",
    role: "Mobile Application & Scalable System Architecture",
    roleAr: "تطوير تطبيق الموبايل والمعمارية القابلة للتوسع",
    statusBadge: "IN DEVELOPMENT · EXPECTED LAUNCH: JANUARY 2027",
    statusBadgeColor: "amber",
    verifiedTech: ["Flutter", "Dart", "Clean Architecture", "REST APIs", "Backend Integration", "Multi-Vendor Architecture"],
    summary: "A large-scale multi-vendor marketplace platform designed to connect buyers and sellers across multiple business categories. Currently in active development with an expected launch in January 2027.",
    description: "منصة سوق إلكتروني واسعة النطاق متعددة البائعين مصممة لربط المشترين والبائعين عبر فئات تجارية متنوعة. المشروع قيد التطوير النشط حالياً ومن المتوقع إطلاقه في يناير 2027.",
    demoLink: "",
    demoLabel: "",
    repoLink: "",
    repoLabel: "",
    accentColor: "#06b6d4",
    mockupType: "concept",
    image: "",
    gallery: [],
    urlPreview: "In Development — Expected Launch: January 2027",
    contributionDetails: [
      "Designing the multi-vendor marketplace product experience for both buyers and sellers across multiple business categories.",
      "Architecting the mobile application with layered Clean Architecture for long-term maintainability and feature scalability.",
      "Integrating backend services and RESTful APIs to support catalog, vendor workflows, and marketplace operations.",
      "Structuring a scalable system foundation built for production reliability ahead of the planned January 2027 launch."
    ],
    features: [
      {
        icon: "fa-store",
        title: "Multi-Vendor Marketplace Concept",
        titleAr: "منظومة سوق متعدد البائعين",
        desc: "Structured marketplace domain connecting independent vendors and customers across multiple business categories.",
        descAr: "بنية سوق متكاملة تربط البائعين والمشترين عبر فئات تجارية متعددة."
      },
      {
        icon: "fa-users",
        title: "Buyer & Seller Experiences",
        titleAr: "تجربة متكاملة للمشتري والبائع",
        desc: "Dedicated discovery and purchasing flows for buyers alongside structured management workflows for sellers.",
        descAr: "تجارب مخصصة للتصفح والشراء للمشترين وإدارة المتاجر والمنتجات للبائعين."
      },
      {
        icon: "fa-mobile-screen-button",
        title: "Mobile Application Engineering",
        titleAr: "تطوير تطبيق الموبايل",
        desc: "Cross-platform mobile development focused on clean state management, responsive UI, and maintainable modular code.",
        descAr: "تطوير تطبيق موبايل عالي الأداء باعتماد المعمارية النظيفة وإدارة الحالة المنظمة."
      },
      {
        icon: "fa-diagram-project",
        title: "Backend, API & Scalable Architecture",
        titleAr: "الباك إند والمعمارية القابلة للتوسع",
        desc: "Layered separation of concerns and structured API contracts designed to scale cleanly as categories and vendors grow.",
        descAr: "فصل واضح للطبقات وتكامل منظم مع الواجهات البرمجية لضمان قابلية التوسع."
      }
    ],
    journey: [
      {
        phase: "CURRENT STATUS — IN DEVELOPMENT",
        phaseAr: "الحالة الحالية — قيد التطوير",
        title: "Active Product Engineering",
        titleAr: "تطوير المنتج النشط",
        desc: "Ongoing mobile application and backend integration work. Not yet publicly launched.",
        descAr: "العمل جارٍ على تطوير تطبيق الموبايل وتكامل الخدمات الخلفية. لم يتم الإطلاق العام بعد."
      },
      {
        phase: "TARGET MILESTONE — JANUARY 2027",
        phaseAr: "الموعد المتوقع — يناير 2027",
        title: "Planned Public Launch",
        titleAr: "الإطلاق العام المتوقع",
        desc: "Targeted release window following architecture validation, testing, and vendor onboarding readiness.",
        descAr: "موعد الإطلاق المستهدف بعد استكمال الاختبارات وجاهزية المنصة."
      }
    ]
  },

  /* ── B. COTOA (INTERNET QUOTA MANAGEMENT SYSTEM) ─────────── */
  cotoa: {
    id: "cotoa",
    title: "Cotoa — Internet Quota Management System",
    titleAr: "كوتوا — نظام إدارة كوتة الإنترنت",
    type: "systems",
    categoryFilter: "flagship systems",
    projectClass: "Cyberwise · Network Management / IoT / Software Engineering",
    client: "Cyberwise",
    clientAr: "شركة Cyberwise",
    role: "Software & Hardware-Integrated System Developer",
    roleAr: "تطوير البرمجيات والتكامل مع العتاد والشبكات",
    statusBadge: "HARDWARE INTEGRATION & TESTING — UNDER DEVELOPMENT",
    statusBadgeColor: "purple",
    verifiedTech: ["Network Management", "IoT / Hardware Integration", "Software Engineering", "Quota Monitoring"],
    summary: "A software system developed at Cyberwise for managing and monitoring internet package consumption, combining software engineering with hardware-dependent functionality. Currently in hardware integration and testing.",
    description: "نظام برمجي تم تطويره ضمن مشاريع Cyberwise لإدارة ومراقبة استهلاك باقات الإنترنت، يجمع بين هندسة البرمجيات والتكامل المباشر مع العتاد. حالياً في مرحلة التكامل مع الهاردوير والاختبار.",
    demoLink: "",
    demoLabel: "",
    repoLink: "",
    repoLabel: "",
    accentColor: "#8b5cf6",
    mockupType: "hardware",
    image: "assets/assets/openwrt_manager.jpg",
    gallery: [
      {
        src: "assets/assets/openwrt_manager.jpg",
        title: "Internet Quota Monitoring Interface Concept",
        titleAr: "واجهة مراقبة استهلاك باقات الإنترنت",
        desc: "Software monitoring layer designed to work alongside hardware-dependent quota management components.",
        descAr: "طبقة مراقبة برمجية تعمل بالتكامل مع مكونات العتاد لإدارة استهلاك الباقات.",
        aspect: "desktop"
      }
    ],
    urlPreview: "Private / Under Development — Hardware Integration & Testing",
    contributionDetails: [
      "Developing software workflows for monitoring and managing internet package consumption.",
      "Bridging software application logic with hardware-dependent network functionality.",
      "Participating in iterative hardware integration and system testing cycles.",
      "Sensitive internal architectural and proprietary implementation details remain private."
    ],
    features: [
      {
        icon: "fa-gauge-high",
        title: "Internet Package Consumption Tracking",
        titleAr: "مراقبة استهلاك باقات الإنترنت",
        desc: "Structured tracking and management of internet quota consumption across managed connections.",
        descAr: "تتبع وإدارة منظمة لاستهلاك باقات الإنترنت عبر الاتصالات المدارة."
      },
      {
        icon: "fa-microchip",
        title: "Software & Hardware Integration",
        titleAr: "تكامل البرمجيات مع العتاد",
        desc: "Coordinates application-level controls with hardware-dependent networking behavior.",
        descAr: "تنسيق مباشر بين منطق التطبيق البرمجي ووظائف العتاد والشبكة."
      },
      {
        icon: "fa-shield-halved",
        title: "Confidential Internal Architecture",
        titleAr: "سرية التفاصيل الداخلية",
        desc: "Core hardware protocols and internal Cyberwise implementation details are intentionally kept private.",
        descAr: "يتم الحفاظ على خصوصية تفاصيل التنفيذ الداخلية والبروتوكولات الخاصة بالمشروع."
      }
    ],
    journey: [
      {
        phase: "CURRENT PHASE",
        phaseAr: "المرحلة الحالية",
        title: "Hardware Integration & Testing",
        titleAr: "التكامل مع العتاد والاختبار",
        desc: "Validating end-to-end reliability between software management modules and hardware components.",
        descAr: "التحقق من موثوقية التكامل بين وحدات الإدارة البرمجية ومكونات العتاد."
      }
    ]
  },

  /* ── C. TOLAB (TEAM COLLABORATION SUITE) ─────────────────── */
  tolab: {
    id: "tolab",
    title: "Tolab — Team Collaboration Suite",
    titleAr: "تولاب — منصة التعاون وإدارة المهام للفرق",
    type: "mobile",
    categoryFilter: "flagship mobile",
    projectClass: "Mobile Application · Team Collaboration",
    client: "Mobile Software Engineering",
    clientAr: "هندسة تطبيقات الموبايل",
    role: "Flutter Developer",
    roleAr: "مطور فلاتر",
    statusBadge: "COMPLETED · FLUTTER + LARAVEL",
    statusBadgeColor: "cyan",
    verifiedTech: ["Flutter", "Redux", "Laravel APIs", "WebSockets", "Firebase Cloud Messaging"],
    summary: "A team collaboration and task management application featuring task management, real-time chat, push notifications, and a multi-role administration dashboard.",
    description: "تطبيق متكامل للتعاون وإدارة مهام الفرق يضم إدارة المهام، المحادثات الفورية، الإشعارات اللحظية، ولوحة إدارة متعددة الصلاحيات.",
    demoLink: "",
    demoLabel: "",
    repoLink: "https://github.com/IbrahimElshishtawy",
    repoLabel: "GitHub Profile",
    accentColor: "#06b6d4",
    mockupType: "mobile",
    image: "assets/assets/Tolab_1.png",
    gallery: [
      {
        src: "assets/assets/Tolab_1.png",
        title: "Tolab — Main Workspace & Dashboard",
        titleAr: "تولاب — الواجهة الرئيسية ولوحة العمل",
        desc: "Primary workspace screen built with Flutter and Redux state management.",
        descAr: "الشاشة الرئيسية لمساحة العمل وإدارة المهام باستخدام Flutter وRedux.",
        aspect: "mobile"
      },
      {
        src: "assets/assets/Tolab_2.png",
        title: "Tolab — Task & Collaboration Flow",
        titleAr: "تولاب — متابعة المهام والتعاون",
        desc: "Task organization and team interaction views connected to Laravel APIs.",
        descAr: "شاشات تنظيم المهام والتفاعل المرتبطة بواجهات Laravel APIs.",
        aspect: "mobile"
      },
      {
        src: "assets/assets/Tolab_3.png",
        title: "Tolab — Role & Administration View",
        titleAr: "تولاب — الإدارة وتعدد الصلاحيات",
        desc: "Multi-role administration controls and real-time updates via WebSockets and FCM.",
        descAr: "لوحة تحكم متعددة الصلاحيات مع تحديثات فورية عبر WebSockets وFCM.",
        aspect: "mobile"
      },
      {
        src: "assets/assets/tolab_courses.png",
        title: "Tolab — Structured Modules View",
        titleAr: "تولاب — عرض الوحدات المنظمة",
        desc: "Clean visual hierarchy for managing structured content and team items.",
        descAr: "واجهة منظمة لعرض وإدارة المحتوى والوحدات.",
        aspect: "mobile"
      },
      {
        src: "assets/assets/tolab_schedule.png",
        title: "Tolab — Schedule & Timeline",
        titleAr: "تولاب — الجدول الزمني والمواعيد",
        desc: "Timeline and schedule coordination interface for team members.",
        descAr: "واجهة الجدول الزمني لتنسيق مواعيد ومهام الفريق.",
        aspect: "mobile"
      }
    ],
    urlPreview: "github.com/IbrahimElshishtawy",
    contributionDetails: [
      "Built the cross-platform mobile interface using Flutter with centralized Redux state management.",
      "Integrated Laravel RESTful APIs for task management, user roles, and administrative workflows.",
      "Implemented real-time chat communication using WebSockets.",
      "Configured Firebase Cloud Messaging (FCM) for instant push notifications."
    ],
    features: [
      {
        icon: "fa-list-check",
        title: "Task Management",
        titleAr: "إدارة المهام",
        desc: "Structured task creation, assignment, and status tracking for collaborative teams.",
        descAr: "إنشاء وتوزيع ومتابعة المهام بشكل منظم لفرق العمل."
      },
      {
        icon: "fa-comments",
        title: "Real-Time Chat (WebSockets)",
        titleAr: "محادثات فورية (WebSockets)",
        desc: "Instant team messaging powered by persistent WebSocket connections.",
        descAr: "مراسلة فورية بين أعضاء الفريق عبر اتصالات WebSockets."
      },
      {
        icon: "fa-bell",
        title: "Push Notifications (FCM)",
        titleAr: "إشعارات لحظية (FCM)",
        desc: "Timely delivery of task updates and chat alerts through Firebase Cloud Messaging.",
        descAr: "إرسال إشعارات فورية لتحديثات المهام والرسائل عبر Firebase Cloud Messaging."
      },
      {
        icon: "fa-user-shield",
        title: "Multi-Role Administration Dashboard",
        titleAr: "لوحة إدارة متعددة الصلاحيات",
        desc: "Role-based access and administrative controls tailored to different team permissions.",
        descAr: "تحكم متعدد الصلاحيات لإدارة الأدوار والمهام داخل الفريق."
      }
    ],
    journey: [
      {
        phase: "ARCHITECTURE",
        phaseAr: "المعمارية",
        title: "Predictable State with Redux",
        titleAr: "إدارة حالة منظمة عبر Redux",
        desc: "Structured unidirectional data flow to keep tasks, roles, and real-time events synchronized.",
        descAr: "تدفق بيانات منظم لمزامنة المهام والصلاحيات والأحداث الفورية."
      },
      {
        phase: "REAL-TIME & BACKEND",
        phaseAr: "الربط الفوري والباك إند",
        title: "Laravel APIs, WebSockets & FCM",
        titleAr: "تكامل Laravel وWebSockets وFCM",
        desc: "Combined REST API operations with live WebSocket messaging and Firebase push notifications.",
        descAr: "دمج عمليات REST API مع الرسائل الفورية والإشعارات اللحظية."
      }
    ]
  },

  /* ── D. ANIMAL ZONE (FULL-STACK PET MARKETPLACE) ─────────── */
  animal_zone: {
    id: "animal_zone",
    title: "Animal Zone — Full-Stack Pet Marketplace",
    titleAr: "أنيمال زون — سوق ومتجر حيوانات أليفة متكامل",
    type: "mobile",
    categoryFilter: "flagship mobile fullstack",
    projectClass: "Full-Stack Mobile Application · Flutter & Node.js",
    client: "Full-Stack Product Engineering",
    clientAr: "مشروع متكامل (موبايل وباك إند)",
    role: "Full-Stack Mobile & Backend Developer",
    roleAr: "مطور موبايل وباك إند متكامل",
    statusBadge: "COMPLETED · FULL-STACK",
    statusBadgeColor: "emerald",
    verifiedTech: ["Flutter", "Node.js", "Express.js", "MongoDB", "BLoC", "JWT", "Cloudinary"],
    summary: "A full-stack pet marketplace with a Flutter application and Node.js backend, including authentication, media management, geospatial search, and live-chat pet adoption.",
    description: "منصة سوق متكاملة للحيوانات الأليفة تتكون من تطبيق Flutter وخادم Node.js / Express.js مع MongoDB، تشمل المصادقة بـ JWT، إدارة الوسائط عبر Cloudinary، البحث الجغرافي، والمحادثة الفورية للتبني.",
    demoLink: "",
    demoLabel: "",
    repoLink: "https://github.com/IbrahimElshishtawy",
    repoLabel: "GitHub Profile",
    accentColor: "#10b981",
    mockupType: "mobile",
    image: "assets/assets/animal.jpg",
    gallery: [
      {
        src: "assets/assets/animal.jpg",
        title: "Animal Zone — Overview Showcase",
        titleAr: "أنيمال زون — نظرة عامة على التطبيق",
        desc: "Full-stack pet marketplace interface built with Flutter and BLoC.",
        descAr: "واجهة سوق الحيوانات الأليفة المبنية بـ Flutter وBLoC.",
        aspect: "desktop"
      },
      {
        src: "assets/assets/animal_connect_home.png",
        title: "Animal Zone — Discovery & Home Feed",
        titleAr: "أنيمال زون — الصفحة الرئيسية والاستكشاف",
        desc: "Browsing listings with geospatial search and Cloudinary-hosted media.",
        descAr: "استعراض الإعلانات مع البحث الجغرافي والصور المدارة عبر Cloudinary.",
        aspect: "mobile"
      },
      {
        src: "assets/assets/animal_connect_list.png",
        title: "Animal Zone — Adoption & Marketplace Listings",
        titleAr: "أنيمال زون — قوائم التبني والسوق",
        desc: "Structured listings and live-chat pet adoption entry points.",
        descAr: "قوائم منظمة للحيوانات الأليفة مع إمكانية التواصل المباشر للتبني.",
        aspect: "mobile"
      }
    ],
    urlPreview: "github.com/IbrahimElshishtawy",
    contributionDetails: [
      "Developed the Flutter mobile application using BLoC state management.",
      "Built the RESTful backend service using Node.js, Express.js, and MongoDB.",
      "Implemented JWT-based user authentication and secure session handling.",
      "Integrated Cloudinary for media upload and delivery, MongoDB geospatial search, and live-chat pet adoption."
    ],
    features: [
      {
        icon: "fa-key",
        title: "JWT Authentication",
        titleAr: "المصادقة باستخدام JWT",
        desc: "Token-based authentication protecting user accounts, listings, and chat flows.",
        descAr: "حماية حسابات المستخدمين والإعلانات والمحادثات عبر JWT."
      },
      {
        icon: "fa-location-crosshairs",
        title: "Geospatial Search",
        titleAr: "البحث الجغرافي",
        desc: "Location-aware discovery powered by MongoDB geospatial queries.",
        descAr: "اكتشاف الإعلانات القريبة اعتماداً على استعلامات MongoDB الجغرافية."
      },
      {
        icon: "fa-cloud-arrow-up",
        title: "Cloudinary Media Management",
        titleAr: "إدارة الوسائط عبر Cloudinary",
        desc: "Reliable image upload, storage, and optimized media delivery for pet listings.",
        descAr: "رفع وتخزين وعرض صور الإعلانات بكفاءة عبر Cloudinary."
      },
      {
        icon: "fa-comment-dots",
        title: "Live-Chat Pet Adoption",
        titleAr: "محادثة فورية للتبني",
        desc: "Direct real-time communication between pet owners and adopters.",
        descAr: "تواصل مباشر وفوري بين الملاك والراغبين في التبني."
      }
    ],
    journey: [
      {
        phase: "BACKEND SERVICE",
        phaseAr: "الخدمة الخلفية",
        title: "Node.js, Express.js & MongoDB",
        titleAr: "بناء خادم Node.js وMongoDB",
        desc: "Designed REST endpoints, JWT authentication middleware, geospatial indexing, and Cloudinary media pipelines.",
        descAr: "تصميم نقاط النهاية البرمجية والمصادقة والفهرسة الجغرافية وإدارة الوسائط."
      },
      {
        phase: "MOBILE CLIENT",
        phaseAr: "تطبيق الموبايل",
        title: "Flutter & BLoC Architecture",
        titleAr: "تطبيق فلاتر بمعمارية BLoC",
        desc: "Connected mobile screens cleanly to backend APIs with reactive state transitions.",
        descAr: "ربط شاشات التطبيق بالواجهات البرمجية عبر إدارة حالة تفاعلية باستخدام BLoC."
      }
    ]
  },

  /* ── E. BASTAN (ISLAMIC COMPANION APP) ───────────────────── */
  bastan: {
    id: "bastan",
    title: "Bastan — Islamic Companion App",
    titleAr: "بستان — تطبيق رفيق المسلم اليومي",
    type: "mobile",
    categoryFilter: "flagship mobile",
    projectClass: "Offline-First Mobile Application · Flutter",
    client: "Mobile Software Engineering",
    clientAr: "هندسة تطبيقات الموبايل",
    role: "Flutter Developer",
    roleAr: "مطور فلاتر",
    statusBadge: "COMPLETED · OFFLINE-FIRST",
    statusBadgeColor: "cyan",
    verifiedTech: ["Flutter", "Hive", "SQLite", "Firebase Cloud Messaging"],
    summary: "An Islamic companion application featuring offline Quran reading, Azkar, audio recitation, Qibla compass, and scheduled reminders.",
    description: "تطبيق إسلامي شامل يعمل بدون إنترنت لقراءة القرآن الكريم، الأذكار، التلاوات الصوتية، بوصلة القبلة، والتنبيهات المجدولة.",
    demoLink: "",
    demoLabel: "",
    repoLink: "https://github.com/IbrahimElshishtawy",
    repoLabel: "GitHub Profile",
    accentColor: "#14b8a6",
    mockupType: "mobile",
    image: "assets/assets/bostan.jpg",
    gallery: [
      {
        src: "assets/assets/bostan.jpg",
        title: "Bastan — Islamic Companion Overview",
        titleAr: "بستان — الواجهة الرئيسية للتطبيق",
        desc: "Offline-first Quran reading, Azkar, and daily worship tools.",
        descAr: "قراءة القرآن الكريم والأذكار وأدوات العبادة اليومية بدون إنترنت.",
        aspect: "desktop"
      },
      {
        src: "assets/assets/bostan_stats.png",
        title: "Bastan — Reading & Activity Progress",
        titleAr: "بستان — متابعة القراءة والأذكار",
        desc: "Local persistence with Hive and SQLite tracking reading habits and progress.",
        descAr: "تخزين محلي عبر Hive وSQLite لمتابعة الورد اليومي والأذكار.",
        aspect: "mobile"
      },
      {
        src: "assets/assets/bostan_settings.png",
        title: "Bastan — Preferences & Scheduled Reminders",
        titleAr: "بستان — الإعدادات والتنبيهات المجدولة",
        desc: "Configurable reminders, audio preferences, and notification settings.",
        descAr: "إعدادات مرنة للتنبيهات المجدولة والتلاوات الصوتية.",
        aspect: "mobile"
      }
    ],
    urlPreview: "github.com/IbrahimElshishtawy",
    contributionDetails: [
      "Engineered an offline-first Flutter application backed by Hive and SQLite local storage.",
      "Implemented offline Quran reading, categorized Azkar, and audio recitation playback.",
      "Built an accurate Qibla compass and scheduled reminder notifications with Firebase Cloud Messaging support."
    ],
    features: [
      {
        icon: "fa-book-open",
        title: "Offline Quran Reading & Azkar",
        titleAr: "قراءة القرآن والأذكار بدون إنترنت",
        desc: "Fast local access to Quran text and daily Azkar stored via SQLite and Hive.",
        descAr: "وصول سريع للقرآن الكريم والأذكار اليومية دون الحاجة لاتصال بالإنترنت."
      },
      {
        icon: "fa-volume-high",
        title: "Audio Recitation",
        titleAr: "التلاوة الصوتية",
        desc: "Integrated audio playback experience for Quran recitation.",
        descAr: "مشغل صوتي مدمج للاستماع إلى التلاوات القرآنية."
      },
      {
        icon: "fa-compass",
        title: "Qibla Compass",
        titleAr: "بوصلة القبلة",
        desc: "Device-sensor Qibla direction indicator for daily prayer convenience.",
        descAr: "تحديد اتجاه القبلة بدقة باستخدام مستشعرات الهاتف."
      },
      {
        icon: "fa-clock",
        title: "Scheduled Reminders & FCM",
        titleAr: "التنبيهات المجدولة",
        desc: "Timely daily reminders and notifications powered by Firebase Cloud Messaging.",
        descAr: "تنبيهات مجدولة للأذكار والأوراد اليومية مع دعم الإشعارات."
      }
    ],
    journey: [
      {
        phase: "LOCAL PERSISTENCE",
        phaseAr: "التخزين المحلي",
        title: "Hive & SQLite Offline Engine",
        titleAr: "محرك تخزين محلي بـ Hive وSQLite",
        desc: "Designed fast offline storage for structured Islamic content and user preferences.",
        descAr: "تصميم تخزين محلي سريع للمحتوى القرآني وتفضيلات المستخدم."
      }
    ]
  },

  /* ── WEB DEVELOPMENT PORTFOLIO ───────────────────────────── */
  pro_setup: {
    id: "pro_setup",
    title: "ProSetup Main Platform",
    titleAr: "منصة ProSetup الرئيسية",
    type: "web",
    categoryFilter: "web",
    projectClass: "Web Development Portfolio · ProSetup",
    client: "ProSetup",
    clientAr: "ProSetup",
    role: "Web Development & Digital Marketing",
    roleAr: "تطوير الويب والتسويق الرقمي",
    statusBadge: "LIVE WEBSITE",
    statusBadgeColor: "emerald",
    verifiedTech: ["Web Development", "Responsive UI"],
    summary: "Main web platform for ProSetup, delivered as part of a five-website portfolio spanning multiple business domains.",
    description: "المنصة الرئيسية لشركة ProSetup، ضمن خمسة مواقع ويب تم تنفيذها لقطاعات أعمال مختلفة.",
    demoLink: "https://pro-setup-platform.web.app/",
    demoLabel: "Visit Live Website ↗",
    repoLink: "",
    repoLabel: "",
    accentColor: "#06b6d4",
    mockupType: "browser",
    image: "assets/assets/pro_setup.jpg",
    gallery: [
      {
        src: "assets/assets/pro_setup.jpg",
        title: "ProSetup Main Platform",
        titleAr: "منصة ProSetup الرئيسية",
        desc: "Live production website hosted on Firebase Hosting.",
        descAr: "الموقع الرسمي المنشور لمنصة ProSetup.",
        aspect: "desktop"
      }
    ],
    urlPreview: "pro-setup-platform.web.app",
    contributionDetails: [
      "Developed the main ProSetup web platform tailored to business requirements and promotional goals.",
      "Ensured responsive layout behavior across desktop, tablet, and mobile viewports."
    ],
    features: [
      {
        icon: "fa-globe",
        title: "Live Production Platform",
        titleAr: "منصة منشورة ومباشرة",
        desc: "Publicly accessible business platform serving ProSetup's digital presence.",
        descAr: "منصة أعمال متاحة للجمهور تدعم الحضور الرقمي لـ ProSetup."
      }
    ],
    journey: []
  },

  cyberwise_web: {
    id: "cyberwise_web",
    title: "Cyberwise Official Website",
    titleAr: "الموقع الرسمي لشركة Cyberwise",
    type: "web",
    categoryFilter: "web",
    projectClass: "Web Development Portfolio · Cyberwise",
    client: "Cyberwise",
    clientAr: "شركة Cyberwise",
    role: "Software Developer",
    roleAr: "مطور برمجيات",
    statusBadge: "LIVE WEBSITE",
    statusBadgeColor: "emerald",
    verifiedTech: ["Web Development", "Frontend & Updates"],
    summary: "Official company website for Cyberwise. Contributed to developing and updating the production web presence.",
    description: "الموقع الرسمي لشركة Cyberwise. المساهمة في تطوير وتحديث الواجهة والمحتوى البرمجي للموقع.",
    demoLink: "https://cyberwise-eg.com/",
    demoLabel: "Visit Live Website ↗",
    repoLink: "",
    repoLabel: "",
    accentColor: "#8b5cf6",
    mockupType: "browser",
    image: "",
    gallery: [],
    urlPreview: "cyberwise-eg.com",
    contributionDetails: [
      "Contributed to developing and updating the official Cyberwise company website.",
      "Collaborated across ongoing technical and business updates."
    ],
    features: [],
    journey: []
  },

  aqar_el_masryeen: {
    id: "aqar_el_masryeen",
    title: "Aqar El Masryeen",
    titleAr: "عقار المصريين",
    type: "web",
    categoryFilter: "web",
    projectClass: "Web Development Portfolio · Real Estate",
    client: "ProSetup Client Project",
    clientAr: "مشروع ويب ضمن ProSetup",
    role: "Web Developer",
    roleAr: "مطور ويب",
    statusBadge: "LIVE WEBSITE",
    statusBadgeColor: "emerald",
    verifiedTech: ["Web Development", "Real Estate Domain"],
    summary: "Real estate business website delivered under ProSetup, structured for property presentation and client inquiries.",
    description: "موقع إلكتروني متخصص في المجال العقاري تم تنفيذه ضمن مشاريع ProSetup لعرض العقارات وتيسير تواصل العملاء.",
    demoLink: "https://aqar-el-masryeen-web.web.app/",
    demoLabel: "Visit Live Website ↗",
    repoLink: "",
    repoLabel: "",
    accentColor: "#0ea5e9",
    mockupType: "browser",
    image: "assets/assets/Aqar.jpg",
    gallery: [
      {
        src: "assets/assets/Aqar.jpg",
        title: "Aqar El Masryeen — Overview",
        titleAr: "عقار المصريين — الواجهة الرئيسية",
        desc: "Real estate showcase interface.",
        descAr: "واجهة عرض المشاريع والخدمات العقارية.",
        aspect: "desktop"
      },
      {
        src: "assets/assets/aqar_dashboard.png",
        title: "Aqar El Masryeen — Dashboard View",
        titleAr: "عقار المصريين — لوحة المتابعة",
        desc: "Structured overview interface.",
        descAr: "واجهة متابعة منظمة.",
        aspect: "mobile"
      },
      {
        src: "assets/assets/aqar_activities.png",
        title: "Aqar El Masryeen — Activity & Listings",
        titleAr: "عقار المصريين — الأنشطة والعروض",
        desc: "Property and activity view.",
        descAr: "عرض الأنشطة والقوائم العقارية.",
        aspect: "mobile"
      }
    ],
    urlPreview: "aqar-el-masryeen-web.web.app",
    contributionDetails: [
      "Developed and deployed the Aqar El Masryeen website tailored to real estate business requirements."
    ],
    features: [],
    journey: []
  },

  kitchen_pro: {
    id: "kitchen_pro",
    title: "Kitchen Pro",
    titleAr: "كيتشن برو — Kitchen Pro",
    type: "web",
    categoryFilter: "web",
    projectClass: "Web Development Portfolio · ProSetup",
    client: "ProSetup Client Project",
    clientAr: "مشروع ويب ضمن ProSetup",
    role: "Web Developer",
    roleAr: "مطور ويب",
    statusBadge: "LIVE WEBSITE",
    statusBadgeColor: "emerald",
    verifiedTech: ["Web Development", "Business Website"],
    summary: "Commercial website built for Kitchen Pro as part of the ProSetup web development portfolio.",
    description: "موقع تجاري تم تطويره لصالح Kitchen Pro ضمن مشاريع تطوير الويب في ProSetup.",
    demoLink: "https://kitchen-pro-eg.web.app/",
    demoLabel: "Visit Live Website ↗",
    repoLink: "",
    repoLabel: "",
    accentColor: "#f97316",
    mockupType: "browser",
    image: "",
    gallery: [],
    urlPreview: "kitchen-pro-eg.web.app",
    contributionDetails: [
      "Built and published the Kitchen Pro business website tailored to its commercial structure."
    ],
    features: [],
    journey: []
  },

  cobra_a6508: {
    id: "cobra_a6508",
    title: "Cobra A6508",
    titleAr: "كوبرا A6508 — Cobra A6508",
    type: "web",
    categoryFilter: "web",
    projectClass: "Web Development Portfolio · ProSetup",
    client: "ProSetup Client Project",
    clientAr: "مشروع ويب ضمن ProSetup",
    role: "Web Developer",
    roleAr: "مطور ويب",
    statusBadge: "LIVE WEBSITE",
    statusBadgeColor: "emerald",
    verifiedTech: ["Web Development", "Business Website"],
    summary: "Dedicated business website developed and deployed for Cobra A6508 under ProSetup.",
    description: "موقع إلكتروني مخصص تم تطويره ونشره لصالح Cobra A6508 ضمن مشاريع ProSetup.",
    demoLink: "https://cobra-a6508.web.app/",
    demoLabel: "Visit Live Website ↗",
    repoLink: "",
    repoLabel: "",
    accentColor: "#eab308",
    mockupType: "browser",
    image: "",
    gallery: [],
    urlPreview: "cobra-a6508.web.app",
    contributionDetails: [
      "Developed and launched the Cobra A6508 website aligned with client branding and business structure."
    ],
    features: [],
    journey: []
  },

  tosel: {
    id: "tosel",
    title: "Tosel",
    titleAr: "توصيل — Tosel",
    type: "web",
    categoryFilter: "web",
    projectClass: "Web Development Portfolio · ProSetup",
    client: "ProSetup Client Project",
    clientAr: "مشروع ويب ضمن ProSetup",
    role: "Web Developer",
    roleAr: "مطور ويب",
    statusBadge: "LIVE WEBSITE",
    statusBadgeColor: "emerald",
    verifiedTech: ["Web Development", "Business Website"],
    summary: "Web application and business site developed for Tosel as part of the ProSetup portfolio.",
    description: "موقع ويب للأعمال تم تطويره لصالح Tosel ضمن مشاريع ProSetup.",
    demoLink: "https://tosel.web.app/",
    demoLabel: "Visit Live Website ↗",
    repoLink: "",
    repoLabel: "",
    accentColor: "#14b8a6",
    mockupType: "browser",
    image: "",
    gallery: [],
    urlPreview: "tosel.web.app",
    contributionDetails: [
      "Designed and implemented the Tosel web presence with responsive layout support."
    ],
    features: [],
    journey: []
  },

  /* ── SECONDARY / OTHER PROJECTS ──────────────────────────── */
  quickbit_cafe: {
    id: "quickbit_cafe",
    title: "Quickbit Cafe",
    titleAr: "كويك بيت كافيه — Quickbit Cafe",
    type: "mobile",
    categoryFilter: "other mobile",
    projectClass: "Secondary Project · Food & Cafe App",
    client: "Mobile Application Project",
    clientAr: "مشروع تطبيق موبايل",
    role: "Flutter Developer",
    roleAr: "مطور فلاتر",
    statusBadge: "SECONDARY PROJECT",
    statusBadgeColor: "cyan",
    verifiedTech: ["Flutter", "Dart"],
    summary: "Cafe and ordering mobile application built with Flutter, focusing on clean browsing and order flows.",
    description: "تطبيق كافيه وطلبات للموبايل مبني باستخدام Flutter بتجربة تصفح وطلب سلسة.",
    demoLink: "",
    repoLink: "https://github.com/IbrahimElshishtawy",
    repoLabel: "GitHub Profile",
    accentColor: "#f97316",
    mockupType: "mobile",
    image: "assets/assets/Quick Bit.jpg",
    gallery: [
      {
        src: "assets/assets/Quick Bit.jpg",
        title: "Quickbit Cafe Interface",
        titleAr: "واجهة تطبيق Quickbit Cafe",
        desc: "Mobile ordering interface for Quickbit Cafe.",
        descAr: "واجهة تصفح وطلبات لتطبيق Quickbit Cafe.",
        aspect: "desktop"
      }
    ],
    urlPreview: "github.com/IbrahimElshishtawy",
    contributionDetails: [],
    features: [],
    journey: []
  }
};

window.PROJECTS_DATA = PROJECTS_DATA;

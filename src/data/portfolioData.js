// ============================================================
// PORTFOLIO DATA — Edit this file to update your content
// ============================================================

export const personalInfo = {
  name: "Faris Awshaf",
  title: "Information Systems Graduate",
  subtitle: "Fullstack Developer · IT Support · IoT Systems",
  tagline: "Building Scalable Web Apps, IoT Systems & Robust IT Infrastructure",
  bio: "An Information Systems graduate from Universitas Gunadarma specializing in full-stack web development, IoT solutions, and IT infrastructure. Dedicated to building reliable, high-performance software and technical solutions.",
  bioExtended:
    "My experience encompasses building web applications, developing IoT-integrated operational systems, and maintaining mission-critical IT infrastructure in airport environments. I focus on writing clean, maintainable code, automating processes, and solving technical challenges across software and hardware.",
  location: "Indonesia",
  email: "farissawshaf@gmail.com",       // ← Ganti dengan email Anda
  linkedin: "https://linkedin.com/in/faris-awshaf", // ← Ganti dengan LinkedIn Anda
  github: "https://github.com/kairaze",       // ← Ganti dengan GitHub Anda
  cvUrl: "/cv/Faris_Awshaf_CV.pdf",      // ← Letakkan CV di public/cv/
};

export const education = [
  {
    id: 1,
    institution: "Universitas Gunadarma",
    degree: "Sarjana Sistem Informasi (S.Kom)",
    field: "Sistem Informasi | 3.74/4.00",
    period: "2022 – 2026", // ← Isi tahun masuk dan lulus
    location: "Jakarta / Depok, Indonesia",
    description:
      "Mempelajari pengembangan sistem informasi, rekayasa perangkat lunak, jaringan komputer, basis data, dan manajemen TI.",
    gpa: null, // ← Isi GPA jika ingin ditampilkan, atau biarkan null
  },
];

export const experiences = [
  {
    id: 1,
    company: "Dinas Lingkungan Hidup Kota Tangerang",
    position: "IoT Engineer Intern",
    type: "Internship",
    period: "September 2025 - Desember 2025",
    location: "Tangerang, Banten, Indonesia",
    description:
      "Magang dalam perancangan dan implementasi sistem manajemen operasional Tempat Pemrosesan Akhir (TPA) terintegrasi IoT untuk digitalisasi penimbangan muatan armada sampah secara real-time.",
    responsibilities: [
      "Integrasi perangkat keras IoT dengan sistem jembatan timbang digital TPA",
      "Pengembangan dashboard web monitoring data penimbangan dan volume sampah harian",
      "Pengelolaan basis data untuk rekapitulasi dan tracking armada pengangkut sampah",
      "Pengujian kalibrasi dan validasi transmisi data sensor ke server secara real-time",
      "Penyusunan dokumentasi teknis sistem untuk pelaporan dan evaluasi operasional dinas",
    ],
    icon: "cpu",
    color: "#7c3aed",
  },
  {
    id: 2,
    company: "PT. Winnicode Garuda Teknologi",
    position: "Fullstack Developer",
    type: "Professional",
    period: "September 2025 – Januari 2026",
    location: "Indonesia",
    description:
      "Berkontribusi dalam pengembangan platform portal berita berbasis web berskala produksi, menangani perancangan antarmuka frontend, backend API, dan manajemen database.",
    responsibilities: [
      "Pengembangan antarmuka pengguna (frontend) portal berita yang responsif dan interaktif",
      "Implementasi arsitektur backend, logika bisnis, dan integrasi RESTful API",
      "Pengelolaan skema database untuk siklus artikel, kategori, dan publikasi konten",
      "Kolaborasi aktif bersama tim developer dalam review kode dan deployment fitur",
    ],
    icon: "code",
    color: "#0f3460",
  },
  {
    id: 3,
    company: "PT. Angkasa Pura Indonesia",
    position: "IT Support / Technician Intern",
    type: "Internship",
    period: "Januari 2026 - Maret 2026",
    location: "Bandara Sultan Thaha (DJB), Jambi",
    description:
      "Praktik kerja lapangan / magang di bidang IT support dan infrastruktur di Bandara Sultan Thaha Jambi, menjaga keandalan operasional sistem informasi dan fasilitas penerbangan kritis.",
    responsibilities: [
      "Instalasi dan konfigurasi sistem CCTV di berbagai area strategis bandara",
      "Penarikan, terminasi, dan manajemen kabel jaringan komunikasi data",
      "Pemeliharaan rutin dan monitoring server operasional bandara",
      "Troubleshooting dan perbaikan perangkat FIDS (Flight Information Display System)",
      "Perbaikan dan kalibrasi WTMD (Walk-Through Metal Detector)",
      "Pemeliharaan Generator Tube dan Master Clock sistem waktu bandara",
    ],
    icon: "plane",
    color: "#1a1a2e",
  },
];

export const projects = [
  {
    id: 1,
    title: "Sigma Kost",
    subtitle: "Kost Management System",
    category: "Web Development",
    description:
      "A comprehensive kost (boarding house) management system integrating property management, tenant data, digital payments, and AI-powered chatbot assistance.",
    longDescription:
      "Sigma Kost is a full-featured web-based management system designed to digitize and streamline the entire boarding house management workflow. The system integrates Midtrans for digital payment processing, an AI chatbot powered by Google Gemini API using Retrieval-Augmented Generation (RAG) architecture with Astra DB as the vector store, enabling intelligent and context-aware responses to tenant inquiries.",
    techStack: ["ReactJS", "Laravel 13", "MySQL", "Midtrans", "Astra DB", "Google Gemini API", "RAG Architecture"],
    features: [
      "Property & Room Management",
      "Tenant Data Management",
      "Digital Payment via Midtrans",
      "AI Chatbot with RAG",
      "Google Gemini API Integration",
    ],
    thumbnail: null, // ← Tambahkan URL gambar thumbnail
    demoUrl: sigmakost.web.id,   // ← Tambahkan URL demo jika ada
    repoUrl: null,   // ← Tambahkan URL GitHub jika ada
    featured: true,
    highlight: "AI-Powered • RAG Architecture",
  },
  {
    id: 2,
    title: "Growtopia Top-Up",
    subtitle: "Virtual Items Top-Up Platform",
    category: "Web Development",
    description:
      "A simulation website for Growtopia Gems top-up transactions, implementing a complete transaction system with token management and redeem features.",
    longDescription:
      "Developed a web-based simulation platform for Growtopia Gems top-up, featuring a complete transaction flow, secure token management system, and a redeem mechanism. The project demonstrates proficiency in building e-commerce style transaction systems.",
    techStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    features: [
      "Gems Top-Up Transaction System",
      "Token Generation & Management",
      "Redeem System",
      "Transaction History",
    ],
    thumbnail: null,
    demoUrl: null,
    repoUrl: null,
    featured: false,
    highlight: "Transaction System",
  },
  {
    id: 3,
    title: "TPA Management System",
    subtitle: "IoT-Integrated Waste Management",
    category: "IoT & System",
    description:
      "An integrated waste management system for Dinas Lingkungan Hidup Kota Tangerang, featuring IoT-connected digital weighing and operational data management.",
    longDescription:
      "Developed for the Environmental Agency of Tangerang City, this system integrates IoT technology with a web-based management platform to digitize and optimize waste site (TPA) operations. The digital weighing system provides accurate, real-time data for operational decision-making.",
    techStack: ["Web Development", "IoT Integration", "Digital Weighing System", "Database Management"],
    features: [
      "IoT Device Integration",
      "Digital Weighing System",
      "Operational Data Management",
      "Real-time Monitoring",
      "Government Reporting",
    ],
    thumbnail: null,
    demoUrl: null,
    repoUrl: null,
    featured: true,
    highlight: "IoT Integration • Government Project",
  },
  {
    id: 4,
    title: "News Portal Website",
    subtitle: "Fullstack News Platform",
    category: "Web Development",
    description:
      "A fully functional news portal developed using a fullstack approach, built during professional experience at PT. Winnicode Garuda Teknologi.",
    longDescription:
      "A complete web-based news portal developed professionally at PT. Winnicode Garuda Teknologi. The platform covers the full content lifecycle from article creation to publication, with both frontend presentation and backend content management handled through a cohesive fullstack architecture.",
    techStack: ["Frontend Development", "Backend Development", "REST API", "Database"],
    features: [
      "Article Management System",
      "Category & Tag Organization",
      "Frontend & Backend Integration",
      "Content Publishing Workflow",
    ],
    thumbnail: null,
    demoUrl: null,
    repoUrl: null,
    featured: false,
    highlight: "Professional Project",
  },
];

export const skills = [
  {
    category: "Frontend Development",
    icon: "monitor",
    color: "#2563eb",
    items: [
      { name: "ReactJS", level: "Advanced" },
      { name: "JavaScript", level: "Advanced" },
      { name: "HTML5", level: "Advanced" },
      { name: "CSS3", level: "Advanced" },
      { name: "Bootstrap", level: "Intermediate" },
    ],
  },
  {
    category: "Backend Development",
    icon: "server",
    color: "#16a34a",
    items: [
      { name: "Laravel", level: "Intermediate" },
      { name: "PHP", level: "Intermediate" },
      { name: "REST API", level: "Intermediate" },
    ],
  },
  {
    category: "Database",
    icon: "database",
    color: "#d97706",
    items: [
      { name: "MySQL", level: "Intermediate" },
      { name: "Astra DB", level: "Familiar" },
    ],
  },
  {
    category: "AI & System Integration",
    icon: "cpu",
    color: "#7c3aed",
    items: [
      { name: "IoT System Integration", level: "Intermediate" },
      { name: "Google Gemini API", level: "Intermediate" },
      { name: "RAG Architecture", level: "Intermediate" },
      { name: "Midtrans Payment", level: "Intermediate" },
    ],
  },
  {
    category: "IT Infrastructure",
    icon: "network",
    color: "#0891b2",
    items: [
      { name: "Computer Networking", level: "Intermediate" },
      { name: "CCTV Installation", level: "Intermediate" },
      { name: "Server Maintenance", level: "Intermediate" },
      { name: "Airport Systems (FIDS & WTMD)", level: "Intermediate" },
    ],
  },
  {
    category: "Technical Support",
    icon: "tool",
    color: "#dc2626",
    items: [
      { name: "Hardware Troubleshooting", level: "Intermediate" },
      { name: "Software Troubleshooting", level: "Intermediate" },
      { name: "System Diagnosis", level: "Intermediate" },
    ],
  },
];

export const timeline = [
  {
    year: "2022",
    title: "Started University",
    description: "Enrolled in Information Systems at Universitas Gunadarma",
    type: "education",
  },
  {
    year: "2025",
    title: "Web Project",
    description: "Built web-based transaction system — Growtopia Platform",
    type: "project",
  },
  {
    year: "2025",
    title: "IoT Engineer Intern",
    description: "Internship at Dinas Lingkungan Hidup Kota Tangerang — IoT-integrated TPA Management System",
    type: "work",
  },
  {
    year: "2025",
    title: "Fullstack Developer",
    description: "PT. Winnicode Garuda Teknologi — Web-based news portal development",
    type: "work",
  },
  {
    year: "2026",
    title: "Airport IT Support Intern",
    description: "PT. Angkasa Pura Indonesia — Bandara Sultan Thaha (DJB), Jambi",
    type: "work",
  },
  {
    year: "2026",
    title: "Sigma Kost Platform",
    description: "Built Sigma Kost — AI-powered property management with Gemini API & RAG",
    type: "project",
  },
  {
    year: "2026",
    title: "Graduation",
    description: "Completed Sarjana Sistem Informasi (S.Kom) at Universitas Gunadarma",
    type: "education",
  },
];


import type { Service } from "@/types";

export const servicesIntro = {
  label: "OUR SERVICES",
  headline: "Solusi Teknologi untuk Setiap Kebutuhan Bisnis",
  description:
    "Kami menyediakan berbagai layanan teknologi informasi yang dirancang untuk membantu bisnis bekerja lebih efisien, aman, dan produktif. Temukan solusi yang sesuai dengan kebutuhan dan tujuan bisnis Anda.",
};

export const services: Service[] = [
  {
    id: "website",
    title: "Pembuatan Website",
    headline: "Website Profesional untuk Meningkatkan Kredibilitas Bisnis",
    description:
      "Bangun kehadiran digital bisnis Anda melalui website yang profesional, responsif, dan mudah digunakan. Kami mengembangkan website sesuai identitas brand dan kebutuhan bisnis Anda.",
    items: [
      "Company Profile Website",
      "Landing Page & Sales Page",
      "Website Institusi dan Organisasi",
      "Website Katalog Produk",
      "Website Custom",
    ],
    icon: "globe",
  },
  {
    id: "sistem-it",
    title: "Pembuatan Sistem IT",
    headline: "Sistem Digital yang Menyesuaikan Kebutuhan Operasional Anda",
    description:
      "Optimalkan proses bisnis dengan aplikasi dan sistem informasi yang dirancang sesuai alur kerja organisasi Anda. Dari pengelolaan data hingga otomatisasi proses, kami membantu menyederhanakan pekerjaan yang kompleks.",
    items: [
      "Web Application Development",
      "Mobile Application Development",
      "Sistem Informasi Manajemen",
      "Dashboard & Reporting System",
      "Custom Enterprise Application",
    ],
    icon: "layout-dashboard",
  },
  {
    id: "maintenance",
    title: "Maintenance IT",
    headline: "Pastikan Infrastruktur IT Anda Tetap Berjalan Optimal",
    description:
      "Jaga stabilitas dan performa teknologi bisnis melalui layanan pemeliharaan dan dukungan teknis. Kami membantu menangani kendala, melakukan perawatan berkala, serta memastikan sistem tetap berfungsi dengan baik.",
    items: [
      "Website & Application Maintenance",
      "Server Maintenance",
      "Troubleshooting Hardware & Software",
      "Monitoring Infrastruktur",
      "Technical Support",
    ],
    icon: "wrench",
  },
  {
    id: "bot",
    title: "Pembuatan Bot",
    headline: "Otomatiskan Proses Bisnis dengan Smart Bot",
    description:
      "Kurangi pekerjaan repetitif dan tingkatkan produktivitas melalui solusi bot yang dapat membantu komunikasi, notifikasi, monitoring, hingga integrasi antarplatform.",
    items: [
      "Telegram Bot Development",
      "Microsoft Teams Bot & Automation",
      "WhatsApp Business Automation",
      "Notification & Monitoring Bot",
      "API Integration & Workflow Automation",
    ],
    icon: "bot",
  },
  {
    id: "cyber-security",
    title: "Pengamanan Cyber Security",
    headline: "Lindungi Aset Digital dan Data Bisnis Anda",
    description:
      "Keamanan informasi merupakan bagian penting dari keberlangsungan bisnis. Kami membantu meningkatkan perlindungan sistem, jaringan, dan data melalui pendekatan keamanan yang disesuaikan dengan kebutuhan organisasi.",
    items: [
      "Security Assessment",
      "Website Security",
      "Server & Network Security",
      "Data Protection",
      "Security Hardening",
    ],
    icon: "shield-check",
  },
  {
    id: "ai-otomasi",
    title: "AI & Otomasi",
    headline: "Tingkatkan Produktivitas dengan Kecerdasan Buatan",
    description:
      "Manfaatkan teknologi Artificial Intelligence untuk menyederhanakan pekerjaan, mengolah informasi, dan meningkatkan efisiensi operasional. Integrasikan AI ke dalam proses bisnis untuk menciptakan cara kerja yang lebih cerdas.",
    items: [
      "AI Chatbot & Virtual Assistant",
      "AI Integration",
      "Business Process Automation",
      "AI-Powered Data Processing",
      "Intelligent Workflow Automation",
    ],
    icon: "brain-circuit",
  },
  {
    id: "iot",
    title: "IoT Solution",
    headline: "Hubungkan Perangkat, Kendalikan Lebih Cerdas",
    description:
      "Bangun ekosistem perangkat yang saling terhubung melalui teknologi Internet of Things. Pantau kondisi perangkat, kumpulkan data secara real-time, dan lakukan kontrol secara lebih praktis melalui sistem terintegrasi.",
    items: [
      "IoT Device Integration",
      "Real-Time Monitoring System",
      "Smart Control & Automation",
      "Sensor & Data Acquisition",
      "IoT Dashboard Development",
    ],
    icon: "cpu",
  },
  {
    id: "konsultan",
    title: "IT Konsultan",
    headline: "Strategi Teknologi yang Selaras dengan Tujuan Bisnis",
    description:
      "Temukan arah transformasi digital yang tepat bersama mitra konsultasi IT Anda. Kami membantu menganalisis kebutuhan, merancang solusi, serta menentukan pendekatan teknologi yang sesuai dengan proses dan target bisnis.",
    items: [
      "IT Needs Assessment",
      "Digital Transformation Planning",
      "IT Architecture Planning",
      "Technology Recommendation",
      "System Implementation Consulting",
    ],
    icon: "compass",
  },
  {
    id: "lainnya",
    title: "Layanan IT Lainnya",
    headline: "Kebutuhan IT Lainnya? Kami Siap Membantu.",
    description:
      "Setiap bisnis memiliki kebutuhan teknologi yang berbeda. Selain layanan utama, kami juga menyediakan berbagai solusi pendukung untuk membantu membangun dan mengembangkan ekosistem IT organisasi Anda.",
    items: [
      "Integrasi Sistem",
      "Deployment & Operasional",
      "Infrastruktur & Jaringan",
      "Database Management",
      "Cloud & Server Solutions",
      "IT Support dan kebutuhan teknis lainnya",
    ],
    icon: "layers",
  },
];

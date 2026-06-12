/**
 * Single source of truth for all personal data shown across the site.
 * Edit this file to make the site yours — especially `github` (drives the
 * live GitHub feed & stats) and the `projects` list.
 */

export type SocialLinks = {
  github?: string;
  linkedin?: string;
  x?: string;
  instagram?: string;
  email?: string;
  website?: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  demo?: string;
  repo?: string;
  /** Path under /public or an emoji used as a fallback cover. */
  image?: string;
  cover?: string; // emoji fallback if no image
};

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  description?: string;
};

export const profile = {
  name: "Tajrian Haar",
  headline: "Software Engineer · Membangun produk web yang rapi & cepat",
  location: "Indonesia",
  status: "Terbuka untuk peluang baru",
  bio: "Saya membangun aplikasi web modern dengan fokus pada pengalaman pengguna, performa, dan desain yang bersih. Senang mengeksplorasi hal baru dan berbagi lewat kode.",

  /** GitHub username — powers the realtime feed & stats. Ganti dengan milikmu. */
  github: "tajreee",

  banner: "/banner.svg",
  avatar: "/avatar.svg",

  socials: {
    github: "https://github.com/tajreee",
    linkedin: "https://www.linkedin.com/",
    x: "https://x.com/",
    email: "tajrianhaar@gmail.com",
  } satisfies SocialLinks,

  skills: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
    "PostgreSQL",
    "Python",
    "Git",
  ],

  experience: [
    {
      role: "Software Engineer",
      org: "Freelance / Personal Projects",
      period: "2023 — sekarang",
      description:
        "Merancang dan membangun aplikasi web end-to-end, dari UI hingga API dan deployment.",
    },
    {
      role: "Web Developer",
      org: "Project-based",
      period: "2021 — 2023",
      description:
        "Mengembangkan antarmuka responsif dan integrasi data untuk berbagai klien.",
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      title: "Personal Web Dashboard",
      description:
        "Situs personal gaya sosial media dengan dashboard analitik & feed GitHub realtime.",
      tags: ["Next.js", "TypeScript", "Tailwind"],
      repo: "https://github.com/tajreee",
      cover: "🧭",
    },
    {
      title: "Realtime Analytics Panel",
      description:
        "Panel visualisasi data pengunjung dengan grafik interaktif dan ringkasan metrik.",
      tags: ["React", "Recharts", "Node.js"],
      cover: "📊",
    },
    {
      title: "Component Library",
      description:
        "Kumpulan komponen UI bertema gelap yang dapat dipakai ulang lintas proyek.",
      tags: ["React", "Design System"],
      cover: "🧱",
    },
    {
      title: "API Toolkit",
      description:
        "Utilitas ringan untuk membangun REST API dengan validasi dan caching.",
      tags: ["Node.js", "TypeScript"],
      cover: "🛠️",
    },
  ] satisfies Project[],
};

export type Profile = typeof profile;

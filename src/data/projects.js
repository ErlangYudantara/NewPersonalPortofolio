// url = link deploy project. Dipakai untuk gambar preview DAN tombol "View Project".
// featured: true = tampil juga di bagian Featured Projects di Home (urutan pertama = kartu besar).
// image (opsional): path gambar manual, mis. "/projects/silfak.jpg", menimpa preview otomatis.
// TODO: judul, deskripsi, dan tech project nomor 4-7 masih tebakan/kosong, tolong sesuaikan.
export const projects = [
  {
    id: "silfak",
    title: "SILFAK",
    description:
      "Campus facility reporting and monitoring platform built with React.js and Tailwind CSS.",
    tech: ["React", "Typescript", "JavaScript","PostgreSQL","Express"],
    gradient: "from-violet-500 to-pink-500",
    url: "https://silfak.vercel.app/",
    featured: true,
  },
  {
    id: "kantin-digital",
    title: "Kantin Digital",
    description:
      "Digital canteen ordering website with three user roles: Buyer, Seller, and Super Admin.",
    tech: ["Laravel", "JavaScript", "MySQL"],
    gradient: "from-cyan-400 to-blue-500",
    url: "https://kantindigital-upnvj.kesug.com/?i=1",
    // image: "/projects/kantin-digital.jpg", // aktifkan kalau preview otomatis kosong
    featured: true,
  },
  {
    id: "sentra-tahu-scm",
    title: "Web Pabrik Sentra Tahu SCM",
    description:
      "Supply chain management app for raw material procurement, production planning, inventory, and distribution.",
    tech: ["React", "Tailwind","JavaScript", "PostgreSQL", "Supabase"],
    gradient: "from-amber-500 to-red-500",
    url: "https://apps-scm-sentra-tahu-tempe.vercel.app/",
    featured: true,
  },
  {
    id: "kontrakyuk",
    title: "KontrakYuk",
    description:
      "Rental property platform that connects prospective tenants with property owners.",
    tech: ["HTML", "CSS", "JavaScript"], // TODO
    gradient: "from-emerald-500 to-blue-500",
    url: "https://kontrakyuks.netlify.app/",
    featured: false,
  },
  {
    id: "portfolio-2026",
    title: "Personal Portfolio",
    description: "Mypersonal portfolio website.", // TODO
    tech: ["React JS", "Tailwind CSS", "JavaScript", "PostgreSQL", "Supabase"], // TODO
    gradient: "from-sky-400 to-indigo-500",
    url: "https://erlangyudantara.vercel.app/",
    featured: false,
  },
  {
    id: "game-opera",
    title: "Game Opera", // TODO: judul sebenarnya
    description: "Designing and developing web-based coding games, used as an activity for prospective Veterantech members.", // TODO
    tech: ["HTML", "CSS", "JavaScript"], // TODO
    gradient: "from-pink-500 to-orange-400",
    url: "https://game-opera-5enn.vercel.app/",
    featured: false,
  },
  {
    id: "kopirukun",
    title: "Kopi Rukun", // TODO: judul sebenarnya
    description: "Kopi Rukun was my first web development project and marked the beginning of my journey in Front-End Development. Built using HTML and CSS, this website was created to showcase a coffee shop brand while helping me learn the fundamentals of web design, responsive layouts, and user interface development. Through this project, I gained hands-on experience in building and deploying a website from scratch", // TODO
    tech: ["HTML", "CSS"], // TODO
    gradient: "from-amber-600 to-yellow-400",
    url: "https://kopirukun.netlify.app/",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
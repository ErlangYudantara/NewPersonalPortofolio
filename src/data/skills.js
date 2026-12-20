import { Code2, Wrench } from "lucide-react";
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiNodedotjs, SiLaravel,
  SiJavascript, SiPhp, SiPython, SiMysql, SiPostgresql, SiGit, SiGithub,
  SiXampp, SiSupabase, SiVercel, SiGooglecolab, SiCisco,
} from "react-icons/si";
import { FaHtml5, FaCss3Alt } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

// color "currentColor" = ikut warna teks (untuk logo hitam/putih)
export const skillGroups = [
  {
    id: "development",
    title: "Development",
    description: "Responsive, accessible and performant web apps.",
    icon: Code2,
    gradient: "from-sky-400 to-blue-500",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
      { name: "HTML", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    description: "Tools that keep projects organized and shipping.",
    icon: Wrench,
    gradient: "from-amber-400 to-red-500",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "currentColor" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
      { name: "XAMPP", icon: SiXampp, color: "#FB7A24" },
      { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
      { name: "Vercel", icon: SiVercel, color: "currentColor" },
      { name: "Google Colab", icon: SiGooglecolab, color: "#F9AB00" },
      { name: "Cisco", icon: SiCisco, color: "#1BA0D7" },
    ],
  },
];
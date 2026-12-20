import { Home, User, FolderKanban, Award, Mail } from "lucide-react";

export const navLinks = [
  { label: "Home", short: "Home", to: "/", icon: Home },
  { label: "About", short: "About", to: "/about", icon: User },
  { label: "Projects", short: "Projects", to: "/projects", icon: FolderKanban },
  { label: "Certifications", short: "Certs", to: "/certifications", icon: Award },
  { label: "Contact", short: "Contact", to: "/contact", icon: Mail },
];
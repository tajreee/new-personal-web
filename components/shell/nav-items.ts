import { LayoutDashboard, User, FolderGit2, Mail } from "lucide-react";

export const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/about", label: "Tentang", icon: User },
  { href: "/projects", label: "Proyek", icon: FolderGit2 },
  { href: "/contact", label: "Kontak", icon: Mail },
] as const;

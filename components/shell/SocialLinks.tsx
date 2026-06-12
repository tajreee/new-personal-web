import { Mail } from "lucide-react";
import { profile } from "@/config/profile";
import { cn } from "@/lib/cn";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/ui/brand-icons";

const links = [
  { key: "github", href: profile.socials.github, label: "GitHub", icon: GithubIcon },
  { key: "linkedin", href: profile.socials.linkedin, label: "LinkedIn", icon: LinkedinIcon },
  { key: "x", href: profile.socials.x, label: "X", icon: XIcon },
  {
    key: "email",
    href: profile.socials.email ? `mailto:${profile.socials.email}` : undefined,
    label: "Email",
    icon: Mail,
  },
] as const;

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {links
        .filter((l) => l.href)
        .map(({ key, href, label, icon: Icon }) => (
          <a
            key={key}
            href={href}
            target={key === "email" ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={label}
            title={label}
            className="flex size-9 items-center justify-center rounded-[8px] border border-line text-fg-secondary transition-colors hover:border-line-strong hover:bg-elevated hover:text-fg"
          >
            <Icon className="size-[18px]" />
          </a>
        ))}
    </div>
  );
}

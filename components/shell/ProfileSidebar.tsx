import { MapPin } from "lucide-react";
import { profile } from "@/config/profile";
import { Card } from "@/components/ui/primitives";
import { NavMenu } from "./NavMenu";
import { SidebarStats } from "./SidebarStats";
import { SocialLinks } from "./SocialLinks";

export function ProfileSidebar() {
  return (
    <div className="flex flex-col gap-4">
      {/* Profile card */}
      <Card className="overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.banner}
          alt=""
          className="h-20 w-full object-cover"
        />
        <div className="px-4 pb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatar}
            alt={profile.name}
            className="-mt-9 size-16 rounded-full border-4 border-surface bg-elevated object-cover"
          />
          <h1 className="mt-2 text-[17px] text-fg">{profile.name}</h1>
          <p className="mt-1 text-[13px] leading-relaxed text-fg-secondary">
            {profile.headline}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-[12px] text-fg-muted">
            <MapPin className="size-3.5" />
            {profile.location}
          </p>

          {profile.status ? (
            <div className="mt-3 flex items-center gap-2 rounded-[8px] bg-accent-soft px-3 py-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              <span className="text-[12px] text-accent">{profile.status}</span>
            </div>
          ) : null}

          <div className="mt-4">
            <SidebarStats />
          </div>
        </div>
      </Card>

      {/* Navigation */}
      <Card className="p-2">
        <NavMenu />
      </Card>

      {/* Socials */}
      <div className="px-1">
        <p className="mb-2 px-1 text-[11px] tracking-wide text-fg-muted">
          Terhubung
        </p>
        <SocialLinks />
      </div>
    </div>
  );
}

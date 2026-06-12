import type { Metadata } from "next";
import { Briefcase, Sparkles } from "lucide-react";
import { profile } from "@/config/profile";
import { Card, Badge, SectionHeader } from "@/components/ui/primitives";

export const metadata: Metadata = { title: `Tentang · ${profile.name}` };

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <header>
        <h1 className="text-[20px] text-fg">Tentang saya</h1>
        <p className="mt-1 text-[14px] text-fg-secondary">
          Sedikit cerita, pengalaman, dan keahlian.
        </p>
      </header>

      {/* Intro card */}
      <Card className="overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.banner} alt="" className="h-28 w-full object-cover" />
        <div className="px-5 pb-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatar}
            alt={profile.name}
            className="-mt-10 size-20 rounded-full border-4 border-surface bg-elevated"
          />
          <h2 className="mt-3 text-[18px] text-fg">{profile.name}</h2>
          <p className="text-[14px] text-fg-secondary">{profile.headline}</p>
          <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-fg-secondary">
            {profile.bio}
          </p>
        </div>
      </Card>

      {/* Experience */}
      <Card className="p-5">
        <SectionHeader title="Pengalaman" icon={Briefcase} />
        <ol className="mt-4 space-y-5">
          {profile.experience.map((exp, i) => (
            <li key={i} className="relative flex gap-4">
              <div className="flex flex-col items-center">
                <span className="mt-1 size-2.5 rounded-full bg-accent" />
                {i < profile.experience.length - 1 ? (
                  <span className="mt-1 w-px flex-1 bg-line" />
                ) : null}
              </div>
              <div className="pb-1">
                <p className="text-[15px] text-fg">{exp.role}</p>
                <p className="text-[13px] text-fg-secondary">
                  {exp.org} · <span className="text-fg-muted">{exp.period}</span>
                </p>
                {exp.description ? (
                  <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-fg-muted">
                    {exp.description}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </Card>

      {/* Skills */}
      <Card className="p-5">
        <SectionHeader title="Keahlian" icon={Sparkles} />
        <div className="mt-4 flex flex-wrap gap-2">
          {profile.skills.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>
      </Card>
    </div>
  );
}

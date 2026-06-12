import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare } from "lucide-react";
import { profile } from "@/config/profile";
import { Card, SectionHeader } from "@/components/ui/primitives";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/shell/SocialLinks";

export const metadata: Metadata = { title: `Kontak · ${profile.name}` };

export default function ContactPage() {
  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <header>
        <h1 className="text-[20px] text-fg">Hubungi saya</h1>
        <p className="mt-1 text-[14px] text-fg-secondary">
          Punya ide, peluang, atau sekadar menyapa? Kirim pesan.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
        <Card className="p-5">
          <SectionHeader title="Kirim pesan" icon={MessageSquare} />
          <div className="mt-4">
            <ContactForm />
          </div>
        </Card>

        <Card className="flex flex-col gap-5 p-5">
          <div>
            <p className="text-[13px] text-fg-muted">Email</p>
            <a
              href={`mailto:${profile.socials.email}`}
              className="mt-1 flex items-center gap-2 text-[14px] text-fg hover:text-accent"
            >
              <Mail className="size-4 text-fg-muted" />
              {profile.socials.email}
            </a>
          </div>
          <div>
            <p className="text-[13px] text-fg-muted">Lokasi</p>
            <p className="mt-1 flex items-center gap-2 text-[14px] text-fg">
              <MapPin className="size-4 text-fg-muted" />
              {profile.location}
            </p>
          </div>
          <div>
            <p className="mb-2 text-[13px] text-fg-muted">Media sosial</p>
            <SocialLinks />
          </div>
        </Card>
      </div>
    </div>
  );
}

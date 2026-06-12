import { Coffee, MapPin, Clock } from "lucide-react";
import { profile } from "@/config/profile";
import { Card, SectionHeader } from "@/components/ui/primitives";

export function StatusWidget() {
  return (
    <Card className="p-4">
      <SectionHeader title="Sedang berlangsung" icon={Coffee} />
      <ul className="mt-3 flex flex-col gap-2.5 text-[13px] text-fg-secondary">
        <li className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-accent" />
          {profile.status}
        </li>
        <li className="flex items-center gap-2">
          <MapPin className="size-4 text-fg-muted" />
          {profile.location}
        </li>
        <li className="flex items-center gap-2">
          <Clock className="size-4 text-fg-muted" />
          Biasanya membalas dalam 24 jam
        </li>
      </ul>
    </Card>
  );
}

import { Layers } from "lucide-react";
import { profile } from "@/config/profile";
import { Card, Badge, SectionHeader } from "@/components/ui/primitives";

export function TechStackWidget() {
  return (
    <Card className="p-4">
      <SectionHeader title="Tech stack" icon={Layers} />
      <div className="mt-3 flex flex-wrap gap-2">
        {profile.skills.map((s) => (
          <Badge key={s} tone="neutral">
            {s}
          </Badge>
        ))}
      </div>
    </Card>
  );
}

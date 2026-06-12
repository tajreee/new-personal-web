import { cn } from "@/lib/cn";

export function Card({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
}) {
  return (
    <Tag
      className={cn(
        "rounded-[12px] border border-line bg-surface",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Badge({
  children,
  className,
  tone = "accent",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "accent" | "neutral";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[8px] px-3 py-1 text-xs",
        tone === "accent"
          ? "bg-accent-soft text-accent"
          : "border border-line bg-elevated text-fg-secondary",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SectionHeader({
  title,
  subtitle,
  icon: Icon,
  action,
  className,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ComponentType<{ className?: string }>;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="flex items-start gap-3">
        {Icon ? (
          <span className="mt-0.5 flex size-8 items-center justify-center rounded-[8px] bg-accent-soft text-accent">
            <Icon className="size-4" />
          </span>
        ) : null}
        <div>
          <h2 className="text-[15px] text-fg">{title}</h2>
          {subtitle ? (
            <p className="mt-0.5 text-[13px] text-fg-muted">{subtitle}</p>
          ) : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

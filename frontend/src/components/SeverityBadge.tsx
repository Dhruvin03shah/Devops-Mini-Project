type SeverityBadgeProps = {
  level: "mild" | "moderate" | "critical";
};

const severityConfig = {
  mild: {
    label: "Mild",
    classes: "bg-emerald-100 text-emerald-600",
  },
  moderate: {
    label: "Moderate",
    classes: "bg-amber-100 text-amber-600",
  },
  critical: {
    label: "Critical",
    classes: "bg-red-100 text-red-600",
  },
};

export function SeverityBadge({ level }: SeverityBadgeProps) {
  const config = severityConfig[level];
  return (
    <span className={`rounded-full px-4 py-1 text-sm font-semibold ${config.classes}`}>
      Severity: {config.label}
    </span>
  );
}


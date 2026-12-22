import { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  description?: string;
  color?: string;
}

export default function EmptyState({
  icon: Icon,
  title,
  description,
  color = "var(--text-muted)"
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: `color-mix(in srgb, ${color} 9%, transparent)` }}
      >
        <Icon size={24} style={{ color }} />
      </div>
      <div className="font-semibold mb-1" style={{ color: "var(--text-primary)" }}>{title}</div>
      {description && (
        <div className="text-gray-500 text-sm max-w-xs">{description}</div>
      )}
    </div>
  );
}

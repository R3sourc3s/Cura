import {
  Users,
  ClipboardList,
  Pill,
  CheckCircle,
  LucideIcon
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  clipboard: ClipboardList,
  pill: Pill,
  "check-circle": CheckCircle
};

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
}

export default function StatCard({
  title,
  value,
  change,
  icon
}: StatCardProps) {
  const IconComponent = iconMap[icon] || Users;

  return (
    <div className="rounded-2xl p-6" style={{ background: "var(--bg-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>{title}</p>
          <p className="lp-serif text-3xl mt-1" style={{ color: "var(--text-primary)" }}>{value}</p>
          <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>{change}</p>
        </div>
        <div className="p-3 rounded-full" style={{ background: "rgba(13, 148, 136, 0.1)" }}>
          <IconComponent className="h-6 w-6" style={{ color: "var(--c-teal)" }} />
        </div>
      </div>
    </div>
  );
}

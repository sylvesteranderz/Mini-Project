type BadgeProps = {
  children: React.ReactNode;
  tone?: "default" | "success" | "warning" | "muted" | "danger";
  className?: string;
};

const toneClasses: Record<NonNullable<BadgeProps["tone"]>, string> = {
  default: "border-slate-200 bg-white text-slate-700",
  success: "border-[#2A9D8F]/20 bg-[#2A9D8F]/10 text-[#2A9D8F]",
  warning: "border-[#FFB703]/20 bg-[#FFB703]/15 text-[#9A6700]",
  muted: "border-slate-200 bg-[var(--color-surface-muted)] text-slate-600",
  danger: "border-[#E63946]/20 bg-[#E63946]/10 text-[#B42334]",
};

export function Badge({ children, tone = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] ${toneClasses[tone]} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
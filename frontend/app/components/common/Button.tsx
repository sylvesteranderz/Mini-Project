type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  fullWidth?: boolean;
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[var(--color-primary)] text-white shadow-[0_10px_24px_rgba(19,111,99,0.16)] hover:translate-y-[-1px] hover:bg-[#11584f]",
  secondary:
    "border border-slate-200 bg-white text-[var(--color-dark)] hover:border-[var(--color-primary)]/30 hover:bg-[var(--color-surface-muted)]",
  ghost: "text-slate-700 hover:bg-[var(--color-surface-muted)]",
};

export function Button({
  children,
  className = "",
  variant = "primary",
  fullWidth = false,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)]/60 active:scale-[0.98] ${variantClasses[variant]} ${fullWidth ? "w-full" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
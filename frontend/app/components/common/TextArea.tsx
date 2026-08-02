type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
};

export function TextArea({ label, hint, id, className = "", ...props }: TextAreaProps) {
  const textAreaId = id ?? props.name;

  return (
    <label className="flex flex-col gap-2 text-sm text-slate-700" htmlFor={textAreaId}>
      {label && <span className="font-medium text-slate-700">{label}</span>}
      <textarea
        id={textAreaId}
        className={`min-h-32 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-[var(--color-primary)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/20 ${className}`.trim()}
        {...props}
      />
      {hint && <span className="text-xs text-slate-500">{hint}</span>}
    </label>
  );
}
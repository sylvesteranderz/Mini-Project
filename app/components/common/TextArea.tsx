type TextAreaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
};

export function TextArea({ label, hint, id, className = "", ...props }: TextAreaProps) {
  const textAreaId = id ?? props.name;

  return (
    <label className="flex flex-col gap-2 text-sm text-slate-200" htmlFor={textAreaId}>
      {label && <span className="font-medium text-slate-100">{label}</span>}
      <textarea
        id={textAreaId}
        className={`min-h-32 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-slate-50 placeholder:text-slate-500 focus:border-cyan-300/70 focus:outline-none focus:ring-2 focus:ring-cyan-300/30 ${className}`.trim()}
        {...props}
      />
      {hint && <span className="text-xs text-slate-400">{hint}</span>}
    </label>
  );
}
type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-soft ${className}`.trim()}>
      {children}
    </div>
  );
}
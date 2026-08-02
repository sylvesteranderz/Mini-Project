type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_16px_40px_rgba(31,41,55,0.06)] ${className}`.trim()}>
      {children}
    </div>
  );
}
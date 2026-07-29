type BrandMarkProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClasses: Record<NonNullable<BrandMarkProps["size"]>, string> = {
  sm: "h-8 w-8",
  md: "h-11 w-11",
  lg: "h-14 w-14",
};

export function BrandMark({ size = "md", className = "" }: BrandMarkProps) {
  return (
    <img
      src="/logo.webp"
      alt="ServLink logo"
      className={`rounded-2xl object-cover ${sizeClasses[size]} ${className}`.trim()}
    />
  );
}
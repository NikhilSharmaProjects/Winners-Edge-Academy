type Props = {
  size?: "sm" | "md";
  showWordmark?: boolean;
  className?: string;
};

export function BrandLogo({ size = "md", showWordmark = true, className = "" }: Props) {
  const boxSize = size === "sm" ? "size-9" : "size-10";
  const imagePadding = size === "sm" ? "p-1.5" : "p-2";
  const wordmarkClass = size === "sm" ? "text-lg" : "text-xl";

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className={`${boxSize} rounded-lg bg-white ring-1 ring-brand-primary/10 shadow-sm overflow-hidden ${imagePadding} grid place-items-center shrink-0`}>
        <img
          src="/logo.jpeg"
          alt="Winners Edge Academy logo"
          className="size-full object-contain"
          loading="eager"
          decoding="async"
        />
      </span>
      {showWordmark && (
        <span className={`font-serif font-bold ${wordmarkClass} tracking-tight`}>
          Winners Edge Academy
        </span>
      )}
    </div>
  );
}
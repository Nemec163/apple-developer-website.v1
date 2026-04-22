type BrandWordmarkProps = {
  className?: string;
};

export function BrandWordmark({ className }: BrandWordmarkProps) {
  const classes = ["brand-wordmark", className].filter(Boolean).join(" ");

  return (
    <span className={classes}>
      <span className="brand-wordmark-word">NMC</span>
      <span className="brand-wordmark-meta">software studio</span>
    </span>
  );
}

import { cn } from "@/lib/cn";

export function LogoMark({
  size = 32,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <rect width="32" height="32" rx="8" fill="#0060FF" />
      <path
        d="M16.1 7.2c-3.15 0-5.35 1.55-5.7 3.85h3.15c.22-.95 1.15-1.55 2.5-1.55 1.4 0 2.25.62 2.25 1.55 0 .88-.7 1.38-2.35 1.85l-2.15.6c-2.85.8-4.35 2.2-4.35 4.55 0 2.75 2.4 4.65 6.05 4.65 3.35 0 5.65-1.6 6.05-4.1h-3.2c-.25 1.1-1.3 1.8-2.85 1.8-1.5 0-2.4-.65-2.4-1.6 0-.9.75-1.4 2.45-1.88l2.1-.58c2.95-.82 4.5-2.25 4.5-4.62 0-2.7-2.35-4.52-5.95-4.52Z"
        fill="white"
      />
    </svg>
  );
}

export function Logo({
  size = 32,
  wordmark = true,
  className,
  tone = "dark",
  compact = false,
}: {
  size?: number;
  wordmark?: boolean;
  className?: string;
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark size={size} />
      {wordmark ? (
        <span
          className={cn(
            "font-semibold tracking-[-0.03em] leading-none",
            compact ? "text-[15px]" : "text-[17px]",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          Sayt Studio
        </span>
      ) : null}
    </span>
  );
}

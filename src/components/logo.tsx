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
      <path
        fill="#0060FF"
        d="M11.2 2.4h9.6c1.7 0 3.2.9 4 2.3l3.4 5.6c.9 1.5.9 3.3 0 4.8l-3.4 5.6c-.8 1.4-2.3 2.3-4 2.3h-9.6c-1.7 0-3.2-.9-4-2.3L3.8 15.1c-.9-1.5-.9-3.3 0-4.8l3.4-5.6c.8-1.4 2.3-2.3 4-2.3Z"
      />
      <path
        fill="#fff"
        d="M22.2 9.1h-8.4c-1.15 0-1.85.85-1.45 1.75l2.15 3.7h5.55c.85 0 1.35.75 1.05 1.5l-2.35 4.15c-.35.65-1 .95-1.7.95H9.6v-2.55h6.15l1.85-3.25h-6.7c-.85 0-1.35-.7-1.05-1.45l2.35-4.15c.35-.65 1-.95 1.7-.95H22.2V9.1Z"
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

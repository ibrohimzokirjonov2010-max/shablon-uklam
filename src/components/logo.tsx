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
        d="M21.6 11.1c0-1.9-1.6-3.2-4-3.2h-3.4c-2.1 0-3.4 1-3.4 2.5 0 1.2.8 2 2.7 2.4l3.6.8c2 .5 3.2 1.4 3.2 3 0 1.9-1.7 3.2-4.1 3.2h-3.6"
        fill="none"
        stroke="#fff"
        strokeWidth="3.15"
        strokeLinecap="round"
        strokeLinejoin="round"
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

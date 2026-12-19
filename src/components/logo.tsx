import { cn } from "@/lib/cn";

export function LogoMark({
  size = 32,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src="/design/logo.png"
      alt=""
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      style={{ width: size, height: size }}
    />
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
    <span className={cn("inline-flex items-center gap-2.5 align-middle", className)}>
      <LogoMark size={size} />
      {wordmark ? (
        <span
          className={cn(
            "font-bold tracking-[-0.03em] leading-none",
            compact ? "text-[16px]" : "text-[18px]",
            tone === "light" ? "text-white" : "text-ink",
          )}
        >
          Sayt Studio
        </span>
      ) : null}
    </span>
  );
}

"use client";

import { Loader2, X } from "lucide-react";
import {
  useEffect,
  useId,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "soft" | "ghost" | "danger" | "danger-soft";
type ButtonSize = "lg" | "md" | "sm";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white shadow-sm hover:bg-primary-hover active:bg-primary-press disabled:bg-primary/40",
  secondary:
    "bg-white text-ink border border-line hover:bg-slate-50 active:bg-slate-100",
  soft: "bg-primary-soft text-primary hover:bg-[#d9e8ff] active:bg-[#cdddff]",
  ghost: "bg-transparent text-body hover:bg-slate-100",
  danger: "bg-danger text-white hover:bg-[#b91c1c] active:bg-[#991b1b]",
  "danger-soft": "bg-red-50 text-danger hover:bg-red-100",
};

const buttonSizes: Record<ButtonSize, string> = {
  lg: "h-12 px-5 text-[15px] rounded-[10px] gap-2",
  md: "h-10 px-4 text-sm rounded-[10px] gap-2",
  sm: "h-8 px-3 text-[13px] rounded-lg gap-1.5",
};

export function Button({
  variant = "primary",
  size = "md",
  loading,
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap",
        buttonVariants[variant],
        buttonSizes[size],
        className,
      )}
      disabled={props.disabled || loading}
      {...props}
    >
      {loading ? <Loader2 className="size-4 ss-spin" /> : null}
      {children}
    </button>
  );
}

export function Field({
  label,
  hint,
  error,
  children,
  className,
}: {
  label?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn("block", className)}>
      {label ? (
        <span className="mb-1.5 block text-[13px] font-medium text-ink">{label}</span>
      ) : null}
      {children}
      {error ? <span className="mt-1 block text-xs text-danger">{error}</span> : null}
      {!error && hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

const fieldClass =
  "h-11 w-full rounded-[10px] border border-line bg-white px-3 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:bg-slate-50 disabled:text-muted";

export function Input({
  className,
  invalid,
  icon,
  suffix,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
  icon?: ReactNode;
  suffix?: ReactNode;
}) {
  if (icon || suffix) {
    return (
      <span
        className={cn(
          "flex h-11 items-center gap-2 rounded-[10px] border bg-white px-3 focus-within:ring-2 focus-within:ring-primary/20",
          invalid ? "border-danger focus-within:ring-danger/20" : "border-line focus-within:border-primary",
          props.disabled && "bg-slate-50",
          className,
        )}
      >
        {icon ? <span className="text-muted">{icon}</span> : null}
        <input
          className="h-full w-full bg-transparent text-sm text-ink outline-none placeholder:text-slate-400 disabled:text-muted"
          {...props}
        />
        {suffix ? <span className="shrink-0 text-sm text-muted">{suffix}</span> : null}
      </span>
    );
  }
  return (
    <input
      className={cn(fieldClass, invalid && "border-danger focus:ring-danger/20", className)}
      {...props}
    />
  );
}

export function Textarea({
  className,
  invalid,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      className={cn(
        "min-h-24 w-full rounded-[10px] border bg-white px-3 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-primary/20",
        invalid ? "border-danger" : "border-line focus:border-primary",
        className,
      )}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(fieldClass, "pr-8", className)} {...props}>
      {children}
    </select>
  );
}

const badgeTones = {
  green: "bg-emerald-50 text-emerald-700",
  blue: "bg-primary-soft text-primary",
  purple: "bg-violet-50 text-violet-700",
  orange: "bg-amber-50 text-amber-700",
  red: "bg-red-50 text-red-600",
  gray: "bg-slate-100 text-slate-600",
  gold: "bg-amber-50 text-amber-800",
} as const;

export function Badge({
  tone = "gray",
  children,
  className,
  dot,
}: {
  tone?: keyof typeof badgeTones;
  children: ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        badgeTones[tone],
        className,
      )}
    >
      {dot ? <span className="size-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  );
}

export function Switch({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn("inline-flex items-center gap-2 text-left", disabled && "opacity-50")}
    >
      <span
        className={cn(
          "relative h-6 w-10 shrink-0 rounded-full transition-colors",
          checked ? "bg-primary" : "bg-slate-200",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform",
            checked ? "translate-x-[18px]" : "translate-x-0.5",
          )}
        />
      </span>
      {label ? <span className="text-sm text-ink">{label}</span> : null}
    </button>
  );
}

export function Checkbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2 text-left text-sm text-ink"
    >
      <span
        className={cn(
          "grid size-[18px] place-items-center rounded-[5px] border",
          checked ? "border-primary bg-primary text-white" : "border-slate-300 bg-white",
        )}
      >
        {checked ? (
          <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M3 8.2 6.2 11.4 13 4.6" />
          </svg>
        ) : null}
      </span>
      {label}
    </button>
  );
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  className,
}: {
  value: T;
  onChange: (next: T) => void;
  options: { id: T; label: ReactNode }[];
  className?: string;
}) {
  return (
    <div className={cn("inline-flex rounded-xl bg-slate-100 p-1", className)}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.id)}
          className={cn(
            "h-8 rounded-lg px-3 text-[13px] font-medium transition",
            value === option.id ? "bg-primary text-white shadow-sm" : "text-body hover:text-ink",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function SegmentedLight<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (next: T) => void;
  options: { id: T; label: ReactNode }[];
}) {
  return (
    <div className="inline-flex rounded-xl border border-line bg-white p-1 shadow-sm">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => onChange(option.id)}
          className={cn(
            "h-8 rounded-lg px-3 text-[13px] font-medium",
            value === option.id ? "bg-white text-ink shadow-sm ring-1 ring-line" : "text-muted",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function IconTile({
  children,
  tone = "blue",
  size = "md",
}: {
  children: ReactNode;
  tone?: "blue" | "green" | "red" | "purple" | "orange" | "gray" | "gold";
  size?: "sm" | "md" | "lg";
}) {
  const tones = {
    blue: "bg-primary-soft text-primary",
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-red-50 text-red-600",
    purple: "bg-violet-50 text-violet-600",
    orange: "bg-amber-50 text-amber-600",
    gray: "bg-slate-100 text-slate-600",
    gold: "bg-amber-50 text-amber-700",
  };
  const sizes = { sm: "size-8 rounded-lg", md: "size-10 rounded-xl", lg: "size-12 rounded-2xl" };
  return (
    <span className={cn("grid shrink-0 place-items-center", tones[tone], sizes[size])}>{children}</span>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  width = 560,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children: ReactNode;
  width?: number;
  footer?: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <button className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" onClick={onClose} aria-label="Yopish" />
      <div
        className="relative max-h-[calc(90vh/var(--ui))] overflow-auto rounded-[20px] bg-white shadow-lg"
        style={{ width }}
        role="dialog"
        aria-modal
      >
        {title ? (
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div className="text-base font-semibold text-ink">{title}</div>
            <button onClick={onClose} className="grid size-8 place-items-center rounded-lg text-muted hover:bg-slate-100" aria-label="Yopish">
              <X className="size-4" />
            </button>
          </div>
        ) : null}
        <div className="p-5">{children}</div>
        {footer ? <div className="flex justify-end gap-2 border-t border-line px-5 py-4">{footer}</div> : null}
      </div>
    </div>
  );
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  footer,
  width = 380,
}: {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <button className="absolute inset-0 bg-slate-900/30" onClick={onClose} aria-label="Yopish" />
      <aside
        className="absolute inset-y-0 right-0 flex flex-col bg-white shadow-lg"
        style={{ width }}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div className="font-semibold text-ink">{title}</div>
          <button onClick={onClose} className="grid size-8 place-items-center rounded-lg hover:bg-slate-100" aria-label="Yopish">
            <X className="size-4" />
          </button>
        </div>
        <div className="panel-scroll flex-1 overflow-auto p-5">{children}</div>
        {footer ? <div className="flex gap-2 border-t border-line p-4">{footer}</div> : null}
      </aside>
    </div>
  );
}

export function BottomSheet({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-end">
      <button className="absolute inset-0 bg-slate-900/40" onClick={onClose} aria-label="Yopish" />
      <div className="relative max-h-[82%] overflow-auto rounded-t-[24px] bg-white pb-4 shadow-lg">
        <div className="flex justify-center pt-2.5">
          <span className="h-1 w-10 rounded-full bg-slate-200" />
        </div>
        {title ? (
          <div className="flex items-center justify-between px-4 py-3">
            <div className="text-base font-semibold text-ink">{title}</div>
            <button onClick={onClose} className="grid size-8 place-items-center rounded-full hover:bg-slate-100" aria-label="Yopish">
              <X className="size-4" />
            </button>
          </div>
        ) : null}
        <div className="px-4">{children}</div>
        {footer ? <div className="mt-3 px-4">{footer}</div> : null}
      </div>
    </div>
  );
}

export function Pagination({
  page,
  pages,
  onPage,
}: {
  page: number;
  pages: number;
  onPage: (page: number) => void;
}) {
  const items = Array.from({ length: Math.min(pages, 5) }, (_, index) => index + 1);
  return (
    <div className="flex items-center gap-1">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onPage(item)}
          className={cn(
            "grid size-8 place-items-center rounded-lg text-sm font-medium",
            item === page ? "bg-primary text-white" : "text-body hover:bg-slate-100",
          )}
        >
          {item}
        </button>
      ))}
      {pages > 5 ? <span className="px-1 text-muted">… {pages}</span> : null}
    </div>
  );
}

export function Progress({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("h-2 overflow-hidden rounded-full bg-slate-100", className)}>
      <div className="h-full rounded-full bg-primary" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Slider({
  value,
  min = 0,
  max = 100,
  onChange,
}: {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-primary"
    />
  );
}

export function EmptyState({
  icon,
  title,
  text,
  action,
}: {
  icon?: ReactNode;
  title: string;
  text?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      {icon ? <div className="mb-4 text-primary">{icon}</div> : null}
      <div className="text-lg font-semibold text-ink">{title}</div>
      {text ? <p className="mt-1 max-w-sm text-sm text-muted">{text}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-md border border-line bg-slate-50 px-1.5 py-0.5 text-[11px] font-medium text-muted">
      {children}
    </kbd>
  );
}

import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "default" | "light";
  showText?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { mark: 32, text: "text-lg" },
  md: { mark: 40, text: "text-xl" },
  lg: { mark: 52, text: "text-2xl" },
};

export function Logo({ className, variant = "default", showText = true, size = "md" }: LogoProps) {
  const { mark, text } = sizes[size];
  const titleColor = variant === "light" ? "text-white" : "text-brand-heading";
  const subColor = variant === "light" ? "text-brand-highlight" : "text-brand-secondary";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg width={mark} height={mark} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
        <defs>
          <linearGradient id="td-logo-gradient" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop stopColor="#091A65" />
            <stop offset="1" stopColor="#0152EF" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#td-logo-gradient)" />
        <path d="M18 20h10.5c6.4 0 10.5 3.1 10.5 8.2 0 3.8-2.4 6.4-6.4 7.4l7.2 12.4h-8.1l-6.2-11.2h-3.5v11.2H18V20Zm8.4 13.7c3.1 0 5-1.5 5-4.1 0-2.5-1.9-3.9-5-3.9h-3.3v8Z" fill="#fff" />
        <path d="M42 20h8.7v24.8h-8.7V20Z" fill="#fff" />
      </svg>
      {showText ? (
        <span className="flex flex-col leading-none">
          <span className={cn("font-heading font-extrabold tracking-tight", text, titleColor)}>
            TECH DELICE
          </span>
          <span className={cn("mt-1 text-[11px] font-semibold uppercase tracking-[0.18em]", subColor)}>
            Built on Trust. Driven by Performance.
          </span>
        </span>
      ) : null}
    </span>
  );
}

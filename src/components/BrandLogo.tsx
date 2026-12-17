import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  inverse?: boolean;
  className?: string;
  linked?: boolean;
}

const Mark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 40 40"
    className={cn("h-10 w-10", className)}
    fill="none"
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="12" fill="currentColor" />
    <path d="M10 19.5 20 11l10 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-17a1.5 1.5 0 0 1-1.5-1.5v-10Z" stroke="var(--logo-mark, hsl(var(--primary-foreground)))" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M16 30V21h8v9M16 24l8-7" stroke="var(--logo-mark, hsl(var(--primary-foreground)))" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BrandLogo = ({ inverse = false, className, linked = true }: BrandLogoProps) => {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className={inverse ? "text-primary-foreground [--logo-mark:hsl(var(--primary))]" : "text-primary"}>
        <Mark />
      </span>
      <span className={cn("text-xl font-extrabold tracking-[-0.04em]", inverse ? "text-primary-foreground" : "text-foreground")}>
        Nest<span className={inverse ? "text-primary-foreground/70" : "text-primary"}>Haven</span>
      </span>
    </span>
  );

  return linked ? <Link to="/" aria-label="NestHaven bosh sahifasi">{content}</Link> : content;
};

export default BrandLogo;

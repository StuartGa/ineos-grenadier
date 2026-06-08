import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline-dark" | "outline-red";
type ButtonSize = "md" | "sm";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  href?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-container text-white hover:bg-error-container border-transparent",
  secondary:
    "bg-transparent border-2 border-on-surface text-on-surface hover:bg-on-surface hover:text-surface",
  "outline-dark":
    "bg-transparent border border-black text-black hover:bg-black hover:text-white",
  "outline-red":
    "bg-transparent border border-primary-container text-primary-container hover:bg-primary-container hover:text-white",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "px-8 py-3 md:py-4",
  sm: "px-6 py-2 text-sm",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg font-button text-sm font-bold uppercase tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container/60 disabled:cursor-not-allowed disabled:opacity-60";

export function Button({
  variant = "primary",
  size = "md",
  showArrow = false,
  className,
  children,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);
  const content = (
    <>
      {children}
      {showArrow ? <Icon name="arrow_forward" className="text-sm" /> : null}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}

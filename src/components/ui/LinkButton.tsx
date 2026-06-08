import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "outline-dark" | "outline-red";
  showArrow?: boolean;
  className?: string;
};

const variants = {
  "outline-dark":
    "border border-black text-black hover:bg-black hover:text-white",
  "outline-red":
    "border border-primary-container text-primary-container hover:bg-primary-container hover:text-white",
};

export function LinkButton({
  href,
  children,
  variant = "outline-dark",
  showArrow = false,
  className,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-2 text-sm font-bold uppercase tracking-wide transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container/60",
        variants[variant],
        className,
      )}
    >
      {children}
      {showArrow ? <Icon name="arrow_forward" className="text-sm" /> : null}
    </Link>
  );
}

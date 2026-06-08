import { cn } from "@/lib/utils";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "light" | "dark";
};

export function Card({ children, className, variant = "light" }: CardProps) {
  return (
    <div
      className={cn(
        "rounded border",
        variant === "light"
          ? "border-neutral-200 bg-white"
          : "border-white/10 bg-card-dark",
        className,
      )}
    >
      {children}
    </div>
  );
}

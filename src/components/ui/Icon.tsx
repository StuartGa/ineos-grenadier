import { cn } from "@/lib/utils";

type IconProps = {
  name: string;
  className?: string;
};

export function Icon({ name, className }: IconProps) {
  return (
    <span
      className={cn("material-symbols-outlined leading-none", className)}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}

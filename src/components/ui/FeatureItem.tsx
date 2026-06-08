import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type FeatureItemProps = {
  icon: string;
  title: string;
  subtitle: string;
  inverted?: boolean;
  iconClassName?: string;
  className?: string;
};

export function FeatureItem({
  icon,
  title,
  subtitle,
  inverted = false,
  iconClassName,
  className,
}: FeatureItemProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <Icon
        name={icon}
        className={cn(inverted ? "text-primary" : "text-white", iconClassName)}
      />
      <div>
        <p
          className={cn(
            "text-xs font-bold uppercase",
            inverted ? "text-white" : "text-white",
          )}
        >
          {title}
        </p>
        <p className="text-xs text-on-surface-variant">{subtitle}</p>
      </div>
    </div>
  );
}

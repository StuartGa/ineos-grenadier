import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  className?: string;
  titleClassName?: string;
  align?: "left" | "center";
  inverted?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  className,
  titleClassName,
  align = "center",
  inverted = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-4 text-xs font-bold uppercase tracking-widest",
            inverted ? "text-primary" : "text-primary-container",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-3xl font-extrabold uppercase leading-tight md:text-5xl",
          inverted ? "text-white" : "text-black",
          titleClassName,
        )}
      >
        {title}
      </h2>
    </div>
  );
}

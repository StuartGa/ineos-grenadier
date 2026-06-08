import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function Input({ label, className, id, ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <div>
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1 block text-[10px] font-label uppercase text-on-surface-variant"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        className={cn(
          "w-full rounded border border-input-border bg-input-bg px-4 py-3 text-sm text-white transition-colors focus:border-white focus:outline-none focus:ring-2 focus:ring-white/20",
          className,
        )}
        {...props}
      />
    </div>
  );
}

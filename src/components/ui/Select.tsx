import { cn } from "@/lib/utils";

type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
};

export function Select({
  label,
  options,
  placeholder,
  className,
  id,
  defaultValue,
  ...props
}: SelectProps) {
  const selectId = id ?? props.name;
  const resolvedDefault =
    defaultValue ?? (placeholder ? "" : undefined);

  return (
    <div>
      {label ? (
        <label
          htmlFor={selectId}
          className="mb-1 block text-[10px] font-label uppercase text-on-surface-variant"
        >
          {label}
        </label>
      ) : null}
      <select
        id={selectId}
        defaultValue={resolvedDefault}
        className={cn(
          "w-full appearance-none rounded border border-input-border bg-input-bg px-4 py-3 text-sm text-white transition-colors focus:border-white focus:outline-none focus:ring-2 focus:ring-white/20",
          className,
        )}
        {...props}
      >
        {placeholder ? (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils";

type FieldConfig = {
  name: string;
  label?: string;
  placeholder: string;
  type?: "text" | "email" | "tel";
};

type SelectFieldConfig = {
  name: string;
  label?: string;
  placeholder: string;
  options: Array<{ value: string; label: string }>;
  defaultValue?: string;
};

type QuoteFormProps = {
  title: string;
  subtitle?: string;
  submitLabel: string;
  endpoint: "/api/quote" | "/api/leasing";
  fields: FieldConfig[];
  selects?: SelectFieldConfig[];
  className?: string;
  titleClassName?: string;
};

export function QuoteForm({
  title,
  subtitle,
  submitLabel,
  endpoint,
  fields,
  selects = [],
  className,
  titleClassName,
}: QuoteFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage(null);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message ?? "No se pudo enviar el formulario");
      }

      setStatus("success");
      event.currentTarget.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Error inesperado",
      );
    }
  }

  return (
    <div
      className={cn(
        "rounded border border-white/10 bg-[#121212]/90 p-8 backdrop-blur-md",
        className,
      )}
    >
      <h2
        className={cn(
          "mb-6 whitespace-pre-line font-headline text-2xl font-bold uppercase text-white",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mb-6 text-sm text-on-surface-variant">{subtitle}</p>
      ) : null}

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {fields.map((field) => (
          <Input
            key={field.name}
            name={field.name}
            label={field.label}
            placeholder={field.placeholder}
            type={field.type ?? "text"}
            required={field.name !== "company"}
          />
        ))}

        {selects.map((select) => (
          <Select
            key={select.name}
            name={select.name}
            label={select.label}
            placeholder={select.placeholder}
            options={select.options}
            defaultValue={select.defaultValue}
            required
          />
        ))}

        <Button
          type="submit"
          className="mt-4 w-full rounded-lg py-4"
          showArrow
          disabled={status === "loading"}
        >
          {status === "loading" ? "ENVIANDO..." : submitLabel}
        </Button>

        {status === "success" ? (
          <p className="text-center text-sm text-green-400">
            Solicitud enviada correctamente.
          </p>
        ) : null}

        {status === "error" && errorMessage ? (
          <p className="text-center text-sm text-red-400">{errorMessage}</p>
        ) : null}

        <p className="mt-4 flex items-center justify-center gap-1 text-center text-xs text-on-surface-variant">
          <Icon name="lock" className="text-[14px]" />
          Tu información está 100% protegida.
        </p>
      </form>
    </div>
  );
}

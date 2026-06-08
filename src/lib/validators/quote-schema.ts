import { z } from "zod";

export const quoteFormSchema = z.object({
  fullName: z.string().min(2, "Ingresa tu nombre completo"),
  company: z.string().optional(),
  email: z.string().email("Ingresa un correo válido"),
  phone: z.string().min(8, "Ingresa un teléfono válido"),
  model: z.string().min(1, "Selecciona un modelo"),
});

export const leasingFormSchema = z.object({
  fullName: z.string().min(2, "Ingresa tu nombre completo"),
  company: z.string().min(2, "Ingresa el nombre de tu empresa"),
  email: z.string().email("Ingresa un correo válido"),
  phone: z.string().min(8, "Ingresa un teléfono válido"),
  companySize: z.string().min(1, "Selecciona el tamaño de tu empresa"),
});

export type QuoteFormInput = z.infer<typeof quoteFormSchema>;
export type LeasingFormInput = z.infer<typeof leasingFormSchema>;

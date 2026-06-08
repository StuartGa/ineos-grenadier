import { describe, expect, it } from "vitest";
import { leasingFormSchema, quoteFormSchema } from "@/lib/validators/quote-schema";

describe("quoteFormSchema", () => {
  it("accepts valid quote payloads", () => {
    const result = quoteFormSchema.safeParse({
      fullName: "Ana López",
      company: "Acme",
      email: "ana@example.com",
      phone: "+52 55 1234 5678",
      model: "wagon",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid emails", () => {
    const result = quoteFormSchema.safeParse({
      fullName: "Ana López",
      email: "not-an-email",
      phone: "+52 55 1234 5678",
      model: "wagon",
    });

    expect(result.success).toBe(false);
  });
});

describe("leasingFormSchema", () => {
  it("requires company size", () => {
    const result = leasingFormSchema.safeParse({
      fullName: "Ana López",
      company: "Acme",
      email: "ana@example.com",
      phone: "+52 55 1234 5678",
      companySize: "",
    });

    expect(result.success).toBe(false);
  });
});

import { NextResponse } from "next/server";
import { quoteFormSchema } from "@/lib/validators/quote-schema";
import { leadService } from "@/services/lead-service";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = quoteFormSchema.parse(body);

    await leadService.submit({
      type: "quote",
      payload: data,
      submittedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Solicitud inválida";
    return NextResponse.json({ message }, { status: 400 });
  }
}

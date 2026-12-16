import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { formatPrice, getInstrument } from "./instruments";
import { purchaseRequestSchema } from "./purchase-requests";

export const submitPurchaseRequest = createServerFn({ method: "POST" })
  .inputValidator((input) => purchaseRequestSchema.parse(input))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const instrument = getInstrument(data.slug);
    if (!instrument) return { ok: false };

    const id = crypto.randomUUID();
    const email = data.email === "" ? null : data.email;
    const message = data.message === "" ? null : data.message;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("purchase_requests").insert({
      id,
      instrument_slug: instrument.slug,
      instrument_name: instrument.name,
      customer_name: data.name,
      phone: data.phone,
      email,
      message,
    });
    if (error) {
      console.error("purchase request not stored", error.message);
      return { ok: false };
    }
    if (data.trap) return { ok: true }; // a bot: stored, not emailed

    await notifyOwner(
      {
        subject: `Cerere nouă pentru ${instrument.name}`,
        text: [
          `Instrument: ${instrument.name} (${formatPrice(instrument.priceLei)})`,
          `Nume: ${data.name}`,
          `Telefon: ${data.phone}`,
          `Email: ${email ?? "—"}`,
          "",
          message ?? "(fără mesaj)",
        ].join("\n"),
        ...(email ? { replyTo: email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `purchase-request-${id}` },
    );
    return { ok: true };
  });

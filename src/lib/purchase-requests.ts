import { z } from "zod";

/** Shared by the form and the server: what a visitor must fill in to request an instrument. */
export const purchaseRequestSchema = z.object({
  slug: z.string().min(1).max(120),
  name: z.string().trim().min(2, "Scrie numele tău.").max(100, "Numele este prea lung."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s().-]{6,20}$/, "Scrie un număr de telefon valid."),
  email: z.union([z.literal(""), z.email("Adresa de email nu pare corectă.")]),
  message: z.string().trim().max(1000, "Mesajul este prea lung."),
  // Hidden field: people leave it empty, bots fill it in.
  trap: z.string().max(200),
});

export type PurchaseRequestInput = z.infer<typeof purchaseRequestSchema>;

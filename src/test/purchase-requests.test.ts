import { describe, expect, it } from "vitest";
import { purchaseRequestSchema } from "@/lib/purchase-requests";

const valid = {
  slug: "ukulele-harley-benton",
  name: "Ana Pop",
  phone: "0722 123 456",
  email: "",
  message: "",
  trap: "",
};

describe("purchase request rules", () => {
  it("accepts a request with only name and phone", () => {
    expect(purchaseRequestSchema.safeParse(valid).success).toBe(true);
  });

  it("requires a name and a phone number", () => {
    expect(purchaseRequestSchema.safeParse({ ...valid, name: "" }).success).toBe(false);
    expect(purchaseRequestSchema.safeParse({ ...valid, phone: "abc" }).success).toBe(false);
  });

  it("rejects a malformed email when one is given", () => {
    expect(purchaseRequestSchema.safeParse({ ...valid, email: "ana@" }).success).toBe(false);
    expect(purchaseRequestSchema.safeParse({ ...valid, email: "ana@example.com" }).success).toBe(true);
  });
});

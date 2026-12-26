import { describe, expect, it } from "vitest";
import { contactSchema, team } from "@/lib/salon";
describe("Contact requests", () => {
  const input = {
    name: "Jakub",
    phone: "537 379 499",
    specialist: "Dowolny specjalista",
    message: "Zapytanie o strzyżenie",
    trap: "",
  };
  it("accepts the salon phone and each listed specialist", () => {
    expect(contactSchema.safeParse(input).success).toBe(true);
    for (const person of team)
      expect(contactSchema.safeParse({ ...input, specialist: person.name }).success).toBe(true);
  });
  it("rejects an invalid phone number", () =>
    expect(contactSchema.safeParse({ ...input, phone: "abc" }).success).toBe(false));
  it("rejects specialists not listed at the salon", () =>
    expect(contactSchema.safeParse({ ...input, specialist: "Nieznany" }).success).toBe(false));
});

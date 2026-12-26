import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./salon";
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      phone: data.phone,
      specialist: data.specialist,
      message: data.message,
    });
    if (error) {
      console.error("Contact submission could not be saved", error.code);
      return { ok: false };
    }
    if (!data.trap) {
      const { notifyOwner } = await import("@lovable.dev/email-js");
      const notification = await notifyOwner(
        {
          subject: "Salon J. Wujec — nowe zapytanie o wizytę",
          text: `Imię: ${data.name}\nTelefon: ${data.phone}\nSpecjalista: ${data.specialist}\n\n${data.message}`,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
      );
      console.log("owner notification", JSON.stringify(notification));
    }
    return { ok: true };
  });

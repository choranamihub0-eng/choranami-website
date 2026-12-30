import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  submission_type: z.enum(["enquiry", "creator_application", "learning_hub"]),
  name: z.string().min(1).max(200),
  email: z.string().email().max(200),
  message: z.string().min(1).max(5000),
  details: z.record(z.string(), z.string()).optional(),
});

export type ContactSubmissionInput = z.infer<typeof contactSchema>;

export const submitContact = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      submission_type: data.submission_type,
      name: data.name,
      email: data.email,
      message: data.message,
      details: data.details ?? {},
    });

    if (error) {
      console.error("[submitContact] Supabase insert failed:", error);
      throw new Error("We couldn't save your message. Please try again or contact us directly.");
    }

    return { success: true };
  });

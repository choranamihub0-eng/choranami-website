import { createServerFn } from "@tanstack/react-start";

import { contactSubmissionSchema } from "./submission-schema";

const submissionLabels = {
  enquiry: "general enquiry",
  creator_application: "ChoraNami Made application",
  learning_hub: "Learning Hub interest form",
} as const;

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((payload) => contactSubmissionSchema.parse(payload))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const id = crypto.randomUUID();

    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      submission_type: data.submission_type,
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      message: data.message,
      details: data.details,
    });

    if (error) {
      console.error("[submitContact] Could not save a contact submission.", error);
      throw new Error("We couldn't save your message. Please try again or contact us directly.");
    }

    if (!data.website && process.env["LOVABLE_API_KEY"]) {
      try {
        const { notifyOwner } = await import("@lovable.dev/email-js");
        await notifyOwner(
          {
            subject: `New ChoraNami ${submissionLabels[data.submission_type]}`,
            text: [
              `Form: ${submissionLabels[data.submission_type]}`,
              `Name: ${data.name}`,
              `Email: ${data.email}`,
              data.phone ? `Phone: ${data.phone}` : "",
              `Submission reference: ${id}`,
            ]
              .filter(Boolean)
              .join("\n"),
            replyTo: data.email,
          },
          {
            apiKey: process.env["LOVABLE_API_KEY"],
            idempotencyKey: `contact-${id}`,
          },
        );
      } catch (emailError) {
        console.error("[submitContact] Email notification failed:", emailError);
      }
    }

    return { success: true, id };
  });

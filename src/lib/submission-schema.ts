import { z } from "zod";

export const contactSubmissionSchema = z.object({
  submission_type: z.enum(["enquiry", "creator_application", "learning_hub"]),
  name: z.string().trim().min(1, "Please enter your name.").max(200),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().min(1, "Please add a message.").max(5000),
  details: z.record(z.string().max(80), z.string().max(1000)).default({}),
  website: z.string().max(200).optional(),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

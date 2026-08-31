import { z } from "zod";

// Zod schema for contact form validation. Shared by client + route handler.
export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name.").max(80),
  email: z.string().email("Please enter a valid email address."),
  message: z
    .string()
    .min(10, "Message should be at least 10 characters.")
    .max(2000, "Message is too long."),
});

export function validateContact(data) {
  const result = contactSchema.safeParse(data);
  if (result.success) return { success: true, data: result.data };
  return {
    success: false,
    errors: result.error.flatten().fieldErrors,
  };
}

import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.email("Please enter a valid email address"),
  phone: z.string().optional(),
  programme: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const newsletterSchema = z.object({
  email: z.email("Please enter a valid email address"),
});

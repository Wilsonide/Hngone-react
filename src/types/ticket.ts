import { z } from "zod";

export const ticketSchema = z.object({
  id: z.string().optional(),
  title: z
    .string()
    .min(2, "Title is required and must be at least 2 characters"),
  description: z.string().optional(),
  status: z.enum(["open", "in_progress", "closed"]),
});

export type Ticket = z.infer<typeof ticketSchema>;

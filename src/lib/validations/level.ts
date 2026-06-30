import { z } from "zod";

export const levelSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(50, "Name must be 50 characters or less"),
  order: z.coerce
    .number()
    .int("Order must be an integer")
    .min(1, "Order must be at least 1"),
  schoolId: z.string().min(1, "School is required"),
});

export type LevelFormData = z.infer<typeof levelSchema>;

import { z } from "zod";

export const roomSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(50, "Name must be 50 characters or less"),
  type: z
    .enum(["CLASSROOM", "SCIENCE_LAB", "COMPUTER_LAB", "GYM", "LIBRARY", "OTHER"])
    .default("CLASSROOM"),
  capacity: z.coerce
    .number()
    .int("Capacity must be an integer")
    .min(1, "Capacity must be at least 1")
    .default(30),
  schoolId: z.string().min(1, "School is required"),
});

export type RoomFormData = z.infer<typeof roomSchema>;

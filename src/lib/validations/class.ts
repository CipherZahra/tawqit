import { z } from "zod";

export const classSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(50, "Name must be 50 characters or less"),
  levelId: z.string().min(1, "Level is required"),
  studentCount: z.coerce
    .number()
    .int("Student count must be an integer")
    .min(0, "Student count cannot be negative")
    .default(0),
  shift: z.enum(["MORNING", "AFTERNOON", "FULL_DAY"]).default("FULL_DAY"),
  schoolId: z.string().min(1, "School is required"),
});

export type ClassFormData = z.infer<typeof classSchema>;

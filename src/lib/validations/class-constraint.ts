import { z } from "zod";

export const classConstraintSchema = z.object({
  classId: z.string().min(1, "Class is required"),
  type: z.enum([
    "MAX_LESSONS_PER_DAY",
    "MORNING_ONLY",
    "AFTERNOON_ONLY",
    "FIXED_SUBJECT",
    "NO_LAST_PERIOD",
  ]),
  value: z.string().min(1, "Value is required"),
  priority: z.enum(["HARD", "SOFT"]).default("HARD"),
  schoolId: z.string().min(1, "School is required"),
});

export type ClassConstraintFormData = z.infer<typeof classConstraintSchema>;

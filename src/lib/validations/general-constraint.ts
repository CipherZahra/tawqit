import { z } from "zod";

export const generalConstraintSchema = z.object({
  type: z.enum([
    "MAX_LESSONS_PER_DAY",
    "MAX_LESSONS_PER_WEEK",
    "LUNCH_BREAK",
    "NO_CLASSES_ON_DAY",
    "SAME_SUBJECT_LIMIT",
  ]),
  value: z.string().min(1, "Value is required"),
  priority: z.enum(["HARD", "SOFT"]).default("HARD"),
  schoolId: z.string().min(1, "School is required"),
});

export type GeneralConstraintFormData = z.infer<typeof generalConstraintSchema>;

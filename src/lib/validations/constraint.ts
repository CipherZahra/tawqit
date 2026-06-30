import { z } from "zod";

export const constraintSchema = z.object({
  type: z.enum([
    "TEACHER_UNAVAILABLE",
    "MAX_LESSONS_PER_DAY",
    "MAX_CONSECUTIVE_LESSONS",
    "AVOID_GAPS",
    "MORNING_ONLY",
    "AFTERNOON_ONLY",
    "FIXED_LESSON",
    "PREFERRED_ROOM",
    "NO_LAST_PERIOD",
    "CONSECUTIVE_PERIODS",
  ]),
  priority: z.enum(["HARD", "SOFT"]).default("HARD"),
  payload: z.record(z.string(), z.unknown()).default({}),
  schoolId: z.string().min(1, "School is required"),
});

export type ConstraintFormData = z.infer<typeof constraintSchema>;

import { z } from "zod";

export const teacherConstraintSchema = z.object({
  teacherId: z.string().min(1, "Teacher is required"),
  type: z.enum([
    "MAX_LESSONS_PER_DAY",
    "MAX_CONSECUTIVE_LESSONS",
    "PREFERRED_DAYS",
    "AVOID_GAPS",
    "MORNING_ONLY",
    "AFTERNOON_ONLY",
  ]),
  value: z.string().min(1, "Value is required"),
  priority: z.enum(["HARD", "SOFT"]).default("HARD"),
  schoolId: z.string().min(1, "School is required"),
});

export type TeacherConstraintFormData = z.infer<typeof teacherConstraintSchema>;

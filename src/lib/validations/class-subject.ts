import { z } from "zod";

export const classSubjectSchema = z.object({
  classId: z.string().min(1, "Class is required"),
  subjectId: z.string().min(1, "Subject is required"),
  teacherId: z.string().min(1, "Teacher is required"),
  weeklyHours: z.coerce
    .number()
    .int("Weekly hours must be an integer")
    .min(1, "Weekly hours must be at least 1")
    .max(10, "Weekly hours must be at most 10")
    .default(2),
  schoolId: z.string().min(1, "School is required"),
});

export type ClassSubjectFormData = z.infer<typeof classSubjectSchema>;

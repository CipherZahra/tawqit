import { z } from "zod";

export const fixedLessonSchema = z.object({
  classId: z.string().min(1, "Class is required"),
  subjectId: z.string().min(1, "Subject is required"),
  teacherId: z.string().min(1, "Teacher is required"),
  roomId: z.string().optional().or(z.literal("")),
  dayOfWeek: z.enum(["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"]),
  periodId: z.string().min(1, "Period is required"),
  schoolId: z.string().min(1, "School is required"),
});

export type FixedLessonFormData = z.infer<typeof fixedLessonSchema>;

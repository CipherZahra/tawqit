import { z } from "zod";

export const lessonSchema = z.object({
  academicYearId: z.string().min(1, "Academic year is required"),
  classId: z.string().min(1, "Class is required"),
  subjectId: z.string().min(1, "Subject is required"),
  teacherId: z.string().min(1, "Teacher is required"),
  roomId: z.string().optional().or(z.literal("")),
  periodsPerWeek: z.coerce.number().int().min(1).default(1),
  requiresConsecutivePeriods: z.preprocess((v) => v === "true" || v === true, z.boolean()).default(false),
  preferredRoomId: z.string().optional().or(z.literal("")),
  schoolId: z.string().min(1, "School is required"),
});

export type LessonFormData = z.infer<typeof lessonSchema>;

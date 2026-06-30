import { z } from "zod";

export const timetableEntrySchema = z.object({
  timetableId: z.string().min(1, "Timetable is required"),
  lessonId: z.string().min(1, "Lesson is required"),
  classId: z.string().min(1, "Class is required"),
  teacherId: z.string().min(1, "Teacher is required"),
  subjectId: z.string().min(1, "Subject is required"),
  roomId: z.string().optional().or(z.literal("")),
  dayOfWeek: z.enum(["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"]),
  periodId: z.string().min(1, "Period is required"),
});

export type TimetableEntryFormData = z.infer<typeof timetableEntrySchema>;

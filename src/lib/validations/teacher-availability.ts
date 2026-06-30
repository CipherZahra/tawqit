import { z } from "zod";

export const teacherAvailabilitySchema = z.object({
  teacherId: z.string().min(1, "Teacher is required"),
  dayOfWeek: z.enum(["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"]),
  periodId: z.string().min(1, "Period is required"),
  available: z.preprocess((v) => v === "true" || v === true, z.boolean()).default(true),
  schoolId: z.string().min(1, "School is required"),
});

export type TeacherAvailabilityFormData = z.infer<typeof teacherAvailabilitySchema>;

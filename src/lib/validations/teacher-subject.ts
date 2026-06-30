import { z } from "zod";

export const teacherSubjectSchema = z.object({
  teacherId: z.string().min(1, "Teacher is required"),
  subjectId: z.string().min(1, "Subject is required"),
  schoolId: z.string().min(1, "School is required"),
});

export type TeacherSubjectFormData = z.infer<typeof teacherSubjectSchema>;

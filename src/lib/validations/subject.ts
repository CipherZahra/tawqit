import { z } from "zod";

export const subjectSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be 100 characters or less"),
  shortName: z
    .string()
    .min(1, "Short name is required")
    .max(10, "Short name must be 10 characters or less"),
  color: z.string().default("#6366f1"),
  requiresSpecialRoom: z.boolean().default(false),
  schoolId: z.string().min(1, "School is required"),
});

export type SubjectFormData = z.infer<typeof subjectSchema>;

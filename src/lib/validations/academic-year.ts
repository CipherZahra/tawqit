import { z } from "zod";

export const academicYearSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be 100 characters or less"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  isActive: z.boolean().default(false),
  schoolId: z.string().min(1, "School is required"),
});

export type AcademicYearFormData = z.infer<typeof academicYearSchema>;

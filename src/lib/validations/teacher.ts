import { z } from "zod";

export const teacherSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(100, "First name must be 100 characters or less"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(100, "Last name must be 100 characters or less"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .max(20, "Phone must be 20 characters or less")
    .optional()
    .or(z.literal("")),
  employmentType: z
    .enum(["PERMANENT", "TEMPORARY", "PART_TIME"])
    .default("PERMANENT"),
  speciality: z
    .string()
    .max(200, "Speciality must be 200 characters or less")
    .optional()
    .or(z.literal("")),
  color: z.string().default("#3b82f6"),
  schoolId: z.string().min(1, "School is required"),
});

export type TeacherFormData = z.infer<typeof teacherSchema>;

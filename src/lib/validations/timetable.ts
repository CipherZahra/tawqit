import { z } from "zod";

export const timetableSchema = z.object({
  academicYearId: z.string().min(1, "Academic year is required"),
  version: z.coerce.number().int().min(1).default(1),
  status: z.enum(["DRAFT", "GENERATED", "PUBLISHED"]).default("DRAFT"),
  schoolId: z.string().min(1, "School is required"),
});

export type TimetableFormData = z.infer<typeof timetableSchema>;

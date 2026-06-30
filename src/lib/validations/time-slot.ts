import { z } from "zod";

export const timeSlotSchema = z.object({
  dayOfWeek: z.enum(["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"]),
  periodNumber: z.coerce
    .number()
    .int("Period number must be an integer")
    .min(1, "Period number must be at least 1")
    .max(10, "Period number must be at most 10"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  schoolId: z.string().min(1, "School is required"),
});

export type TimeSlotFormData = z.infer<typeof timeSlotSchema>;

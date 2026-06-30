import { z } from "zod";

export const roomConstraintSchema = z.object({
  roomId: z.string().min(1, "Room is required"),
  type: z.enum([
    "UNAVAILABLE_DAY",
    "UNAVAILABLE_PERIOD",
    "RESERVED_FOR_EXAM",
    "MAX_CAPACITY",
    "ONLY_FOR_SUBJECT",
  ]),
  value: z.string().min(1, "Value is required"),
  priority: z.enum(["HARD", "SOFT"]).default("HARD"),
  schoolId: z.string().min(1, "School is required"),
});

export type RoomConstraintFormData = z.infer<typeof roomConstraintSchema>;

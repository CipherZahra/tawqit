"use server";

import { revalidatePath } from "next/cache";
import { timetableSchema } from "@/lib/validations/timetable";
import * as db from "@/lib/db/timetables";
import { getSchoolId } from "@/lib/school";

export async function createTimetable(formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = timetableSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.createTimetable({ ...parsed.data, schoolId });
  revalidatePath("/timetables");
}

export async function updateTimetable(id: string, formData: FormData) {
  const schoolId = getSchoolId();
  const raw = Object.fromEntries(formData);
  const parsed = timetableSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.issues.map((e) => e.message).join(", "));
  await db.updateTimetable(id, schoolId, parsed.data);
  revalidatePath("/timetables");
}

export async function deleteTimetable(id: string) {
  const schoolId = getSchoolId();
  await db.deleteTimetable(id, schoolId);
  revalidatePath("/timetables");
}

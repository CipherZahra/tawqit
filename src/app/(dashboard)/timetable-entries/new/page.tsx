import { getTimetables } from "@/lib/db/timetables";
import { getLessons } from "@/lib/db/lessons";
import { getTimeSlots } from "@/lib/db/time-slots";
import { getSchoolId } from "@/lib/school";
import { TimetableEntryForm } from "../_components/timetable-entry-form";
export const dynamic = "force-dynamic";

export default async function NewTimetableEntryPage() {
  const schoolId = getSchoolId();
  const [timetables, lessons, timeSlots] = await Promise.all([
    getTimetables(schoolId), getLessons(schoolId), getTimeSlots(schoolId),
  ]);
  return <TimetableEntryForm timetables={timetables} lessons={lessons} timeSlots={timeSlots} />;
}

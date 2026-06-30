import { getClasses } from "@/lib/db/classes";
import { getSubjects } from "@/lib/db/subjects";
import { getTeachers } from "@/lib/db/teachers";
import { getRooms } from "@/lib/db/rooms";
import { getTimeSlots } from "@/lib/db/time-slots";
import { getSchoolId } from "@/lib/school";
import { FixedLessonForm } from "../_components/fixed-lesson-form";
export const dynamic = "force-dynamic";

export default async function NewFixedLessonPage() {
  const schoolId = getSchoolId();
  const [classes, subjects, teachers, rooms, timeSlots] = await Promise.all([
    getClasses(schoolId), getSubjects(schoolId), getTeachers(schoolId), getRooms(schoolId), getTimeSlots(schoolId),
  ]);
  return <FixedLessonForm classes={classes} subjects={subjects} teachers={teachers} rooms={rooms} timeSlots={timeSlots} />;
}

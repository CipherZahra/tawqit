import { getTeachers } from "@/lib/db/teachers";
import { getTimeSlots } from "@/lib/db/time-slots";
import { getSchoolId } from "@/lib/school";
import { TeacherAvailabilityForm } from "../_components/teacher-availability-form";
export const dynamic = "force-dynamic";

export default async function NewTeacherAvailabilityPage() {
  const schoolId = getSchoolId();
  const [teachers, timeSlots] = await Promise.all([getTeachers(schoolId), getTimeSlots(schoolId)]);
  return <TeacherAvailabilityForm teachers={teachers} timeSlots={timeSlots} />;
}

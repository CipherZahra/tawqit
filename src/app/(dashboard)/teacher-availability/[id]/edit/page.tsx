import { getTeacherAvailabilityById } from "@/lib/db/teacher-availabilities";
import { getTeachers } from "@/lib/db/teachers";
import { getTimeSlots } from "@/lib/db/time-slots";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { TeacherAvailabilityForm } from "../../_components/teacher-availability-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditTeacherAvailabilityPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const [item, teachers, timeSlots] = await Promise.all([
    getTeacherAvailabilityById(id, schoolId),
    getTeachers(schoolId),
    getTimeSlots(schoolId),
  ]);
  if (!item) notFound();
  return <TeacherAvailabilityForm teachers={teachers} timeSlots={timeSlots} item={item} />;
}

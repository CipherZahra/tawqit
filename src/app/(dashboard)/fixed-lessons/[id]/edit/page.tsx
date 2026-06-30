import { getFixedLessonById } from "@/lib/db/fixed-lessons";
import { getClasses } from "@/lib/db/classes";
import { getSubjects } from "@/lib/db/subjects";
import { getTeachers } from "@/lib/db/teachers";
import { getRooms } from "@/lib/db/rooms";
import { getTimeSlots } from "@/lib/db/time-slots";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { FixedLessonForm } from "../../_components/fixed-lesson-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditFixedLessonPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const [item, classes, subjects, teachers, rooms, timeSlots] = await Promise.all([
    getFixedLessonById(id, schoolId), getClasses(schoolId), getSubjects(schoolId), getTeachers(schoolId), getRooms(schoolId), getTimeSlots(schoolId),
  ]);
  if (!item) notFound();
  return <FixedLessonForm classes={classes} subjects={subjects} teachers={teachers} rooms={rooms} timeSlots={timeSlots} item={item} />;
}

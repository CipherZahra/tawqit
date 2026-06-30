import { getLessonById } from "@/lib/db/lessons";
import { getAcademicYears } from "@/lib/db/academic-years";
import { getClasses } from "@/lib/db/classes";
import { getSubjects } from "@/lib/db/subjects";
import { getTeachers } from "@/lib/db/teachers";
import { getRooms } from "@/lib/db/rooms";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { LessonForm } from "../../_components/lesson-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditLessonPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const [item, academicYears, classes, subjects, teachers, rooms] = await Promise.all([
    getLessonById(id, schoolId), getAcademicYears(schoolId), getClasses(schoolId), getSubjects(schoolId), getTeachers(schoolId), getRooms(schoolId),
  ]);
  if (!item) notFound();
  return <LessonForm academicYears={academicYears} classes={classes} subjects={subjects} teachers={teachers} rooms={rooms} item={item} />;
}

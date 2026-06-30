import { getAcademicYears } from "@/lib/db/academic-years";
import { getClasses } from "@/lib/db/classes";
import { getSubjects } from "@/lib/db/subjects";
import { getTeachers } from "@/lib/db/teachers";
import { getRooms } from "@/lib/db/rooms";
import { getSchoolId } from "@/lib/school";
import { LessonForm } from "../_components/lesson-form";
export const dynamic = "force-dynamic";

export default async function NewLessonPage() {
  const schoolId = getSchoolId();
  const [academicYears, classes, subjects, teachers, rooms] = await Promise.all([
    getAcademicYears(schoolId), getClasses(schoolId), getSubjects(schoolId), getTeachers(schoolId), getRooms(schoolId),
  ]);
  return <LessonForm academicYears={academicYears} classes={classes} subjects={subjects} teachers={teachers} rooms={rooms} />;
}

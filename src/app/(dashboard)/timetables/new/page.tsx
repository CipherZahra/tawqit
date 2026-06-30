import { getAcademicYears } from "@/lib/db/academic-years";
import { getSchoolId } from "@/lib/school";
import { TimetableForm } from "../_components/timetable-form";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";

export default async function NewTimetablePage() {
  const schoolId = getSchoolId();
  const academicYears = await getAcademicYears(schoolId);
  const latest = await prisma.timetable.findFirst({ where: { schoolId }, orderBy: { version: "desc" }, select: { version: true } });
  const nextVersion = (latest?.version ?? 0) + 1;

  return <TimetableForm academicYears={academicYears} nextVersion={nextVersion} />;
}

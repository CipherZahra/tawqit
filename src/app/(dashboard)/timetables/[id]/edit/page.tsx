import { getTimetableById } from "@/lib/db/timetables";
import { getAcademicYears } from "@/lib/db/academic-years";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { TimetableForm } from "../../_components/timetable-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditTimetablePage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const item = await getTimetableById(id, schoolId);
  if (!item) notFound();
  const academicYears = await getAcademicYears(schoolId);
  return <TimetableForm academicYears={academicYears} nextVersion={item.version} item={item} />;
}

import { getTimetableEntryById } from "@/lib/db/timetable-entries";
import { getTimetables } from "@/lib/db/timetables";
import { getLessons } from "@/lib/db/lessons";
import { getTimeSlots } from "@/lib/db/time-slots";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { TimetableEntryForm } from "../../_components/timetable-entry-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditTimetableEntryPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const item = await getTimetableEntryById(id);
  if (!item) notFound();
  const [timetables, lessons, timeSlots] = await Promise.all([
    getTimetables(schoolId), getLessons(schoolId), getTimeSlots(schoolId),
  ]);
  return <TimetableEntryForm timetables={timetables} lessons={lessons} timeSlots={timeSlots} item={item} />;
}

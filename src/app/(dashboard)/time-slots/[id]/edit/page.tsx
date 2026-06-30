import { getTimeSlotById } from "@/lib/db/time-slots";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { TimeSlotForm } from "../../_components/time-slot-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditTimeSlotPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const item = await getTimeSlotById(id, schoolId);
  if (!item) notFound();
  return <TimeSlotForm item={item} />;
}

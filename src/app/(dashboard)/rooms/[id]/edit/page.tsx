import { getRoomById } from "@/lib/db/rooms";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { RoomForm } from "../../_components/room-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditRoomPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const item = await getRoomById(id, schoolId);
  if (!item) notFound();
  return <RoomForm item={item} />;
}

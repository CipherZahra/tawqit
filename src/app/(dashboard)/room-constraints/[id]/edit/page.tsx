import { getRoomConstraintById } from "@/lib/db/room-constraints";
import { getRooms } from "@/lib/db/rooms";
import { getSchoolId } from "@/lib/school";
import { notFound } from "next/navigation";
import { RoomConstraintForm } from "../../_components/room-constraint-form";
export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditRoomConstraintPage({ params }: Props) {
  const { id } = await params;
  const schoolId = getSchoolId();
  const [item, rooms] = await Promise.all([getRoomConstraintById(id, schoolId), getRooms(schoolId)]);
  if (!item) notFound();
  return <RoomConstraintForm rooms={rooms} item={item} />;
}

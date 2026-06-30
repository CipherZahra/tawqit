import { getRooms } from "@/lib/db/rooms";
import { getSchoolId } from "@/lib/school";
import { RoomConstraintForm } from "../_components/room-constraint-form";
export const dynamic = "force-dynamic";

export default async function NewRoomConstraintPage() {
  const schoolId = getSchoolId();
  const rooms = await getRooms(schoolId);
  return <RoomConstraintForm rooms={rooms} />;
}

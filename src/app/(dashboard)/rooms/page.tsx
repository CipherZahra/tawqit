import { getRooms } from "@/lib/db/rooms";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteRoom } from "@/lib/actions/room";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function RoomsPage() {
  const schoolId = getSchoolId();
  const items = await getRooms(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Rooms"
        description="Manage school rooms and facilities"
        actionLabel="New Room"
        actionHref="/rooms/new"
      />
      <DataTable
        columns={[
          { key: "name", header: "Name", render: (item) => <span className="font-medium">{String(item.name)}</span>, sortable: true },
          { key: "type", header: "Type", render: (item) => <Badge variant="secondary">{String(item.type).replace("_", " ")}</Badge>, sortable: true },
          { key: "capacity", header: "Capacity", render: (item) => String(item.capacity), sortable: true },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/rooms/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteRoom(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search rooms..."
      />
    </div>
  );
}

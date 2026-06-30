import { getTimeSlots } from "@/lib/db/time-slots";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteTimeSlot } from "@/lib/actions/time-slot";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TimeSlotsPage() {
  const schoolId = getSchoolId();
  const items = await getTimeSlots(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Time Slots"
        description="Define daily periods for each day of the week"
        actionLabel="New Time Slot"
        actionHref="/time-slots/new"
      />
      <DataTable
        columns={[
          { key: "dayOfWeek", header: "Day", render: (item) => <Badge variant="secondary">{String(item.dayOfWeek)}</Badge>, sortable: true },
          { key: "periodNumber", header: "Period", render: (item) => <span className="font-medium">Period {String(item.periodNumber)}</span>, sortable: true },
          { key: "startTime", header: "Start", render: (item) => String(item.startTime), sortable: true },
          { key: "endTime", header: "End", render: (item) => String(item.endTime), sortable: true },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/time-slots/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteTimeSlot(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search time slots..."
      />
    </div>
  );
}

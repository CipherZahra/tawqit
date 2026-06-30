import { getTeacherAvailabilities } from "@/lib/db/teacher-availabilities";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteTeacherAvailability } from "@/lib/actions/teacher-availability";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TeacherAvailabilityPage() {
  const schoolId = getSchoolId();
  const items = await getTeacherAvailabilities(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teacher Availability"
        description="Define when teachers are available or unavailable"
        actionLabel="New Availability"
        actionHref="/teacher-availability/new"
      />
      <DataTable
        columns={[
          { key: "teacher", header: "Teacher", render: (item) => {
            const a = item as unknown as { teacher: { firstName: string; lastName: string } };
            return <span className="font-medium">{a.teacher.lastName} {a.teacher.firstName}</span>;
          }, sortable: true },
          { key: "dayOfWeek", header: "Day", render: (item) => <Badge variant="secondary">{String(item.dayOfWeek)}</Badge>, sortable: true },
          { key: "periodId", header: "Period", render: (item) => `Period ${String(item.periodId)}`, sortable: true },
          { key: "isAvailable", header: "Status", render: (item) => item.isAvailable ? <Badge>Available</Badge> : <Badge variant="destructive">Unavailable</Badge>, sortable: true },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/teacher-availability/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteTeacherAvailability(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search availability..."
      />
    </div>
  );
}

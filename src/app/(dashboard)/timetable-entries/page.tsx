import { getTimetableEntries } from "@/lib/db/timetable-entries";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteTimetableEntry } from "@/lib/actions/timetable-entry";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TimetableEntriesPage() {
  const items = await getTimetableEntries("");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Timetable Entries"
        description="View scheduled lesson entries"
        actionLabel="New Entry"
        actionHref="/timetable-entries/new"
      />
      <DataTable
        columns={[
          { key: "lesson", header: "Lesson", render: (item) => {
            const e = item as unknown as { lesson: { class: { name: string }; subject: { name: string } } };
            return <span className="font-medium">{e.lesson.class.name} - {e.lesson.subject.name}</span>;
          }, sortable: true },
          { key: "dayOfWeek", header: "Day", render: (item) => <Badge variant="secondary">{String(item.dayOfWeek)}</Badge>, sortable: true },
          { key: "periodId", header: "Period", render: (item) => `Period ${String(item.periodId)}`, sortable: true },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/timetable-entries/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteTimetableEntry(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search entries..."
      />
    </div>
  );
}

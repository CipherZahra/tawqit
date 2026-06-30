import { getFixedLessons } from "@/lib/db/fixed-lessons";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteFixedLesson } from "@/lib/actions/fixed-lesson";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function FixedLessonsPage() {
  const schoolId = getSchoolId();
  const items = await getFixedLessons(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fixed Lessons"
        description="Pre-schedule specific lessons at fixed times"
        actionLabel="New Fixed Lesson"
        actionHref="/fixed-lessons/new"
      />
      <DataTable
        columns={[
          { key: "class", header: "Class", render: (item) => {
            const fl = item as unknown as { class: { name: string } };
            return <span className="font-medium">{fl.class.name}</span>;
          }, sortable: true },
          { key: "subject", header: "Subject", render: (item) => {
            const fl = item as unknown as { subject: { name: string; color: string } };
            return <Badge style={{ backgroundColor: fl.subject.color, color: "#fff" }}>{fl.subject.name}</Badge>;
          }, sortable: true },
          { key: "teacher", header: "Teacher", render: (item) => {
            const fl = item as unknown as { teacher: { firstName: string; lastName: string } };
            return `${fl.teacher.lastName} ${fl.teacher.firstName}`;
          }, sortable: true },
          { key: "dayOfWeek", header: "Day", render: (item) => <Badge variant="secondary">{String(item.dayOfWeek)}</Badge>, sortable: true },
          { key: "periodId", header: "Period", render: (item) => `Period ${String(item.periodId)}`, sortable: true },
          { key: "room", header: "Room", render: (item) => {
            const fl = item as unknown as { room: { name: string } | null };
            return fl.room ? fl.room.name : <span className="text-zinc-300">&mdash;</span>;
          } },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/fixed-lessons/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteFixedLesson(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search fixed lessons..."
      />
    </div>
  );
}

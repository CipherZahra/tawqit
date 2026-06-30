import { getLessons } from "@/lib/db/lessons";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteLesson } from "@/lib/actions/lesson";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function LessonsPage() {
  const schoolId = getSchoolId();
  const items = await getLessons(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Lessons"
        description="Define lessons to be scheduled"
        actionLabel="New Lesson"
        actionHref="/lessons/new"
      />
      <DataTable
        columns={[
          { key: "class", header: "Class", render: (item) => {
            const l = item as unknown as { class: { name: string } };
            return <span className="font-medium">{l.class.name}</span>;
          }, sortable: true },
          { key: "subject", header: "Subject", render: (item) => {
            const l = item as unknown as { subject: { name: string; color: string } };
            return <Badge style={{ backgroundColor: l.subject.color, color: "#fff" }}>{l.subject.name}</Badge>;
          }, sortable: true },
          { key: "teacher", header: "Teacher", render: (item) => {
            const l = item as unknown as { teacher: { firstName: string; lastName: string } };
            return `${l.teacher.lastName} ${l.teacher.firstName}`;
          }, sortable: true },
          { key: "periodsPerWeek", header: "Periods/Wk", render: (item) => String(item.periodsPerWeek), sortable: true },
          { key: "room", header: "Room", render: (item) => {
            const l = item as unknown as { room: { name: string } | null };
            return l.room ? l.room.name : <span className="text-zinc-300">&mdash;</span>;
          } },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/lessons/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteLesson(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search lessons..."
      />
    </div>
  );
}

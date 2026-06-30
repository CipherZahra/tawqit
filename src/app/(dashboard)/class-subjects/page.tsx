import { getClassSubjects } from "@/lib/db/class-subjects";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteClassSubject } from "@/lib/actions/class-subject";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ClassSubjectsPage() {
  const schoolId = getSchoolId();
  const items = await getClassSubjects(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Class Subjects"
        description="Define which subjects each class takes and who teaches them"
        actionLabel="New Assignment"
        actionHref="/class-subjects/new"
      />
      <DataTable
        columns={[
          { key: "class", header: "Class", render: (item) => {
            const cs = item as unknown as { class: { name: string; level: { name: string } } };
            return <span className="font-medium">{cs.class.name}</span>;
          }, sortable: true },
          { key: "subject", header: "Subject", render: (item) => {
            const cs = item as unknown as { subject: { name: string; color: string } };
            return <Badge style={{ backgroundColor: cs.subject.color, color: "#fff" }}>{cs.subject.name}</Badge>;
          }, sortable: true },
          { key: "teacher", header: "Teacher", render: (item) => {
            const cs = item as unknown as { teacher: { firstName: string; lastName: string } };
            return `${cs.teacher.lastName} ${cs.teacher.firstName}`;
          }, sortable: true },
          { key: "weeklyHours", header: "Hours/Week", render: (item) => <span className="font-semibold">{String(item.weeklyHours)}h</span>, sortable: true },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/class-subjects/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteClassSubject(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search class subjects..."
      />
    </div>
  );
}

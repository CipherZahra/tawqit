import { getSubjects } from "@/lib/db/subjects";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteSubject } from "@/lib/actions/subject";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pencil } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function SubjectsPage() {
  const schoolId = getSchoolId();
  const items = await getSubjects(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Subjects"
        description="Manage school subjects"
        actionLabel="New Subject"
        actionHref="/subjects/new"
      />
      <DataTable
        columns={[
          { key: "name", header: "Name", render: (item) => <span className="font-medium">{String(item.name)}</span>, sortable: true },
          { key: "shortName", header: "Short Name", render: (item) => <Badge variant="secondary">{String(item.shortName)}</Badge>, sortable: true },
          { key: "requiresSpecialRoom", header: "Special Room", render: (item) => item.requiresSpecialRoom ? <Badge>Yes</Badge> : <span className="text-zinc-400">&mdash;</span>, sortable: true },
          { key: "color", header: "Color", render: (item) => <span className="inline-block h-5 w-5 rounded" style={{ backgroundColor: String(item.color) }} /> },
        ]}
        data={items.map((item) => ({
          ...item,
          actions: (
            <div className="flex items-center justify-end gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/subjects/${item.id}/edit`}>
                  <Pencil className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <DeleteButton action={async () => { "use server"; await deleteSubject(item.id); }} />
            </div>
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search subjects..."
      />
    </div>
  );
}

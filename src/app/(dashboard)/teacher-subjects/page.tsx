import { getTeacherSubjects } from "@/lib/db/teacher-subjects";
import { getSchoolId } from "@/lib/school";
import { DataTable } from "@/components/shared/data-table";
import { PageHeader } from "@/components/shared/page-header";
import { DeleteButton } from "@/components/shared/delete-button";
import { deleteTeacherSubject } from "@/lib/actions/teacher-subject";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function TeacherSubjectsPage() {
  const schoolId = getSchoolId();
  const items = await getTeacherSubjects(schoolId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teacher Subjects"
        description="Assign subjects to teachers"
        actionLabel="New Assignment"
        actionHref="/teacher-subjects/new"
      />
      <DataTable
        columns={[
          { key: "teacher", header: "Teacher", render: (item) => {
            const ts = item as unknown as { teacher: { firstName: string; lastName: string } };
            return <span className="font-medium">{ts.teacher.lastName} {ts.teacher.firstName}</span>;
          }, sortable: true },
          { key: "subject", header: "Subject", render: (item) => {
            const ts = item as unknown as { subject: { name: string; color: string } };
            return <Badge style={{ backgroundColor: ts.subject.color, color: "#fff" }}>{ts.subject.name}</Badge>;
          }, sortable: true },
        ]}
        data={items.map((item) => ({
          ...item,
          teacherName: `${item.teacher.lastName} ${item.teacher.firstName}`,
          subjectName: item.subject.name,
          actions: (
            <DeleteButton action={async () => { "use server"; await deleteTeacherSubject(item.id); }} />
          ),
        }))}
        keyField="id"
        searchPlaceholder="Search assignments..."
      />
    </div>
  );
}

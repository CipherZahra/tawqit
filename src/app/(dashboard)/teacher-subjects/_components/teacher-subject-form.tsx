"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createTeacherSubject } from "@/lib/actions/teacher-subject";
import type { Teacher, Subject } from "@/generated/prisma/client";

interface Props {
  teachers: Teacher[];
  subjects: Subject[];
}

export function TeacherSubjectForm({ teachers, subjects }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        await createTeacherSubject(formData);
        router.push("/teacher-subjects");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper title="Assign Subject to Teacher"       action={formAction} isPending={isPending}>
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Teacher" required>
        <select
          name="teacherId"
          required
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm"
        >
          <option value="">Select teacher...</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>{t.lastName} {t.firstName}</option>
          ))}
        </select>
      </FormField>
      <FormField label="Subject" required>
        <select
          name="subjectId"
          required
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm"
        >
          <option value="">Select subject...</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>{s.name} ({s.shortName})</option>
          ))}
        </select>
      </FormField>
    </FormWrapper>
  );
}

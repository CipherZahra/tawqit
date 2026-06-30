"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createClassSubject, updateClassSubject } from "@/lib/actions/class-subject";
import type { Class, Subject, Teacher, ClassSubject } from "@/generated/prisma/client";

interface Props {
  classes: Class[];
  subjects: Subject[];
  teachers: Teacher[];
  item?: ClassSubject;
}

export function ClassSubjectForm({ classes, subjects, teachers, item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateClassSubject(item.id, formData);
        } else {
          await createClassSubject(formData);
        }
        router.push("/class-subjects");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper
      title={item ? "Edit Class Subject" : "New Class Subject"}
      description="Assign a subject and teacher to a class"
      action={formAction}
      isPending={isPending}
    >
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Class" required>
        <select
          name="classId"
          defaultValue={item?.classId ?? ""}
          required
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm"
        >
          <option value="">Select class...</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </FormField>
      <FormField label="Subject" required>
        <select
          name="subjectId"
          defaultValue={item?.subjectId ?? ""}
          required
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm"
        >
          <option value="">Select subject...</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>{s.name} ({s.shortName})</option>
          ))}
        </select>
      </FormField>
      <FormField label="Teacher" required>
        <select
          name="teacherId"
          defaultValue={item?.teacherId ?? ""}
          required
          className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm"
        >
          <option value="">Select teacher...</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>{t.lastName} {t.firstName}</option>
          ))}
        </select>
      </FormField>
      <FormField label="Weekly Hours" required>
        <Input name="weeklyHours" type="number" min={1} max={10} defaultValue={item?.weeklyHours ?? 2} required />
      </FormField>
    </FormWrapper>
  );
}

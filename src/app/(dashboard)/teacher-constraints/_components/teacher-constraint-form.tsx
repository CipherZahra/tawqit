"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createTeacherConstraint, updateTeacherConstraint } from "@/lib/actions/teacher-constraint";
import type { Teacher, TeacherConstraint } from "@/generated/prisma/client";

interface Props {
  teachers: Teacher[];
  item?: TeacherConstraint;
}

const types = [
  "MAX_LESSONS_PER_DAY",
  "MAX_CONSECUTIVE_LESSONS",
  "PREFERRED_DAYS",
  "AVOID_GAPS",
  "MORNING_ONLY",
  "AFTERNOON_ONLY",
];

export function TeacherConstraintForm({ teachers, item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateTeacherConstraint(item.id, formData);
        } else {
          await createTeacherConstraint(formData);
        }
        router.push("/teacher-constraints");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper title={item ? "Edit Constraint" : "New Constraint"} action={formAction} isPending={isPending}>
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Teacher" required>
        <select name="teacherId" defaultValue={item?.teacherId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select teacher...</option>
          {teachers.map((t) => <option key={t.id} value={t.id}>{t.lastName} {t.firstName}</option>)}
        </select>
      </FormField>
      <FormField label="Type" required>
        <select name="type" defaultValue={item?.type ?? "MAX_LESSONS_PER_DAY"} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          {types.map((t) => <option key={t} value={t}>{t.replace(/_/g, " ")}</option>)}
        </select>
      </FormField>
      <FormField label="Value" required>
        <Input name="value" defaultValue={item?.value ?? ""} placeholder="e.g. 5 or MONDAY,TUESDAY" required />
      </FormField>
      <FormField label="Priority">
        <select name="priority" defaultValue={item?.priority ?? "HARD"} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="HARD">Hard</option>
          <option value="SOFT">Soft</option>
        </select>
      </FormField>
    </FormWrapper>
  );
}

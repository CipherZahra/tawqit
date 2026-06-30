"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createTimetable, updateTimetable } from "@/lib/actions/timetable";
import type { AcademicYear, Timetable } from "@/generated/prisma/client";

interface Props {
  academicYears: AcademicYear[];
  nextVersion: number;
  item?: Timetable;
}

export function TimetableForm({ academicYears, nextVersion, item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateTimetable(item.id, formData);
        } else {
          await createTimetable(formData);
        }
        router.push("/timetables");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper title={item ? "Edit Timetable" : "New Timetable"} action={formAction} isPending={isPending}>
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Academic Year" required>
        <select name="academicYearId" defaultValue={item?.academicYearId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select academic year...</option>
          {academicYears.map((ay) => <option key={ay.id} value={ay.id}>{ay.name}</option>)}
        </select>
      </FormField>
      <FormField label="Version" required>
        <Input name="version" type="number" min={1} defaultValue={item?.version ?? nextVersion} required />
      </FormField>
      <FormField label="Status">
        <select name="status" defaultValue={item?.status ?? "DRAFT"} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="DRAFT">Draft</option>
          <option value="GENERATED">Generated</option>
          <option value="PUBLISHED">Published</option>
        </select>
      </FormField>
    </FormWrapper>
  );
}

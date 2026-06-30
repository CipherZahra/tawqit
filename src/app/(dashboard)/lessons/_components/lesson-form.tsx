"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createLesson, updateLesson } from "@/lib/actions/lesson";
import type { AcademicYear, Class, Subject, Teacher, Room, Lesson } from "@/generated/prisma/client";

interface Props {
  academicYears: AcademicYear[];
  classes: Class[];
  subjects: Subject[];
  teachers: Teacher[];
  rooms: Room[];
  item?: Lesson;
}

export function LessonForm({ academicYears, classes, subjects, teachers, rooms, item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateLesson(item.id, formData);
        } else {
          await createLesson(formData);
        }
        router.push("/lessons");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  return (
    <FormWrapper title={item ? "Edit Lesson" : "New Lesson"} action={formAction} isPending={isPending}>
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Academic Year" required>
        <select name="academicYearId" defaultValue={item?.academicYearId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select academic year...</option>
          {academicYears.map((ay) => <option key={ay.id} value={ay.id}>{ay.name}</option>)}
        </select>
      </FormField>
      <FormField label="Class" required>
        <select name="classId" defaultValue={item?.classId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select class...</option>
          {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </FormField>
      <FormField label="Subject" required>
        <select name="subjectId" defaultValue={item?.subjectId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select subject...</option>
          {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </FormField>
      <FormField label="Teacher" required>
        <select name="teacherId" defaultValue={item?.teacherId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select teacher...</option>
          {teachers.map((t) => <option key={t.id} value={t.id}>{t.lastName} {t.firstName}</option>)}
        </select>
      </FormField>
      <FormField label="Room">
        <select name="roomId" defaultValue={item?.roomId ?? ""} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">No room</option>
          {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </FormField>
      <FormField label="Periods Per Week" required>
        <Input name="periodsPerWeek" type="number" min={1} defaultValue={item?.periodsPerWeek ?? 1} required />
      </FormField>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="requiresConsecutivePeriods" value="true" defaultChecked={item?.requiresConsecutivePeriods ?? false} className="rounded border-zinc-300" />
        Requires consecutive periods
      </label>
      <FormField label="Preferred Room">
        <select name="preferredRoomId" defaultValue={item?.preferredRoomId ?? ""} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">No preference</option>
          {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </FormField>
    </FormWrapper>
  );
}

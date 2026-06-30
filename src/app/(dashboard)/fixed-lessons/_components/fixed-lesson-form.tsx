"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createFixedLesson, updateFixedLesson } from "@/lib/actions/fixed-lesson";
import type { Class, Subject, Teacher, Room, TimeSlot, FixedLesson } from "@/generated/prisma/client";

interface Props {
  classes: Class[];
  subjects: Subject[];
  teachers: Teacher[];
  rooms: Room[];
  timeSlots: TimeSlot[];
  item?: FixedLesson;
}

export function FixedLessonForm({ classes, subjects, teachers, rooms, timeSlots, item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateFixedLesson(item.id, formData);
        } else {
          await createFixedLesson(formData);
        }
        router.push("/fixed-lessons");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];

  return (
    <FormWrapper title={item ? "Edit Fixed Lesson" : "New Fixed Lesson"} action={formAction} isPending={isPending}>
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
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
      <FormField label="Day" required>
        <select name="dayOfWeek" defaultValue={item?.dayOfWeek ?? "SUNDAY"} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          {days.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </FormField>
      <FormField label="Period" required>
        <select name="periodId" defaultValue={item?.periodId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select period...</option>
          {timeSlots.map((ts) => (
            <option key={ts.id} value={ts.id}>Period {ts.periodNumber} ({ts.startTime}-{ts.endTime})</option>
          ))}
        </select>
      </FormField>
    </FormWrapper>
  );
}

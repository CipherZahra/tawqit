"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createTimetableEntry, updateTimetableEntry } from "@/lib/actions/timetable-entry";
import type { Timetable, Lesson, TimeSlot, TimetableEntry } from "@/generated/prisma/client";

interface Props {
  timetables: Timetable[];
  lessons: Lesson[];
  timeSlots: TimeSlot[];
  item?: TimetableEntry;
}

export function TimetableEntryForm({ timetables, lessons, timeSlots, item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateTimetableEntry(item.id, formData);
        } else {
          await createTimetableEntry(formData);
        }
        router.push("/timetable-entries");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];

  return (
    <FormWrapper title={item ? "Edit Entry" : "New Entry"} action={formAction} isPending={isPending}>
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Timetable" required>
        <select name="timetableId" defaultValue={item?.timetableId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select timetable...</option>
          {timetables.map((t) => <option key={t.id} value={t.id}>v{t.version} ({t.status})</option>)}
        </select>
      </FormField>
      <FormField label="Lesson" required>
        <select name="lessonId" defaultValue={item?.lessonId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select lesson...</option>
          {lessons.map((l) => {
            const ls = l as unknown as { class?: { name: string }; subject?: { name: string }; teacher?: { firstName: string; lastName: string } };
            return <option key={l.id} value={l.id}>{ls.class?.name ?? "?"} - {ls.subject?.name ?? "?"}</option>;
          })}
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

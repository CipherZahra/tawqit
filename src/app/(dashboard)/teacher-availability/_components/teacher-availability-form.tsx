"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createTeacherAvailability, updateTeacherAvailability } from "@/lib/actions/teacher-availability";
import type { Teacher, TeacherAvailability, TimeSlot } from "@/generated/prisma/client";

interface Props {
  teachers: Teacher[];
  timeSlots: TimeSlot[];
  item?: TeacherAvailability;
}

export function TeacherAvailabilityForm({ teachers, timeSlots, item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateTeacherAvailability(item.id, formData);
        } else {
          await createTeacherAvailability(formData);
        }
        router.push("/teacher-availability");
        router.refresh();
      } catch (e) {
        return { error: (e as Error).message };
      }
    },
    { error: "" }
  );

  const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY"];

  return (
    <FormWrapper
      title={item ? "Edit Availability" : "New Availability"}
      action={formAction}
      isPending={isPending}
    >
      {state?.error && <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">{state.error}</div>}
      <FormField label="Teacher" required>
        <select name="teacherId" defaultValue={item?.teacherId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select teacher...</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>{t.lastName} {t.firstName}</option>
          ))}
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
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="isAvailable" value="true" defaultChecked={item?.isAvailable ?? true} className="rounded border-zinc-300" />
        Available
      </label>
    </FormWrapper>
  );
}

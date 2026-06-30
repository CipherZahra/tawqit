"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/form-field";
import { FormWrapper } from "@/components/shared/form-wrapper";
import { createRoomConstraint, updateRoomConstraint } from "@/lib/actions/room-constraint";
import type { Room, RoomConstraint } from "@/generated/prisma/client";

interface Props {
  rooms: Room[];
  item?: RoomConstraint;
}

const types = ["UNAVAILABLE_DAY", "UNAVAILABLE_PERIOD", "RESERVED_FOR_EXAM", "MAX_CAPACITY", "ONLY_FOR_SUBJECT"];

export function RoomConstraintForm({ rooms, item }: Props) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    async (_prev: unknown, formData: FormData) => {
      try {
        if (item) {
          await updateRoomConstraint(item.id, formData);
        } else {
          await createRoomConstraint(formData);
        }
        router.push("/room-constraints");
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
      <FormField label="Room" required>
        <select name="roomId" defaultValue={item?.roomId ?? ""} required className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          <option value="">Select room...</option>
          {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </FormField>
      <FormField label="Type" required>
        <select name="type" defaultValue={item?.type ?? "UNAVAILABLE_DAY"} className="flex h-9 w-full rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm shadow-sm">
          {types.map((t) => <option key={t} value={t}>{t.replace(/_/g, " ")}</option>)}
        </select>
      </FormField>
      <FormField label="Value" required>
        <Input name="value" defaultValue={item?.value ?? ""} placeholder="e.g. MONDAY or subject_id" required />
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

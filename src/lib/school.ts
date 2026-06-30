const DEFAULT_SCHOOL_ID = "cm0_default_school_id";

export function getSchoolId(): string {
  if (typeof window !== "undefined") return "";
  try {
    const { cookies } = require("next/headers");
    const cookieStore = cookies() as { get: (name: string) => { value: string } | undefined };
    const schoolId = cookieStore.get("schoolId")?.value;
    return schoolId ?? DEFAULT_SCHOOL_ID;
  } catch {
    return DEFAULT_SCHOOL_ID;
  }
}

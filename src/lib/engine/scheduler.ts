import { prisma } from "@/lib/prisma";
import type { ConstraintType } from "@/generated/prisma/client";

export interface SchedulerInput {
  schoolId: string;
  academicYearId: string;
}

export interface SchedulingProblem {
  lessons: Array<{
    id: string;
    classId: string;
    subjectId: string;
    teacherId: string;
    roomId: string | null;
    periodsPerWeek: number;
    requiresConsecutivePeriods: boolean;
    preferredRoomId: string | null;
  }>;
  timeSlots: Array<{
    id: string;
    dayOfWeek: string;
    periodNumber: number;
  }>;
  teacherAvailabilities: Array<{
    teacherId: string;
    dayOfWeek: string;
    periodId: string;
    available: boolean;
  }>;
  fixedLessons: Array<{
    lessonId: string;
    dayOfWeek: string;
    periodId: string;
  }>;
  constraints: Array<{
    type: ConstraintType;
    priority: "HARD" | "SOFT";
    payload: Record<string, unknown>;
  }>;
}

export interface ScheduledEntry {
  lessonId: string;
  classId: string;
  teacherId: string;
  subjectId: string;
  roomId: string | null;
  dayOfWeek: string;
  periodId: string;
}

export interface SchedulingResult {
  success: boolean;
  entries: ScheduledEntry[];
  errors: string[];
}

async function loadProblem(input: SchedulerInput): Promise<SchedulingProblem> {
  const [lessons, timeSlots, teacherAvailabilities, fixedLessons, constraints] = await Promise.all([
    prisma.lesson.findMany({ where: { schoolId: input.schoolId, academicYearId: input.academicYearId } }),
    prisma.timeSlot.findMany({ where: { schoolId: input.schoolId }, orderBy: [{ dayOfWeek: "asc" }, { periodNumber: "asc" }] }),
    prisma.teacherAvailability.findMany({ where: { schoolId: input.schoolId } }),
    prisma.fixedLesson.findMany({ where: { schoolId: input.schoolId } }),
    prisma.constraint.findMany({ where: { schoolId: input.schoolId } }),
  ]);

  return {
    lessons: lessons.map((l) => ({
      id: l.id,
      classId: l.classId,
      subjectId: l.subjectId,
      teacherId: l.teacherId,
      roomId: l.roomId,
      periodsPerWeek: l.periodsPerWeek,
      requiresConsecutivePeriods: l.requiresConsecutivePeriods,
      preferredRoomId: l.preferredRoomId,
    })),
    timeSlots: timeSlots.map((ts) => ({
      id: ts.id,
      dayOfWeek: ts.dayOfWeek,
      periodNumber: ts.periodNumber,
    })),
    teacherAvailabilities: teacherAvailabilities.map((a) => ({
      teacherId: a.teacherId,
      dayOfWeek: a.dayOfWeek,
      periodId: a.periodId,
      available: a.available,
    })),
    fixedLessons: fixedLessons.map((f) => ({
      lessonId: f.id,
      dayOfWeek: f.dayOfWeek,
      periodId: f.periodId,
    })),
    constraints: constraints.map((c) => ({
      type: c.type as ConstraintType,
      priority: c.priority as "HARD" | "SOFT",
      payload: c.payload as Record<string, unknown>,
    })),
  };
}

function checkHardConstraints(
  problem: SchedulingProblem,
  entry: ScheduledEntry,
): string | null {
  for (const constraint of problem.constraints) {
    if (constraint.priority !== "HARD") continue;

    switch (constraint.type) {
      case "TEACHER_UNAVAILABLE": {
        const avail = problem.teacherAvailabilities.find(
          (a) => a.teacherId === entry.teacherId && a.dayOfWeek === entry.dayOfWeek && a.periodId === entry.periodId,
        );
        if (avail && !avail.available) return "Teacher is unavailable at this time";
        break;
      }
      case "MORNING_ONLY": {
        const period = problem.timeSlots.find((ts) => ts.id === entry.periodId);
        if (period && period.periodNumber >= 5) return "MORNING_ONLY constraint violated";
        break;
      }
      case "AFTERNOON_ONLY": {
        const period = problem.timeSlots.find((ts) => ts.id === entry.periodId);
        if (period && period.periodNumber < 5) return "AFTERNOON_ONLY constraint violated";
        break;
      }
    }
  }
  return null;
}

export async function schedule(input: SchedulerInput): Promise<SchedulingResult> {
  const problem = await loadProblem(input);
  const errors: string[] = [];
  const entries: ScheduledEntry[] = [];
  const usedSlots = new Set<string>();

  for (const lesson of problem.lessons) {
    let placed = 0;
    for (const slot of problem.timeSlots) {
      if (placed >= lesson.periodsPerWeek) break;

      const slotKey = `${lesson.classId}:${slot.dayOfWeek}:${slot.periodNumber}`;
      if (usedSlots.has(slotKey)) continue;

      const candidate: ScheduledEntry = {
        lessonId: lesson.id,
        classId: lesson.classId,
        teacherId: lesson.teacherId,
        subjectId: lesson.subjectId,
        roomId: lesson.roomId,
        dayOfWeek: slot.dayOfWeek,
        periodId: slot.id,
      };

      const hardError = checkHardConstraints(problem, candidate);
      if (hardError) continue;

      usedSlots.add(slotKey);
      entries.push(candidate);
      placed++;
    }

    if (placed < lesson.periodsPerWeek) {
      errors.push(`Could not place all periods for lesson ${lesson.id}: placed ${placed}/${lesson.periodsPerWeek}`);
    }
  }

  return {
    success: errors.length === 0,
    entries,
    errors,
  };
}
